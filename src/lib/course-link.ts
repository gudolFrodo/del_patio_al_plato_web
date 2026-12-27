// Pegar aquí la URL de checkout de Hotmart cuando esté lista.
export const HOTMART_COURSE_URL = "";

export function getCourseHref(url: string): string {
  return url.trim() || "#lista";
}
