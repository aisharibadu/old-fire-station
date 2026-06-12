import { MenuItem, BeerItem, SustainablePractice, DogVisitor } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  // Bakery
  {
    id: "bakery-1",
    name: "Classic Country White Sourdough Loaf",
    price: 4.20,
    description: "Our signature 36-hour slow fermented country white with a blistered crust and open crumb. Baked fresh every morning at 5 AM.",
    category: "bakery",
    tags: ["Baked Daily", "Vegan", "Organic Flour"]
  },
  {
    id: "bakery-2",
    name: "Cardamom & Cinnamon Morning Bun",
    price: 3.50,
    description: "Hand-rolled brioche laminated with Swedish pearl sugar, brown sugar, and ground green cardamom, baked to golden caramelized perfection.",
    category: "bakery",
    tags: ["Fresh Pastry", "House Specialty", "Warm"]
  },
  {
    id: "bakery-3",
    name: "Double-Baked Almond Croissant",
    price: 3.90,
    description: "Flaky buttery croissant loaded with organic almond frangipane, topped with sliced toasted almonds and dusted with icing sugar.",
    category: "bakery",
    tags: ["Fresh Pastry", "Contains Nuts"]
  },
  {
    id: "bakery-4",
    name: "Sourdough Focaccia of the Day",
    price: 3.00,
    description: "A thick, airy slice of olive-oil rich sourdough focaccia. Variations include roasted cherry tomato & rosemary, or olive & sea salt.",
    category: "bakery",
    tags: ["Baked Daily", "Vegan"]
  },
  {
    id: "bakery-5",
    name: "Salford Porter Chocolate Cake",
    price: 4.00,
    description: "Extremely rich chocolate sponge baked using Lark Hill Brewery's own dark porter beer, frosted with a malt-infused cream cheese icing.",
    category: "bakery",
    tags: ["Handmade Cakes", "Local Stout"]
  },

  // Breakfast & Lunch
  {
    id: "bl-1",
    name: "The Engine House Breakfast",
    price: 9.95,
    description: "Thick-cut country sourdough, free-range eggs (poached or fried), dry-cured smoked streaky bacon, fire-roasted vine tomatoes, roasted mushrooms, pork sausage, and caramelized beans.",
    category: "breakfast_lunch",
    tags: ["Breakfast Classic", "Warm", "Local Sourcing"]
  },
  {
    id: "bl-2",
    name: "Smash Avocado on Sourdough Toast",
    price: 8.50,
    description: "Toasted artisan sourdough loaded with seasoned avocado smash, crumbled Yorkshire feta, cherry tomatoes, toasted pumpkin seeds, and cold-pressed local rapeseed oil.",
    category: "breakfast_lunch",
    tags: ["All-Day Favorite", "Vegetarian", "Nutrient Dense"]
  },
  {
    id: "bl-3",
    name: "Lark Hill Stout Cheese Toastie",
    price: 7.90,
    description: "Lark Hill Porter sourdough bread encasing an decadent triple-cheese blend of aged mature cheddar, Gruyère, and red Leicester with slow-caramelized beer-glazed onions.",
    category: "breakfast_lunch",
    tags: ["Best Seller", "Warm", "Cheesy"]
  },
  {
    id: "bl-4",
    name: "The Firehouse Salford Club",
    price: 8.80,
    description: "Triple decker house-baked white bread with maple-roast chicken breast, crispy pancetta, garden lettuce, heritage tomato, and homemade tarragon aioli.",
    category: "breakfast_lunch",
    tags: ["Lunch Special", "High Protein"]
  },
  {
    id: "bl-5",
    name: "Garden Fire veg Bowl",
    price: 8.20,
    description: "Warm tricolor quinoa, fire-roasted squash, massaged garden kale, quick-marinated beets, homemade fermented kraut, tahini-lemon drizzle, and crunchy sourdough croutons.",
    category: "breakfast_lunch",
    tags: ["Seasonal", "Vegan", "Gluten-Free Available"]
  },

  // Evening Food Preview
  {
    id: "eve-1",
    name: "Wild Mushroom & Truffle Flatbread",
    price: 9.50,
    description: "Sourdough base flatbread topped with garlic confit crema, sautéed forest mushrooms, fior di latte mozzarella, black truffle drizzle, and fresh green thyme.",
    category: "evening_preview",
    tags: ["In Development", "Craft Beer Pairing", "Warm"]
  },
  {
    id: "eve-2",
    name: "Lark Hill Stout-Braised Beef brisket Sliders",
    price: 8.50,
    description: "Two mini brioche buns stuffed with beef brisket slow-cooked in our own Lark Hill stout for 12 hours, paired with fermented slaw and house BBQ drip.",
    category: "evening_preview",
    tags: ["In Development", "Brewery Taproom Special"]
  },
  {
    id: "eve-3",
    name: "Local Cheese & Charcuterie Sharing Board",
    price: 13.50,
    description: "A showcase of Northwest England food artisans: two local cheeses, house pickles, cured pork collar, home-baked sourdough crackers, and wild honey.",
    category: "evening_preview",
    tags: ["In Development", "Perfect for Two", "Local Artisans"]
  }
];

