// Made by scripts/trades.py from main-app/apps/api/templates/*.json (the business templates). Do not edit by hand.
import type { TemplateGroup, TemplateTrade } from './trades'

export const TEMPLATE_GROUPS: TemplateGroup[] = [
 {
  "key": "group_a",
  "name": "Shop",
  "about": "Buy and sell ready goods (kirana, stationery, electronics)",
  "blocks": [
   "stock",
   "purchases",
   "repack"
  ],
  "comesWith": [],
  "resellOnly": true
 },
 {
  "key": "group_b",
  "name": "Fashion & jewellery",
  "about": "Items by size, colour or weight",
  "blocks": [
   "stock",
   "purchases"
  ],
  "comesWith": [],
  "resellOnly": true
 },
 {
  "key": "group_c",
  "name": "Licensed goods",
  "about": "Liquor or medicines with licence rules",
  "blocks": [
   "stock",
   "purchases"
  ],
  "comesWith": [],
  "resellOnly": true
 },
 {
  "key": "group_d",
  "name": "Restaurant & food",
  "about": "Dishes made to order with recipes",
  "blocks": [
   "stock",
   "make",
   "restaurant",
   "purchases"
  ],
  "comesWith": [],
  "resellOnly": false
 },
 {
  "key": "group_e",
  "name": "Make & sell",
  "about": "Bake or make in batches, then sell",
  "blocks": [
   "stock",
   "make"
  ],
  "comesWith": [],
  "resellOnly": false
 },
 {
  "key": "group_f",
  "name": "Services & repairs",
  "about": "Services that use materials or parts",
  "blocks": [
   "stock",
   "jobs",
   "purchases"
  ],
  "comesWith": [
   "services"
  ],
  "resellOnly": false
 },
 {
  "key": "group_g",
  "name": "Classes & appointments",
  "about": "Tuition, gym, salon slots, consulting",
  "blocks": [
   "appointments",
   "purchases"
  ],
  "comesWith": [
   "services"
  ],
  "resellOnly": false
 },
 {
  "key": "group_h",
  "name": "Rooms & stays",
  "about": "Rooms let by the night",
  "blocks": [
   "hotel",
   "purchases"
  ],
  "comesWith": [
   "services"
  ],
  "resellOnly": false
 },
 {
  "key": "group_i",
  "name": "Projects & contracts",
  "about": "Site work billed by stage",
  "blocks": [
   "projects",
   "stock",
   "purchases"
  ],
  "comesWith": [
   "services"
  ],
  "resellOnly": false
 },
 {
  "key": "group_j",
  "name": "Wholesale & distribution",
  "about": "Cases, price lists, routes",
  "blocks": [
   "stock",
   "purchases",
   "distribution"
  ],
  "comesWith": [],
  "resellOnly": true
 }
]

