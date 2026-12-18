#!/usr/bin/env bash
# Builds a signed, installable APK around the web app using only JDK + Android build-tools (no Gradle).
# Usage: bash scripts/build-apk.sh [--client=<slug>] [--dist=<dir>]
#   default client: amabyte, dist: dist/ (for other clients: dist-<slug>/ — run the web build first:
#   node scripts/build.cjs --client=<slug> --out=dist-<slug>)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ANDROID_DIR="$ROOT/android"
BUILD_DIR="$ANDROID_DIR/build"

CLIENT="amabyte"
DIST_ARG=""
for a in "$@"; do
  case "$a" in
    --client=*) CLIENT="${a#--client=}" ;;
    --dist=*) DIST_ARG="${a#--dist=}" ;;
    *) echo "Unknown argument: $a (expected --client=<slug> or --dist=<dir>)"; exit 1 ;;
  esac
done
CLIENT="$(printf '%s' "$CLIENT" | tr '[:upper:]' '[:lower:]')"
if ! [[ "$CLIENT" =~ ^[a-z0-9-]+$ ]]; then
  echo "Invalid client slug: $CLIENT (use lowercase letters, digits and dashes)"
  exit 1
fi
CLIENT_FILE="$ROOT/clients/$CLIENT.js"
if [ ! -f "$CLIENT_FILE" ]; then
  echo "Unknown client \"$CLIENT\" — clients/$CLIENT.js not found."
  exit 1
fi

if [ -n "$DIST_ARG" ]; then
  case "$DIST_ARG" in
    /*|[A-Za-z]:*) DIST_DIR="$DIST_ARG" ;;
    *) DIST_DIR="$ROOT/$DIST_ARG" ;;
  esac
elif [ "$CLIENT" = "amabyte" ]; then
  DIST_DIR="$ROOT/dist"
else
  DIST_DIR="$ROOT/dist-$CLIENT"
fi

if [ "$CLIENT" = "amabyte" ]; then
  PKG="com.amabyte.app"
else
  PKG="com.amabyte.$(printf '%s' "$CLIENT" | tr -d '-')"
fi

JAVA_HOME="${JAVA_HOME:-/c/Users/Gifted Ama/AppData/Local/Temp/figma/jdk/jdk-17.0.21.1+2}"
ANDROID_SDK="${ANDROID_SDK:-/c/Users/Gifted Ama/AppData/Local/Temp/figma/android-sdk}"
BT="${ANDROID_BUILD_TOOLS:-$ANDROID_SDK/build-tools/35.0.1}"
ANDROID_JAR="${ANDROID_PLATFORM_JAR:-$ANDROID_SDK/platforms/android-35/android.jar}"

VERSION_NAME="1.0.0"
VERSION_CODE="1"
MIN_SDK="24"
TARGET_SDK="34"
OUT_DIR="$ROOT/release"
OUT_APK="$OUT_DIR/$CLIENT-$VERSION_NAME.apk"

for tool in "$JAVA_HOME/bin/java" "$JAVA_HOME/bin/javac" "$JAVA_HOME/bin/jar" "$BT/aapt2" "$BT/zipalign" "$BT/lib/d8.jar" "$BT/lib/apksigner.jar" "$ANDROID_JAR"; do
  if [ ! -e "$tool" ]; then
    echo "Missing build tool: $tool"
    echo "Set JAVA_HOME and ANDROID_SDK (needs build-tools/35.0.1 and platforms/android-35)."
    exit 1
  fi
done

if [ ! -f "$DIST_DIR/index.html" ]; then
  echo "Web build not found at $DIST_DIR. Run: node scripts/build.cjs --client=$CLIENT --out=${DIST_DIR#$ROOT/}"
  exit 1
fi

# Storefront label comes from the client config (top-level `name: '...'`), falling back to the slug.
LABEL="$(sed -n "s/^[[:space:]]\{1,6\}name:[[:space:]]*'\([^']*\)'.*/\1/p" "$CLIENT_FILE" | head -n 1)"
if [ -z "$LABEL" ]; then LABEL="$CLIENT"; fi
LABEL_XML="$(printf '%s' "$LABEL" | sed -e 's/&/\&amp;/g' -e 's/</\&lt;/g' -e 's/>/\&gt;/g' -e "s/'/\&apos;/g")"
PKG_PATH="$(printf '%s' "$PKG" | tr '.' '/')"

