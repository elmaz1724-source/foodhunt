window.FOODHUNT_CATEGORIES = [
  {id:'burger',name:'Burger',emoji:'🍔'},
  {id:'doener',name:'Döner & Kebab',emoji:'🥙'},
  {id:'shawarma',name:'Shawarma',emoji:'🌯'},
  {id:'steak',name:'Steak',emoji:'🥩'},
  {id:'pizza',name:'Italienisch & Pizza',emoji:'🍕'},
  {id:'chicken',name:'Chicken & Koreanisch',emoji:'🍗'},
  {id:'street',name:'Street Food & Specials',emoji:'🌮'},
  {id:'asian',name:'Sushi & Asiatisch',emoji:'🍣'},
  {id:'ramen',name:'Ramen',emoji:'🍜'},
  {id:'albanian',name:'Albanische Küche',emoji:'🇦🇱'},
  {id:'balkan',name:'Balkan Street Food',emoji:'🥩'},
  {id:'desserts',name:'Cafés & Desserts',emoji:'☕'},
  {id:'brunch',name:'Brunch & Pancakes',emoji:'🥞'},
];
const rows = {
 burger: ["Burger Vision", "Traumkuh", "HOB’S", "Burger Loft", "Burger Heroes", "Superbad", "Jodie’s", "SMACO Smash Burger & Birria Tacos", "Dulf’s Burger", "Smashkönig"],
 doener: ["Antep Kebab House", "Siggys", "Özlem Köfte", "Batman", "Et Öz", "Pamukkale", "Mazador", "Lokmam", "Köfte 23", "Tadim Urfa", "Mis Tantuni", "Hakan Abi", "Honest Kebab", "Hardal", "Hazar Grill", "Kurtulan", "Ustam", "Döner Lab", "Urfa Street Food", "Traum Döner", "TimeOut Istanbul Streetfood"],
 shawarma: ["L’Amira", "Marina", "Levant Oriental Kitchen"],
 steak: ["Arizona", "MASH", "Theo’s"],
 pizza: ["L’Osteria", "60 Seconds to Napoli", "Giovannis", "Jill Neapolitanische Pizza", "Tazzi Pizza", "DaCaio", "Spaccaforno", "Farina meets Mehl", "Pizza Social Club"],
 chicken: ["Smiddys", "Der Holländer", "Josefs", "Schnitzery", "Kimchi Guys", "Your Fried Chicken", "Korea Chicken", "Seoul Station 1988"],
 street: ["Crazy Dogs", "Wrap Sache", "Bun’s", "Underdocks", "Caglar", "NYC Gyro", "Burrico", "Idikut Uyghur Restaurant"],
 asian: ["Aki Running Sushi", "Jam Jam Running Sushi", "Mr. Dumpling"],
 ramen: ["Kokomo Noodle Club"],
 albanian: ["Sofra", "Tradita", "Armends", "Konak", "Sharri"],
 balkan: ["Balkan Street Food – Burek & Ćevapčići"],
 desserts: ["Oakberry", "Lookma", "Cinnamood", "Cookie Couture", "Madame Croissant", "Giattelli", "Frida Frisch", "L’Artisan", "Cheesecake Heaven", "The Fontenay", "Backlava", "Alex", "Brühwerk", "Civat Café", "Island", "The No. 28", "Goose Café", "Palm", "The Crumble Lab", "HEFERL Patisserie & Backstube"],
 brunch: ["Pancake Panda"]
};
const marks = { 'Superbad':8.7, 'Burger Loft':8.4, 'HOB’S':8.0, 'Burger Heroes':7.8};
const suggested = new Set([
 'SMACO Smash Burger & Birria Tacos','Dulf’s Burger','Smashkönig','Traum Döner','TimeOut Istanbul Streetfood',
 'Levant Oriental Kitchen','Spaccaforno','Farina meets Mehl','Pizza Social Club','Korea Chicken','Seoul Station 1988',
 'Kokomo Noodle Club','Balkan Street Food – Burek & Ćevapčići','The Crumble Lab','HEFERL Patisserie & Backstube','Pancake Panda'
]);
window.FOODHUNT_SPOTS = Object.entries(rows).flatMap(([category,names])=>names.map((name,i)=>({
 id:category+'-'+i,name,category,score:marks[name]??null,visited:marks[name]!=null,suggested:suggested.has(name),
 favorite:false,dish:'',note:'',addedAt:'2026-10-23'
})));

