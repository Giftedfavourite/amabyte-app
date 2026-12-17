/* Glorious Kitchen — Cakes & Confectioneries · Streetfood
   Menu and prices transcribed from the Glorious Kitchen flyer (Small plate / Big plate, Takeaway packs). */
(function () {
  var PLATE = [['Small Plate', 0], ['Big Plate', 1000]];
  var PACK = [['Regular', 0], ['Takeaway Pack (Small)', 200], ['Takeaway Pack (Big)', 300]];

  /* Real backend (Supabase): create a free project at supabase.com, run supabase/schema.sql in its SQL Editor,
     then paste the Project URL and the "anon public" key below and rebuild. See README → "Real orders, accounts & admin". */
  window.BACKEND = {
    url: 'https://bgljxdcqckuocyyqmmsw.supabase.co',
    anonKey: 'sb_publishable_ouH-cnyW5awIizHTSuFXdw_5UDOUx_a',
  };

  window.CLIENT = {
    id: 'glorious-kitchen',
    name: 'Glorious Kitchen',
    sub: 'Cakes & Confectioneries · Streetfood',
    tagline: 'The difference is in the taste',
    logoText: 'GK',

    delivery: { fee: 1000, freeFrom: 10000, vatRate: 0.075 },
    promoCode: 'GLORIOUS30',
    promos: {
      main: { off: '30% OFF', title: 'Get 30% OFF on your first order', sub: 'Use code GLORIOUS30 at checkout' },
      alt: { off: '-30%', title: 'Free delivery on orders over ₦10,000', sub: 'Today only · Use code LAGOS25' },
    },

    contact: {
      phone: '+234 915 339 6730',
      whatsapp: '+234 915 339 6730',  // new orders arrive here when the customer taps "Order on WhatsApp"
    },
    paymentMethods: [
      { key: 'delivery', cls: 'transfer', logo: 'Cash', name: 'Pay on Delivery', sub: 'Cash or transfer when your food arrives', extra: 'Pay the rider on delivery' },
      { key: 'transfer', cls: 'transfer', logo: 'Bank', name: 'Bank Transfer', sub: 'Account details sent on WhatsApp', extra: 'Confirm your payment on WhatsApp' },
      { key: 'whatsapp', cls: 'opay', logo: 'Chat', name: 'Order & Pay on WhatsApp', sub: 'Confirm and pay in chat', extra: 'We confirm your order on WhatsApp' },
    ],
    courier: { name: 'Tunde Bakare', photo: 'rider' },
    support: { name: 'Amaka', photo: 'support' },

    categories: [
      { name: 'Main Meals', icon: 'meal', dishes: ['stir_fried_potatoes', 'party_jollof', 'basmati_fried_rice', 'fish_jollof', 'fried_rice', 'spaghetti_jollof', 'asun_jollof', 'assorted_jollof', 'native_rice_beans', 'white_rice_beans'] },
      { name: 'Protein', icon: 'protein', dishes: ['turkey', 'fish', 'tail_fish', 'chicken_lap', 'chicken_chest', 'goat_meat', 'beef', 'boiled_eggs'] },
      { name: 'Extras', icon: 'salad', dishes: ['plantain', 'salad'] },
      { name: 'Drinks', icon: 'drink', dishes: ['zobo'] },
    ],

    grid: {
      best: ['party_jollof', 'chicken_lap', 'stir_fried_potatoes', 'fish_jollof', 'asun_jollof', 'turkey'],
      rec: ['zobo', 'basmati_fried_rice', 'goat_meat', 'salad'],
      fav: ['party_jollof', 'turkey', 'asun_jollof', 'chicken_lap', 'fish_jollof', 'zobo'],
      hero: 'stir_fried_potatoes',
    },
    home: {
      cards: ['party_jollof', 'stir_fried_potatoes', 'chicken_lap', 'turkey'],
      rec: ['zobo', 'fish_jollof', 'basmati_fried_rice', 'goat_meat'],
    },
    demo: {
      cart: ['party_jollof', 'zobo'],
      favs: ['party_jollof', 'turkey', 'chicken_lap', 'zobo'],
    },
    reviewDish: 'chicken_lap',
    newDishText: 'Stir Fried Potatoes Delight is now on the menu. Golden, spicy and ready to order!',

    dishes: {
      /* ---- MAIN MEALS · Small plate / Big plate ---- */
      stir_fried_potatoes: { name: 'Stir Fried Potatoes Delight', price: 3000, img: 'potato_delight', rating: 4.8, kcal: 520, sizeOpts: true, optTitle: 'Choose your plate', short: 'Golden potatoes stir-fried with peppers & sausage', desc: 'Golden potato cubes stir-fried with bell peppers, onions, sausage and a spicy peppered kick.', options: PLATE },
      party_jollof: { name: 'Party Jollof Rice', price: 1500, img: 'jollof', detail: 44, rating: 4.9, kcal: 480, sizeOpts: true, optTitle: 'Choose your plate', short: 'Smoky tomato-pepper party jollof', desc: 'Smoky party-style jollof rice slow-cooked in a rich tomato and pepper sauce — the life of every party.', options: PLATE },
      basmati_fried_rice: { name: 'Basmati Fried Rice', price: 2500, img: 'basmati_fried_rice', detail: 46, rating: 4.8, kcal: 500, sizeOpts: true, optTitle: 'Choose your plate', short: 'Fragrant basmati rice with mixed veggies', desc: 'Fragrant basmati rice stir-fried with mixed vegetables, sweet corn and a touch of curry.', options: PLATE },
      fish_jollof: { name: 'Fish (Titus) Jollof Rice', price: 1500, img: 'fish_jollof', rating: 4.8, kcal: 560, sizeOpts: true, optTitle: 'Choose your plate', short: 'Smoky jollof with golden fried Titus fish', desc: 'Smoky jollof rice served with a whole golden fried Titus fish and sweet fried plantain.', options: PLATE },
      fried_rice: { name: 'Fried Rice', price: 1500, img: 'fried_rice', rating: 4.7, kcal: 530, sizeOpts: true, optTitle: 'Choose your plate', short: 'Nigerian fried rice with mixed vegetables', desc: 'Colourful Nigerian fried rice with mixed vegetables, sweet corn and liver.', options: PLATE },
      spaghetti_jollof: { name: 'Spaghetti Jollof', price: 1500, img: 'spaghetti', detail: 54, rating: 4.8, kcal: 510, sizeOpts: true, optTitle: 'Choose your plate', short: 'Spaghetti tossed in smoky jollof sauce', desc: 'Spaghetti cooked the jollof way — rich tomato-pepper sauce, sweet peppers and onions.', options: PLATE },
      asun_jollof: { name: 'Asun Jollof Rice', price: 1500, img: 'asun_jollof', rating: 4.9, kcal: 590, sizeOpts: true, optTitle: 'Choose your plate', short: 'Jollof rice loaded with spicy asun goat meat', desc: 'Smoky jollof rice loaded with spicy, peppered asun (goat meat) chunks, onions and peppers.', options: PLATE },
      assorted_jollof: { name: 'Assorted Jollof Rice', price: 1500, img: 'assorted_jollof', rating: 4.8, kcal: 600, sizeOpts: true, optTitle: 'Choose your plate', short: 'Jollof rice with beef, shaki, ponmo & sausage', desc: 'Party jollof rice topped with assorted meats — beef, shaki, ponmo and sausage.', options: PLATE },
      native_rice_beans: { name: 'Native Rice & Beans', price: 1500, img: 'native_rice_beans', rating: 4.8, kcal: 540, sizeOpts: true, optTitle: 'Choose your plate', short: 'Palm-oil rice & beans with iru & greens', desc: 'Hearty native rice and beans cooked in palm oil with iru, dried fish and green vegetables.', options: PLATE },
      white_rice_beans: { name: 'White Rice & Beans', price: 1500, img: 'white_rice_beans', rating: 4.7, kcal: 520, sizeOpts: true, optTitle: 'Choose your plate', short: 'White rice & beans with stew and plantain', desc: 'Fluffy white rice and honey beans served with rich tomato stew and fried plantain.', options: PLATE },

      /* ---- PROTEIN ---- */
      turkey: { name: 'Turkey', price: 5000, img: 'turkey', detail: 48, rating: 4.9, kcal: 620, optTitle: 'Packaging', short: 'Grilled peppered turkey wings', desc: 'Juicy, peppered turkey wings grilled until golden and tossed in our spicy house sauce.', options: PACK },
      fish: { name: 'Fish', price: 1000, img: 'fish', rating: 4.8, kcal: 320, optTitle: 'Packaging', short: 'Golden crispy fried fish', desc: 'Golden fried fish — crispy on the outside and tender inside.', options: PACK },
      tail_fish: { name: 'Tail Fish', price: 2500, img: 'tail_fish', rating: 4.8, kcal: 380, optTitle: 'Packaging', short: 'Peppered catfish tail in fiery sauce', desc: 'Peppered catfish tail simmered in a fiery sauce with onions and sweet peppers.', options: PACK },
      chicken_lap: { name: 'Chicken Lap', price: 3000, img: 'chicken_lap', detail: 50, rating: 4.9, kcal: 560, optTitle: 'Packaging', short: 'Grilled chicken lap in peppered glaze', desc: 'Grilled chicken lap glazed in peppered sauce with onions and bell peppers.', options: PACK },
      chicken_chest: { name: 'Chicken Chest', price: 4500, img: 'chicken_chest', rating: 4.8, kcal: 480, optTitle: 'Packaging', short: 'Smoky grilled chicken breast', desc: 'Whole grilled chicken breast, juicy and smoky with a peppery glaze.', options: PACK },
      goat_meat: { name: 'Goat Meat', price: 1500, img: 'goat_meat', rating: 4.8, kcal: 430, optTitle: 'Packaging', short: 'Tender peppered goat meat', desc: 'Tender peppered goat meat sautéed with onions and bell peppers.', options: PACK },
      beef: { name: 'Beef', price: 700, img: 'peppered_beef', rating: 4.7, kcal: 380, optTitle: 'Packaging', short: 'Tender beef in fiery pepper sauce', desc: 'Tender beef chunks sautéed in a fiery pepper sauce with onions and sweet bell peppers.', options: PACK },
      boiled_eggs: { name: 'Boiled Eggs (Per One)', price: 400, img: 'boiled_eggs', rating: 4.7, kcal: 150, optTitle: 'How many?', short: 'Freshly boiled eggs, per one', desc: 'Freshly boiled eggs — order one or more to complete your meal.', options: [['1 Egg', 0], ['2 Eggs', 400], ['3 Eggs', 800]] },

      /* ---- EXTRAS ---- */
      plantain: { name: 'Plantain (3 pcs)', price: 500, img: 'plantain', rating: 4.8, kcal: 260, optTitle: 'Portion', short: 'Sweet golden fried plantain, 3 pieces', desc: 'Sweet, ripe fried plantain — three golden pieces per portion.', options: [['1 Portion (3 pcs)', 0], ['2 Portions (6 pcs)', 500]] },
      salad: { name: 'Salad', price: 500, img: 'salad', rating: 4.7, kcal: 180, optTitle: 'Portion', short: 'Fresh vegetable salad with creamy dressing', desc: 'Fresh vegetable salad with cabbage, cucumber, tomato, sweet corn and creamy dressing.', options: [['1 Portion', 0], ['2 Portions', 500]] },

      /* ---- DRINKS ---- */
      zobo: { name: 'Zobo', price: 1200, img: 'zobo', detail: 52, rating: 4.8, kcal: 120, optTitle: 'Packaging', short: 'Chilled hibiscus drink with pineapple & ginger', desc: 'Chilled hibiscus drink infused with pineapple, ginger and cloves — sweet, tart and refreshing.', options: PACK },
    },
  };
})();
