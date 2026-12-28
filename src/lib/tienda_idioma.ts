import type { IdiomaSitio } from "@/lib/preferencias";
import { CATALOG_FILTERS, STORE_KITS, STORE_PRODUCTS, type CatalogFilter, type KitOffer, type StoreItem } from "@/lib/store";

const KIT_EN: Record<string, Partial<KitOffer> & { items?: string[]; photoAlt?: string }> = {
  kit_nivel_1: {
    level: "Level 1",
    name: "Level 1 Kit · Kitchen / Window",
    space: "Kitchen / Window",
    ideal: "A good start indoors or on a shelf with light.",
    blurb: "Pots, substrate, herb and sprout seeds, and a quick guide for your first corner with light.",
    items: [
      "Self-watering biodegradable pots",
      "Prepared organic substrate",
      "Herb and quick-sprout seeds",
      "Wooden labels",
      "Precision watering can",
      "Quick guide",
    ],
    photoAlt: "Detail of a wooden growing box with basil, lettuce, and jars",
  },
  kit_nivel_2: {
    level: "Level 2",
    name: "Level 2 Kit · Balcony / Terrace",
    space: "Balcony / Terrace",
    ideal: "A good fit for fruit and leaf crops in medium spaces.",
    blurb: "Wooden planter, substrate with worm castings, seasonal seeds, and hand tools.",
    items: [
      "Treated wooden crate or planter",
      "Organic substrate and worm castings",
      "Cherry tomato, chili, lettuce, and cilantro seeds",
      "Hand trowel",
      "Spray bottle",
      "Quick guide",
    ],
    photoAlt: "Three wooden growing boxes with a built-in shelf on a patio",
  },
  kit_nivel_3: {
    level: "Level 3",
    name: "Level 3 Kit · Patio / Rooftop",
    space: "Patio / Rooftop",
    ideal: "A full garden to share with family.",
    blurb: "Growing beds, substrate with compost, seasonal seeds, steel tools, and drip irrigation.",
    items: [
      "Growing bed or 2 wide planters",
      "Bag of organic substrate, compost, and perlite",
      "Full collection of seasonal seeds",
      "Steel tool set",
      "Basic drip irrigation system",
      "Planting calendar guide",
    ],
    photoAlt: "Productive patio garden with wooden beds and clay pots",
  },
};

const PRODUCT_EN: Record<string, Pick<StoreItem, "name" | "blurb">> = {
  sustrato_organico: { name: "DPaP Organic Substrate", blurb: "A ready mix for pots, planters, or growing beds." },
  humus_lombriz: { name: "Worm Castings", blurb: "Living compost to nourish the substrate and support growth." },
  pack_semillas_aromaticas: { name: "Herb Seed Pack", blurb: "A selection of herbs for the kitchen, window, or balcony." },
  jardinera_madera: { name: "Wooden Planter", blurb: "A treated container for leaf and fruit crops." },
  regadera_precision: { name: "Precision Watering Can", blurb: "Gentle watering for seedlings, sprouts, and small pots." },
  set_herramientas: { name: "Tool Set", blurb: "Hand tools to sow, aerate, and care for the substrate." },
};

const FILTER_EN: Record<CatalogFilter, string> = {
  todos: "All",
  sustratos: "Substrates",
  semillas: "Seeds",
  contenedores: "Containers",
  herramientas: "Tools",
};

export function kitsPorIdioma(idioma: IdiomaSitio): KitOffer[] {
  if (idioma !== "en") return STORE_KITS;
  return STORE_KITS.map((kit) => {
    const en = KIT_EN[kit.id];
    if (!en) return kit;
    return {
      ...kit,
      ...en,
      items: en.items ?? kit.items,
      photo: kit.photo ? { ...kit.photo, alt: en.photoAlt ?? kit.photo.alt } : kit.photo,
    };
  });
}

export function productosPorIdioma(idioma: IdiomaSitio): StoreItem[] {
  if (idioma !== "en") return STORE_PRODUCTS;
  return STORE_PRODUCTS.map((product) => ({ ...product, ...(PRODUCT_EN[product.id] ?? {}) }));
}

export function filtrosPorIdioma(idioma: IdiomaSitio) {
  if (idioma !== "en") return CATALOG_FILTERS;
  return CATALOG_FILTERS.map((filter) => ({ ...filter, label: FILTER_EN[filter.id] }));
}

export function nombreArticulo(item: StoreItem, idioma: IdiomaSitio) {
  if (idioma !== "en") return item.name;
  return KIT_EN[item.id]?.name ?? PRODUCT_EN[item.id]?.name ?? item.name;
}
