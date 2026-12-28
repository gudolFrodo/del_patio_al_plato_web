export const STORE_PATH = "/soluciones_dpap";

export type CatalogFilter = "todos" | "sustratos" | "semillas" | "contenedores" | "herramientas";

export type StoreItem = {
  id: string;
  name: string;
  priceMxn: number;
  kind: "kit" | "product";
  category: Exclude<CatalogFilter, "todos"> | "kits";
  blurb: string;
};

export type KitOffer = StoreItem & {
  kind: "kit";
  anchor: "kit_nivel_1" | "kit_nivel_2" | "kit_nivel_3";
  level: string;
  space: string;
  ideal: string;
  items: string[];
  photo?: { name: string; alt: string; width: number; height: number; objectPosition?: string };
};

export const STORE_KITS: KitOffer[] = [
  {
    id: "kit_nivel_1",
    kind: "kit",
    category: "kits",
    anchor: "kit_nivel_1",
    level: "Nivel 1",
    name: "Kit Nivel 1 · Cocina / Ventana",
    space: "Cocina / Ventana",
    ideal: "Ideal para empezar en interiores o en una repisa con luz.",
    blurb: "Macetas, sustrato, semillas de aromáticas y brotes, y una guía rápida para tu primer rincón con luz.",
    priceMxn: 590,
    items: [
      "Macetas biodegradables de autorriego",
      "Sustrato orgánico preparado",
      "Semillas de aromáticas y brotes rápidos",
      "Etiquetas de madera",
      "Regadera de precisión",
      "Guía rápida",
    ],
    photo: {
      name: "foto_real_cajon_madera_detalle",
      alt: "Detalle de cajón de cultivo de madera con albahaca, lechuga y frascos",
      width: 541,
      height: 531,
      objectPosition: "50% 42%",
    },
  },
  {
    id: "kit_nivel_2",
    kind: "kit",
    category: "kits",
    anchor: "kit_nivel_2",
    level: "Nivel 2",
    name: "Kit Nivel 2 · Balcón / Terraza",
    space: "Balcón / Terraza",
    ideal: "Ideal para hortalizas de fruto y de hoja en espacios medianos.",
    blurb: "Jardinera de madera, sustrato con humus, semillas de temporada y herramientas de mano.",
    priceMxn: 1190,
    items: [
      "Huacal o jardinera de madera tratada",
      "Sustrato orgánico y humus de lombriz",
      "Semillas de jitomate cherry, chile, lechuga y cilantro",
      "Pala de mano",
      "Pulverizador",
      "Guía rápida",
    ],
    photo: {
      name: "foto_real_cajones_madera",
      alt: "Tres cajones de cultivo de madera con repisa integrada en un patio",
      width: 566,
      height: 507,
      objectPosition: "50% 48%",
    },
  },
  {
    id: "kit_nivel_3",
    kind: "kit",
    category: "kits",
    anchor: "kit_nivel_3",
    level: "Nivel 3",
    name: "Kit Nivel 3 · Patio / Azotea",
    space: "Patio / Azotea",
    ideal: "Huerto completo para compartir en familia.",
    blurb: "Camas de cultivo, sustrato con composta, semillas de temporada, herramientas de acero y riego por goteo.",
    priceMxn: 2190,
    items: [
      "Cama de cultivo o 2 jardineras amplias",
      "Costal de sustrato orgánico, composta y perlita",
      "Colección completa de semillas de temporada",
      "Set de herramientas de acero",
      "Sistema básico de riego por goteo",
      "Guía de calendario de siembra",
    ],
    photo: {
      name: "kit_3_huerto_patio_dpap",
      alt: "Huerto productivo en patio soleado con camas de madera y macetas de barro",
      width: 864,
      height: 648,
      objectPosition: "46% 62%",
    },
  },
];

export const STORE_PRODUCTS: StoreItem[] = [
  {
    id: "sustrato_organico",
    kind: "product",
    category: "sustratos",
    name: "Sustrato Orgánico DPaP",
    blurb: "Mezcla lista para maceta, jardinera o cama de cultivo.",
    priceMxn: 180,
  },
  {
    id: "humus_lombriz",
    kind: "product",
    category: "sustratos",
    name: "Humus de Lombriz",
    blurb: "Abono vivo para nutrir el sustrato y acompañar el crecimiento.",
    priceMxn: 160,
  },
  {
    id: "pack_semillas_aromaticas",
    kind: "product",
    category: "semillas",
    name: "Pack de Semillas Aromáticas",
    blurb: "Selección de hierbas para cocina, ventana o balcón.",
    priceMxn: 95,
  },
  {
    id: "jardinera_madera",
    kind: "product",
    category: "contenedores",
    name: "Jardinera de Madera",
    blurb: "Contenedor tratado para hortalizas de hoja y de fruto.",
    priceMxn: 420,
  },
  {
    id: "regadera_precision",
    kind: "product",
    category: "herramientas",
    name: "Regadera de Precisión",
    blurb: "Riego suave para plántulas, brotes y macetas pequeñas.",
    priceMxn: 145,
  },
  {
    id: "set_herramientas",
    kind: "product",
    category: "herramientas",
    name: "Set de Herramientas",
    blurb: "Herramientas de mano para sembrar, airear y cuidar el sustrato.",
    priceMxn: 280,
  },
];

export const CATALOG_FILTERS: { id: CatalogFilter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "sustratos", label: "Sustratos" },
  { id: "semillas", label: "Semillas" },
  { id: "contenedores", label: "Contenedores" },
  { id: "herramientas", label: "Herramientas" },
];

export const STORE_CATALOG: StoreItem[] = [...STORE_KITS, ...STORE_PRODUCTS];

export function findStoreItem(id: string) {
  return STORE_CATALOG.find(item => item.id === id);
}

export function formatMxn(amount: number) {
  return `$${amount.toLocaleString("es-MX")} MXN`;
}

export function kitHref(anchor: KitOffer["anchor"]) {
  return `${STORE_PATH}#${anchor}`;
}