// MK food guide: curated, untested suggestions, no imported public ratings.
window.FOODHUNT_SPOTS.push(...[
  [
    "tetovo",
    "the-spot",
    "The Spot",
    "burger",
    "Marshal Tito 76",
    "Smash Burger oder Dirty Mac"
  ],
  [
    "tetovo",
    "plaset",
    "Plaset Doner & Burger",
    "burger",
    "Marshal Tito 5",
    "Americano Burger oder Prime Smash"
  ],
  [
    "tetovo",
    "burger-house",
    "Burger House",
    "burger",
    "",
    "Cheeseburger"
  ],
  [
    "tetovo",
    "tajo",
    "Tajo Burger 1989",
    "burger",
    "Marshal Tito 54",
    "Burger mit Ei"
  ],
  [
    "tetovo",
    "texas",
    "Texas Crispy Chicken",
    "chicken",
    "Marshal Tito 16/2",
    "Original Chicken Sandwich oder Texas Fingers"
  ],
  [
    "tetovo",
    "das-donner-haus",
    "Das Donner Haus",
    "doener",
    "Marshal Tito",
    "Dürüm"
  ],
  [
    "tetovo",
    "brumarte",
    "Brumarte",
    "pizza",
    "Boris Kidrich 21",
    "Neapolitanische Pizza"
  ],
  [
    "tetovo",
    "kod",
    "KØD Steak Bar",
    "steak",
    "Ulica 113",
    "Dry-Aged Steak"
  ],
  [
    "tetovo",
    "maxhar",
    "Qebaptore Maxhar",
    "balkan",
    "19 Novembri 13",
    "Qebapa"
  ],
  [
    "tetovo",
    "patara",
    "Patara",
    "doener",
    "Ilindenit 94/1",
    "Pide oder Lahmacun"
  ],
  [
    "tetovo",
    "burek-adriana",
    "Burek Adriana",
    "balkan",
    "Jane Sandanski 62",
    "Fleischburek mit Joghurt"
  ],
  [
    "tetovo",
    "amfora",
    "Amfora",
    "desserts",
    "Todor Cipovski – Merdjan",
    "Hausgemachtes Eis"
  ],
  [
    "gostivar",
    "locos",
    "Locos Burger",
    "burger",
    "Zivko Brajkovski 43",
    "Loco Jalapeño Burger"
  ],
  [
    "gostivar",
    "m-since-1993",
    "M since 1993",
    "burger",
    "Sretko Krsteski 2",
    "House Smashburger"
  ],
  [
    "gostivar",
    "amigo",
    "AMIGO 1 Fast-Food House",
    "burger",
    "",
    "Klassischer Burger"
  ],
  [
    "gostivar",
    "daka",
    "Qebaptore DAKA",
    "chicken",
    "",
    "Holzkohle-Hähnchen"
  ],
  [
    "gostivar",
    "royal-doner",
    "Royal Doner",
    "doener",
    "Major Cede Filipovski 1/3",
    "Mixed Döner"
  ],
  [
    "gostivar",
    "dolcino",
    "Pizza Dolcino",
    "pizza",
    "Svetozar Peposki 23a",
    "Pizza Dolcino oder Solenki"
  ],
  [
    "gostivar",
    "brioni",
    "Brioni",
    "steak",
    "Sretko Krsteski",
    "Steak"
  ],
  [
    "gostivar",
    "imperial",
    "Hotel Restaurant Imperial",
    "steak",
    "E65",
    "Steak vom Grill"
  ],
  [
    "gostivar",
    "vitamin-aga",
    "Vitamin Aga Kebab Omer",
    "balkan",
    "18-ti Noemvri",
    "Qebapa"
  ],
  [
    "gostivar",
    "bakery-sach",
    "Bakery Sach",
    "balkan",
    "Borche Jovanovski",
    "Saç-Burek"
  ],
  [
    "gostivar",
    "extra-baklava",
    "Extra Baklava",
    "desserts",
    "18-ti Noemvri 144",
    "Pistazien-Baklava oder Cold Baklava"
  ]
].map(([cityKey,slug,name,category,street,tip])=>{
 const city=cityKey==='tetovo'?'Tetovo':'Gostivar';
 return {id:'mk-'+cityKey+'-'+slug,name,category,city,address:[street,city,'Nordmazedonien'].filter(Boolean).join(', '),score:null,valueScore:null,visited:false,suggested:true,favorite:false,dish:'',note:'Probieren: '+tip,products:[],addedAt:'2026-12-26'};
}));