export const TEMPLATE_TRADES: TemplateTrade[] = [
 {
  "key": "bakery",
  "name": "Bakery",
  "settings": "Bakery settings",
  "groups": [
   "group_e",
   "group_d"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "ordersForLater"
  ],
  "canAdd": [
   "restaurant"
  ],
  "makes": true,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "bakery",
   "cake shop",
   "bakers",
   "patisserie"
  ],
  "categories": [
   "Baking ingredients",
   "Breads & buns",
   "Cakes & pastries",
   "Cookies & rusks",
   "Puffs & savouries",
   "Bought-in items"
  ]
 },
 {
  "key": "cafe",
  "name": "Cafe",
  "settings": "Cafe settings",
  "groups": [
   "group_d",
   "group_e"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [
   "hotel"
  ],
  "makes": true,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "cafe",
   "coffee shop",
   "tea stall",
   "chai shop",
   "juice bar"
  ],
  "categories": [
   "Kitchen",
   "Vegetables & fruit",
   "Dairy",
   "Meat, chicken & fish",
   "Grocery & spices",
   "Hot drinks",
   "Cold drinks & shakes",
   "Snacks & fast food",
   "Desserts",
   "Bakes & cakes"
  ]
 },
 {
  "key": "caterer",
  "name": "Caterer",
  "settings": "Caterer settings",
  "groups": [
   "group_d",
   "group_e"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "services",
   "ordersForLater"
  ],
  "canAdd": [
   "rentals"
  ],
  "makes": true,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "caterer",
   "catering",
   "halwai",
   "tiffin",
   "event food"
  ],
  "categories": [
   "Kitchen",
   "Vegetables & fruit",
   "Dairy",
   "Meat, chicken & fish",
   "Grocery & spices",
   "Starters",
   "Soups & salads",
   "Main course",
   "Breads",
   "Rice & biryani",
   "Chinese",
   "South Indian",
   "Snacks & fast food",
   "Desserts",
   "Drinks",
   "Plates & packages"
  ]
 },
 {
  "key": "clinic",
  "name": "Clinic",
  "settings": "Clinic settings",
  "groups": [
   "group_f",
   "group_g",
   "group_c"
  ],
  "blocks": [
   "clinic"
  ],
  "dropBlocks": [
   "jobs"
  ],
  "comesWith": [
   "services",
   "appointments",
   "clinic"
  ],
  "canAdd": [],
  "makes": false,
  "equipment": true,
  "regulated": true,
  "synonyms": [
   "clinic",
   "doctor",
   "dispensary",
   "dentist",
   "polyclinic",
   "physio"
  ],
  "categories": [
   "Consultation",
   "Procedures",
   "Tests",
   "Medicines"
  ]
 },
 {
  "key": "clothing",
  "name": "Clothing / garments",
  "settings": "Shop settings",
  "groups": [
   "group_b"
  ],
  "blocks": [
   "fashion"
  ],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [
   "jobs"
  ],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "clothes",
   "garments",
   "readymade",
   "boutique",
   "kapde",
   "cloth store",
   "fashion",
   "saree shop"
  ],
  "categories": [
   "Men's wear",
   "Women's wear",
   "Kids wear",
   "Ethnic & sarees",
   "Innerwear & socks",
   "Accessories"
  ]
 },
 {
  "key": "cloud_kitchen",
  "name": "Cloud kitchen",
  "settings": "Kitchen settings",
  "groups": [
   "group_d"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [],
  "makes": true,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "cloud kitchen",
   "tiffin service",
   "home kitchen",
   "online food",
   "delivery kitchen"
  ],
  "categories": [
   "Kitchen",
   "Vegetables & fruit",
   "Dairy",
   "Meat, chicken & fish",
   "Grocery & spices",
   "Starters",
   "Soups & salads",
   "Main course",
   "Breads",
   "Rice & biryani",
   "Chinese",
   "South Indian",
   "Snacks & fast food",
   "Desserts",
   "Drinks"
  ]
 },
 {
  "key": "coaching",
  "name": "Coaching / tuition",
  "settings": "Coaching settings",
  "groups": [
   "group_g",
   "group_a"
  ],
  "blocks": [
   "coaching"
  ],
  "dropBlocks": [],
  "comesWith": [
   "services"
  ],
  "canAdd": [],
  "makes": false,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "coaching",
   "tuition",
   "classes",
   "institute",
   "academy",
   "school",
   "music",
   "dance",
   "art",
   "drawing",
   "singing",
   "tutor",
   "home tuition",
   "yoga class",
   "music class",
   "dance class",
   "art class",
   "drawing class",
   "singing class"
  ],
  "categories": [
   "Courses",
   "Fees",
   "Books & material"
  ]
 },
 {
  "key": "contractor",
  "name": "Contractor / builder",
  "settings": "Contractor settings",
  "groups": [
   "group_i"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "services",
   "projects"
  ],
  "canAdd": [],
  "makes": false,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "contractor",
   "builder",
   "construction",
   "civil work",
   "interior"
  ],
  "categories": [
   "Building material",
   "Electrical",
   "Plumbing",
   "Paints",
   "Screws, nails & fasteners",
   "Tools",
   "Labour",
   "Work by measure"
  ]
 },
 {
  "key": "dairy",
  "name": "Dairy / milk booth",
  "settings": "Dairy settings",
  "groups": [
   "group_e",
   "group_a",
   "group_j"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [],
  "makes": true,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "dairy",
   "milk booth",
   "doodh",
   "milk shop",
   "dairy farm"
  ],
  "categories": [
   "Milk & cream",
   "Milk",
   "Curd, paneer & butter",
   "Ghee",
   "Bought-in items"
  ]
 },
 {
  "key": "distributor",
  "name": "Distributor / wholesaler",
  "settings": "Distributor settings",
  "groups": [
   "group_j"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "distributor",
   "wholesaler",
   "wholesale",
   "stockist",
   "agency",
   "c&f"
  ],
  "categories": [
   "Rice, atta & grains",
   "Dal & pulses",
   "Oil & ghee",
   "Spices & masala",
   "Sugar, salt & jaggery",
   "Dry fruits & nuts",
   "Tea, coffee & drinks",
   "Snacks & biscuits",
   "Packaged food",
   "Dairy, eggs & bread",
   "Personal care",
   "Household & cleaning",
   "Baby care",
   "Pooja items",
   "Stationery"
  ]
 },
 {
  "key": "fabric",
  "name": "Fabric shop",
  "settings": "Shop settings",
  "groups": [
   "group_a"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [
   "jobs"
  ],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "fabric shop",
   "fabric store",
   "kapda shop",
   "textile shop",
   "cloth merchant"
  ],
  "categories": [
   "Cotton",
   "Silk",
   "Synthetic",
   "Suiting & shirting",
   "Dress material",
   "Linings & trims"
  ]
 },
 {
  "key": "farm_supplies",
  "name": "Farm supplies",
  "settings": "Shop settings",
  "groups": [
   "group_a"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [
   "make"
  ],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "farm supplies",
   "agri shop",
   "krishi kendra",
   "seed shop",
   "fertilizer shop",
   "pesticide shop",
   "khad beej"
  ],
  "categories": [
   "Seeds",
   "Fertilizers",
   "Crop protection",
   "Cattle feed",
   "Farm tools"
  ]
 },
 {
  "key": "footwear",
  "name": "Footwear",
  "settings": "Shop settings",
  "groups": [
   "group_b"
  ],
  "blocks": [
   "fashion"
  ],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [
   "jobs"
  ],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "shoes",
   "footwear",
   "chappal",
   "shoe shop",
   "sandals"
  ],
  "categories": [
   "Men's footwear",
   "Women's footwear",
   "Kids footwear",
   "Sports shoes",
   "Socks & shoe care"
  ]
 },
 {
  "key": "fruit_veg",
  "name": "Fruit & vegetable shop",
  "settings": "Shop settings",
  "groups": [
   "group_a"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [
   "make"
  ],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "fruit shop",
   "vegetable shop",
   "sabzi shop",
   "sabzi mandi",
   "phal shop",
   "sabziwala"
  ],
  "categories": [
   "Fruits",
   "Vegetables",
   "Leafy greens",
   "Exotic produce"
  ]
 },
 {
  "key": "garage",
  "name": "Garage / service centre",
  "settings": "Garage settings",
  "groups": [
   "group_f",
   "group_a"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "services",
   "appointments"
  ],
  "canAdd": [
   "appointments"
  ],
  "makes": false,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "garage",
   "mechanic",
   "service centre",
   "car repair",
   "bike repair",
   "workshop"
  ],
  "categories": [
   "Spare parts",
   "Oils & lubricants",
   "Services",
   "Repairs",
   "Washing"
  ]
 },
 {
  "key": "hardware",
  "name": "Hardware / sanitary",
  "settings": "Shop settings",
  "groups": [
   "group_a"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "hardware",
   "sanitary",
   "electrical shop",
   "plumbing store",
   "tools shop"
  ],
  "categories": [
   "Hand tools",
   "Screws, nails & fasteners",
   "Electrical",
   "Plumbing & sanitary",
   "Paints",
   "Building material",
   "Locks & fittings"
  ]
 },
 {
  "key": "hotel",
  "name": "Hotel / lodge",
  "settings": "Hotel settings",
  "groups": [
   "group_h",
   "group_c"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "services"
  ],
  "canAdd": [
   "restaurant",
   "wine"
  ],
  "makes": true,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "hotel",
   "lodge",
   "guest house",
   "homestay",
   "resort",
   "dharamshala"
  ],
  "categories": [
   "Kitchen",
   "Vegetables & fruit",
   "Dairy",
   "Meat, chicken & fish",
   "Grocery & spices",
   "Starters",
   "Soups & salads",
   "Main course",
   "Breads",
   "Rice & biryani",
   "Chinese",
   "South Indian",
   "Snacks & fast food",
   "Desserts",
   "Drinks",
   "Room service"
  ]
 },
 {
  "key": "jewellery",
  "name": "Jewellery",
  "settings": "Jewellery settings",
  "groups": [
   "group_b",
   "group_f"
  ],
  "blocks": [
   "jewellery"
  ],
  "dropBlocks": [],
  "comesWith": [
   "services",
   "appointments"
  ],
  "canAdd": [],
  "makes": true,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "jeweller",
   "jewellery",
   "jewelry",
   "sunar",
   "gold shop",
   "silver shop"
  ],
  "categories": [
   "Gold & silver",
   "Gold jewellery",
   "Silver jewellery",
   "Imitation jewellery",
   "Repairs & polishing"
  ]
 },
 {
  "key": "kirana",
  "name": "Kirana / grocery",
  "settings": "Shop settings",
  "groups": [
   "group_a"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [
   "make"
  ],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "grocery",
   "general store",
   "provision store",
   "kirana",
   "parchun",
   "kirana store",
   "departmental store",
   "ration shop"
  ],
  "categories": [
   "Rice, atta & grains",
   "Dal & pulses",
   "Oil & ghee",
   "Spices & masala",
   "Sugar, salt & jaggery",
   "Dry fruits & nuts",
   "Tea, coffee & drinks",
   "Snacks & biscuits",
   "Packaged food",
   "Dairy, eggs & bread",
   "Personal care",
   "Household & cleaning",
   "Baby care",
   "Pooja items",
   "Stationery"
  ]
 },
 {
  "key": "laundry",
  "name": "Laundry / dry clean",
  "settings": "Laundry settings",
  "groups": [
   "group_f"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "services",
   "appointments"
  ],
  "canAdd": [],
  "makes": false,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "laundry",
   "dry cleaner",
   "dhobi",
   "press wala",
   "ironing"
  ],
  "categories": [
   "Wash & iron",
   "Dry clean",
   "Iron only",
   "Detergents & chemicals"
  ]
 },
 {
  "key": "meat_fish",
  "name": "Meat & fish shop",
  "settings": "Shop settings",
  "groups": [
   "group_a"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [
   "make"
  ],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "meat shop",
   "fish shop",
   "chicken shop",
   "mutton shop",
   "butcher",
   "machhi shop"
  ],
  "categories": [
   "Chicken",
   "Mutton",
   "Fish & seafood",
   "Eggs",
   "Frozen & ready to cook"
  ]
 },
 {
  "key": "mobile_repair",
  "name": "Mobile shop & repair",
  "settings": "Shop settings",
  "groups": [
   "group_f",
   "group_a"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "services",
   "appointments"
  ],
  "canAdd": [],
  "makes": false,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "mobile shop",
   "mobile repair",
   "phone repair",
   "mobile store",
   "electronics repair"
  ],
  "categories": [
   "Spare parts",
   "Phones",
   "Accessories",
   "Repairs",
   "Recharge & services"
  ]
 },
 {
  "key": "optical",
  "name": "Optical shop",
  "settings": "Optical settings",
  "groups": [
   "group_b",
   "group_g"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "services",
   "appointments"
  ],
  "canAdd": [
   "jobs"
  ],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "optical",
   "optician",
   "chashma",
   "spectacles",
   "eyewear"
  ],
  "categories": [
   "Frames",
   "Sunglasses",
   "Lenses",
   "Contact lenses",
   "Eye care",
   "Eye tests"
  ]
 },
 {
  "key": "paan_shop",
  "name": "Paan & cigarette shop",
  "settings": "Shop settings",
  "groups": [
   "group_a"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [
   "make"
  ],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "paan shop",
   "pan shop",
   "paan bhandar",
   "cigarette shop",
   "tobacco shop",
   "gumti"
  ],
  "categories": [
   "Cigarettes & bidi",
   "Tobacco & pan masala",
   "Paan",
   "Mouth fresheners",
   "Snacks & drinks"
  ]
 },
 {
  "key": "paint",
  "name": "Paint shop",
  "settings": "Shop settings",
  "groups": [
   "group_a"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [
   "make"
  ],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "paint shop",
   "paint store",
   "paint dealer",
   "rang shop",
   "colour shop"
  ],
  "categories": [
   "Wall paint",
   "Wood & metal paint",
   "Primer & putty",
   "Waterproofing",
   "Brushes & tools"
  ]
 },
 {
  "key": "pet_shop",
  "name": "Pet shop",
  "settings": "Pet shop settings",
  "groups": [
   "group_a",
   "group_f"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "services",
   "appointments"
  ],
  "canAdd": [
   "make"
  ],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "pet shop",
   "pet store",
   "pet food",
   "aquarium"
  ],
  "categories": [
   "Pet food",
   "Pet care",
   "Toys & accessories",
   "Aquarium",
   "Grooming"
  ]
 },
 {
  "key": "pharmacy",
  "name": "Pharmacy / medical store",
  "settings": "Pharmacy settings",
  "groups": [
   "group_c"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [],
  "makes": false,
  "equipment": false,
  "regulated": true,
  "synonyms": [
   "medical store",
   "chemist",
   "pharmacy",
   "dawai",
   "druggist",
   "medical shop"
  ],
  "categories": [
   "Medicines",
   "Tablets & capsules",
   "Syrups & drops",
   "Creams & ointments",
   "Over the counter",
   "Surgical & first aid",
   "Wellness & personal care"
  ]
 },
 {
  "key": "printing",
  "name": "Printing / xerox",
  "settings": "Printing settings",
  "groups": [
   "group_f",
   "group_e"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "services",
   "appointments"
  ],
  "canAdd": [],
  "makes": true,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "printing press",
   "xerox",
   "photocopy",
   "flex printing",
   "print shop",
   "cyber cafe"
  ],
  "categories": [
   "Paper & media",
   "Inks & toner",
   "Printing",
   "Binding & lamination",
   "Stationery"
  ]
 },
 {
  "key": "repair_service",
  "name": "Repair & service",
  "settings": "Repair settings",
  "groups": [
   "group_f"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "services",
   "appointments"
  ],
  "canAdd": [],
  "makes": false,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "repair",
   "repair shop",
   "service centre",
   "ac repair",
   "ro service",
   "cctv",
   "pest control",
   "appliance repair",
   "watch repair",
   "shoe repair",
   "bicycle repair",
   "furniture repair",
   "tv repair",
   "computer repair"
  ],
  "categories": [
   "Spare parts",
   "Services",
   "Repairs"
  ]
 },
 {
  "key": "restaurant",
  "name": "Restaurant",
  "settings": "Restaurant settings",
  "groups": [
   "group_d"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [
   "hotel",
   "wine"
  ],
  "makes": true,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "restaurant",
   "dhaba",
   "hotel",
   "eatery",
   "family restaurant",
   "bhojnalaya",
   "food joint",
   "mess"
  ],
  "categories": [
   "Kitchen",
   "Vegetables & fruit",
   "Dairy",
   "Meat, chicken & fish",
   "Grocery & spices",
   "Starters",
   "Soups & salads",
   "Main course",
   "Breads",
   "Rice & biryani",
   "Chinese",
   "South Indian",
   "Snacks & fast food",
   "Desserts",
   "Drinks"
  ]
 },
 {
  "key": "salon",
  "name": "Salon / parlour",
  "settings": "Salon settings",
  "groups": [
   "group_f",
   "group_g",
   "group_a"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "services",
   "appointments"
  ],
  "canAdd": [],
  "makes": false,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "salon",
   "parlour",
   "beauty parlour",
   "barber",
   "hair cut",
   "nai",
   "unisex salon"
  ],
  "categories": [
   "Hair",
   "Skin & facial",
   "Hands & feet",
   "Makeup & bridal",
   "Shave & grooming"
  ]
 },
 {
  "key": "spa_gym",
  "name": "Spa / gym",
  "settings": "Spa & gym settings",
  "groups": [
   "group_g",
   "group_f"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "services",
   "appointments",
   "memberships"
  ],
  "canAdd": [
   "coaching"
  ],
  "makes": false,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "gym",
   "spa",
   "fitness",
   "yoga",
   "massage",
   "health club"
  ],
  "categories": [
   "Memberships",
   "Training",
   "Spa & massage",
   "Supplements"
  ]
 },
 {
  "key": "supermarket",
  "name": "Supermarket",
  "settings": "Supermarket settings",
  "groups": [
   "group_a",
   "group_e"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [],
  "makes": true,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "supermarket",
   "mart",
   "super market",
   "hypermarket",
   "mini mart"
  ],
  "categories": [
   "Rice, atta & grains",
   "Dal & pulses",
   "Oil & ghee",
   "Spices & masala",
   "Sugar, salt & jaggery",
   "Dry fruits & nuts",
   "Tea, coffee & drinks",
   "Snacks & biscuits",
   "Packaged food",
   "Dairy, eggs & bread",
   "Personal care",
   "Household & cleaning",
   "Baby care",
   "Pooja items",
   "Stationery",
   "Fruits & vegetables",
   "Frozen & chilled",
   "Bakery",
   "Home & kitchen"
  ]
 },
 {
  "key": "sweets",
  "name": "Sweets & snacks",
  "settings": "Shop settings",
  "groups": [
   "group_e",
   "group_a"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "ordersForLater"
  ],
  "canAdd": [
   "restaurant"
  ],
  "makes": true,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "sweet shop",
   "mithai",
   "halwai",
   "namkeen",
   "sweets",
   "farsan"
  ],
  "categories": [
   "Ingredients",
   "Milk sweets",
   "Dry sweets",
   "Namkeen & farsan",
   "Bought-in items"
  ]
 },
 {
  "key": "tailor",
  "name": "Tailor",
  "settings": "Tailor settings",
  "groups": [
   "group_f"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [
   "services",
   "appointments",
   "measurements"
  ],
  "canAdd": [
   "appointments"
  ],
  "makes": false,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "tailor",
   "darzi",
   "stitching",
   "boutique tailor",
   "alteration"
  ],
  "categories": [
   "Stitching",
   "Alteration",
   "Threads & lining",
   "Fabric"
  ]
 },
 {
  "key": "tent_rentals",
  "name": "Tent & rentals",
  "settings": "Rental settings",
  "groups": [],
  "blocks": [
   "rentals",
   "purchases"
  ],
  "dropBlocks": [],
  "comesWith": [
   "services"
  ],
  "canAdd": [],
  "makes": false,
  "equipment": true,
  "regulated": false,
  "synonyms": [
   "tent house",
   "rental",
   "decorator",
   "shamiana",
   "event rentals"
  ],
  "categories": [
   "Tents & shamiana",
   "Furniture",
   "Lights & sound",
   "Crockery & utensils",
   "Labour & services"
  ]
 },
 {
  "key": "tiles_plywood",
  "name": "Tiles & plywood",
  "settings": "Shop settings",
  "groups": [
   "group_a"
  ],
  "blocks": [],
  "dropBlocks": [],
  "comesWith": [],
  "canAdd": [],
  "makes": false,
  "equipment": false,
  "regulated": false,
  "synonyms": [
   "tiles shop",
   "plywood shop",
   "ply shop",
   "tile showroom",
   "laminate shop"
  ],
  "categories": [
   "Tiles",
   "Plywood",
   "Laminates & veneers",
   "Adhesive & grout",
   "Edging & fittings"
  ]
 },
 {
  "key": "wine_shop",
  "name": "Wine shop",
  "settings": "Shop settings",
  "groups": [
   "group_c"
  ],
  "blocks": [
   "wine"
  ],
  "dropBlocks": [],
  "comesWith": [
   "wine"
  ],
  "canAdd": [],
  "makes": false,
  "equipment": false,
  "regulated": true,
  "synonyms": [
   "wine shop",
   "liquor store",
   "theka",
   "beer shop",
   "english wine shop",
   "bar shop"
  ],
  "categories": [
   "Liquor",
   "Whisky",
   "Rum",
   "Vodka & gin",
   "Beer",
   "Wine",
   "Brandy",
   "Soft drinks & snacks"
  ]
 }
]
