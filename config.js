/**
 * ============================================================================
 * INSTAGRAM SELLER STARTER PACK — CENTRALISED CLIENT CONFIGURATION
 * ============================================================================
 * Edit ONLY this file (and products.js + product images) to launch a new
 * client storefront without touching index.html, styles.css, or app.js.
 *
 * IMPORTANT BEFORE PUBLISHING:
 * Replace the demo WhatsApp number, contact links, and sample testimonials
 * with the real business owner's verified details.
 * ============================================================================
 */

const CONFIG = {
  // ── Core Brand Identity ──────────────────────────────────────────────────
  shopName: "Sweet Crumbs",
  tagline: {
    en: "Small-batch celebration cakes & bakes crafted fresh to order",
    ta: "உங்கள் கொண்டாட்டங்களுக்கான சுவையான வீட்டு தயாரிப்பு கேக்குகள்"
  },
  area: {
    en: "Anna Nagar, Chennai, Tamil Nadu",
    ta: "அண்ணா நகர், சென்னை, தமிழ்நாடு"
  },
  // Use an image path (e.g. "assets/logo-placeholder.svg") OR an emoji (e.g. "🍰")
  logo: "assets/logo-placeholder.svg",
  // Optional featured showcase photograph in the hero split card
  heroImage: "images/products/chocolate-truffle-cake.jpg",

  // Default language: "en" (English) or "ta" (Tamil)
  language: "en",

  // ── Contact & Social Channels ────────────────────────────────────────────
  // Buttons automatically hide when a link or number is left empty ("").
  // WhatsApp format: country code + 10-digit number, digits only (no +, no spaces)
  // DEMO NUMBER — replace before going live!
  whatsappNumber: "919999999999",
  instagramUrl: "https://instagram.com/sweetcrumbs.chennai",
  mapsUrl: "https://maps.google.com/?q=Anna+Nagar+Chennai+Tamil+Nadu",
  phone: "+91 99999 99999",
  email: "orders@sweetcrumbs-demo.in",

  // ── Visual Theme ─────────────────────────────────────────────────────────
  // Change these hex values to match any client's brand palette.
  theme: {
    primary: "#A65D45",
    background: "#FFF9F3",
    surface: "#FFFFFF",
    text: "#34251F",
    accent: "#E8B88B",
    // "system" (follows phone/OS setting), "light", or "dark"
    darkMode: "system"
  },

  // ── Shop Highlights (rendered as clean typographic metadata, no pill clutter)
  badges: [
    { en: "Baked Fresh Daily", ta: "தினமும் புதிதாக தயாரிக்கப்பட்டது" },
    { en: "100% Eggless Available", ta: "முட்டை இல்லாத கேக்குகள்" },
    { en: "Same-Day Chennai Slots", ta: "சென்னையில் அன்றைய டெலிவரி" }
  ],

  // ── Currency & Delivery Rules ────────────────────────────────────────────
  currency: "₹",

  delivery: {
    notes: {
      en: "Hand-delivered chilled across central and west Chennai. Pre-book at least 6 hours ahead for celebration cakes and 24 hours ahead for custom photo cakes.",
      ta: "சென்னையின் முக்கிய பகுதிகளில் குளிரூட்டப்பட்ட பாதுகாப்பான டெலிவரி. கேக்குகளுக்கு குறைந்தது 6 மணி நேரத்திற்கு முன்பும், கஸ்டம் கேக்குகளுக்கு 24 மணி நேரத்திற்கு முன்பும் முன்பதிவு செய்யவும்."
    },
    minimumOrder: 300,
    defaultCharge: 50,
    // Set to 0 to disable free delivery threshold
    freeDeliveryAbove: 1500,
    pickupAvailable: true,
    pickupLabel: {
      en: "Self Pickup — Anna Nagar 2nd Avenue (₹0)",
      ta: "நேரடி பிக்கப் — அண்ணா நகர் 2வது அவென்யூ (₹0)"
    },
    areaCharges: [
      { area: "Anna Nagar", charge: 30 },
      { area: "Kilpauk", charge: 40 },
      { area: "Mogappair", charge: 40 },
      { area: "Shenoy Nagar", charge: 35 },
      { area: "T. Nagar", charge: 60 },
      { area: "Nungambakkam", charge: 50 },
      { area: "Velachery", charge: 80 },
      { area: "Adyar", charge: 80 },
      { area: "Other Chennai Areas (Standard)", charge: 70 }
    ]
  },

  // ── Business Hours ───────────────────────────────────────────────────────
  businessHours: {
    monday: "9:00 AM – 8:00 PM",
    tuesday: "9:00 AM – 8:00 PM",
    wednesday: "9:00 AM – 8:00 PM",
    thursday: "9:00 AM – 8:00 PM",
    friday: "9:00 AM – 8:30 PM",
    saturday: "9:00 AM – 9:00 PM",
    sunday: "10:00 AM – 7:00 PM"
  },

  // ── Policies (shown in Delivery & Policies section) ──────────────────────
  policies: {
    customOrders: {
      en: "Custom themes, flavours, and edible photo prints require at least 24 hours notice. Share reference photos directly on WhatsApp after placing your request.",
      ta: "கஸ்டம் தீம் மற்றும் போட்டோ கேக்குகளுக்கு குறைந்தது 24 மணி நேரத்திற்கு முன் ஆர்டர் செய்யவும். ஆர்டர் அனுப்பிய பின் வாட்ஸ்அப்பில் புகைப்படத்தைப் பகிரலாம்."
    },
    cancellation: {
      en: "Orders may be rescheduled or cancelled up to 12 hours before the delivery slot. Since every item is freshly baked to order, last-minute cancellations cannot be refunded.",
      ta: "டெலிவரி நேரத்திற்கு 12 மணி நேரத்திற்கு முன்பு வரை ஆர்டரை மாற்றவோ ரத்து செய்யவோ முடியும். புதிதாக தயாரிக்கப்படுவதால் கடைசி நேர ரத்து அனுமதிக்கப்படாது."
    },
    payment: {
      en: "Order confirmation and UPI / GPay / PhonePe payment details are shared directly by the baker on WhatsApp once slot availability is checked.",
      ta: "ஆர்டர் கிடைக்கும் தன்மையை உறுதி செய்த பிறகு, வாட்ஸ்அப் வழியாக UPI / GPay / PhonePe விவரங்கள் பகிரப்படும்."
    }
  },

  // ── Dismissible Top Announcement Banner ──────────────────────────────────
  announcement: {
    enabled: true,
    text: {
      en: "Weekend baking slots are open — free Chennai delivery on orders above ₹1,500",
      ta: "வார இறுதி ஆர்டர்கள் திறக்கப்பட்டுள்ளன — ₹1,500-க்கு மேல் இலவச சென்னை டெலிவரி"
    }
  },

  // ── Optional Custom WhatsApp Order Template ──────────────────────────────
  // Leave blank ("") to use the built-in structured order format.
  // Supported tokens if customised: {shopName}, {customerDetails}, {items}, {totals}
  orderMessageTemplate: "",

  // ── SEO & Social Sharing Metadata ────────────────────────────────────────
  seo: {
    title: "Sweet Crumbs | Homemade Cakes & Desserts in Anna Nagar, Chennai",
    description: "Order freshly baked homemade cakes, eggless truffles, fudgy brownies, and gourmet cupcakes in Anna Nagar, Chennai via WhatsApp.",
    ogImage: "images/og-image.jpg",
    favicon: "assets/favicon.svg",
    canonicalUrl: ""
  },

  // ── Section Visibility Toggles ───────────────────────────────────────────
  sections: {
    hero: true,
    announcement: true,
    categories: true,
    products: true,
    howToOrder: true,
    testimonials: true,
    faq: true,
    delivery: true,
    footer: true
  },

  // ── How to Order Steps (data-driven) ─────────────────────────────────────
  howToOrder: [
    {
      step: "01",
      title: { en: "Choose Your Bakes", ta: "பிடித்தவற்றை தேர்ந்தெடுக்கவும்" },
      description: {
        en: "Browse the menu, pick your weight or box size, and add items to your bag.",
        ta: "பட்டியலைப் பார்த்து எடை அல்லது பாக்ஸ் அளவைத் தேர்ந்தெடுத்து கார்ட்டில் சேர்க்கவும்."
      }
    },
    {
      step: "02",
      title: { en: "Pick Delivery Area & Date", ta: "டெலிவரி பகுதி மற்றும் தேதி" },
      description: {
        en: "Open your bag, choose your Chennai locality to see exact delivery charges, and pick your date.",
        ta: "கார்ட்டைத் திறந்து உங்கள் சென்னை பகுதியையும் டெலிவரி தேதியையும் தேர்வு செய்யவும்."
      }
    },
    {
      step: "03",
      title: { en: "Send Order on WhatsApp", ta: "வாட்ஸ்அப்பில் ஆர்டர் அனுப்பவும்" },
      description: {
        en: "Tap Place Order to open WhatsApp with your complete itemised bill ready to send.",
        ta: "ஆர்டர் பொத்தானை அழுத்தினால் முழு விவரங்களுடன் வாட்ஸ்அப் செய்தி தயாராகத் திறக்கும்."
      }
    },
    {
      step: "04",
      title: { en: "Baker Confirms Your Slot", ta: "பேக்கர் உறுதிப்படுத்துவார்" },
      description: {
        en: "We verify slot availability on WhatsApp, share UPI details, and bake your order fresh.",
        ta: "நேரத்தை உறுதி செய்து UPI விவரம் பகிர்ந்தவுடன் உங்கள் கேக் புதிதாக தயாரிக்கப்படும்."
      }
    }
  ],

  // ── Sample Testimonials (Clearly labelled as Demo Content) ───────────────
  // Replace with verified customer feedback before launching a client site,
  // or set sections.testimonials = false to hide this section completely.
  testimonialsNotice: {
    isSampleDemo: true,
    text: {
      en: "Sample demo entries shown for preview — replace with verified customer feedback before publishing.",
      ta: "இவை மாதிரி கருத்துகள் — வெளியிடும் முன் உண்மையான வாடிக்கையாளர் கருத்துகளைச் சேர்க்கவும்."
    }
  },
  testimonials: [
    {
      author: "Sample Customer — Anna Nagar",
      item: { en: "Chocolate Truffle Cake (1kg)", ta: "சாக்லேட் ட்ரஃபிள் கேக் (1 கிலோ)" },
      quote: {
        en: "Sample review text: Moist sponge, balanced dark ganache that was not overly sweet, and delivered right on time for our family dinner.",
        ta: "மாதிரி கருத்து: மிகவும் மென்மையான கேக், அளவான இனிப்பு மற்றும் சரியான நேரத்தில் டெலிவரி செய்யப்பட்டது."
      }
    },
    {
      author: "Sample Customer — Kilpauk",
      item: { en: "Fudgy Walnut Brownies Box", ta: "வால்நட் பிரவுனி பாக்ஸ்" },
      quote: {
        en: "Sample review text: Ordering through the catalogue and sending the cart straight to WhatsApp took less than a minute.",
        ta: "மாதிரி கருத்து: பட்டியலில் இருந்து தேர்வு செய்து வாட்ஸ்அப்பில் ஆர்டர் அனுப்புவது ஒரு நிமிடத்தில் முடிந்தது."
      }
    },
    {
      author: "Sample Customer — Nungambakkam",
      item: { en: "Eggless Belgian Chocolate Cake", ta: "முட்டை இல்லாத சாக்லேட் கேக்" },
      quote: {
        en: "Sample review text: Our guests could not believe it was 100% eggless. Clean packaging and thoughtful handwritten note.",
        ta: "மாதிரி கருத்து: முட்டை இல்லாமல் இவ்வளவு சுவையாக இருந்ததை அனைவரும் பாராட்டினர்."
      }
    }
  ],

  // ── Frequently Asked Questions (data-driven) ─────────────────────────────
  faq: [
    {
      question: {
        en: "How far in advance should I place a cake order?",
        ta: "கேக் ஆர்டரை எவ்வளவு நேரத்திற்கு முன் கொடுக்க வேண்டும்?"
      },
      answer: {
        en: "For regular truffle, vanilla, and red velvet cakes, please book at least 6 hours in advance. For custom photo cakes or tiered celebrations, we recommend booking 24–48 hours ahead.",
        ta: "வழக்கமான கேக்குகளுக்கு குறைந்தது 6 மணி நேரத்திற்கு முன்பும், கஸ்டம் போட்டோ கேக்குகளுக்கு 24–48 மணி நேரத்திற்கு முன்பும் ஆர்டர் செய்யவும்."
      }
    },
    {
      question: {
        en: "Are all cakes available in 100% eggless options?",
        ta: "அனைத்து கேக்குகளும் 100% முட்டை இல்லாமல் கிடைக்குமா?"
      },
      answer: {
        en: "Yes. Every cake and cupcake on our menu can be baked 100% eggless in dedicated pans. Simply mention 'Eggless' in your order notes during checkout.",
        ta: "ஆம். எங்கள் பட்டியலில் உள்ள அனைத்து கேக்குகளும் 100% முட்டை இல்லாமல் செய்யப்படும். ஆர்டர் குறிப்பில் 'Eggless' எனக் குறிப்பிடவும்."
      }
    },
    {
      question: {
        en: "Is my order confirmed automatically after clicking Place Order?",
        ta: "ஆர்டர் பொத்தானை அழுத்தியவுடன் என் ஆர்டர் உறுதியாகிவிடுமா?"
      },
      answer: {
        en: "No. Clicking Place Order sends your formatted cart directly to our WhatsApp chat. Your order is confirmed only after we reply on WhatsApp to confirm your delivery slot.",
        ta: "இல்லை. பொத்தானை அழுத்தியதும் உங்கள் ஆர்டர் விவரம் வாட்ஸ்அப்பில் திறக்கும். நாங்கள் வாட்ஸ்அப்பில் பதில் அளித்து உறுதி செய்த பிறகே ஆர்டர் உறுதியாகும்."
      }
    },
    {
      question: {
        en: "How do I pay for my order?",
        ta: "பணம் செலுத்தும் முறை என்ன?"
      },
      answer: {
        en: "Once we confirm your slot on WhatsApp, we share our UPI ID / QR code (GPay, PhonePe, Paytm). For custom cakes, a 50% advance confirms baking.",
        ta: "வாட்ஸ்அப்பில் ஆர்டரை உறுதி செய்த பின் எங்கள் UPI / GPay / PhonePe விவரங்களைப் பகிர்வோம். கஸ்டம் கேக்குகளுக்கு 50% முன்பணம் தேவை."
      }
    }
  ],

  // ── Optional Analytics (Disabled by Default) ─────────────────────────────
  // Supported providers: "none" | "ga4" | "plausible"
  analytics: {
    enabled: false,
    provider: "none",
    trackingId: "" // GA4 Measurement ID (e.g. "G-XXXXXXXXXX") or Plausible domain
  },

  // ── Optional Google Sheets CSV Upgrade (Disabled by Default) ─────────────
  // To enable, also include <script src="google-sheets-products.js" defer></script>
  // before app.js in index.html.
  googleSheets: {
    enabled: false,
    csvUrl: "",
    cacheMinutes: 15
  },

  // ── Developer Credit (Footer) ────────────────────────────────────────────
  developer: {
    name: "Studio Madras Web",
    whatsappNumber: "919999999999"
  }
};

