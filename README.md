# AmaByte — White-Label Food Delivery Platform

AmaByte is the platform (owned and branded by **AmaByte**), and every restaurant client gets its own storefront built from the same app: own name, logo/monogram, menu, prices, contact details, promos and support identity — while the platform credit **"Powered by AmaByte"** stays on the splash screen and in the prototype rail.

The UI is the implementation of the Figma design (node `4110:5426`, 76 mobile screens): a zero-dependency static web app packaged both for web deployment and as an Android APK.

Palette: navy `#03045E`, blue `#0077B6`, cyan `#00B4D8`, light sky `#90E0EF`, pale ice `#CAF0F8`.

Localized for Nigeria: all prices in Naira (₦), Nigerian names, Lagos/Ibadan delivery addresses, +234 phone numbers and local payment options (Visa, OPay, Paystack, bank transfer).

## Clients

| Slug | Storefront | Config | Web build | APK |
| --- | --- | --- | --- | --- |
| `amabyte` | AmaByte — Food Delivery (platform's own demo menu) | `clients/amabyte.js` | `dist/` | `release/amabyte-1.0.0.apk` |
| `glorious-kitchen` | Glorious Kitchen — Cakes & Confectioneries · Streetfood | `clients/glorious-kitchen.js` | `dist-glorious-kitchen/` | `release/glorious-kitchen-1.0.0.apk` |

Glorious Kitchen's menu and prices come from their flyer: Main Meals (Small/Big plate — Stir Fried Potatoes Delight ₦3,000/₦4,000, Party Jollof Rice, Basmati Fried Rice, Fish (Titus) Jollof Rice, Fried Rice, Spaghetti Jollof, Asun Jollof Rice, Assorted Jollof Rice, Native Rice & Beans, White Rice & Beans ₦1,500/₦2,500), Protein (Turkey ₦5,000, Fish ₦1,000, Tail Fish ₦2,500, Chicken Lap ₦3,000, Chicken Chest ₦4,500, Goat Meat ₦1,500, Beef ₦700, 2 Boiled Eggs ₦400), Extras (Plantain 3 pcs ₦500, Salad ₦500) and Drinks (Zobo ₦1,200).

> **Before going live with Glorious Kitchen:** the flyer has no phone number, so `contact.phone` and `contact.whatsapp` in `clients/glorious-kitchen.js` are placeholders (`+234 800 000 0000`, marked `TODO`). Replace them with the real numbers — the WhatsApp number is what "Order on WhatsApp" sends orders to — then rebuild.

## Adding another client

1. Copy the template: `clients/amabyte.js` → `clients/<slug>.js` (lowercase letters, digits, dashes).
2. Edit it: `id`, `name`, `sub`, `tagline`, `logo` (image under `assets/`) or `logoText` (2–3 letter monogram), `delivery`, `promoCode`, `promos`, `contact` (phone / whatsapp / website / facebook / instagram — any you omit disappear from Contact Us), `courier`, `support`, `categories` + `dishes` (prices, photos in `assets/`, options), `grid`, `home`, `demo`, `reviewDish`, `newDishText`. Put any new dish photos in `assets/`.
3. Build the web app and APK for that client:

```bash
node scripts/build.cjs --client=<slug> --out=dist-<slug>
bash scripts/build-apk.sh --client=<slug>          # -> release/<slug>-1.0.0.apk (package com.amabyte.<slugwithoutdashes>)
```

Preview the client's web build locally with `node server.cjs --dist --dir=dist-<slug>`, or preview any client from source with `http://127.0.0.1:4173/?client=<slug>`.

Nothing client-specific lives in `js/` — everything is derived from `window.CLIENT` in `clients/<slug>.js`, so there is one codebase to maintain.

## What's inside

| Path | Purpose |
| --- | --- |
| `index.html`, `styles.css`, `js/` | The app itself (vanilla JS, no build step required for development) |
| `clients/` | One config file per storefront (`window.CLIENT`); `amabyte.js` is the template |
| `assets/` | Images, AmaByte logo (`assets/logo-mark.png`, `assets/logo-full.png`), self-hosted fonts and app icons |
| `server.cjs` | Zero-dependency static server (gzip, cache headers, optional `--dist` / `--dir=<dir>` mode) |
| `scripts/build.cjs` | Production web build for one client → `dist/` (adds PWA manifest + precached service worker) |
| `scripts/build-apk.sh` | Builds and signs the Android APK from the client's web build (no Gradle needed) |
| `android/` | WebView wrapper project (manifest, `MainActivity.java`, resources, launch icons, signing keystore) |
| `dist/`, `dist-glorious-kitchen/` | Ready-to-deploy static sites |
| `release/<client>-web.zip` | Zip of the client's dist folder for uploads to any static host |
| `release/<client>-1.0.0.apk` | Signed APK, installable on Android 7.0+ |

## Run locally

```bash
npm start            # http://127.0.0.1:4173  (desktop shell with screen rail, phone mockup, board view)
```

- `http://127.0.0.1:4173/#14` deep-links to a screen, `#board` opens the board of all 76 screens.
- `?app=1` (or `#app`) is **standalone app mode**: hides the prototype chrome and fills the viewport (used by the APK and installed PWA). Production builds (`dist/`, `dist-<slug>/`) always open in standalone app mode on every device, so the deployed URL is simply the site root.
- `?client=<slug>` previews any client's storefront from source, e.g. `http://127.0.0.1:4173/?app=1&client=glorious-kitchen`.

## Build for web deployment

```bash
npm run build                                         # AmaByte  -> dist/
npm run build:glorious-kitchen                        # Glorious Kitchen -> dist-glorious-kitchen/
node scripts/build.cjs --client=<slug> --out=dist-<slug>
node server.cjs --dist --dir=dist-glorious-kitchen    # preview a built dist
```

Each `<out>/` folder is fully self-contained (only that client's `clients/<slug>.js` is bundled and selected via `window.CLIENT_ID` in `index.html`) and can be uploaded as-is to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3, cPanel, nginx). Routing is internal, so no rewrite rules are required.

- **PWA**: installable and works offline; the service worker activates on HTTPS or localhost and precaches every file (cache name is prefixed with the client slug, so clients never collide on a shared host).
- **Node hosting**: `HOST=0.0.0.0 PORT=8080 node server.cjs --dist --dir=dist-<slug>` (gzip + cache headers included).
- **Zip upload**: `release/amabyte-web.zip` and `release/glorious-kitchen-web.zip` contain the same files as their dist folders.

To publish a client, upload its zip to any static host — e.g. drag the unzipped folder onto Netlify Drop, or point a subdomain at it. (Publishing needs your hosting account, so that step is yours.)

## Android APK

`release/amabyte-1.0.0.apk` and `release/glorious-kitchen-1.0.0.apk`

- Package `com.amabyte.app` (AmaByte) / `com.amabyte.gloriouskitchen` (Glorious Kitchen) — both under the `com.amabyte` namespace, since AmaByte is the owner/publisher. Version 1.0.0 (code 1), minSdk 24 (Android 7.0+), targetSdk 34, **no permissions requested**.
- Each APK bundles only that client's web build offline (`assets/www/`, loaded with `?app=1`); the design's own status bar is shown, the system status bar is hidden, and the hardware back button drives in-app history (exits from the first screen).
- External links (Order on WhatsApp, `tel:` phone numbers, website/social links on Contact Us) open in the phone's browser or the matching app (e.g. WhatsApp); the bundled app itself stays inside the WebView.
- Both APKs are signed with the same AmaByte platform key: the self-signed demo keystore in `android/keystore/amabyte-release.keystore` (alias/password: `amabyte`). Replace it with your own upload key before publishing to a store.
- Launcher icons are currently the AmaByte icon for every client; replace `android/res/mipmap-*/ic_launcher*.png` if you want a client-specific icon.

Install: copy the APK to a phone and open it (allow "install unknown apps"), or with a connected device:

```bash
adb install release/amabyte-1.0.0.apk
adb install release/glorious-kitchen-1.0.0.apk
```

Rebuild from source (requires JDK 17 and Android SDK build-tools 35.0.1 + platform `android-35`):

```bash
export JAVA_HOME=/path/to/jdk-17
export ANDROID_SDK=/path/to/android-sdk      # expects build-tools/35.0.1 and platforms/android-35
npm run build && npm run apk                                          # AmaByte -> release/amabyte-1.0.0.apk
npm run build:glorious-kitchen && npm run apk:glorious-kitchen        # GK -> release/glorious-kitchen-1.0.0.apk
# or directly for any client:
node scripts/build.cjs --client=<slug> --out=dist-<slug>
bash scripts/build-apk.sh --client=<slug>    # uses dist-<slug>/ by default, or pass --dist=<dir>
```

The APK is a thin WebView wrapper (`android/java/com/amabyte/app/MainActivity.java`) over the production web bundle; its package name, label and bundled storefront are rewritten per client at build time, so any menu or client change only needs a rebuild.
