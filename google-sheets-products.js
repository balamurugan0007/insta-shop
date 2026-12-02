/**
 * ============================================================================
 * OPTIONAL UPGRADE: GOOGLE SHEETS CSV PRODUCT LOADER
 * ============================================================================
 * This file is completely optional. The core storefront works out of the box
 * using local products.js (even on file://).
 *
 * HOW TO ENABLE:
 * 1. Prepare a Google Sheet with these exact column headers in Row 1:
 *    id, name_en, name_ta, description_en, description_ta, price, category,
 *    image, tags, inStock, customisable, variants
 *
 *    Format tips:
 *    - tags:     Pipe-separated, e.g.  Bestseller|Eggless
 *    - inStock:  true / false (or yes / no)
 *    - variants: Pipe-separated name:price pairs, e.g.  500g:650|1kg:1200
 *                (Leave blank for single-price products)
 *
 * 2. In Google Sheets: File -> Share -> Publish to web -> Select your sheet ->
 *    Choose "Comma-separated values (.csv)" -> Publish -> Copy the URL.
 *
 * 3. In config.js, set:
 *    googleSheets: { enabled: true, csvUrl: "YOUR_PUBLISHED_CSV_URL", cacheMinutes: 15 }
 *
 * 4. In index.html, uncomment or add this tag right BEFORE app.js:
 *    <script src="google-sheets-products.js" defer></script>
 *
 * SAFETY:
 * - Validates every imported row against the standard PRODUCTS schema.
 * - Caches valid results in localStorage inside try/catch.
 * - Falls back automatically to local PRODUCTS if offline, on file://,
 *   or if the spreadsheet is misconfigured.
 * ============================================================================
 */