export const BEER_ITEMS: BeerItem[] = [
  {
    id: "beer-1",
    name: "Station No. 5 Pale Ale",
    style: "Session Pale Ale",
    abv: 4.2,
    price: "£4.80 Pint / £2.50 Half",
    description: "Bright golden session pale ale brewed on-site. Fermented with English hops and Citra, delivering clean floral aromas, balanced bitterness, and crisp citrus notes.",
    tagline: "Our flagship session brew - crisp and infinitely crushable.",
    colorHex: "bg-amber-100 text-amber-800 border-amber-300"
  },
  {
    id: "beer-2",
    name: "Salford City Stout",
    style: "Oatmeal Stout",
    abv: 4.8,
    price: "£5.20 Pint / £2.70 Half",
    description: "Rich, deeply roasted oatmeal stout with a creamy mocha head. Flavours of bitter dark chocolate, toasted sourdough crusts, and freshly-ground coffee beans.",
    tagline: "Smooth, velvety body, brewed using spent bread dough crumbs from our bakery.",
    colorHex: "bg-neutral-900 text-neutral-100 border-neutral-700"
  },
  {
    id: "beer-3",
    name: "Engine House West Coast IPA",
    style: "India Pale Ale",
    abv: 5.6,
    price: "£5.50 Pint / £2.85 Half",
    description: "Hop-forward powerhouse styled after West Coast US tradition. Bold resinous pine, pink grapefruit rind, and a sturdy, satisfying bitter finish.",
    tagline: "Big hops, big pine aroma, and a clean caramel malt back-bone.",
    colorHex: "bg-red-50 text-red-800 border-red-200"
  },
  {
    id: "beer-4",
    name: "Lark Hill Pils",
    style: "German Pilsner",
    abv: 4.0,
    price: "£4.60 Pint / £2.40 Half",
    description: "An authentic, bottom-fermented lager. Cold-conditioned for six weeks to guarantee absolute clarity, leading to a crisp, peppery noble-hop snap.",
    tagline: "Ultra-clean, crisp, and refreshingly light gold.",
    colorHex: "bg-yellow-50 text-yellow-800 border-yellow-200"
  }
];

export const SUSTAINABLE_PRACTICES: SustainablePractice[] = [
  {
    id: "sus-1",
    category: "sourcing",
    title: "Zero-Mile Coffee Roaster",
    description: "All of our speciality espresso and filter beans are roasted just down the canal by Salford's independent micro-roastery. We buy direct trade, paying 35% above fair-trade base prices premium.",
    metric: "0.8 Miles",
    impactLabel: "Minimal Carbon Transit"
  },
  {
    id: "sus-2",
    category: "materials",
    title: "100% Organic UK Heritage Wheat",
    description: "Our bakery uses stone-ground mill grains grown natively in northern England. Our farmers avoid harmful monoculture, improving biodiversity and soil organic matter with each cycle.",
    metric: "100% Organic",
    impactLabel: "Biodiversity & Soil Health"
  },
  {
    id: "sus-3",
    category: "waste",
    title: "Brewery Spent-Mash Recycle",
    description: "The sweet grain mash left over after boiling sweet wort for Lark Hill Brewery isn't dumped. It gets picked up weekly by a community allotments farm for soil compost and pig-feed.",
    metric: "180kg / week",
    impactLabel: "Zero Landfill Beer"
  },
  {
    id: "sus-4",
    category: "waste",
    title: "Bread-Waste Porter Trial",
    description: "Unsold sourdough flatbreads and country white heels are dried, toasted, and placed into our oatmeal stout recipe mash tun, replacing up to 15% of the malt bill.",
    metric: "Circular",
    impactLabel: "Reducing Food Waste"
  },
  {
    id: "sus-5",
    category: "community",
    title: "The Salford Apprentice Scheme",
    description: "Being a proud part of the University of Salford, we run paid sensory and bakery training placements for youth from lower socio-economic backgrounds, creating paths to hospitality careers.",
    metric: "8 Apprentices / yr",
    impactLabel: "Social Upward Mobility"
  }
];

export const PRESET_DOG_VISITORS: DogVisitor[] = [
  {
    id: "dog-1",
    name: "Buster",
    breed: "Golden Retriever",
    imageEmoji: "🐕",
    caption: "Demands exactly two sourdough crust corners. Known to sit politely under Table 4 waiting for stray brioche crumbs.",
    ownerName: "Aisha (Salford Student)",
    dateVisited: "Visited: Yesterday"
  },
  {
    id: "dog-2",
    name: "Lola",
    breed: "Whippet / Greyhound",
    imageEmoji: "🐕‍🦺",
    caption: "Finds the warmest spot near the clay oven and curls up. Extremely aerodynamic, but prefers to move only for peanut butter toast.",
    ownerName: "Jack (Local Neighbor)",
    dateVisited: "Visited: 2 Days Ago"
  },
  {
    id: "dog-3",
    name: "Barnaby",
    breed: "Cocker Spaniel",
    imageEmoji: "🐶",
    caption: "The unofficial greeter at the fire station gate. His ears bounce as he walks, and he can smell Lark Hill stout from 50 yards away.",
    ownerName: "Dr. Sarah (Salford Faculty)",
    dateVisited: "Visited: Today"
  }
];