/**
 * ============================================================================
 * CENTRALISED BILINGUAL UI STRINGS (English & Tamil)
 * ============================================================================
 * All visible interface copy lives here so switching EN <-> தமிழ் updates the
 * entire application instantly without reloading or losing cart items.
 * ============================================================================
 */
const STRINGS = {
  en: {
    skipToMenu: "Skip to menu",
    navMenu: "Menu",
    navHowToOrder: "How to Order",
    navDelivery: "Delivery",
    navFaq: "FAQ",
    openCart: "Bag",
    installApp: "Install App",
    installIOS: "Install",
    iosGuideTitle: "Install on iPhone / iPad",
    iosGuideStep1: "1. Tap the Share button in Safari's bottom bar.",
    iosGuideStep2: "2. Scroll down and tap Add to Home Screen.",
    close: "Close",
    dismiss: "Dismiss",
    offlineBanner: "You are offline — showing saved menu. Internet is needed to send WhatsApp orders.",
    demoBanner: "Demo storefront: replace sample WhatsApp number and reviews in config.js before publishing.",
    configErrorTitle: "Store configuration needs attention",
    configErrorWhatsApp: "WhatsApp number is missing or invalid in config.js. Ordering via WhatsApp is currently disabled.",

    // Hero
    browseMenu: "Browse Menu",
    orderOnWhatsApp: "Chat on WhatsApp",
    instagram: "Instagram",
    directions: "Directions",
    callUs: "Call",
    openToday: "Today",

    // Catalogue & Search
    menuHeading: "Fresh From Our Kitchen",
    menuSubheading: "Select a size or pack, add to your bag, and send your order directly on WhatsApp.",
    allCategories: "All",
    searchPlaceholder: "Search cakes, brownies, eggless...",
    clearSearch: "Clear search",
    showingResults: "{count} items",
    emptySearchTitle: "No matching items found",
    emptySearchHint: "Try another keyword or clear your search filter.",
    noProductsTitle: "Menu is being updated",
    noProductsHint: "Please message us on WhatsApp for today's available bakes.",

    // Product Card
    customisableLabel: "Customisable",
    inStock: "Available",
    outOfStock: "Sold Out",
    variantLabel: "Select option",
    addToCart: "Add to Bag",
    addedToCart: "Added",
    inBagCount: "In bag",
    unavailableBtn: "Currently Unavailable",
    decreaseQty: "Decrease quantity",
    increaseQty: "Increase quantity",
    imageUnavailable: "Photo coming soon",

    // Mobile Sticky Cart Bar
    itemsCountOne: "1 item",
    itemsCountMany: "{count} items",
    viewCart: "View Bag",

    // Cart & Checkout Drawer
    cartTitle: "Your Order Bag",
    cartEmptyTitle: "Your bag is empty",
    cartEmptyHint: "Add cakes, brownies, or cupcakes from the menu to start your WhatsApp order.",
    continueBrowsing: "Browse Menu",
    removeItem: "Remove",
    changeVariant: "Option",
    subtotal: "Subtotal",
    deliveryCharge: "Delivery",
    freeDelivery: "Free",
    freeDeliveryProgress: "Add {amount} more for free delivery",
    grandTotal: "Estimated Total",
    minOrderWarning: "Minimum order is {min}. Please add {remaining} more to checkout.",

    // Checkout Form
    checkoutHeading: "Delivery Details",
    fieldName: "Your Name",
    placeholderName: "e.g. Priya Sundaram",
    fieldArea: "Delivery Area",
    selectAreaPlaceholder: "Select your Chennai locality",
    fieldAddress: "Full Address & Landmark",
    placeholderAddress: "Flat / Door No., Street, Landmark",
    fieldDate: "Preferred Delivery Date",
    fieldNotes: "Cake Message / Eggless / Notes (Optional)",
    placeholderNotes: "e.g. Eggless, Happy Birthday Aarav, evening 5 PM slot",
    placeOrderBtn: "Send Order on WhatsApp",
    orderDisclaimer: "Opening WhatsApp prepares your formatted order message. Your order is confirmed only after the seller replies on WhatsApp.",
    orderSentNotice: "WhatsApp opened with your order details. Please tap Send inside WhatsApp and wait for the seller to confirm your slot.",
    longOrderNotice: "Your order message was condensed slightly to fit WhatsApp link limits — please double-check item notes in chat.",

    // Validation Errors
    errEmptyCart: "Please add at least one item to your bag first.",
    errNameRequired: "Please enter your name.",
    errAreaRequired: "Please select a delivery area or self pickup.",
    errAddressRequired: "Please enter your street address or landmark.",
    errDateRequired: "Please choose a preferred delivery date.",
    errDatePast: "Please select today or a future delivery date.",
    errMinOrder: "Minimum order value is {min}. Add {remaining} more to proceed.",
    errInvalidWhatsApp: "Store WhatsApp number is not configured properly. Please contact the seller directly.",

    // How to Order
    howToOrderHeading: "How Ordering Works",
    howToOrderSubheading: "Simple four-step ordering built for WhatsApp — no account or app download needed.",

    // Testimonials
    testimonialsHeading: "Customer Notes",
    testimonialsSubheading: "What local buyers say about our fresh bakes.",

    // FAQ
    faqHeading: "Frequently Asked Questions",
    faqSubheading: "Quick answers on pre-booking, eggless options, and payment.",

    // Delivery & Policies
    deliveryHeading: "Delivery & Store Policies",
    deliveryAreasTitle: "Delivery Areas & Charges",
    deliveryMinOrderLabel: "Minimum Order",
    deliveryFreeLabel: "Free Delivery Above",
    hoursTitle: "Business Hours",
    policiesTitle: "Ordering Policies",
    policyCustomTitle: "Custom Orders",
    policyCancelTitle: "Rescheduling & Cancellation",
    policyPaymentTitle: "Confirmation & Payment",
    dayLabels: {
      monday: "Monday",
      tuesday: "Tuesday",
      wednesday: "Wednesday",
      thursday: "Thursday",
      friday: "Friday",
      saturday: "Saturday",
      sunday: "Sunday"
    },

    // Footer & Floating Button
    floatingWhatsAppLabel: "Chat with {shop} on WhatsApp",
    contactHeading: "Connect",
    rightsReserved: "All rights reserved.",
    madeBy: "Made by",
    themeLight: "Switch to light mode",
    themeDark: "Switch to dark mode",
    langToggleLabel: "தமிழ்"
  },

  ta: {
    skipToMenu: "பட்டியலுக்குச் செல்லவும்",
    navMenu: "பட்டியல்",
    navHowToOrder: "ஆர்டர் முறை",
    navDelivery: "டெலிவரி",
    navFaq: "கேள்விகள்",
    openCart: "கார்ட்",
    installApp: "ஆப் நிறுவு",
    installIOS: "நிறுவு",
    iosGuideTitle: "iPhone / iPad-ல் நிறுவுவது எப்படி",
    iosGuideStep1: "1. Safari கீழ் பட்டியில் உள்ள Share பொத்தானை அழுத்தவும்.",
    iosGuideStep2: "2. கீழே சென்று 'Add to Home Screen' என்பதைத் தேர்ந்தெடுக்கவும்.",
    close: "மூடு",
    dismiss: "மறை",
    offlineBanner: "இணைய இணைப்பு இல்லை — சேமிக்கப்பட்ட பட்டியல் காட்டப்படுகிறது. வாட்ஸ்அப் ஆர்டருக்கு இணையம் தேவை.",
    demoBanner: "மாதிரி கடை: வெளியிடும் முன் config.js-ல் உண்மையான வாட்ஸ்அப் எண் மற்றும் கருத்துகளை மாற்றவும்.",
    configErrorTitle: "கடை அமைப்பில் கவனம் தேவை",
    configErrorWhatsApp: "config.js-ல் வாட்ஸ்அப் எண் சரியாக இல்லை. வாட்ஸ்அப் ஆர்டர் தற்காலிகமாக நிறுத்தப்பட்டுள்ளது.",

    // Hero
    browseMenu: "பட்டியலைப் பார்க்க",
    orderOnWhatsApp: "வாட்ஸ்அப் தொடர்பு",
    instagram: "இன்ஸ்டாகிராம்",
    directions: "வழிகாட்டி",
    callUs: "அழைக்க",
    openToday: "இன்று",

    // Catalogue & Search
    menuHeading: "எங்கள் சமையலறையின் சுவை",
    menuSubheading: "அளவைத் தேர்வு செய்து கார்ட்டில் சேர்த்து, நேரடியாக வாட்ஸ்அப்பில் ஆர்டர் அனுப்பவும்.",
    allCategories: "அனைத்தும்",
    searchPlaceholder: "கேக், பிரவுனி, முட்டை இல்லாதது தேடவும்...",
    clearSearch: "தேடலை அழி",
    showingResults: "{count} பொருட்கள்",
    emptySearchTitle: "பொருத்தமான பொருட்கள் இல்லை",
    emptySearchHint: "வேறு வார்த்தையைத் தேடவும் அல்லது தேடலை அழிக்கவும்.",
    noProductsTitle: "பட்டியல் புதுப்பிக்கப்படுகிறது",
    noProductsHint: "இன்றைய பொருட்களுக்கு வாட்ஸ்அப்பில் செய்தி அனுப்பவும்.",

    // Product Card
    customisableLabel: "விருப்ப மாற்றம் உண்டு",
    inStock: "கிடைக்கும்",
    outOfStock: "முடிந்துவிட்டது",
    variantLabel: "அளவு தேர்வு",
    addToCart: "கார்ட்டில் சேர்",
    addedToCart: "சேர்க்கப்பட்டது",
    inBagCount: "கார்ட்டில்",
    unavailableBtn: "தற்போது இல்லை",
    decreaseQty: "எண்ணிக்கையை குறை",
    increaseQty: "எண்ணிக்கையை கூட்டு",
    imageUnavailable: "புகைப்படம் விரைவில்",

    // Mobile Sticky Cart Bar
    itemsCountOne: "1 பொருள்",
    itemsCountMany: "{count} பொருட்கள்",
    viewCart: "கார்ட் பார்க்க",

    // Cart & Checkout Drawer
    cartTitle: "உங்கள் ஆர்டர் கார்ட்",
    cartEmptyTitle: "உங்கள் கார்ட் காலியாக உள்ளது",
    cartEmptyHint: "வாட்ஸ்அப் ஆர்டர் தொடங்க பட்டியலில் இருந்து கேக் அல்லது இனிப்புகளைச் சேர்க்கவும்.",
    continueBrowsing: "பட்டியலைப் பார்க்க",
    removeItem: "நீக்கு",
    changeVariant: "அளவு",
    subtotal: "கூட்டுத்தொகை",
    deliveryCharge: "டெலிவரி கட்டணம்",
    freeDelivery: "இலவசம்",
    freeDeliveryProgress: "இலவச டெலிவரிக்கு இன்னும் {amount} சேர்க்கவும்",
    grandTotal: "மொத்த தொகை",
    minOrderWarning: "குறைந்தபட்ச ஆர்டர் {min}. தொடர இன்னும் {remaining} சேர்க்கவும்.",

    // Checkout Form
    checkoutHeading: "டெலிவரி விவரங்கள்",
    fieldName: "உங்கள் பெயர்",
    placeholderName: "எ.கா. பிரியா சுந்தரம்",
    fieldArea: "டெலிவரி பகுதி",
    selectAreaPlaceholder: "உங்கள் சென்னை பகுதியைத் தேர்வு செய்க",
    fieldAddress: "முழு முகவரி & அடையாளம்",
    placeholderAddress: "வீட்டு எண், தெரு, அருகிலுள்ள அடையாளம்",
    fieldDate: "விருப்ப டெலிவரி தேதி",
    fieldNotes: "கேக் வாசகம் / முட்டை இல்லாதது / குறிப்புகள்",
    placeholderNotes: "எ.கா. முட்டை இல்லாதது, பிறந்தநாள் வாழ்த்துகள், மாலை 5 மணி",
    placeOrderBtn: "வாட்ஸ்அப்பில் ஆர்டர் அனுப்பு",
    orderDisclaimer: "வாட்ஸ்அப் திறந்து உங்கள் ஆர்டர் செய்தியைத் தயார் செய்யும். கடைக்காரர் வாட்ஸ்அப்பில் உறுதி செய்த பிறகே ஆர்டர் உறுதியாகும்.",
    orderSentNotice: "உங்கள் ஆர்டர் விவரங்களுடன் வாட்ஸ்அப் திறக்கப்பட்டது. வாட்ஸ்அப்பில் Send அழுத்தி கடைக்காரரின் பதிலுக்காக காத்திருக்கவும்.",
    longOrderNotice: "வாட்ஸ்அப் இணைப்பு வரம்பிற்காக செய்தி சுருக்கப்பட்டது — சாட்டில் குறிப்புகளை சரிபார்க்கவும்.",

    // Validation Errors
    errEmptyCart: "முதலில் குறைந்தது ஒரு பொருளையாவது கார்ட்டில் சேர்க்கவும்.",
    errNameRequired: "தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்.",
    errAreaRequired: "டெலிவரி பகுதி அல்லது நேரடி பிக்கப்பைத் தேர்வு செய்யவும்.",
    errAddressRequired: "தயவுசெய்து உங்கள் முகவரி மற்றும் அடையாளத்தை உள்ளிடவும்.",
    errDateRequired: "விருப்ப டெலிவரி தேதியைத் தேர்வு செய்யவும்.",
    errDatePast: "இன்று அல்லது எதிர்கால தேதியைத் தேர்வு செய்யவும்.",
    errMinOrder: "குறைந்தபட்ச ஆர்டர் {min}. இன்னும் {remaining} சேர்க்கவும்.",
    errInvalidWhatsApp: "கடையின் வாட்ஸ்அப் எண் சரியாக அமைக்கப்படவில்லை.",

    // How to Order
    howToOrderHeading: "ஆர்டர் செய்வது எப்படி",
    howToOrderSubheading: "கணக்கு அல்லது ஆப் இல்லாமல் நான்கு எளிய படிகளில் வாட்ஸ்அப் ஆர்டர்.",

    // Testimonials
    testimonialsHeading: "வாடிக்கையாளர் கருத்துகள்",
    testimonialsSubheading: "எங்கள் சுவையான கேக்குகள் பற்றிய கருத்துகள்.",

    // FAQ
    faqHeading: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    faqSubheading: "முன்பதிவு, முட்டை இல்லாத கேக்குகள் மற்றும் கட்டண விவரங்கள்.",

    // Delivery & Policies
    deliveryHeading: "டெலிவரி & கடை விதிகள்",
    deliveryAreasTitle: "டெலிவரி பகுதிகள் & கட்டணம்",
    deliveryMinOrderLabel: "குறைந்தபட்ச ஆர்டர்",
    deliveryFreeLabel: "இலவச டெலிவரி வரம்பு",
    hoursTitle: "கடை நேரம்",
    policiesTitle: "ஆர்டர் விதிமுறைகள்",
    policyCustomTitle: "கஸ்டம் ஆர்டர்கள்",
    policyCancelTitle: "மாற்றம் & ரத்து",
    policyPaymentTitle: "உறுதிப்படுத்தல் & கட்டணம்",
    dayLabels: {
      monday: "திங்கள்",
      tuesday: "செவ்வாய்",
      wednesday: "புதன்",
      thursday: "வியாழன்",
      friday: "வெள்ளி",
      saturday: "சனி",
      sunday: "ஞாயிறு"
    },

    // Footer & Floating Button
    floatingWhatsAppLabel: "{shop} உடன் வாட்ஸ்அப்பில் பேசவும்",
    contactHeading: "தொடர்பு கொள்ள",
    rightsReserved: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    madeBy: "உருவாக்கம்",
    themeLight: "வெளிச்ச தீமிற்கு மாற்று",
    themeDark: "இருண்ட தீமிற்கு மாற்று",
    langToggleLabel: "English"
  }
};
