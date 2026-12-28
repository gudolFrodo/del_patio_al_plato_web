import type { IdiomaSitio } from "@/lib/preferencias";

export type VideoFuente = {
  src: string | null;
  poster: string | null;
  href: string | null;
};

export type VideoSlot = {
  es: VideoFuente;
  en: VideoFuente;
};

/**
 * Fuentes de video por idioma.
 * Para publicar un video en inglés, cambia solo el `src` (o `href`) de `en`.
 * Si `en.src` y `en.href` están vacíos, el reproductor muestra el poster
 * y un aviso en inglés, sin reproducir el archivo en español.
 */
export const VIDEOS_IDIOMA = {
  ebook_piloto: {
    es: {
      src: "/videos/ad1_piloto_v7_fatima_mx.mp4?v=20261228b",
      poster: "/videos/ad1_piloto_v7_fatima_mx_poster.jpg",
      href: null,
    },
    en: {
      src: null,
      poster: "/videos/ad1_piloto_v7_fatima_mx_poster.jpg",
      href: null,
    },
  },
  curso_presentacion: {
    es: {
      src: null,
      poster: null,
      href: null,
    },
    en: {
      src: null,
      poster: null,
      href: null,
    },
  },
} as const satisfies Record<string, VideoSlot>;

export type VideoSlotId = keyof typeof VIDEOS_IDIOMA;

export function videoPorIdioma(id: VideoSlotId, idioma: IdiomaSitio): VideoFuente {
  return VIDEOS_IDIOMA[id][idioma];
}

export function videoListo(fuente: VideoFuente) {
  return Boolean(fuente.src || fuente.href);
}
