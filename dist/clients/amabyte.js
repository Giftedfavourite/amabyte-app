/* AmaByte demo storefront — the platform owner's own menu.
   This file is the template for every new client: copy it to clients/<slug>.js and edit. */

/* Optional real backend (Supabase). Leave empty for demo mode; fill url + anonKey to enable real accounts,
   orders and the admin dashboard (see README → "Real orders, accounts & admin"). */
window.BACKEND = {
  url: '',
  anonKey: '',
};

window.CLIENT = {
  id: 'amabyte',
  name: 'AmaByte',
  sub: 'Food Delivery',
  tagline: 'Where hunger meets speed',
  logo: 'assets/logo-mark.png',

  delivery: { fee: 1000, freeFrom: 10000, vatRate: 0.075 },
  promoCode: 'AMABYTE30',
  promos: {
    main: { off: '30% OFF', title: 'Get 30% OFF on your first order', sub: 'Use code AMABYTE30 at checkout' },
    alt: { off: '-30%', title: 'Free delivery on orders over ₦10,000', sub: 'Today only · Use code LAGOS25' },
  },

  contact: {
    phone: '+234 801 234 5678',
    website: 'www.amabyte.ng',
    whatsapp: '+234 809 876 5432',
    facebook: 'facebook.com/amabyte',
    instagram: '@amabyte',
  },
  courier: { name: 'Tunde Bakare', photo: 'rider' },
  support: { name: 'Amaka', photo: 'support' },

  categories: [
    { name: 'Rice', icon: 'rice', dishes: ['jollof', 'jollof_beef', 'fried_rice', 'fried_rice_beef'] },
    { name: 'Soups', icon: 'soup', dishes: ['egusi', 'semo_beef', 'semo'] },
    { name: 'Pasta', icon: 'pasta', dishes: ['spaghetti', 'noodles'] },
    { name: 'Grill', icon: 'skewer', dishes: ['wings', 'shawarma', 'peppered_beef', 'suya'] },
    { name: 'Drinks', icon: 'drink', dishes: ['zobo', 'chapman'] },
  ],

  grid: {
    best: ['jollof_beef', 'shawarma', 'wings', 'egusi', 'suya', 'fried_rice_beef'],
    rec: ['spaghetti', 'jollof', 'zobo', 'peppered_beef'],
    fav: ['jollof_beef', 'shawarma', 'egusi', 'wings', 'suya', 'chapman'],
    hero: 'suya',
  },
  home: {
    cards: ['jollof_beef', 'egusi', 'shawarma', 'wings'],
    rec: ['zobo', 'fried_rice', 'spaghetti', 'suya'],
  },
  demo: {
    cart: ['jollof_beef', 'zobo'],
    favs: ['jollof_beef', 'shawarma', 'egusi', 'wings'],
  },
  reviewDish: 'wings',
  newDishText: 'Beef Suya is now on the menu. Char-grilled, spicy and ready to order!',

  dishes: {
    jollof: { name: 'Jollof Rice', price: 2500, img: 'jollof', detail: 44, rating: 4.8, kcal: 520, optTitle: 'Choose your protein', short: 'Smoky party jollof with fried plantain', desc: 'Smoky party-style jollof rice slow-cooked in rich tomato and pepper sauce, served with sweet fried plantain.', options: [['No Extra Protein', 0], ['Extra Beef', 1000], ['Grilled Chicken', 2000], ['Fried Plantain', 500]] },
    jollof_beef: { name: 'Jollof Rice with Beef', price: 3500, img: 'jollof_beef', detail: 44, rating: 4.9, kcal: 680, optTitle: 'Add extras', short: 'Smoky party jollof topped with peppered beef', desc: 'Smoky party-style jollof rice topped with tender chunks of peppered beef and sweet fried plantain.', options: [['As Is', 0], ['Extra Beef', 1000], ['Grilled Turkey', 2500], ['Fried Plantain', 500]] },
    fried_rice: { name: 'Fried Rice', price: 2500, img: 'fried_rice', detail: 44, rating: 4.7, kcal: 540, optTitle: 'Choose your protein', short: 'Colourful Nigerian fried rice with veggies', desc: 'Colourful Nigerian fried rice with mixed vegetables, sweet corn and liver, served with fried plantain.', options: [['No Extra Protein', 0], ['Extra Beef', 1000], ['Grilled Chicken', 2000], ['Fried Plantain', 500]] },
    fried_rice_beef: { name: 'Fried Rice with Beef', price: 3500, img: 'fried_rice_beef', detail: 44, rating: 4.8, kcal: 700, optTitle: 'Add extras', short: 'Nigerian fried rice with peppered beef', desc: 'Colourful Nigerian fried rice loaded with vegetables, topped with peppered beef and fried plantain.', options: [['As Is', 0], ['Extra Beef', 1000], ['Grilled Turkey', 2500], ['Fried Plantain', 500]] },
    egusi: { name: 'Egusi Soup', price: 2500, img: 'egusi', detail: 46, rating: 4.9, kcal: 480, optTitle: 'Complete your soup', short: 'Melon-seed soup with ugu, beef & stockfish', desc: 'Rich melon-seed soup simmered with ugu leaves, tender beef and stockfish. Served piping hot.', options: [['Soup Only', 0], ['Add Semo (Eba)', 500], ['Add Beef', 1000], ['Add Stockfish', 1500]] },
    semo_beef: { name: 'Semo and Beef', price: 1500, img: 'semo_beef', detail: 46, rating: 4.8, kcal: 560, optTitle: 'Make it a combo', short: 'Semo with peppered beef & tomato stew', desc: 'Soft semolina swallow served with tender peppered beef and our rich house tomato stew.', options: [['As Is', 0], ['Extra Semo', 500], ['Extra Beef', 1000], ['Add Moi Moi', 1000]] },
    semo: { name: 'Semo (Eba)', price: 500, img: 'semo', detail: 46, rating: 4.6, kcal: 280, optTitle: 'Add to your swallow', short: 'Smooth semolina swallow', desc: 'A smooth, freshly made semolina swallow — the perfect partner for any Nigerian soup.', options: [['Plain Semo', 0], ['Peppered Beef', 1000], ['Fried Plantain', 500], ['Moi Moi', 1000]] },
    spaghetti: { name: 'Stir-fried Spaghetti', price: 2000, img: 'spaghetti', detail: 54, rating: 4.8, kcal: 510, optTitle: 'Make it a meal', short: 'Wok-tossed spaghetti with peppers & Nigerian spice', desc: 'Wok-tossed spaghetti with sweet peppers, onions, tomatoes and a kick of Nigerian spice.', options: [['Regular', 0], ['Add Fried Egg', 500], ['Add Beef', 1000], ['Add Grilled Chicken', 2000]] },
    noodles: { name: 'Noodles & Egg', price: 1500, img: 'noodles', detail: 54, rating: 4.7, kcal: 480, optTitle: 'Add extras', short: 'Stir-fried noodles topped with fried egg', desc: 'Hot stir-fried noodles tossed with peppers and vegetables, topped with a golden fried egg.', options: [['Regular', 0], ['Extra Egg', 500], ['Extra Sausage', 500], ['Add Beef', 1000]] },
    wings: { name: 'Chicken Wings', price: 2500, img: 'wings', detail: 50, rating: 4.9, kcal: 620, optTitle: 'Choose your extras', short: 'Crispy wings in a smoky suya-pepper glaze', desc: 'Crispy, juicy chicken wings tossed in our smoky suya-pepper glaze. Served with onion rings.', options: [['Classic', 0], ['Extra Wings (2 pcs)', 1000], ['Peppered Dip', 500], ['Coleslaw', 500]] },
    shawarma: { name: 'Shawarma', price: 2000, img: 'shawarma', detail: 48, rating: 4.8, kcal: 580, optTitle: 'Add extras', short: 'Grilled chicken & beef wrap with creamy chilli sauce', desc: 'Grilled chicken and beef wrapped in warm pita with cabbage, onions and creamy chilli sauce.', options: [['Regular', 0], ['Extra Chicken', 1000], ['Extra Beef', 1000], ['Extra Sausage', 500]] },
    peppered_beef: { name: 'Peppered Beef', price: 1000, img: 'peppered_beef', detail: 48, rating: 4.9, kcal: 430, optTitle: 'Add extras', short: 'Tender beef in fiery pepper sauce', desc: 'Tender beef chunks sautéed in a fiery pepper sauce with onions and sweet bell peppers.', options: [['Regular', 0], ['Extra Portion', 1000], ['Fried Plantain', 500], ['Moi Moi', 1000]] },
    suya: { name: 'Beef Suya', price: 2500, img: 'suya', detail: 48, rating: 4.8, kcal: 470, optTitle: 'Add extras', short: 'Char-grilled beef skewers with yaji spice', desc: 'Char-grilled beef skewers rubbed in spicy yaji, served with sliced onions and tomatoes.', options: [['Regular', 0], ['Extra Skewer', 1000], ['Grilled Onions', 500], ['Coleslaw', 500]] },
    zobo: { name: 'Zobo Drink', price: 1000, img: 'zobo', detail: 52, rating: 4.7, kcal: 110, optTitle: 'Choose your size', short: 'Chilled hibiscus drink with pineapple & ginger', desc: 'Chilled hibiscus drink infused with pineapple, ginger and cloves. Sweet, tart and refreshing.', options: [['Regular', 0], ['Large Size', 500], ['Extra Ginger', 500], ['Add Pineapple', 500]] },
    chapman: { name: 'Chapman', price: 1500, img: 'chapman', detail: 52, rating: 4.8, kcal: 180, optTitle: 'Choose your size', short: 'Fizzy Fanta, Sprite & blackcurrant mocktail', desc: "Nigeria's favourite mocktail — fizzy Fanta, Sprite and blackcurrant with cucumber and lime.", options: [['Regular', 0], ['Large Size', 500], ['Extra Lime', 500], ['Cucumber Slices', 500]] },
  },
};
