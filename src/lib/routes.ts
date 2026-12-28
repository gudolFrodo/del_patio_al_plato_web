export const COURSE_PATH = "/mi_primer_huerto";
export const EBOOK_PATH = "/tu_primer_brote";
export const SEED_PATH = "/semilla";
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
  return path === EBOOK_PATH || path === "/tu-primer-brote";
}

export function isSeedPath(pathname: string) {
  return normalizePath(pathname) === SEED_PATH;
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
