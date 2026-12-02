/**
 * ============================================================================
 * INSTAGRAM SELLER STARTER PACK — APPLICATION LOGIC (Vanilla ES6+)
 * ============================================================================
 * Modular, dependency-free storefront engine:
 *  1. Safe Storage & URL Sanitization
 *  2. Configuration & Product Schema Validation
 *  3. Theme & Bilingual (EN / TA) State Management
 *  4. Catalogue Filtering, Search & Safe DOM Rendering
 *  5. Cart State, Variant Switching & Delivery Charge Calculations
 *  6. WhatsApp Checkout Message Builder & Validation
 *  7. Optional Analytics (GA4 / Plausible, disabled by default)
 *  8. PWA Install Prompt, Offline Status & Service Worker Registration
 *
 * Security: Never uses eval() or unsanitised innerHTML for dynamic data.
 * ============================================================================
 */

(function () {
  "use strict";

  // ── 1. CONSTANTS & STORAGE KEYS ──────────────────────────────────────────
  const STORAGE_KEYS = {
    CART: "iss_cart_v1",
    LANG: "iss_lang_v1",
    THEME: "iss_theme_v1",
    ANNOUNCEMENT_DISMISSED: "iss_announcement_dismissed_v1"
  };

  const MAX_WA_URL_LENGTH = 3600;
  const PICKUP_AREA_VALUE = "__SELF_PICKUP__";

  // ── 2. SAFE UTILITIES ────────────────────────────────────────────────────

  const SafeStorage = {
    get(key) {
      try {
        return window.localStorage.getItem(key);
      } catch (_err) {
        return null;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch (_err) {
        // Silently continue in-memory when localStorage is blocked or full
      }
    },
    remove(key) {
      try {
        window.localStorage.removeItem(key);
      } catch (_err) {
        // Ignore
      }
    }
  };

  /**
   * Validates external and contact URLs to prevent javascript: or data: injection.
   */
  function sanitizeUrl(raw, allowedProtocols) {
    if (typeof raw !== "string") return "";
    const trimmed = raw.trim();
    if (!trimmed) return "";

    // Allow relative paths for local assets/images (e.g., images/products/cake.jpg)
    if (allowedProtocols.includes("relative")) {
      if (
        !trimmed.includes(":") &&
        !trimmed.startsWith("//") &&
        !/[\r\n]/.test(trimmed)
      ) {
        return trimmed;
      }
    }

    try {
      const parsed = new URL(trimmed, window.location.href);
      if (allowedProtocols.includes(parsed.protocol)) {
        return parsed.href;
      }
    } catch (_err) {
      return "";
    }
    return "";
  }

  /**
   * Formats and validates a WhatsApp phone number (digits only, 10–15 digits).
   */
  function normalizeWhatsAppNumber(raw) {
    if (typeof raw !== "string" && typeof raw !== "number") return "";
    const digits = String(raw).replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) return "";
    // Prefix Indian country code 91 if a 10-digit Indian mobile number is provided
    if (digits.length === 10) return "91" + digits;
    return digits;
  }

  /**
   * Safely creates a DOM element with textContent, attributes, and children.
   */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((key) => {
        const val = attrs[key];
        if (val === undefined || val === null || val === false) return;
        if (key === "className") {
          node.className = val;
        } else if (key === "text") {
          node.textContent = String(val);
        } else if (key === "dataset" && typeof val === "object") {
          Object.keys(val).forEach((dKey) => {
            node.dataset[dKey] = String(val[dKey]);
          });
        } else if (key === "disabled" || key === "hidden" || key === "selected") {
          node[key] = Boolean(val);
        } else {
          node.setAttribute(key, String(val));
        }
      });
    }
    if (Array.isArray(children)) {
      children.forEach((child) => {
        if (child === null || child === undefined || child === false) return;
        if (typeof child === "string" || typeof child === "number") {
          node.appendChild(document.createTextNode(String(child)));
        } else {
          node.appendChild(child);
        }
      });
    }
    return node;
  }

  function clearChildren(node) {
    if (!node) return;
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function isValidHexColor(str) {
    return typeof str === "string" && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(str.trim());
  }

  function darkenHex(hex, percent) {
    if (!isValidHexColor(hex)) return "#8C4A35";
    let clean = hex.trim().slice(1);
    if (clean.length === 3) {
      clean = clean.split("").map((c) => c + c).join("");
    }
    const num = parseInt(clean, 16);
    const factor = 1 - percent / 100;
    const r = Math.max(0, Math.min(255, Math.round(((num >> 16) & 255) * factor)));
    const g = Math.max(0, Math.min(255, Math.round(((num >> 8) & 255) * factor)));
    const b = Math.max(0, Math.min(255, Math.round((num & 255) * factor)));
    return "#" + [r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("");
  }

  function getTodayIsoDate() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  // ── 3. CONFIGURATION & PRODUCT VALIDATORS ────────────────────────────────

  const DEFAULT_CONFIG = {
    shopName: "Storefront",
    tagline: { en: "Quality products ordered easily on WhatsApp", ta: "வாட்ஸ்அப் வழியாக எளிதாக ஆர்டர் செய்யுங்கள்" },
    area: { en: "Tamil Nadu, India", ta: "தமிழ்நாடு, இந்தியா" },
    logo: "🛍️",
    heroImage: "",
    language: "en",
    whatsappNumber: "",
    instagramUrl: "",
    mapsUrl: "",
    phone: "",
    email: "",
    theme: {
      primary: "#A65D45",
      background: "#FFF9F3",
      surface: "#FFFFFF",
      text: "#34251F",
      accent: "#E8B88B",
      darkMode: "system"
    },
    badges: [],
    currency: "₹",
    delivery: {
      notes: { en: "", ta: "" },
      minimumOrder: 0,
      defaultCharge: 0,
      freeDeliveryAbove: 0,
      pickupAvailable: false,
      pickupLabel: { en: "Self Pickup (₹0)", ta: "நேரடி பிக்கப் (₹0)" },
      areaCharges: []
    },
    businessHours: {},
    policies: {},
    announcement: { enabled: false, text: { en: "", ta: "" } },
    orderMessageTemplate: "",
    seo: { title: "", description: "", ogImage: "", favicon: "", canonicalUrl: "" },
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
    howToOrder: [],
    testimonialsNotice: { isSampleDemo: false, text: { en: "", ta: "" } },
    testimonials: [],
    faq: [],
    analytics: { enabled: false, provider: "none", trackingId: "" },
    googleSheets: { enabled: false, csvUrl: "", cacheMinutes: 15 },
    developer: { name: "", whatsappNumber: "" }
  };

  function validateConfig(rawConfig) {
    const errors = [];
    if (!rawConfig || typeof rawConfig !== "object") {
      errors.push("config.js is missing or failed to load. Default fallback settings are active.");
      console.error("[Storefront] CONFIG object is missing. Check config.js.");
      return { config: DEFAULT_CONFIG, errors };
    }

    const merged = {
      ...DEFAULT_CONFIG,
      ...rawConfig,
      theme: { ...DEFAULT_CONFIG.theme, ...(rawConfig.theme || {}) },
      delivery: { ...DEFAULT_CONFIG.delivery, ...(rawConfig.delivery || {}) },
      announcement: { ...DEFAULT_CONFIG.announcement, ...(rawConfig.announcement || {}) },
      seo: { ...DEFAULT_CONFIG.seo, ...(rawConfig.seo || {}) },
      sections: { ...DEFAULT_CONFIG.sections, ...(rawConfig.sections || {}) },
      analytics: { ...DEFAULT_CONFIG.analytics, ...(rawConfig.analytics || {}) },
      googleSheets: { ...DEFAULT_CONFIG.googleSheets, ...(rawConfig.googleSheets || {}) },
      developer: { ...DEFAULT_CONFIG.developer, ...(rawConfig.developer || {}) }
    };

    if (typeof merged.shopName !== "string" || !merged.shopName.trim()) {
      merged.shopName = DEFAULT_CONFIG.shopName;
      console.warn("[Storefront] CONFIG.shopName is empty; using default.");
    }

    merged.normalizedWhatsApp = normalizeWhatsAppNumber(merged.whatsappNumber);
    if (!merged.normalizedWhatsApp) {
      errors.push("whatsapp_invalid");
      console.error("[Storefront] CONFIG.whatsappNumber is missing or invalid.");
    }

    merged.delivery.minimumOrder = Number.isFinite(Number(merged.delivery.minimumOrder))
      ? Math.max(0, Number(merged.delivery.minimumOrder))
      : 0;

    merged.delivery.defaultCharge = Number.isFinite(Number(merged.delivery.defaultCharge))
      ? Math.max(0, Number(merged.delivery.defaultCharge))
      : 0;

    merged.delivery.freeDeliveryAbove = Number.isFinite(Number(merged.delivery.freeDeliveryAbove))
      ? Math.max(0, Number(merged.delivery.freeDeliveryAbove))
      : 0;

    if (!Array.isArray(merged.delivery.areaCharges)) {
      merged.delivery.areaCharges = [];
    } else {
      merged.delivery.areaCharges = merged.delivery.areaCharges
        .filter((entry) => entry && typeof entry.area === "string" && entry.area.trim())
        .map((entry) => ({
          area: entry.area.trim(),
          charge: Number.isFinite(Number(entry.charge)) ? Math.max(0, Number(entry.charge)) : merged.delivery.defaultCharge
        }));
    }

    return { config: merged, errors };
  }

  function validateProducts(rawProducts) {
    if (!Array.isArray(rawProducts)) {
      console.error("[Storefront] PRODUCTS array is missing or invalid.");
      return [];
    }

    const seenIds = new Set();
    const valid = [];

    rawProducts.forEach((item, index) => {
      if (!item || typeof item !== "object") {
        console.warn("[Storefront] Skipped invalid product at index " + index);
        return;
      }

      const nameObj = typeof item.name === "string"
        ? { en: item.name.trim(), ta: item.name.trim() }
        : {
            en: (item.name && typeof item.name.en === "string" ? item.name.en.trim() : ""),
            ta: (item.name && typeof item.name.ta === "string" ? item.name.ta.trim() : "")
          };

      if (!nameObj.en && !nameObj.ta) {
        console.warn("[Storefront] Skipped product without a name at index " + index);
        return;
      }
      if (!nameObj.en) nameObj.en = nameObj.ta;
      if (!nameObj.ta) nameObj.ta = nameObj.en;

      const descObj = typeof item.description === "string"
        ? { en: item.description.trim(), ta: item.description.trim() }
        : {
            en: (item.description && typeof item.description.en === "string" ? item.description.en.trim() : ""),
            ta: (item.description && typeof item.description.ta === "string" ? item.description.ta.trim() : "")
          };
      if (!descObj.ta) descObj.ta = descObj.en;

      const variants = Array.isArray(item.variants)
        ? item.variants
            .filter((v) => v && typeof v.name === "string" && v.name.trim() && Number.isFinite(Number(v.price)) && Number(v.price) >= 0)
            .map((v) => ({ name: v.name.trim(), price: Number(v.price) }))
        : [];

      const basePrice = Number(item.price);
      const finalPrice = Number.isFinite(basePrice) && basePrice >= 0
        ? basePrice
        : (variants.length > 0 ? variants[0].price : NaN);

      if (!Number.isFinite(finalPrice)) {
        console.warn("[Storefront] Skipped product with invalid price:", nameObj.en);
        return;
      }

      let id = typeof item.id === "string" && item.id.trim() ? item.id.trim() : "prod-" + (index + 1);
      if (seenIds.has(id)) {
        id = id + "-" + (index + 1);
      }
      seenIds.add(id);

      const safeImage = sanitizeUrl(item.image || "", ["relative", "https:", "http:"]);

      valid.push({
        id,
        name: nameObj,
        description: descObj,
        price: finalPrice,
        category: typeof item.category === "string" && item.category.trim() ? item.category.trim() : "Menu",
        image: safeImage,
        tags: Array.isArray(item.tags) ? item.tags.map((t) => String(t).trim()).filter(Boolean) : [],
        inStock: item.inStock !== false,
        customisable: Boolean(item.customisable),
        variants
      });
    });

    if (valid.length > 100) {
      console.warn("[Storefront] Product count (" + valid.length + ") exceeds recommended maximum of 100.");
      return valid.slice(0, 100);
    }

    return valid;
  }

  // ── 4. APPLICATION STATE ─────────────────────────────────────────────────

  const state = {
    config: DEFAULT_CONFIG,
    configErrors: [],
    products: [],
    lang: "en",
    theme: "light",
    activeCategory: "ALL",
    searchQuery: "",
    // Per-card UI selections (variant index and quantity picker)
    cardSelections: {},
    // Cart items: [{ key, productId, variantName, qty }]
    cart: [],
    selectedArea: "",
    isCartOpen: false,
    lastFocusedElement: null,
    deferredInstallPrompt: null,
    isInstalledPWA: false
  };

  // ── 5. LOCALIZATION (EN / TA) ────────────────────────────────────────────

  function getStrings() {
    const dict = (typeof STRINGS !== "undefined" && STRINGS) ? STRINGS : {};
    return dict[state.lang] || dict.en || {};
  }

  function t(key, vars) {
    const strings = getStrings();
    let val = strings[key];
    if (typeof val !== "string") {
      const enDict = (typeof STRINGS !== "undefined" && STRINGS && STRINGS.en) ? STRINGS.en : {};
      val = typeof enDict[key] === "string" ? enDict[key] : key;
    }
    if (vars) {
      Object.keys(vars).forEach((k) => {
        val = val.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
      });
    }
    return val;
  }

  function localizedValue(field) {
    if (typeof field === "string") return field;
    if (field && typeof field === "object") {
      return field[state.lang] || field.en || field.ta || "";
    }
    return "";
  }

  function formatMoney(amount) {
    const currency = state.config.currency || "₹";
    const num = Number(amount) || 0;
    try {
      return currency + num.toLocaleString("en-IN");
    } catch (_err) {
      return currency + String(num);
    }
  }

  function announceSR(message) {
    const region = document.getElementById("sr-live");
    if (!region) return;
    region.textContent = "";
    window.setTimeout(() => {
      region.textContent = message;
    }, 40);
  }

  // ── 6. OPTIONAL ANALYTICS (Dormant unless explicitly enabled) ────────────

  const Analytics = {
    initialized: false,
    init() {
      const cfg = state.config.analytics;
      if (!cfg || !cfg.enabled || !cfg.trackingId || cfg.provider === "none") return;
      if (window.location.protocol === "file:") return;

      if (cfg.provider === "ga4" && /^G-[A-Z0-9]+$/i.test(cfg.trackingId.trim())) {
        const script = document.createElement("script");
        script.async = true;
        script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.trackingId.trim());
        document.head.appendChild(script);
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag("js", new Date());
        window.gtag("config", cfg.trackingId.trim(), { anonymize_ip: true });
        this.initialized = true;
      } else if (cfg.provider === "plausible") {
        const script = document.createElement("script");
        script.defer = true;
        script.setAttribute("data-domain", cfg.trackingId.trim());
        script.src = "https://plausible.io/js/script.js";
        document.head.appendChild(script);
        this.initialized = true;
      }
    },
    track(eventName, payload) {
      const cfg = state.config.analytics;
      if (!cfg || !cfg.enabled || !this.initialized) return;
      try {
        if (cfg.provider === "ga4" && typeof window.gtag === "function") {
          window.gtag("event", eventName, payload || {});
        } else if (cfg.provider === "plausible" && typeof window.plausible === "function") {
          window.plausible(eventName, { props: payload || {} });
        }
      } catch (_err) {
        // Never disrupt shopping flow due to analytics
      }
    }
  };

  // ── 7. THEME ENGINE ──────────────────────────────────────────────────────

  function applyConfigThemeTokens() {
    const root = document.documentElement;
    const theme = state.config.theme || {};

    if (isValidHexColor(theme.primary)) {
      root.style.setProperty("--color-primary", theme.primary);
      root.style.setProperty("--color-primary-hover", darkenHex(theme.primary, 14));
      const metaTheme = document.getElementById("meta-theme-color");
      if (metaTheme) metaTheme.setAttribute("content", theme.primary);
    }
    if (isValidHexColor(theme.accent)) {
      root.style.setProperty("--color-accent", theme.accent);
    }
    if (state.theme === "light") {
      if (isValidHexColor(theme.background)) root.style.setProperty("--color-bg", theme.background);
      if (isValidHexColor(theme.surface)) root.style.setProperty("--color-surface", theme.surface);
      if (isValidHexColor(theme.text)) root.style.setProperty("--color-text", theme.text);
    } else {
      // Remove light overrides so dark theme tokens in styles.css apply cleanly
      root.style.removeProperty("--color-bg");
      root.style.removeProperty("--color-surface");
      root.style.removeProperty("--color-text");
    }
  }

  function resolveInitialTheme() {
    const saved = SafeStorage.get(STORAGE_KEYS.THEME);
    if (saved === "light" || saved === "dark") return saved;

    const configured = (state.config.theme && state.config.theme.darkMode) || "system";
    if (configured === "light" || configured === "dark") return configured;

    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function setTheme(nextTheme, persist) {
    state.theme = nextTheme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    applyConfigThemeTokens();

    const sunIcon = document.getElementById("theme-icon-sun");
    const moonIcon = document.getElementById("theme-icon-moon");
    const toggleBtn = document.getElementById("theme-toggle-btn");

    if (sunIcon && moonIcon) {
      sunIcon.hidden = state.theme !== "dark";
      moonIcon.hidden = state.theme === "dark";
    }
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-label", state.theme === "dark" ? t("themeLight") : t("themeDark"));
      toggleBtn.title = state.theme === "dark" ? t("themeLight") : t("themeDark");
    }

    if (persist) {
      SafeStorage.set(STORAGE_KEYS.THEME, state.theme);
    }
  }

  // ── 8. CART LOGIC & CALCULATIONS ─────────────────────────────────────────

  function makeCartKey(productId, variantName) {
    return productId + "::" + (variantName || "");
  }

  function findProduct(productId) {
    return state.products.find((p) => p.id === productId) || null;
  }

  function getUnitPrice(product, variantName) {
    if (!product) return 0;
    if (product.variants && product.variants.length > 0) {
      const matched = product.variants.find((v) => v.name === variantName);
      if (matched) return matched.price;
      return product.variants[0].price;
    }
    return product.price;
  }

  function persistCart() {
    SafeStorage.set(STORAGE_KEYS.CART, JSON.stringify(state.cart));
  }

  function restoreCart() {
    const raw = SafeStorage.get(STORAGE_KEYS.CART);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;
      state.cart = parsed
        .filter((entry) => {
          if (!entry || !entry.productId || !Number.isInteger(entry.qty) || entry.qty < 1) return false;
          const prod = findProduct(entry.productId);
          return Boolean(prod && prod.inStock);
        })
        .map((entry) => {
          const prod = findProduct(entry.productId);
          let variantName = "";
          if (prod.variants && prod.variants.length > 0) {
            const exists = prod.variants.some((v) => v.name === entry.variantName);
            variantName = exists ? entry.variantName : prod.variants[0].name;
          }
          return {
            key: makeCartKey(prod.id, variantName),
            productId: prod.id,
            variantName,
            qty: Math.min(entry.qty, 50)
          };
        });
    } catch (_err) {
      state.cart = [];
    }
  }

  function addToCart(productId, variantName, qtyToAdd) {
    const product = findProduct(productId);
    if (!product || !product.inStock) return false;

    const resolvedVariant = product.variants.length > 0
      ? (product.variants.some((v) => v.name === variantName) ? variantName : product.variants[0].name)
      : "";
    const qty = Math.max(1, Math.min(50, Number(qtyToAdd) || 1));
    const key = makeCartKey(product.id, resolvedVariant);

    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty = Math.min(50, existing.qty + qty);
    } else {
      state.cart.push({ key, productId: product.id, variantName: resolvedVariant, qty });
    }

    persistCart();
    renderCartIndicators();
    if (state.isCartOpen) renderCartDrawer();

    Analytics.track("add_to_cart", {
      item_id: product.id,
      item_category: product.category,
      quantity: qty
    });

    announceSR(localizedValue(product.name) + " — " + t("addedToCart"));
    return true;
  }

  function updateCartItemQty(key, delta) {
    const index = state.cart.findIndex((item) => item.key === key);
    if (index === -1) return;

    const nextQty = state.cart[index].qty + delta;
    if (nextQty <= 0) {
      const removed = state.cart.splice(index, 1)[0];
      Analytics.track("remove_from_cart", { item_id: removed.productId });
    } else {
      state.cart[index].qty = Math.min(50, nextQty);
    }

    persistCart();
    renderCartIndicators();
    renderCartDrawer();
  }

  function removeCartItem(key) {
    const index = state.cart.findIndex((item) => item.key === key);
    if (index === -1) return;
    const removed = state.cart.splice(index, 1)[0];
    Analytics.track("remove_from_cart", { item_id: removed.productId });

    persistCart();
    renderCartIndicators();
    renderCartDrawer();
  }

  function changeCartItemVariant(oldKey, newVariantName) {
    const index = state.cart.findIndex((item) => item.key === oldKey);
    if (index === -1) return;

    const item = state.cart[index];
    const product = findProduct(item.productId);
    if (!product || !product.variants.some((v) => v.name === newVariantName)) return;

    const newKey = makeCartKey(product.id, newVariantName);
    if (newKey === oldKey) return;

    const duplicate = state.cart.find((c) => c.key === newKey);
    if (duplicate) {
      duplicate.qty = Math.min(50, duplicate.qty + item.qty);
      state.cart.splice(index, 1);
    } else {
      item.variantName = newVariantName;
      item.key = newKey;
    }

    persistCart();
    renderCartIndicators();
    renderCartDrawer();
  }

  function calculateCartTotals() {
    let itemCount = 0;
    let subtotal = 0;

    state.cart.forEach((entry) => {
      const product = findProduct(entry.productId);
      if (!product) return;
      const unitPrice = getUnitPrice(product, entry.variantName);
      itemCount += entry.qty;
      subtotal += unitPrice * entry.qty;
    });

    const deliveryCfg = state.config.delivery;
    let deliveryCharge = deliveryCfg.defaultCharge;

    if (state.selectedArea === PICKUP_AREA_VALUE) {
      deliveryCharge = 0;
    } else if (state.selectedArea) {
      const areaMatch = deliveryCfg.areaCharges.find((a) => a.area === state.selectedArea);
      if (areaMatch) deliveryCharge = areaMatch.charge;
    }

    const freeThreshold = deliveryCfg.freeDeliveryAbove;
    const qualifiesFreeDelivery = freeThreshold > 0 && subtotal >= freeThreshold && subtotal > 0;
    if (qualifiesFreeDelivery) {
      deliveryCharge = 0;
    }

    const grandTotal = subtotal > 0 ? subtotal + deliveryCharge : 0;
    const minOrderShortfall = Math.max(0, deliveryCfg.minimumOrder - subtotal);

    return {
      itemCount,
      subtotal,
      deliveryCharge,
      qualifiesFreeDelivery,
      grandTotal,
      minOrderShortfall
    };
  }

  // ── 9. SEO & HEADER HYDRATION ────────────────────────────────────────────

  function applySeoMetadata() {
    const seo = state.config.seo || {};
    if (seo.title) {
      document.title = seo.title;
      setMeta("meta[property='og:title']", seo.title);
      setMeta("meta[name='twitter:title']", seo.title);
    } else {
      document.title = state.config.shopName;
    }

    if (seo.description) {
      setMeta("meta[name='description']", seo.description);
      setMeta("meta[property='og:description']", seo.description);
      setMeta("meta[name='twitter:description']", seo.description);
    }

    const safeOg = sanitizeUrl(seo.ogImage || "", ["relative", "https:", "http:"]);
    if (safeOg) {
      setMeta("meta[property='og:image']", safeOg);
      setMeta("meta[name='twitter:image']", safeOg);
    }

    const safeFavicon = sanitizeUrl(seo.favicon || "", ["relative", "https:", "http:"]);
    const favLink = document.getElementById("meta-favicon");
    if (favLink && safeFavicon) favLink.setAttribute("href", safeFavicon);

    const canonicalEl = document.getElementById("meta-canonical");
    const safeCanonical = sanitizeUrl(seo.canonicalUrl || "", ["https:", "http:"]);
    if (canonicalEl) {
      if (safeCanonical) {
        canonicalEl.setAttribute("href", safeCanonical);
      } else {
        canonicalEl.removeAttribute("href");
      }
    }
  }

  function setMeta(selector, value) {
    const tag = document.querySelector(selector);
    if (tag) tag.setAttribute("content", value);
  }

  // ── 10. UI SECTION RENDERERS ─────────────────────────────────────────────

  function applySectionVisibility() {
    const sec = state.config.sections || {};
    toggleElement("announcement-bar", Boolean(sec.announcement && state.config.announcement.enabled));
    toggleElement("hero-section", sec.hero !== false);
    toggleElement("categories-wrapper", sec.categories !== false);
    toggleElement("menu-section", sec.products !== false);
    toggleElement("how-to-order-section", Boolean(sec.howToOrder && state.config.howToOrder.length > 0));
    toggleElement("testimonials-section", Boolean(sec.testimonials && state.config.testimonials.length > 0));
    toggleElement("faq-section", Boolean(sec.faq && state.config.faq.length > 0));
    toggleElement("delivery-section", sec.delivery !== false);
    toggleElement("footer-section", sec.footer !== false);
  }

  function toggleElement(id, visible) {
    const node = document.getElementById(id);
    if (node) node.hidden = !visible;
  }

  function renderStaticI18nLabels() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key) node.textContent = t(key);
    });

    const skipLink = document.getElementById("skip-link");
    if (skipLink) skipLink.textContent = t("skipToMenu");

    const searchInput = document.getElementById("product-search");
    if (searchInput) searchInput.placeholder = t("searchPlaceholder");

    const nameInput = document.getElementById("customer-name");
    if (nameInput) nameInput.placeholder = t("placeholderName");

    const addrInput = document.getElementById("customer-address");
    if (addrInput) addrInput.placeholder = t("placeholderAddress");

    const notesInput = document.getElementById("order-notes");
    if (notesInput) notesInput.placeholder = t("placeholderNotes");

    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === state.lang ? "true" : "false");
    });

    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.setAttribute("aria-label", state.theme === "dark" ? t("themeLight") : t("themeDark"));
    }

    const offlineText = document.getElementById("offline-banner-text");
    if (offlineText) offlineText.textContent = t("offlineBanner");

    const dismissBtn = document.getElementById("announcement-dismiss");
    if (dismissBtn) dismissBtn.setAttribute("aria-label", t("dismiss"));

    const clearBtn = document.getElementById("search-clear-btn");
    if (clearBtn) clearBtn.setAttribute("aria-label", t("clearSearch"));

    const closeCartBtn = document.getElementById("cart-close-btn");
    if (closeCartBtn) closeCartBtn.setAttribute("aria-label", t("close"));
  }

  function renderConfigNotices() {
    const banner = document.getElementById("config-error-banner");
    const titleEl = document.getElementById("config-error-title");
    const textEl = document.getElementById("config-error-text");

    if (!banner || !titleEl || !textEl) return;

    if (state.configErrors.length === 0) {
      banner.hidden = true;
      return;
    }

    titleEl.textContent = t("configErrorTitle") + ":";
    textEl.textContent = state.configErrors.includes("whatsapp_invalid")
      ? t("configErrorWhatsApp")
      : state.configErrors[0];
    banner.hidden = false;
  }

  function renderAnnouncement() {
    const bar = document.getElementById("announcement-bar");
    const textEl = document.getElementById("announcement-text");
    if (!bar || !textEl) return;

    const dismissed = SafeStorage.get(STORAGE_KEYS.ANNOUNCEMENT_DISMISSED) === "1";
    const text = localizedValue(state.config.announcement.text);

    if (!state.config.sections.announcement || !state.config.announcement.enabled || !text || dismissed) {
      bar.hidden = true;
      return;
    }

    textEl.textContent = text;
    bar.hidden = false;
  }

  function getTodayHoursText() {
    const hours = state.config.businessHours || {};
    const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    const todayKey = days[new Date().getDay()];
    return hours[todayKey] || "";
  }

  function renderHeaderAndHero() {
    const cfg = state.config;

    // Header single-line brand wordmark
    const brandEl = document.getElementById("header-brand");
    if (brandEl) brandEl.textContent = cfg.shopName;

    // Utility Bar: Location & Today's Hours
    const utilMeta = document.getElementById("utility-location-hours");
    if (utilMeta) {
      const parts = [];
      const areaText = localizedValue(cfg.area);
      if (areaText) parts.push(areaText);
      const todayHours = getTodayHoursText();
      if (todayHours) parts.push(t("openToday") + ": " + todayHours);
      utilMeta.textContent = parts.join(" · ");
    }

    // Hero Logo (supports image path OR emoji)
    const logoBox = document.getElementById("hero-logo");
    if (logoBox) {
      clearChildren(logoBox);
      const rawLogo = typeof cfg.logo === "string" ? cfg.logo.trim() : "";
      const isImagePath = /\.(svg|png|jpe?g|webp|gif)$/i.test(rawLogo) || /^https?:\/\//i.test(rawLogo);
      if (isImagePath) {
        const safeLogo = sanitizeUrl(rawLogo, ["relative", "https:", "http:"]);
        if (safeLogo) {
          const img = el("img", { src: safeLogo, alt: cfg.shopName + " logo", width: 64, height: 64 });
          img.addEventListener("error", () => {
            clearChildren(logoBox);
            logoBox.textContent = cfg.shopName.slice(0, 2).toUpperCase();
          });
          logoBox.appendChild(img);
        } else {
          logoBox.textContent = cfg.shopName.slice(0, 2).toUpperCase();
        }
      } else {
        logoBox.textContent = rawLogo || cfg.shopName.slice(0, 2).toUpperCase();
      }
    }

    const nameEl = document.getElementById("hero-shop-name");
    if (nameEl) nameEl.textContent = cfg.shopName;

    const areaEl = document.getElementById("hero-area");
    if (areaEl) areaEl.textContent = localizedValue(cfg.area);

    const taglineEl = document.getElementById("hero-tagline");
    if (taglineEl) taglineEl.textContent = localizedValue(cfg.tagline);

    // Shop Highlights rendered as quiet unboxed typographic metadata (no pill clutter)
    const badgesEl = document.getElementById("hero-badges");
    if (badgesEl) {
      const labels = (cfg.badges || []).map((b) => localizedValue(b)).filter(Boolean);
      badgesEl.textContent = labels.join("  ·  ");
      badgesEl.hidden = labels.length === 0;
    }

    // Contact Action Buttons (automatically hidden if unavailable or invalid)
    const waBtn = document.getElementById("hero-whatsapp-btn");
    const floatWa = document.getElementById("floating-whatsapp");
    if (cfg.normalizedWhatsApp) {
      const greeting = encodeURIComponent("Hi " + cfg.shopName + ", I would like to enquire about your menu.");
      const waHref = "https://wa.me/" + cfg.normalizedWhatsApp + "?text=" + greeting;
      if (waBtn) {
        waBtn.href = waHref;
        waBtn.hidden = false;
      }
      if (floatWa) {
        floatWa.href = waHref;
        floatWa.setAttribute("aria-label", t("floatingWhatsAppLabel", { shop: cfg.shopName }));
        floatWa.hidden = false;
      }
    } else {
      if (waBtn) waBtn.hidden = true;
      if (floatWa) floatWa.hidden = true;
    }

    const igBtn = document.getElementById("hero-instagram-btn");
    const safeIg = sanitizeUrl(cfg.instagramUrl, ["https:", "http:"]);
    if (igBtn) {
      igBtn.href = safeIg || "#";
      igBtn.hidden = !safeIg;
    }

    const mapsBtn = document.getElementById("hero-maps-btn");
    const safeMaps = sanitizeUrl(cfg.mapsUrl, ["https:", "http:"]);
    if (mapsBtn) {
      mapsBtn.href = safeMaps || "#";
      mapsBtn.hidden = !safeMaps;
    }

    const phoneBtn = document.getElementById("hero-phone-btn");
    const cleanPhone = typeof cfg.phone === "string" ? cfg.phone.replace(/[^0-9+]/g, "") : "";
    if (phoneBtn) {
      phoneBtn.href = cleanPhone.length >= 7 ? "tel:" + cleanPhone : "#";
      phoneBtn.hidden = cleanPhone.length < 7;
    }

    // Hero Showcase Image
    const heroMedia = document.getElementById("hero-media");
    const heroImg = document.getElementById("hero-image");
    const safeHeroImg = sanitizeUrl(cfg.heroImage || "", ["relative", "https:", "http:"]);
    if (heroMedia && heroImg) {
      if (safeHeroImg) {
        heroImg.src = safeHeroImg;
        heroImg.alt = cfg.shopName + " — " + localizedValue(cfg.tagline);
        heroMedia.hidden = false;
        heroImg.onerror = () => {
          heroMedia.hidden = true;
        };
      } else {
        heroMedia.hidden = true;
      }
    }
  }

  function renderCategoryTabs() {
    const container = document.getElementById("category-tabs");
    if (!container) return;
    clearChildren(container);

    const categories = ["ALL"];
    state.products.forEach((p) => {
      if (!categories.includes(p.category)) categories.push(p.category);
    });

    if (!categories.includes(state.activeCategory)) {
      state.activeCategory = "ALL";
    }

    categories.forEach((cat) => {
      const isSelected = state.activeCategory === cat;
      const btn = el("button", {
        type: "button",
        role: "tab",
        className: "category-tab",
        "aria-selected": isSelected ? "true" : "false",
        tabindex: isSelected ? "0" : "-1",
        dataset: { category: cat },
        text: cat === "ALL" ? t("allCategories") : cat
      });
      container.appendChild(btn);
    });
  }

  function getFilteredProducts() {
    const query = state.searchQuery.trim().toLowerCase();
    return state.products.filter((product) => {
      if (state.activeCategory !== "ALL" && product.category !== state.activeCategory) {
        return false;
      }
      if (!query) return true;

      const haystack = [
        product.name.en,
        product.name.ta,
        product.description.en,
        product.description.ta,
        product.category,
        product.tags.join(" ")
      ].join(" ").toLowerCase();

      return haystack.includes(query);
    });
  }

  function buildImageFallback(productName) {
    const iconSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    iconSvg.setAttribute("width", "34");
    iconSvg.setAttribute("height", "34");
    iconSvg.setAttribute("viewBox", "0 0 24 24");
    iconSvg.setAttribute("fill", "none");
    iconSvg.setAttribute("stroke", "currentColor");
    iconSvg.setAttribute("stroke-width", "1.6");
    iconSvg.setAttribute("aria-hidden", "true");

    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", "3");
    rect.setAttribute("y", "3");
    rect.setAttribute("width", "18");
    rect.setAttribute("height", "18");
    rect.setAttribute("rx", "3");
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", "8.5");
    circle.setAttribute("cy", "8.5");
    circle.setAttribute("r", "1.5");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M21 15l-5-5L5 21");

    iconSvg.appendChild(rect);
    iconSvg.appendChild(circle);
    iconSvg.appendChild(path);

    return el("div", { className: "product-card__fallback" }, [
      iconSvg,
      el("span", { className: "product-card__fallback-title", text: productName }),
      el("span", { className: "product-card__fallback-sub", text: t("imageUnavailable") })
    ]);
  }

  function renderProducts() {
    const grid = document.getElementById("product-grid");
    const emptyBox = document.getElementById("products-empty");
    const emptyTitle = document.getElementById("products-empty-title");
    const emptyHint = document.getElementById("products-empty-hint");
    const emptyClearBtn = document.getElementById("empty-clear-search-btn");
    const countEl = document.getElementById("results-count");

    if (!grid) return;
    clearChildren(grid);

    const filtered = getFilteredProducts();
    if (countEl) {
      countEl.textContent = t("showingResults", { count: filtered.length });
    }

    if (filtered.length === 0) {
      grid.hidden = true;
      if (emptyBox) {
        emptyBox.hidden = false;
        const isSearching = Boolean(state.searchQuery.trim() || state.activeCategory !== "ALL");
        emptyTitle.textContent = isSearching ? t("emptySearchTitle") : t("noProductsTitle");
        emptyHint.textContent = isSearching ? t("emptySearchHint") : t("noProductsHint");
        if (emptyClearBtn) emptyClearBtn.hidden = !isSearching;
      }
      return;
    }

    grid.hidden = false;
    if (emptyBox) emptyBox.hidden = true;

    const fragment = document.createDocumentFragment();

    filtered.forEach((product) => {
      if (!state.cardSelections[product.id]) {
        state.cardSelections[product.id] = {
          variantName: product.variants.length > 0 ? product.variants[0].name : "",
          qty: 1
        };
      }
      const sel = state.cardSelections[product.id];
      const activePrice = getUnitPrice(product, sel.variantName);
      const productName = localizedValue(product.name);
      const productDesc = localizedValue(product.description);

      // Media Frame with Lazy-Load Placeholder & Broken Image Fallback
      const mediaWrap = el("div", { className: "product-card__media" });
      if (product.image) {
        mediaWrap.classList.add("is-loading");
        const img = el("img", {
          className: "product-card__img",
          src: product.image,
          alt: productName,
          width: 800,
          height: 600,
          loading: "lazy",
          decoding: "async",
          referrerpolicy: "no-referrer"
        });
        img.addEventListener("load", () => {
          mediaWrap.classList.remove("is-loading");
        });
        img.addEventListener("error", () => {
          mediaWrap.classList.remove("is-loading");
          if (img.parentNode) img.parentNode.removeChild(img);
          mediaWrap.insertBefore(buildImageFallback(productName), mediaWrap.firstChild);
        });
        mediaWrap.appendChild(img);
      } else {
        mediaWrap.appendChild(buildImageFallback(productName));
      }

      if (!product.inStock) {
        mediaWrap.appendChild(
          el("div", { className: "product-card__soldout-scrim" }, [
            el("span", { className: "product-card__soldout-text", text: t("outOfStock") })
          ])
        );
      }

      // Clean Unboxed Metadata Line (Category · Tags · Customisable)
      const metaParts = [product.category];
      product.tags.slice(0, 2).forEach((tag) => metaParts.push(tag));
      if (product.customisable) metaParts.push(t("customisableLabel"));

      const metaLine = el("p", {
        className: "product-card__meta",
        text: metaParts.join(" · ")
      });

      const titleRow = el("div", { className: "product-card__head" }, [
        el("h3", { className: "product-card__title", text: productName }),
        el("span", {
          className: "product-card__price",
          dataset: { priceFor: product.id },
          text: formatMoney(activePrice)
        })
      ]);

      const descEl = productDesc
        ? el("p", { className: "product-card__desc", text: productDesc })
        : null;

      // Optional Variant Selector
      let variantGroup = null;
      if (product.variants.length > 0) {
        variantGroup = el("div", {
          className: "variant-group",
          role: "group",
          "aria-label": t("variantLabel") + " — " + productName
        });
        product.variants.forEach((v) => {
          variantGroup.appendChild(
            el("button", {
              type: "button",
              className: "variant-btn",
              "aria-pressed": sel.variantName === v.name ? "true" : "false",
              disabled: !product.inStock,
              dataset: { action: "select-variant", productId: product.id, variant: v.name },
              text: v.name
            })
          );
        });
      }

      // Quantity Stepper + Add to Bag Button
      const qtyControl = el("div", { className: "qty-control" }, [
        el("button", {
          type: "button",
          className: "qty-control__btn",
          "aria-label": t("decreaseQty"),
          disabled: !product.inStock,
          dataset: { action: "card-qty-dec", productId: product.id },
          text: "−"
        }),
        el("span", {
          className: "qty-control__val",
          dataset: { qtyFor: product.id },
          text: String(sel.qty)
        }),
        el("button", {
          type: "button",
          className: "qty-control__btn",
          "aria-label": t("increaseQty"),
          disabled: !product.inStock,
          dataset: { action: "card-qty-inc", productId: product.id },
          text: "+"
        })
      ]);

      const addBtn = el("button", {
        type: "button",
        className: "btn btn--primary product-card__add",
        disabled: !product.inStock,
        dataset: { action: "add-to-cart", productId: product.id },
        text: product.inStock ? t("addToCart") : t("unavailableBtn")
      });

      const footerRow = el("div", { className: "product-card__footer" }, [
        qtyControl,
        addBtn
      ]);

      const cardBody = el("div", { className: "product-card__body" }, [
        metaLine,
        titleRow,
        descEl,
        variantGroup,
        footerRow
      ]);

      const card = el("article", {
        className: "product-card" + (product.inStock ? "" : " product-card--out"),
        dataset: { productId: product.id }
      }, [mediaWrap, cardBody]);

      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
  }

  function renderHowToOrder() {
    const list = document.getElementById("how-to-order-list");
    if (!list) return;
    clearChildren(list);

    (state.config.howToOrder || []).forEach((item, index) => {
      const num = item.step || String(index + 1).padStart(2, "0");
      list.appendChild(
        el("li", { className: "step-card" }, [
          el("span", { className: "step-card__num", text: num }),
          el("h3", { className: "step-card__title", text: localizedValue(item.title) }),
          el("p", { className: "step-card__desc", text: localizedValue(item.description) })
        ])
      );
    });
  }

  function renderTestimonials() {
    const grid = document.getElementById("testimonials-grid");
    const noticeEl = document.getElementById("testimonials-sample-notice");
    if (!grid) return;
    clearChildren(grid);

    if (noticeEl) {
      const notice = state.config.testimonialsNotice;
      if (notice && notice.isSampleDemo) {
        noticeEl.textContent = localizedValue(notice.text);
        noticeEl.hidden = false;
      } else {
        noticeEl.hidden = true;
      }
    }

    (state.config.testimonials || []).forEach((item) => {
      grid.appendChild(
        el("blockquote", { className: "testimonial-card" }, [
          el("p", { className: "testimonial-card__quote", text: "“" + localizedValue(item.quote) + "”" }),
          el("footer", { className: "testimonial-card__footer" }, [
            el("p", { className: "testimonial-card__author", text: item.author || "" }),
            el("p", { className: "testimonial-card__item", text: localizedValue(item.item) })
          ])
        ])
      );
    });
  }

  function renderDeliveryAndPolicies() {
    const deliv = state.config.delivery;
    const notesEl = document.getElementById("delivery-notes");
    if (notesEl) notesEl.textContent = localizedValue(deliv.notes);

    // Summary Stats
    const statsEl = document.getElementById("delivery-summary-stats");
    if (statsEl) {
      clearChildren(statsEl);
      if (deliv.minimumOrder > 0) {
        statsEl.appendChild(
          el("div", {}, [
            el("span", { className: "delivery-stat__label", text: t("deliveryMinOrderLabel") }),
            el("span", { className: "delivery-stat__value", text: formatMoney(deliv.minimumOrder) })
          ])
        );
      }
      if (deliv.freeDeliveryAbove > 0) {
        statsEl.appendChild(
          el("div", {}, [
            el("span", { className: "delivery-stat__label", text: t("deliveryFreeLabel") }),
            el("span", { className: "delivery-stat__value", text: formatMoney(deliv.freeDeliveryAbove) })
          ])
        );
      }
      statsEl.hidden = statsEl.children.length === 0;
    }

    // Delivery Areas
    const areasList = document.getElementById("delivery-areas-list");
    if (areasList) {
      clearChildren(areasList);
      if (deliv.pickupAvailable) {
        areasList.appendChild(
          el("li", { className: "kv-list__row" }, [
            el("span", { text: localizedValue(deliv.pickupLabel) }),
            el("span", { className: "kv-list__val", text: t("freeDelivery") })
          ])
        );
      }
      deliv.areaCharges.forEach((entry) => {
        areasList.appendChild(
          el("li", { className: "kv-list__row" }, [
            el("span", { text: entry.area }),
            el("span", { className: "kv-list__val", text: entry.charge === 0 ? t("freeDelivery") : formatMoney(entry.charge) })
          ])
        );
      });
    }

    // Business Hours
    const hoursList = document.getElementById("business-hours-list");
    if (hoursList) {
      clearChildren(hoursList);
      const dayLabels = getStrings().dayLabels || {};
      const orderedDays = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
      orderedDays.forEach((dayKey) => {
        const val = state.config.businessHours && state.config.businessHours[dayKey];
        if (!val) return;
        hoursList.appendChild(
          el("li", { className: "kv-list__row" }, [
            el("span", { text: dayLabels[dayKey] || dayKey }),
            el("span", { className: "kv-list__val", text: val })
          ])
        );
      });
    }

    // Store Policies
    const policiesList = document.getElementById("policies-list");
    if (policiesList) {
      clearChildren(policiesList);
      const policies = state.config.policies || {};
      const entries = [
        { title: t("policyCustomTitle"), body: localizedValue(policies.customOrders) },
        { title: t("policyCancelTitle"), body: localizedValue(policies.cancellation) },
        { title: t("policyPaymentTitle"), body: localizedValue(policies.payment) }
      ].filter((p) => p.body);

      entries.forEach((item) => {
        policiesList.appendChild(
          el("div", { className: "policy-block" }, [
            el("h4", { className: "policy-block__title", text: item.title }),
            el("p", { className: "policy-block__text", text: item.body })
          ])
        );
      });
    }
  }

  function renderFaq() {
    const list = document.getElementById("faq-list");
    if (!list) return;
    clearChildren(list);

    (state.config.faq || []).forEach((item, index) => {
      const panelId = "faq-panel-" + index;
      const triggerId = "faq-trigger-" + index;

      const chevron = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      chevron.setAttribute("class", "faq-trigger__icon");
      chevron.setAttribute("width", "18");
      chevron.setAttribute("height", "18");
      chevron.setAttribute("viewBox", "0 0 24 24");
      chevron.setAttribute("fill", "none");
      chevron.setAttribute("stroke", "currentColor");
      chevron.setAttribute("stroke-width", "2.2");
      chevron.setAttribute("stroke-linecap", "round");
      chevron.setAttribute("stroke-linejoin", "round");
      chevron.setAttribute("aria-hidden", "true");
      const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
      poly.setAttribute("points", "6 9 12 15 18 9");
      chevron.appendChild(poly);

      const trigger = el("button", {
        type: "button",
        id: triggerId,
        className: "faq-trigger",
        "aria-expanded": "false",
        "aria-controls": panelId
      }, [
        el("span", { text: localizedValue(item.question) }),
        chevron
      ]);

      const panel = el("div", {
        id: panelId,
        className: "faq-panel",
        role: "region",
        "aria-labelledby": triggerId,
        hidden: true
      }, [
        el("p", { text: localizedValue(item.answer) })
      ]);

      list.appendChild(el("div", { className: "faq-item" }, [trigger, panel]));
    });
  }

  function renderFooter() {
    const cfg = state.config;
    const shopEl = document.getElementById("footer-shop-name");
    if (shopEl) shopEl.textContent = cfg.shopName;

    const areaEl = document.getElementById("footer-area");
    if (areaEl) areaEl.textContent = localizedValue(cfg.area);

    const demoNote = document.getElementById("footer-demo-notice");
    if (demoNote) {
      const isDemoNumber = cfg.normalizedWhatsApp === "919999999999";
      demoNote.textContent = t("demoBanner");
      demoNote.hidden = !isDemoNumber;
    }

    const linksWrap = document.getElementById("footer-contact-links");
    if (linksWrap) {
      clearChildren(linksWrap);

      if (cfg.normalizedWhatsApp) {
        linksWrap.appendChild(
          el("a", {
            className: "footer__link",
            href: "https://wa.me/" + cfg.normalizedWhatsApp,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "WhatsApp"
          })
        );
      }

      const safeIg = sanitizeUrl(cfg.instagramUrl, ["https:", "http:"]);
      if (safeIg) {
        linksWrap.appendChild(
          el("a", {
            className: "footer__link",
            href: safeIg,
            target: "_blank",
            rel: "noopener noreferrer",
            text: t("instagram")
          })
        );
      }

      const safeMaps = sanitizeUrl(cfg.mapsUrl, ["https:", "http:"]);
      if (safeMaps) {
        linksWrap.appendChild(
          el("a", {
            className: "footer__link",
            href: safeMaps,
            target: "_blank",
            rel: "noopener noreferrer",
            text: t("directions")
          })
        );
      }

      const cleanPhone = typeof cfg.phone === "string" ? cfg.phone.replace(/[^0-9+]/g, "") : "";
      if (cleanPhone.length >= 7) {
        linksWrap.appendChild(
          el("a", {
            className: "footer__link",
            href: "tel:" + cleanPhone,
            text: cfg.phone
          })
        );
      }

      if (typeof cfg.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.email.trim())) {
        linksWrap.appendChild(
          el("a", {
            className: "footer__link",
            href: "mailto:" + cfg.email.trim(),
            text: cfg.email.trim()
          })
        );
      }
    }

    const copyrightEl = document.getElementById("footer-copyright");
    if (copyrightEl) {
      copyrightEl.textContent = "© " + new Date().getFullYear() + " " + cfg.shopName + ". " + t("rightsReserved");
    }

    const devEl = document.getElementById("footer-developer");
    if (devEl) {
      clearChildren(devEl);
      const devName = cfg.developer && cfg.developer.name ? cfg.developer.name.trim() : "";
      const devWa = normalizeWhatsAppNumber(cfg.developer && cfg.developer.whatsappNumber);
      if (devName) {
        devEl.appendChild(document.createTextNode(t("madeBy") + " "));
        if (devWa) {
          const msg = encodeURIComponent("Hi " + devName + ", I saw the storefront you built for " + cfg.shopName + " and would like one for my business.");
          devEl.appendChild(
            el("a", {
              href: "https://wa.me/" + devWa + "?text=" + msg,
              target: "_blank",
              rel: "noopener noreferrer",
              text: devName
            })
          );
        } else {
          devEl.appendChild(document.createTextNode(devName));
        }
      }
    }
  }

  // ── 11. CART INDICATORS & DRAWER RENDERER ────────────────────────────────

  function renderCartIndicators() {
    const totals = calculateCartTotals();

    const headerCount = document.getElementById("header-cart-count");
    if (headerCount) {
      headerCount.textContent = String(totals.itemCount);
      headerCount.hidden = totals.itemCount === 0;
    }

    const mobileBar = document.getElementById("mobile-cart-bar");
    const mobileCount = document.getElementById("mobile-cart-count");
    const mobileSubtotal = document.getElementById("mobile-cart-subtotal");

    if (mobileBar && mobileCount && mobileSubtotal) {
      const hasItems = totals.itemCount > 0;
      mobileBar.hidden = !hasItems;
      document.body.classList.toggle("has-cart-bar", hasItems);
      mobileCount.textContent = totals.itemCount === 1
        ? t("itemsCountOne")
        : t("itemsCountMany", { count: totals.itemCount });
      mobileSubtotal.textContent = formatMoney(totals.subtotal);
    }
  }

  function populateDeliveryAreaSelect() {
    const select = document.getElementById("delivery-area");
    if (!select) return;

    const previous = state.selectedArea || select.value;
    clearChildren(select);

    select.appendChild(el("option", { value: "", text: t("selectAreaPlaceholder") }));

    const deliv = state.config.delivery;
    if (deliv.pickupAvailable) {
      select.appendChild(
        el("option", {
          value: PICKUP_AREA_VALUE,
          text: localizedValue(deliv.pickupLabel)
        })
      );
    }

    deliv.areaCharges.forEach((entry) => {
      const priceLabel = entry.charge === 0 ? t("freeDelivery") : formatMoney(entry.charge);
      select.appendChild(
        el("option", {
          value: entry.area,
          text: entry.area + " (" + priceLabel + ")"
        })
      );
    });

    if (previous && Array.from(select.options).some((opt) => opt.value === previous)) {
      select.value = previous;
      state.selectedArea = previous;
    } else {
      select.value = "";
      state.selectedArea = "";
    }

    updateAddressVisibility();
  }

  function updateAddressVisibility() {
    const group = document.getElementById("address-field-group");
    if (!group) return;
    group.hidden = state.selectedArea === PICKUP_AREA_VALUE;
  }

  function renderCartDrawer() {
    const emptyBox = document.getElementById("cart-empty");
    const contentBox = document.getElementById("cart-content");
    const listEl = document.getElementById("cart-items-list");
    const thresholdEl = document.getElementById("cart-threshold-msg");
    const subtotalEl = document.getElementById("cart-subtotal-val");
    const deliveryEl = document.getElementById("cart-delivery-val");
    const grandEl = document.getElementById("cart-grand-val");
    const placeBtn = document.getElementById("place-order-btn");

    if (!emptyBox || !contentBox || !listEl) return;

    if (state.cart.length === 0) {
      emptyBox.hidden = false;
      contentBox.hidden = true;
      return;
    }

    emptyBox.hidden = true;
    contentBox.hidden = false;
    clearChildren(listEl);

    state.cart.forEach((entry) => {
      const product = findProduct(entry.productId);
      if (!product) return;

      const unitPrice = getUnitPrice(product, entry.variantName);
      const lineTotal = unitPrice * entry.qty;
      const productName = localizedValue(product.name);

      let thumbNode = null;
      if (product.image) {
        thumbNode = el("img", {
          className: "cart-item__thumb",
          src: product.image,
          alt: productName,
          width: 60,
          height: 48,
          referrerpolicy: "no-referrer"
        });
        thumbNode.addEventListener("error", () => {
          thumbNode.hidden = true;
        });
      }

      const info = el("div", { className: "cart-item__info" }, [
        el("p", { className: "cart-item__name", text: productName }),
        el("p", {
          className: "cart-item__unit",
          text: (entry.variantName ? entry.variantName + " · " : "") + formatMoney(unitPrice)
        })
      ]);

      const removeBtn = el("button", {
        type: "button",
        className: "cart-item__remove",
        dataset: { action: "cart-remove", key: entry.key },
        text: t("removeItem")
      });

      const topRow = el("div", { className: "cart-item__top" }, [thumbNode, info, removeBtn]);

      // Optional in-cart variant dropdown
      let variantSelect = null;
      if (product.variants.length > 1) {
        variantSelect = el("select", {
          className: "cart-item__variant-select",
          "aria-label": t("changeVariant") + " — " + productName,
          dataset: { action: "cart-variant", key: entry.key }
        });
        product.variants.forEach((v) => {
          variantSelect.appendChild(
            el("option", {
              value: v.name,
              selected: v.name === entry.variantName,
              text: v.name + " (" + formatMoney(v.price) + ")"
            })
          );
        });
      }

      const qtyControl = el("div", { className: "qty-control" }, [
        el("button", {
          type: "button",
          className: "qty-control__btn",
          "aria-label": t("decreaseQty"),
          dataset: { action: "cart-dec", key: entry.key },
          text: "−"
        }),
        el("span", { className: "qty-control__val", text: String(entry.qty) }),
        el("button", {
          type: "button",
          className: "qty-control__btn",
          "aria-label": t("increaseQty"),
          dataset: { action: "cart-inc", key: entry.key },
          text: "+"
        })
      ]);

      const controlsRow = el("div", { className: "cart-item__controls" }, [
        variantSelect,
        qtyControl,
        el("span", { className: "cart-item__line-total", text: formatMoney(lineTotal) })
      ]);

      listEl.appendChild(el("li", { className: "cart-item" }, [topRow, controlsRow]));
    });

    const totals = calculateCartTotals();
    const deliv = state.config.delivery;

    if (subtotalEl) subtotalEl.textContent = formatMoney(totals.subtotal);
    if (deliveryEl) {
      deliveryEl.textContent = totals.deliveryCharge === 0
        ? t("freeDelivery")
        : formatMoney(totals.deliveryCharge);
    }
    if (grandEl) grandEl.textContent = formatMoney(totals.grandTotal);

    if (thresholdEl) {
      if (totals.minOrderShortfall > 0) {
        thresholdEl.className = "cart-notice cart-notice--warn";
        thresholdEl.textContent = t("minOrderWarning", {
          min: formatMoney(deliv.minimumOrder),
          remaining: formatMoney(totals.minOrderShortfall)
        });
        thresholdEl.hidden = false;
      } else if (deliv.freeDeliveryAbove > 0 && state.selectedArea !== PICKUP_AREA_VALUE) {
        if (totals.qualifiesFreeDelivery) {
          thresholdEl.className = "cart-notice cart-notice--success";
          thresholdEl.textContent = t("deliveryCharge") + ": " + t("freeDelivery");
          thresholdEl.hidden = false;
        } else {
          const left = deliv.freeDeliveryAbove - totals.subtotal;
          thresholdEl.className = "cart-notice cart-notice--success";
          thresholdEl.textContent = t("freeDeliveryProgress", { amount: formatMoney(left) });
          thresholdEl.hidden = false;
        }
      } else {
        thresholdEl.hidden = true;
      }
    }

    if (placeBtn) {
      placeBtn.disabled = !state.config.normalizedWhatsApp;
    }
  }

  function openCartDrawer() {
    const backdrop = document.getElementById("cart-backdrop");
    const drawer = document.getElementById("cart-drawer");
    if (!backdrop || !drawer) return;

    state.lastFocusedElement = document.activeElement;
    state.isCartOpen = true;
    renderCartDrawer();

    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";

    const closeBtn = document.getElementById("cart-close-btn");
    if (closeBtn) closeBtn.focus();

    if (state.cart.length > 0) {
      const totals = calculateCartTotals();
      Analytics.track("begin_checkout", {
        item_count: totals.itemCount,
        value: totals.subtotal
      });
    }
  }

  function closeCartDrawer() {
    const backdrop = document.getElementById("cart-backdrop");
    const drawer = document.getElementById("cart-drawer");
    if (!backdrop || !drawer) return;

    state.isCartOpen = false;
    backdrop.hidden = true;
    drawer.hidden = true;
    document.body.style.overflow = "";

    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  // ── 12. WHATSAPP CHECKOUT VALIDATION & MESSAGE BUILDER ───────────────────

  function clearFormFeedback() {
    ["err-name", "err-area", "err-address", "err-date"].forEach((id) => {
      const elNode = document.getElementById(id);
      if (elNode) {
        elNode.textContent = "";
        elNode.hidden = true;
      }
    });
    ["customer-name", "delivery-area", "customer-address", "delivery-date"].forEach((id) => {
      const input = document.getElementById(id);
      if (input) input.classList.remove("is-invalid");
    });

    const formErr = document.getElementById("checkout-form-error");
    const formInfo = document.getElementById("checkout-form-info");
    if (formErr) formErr.hidden = true;
    if (formInfo) formInfo.hidden = true;
  }

  function showFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errEl = document.getElementById(errorId);
    if (input) input.classList.add("is-invalid");
    if (errEl) {
      errEl.textContent = message;
      errEl.hidden = false;
    }
  }

  function buildOrderMessage(customer, totals, condensed) {
    const cfg = state.config;
    const isPickup = customer.area === PICKUP_AREA_VALUE;
    const areaDisplay = isPickup
      ? localizedValue(cfg.delivery.pickupLabel)
      : (customer.address ? customer.address + ", " + customer.area : customer.area);

    const customerLines = [
      "Customer Details:",
      "Name: " + customer.name,
      "Address / Area: " + areaDisplay,
      "Delivery Date: " + customer.date,
      "Notes: " + (customer.notes || "None")
    ].join("\n");

    const itemLines = state.cart.map((entry, idx) => {
      const product = findProduct(entry.productId);
      if (!product) return "";
      const unitPrice = getUnitPrice(product, entry.variantName);
      const lineTotal = unitPrice * entry.qty;
      const name = product.name.en;

      if (condensed) {
        return (
          (idx + 1) + ". " + name +
          (entry.variantName ? " (" + entry.variantName + ")" : "") +
          " x" + entry.qty + " = " + formatMoney(lineTotal)
        );
      }

      const lines = [(idx + 1) + ". " + name];
      if (entry.variantName) lines.push("   Variant: " + entry.variantName);
      lines.push("   Quantity: " + entry.qty);
      lines.push("   Price: " + formatMoney(unitPrice));
      lines.push("   Total: " + formatMoney(lineTotal));
      return lines.join("\n");
    }).filter(Boolean).join(condensed ? "\n" : "\n\n");

    const totalsLines = [
      "Subtotal: " + formatMoney(totals.subtotal),
      "Delivery: " + (totals.deliveryCharge === 0 ? "Free" : formatMoney(totals.deliveryCharge)),
      "Grand Total: " + formatMoney(totals.grandTotal)
    ].join("\n");

    if (typeof cfg.orderMessageTemplate === "string" && cfg.orderMessageTemplate.trim()) {
      return cfg.orderMessageTemplate
        .replace(/\{shopName\}/g, cfg.shopName)
        .replace(/\{customerDetails\}/g, customerLines)
        .replace(/\{items\}/g, itemLines)
        .replace(/\{totals\}/g, totalsLines);
    }

    return [
      "NEW ORDER - " + cfg.shopName,
      "",
      customerLines,
      "",
      "ORDER ITEMS:",
      "",
      itemLines,
      "",
      totalsLines,
      "",
      "Thank you!"
    ].join("\n");
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    clearFormFeedback();

    const formErr = document.getElementById("checkout-form-error");
    const formInfo = document.getElementById("checkout-form-info");

    if (state.cart.length === 0) {
      if (formErr) {
        formErr.textContent = t("errEmptyCart");
        formErr.hidden = false;
      }
      return;
    }

    if (!state.config.normalizedWhatsApp) {
      if (formErr) {
        formErr.textContent = t("errInvalidWhatsApp");
        formErr.hidden = false;
      }
      return;
    }

    const totals = calculateCartTotals();
    if (totals.minOrderShortfall > 0) {
      if (formErr) {
        formErr.textContent = t("errMinOrder", {
          min: formatMoney(state.config.delivery.minimumOrder),
          remaining: formatMoney(totals.minOrderShortfall)
        });
        formErr.hidden = false;
      }
      return;
    }

    const name = (document.getElementById("customer-name").value || "").trim();
    const area = (document.getElementById("delivery-area").value || "").trim();
    const address = (document.getElementById("customer-address").value || "").trim();
    const date = (document.getElementById("delivery-date").value || "").trim();
    const notes = (document.getElementById("order-notes").value || "").trim();

    let firstInvalidId = "";

    if (!name) {
      showFieldError("customer-name", "err-name", t("errNameRequired"));
      if (!firstInvalidId) firstInvalidId = "customer-name";
    }

    const validAreas = new Set(state.config.delivery.areaCharges.map((a) => a.area));
    if (state.config.delivery.pickupAvailable) validAreas.add(PICKUP_AREA_VALUE);

    if (!area || !validAreas.has(area)) {
      showFieldError("delivery-area", "err-area", t("errAreaRequired"));
      if (!firstInvalidId) firstInvalidId = "delivery-area";
    }

    if (area !== PICKUP_AREA_VALUE && !address) {
      showFieldError("customer-address", "err-address", t("errAddressRequired"));
      if (!firstInvalidId) firstInvalidId = "customer-address";
    }

    if (!date) {
      showFieldError("delivery-date", "err-date", t("errDateRequired"));
      if (!firstInvalidId) firstInvalidId = "delivery-date";
    } else if (date < getTodayIsoDate()) {
      showFieldError("delivery-date", "err-date", t("errDatePast"));
      if (!firstInvalidId) firstInvalidId = "delivery-date";
    }

    if (firstInvalidId) {
      const invalidEl = document.getElementById(firstInvalidId);
      if (invalidEl) invalidEl.focus();
      return;
    }

    const customer = { name, area, address, date, notes };
    let message = buildOrderMessage(customer, totals, false);
    let waUrl = "https://wa.me/" + state.config.normalizedWhatsApp + "?text=" + encodeURIComponent(message);
    let wasCondensed = false;

    if (waUrl.length > MAX_WA_URL_LENGTH) {
      message = buildOrderMessage(customer, totals, true);
      waUrl = "https://wa.me/" + state.config.normalizedWhatsApp + "?text=" + encodeURIComponent(message);
      wasCondensed = true;
    }

    if (waUrl.length > MAX_WA_URL_LENGTH) {
      const truncatedMessage = message.slice(0, 1400) + "\n...\nGrand Total: " + formatMoney(totals.grandTotal);
      waUrl = "https://wa.me/" + state.config.normalizedWhatsApp + "?text=" + encodeURIComponent(truncatedMessage);
      wasCondensed = true;
    }

    // Open WhatsApp via synthetic anchor click (safe inside mobile/Instagram webviews)
    const link = document.createElement("a");
    link.href = waUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    Analytics.track("order_sent", {
      item_count: totals.itemCount,
      value: totals.grandTotal
    });

    // Honest status message — NEVER claims order is confirmed before seller replies
    if (formInfo) {
      formInfo.textContent = wasCondensed
        ? t("orderSentNotice") + " " + t("longOrderNotice")
        : t("orderSentNotice");
      formInfo.hidden = false;
    }
  }

  // ── 13. PWA INSTALL PROMPT, OFFLINE STATUS & SERVICE WORKER ──────────────

  function initPWA() {
    const installBtn = document.getElementById("pwa-install-btn");
    const installLabel = document.getElementById("pwa-install-label");
    const iosModal = document.getElementById("ios-guide-modal");
    const iosClose = document.getElementById("ios-guide-close");

    const isStandalone =
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true;

    state.isInstalledPWA = isStandalone;

    const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent || "");

    if (!isStandalone && isIOS && installBtn && installLabel) {
      installLabel.textContent = t("installIOS");
      installBtn.hidden = false;
      installBtn.addEventListener("click", () => {
        if (iosModal) iosModal.hidden = false;
      });
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      if (!state.isInstalledPWA && installBtn && installLabel) {
        installLabel.textContent = t("installApp");
        installBtn.hidden = false;
      }
    });

    if (installBtn && !isIOS) {
      installBtn.addEventListener("click", async () => {
        if (!state.deferredInstallPrompt) return;
        try {
          await state.deferredInstallPrompt.prompt();
          const choice = await state.deferredInstallPrompt.userChoice;
          if (choice && choice.outcome === "accepted") {
            state.isInstalledPWA = true;
            installBtn.hidden = true;
          }
          state.deferredInstallPrompt = null;
        } catch (_err) {
          // Ignore prompt dismissal errors
        }
      });
    }

    window.addEventListener("appinstalled", () => {
      state.isInstalledPWA = true;
      if (installBtn) installBtn.hidden = true;
    });

    if (iosClose && iosModal) {
      iosClose.addEventListener("click", () => {
        iosModal.hidden = true;
      });
      iosModal.addEventListener("click", (e) => {
        if (e.target === iosModal) iosModal.hidden = true;
      });
    }

    // Online / Offline Connectivity Banner
    const offlineBanner = document.getElementById("offline-banner");
    function syncOnlineState() {
      if (!offlineBanner) return;
      offlineBanner.hidden = navigator.onLine !== false;
    }
    window.addEventListener("online", syncOnlineState);
    window.addEventListener("offline", syncOnlineState);
    syncOnlineState();

    // Service Worker Registration (HTTPS or localhost only — never on file://)
    const isSecureHost =
      window.location.protocol === "https:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";

    if ("serviceWorker" in navigator && isSecureHost) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js").catch((err) => {
          console.warn("[PWA] Service worker registration skipped:", err && err.message ? err.message : err);
        });
      });
    } else if (window.location.protocol === "file:") {
      console.info("[PWA] Running over file:// — offline service worker & installability activate automatically once deployed over HTTPS.");
    }
  }

  // ── 14. EVENT DELEGATION & INTERACTION BINDING ───────────────────────────

  function renderAll() {
    renderStaticI18nLabels();
    renderConfigNotices();
    applySectionVisibility();
    renderAnnouncement();
    renderHeaderAndHero();
    renderCategoryTabs();
    renderProducts();
    renderHowToOrder();
    renderTestimonials();
    renderDeliveryAndPolicies();
    renderFaq();
    renderFooter();
    populateDeliveryAreaSelect();
    renderCartIndicators();
    if (state.isCartOpen) renderCartDrawer();
  }

  function bindEvents() {
    // Announcement dismiss
    const dismissBtn = document.getElementById("announcement-dismiss");
    if (dismissBtn) {
      dismissBtn.addEventListener("click", () => {
        SafeStorage.set(STORAGE_KEYS.ANNOUNCEMENT_DISMISSED, "1");
        const bar = document.getElementById("announcement-bar");
        if (bar) bar.hidden = true;
      });
    }

    // Language toggle (no reload, preserves cart & form values)
    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang === "ta" ? "ta" : "en";
        if (nextLang === state.lang) return;
        state.lang = nextLang;
        SafeStorage.set(STORAGE_KEYS.LANG, state.lang);
        renderAll();
      });
    });

    // Theme toggle
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        setTheme(state.theme === "dark" ? "light" : "dark", true);
      });
    }

    // Category tabs (click + keyboard ArrowLeft / ArrowRight / Home / End)
    const categoryTabs = document.getElementById("category-tabs");
    if (categoryTabs) {
      categoryTabs.addEventListener("click", (e) => {
        const btn = e.target.closest(".category-tab");
        if (!btn) return;
        state.activeCategory = btn.dataset.category || "ALL";
        renderCategoryTabs();
        renderProducts();
      });

      categoryTabs.addEventListener("keydown", (e) => {
        const tabs = Array.from(categoryTabs.querySelectorAll(".category-tab"));
        const currentIndex = tabs.indexOf(document.activeElement);
        if (currentIndex === -1) return;

        let nextIndex = -1;
        if (e.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
        else if (e.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") nextIndex = 0;
        else if (e.key === "End") nextIndex = tabs.length - 1;

        if (nextIndex !== -1) {
          e.preventDefault();
          const nextTab = tabs[nextIndex];
          state.activeCategory = nextTab.dataset.category || "ALL";
          renderCategoryTabs();
          renderProducts();
          const updatedTabs = categoryTabs.querySelectorAll(".category-tab");
          if (updatedTabs[nextIndex]) updatedTabs[nextIndex].focus();
        }
      });
    }

    // Search input & Clear buttons
    const searchInput = document.getElementById("product-search");
    const searchClear = document.getElementById("search-clear-btn");
    const emptyClear = document.getElementById("empty-clear-search-btn");

    function updateSearch(val) {
      state.searchQuery = val;
      if (searchInput && searchInput.value !== val) searchInput.value = val;
      if (searchClear) searchClear.hidden = !val.trim();
      renderProducts();
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => updateSearch(e.target.value));
    }
    if (searchClear) {
      searchClear.addEventListener("click", () => {
        updateSearch("");
        if (searchInput) searchInput.focus();
      });
    }
    if (emptyClear) {
      emptyClear.addEventListener("click", () => {
        state.activeCategory = "ALL";
        renderCategoryTabs();
        updateSearch("");
      });
    }

    // Product Grid Event Delegation (variants, card qty, add to cart)
    const productGrid = document.getElementById("product-grid");
    if (productGrid) {
      productGrid.addEventListener("click", (e) => {
        const target = e.target.closest("[data-action]");
        if (!target) return;

        const action = target.dataset.action;
        const productId = target.dataset.productId;
        const product = findProduct(productId);
        if (!product || !product.inStock) return;

        if (!state.cardSelections[productId]) {
          state.cardSelections[productId] = {
            variantName: product.variants.length > 0 ? product.variants[0].name : "",
            qty: 1
          };
        }
        const sel = state.cardSelections[productId];

        if (action === "select-variant") {
          sel.variantName = target.dataset.variant || "";
          const card = target.closest(".product-card");
          if (card) {
            card.querySelectorAll(".variant-btn").forEach((b) => {
              b.setAttribute("aria-pressed", b.dataset.variant === sel.variantName ? "true" : "false");
            });
            const priceEl = card.querySelector("[data-price-for]");
            if (priceEl) priceEl.textContent = formatMoney(getUnitPrice(product, sel.variantName));
          }
        } else if (action === "card-qty-inc") {
          sel.qty = Math.min(20, sel.qty + 1);
          const qtyEl = productGrid.querySelector('[data-qty-for="' + productId + '"]');
          if (qtyEl) qtyEl.textContent = String(sel.qty);
        } else if (action === "card-qty-dec") {
          sel.qty = Math.max(1, sel.qty - 1);
          const qtyEl = productGrid.querySelector('[data-qty-for="' + productId + '"]');
          if (qtyEl) qtyEl.textContent = String(sel.qty);
        } else if (action === "add-to-cart") {
          const added = addToCart(productId, sel.variantName, sel.qty);
          if (added) {
            sel.qty = 1;
            const qtyEl = productGrid.querySelector('[data-qty-for="' + productId + '"]');
            if (qtyEl) qtyEl.textContent = "1";
            target.textContent = t("addedToCart") + " ✓";
            window.setTimeout(() => {
              if (target && product.inStock) target.textContent = t("addToCart");
            }, 900);
          }
        }
      });
    }

    // Cart Drawer Open / Close Triggers
    const headerCartBtn = document.getElementById("header-cart-btn");
    const mobileCartBtn = document.getElementById("mobile-cart-open-btn");
    const cartCloseBtn = document.getElementById("cart-close-btn");
    const cartBackdrop = document.getElementById("cart-backdrop");
    const cartContinueBtn = document.getElementById("cart-continue-btn");

    if (headerCartBtn) headerCartBtn.addEventListener("click", openCartDrawer);
    if (mobileCartBtn) mobileCartBtn.addEventListener("click", openCartDrawer);
    if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCartDrawer);
    if (cartBackdrop) cartBackdrop.addEventListener("click", closeCartDrawer);
    if (cartContinueBtn) {
      cartContinueBtn.addEventListener("click", () => {
        closeCartDrawer();
        const menu = document.getElementById("menu-section");
        if (menu) menu.scrollIntoView({ behavior: "smooth" });
      });
    }

    // Cart Items Event Delegation (inc / dec / remove / variant change)
    const cartList = document.getElementById("cart-items-list");
    if (cartList) {
      cartList.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-action]");
        if (!btn) return;
        const action = btn.dataset.action;
        const key = btn.dataset.key;
        if (action === "cart-inc") updateCartItemQty(key, 1);
        else if (action === "cart-dec") updateCartItemQty(key, -1);
        else if (action === "cart-remove") removeCartItem(key);
      });

      cartList.addEventListener("change", (e) => {
        const select = e.target.closest("[data-action='cart-variant']");
        if (!select) return;
        changeCartItemVariant(select.dataset.key, select.value);
      });
    }

    // Delivery Area Selection inside Checkout
    const areaSelect = document.getElementById("delivery-area");
    if (areaSelect) {
      areaSelect.addEventListener("change", (e) => {
        state.selectedArea = e.target.value;
        updateAddressVisibility();
        renderCartDrawer();
      });
    }

    // Checkout Form Submit
    const checkoutForm = document.getElementById("checkout-form");
    if (checkoutForm) {
      checkoutForm.addEventListener("submit", handleCheckoutSubmit);
    }

    // FAQ Accordion Delegation
    const faqList = document.getElementById("faq-list");
    if (faqList) {
      faqList.addEventListener("click", (e) => {
        const trigger = e.target.closest(".faq-trigger");
        if (!trigger) return;
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        const panelId = trigger.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
        if (panel) panel.hidden = expanded;
      });
    }

    // Escape key closes open drawer or iOS guide modal
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      const iosModal = document.getElementById("ios-guide-modal");
      if (iosModal && !iosModal.hidden) {
        iosModal.hidden = true;
        return;
      }
      if (state.isCartOpen) {
        closeCartDrawer();
      }
    });
  }

  // ── 15. BOOTSTRAP ────────────────────────────────────────────────────────

  async function init() {
    const rawConfig = typeof CONFIG !== "undefined" ? CONFIG : null;
    const { config, errors } = validateConfig(rawConfig);
    state.config = config;
    state.configErrors = errors;

    // Resolve initial language (saved preference -> config.language -> "en")
    const savedLang = SafeStorage.get(STORAGE_KEYS.LANG);
    if (savedLang === "en" || savedLang === "ta") {
      state.lang = savedLang;
    } else if (config.language === "ta") {
      state.lang = "ta";
    } else {
      state.lang = "en";
    }

    // Apply SEO & Theme immediately
    applySeoMetadata();
    setTheme(resolveInitialTheme(), false);

    // Load local PRODUCTS first (works synchronously on file://)
    const localProducts = typeof PRODUCTS !== "undefined" ? PRODUCTS : [];
    state.products = validateProducts(localProducts);

    // Set default minimum delivery date to today
    const dateInput = document.getElementById("delivery-date");
    if (dateInput) {
      const today = getTodayIsoDate();
      dateInput.min = today;
      dateInput.value = today;
    }

    restoreCart();
    bindEvents();
    renderAll();
    Analytics.init();
    initPWA();

    // Optional Google Sheets CSV upgrade (runs asynchronously without blocking initial render)
    if (
      state.config.googleSheets &&
      state.config.googleSheets.enabled &&
      typeof window.loadGoogleSheetsProducts === "function"
    ) {
      const imported = await window.loadGoogleSheetsProducts(state.config.googleSheets, localProducts);
      const validated = validateProducts(imported);
      if (validated.length > 0) {
        state.products = validated;
        restoreCart();
        renderCategoryTabs();
        renderProducts();
        renderCartIndicators();
        if (state.isCartOpen) renderCartDrawer();
      }
    }
  }

  // Expose minimal read-only namespace for developer inspection
  window.StorefrontApp = {
    getState: () => ({
      lang: state.lang,
      theme: state.theme,
      productCount: state.products.length,
      cart: state.cart.slice()
    })
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
