export const COURSE_PATH = "/mi_primer_huerto";
export const EBOOK_PATH = "/tu_primera_cosecha";
export const BESTIA_PATH = "/la_bestia";
export const LEGACY_EBOOK_PATH = "/tu_primer_brote";
export const SEED_PATH = "/semilla";
export const STORE_PATH = "/soluciones_dpap";
export const CONTACTO_PATH = "/contacto";
export const TERMINOS_PATH = "/terminos_de_uso";
export const CHECKOUT_PATH = "/checkout";
export const CHECKOUT_COURSE_PATH = "/checkout_curso";
export const CHECKOUT_GUIDE_PATH = "/checkout_guia";
export const LEGACY_CHECKOUT_PATH = "/tu_comienzo";

export function normalizePath(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function isCoursePath(pathname: string) {
  const path = normalizePath(pathname);
  return path === COURSE_PATH || path === "/mi-primer-huerto";
}

export function isEbookPath(pathname: string) {
  const path = normalizePath(pathname);
  return path === EBOOK_PATH || path === "/tu-primera-cosecha";
}

export function isLegacyEbookPath(pathname: string) {
  const path = normalizePath(pathname);
  return path === LEGACY_EBOOK_PATH || path === "/tu-primer-brote" || path === SEED_PATH;
}

export function isSeedPath(pathname: string) {
  return normalizePath(pathname) === SEED_PATH;
}

export function isStorePath(pathname: string) {
  const path = normalizePath(pathname);
  return path === STORE_PATH || path === "/soluciones-dpap";
}

export function isContactoPath(pathname: string) {
  return normalizePath(pathname) === CONTACTO_PATH;
}

export function isTerminosPath(pathname: string) {
  const path = normalizePath(pathname);
  return path === TERMINOS_PATH || path === "/terminos-de-uso";
}

export function isBestiaPath(pathname: string) {
  const path = normalizePath(pathname);
  return path === BESTIA_PATH || path === "/la-bestia";
}

export function isCourseCheckoutPath(pathname: string) {
  const path = normalizePath(pathname);
  return path === CHECKOUT_PATH || path === CHECKOUT_COURSE_PATH || path === LEGACY_CHECKOUT_PATH || path === "/tu-comienzo";
}

export function isGuideCheckoutPath(pathname: string) {
  return normalizePath(pathname) === CHECKOUT_GUIDE_PATH;
}

export function isCheckoutPath(pathname: string) {
  return isCourseCheckoutPath(pathname) || isGuideCheckoutPath(pathname);
}

export function homeHref(hash = "") {
  return hash ? `/${hash.startsWith("#") ? hash : `#${hash}`}` : "/";
}
