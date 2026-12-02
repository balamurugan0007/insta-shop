/**
 * ============================================================================
 * PRODUCT CATALOGUE DATA (Local JS — works on file:// and all static hosts)
 * ============================================================================
 * Supports 5 to 100 products across multiple categories.
 *
 * Schema per product:
 * - id:           Unique string identifier (e.g. "cake-001")
 * - name:         { en: "...", ta: "..." } or plain string
 * - description:  { en: "...", ta: "..." } or plain string
 * - price:        Base numeric price in INR (used if no variants are defined)
 * - category:     Category string (e.g. "Cakes", "Brownies", "Cupcakes")
 * - image:        Relative path under images/products/ (graceful fallback if missing)
 * - tags:         Optional array of short strings (e.g. ["Bestseller", "Eggless"])
 * - inStock:      Boolean (false disables Add to Bag and marks Sold Out)
 * - customisable: Boolean (shows customisable note on card)
 * - variants:     Optional array of { name: "500g", price: 650 }
 * ============================================================================
 */

const PRODUCTS = [
  {
    id: "cake-001",
    name: {
      en: "Chocolate Truffle Cake",
      ta: "சாக்லேட் ட்ரஃபிள் கேக்"
    },
    description: {
      en: "Moist dark cocoa sponge layered with silky 55% Belgian chocolate ganache and hand-shaved curls.",
      ta: "மென்மையான டார்க் சாக்லேட் ஸ்பாஞ்ச் மற்றும் அடர்த்தியான பெல்ஜியன் சாக்லேட் கனாஷ் கேக்."
    },
    price: 650,
    category: "Cakes",
    image: "images/products/chocolate-truffle-cake.jpg",
    tags: ["Bestseller", "Eggless Option"],
    inStock: true,
    customisable: true,
    variants: [
      { name: "500g", price: 650 },
      { name: "1kg", price: 1200 },
      { name: "1.5kg", price: 1750 }
    ]
  },
  {
    id: "cake-002",
    name: {
      en: "Red Velvet Cream Cheese Cake",
      ta: "ரெட் வெல்வெட் கிரீம் சீஸ் கேக்"
    },
    description: {
      en: "Velvety crimson cocoa layers frosted with tangy whipped cream cheese icing and fine cake crumbs.",
      ta: "மென்மையான ரெட் வெல்வெட் லேயர்கள் மற்றும் சுவையான கிரீம் சீஸ் ஐசிங் கேக்."
    },
    price: 750,
    category: "Cakes",
    image: "images/products/red-velvet-cake.jpg",
    tags: ["Chef Special", "Anniversary"],
    inStock: true,
    customisable: true,
    variants: [
      { name: "500g", price: 750 },
      { name: "1kg", price: 1400 }
    ]
  },
  {
    id: "brownie-001",
    name: {
      en: "Fudgy Walnut Brownies Box",
      ta: "வால்நட் ஃபட்ஜி பிரவுனி பாக்ஸ்"
    },
    description: {
      en: "Six dense, crackly-top dark chocolate brownies studded with toasted Kashmir walnuts in a kraft gift box.",
      ta: "வறுத்த வால்நட் மற்றும் டார்க் சாக்லேட் கொண்ட 6 சுவையான ஃபட்ஜி பிரவுனிகள்."
    },
    price: 450,
    category: "Brownies",
    image: "images/products/fudgy-brownies-box.jpg",
    tags: ["Bestseller", "Gift Box"],
    inStock: true,
    customisable: false
    // Intentionally has no variants to demonstrate single-price items
  },
  {
    id: "cupcake-001",
    name: {
      en: "Assorted Gourmet Cupcakes",
      ta: "சுவையான கப்கேக் பாக்ஸ்"
    },
    description: {
      en: "Curated box of Madagascar vanilla bean, dark Belgian chocolate, and fresh strawberry swirl cupcakes.",
      ta: "வெண்ணிலா, பெல்ஜியன் சாக்லேட் மற்றும் ஸ்ட்ராபெரி கிரீம் கொண்ட கப்கேக்குகள்."
    },
    price: 390,
    category: "Cupcakes",
    image: "images/products/assorted-cupcakes.jpg",
    tags: ["Party Pack", "Eggless Option"],
    inStock: true,
    customisable: true,
    variants: [
      { name: "Box of 6", price: 390 },
      { name: "Box of 12", price: 740 }
    ]
  },
  {
    id: "cake-003",
    name: {
      en: "Classic Black Forest Gateau",
      ta: "பிளாக் ஃபாரஸ்ட் கேக்"
    },
    description: {
      en: "Light chocolate sponge soaked in cherry syrup, layered with fresh dairy whipped cream and dark curls.",
      ta: "செர்ரி பழங்கள், மென்மையான கிரீம் மற்றும் சாக்லேட் துருவல்களுடன் கூடிய பிளாக் ஃபாரஸ்ட் கேக்."
    },
    price: 580,
    category: "Cakes",
    image: "images/products/black-forest-cake.svg",
    tags: ["Classic", "Family Favourite"],
    inStock: true,
    customisable: true,
    variants: [
      { name: "500g", price: 580 },
      { name: "1kg", price: 1080 }
    ]
  },
  {
    id: "cake-004",
    name: {
      en: "Vanilla Bean Birthday Cake",
      ta: "வெண்ணிலா பிறந்தநாள் கேக்"
    },
    description: {
      en: "Fragrant Madagascar vanilla sponge with smooth Swiss buttercream, dried rose petals, and pistachio trim.",
      ta: "மடகாஸ்கர் வெண்ணிலா ஸ்பாஞ்ச், பட்டர்கிரீம் மற்றும் பிஸ்தா அலங்காரத்துடன் பிறந்தநாள் கேக்."
    },
    price: 550,
    category: "Cakes",
    image: "images/products/vanilla-birthday-cake.svg",
    tags: ["Birthday", "Mild Sweet"],
    inStock: true,
    customisable: true,
    variants: [
      { name: "500g", price: 550 },
      { name: "1kg", price: 1020 }
    ]
  },
  {
    id: "cake-005",
    name: {
      en: "100% Eggless Chocolate Cake",
      ta: "100% முட்டை இல்லாத சாக்லேட் கேக்"
    },
    description: {
      en: "Baked in dedicated egg-free pans using Dutch cocoa and velvety chocolate glaze — rich and ultra-soft.",
      ta: "முட்டை இல்லாமல் பிரத்யேகமாக தயாரிக்கப்பட்ட மிகவும் மென்மையான டார்க் சாக்லேட் கேக்."
    },
    price: 680,
    category: "Eggless Specials",
    image: "images/products/eggless-chocolate-cake.svg",
    tags: ["100% Eggless", "Bestseller"],
    inStock: true,
    customisable: true,
    variants: [
      { name: "500g", price: 680 },
      { name: "1kg", price: 1260 }
    ]
  },
  {
    id: "cake-006",
    name: {
      en: "Customised Edible Photo Cake",
      ta: "கஸ்டம் போட்டோ கேக்"
    },
    description: {
      en: "Personalised celebration cake with high-resolution edible sugar sheet print. Share photo on WhatsApp after ordering.",
      ta: "நீங்கள் அனுப்பும் புகைப்படத்துடன் உண்ணக்கூடிய பிரிண்ட் கொண்ட சிறப்பு கொண்டாட்ட கேக்."
    },
    price: 950,
    category: "Custom Cakes",
    image: "images/products/custom-photo-cake.svg",
    tags: ["24h Pre-Order", "Custom Print"],
    inStock: true,
    customisable: true,
    variants: [
      { name: "1kg (Chocolate)", price: 950 },
      { name: "1kg (Butterscotch)", price: 920 },
      { name: "1.5kg (Chocolate)", price: 1450 }
    ]
  },
  {
    id: "dessert-001",
    name: {
      en: "Alphonso Mango Tres Leches Tub",
      ta: "மாம்பழம் ட்ரெஸ் லெச்செஸ் டப்"
    },
    description: {
      en: "Seasonal three-milk soaked sponge topped with fresh Alphonso mango compote and cardamom cream.",
      ta: "சீசன் சிறப்பு அல்போன்சா மாம்பழம் மற்றும் ஏலக்காய் கிரீம் சேர்த்த ட்ரெஸ் லெச்செஸ்."
    },
    price: 420,
    category: "Eggless Specials",
    image: "images/products/mango-tres-leches.jpg",
    tags: ["Seasonal", "Eggless"],
    inStock: false,
    customisable: false
    // Demonstrates graceful Sold Out state & missing-image fallback handling
  }
];