// Foodhunt Macedonia guide expansion, 2026-12-30. Unrated discoveries.
window.FOODHUNT_SPOTS.push(...[
  [
    "tetovo",
    "lappetit",
    "L’Appetit Restaurant",
    "pizza",
    "",
    "Pasta oder Rumpsteak"
  ],
  [
    "tetovo",
    "boheme",
    "Boheme Fine Dining",
    "steak",
    "Boris Kidrič",
    "Risotto oder Grillfleisch"
  ],
  [
    "tetovo",
    "lartana",
    "Restaurant Lartana",
    "steak",
    "Street 120 no. 2",
    "Steak mit Aussicht"
  ],
  [
    "tetovo",
    "bocata",
    "Bocata",
    "pizza",
    "Marshal Tito 46",
    "Pasta oder mexikanische Gerichte"
  ],
  [
    "tetovo",
    "madrina",
    "Madrina Boutique Kitchen & Bar",
    "pizza",
    "Bane Stefanoski",
    "Pasta oder Chili Chicken"
  ],
  [
    "tetovo",
    "dante",
    "Dante Restaurant & Pizzeria",
    "pizza",
    "",
    "Pasta oder Pizza"
  ],
  [
    "tetovo",
    "crater",
    "Crater Pasta",
    "pizza",
    "",
    "Pasta"
  ],
  [
    "tetovo",
    "noor",
    "Restaurant NOOR",
    "brunch",
    "Todor Cipovski Merdjan 5",
    "Noor Protein Bowl"
  ],
  [
    "tetovo",
    "matranc",
    "Qebaptore Matranç",
    "balkan",
    "",
    "Gemischter Grillteller"
  ],
  [
    "tetovo",
    "nobel",
    "Burektore Nobel",
    "balkan",
    "",
    "Burek"
  ],
  [
    "tetovo",
    "royal-as",
    "Burektore Royal-As",
    "balkan",
    "",
    "Käseburek"
  ],
  [
    "tetovo",
    "bonami",
    "Bona’mi",
    "desserts",
    "",
    "Kuchen und Kaffee"
  ],
  [
    "tetovo",
    "dada",
    "Dada Specialty Coffee",
    "desserts",
    "",
    "Kaffee"
  ],
  [
    "gostivar",
    "tivko",
    "Restaurant Tivko Katce",
    "balkan",
    "",
    "Lamm oder Kalbfleisch aus dem Ofen"
  ],
  [
    "gostivar",
    "pella",
    "Pella Restaurant",
    "steak",
    "Zivko Brajkoski 33",
    "Burger oder mediterrane Küche"
  ],
  [
    "gostivar",
    "de-galleria",
    "De Galleria",
    "steak",
    "",
    "Steak oder Pasta"
  ],
  [
    "gostivar",
    "city-grill",
    "City Grill",
    "steak",
    "Goce Delcev",
    "Grillsteak"
  ],
  [
    "gostivar",
    "fresh",
    "Fresh",
    "burger",
    "",
    "Cheeseburger"
  ],
  [
    "gostivar",
    "bros",
    "Bro’s Burger",
    "burger",
    "",
    "Cheeseburger"
  ],
  [
    "gostivar",
    "minjon",
    "Minjon Restaurant",
    "pizza",
    "",
    "Pizza"
  ],
  [
    "gostivar",
    "rozafa",
    "Rozafa Pizza Bar",
    "pizza",
    "",
    "Pizza"
  ],
  [
    "gostivar",
    "pizza-break",
    "Pizza Break",
    "pizza",
    "",
    "Pizza"
  ],
  [
    "gostivar",
    "twins",
    "Pizza Bar Twins",
    "pizza",
    "",
    "Pizza"
  ],
  [
    "gostivar",
    "picasso",
    "Picasso",
    "desserts",
    "Riverside of Brotherly Solidarity",
    "Kuchen oder Kaffee"
  ],
  [
    "gostivar",
    "rekord",
    "Rekord",
    "desserts",
    "",
    "Trileçe oder Baklava"
  ],
  [
    "gostivar",
    "sultan-saray",
    "Sultan Saray Pesrevzade",
    "brunch",
    "Boris Kidric 86",
    "Türkisches Frühstück oder Künefe"
  ],
  [
    "gostivar",
    "bbc",
    "Pizza & Restaurant BBC",
    "pizza",
    "",
    "Pizza oder Chickenburger"
  ],
  [
    "region",
    "bakal",
    "Bakal",
    "balkan",
    "Marshal Tito 44",
    "Kalbfleisch unter dem Sač",
    "Brvenica"
  ],
  [
    "region",
    "parajsa",
    "Parajsa e Sharrit",
    "albanian",
    "",
    "Tavë Sharrit",
    "Gajre"
  ],
  [
    "region",
    "mijaks",
    "House of Mijaks",
    "balkan",
    "",
    "Tavče gravče oder Pljeskavica",
    "Rostuše"
  ],
  [
    "region",
    "trnica",
    "Korab Trnica",
    "balkan",
    "",
    "Kačamak",
    "Trnica"
  ],
  [
    "region",
    "tutto",
    "Hotel Tutto",
    "balkan",
    "",
    "Regionale Bergküche",
    "Janče"
  ],
  [
    "region",
    "antep",
    "Antep Baklava Gostivar - HQ",
    "desserts",
    "R1206",
    "Pistazien-Baklava",
    "Debreshe"
  ],
  [
    "region",
    "konak",
    "Restoran Konak",
    "balkan",
    "",
    "Regionale Küche",
    "Dolno Jelovce"
  ]
].map(([cityKey,slug,name,category,street,tip,regionCity])=>{
 const city=regionCity||(cityKey==='tetovo'?'Tetovo':'Gostivar');
 return {id:'mk-'+cityKey+'-'+slug,name,category,city,address:[street,city,'Nordmazedonien'].filter(Boolean).join(', '),score:null,valueScore:null,visited:false,suggested:true,favorite:false,dish:'',note:'Probieren: '+tip,products:[],addedAt:'2026-12-30'};
}));