(function () {
  "use strict";

  const CACHE_KEY = "iss_gsheets_products_v1";

  /**
   * RFC-4180 compliant CSV parser (handles quoted commas, escaped quotes, CRLF).
   */
  function parseCSV(text) {
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const next = text[i + 1];

      if (inQuotes) {
        if (ch === '"' && next === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === ",") {
          row.push(field.trim());
          field = "";
        } else if (ch === "\r" && next === "\n") {
          row.push(field.trim());
          rows.push(row);
          row = [];
          field = "";
          i++;
        } else if (ch === "\n" || ch === "\r") {
          row.push(field.trim());
          rows.push(row);
          row = [];
          field = "";
        } else {
          field += ch;
        }
      }
    }

    if (field.length > 0 || row.length > 0) {
      row.push(field.trim());
      rows.push(row);
    }

    return rows.filter((r) => r.some((cell) => cell !== ""));
  }

  function parseBoolean(value, fallback) {
    if (typeof value !== "string" || value.trim() === "") return fallback;
    const v = value.trim().toLowerCase();
    if (["true", "yes", "1", "y", "available"].includes(v)) return true;
    if (["false", "no", "0", "n", "soldout", "sold out"].includes(v)) return false;
    return fallback;
  }

  function parseVariants(raw) {
    if (!raw || typeof raw !== "string") return [];
    return raw
      .split("|")
      .map((entry) => entry.trim())
      .filter(Boolean)
      .map((entry) => {
        const parts = entry.split(":");
        if (parts.length < 2) return null;
        const name = parts[0].trim();
        const price = Number(parts.slice(1).join(":").trim());
        if (!name || !Number.isFinite(price) || price < 0) return null;
        return { name, price };
      })
      .filter(Boolean);
  }

  function csvToProducts(csvText) {
    const rows = parseCSV(csvText);
    if (rows.length < 2) return [];

    const headers = rows[0].map((h) => h.toLowerCase().trim());
    const idx = (key) => headers.indexOf(key);

    const idCol = idx("id");
    const nameEnCol = idx("name_en") !== -1 ? idx("name_en") : idx("name");
    const nameTaCol = idx("name_ta");
    const descEnCol = idx("description_en") !== -1 ? idx("description_en") : idx("description");
    const descTaCol = idx("description_ta");
    const priceCol = idx("price");
    const catCol = idx("category");
    const imgCol = idx("image");
    const tagsCol = idx("tags");
    const stockCol = idx("instock") !== -1 ? idx("instock") : idx("in_stock");
    const customCol = idx("customisable") !== -1 ? idx("customisable") : idx("customizable");
    const variantsCol = idx("variants");

    if (nameEnCol === -1 || priceCol === -1) {
      throw new Error("Google Sheet CSV must include at least 'name_en' (or 'name') and 'price' columns.");
    }

    const mapped = [];
    for (let r = 1; r < rows.length; r++) {
      const cells = rows[r];
      const nameEn = (cells[nameEnCol] || "").trim();
      if (!nameEn) continue;

      const rawPrice = Number(String(cells[priceCol] || "").replace(/[^0-9.]/g, ""));
      const variants = variantsCol !== -1 ? parseVariants(cells[variantsCol]) : [];
      const price = Number.isFinite(rawPrice) && rawPrice > 0
        ? rawPrice
        : (variants.length > 0 ? variants[0].price : NaN);

      if (!Number.isFinite(price) || price < 0) continue;

      const id = (idCol !== -1 && cells[idCol])
        ? cells[idCol].trim()
        : "sheet-item-" + r;

      const nameTa = (nameTaCol !== -1 && cells[nameTaCol]) ? cells[nameTaCol].trim() : nameEn;
      const descEn = (descEnCol !== -1 && cells[descEnCol]) ? cells[descEnCol].trim() : "";
      const descTa = (descTaCol !== -1 && cells[descTaCol]) ? cells[descTaCol].trim() : descEn;
      const category = (catCol !== -1 && cells[catCol]) ? cells[catCol].trim() : "General";
      const image = (imgCol !== -1 && cells[imgCol]) ? cells[imgCol].trim() : "";
      const tags = (tagsCol !== -1 && cells[tagsCol])
        ? cells[tagsCol].split("|").map((t) => t.trim()).filter(Boolean)
        : [];
      const inStock = stockCol !== -1 ? parseBoolean(cells[stockCol], true) : true;
      const customisable = customCol !== -1 ? parseBoolean(cells[customCol], false) : false;

      const product = {
        id,
        name: { en: nameEn, ta: nameTa },
        description: { en: descEn, ta: descTa },
        price,
        category,
        image,
        tags,
        inStock,
        customisable
      };
      if (variants.length > 0) {
        product.variants = variants;
      }
      mapped.push(product);
    }

    return mapped;
  }

  function readCache(cacheMinutes) {
    try {
      const raw = window.localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.products) || !parsed.timestamp) return null;
      const ageMs = Date.now() - parsed.timestamp;
      if (ageMs > cacheMinutes * 60 * 1000) return null;
      return parsed.products;
    } catch (_err) {
      return null;
    }
  }

  function writeCache(products) {
    try {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify({
        timestamp: Date.now(),
        products
      }));
    } catch (_err) {
      // Ignore storage quota or private-mode errors safely
    }
  }

  /**
   * Public loader invoked automatically by app.js when CONFIG.googleSheets.enabled is true.
   * Always resolves to a valid array (falls back cleanly to localProducts on any failure).
   */
  window.loadGoogleSheetsProducts = async function loadGoogleSheetsProducts(sheetConfig, localProducts) {
    const fallback = Array.isArray(localProducts) ? localProducts : [];
    if (!sheetConfig || !sheetConfig.enabled || !sheetConfig.csvUrl) {
      return fallback;
    }

    // Validate CSV URL strictly (https only)
    let parsedUrl;
    try {
      parsedUrl = new URL(sheetConfig.csvUrl);
      if (parsedUrl.protocol !== "https:") {
        console.warn("[GoogleSheets] Only HTTPS published CSV URLs are allowed. Using local products.js.");
        return fallback;
      }
    } catch (_err) {
      console.warn("[GoogleSheets] Invalid CSV URL in config.js. Using local products.js.");
      return fallback;
    }

    const cacheMinutes = Number.isFinite(sheetConfig.cacheMinutes) ? sheetConfig.cacheMinutes : 15;
    const cached = readCache(cacheMinutes);

    // If offline, return cached sheet data if available, otherwise local fallback
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return cached && cached.length > 0 ? cached : fallback;
    }

    try {
      const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), 8000) : null;

      const response = await fetch(parsedUrl.toString(), {
        method: "GET",
        mode: "cors",
        signal: controller ? controller.signal : undefined
      });

      if (timeoutId) clearTimeout(timeoutId);
      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }

      const csvText = await response.text();
      const imported = csvToProducts(csvText);

      if (imported.length === 0) {
        console.warn("[GoogleSheets] No valid products parsed from CSV. Falling back to local products.js.");
        return cached && cached.length > 0 ? cached : fallback;
      }

      writeCache(imported);
      return imported;
    } catch (err) {
      console.warn("[GoogleSheets] Could not fetch CSV (" + (err && err.message ? err.message : "network error") + "). Falling back to cached/local products.");
      return cached && cached.length > 0 ? cached : fallback;
    }
  };
})();
