export type TemaSitio = "light" | "dark";
export type IdiomaSitio = "es" | "en";

export const TEMA_STORAGE_KEY = "dpap_tema";
export const IDIOMA_STORAGE_KEY = "dpap_idioma";

export function leerTema(): TemaSitio {
  try {
    return localStorage.getItem(TEMA_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function leerIdioma(): IdiomaSitio {
  try {
    return localStorage.getItem(IDIOMA_STORAGE_KEY) === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

export function guardarTema(tema: TemaSitio) {
  try {
    localStorage.setItem(TEMA_STORAGE_KEY, tema);
  } catch {
    /* private mode / blocked storage */
  }
}

export function guardarIdioma(idioma: IdiomaSitio) {
  try {
    localStorage.setItem(IDIOMA_STORAGE_KEY, idioma);
  } catch {
    /* private mode / blocked storage */
  }
}

export function aplicarTema(tema: TemaSitio) {
  const root = document.documentElement;
  if (tema === "dark") root.setAttribute("data-theme", "dark");
  else root.removeAttribute("data-theme");
  root.style.colorScheme = tema === "dark" ? "dark" : "light";
}

export function aplicarIdioma(idioma: IdiomaSitio) {
  document.documentElement.lang = idioma;
}

export function tx<T>(idioma: IdiomaSitio, es: T, en: T): T {
  return idioma === "en" ? en : es;
}