// Kosovo food guide: curated untested suggestions, 2026-12-30.
window.FOODHUNT_SPOTS.push(...[
  [
    "Prishtina",
    "beksefers",
    "Beksefer’s Steakhouse",
    "steak",
    "Ramiz Cërrnica",
    "Ribeye"
  ],
  [
    "Prishtina",
    "master",
    "Master Steakhouse",
    "steak",
    "Faruk Begolli",
    "Ribeye oder T-Bone"
  ],
  [
    "Prishtina",
    "churrasco",
    "Churrasco I Steakhouse",
    "steak",
    "Fehmi Agani 76",
    "Ribeye"
  ],
  [
    "Prishtina",
    "thana",
    "Thana & Redon",
    "steak",
    "Sheshi Ibrahim Rugova",
    "Saisonales Menü"
  ],
  [
    "Prishtina",
    "salt",
    "SALT Prishtina",
    "asian",
    "Fehmi Agani 2",
    "Sushi oder mediterrane Küche"
  ],
  [
    "Prishtina",
    "gresa",
    "Princesha Gresa",
    "steak",
    "Fehmi Agani 170",
    "Rinderfilet"
  ],
  [
    "Prishtina",
    "soma",
    "Soma Slow Food",
    "albanian",
    "Gërmia",
    "Saisonale regionale Küche"
  ],
  [
    "Prishtina",
    "liburnia",
    "Liburnia",
    "albanian",
    "",
    "Lamm oder Paqë"
  ],
  [
    "Prishtina",
    "renaissance",
    "Renaissance",
    "albanian",
    "",
    "Saisonales Menü"
  ],
  [
    "Prishtina",
    "illyrian",
    "Illyrian Castle",
    "albanian",
    "Holger Petersen",
    "Lamm und Fli"
  ],
  [
    "Prishtina",
    "shaban",
    "Qebaptore Shaban",
    "balkan",
    "",
    "Qebapa"
  ],
  [
    "Prishtina",
    "picadilly",
    "Burektore Picadilly",
    "balkan",
    "",
    "Fleischburek"
  ],
  [
    "Prishtina",
    "mama",
    "Mama Mantia",
    "balkan",
    "Bajram Kelmendi 35",
    "Mantia"
  ],
  [
    "Prishtina",
    "smash-co",
    "Smash Burger CO - Qafa",
    "burger",
    "",
    "Smashburger"
  ],
  [
    "Prishtina",
    "smash-tirana",
    "Smash Burger Tirana Prishtina",
    "burger",
    "M567+728",
    "Double Smashburger"
  ],
  [
    "Prishtina",
    "munchies",
    "Munchies Smash Burgers",
    "burger",
    "",
    "Smashburger"
  ],
  [
    "Prishtina",
    "heavy-hit",
    "HEAVY HIT Burgers - Shesh",
    "burger",
    "",
    "Burger"
  ],
  [
    "Prishtina",
    "smash-prishtina",
    "Smashburger Prishtina",
    "burger",
    "",
    "Cheese Royal Burger"
  ],
  [
    "Prishtina",
    "urban",
    "Urban Gastrolounge",
    "chicken",
    "Justiniani 12",
    "Chicken Fingers"
  ],
  [
    "Prishtina",
    "sojubar",
    "Sojubar",
    "chicken",
    "Lakrishtë",
    "Korean Fried Chicken"
  ],
  [
    "Prishtina",
    "donera",
    "Donera",
    "doener",
    "",
    "Döner"
  ],
  [
    "Prishtina",
    "hook",
    "Hook Fish&Chips",
    "street",
    "",
    "Fish & Chips"
  ],
  [
    "Prishtina",
    "lotta",
    "Lotta Napoletana",
    "pizza",
    "Meto Bajraktari 26",
    "Neapolitanische Pizza"
  ],
  [
    "Prishtina",
    "jana",
    "Jana Napoletana Pizza",
    "pizza",
    "Hajdar Dushi 30",
    "Neapolitanische Pizza"
  ],
  [
    "Prishtina",
    "pastatore",
    "Pastatore Eatery",
    "pizza",
    "Fehmi Agani 48/1",
    "Frische Pasta"
  ],
  [
    "Prishtina",
    "capvin",
    "Capvin13",
    "pizza",
    "Rruga B 178",
    "Neapolitanische Pizza"
  ],
  [
    "Prishtina",
    "ponte",
    "Ponte Vecchio",
    "pizza",
    "Fehmi Agani",
    "Pasta Ponte Vecchio"
  ],
  [
    "Prishtina",
    "basilico",
    "Basilico",
    "pizza",
    "",
    "Pasta oder Pizza"
  ],
  [
    "Prishtina",
    "sushico",
    "SushiCo",
    "asian",
    "Enver Zymberi",
    "Sushi"
  ],
  [
    "Prishtina",
    "gorkha",
    "Himalayan Gorkha",
    "asian",
    "",
    "Nepalesische Küche"
  ],
  [
    "Prishtina",
    "baba",
    "Baba Ganoush Meze",
    "street",
    "Johan V Hahn",
    "Falafel und Mezze"
  ],
  [
    "Prishtina",
    "ginger",
    "Ginger Brunchery",
    "brunch",
    "Ali Pashë Tepelena",
    "Truffle Egg Croissant"
  ],
  [
    "Prishtina",
    "anna",
    "ANNA’s Brunch",
    "brunch",
    "",
    "Chicken Crunch Sandwich"
  ],
  [
    "Prishtina",
    "bon-bouquet",
    "Bon Bouquet Café & Lounge",
    "brunch",
    "Behije Dashi 37",
    "Shakshuka"
  ],
  [
    "Prishtina",
    "tartine",
    "Tartine",
    "brunch",
    "Fehmi Agani 46/2",
    "Tartine und Cheesecake"
  ],
  [
    "Prishtina",
    "sonder",
    "Sonder",
    "brunch",
    "Ukë Bytyçi",
    "Hausgemachte Bagels"
  ],
  [
    "Prishtina",
    "dotte",
    "dotte",
    "desserts",
    "Shaqir Ingrishta",
    "Cheesecake"
  ],
  [
    "Prishtina",
    "missini",
    "MISSINI Sweets",
    "desserts",
    "Garibaldi 44",
    "Trileçe oder Baklava"
  ],
  [
    "Prishtina",
    "elida",
    "Elida Sweet Shop",
    "desserts",
    "Luan Haradinaj",
    "Eis und Kuchen"
  ],
  [
    "Prishtina",
    "hamari",
    "Hamari Agroturizëm",
    "albanian",
    "Zllatar - Gërmi",
    "Langsam gegartes Lamm"
  ],
  [
    "Fushë Kosovë",
    "sarajeva",
    "Sarajeva Steak House - Central Park",
    "steak",
    "Central Park",
    "Steak"
  ],
  [
    "Fushë Kosovë",
    "lejza",
    "Lejza Bio Restaurant",
    "albanian",
    "Hamdi Grajçevci",
    "Fli und Pite"
  ],
  [
    "Lipjan",
    "menam",
    "Menám Restaurant & Steak House",
    "steak",
    "Hajredin Bajrami",
    "T-Bone Steak"
  ],
  [
    "Podujeva",
    "ora",
    "Restaurant ORA",
    "albanian",
    "Straße Podujeva–Merdare km 4",
    "Traditionelle Küche"
  ],
  [
    "Ferizaj",
    "vera",
    "La Vera Napoletana",
    "pizza",
    "Tahir Sinani",
    "Neapolitanische Pizza"
  ],
  [
    "Ferizaj",
    "pompeii",
    "POMPEII Kitchen",
    "pizza",
    "Ahmet Kaçiku",
    "Pizza oder Risotto"
  ],
  [
    "Ferizaj",
    "steakhouse",
    "Steakhouse Restaurant",
    "steak",
    "Ahmet Kaçiku",
    "Steak oder Philly Cheesesteak"
  ],
  [
    "Ferizaj",
    "bifurkacioni",
    "Restaurant Bifurkacioni",
    "albanian",
    "Idriz Ajeti",
    "Fisch oder Grillgerichte"
  ],
  [
    "Ferizaj",
    "thai",
    "Thai Food House",
    "asian",
    "Sojevë, Beau Biden Street",
    "Tom Yum oder Pad Kra Pao"
  ],
  [
    "Prizren",
    "syla",
    "Te Syla",
    "balkan",
    "Shadërvan",
    "Qebapa"
  ],
  [
    "Prizren",
    "ura",
    "Qebaptore Ura e Gurit",
    "balkan",
    "",
    "Gjevrek oder Qebapa"
  ],
  [
    "Prizren",
    "ramqe",
    "Qebaptore Ramqe",
    "balkan",
    "Ortakoll",
    "Qebapa"
  ],
  [
    "Prizren",
    "marashi",
    "Marashi",
    "albanian",
    "",
    "Steak oder Fisch"
  ],
  [
    "Prizren",
    "ambient",
    "Ambient Restaurant",
    "albanian",
    "Shadërvan",
    "Tavë kosi"
  ],
  [
    "Prizren",
    "tiffany",
    "Tiffany",
    "albanian",
    "",
    "Traditionelle Gerichte"
  ],
  [
    "Prizren",
    "nostra",
    "Napoletana Nostra",
    "pizza",
    "Marin Barleti 12",
    "Neapolitanische Pizza"
  ],
  [
    "Prizren",
    "akdeniz",
    "Akdeniz",
    "doener",
    "",
    "Pide"
  ],
  [
    "Prizren",
    "banana",
    "Bananasplit Plus",
    "desserts",
    "",
    "Eis und Shpricer"
  ],
  [
    "Peja",
    "cardak",
    "Restaurant Çardak Family",
    "albanian",
    "Mbretëresha Teutë 101",
    "Gemischter Grillteller"
  ],
  [
    "Peja",
    "violinat",
    "Taverna 2 Violinat",
    "chicken",
    "Tepelena",
    "Hähnchen"
  ],
  [
    "Peja",
    "kulla",
    "Kulla e Zenel Beut",
    "albanian",
    "Gjevat Begolli 71",
    "Regionale Küche"
  ],
  [
    "Peja",
    "kings",
    "King’s",
    "pizza",
    "Mbretëresha Teutë",
    "Pizza oder Pasta"
  ],
  [
    "Peja",
    "guri",
    "Guri i Kuq",
    "albanian",
    "Rugova",
    "Regionale Bergküche"
  ],
  [
    "Gjilan",
    "tappo",
    "Tappo Napoletano",
    "pizza",
    "Muharrem Ibrahimi",
    "Neapolitanische Pizza"
  ],
  [
    "Gjilan",
    "semis",
    "Semi’s Pizza and Pasta",
    "pizza",
    "Sofa Rugova 12",
    "Holzofenpizza"
  ],
  [
    "Gjilan",
    "raqa",
    "Raqa’s Grill",
    "burger",
    "Adem Jashari",
    "Klassischer Burger"
  ],
  [
    "Gjilan",
    "planet",
    "Resort Planet",
    "albanian",
    "Kmetovc",
    "Flija"
  ],
  [
    "Gjakova",
    "mario",
    "Mario Napolitano",
    "pizza",
    "Gjon Nikollë Kazazi 78",
    "Neapolitanische Pizza"
  ],
  [
    "Gjakova",
    "hani",
    "Hani i Haraçisë",
    "albanian",
    "Abedin Tërbeshi 69",
    "Traditionelle Küche"
  ],
  [
    "Gjakova",
    "kulla",
    "Restaurant Kulla",
    "albanian",
    "",
    "Lammeintopf"
  ],
  [
    "Gjakova",
    "jaki",
    "Jaki Grill",
    "balkan",
    "Gjon Nikollë Kazazi",
    "Grillfleisch"
  ],
  [
    "Gjakova",
    "oxygen",
    "Oxygen",
    "brunch",
    "",
    "Frühstück"
  ],
  [
    "Mitrovica",
    "koha",
    "Restaurant Koha",
    "albanian",
    "Isa Boletini Boulevard",
    "Albanische Küche"
  ],
  [
    "Mitrovica",
    "sinia",
    "Sinia",
    "street",
    "Liqeni Akumulues",
    "Essen mit Seeblick"
  ],
  [
    "Mitrovica",
    "adriatiku",
    "Adriatiku Bakery",
    "balkan",
    "",
    "Perec"
  ]
].map(([city,slug,name,category,street,tip])=>({
 id:'xk-'+city.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,'-')+'-'+slug,name,category,city,address:[street,city,'Kosovo'].filter(Boolean).join(', '),score:null,valueScore:null,visited:false,suggested:true,favorite:false,dish:'',note:'Probieren: '+tip,products:[],addedAt:'2026-12-30'
})));