echo "[1/8] Staging web bundle + Android sources (client: $CLIENT, package: $PKG, label: $LABEL)"
rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR/stage/assets/www" "$BUILD_DIR/gen" "$BUILD_DIR/classes" "$BUILD_DIR/dex" "$BUILD_DIR/src/$PKG_PATH" "$OUT_DIR"
cp -R "$DIST_DIR/." "$BUILD_DIR/stage/assets/www/"
cp -R "$ANDROID_DIR/res" "$BUILD_DIR/res"
printf '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <string name="app_name">%s</string>\n</resources>\n' "$LABEL_XML" > "$BUILD_DIR/res/values/strings.xml"
sed -e "s/package=\"com\.amabyte\.app\"/package=\"$PKG\"/" -e "s/com\.amabyte\.app\.share/$PKG.share/g" "$ANDROID_DIR/AndroidManifest.xml" > "$BUILD_DIR/AndroidManifest.xml"
for JAVA_SRC in "$ANDROID_DIR/java/com/amabyte/app/"*.java; do
  JAVA_NAME="$(basename "$JAVA_SRC")"
  sed "s/^package com\.amabyte\.app;/package $PKG;/" "$JAVA_SRC" > "$BUILD_DIR/src/$PKG_PATH/$JAVA_NAME"
  if ! grep -q "package $PKG;" "$BUILD_DIR/src/$PKG_PATH/$JAVA_NAME"; then
    echo "Failed to rewrite the package of $JAVA_NAME to $PKG"
    exit 1
  fi
done

echo "[2/8] Compiling resources"
"$BT/aapt2" compile --dir "$BUILD_DIR/res" -o "$BUILD_DIR/res.zip"

echo "[3/8] Linking resources and manifest"
"$BT/aapt2" link \
  -o "$BUILD_DIR/base.apk" \
  -I "$ANDROID_JAR" \
  --manifest "$BUILD_DIR/AndroidManifest.xml" \
  -R "$BUILD_DIR/res.zip" \
  --java "$BUILD_DIR/gen" \
  --min-sdk-version "$MIN_SDK" \
  --target-sdk-version "$TARGET_SDK" \
  --version-code "$VERSION_CODE" \
  --version-name "$VERSION_NAME" \
  --auto-add-overlay

# aapt2 -A writes backslashes on Windows; jar keeps POSIX paths so the WebView can load assets
echo "[4/8] Adding web assets and compiling Java sources"
( cd "$BUILD_DIR/stage" && "$JAVA_HOME/bin/jar" uf "$BUILD_DIR/base.apk" assets )
"$JAVA_HOME/bin/javac" -encoding UTF-8 -source 8 -target 8 -Xlint:-options \
  -classpath "$ANDROID_JAR" -d "$BUILD_DIR/classes" \
  "$BUILD_DIR/gen/$PKG_PATH/R.java" \
  "$BUILD_DIR/src/$PKG_PATH/"*.java

echo "[5/8] Dexing"
( cd "$BUILD_DIR/classes" && "$JAVA_HOME/bin/jar" cf "$BUILD_DIR/classes.jar" . )
"$JAVA_HOME/bin/java" -cp "$BT/lib/d8.jar" com.android.tools.r8.D8 \
  --release --min-api "$MIN_SDK" --lib "$ANDROID_JAR" \
  --output "$BUILD_DIR/dex" "$BUILD_DIR/classes.jar"
( cd "$BUILD_DIR/dex" && "$JAVA_HOME/bin/jar" uf "$BUILD_DIR/base.apk" classes.dex )

echo "[6/8] Aligning"
"$BT/zipalign" -f -p 4 "$BUILD_DIR/base.apk" "$BUILD_DIR/aligned.apk"

echo "[7/8] Signing"
KEYSTORE="${KEYSTORE:-$ANDROID_DIR/keystore/amabyte-release.keystore}"
KEY_ALIAS="${KEY_ALIAS:-amabyte}"
KEYSTORE_PASS="${KEYSTORE_PASS:-amabyte}"
mkdir -p "$(dirname "$KEYSTORE")"
if [ ! -f "$KEYSTORE" ]; then
  "$JAVA_HOME/bin/keytool" -genkeypair -v \
    -keystore "$KEYSTORE" -alias "$KEY_ALIAS" -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "$KEYSTORE_PASS" -keypass "$KEYSTORE_PASS" \
    -dname "CN=AmaByte, OU=Mobile, O=AmaByte, L=Lagos, ST=Lagos, C=NG" >/dev/null 2>&1
fi
rm -f "$OUT_APK" "$OUT_APK.idsig"
"$JAVA_HOME/bin/java" -jar "$BT/lib/apksigner.jar" sign \
  --ks "$KEYSTORE" --ks-key-alias "$KEY_ALIAS" \
  --ks-pass "pass:$KEYSTORE_PASS" --key-pass "pass:$KEYSTORE_PASS" \
  --out "$OUT_APK" "$BUILD_DIR/aligned.apk"
rm -f "$OUT_APK.idsig"

echo "[8/8] Verifying"
"$JAVA_HOME/bin/java" -jar "$BT/lib/apksigner.jar" verify --verbose --print-certs "$OUT_APK" > "$BUILD_DIR/verify.txt"
grep -E "Verifies|Verified using v[0-9] scheme|Signer #1 certificate DN" "$BUILD_DIR/verify.txt" || true
"$BT/aapt2" dump badging "$OUT_APK" > "$BUILD_DIR/badging.txt"
grep -E "^(package|sdkVersion|targetSdkVersion|application-label:|launchable-activity)" "$BUILD_DIR/badging.txt" || true
echo "APK ready: $OUT_APK ($(du -h "$OUT_APK" | cut -f1))"
