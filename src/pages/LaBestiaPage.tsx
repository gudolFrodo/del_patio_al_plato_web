import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { usePreferencias } from "@/hooks/use_preferencias";
import { usePageChrome } from "@/hooks/usePageChrome";
import { BESTIA_PATH, CONTACTO_PATH, COURSE_PATH, EBOOK_PATH } from "@/lib/routes";
import type { IdiomaSitio } from "@/lib/preferencias";

type Photo = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

function localizePhoto(photo: Photo, idioma: IdiomaSitio, enAlt: string, enCaption: string): Photo {
  if (idioma !== "en") return photo;
  return { ...photo, alt: enAlt, caption: enCaption };
}

const ORIGINAL: Photo = {
  src: "/historia/la_bestia_04_sistema_original_malla.jpg",
  alt: "Sistema hidropónico original de tubos largos de PVC pegados sobre una malla",
  caption: "El primer cuerpo de La Bestia: tubos largos pegados, recostados sobre una malla.",
  width: 1125,
  height: 1105,
};

const PYRAMID: Photo[] = [
  {
    src: "/historia/la_bestia_01_azotea_piramide.jpg",
    alt: "La Bestia reconstruida en forma de pirámide en cascada sobre tarimas de madera pintadas de blanco",
    caption: "La pirámide en cascada, ya reconstruida en la azotea.",
    width: 1125,
    height: 845,
  },
  {
    src: "/historia/la_bestia_02_frente_tarimas.jpg",
    alt: "Vista de frente de La Bestia con tubos de PVC y tarimas de madera pintadas de blanco",
    caption: "De frente: tarimas blancas y tubos en niveles.",
    width: 1125,
    height: 1110,
  },
  {
    src: "/historia/la_bestia_03_perfil_piramide.jpg",
    alt: "Perfil de la pirámide de tubos de PVC de La Bestia",
    caption: "De perfil se ve la cascada de tubos.",
    width: 1125,
    height: 1117,
  },
];

const EXPERIMENTS: Photo[] = [
  {
    src: "/historia/huerto_03_charolas_semilleros.jpg",
    alt: "Charolas de semillero con brotes germinando en casa",
    caption: "Semilleros improvisados: las primeras semillas, germinando en casa.",
    width: 1125,
    height: 1101,
  },
  {
    src: "/historia/huerto_04_estructura_madera_tutor.jpg",
    alt: "Estructura de madera armada en casa de Ximena para tutorar las plantas",
    caption: "Estructura de tutoreo en casa de Ximena, para guiar y sostener las plantas.",
    width: 979,
    height: 1200,
  },
];

const TIRE_BEFORE: Photo = {
  src: "/historia/huerto_05_suculentas_antes.jpg",
  alt: "Llanta cortada y doblada como maceta, recién plantada con suculentas",
  caption: "Recién plantada",
  width: 1125,
  height: 1117,
};

const TIRE_AFTER: Photo = {
  src: "/historia/huerto_06_suculentas_despues.jpg",
  alt: "La misma llanta convertida en maceta, meses después, llena de suculentas",
  caption: "Meses después",
  width: 1093,
  height: 1109,
};

const GALLERY: Photo[] = [
  { src: "/historia/huerto_01_jitomates_cherry_maceta.jpg", alt: "Jitomates cherry creciendo en una maceta", caption: "Jitomates cherry en maceta", width: 1091, height: 1200 },
  { src: "/historia/huerto_02_tarimas_lavanda_aromaticas.jpg", alt: "Tarimas de madera con lavanda y plantas aromáticas", caption: "Tarimas con lavanda y aromáticas", width: 1125, height: 758 },
  { src: "/historia/huerto_07_muro_verde.jpg", alt: "Muro verde vertical cubierto de helechos y plantas", caption: "Muro verde vertical", width: 1125, height: 1089 },
  { src: "/historia/huerto_08_planeta_huerto_urbano.jpg", alt: "Vista panorámica de un huerto urbano con camas de cultivo", caption: "Vista panorámica del huerto urbano", width: 1125, height: 1115 },
  { src: "/historia/huerto_09_camas_cultivo_perlita.jpg", alt: "Camas de cultivo con perlita y plántulas verdes", caption: "Camas de cultivo con perlita", width: 1125, height: 1118 },
  { src: "/historia/huerto_10_cosecha_jitomates_canasta.jpg", alt: "Canasta de metal llena de jitomates recién cosechados", caption: "Cosecha de jitomates en canasta", width: 1125, height: 1111 },
  { src: "/historia/huerto_11_azotea_invernadero_huacales.jpg", alt: "Mini-invernadero y huacales de madera en la azotea", caption: "Mini-invernadero y huacales", width: 1125, height: 1117 },
  { src: "/historia/huerto_12_jitomates_huacal_azotea.jpg", alt: "Jitomates creciendo en un huacal de madera", caption: "Jitomates creciendo en huacal", width: 1125, height: 1123 },
  { src: "/historia/huerto_13_racimo_jitomates_rojos.jpg", alt: "Racimo de jitomates rojos maduros en la planta", caption: "Racimo de jitomates rojos en planta", width: 1125, height: 1104 },
  { src: "/historia/huerto_14_citricos_maceta_azotea.jpg", alt: "Árbol de cítricos cargado de frutos en una maceta", caption: "Cítricos en maceta", width: 1125, height: 1121 },
  { src: "/historia/huerto_15_huacales_domo_azotea.jpg", alt: "Huacales con plantas aprovechando la luz de un domo", caption: "Huacales aprovechando la luz del domo", width: 1125, height: 1111 },
  { src: "/historia/huerto_16_jitomates_verdes_planta.jpg", alt: "Jitomates verdes en desarrollo colgando de la planta", caption: "Jitomates verdes en desarrollo", width: 1125, height: 1117 },
];

function HistoriaPhoto({
  photo,
  eager = false,
  className = "",
  onOpen,
}: {
  photo: Photo;
  eager?: boolean;
  className?: string;
  onOpen?: (photo: Photo) => void;
}) {
  const image = (
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : "auto"}
    />
  );

  return (
    <figure className={`bestia-figure ${className}`.trim()}>
      {onOpen ? (
        <button type="button" className="bestia-figure-open" onClick={() => onOpen(photo)} aria-label={`${document.documentElement.lang === "en" ? "Enlarge photo" : "Ampliar foto"}: ${photo.caption}`}>
          {image}
        </button>
      ) : image}
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}

export default function LaBestiaPage() {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();
  const { idioma, t } = usePreferencias();
  const [lightbox, setLightbox] = useState<Photo | null>(null);
  const nav = [
    { href: "/", label: t("Inicio", "Home") },
    { href: "#la-bestia", label: "La Bestia" },
    { href: "#experimentos", label: t("Experimentos", "Experiments") },
    { href: "#galeria", label: t("Galería", "Gallery") },
    { href: CONTACTO_PATH, label: t("Contacto", "Contact") },
    { href: COURSE_PATH, label: t("Mi primer huerto en casa", "My first home garden"), cta: true },
  ];
  const footer = [
    { href: "/", label: t("Inicio", "Home") },
    { href: BESTIA_PATH, label: "La Bestia" },
    { href: COURSE_PATH, label: t("Mi primer huerto en casa", "My first home garden") },
    { href: EBOOK_PATH, label: t("Tu Primera Cosecha", "Your First Harvest") },
  ];
  const original = localizePhoto(ORIGINAL, idioma, "Original hydroponic system of long PVC tubes glued onto a mesh", "The first body of La Bestia: long glued tubes, resting on a mesh.");
  const pyramid = [
    localizePhoto(PYRAMID[0], idioma, "La Bestia rebuilt as a cascading pyramid on wooden pallets painted white", "The cascading pyramid, already rebuilt on the rooftop."),
    localizePhoto(PYRAMID[1], idioma, "Front view of La Bestia with PVC tubes and wooden pallets painted white", "From the front: white pallets and tubes in levels."),
    localizePhoto(PYRAMID[2], idioma, "Profile of the PVC-tube pyramid of La Bestia", "From the side you can see the cascade of tubes."),
  ];
  const experiments = [
    localizePhoto(EXPERIMENTS[0], idioma, "Seed trays with sprouts germinating at home", "Improvised seed trays: the first seeds, germinating at home."),
    localizePhoto(EXPERIMENTS[1], idioma, "Wooden structure built at Ximena’s home to stake the plants", "Staking structure at Ximena’s home, to guide and support the plants."),
  ];
  const tireBefore = localizePhoto(TIRE_BEFORE, idioma, "Tire cut and folded into a pot, freshly planted with succulents", "Freshly planted");
  const tireAfter = localizePhoto(TIRE_AFTER, idioma, "The same tire turned into a pot, months later, full of succulents", "Months later");
  const gallery = GALLERY.map((photo, i) => {
    const captions = [
      ["Cherry tomatoes growing in a pot", "Cherry tomatoes in a pot"],
      ["Wooden pallets with lavender and aromatic plants", "Pallets with lavender and aromatics"],
      ["Vertical green wall covered with ferns and plants", "Vertical green wall"],
      ["Panoramic view of an urban garden with growing beds", "Panoramic view of the urban garden"],
      ["Growing beds with perlite and green seedlings", "Growing beds with perlite"],
      ["Metal basket full of freshly harvested tomatoes", "Tomato harvest in a basket"],
      ["Mini greenhouse and wooden crates on the rooftop", "Mini greenhouse and crates"],
      ["Tomatoes growing in a wooden crate", "Tomatoes growing in a crate"],
      ["Cluster of ripe red tomatoes on the plant", "Cluster of red tomatoes on the plant"],
      ["Citrus tree loaded with fruit in a pot", "Citrus in a pot"],
      ["Crates with plants using the light of a dome", "Crates using the dome light"],
      ["Green tomatoes developing on the plant", "Green tomatoes developing"],
    ] as const;
    return localizePhoto(photo, idioma, captions[i][0], captions[i][1]);
  });

  useEffect(() => {
    document.title = t("La Bestia · Nuestra historia · Del Patio al Plato", "La Bestia · Our story · Del Patio al Plato");
    const description = t(
      "Cómo Rodolfo y Ximena empezaron a cultivar en casa y construyeron La Bestia, un sistema hidropónico de PVC en forma de pirámide en cascada.",
      "How Rodolfo and Ximena started growing at home and built La Bestia, a PVC hydroponic system shaped as a cascading pyramid.",
    );
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.body.classList.add("is-historia");
    return () => document.body.classList.remove("is-historia");
  }, [idioma, t]);

  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) return;
      document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
    };
    const timer = window.setTimeout(scrollToHash, 80);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  return <>
    <a className="skip-link" href="#contenido">{t("Saltar al contenido", "Skip to content")}</a>
    <SiteHeader
      compact={compact}
      introVisible={introVisible}
      menuOpen={menuOpen}
      onToggleMenu={() => setMenuOpen(v => !v)}
      onCloseMenu={() => setMenuOpen(false)}
      brandHref="/"
      links={nav}
    />

    <main id="contenido">
      <section className="hero wrap hero-enter bestia-hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow story-eyebrow">{t("Nuestra historia", "Our story")}</p>
          <h1 className="bestia-hero-title">La Bestia</h1>
          <p className="hero-lead">{t("Un sistema hidropónico de PVC, armado en casa.", "A PVC hydroponic system, built at home.")}</p>
          <p className="hero-description">
            {t(<><strong>Rodolfo y Ximena</strong> empezaron a experimentar cultivando en casa: una maceta, un poco de tierra y la curiosidad de ver crecer lo que sembraban. Con el tiempo llegaron a construir un sistema hidropónico enorme de tubos de PVC al que apodaron <strong>«La Bestia»</strong>.</>, <><strong>Rodolfo and Ximena</strong> started experimenting with growing at home: a pot, a little soil, and the curiosity to watch what they sowed. Over time they built a huge PVC-tube hydroponic system they nicknamed <strong>“La Bestia”</strong>.</>)}
          </p>
          <div className="hero-actions">
            <a className="button hero-primary" href="#la-bestia">{t("Ver la historia", "See the story")} <ArrowRight size={18} /></a>
            <a className="button secondary-button" href="#galeria">{t("Ver la galería", "See the gallery")}</a>
          </div>
        </div>
        <HistoriaPhoto photo={pyramid[0]} eager className="bestia-hero-photo" />
      </section>

      <div className="manifesto-strip">
        <span>{t("De una maceta en casa a un huerto que se comparte.", "From a pot at home to a garden that is shared.")}</span>
        <span className="strip-dot" aria-hidden="true">✦</span>
        <span>{t("La vida se cultiva.", "Life is cultivated.")}</span>
      </div>

      <section className="bestia-section section-space wrap" id="la-bestia">
        <div className="bestia-section-head reveal">
          <p className="eyebrow"><span /> {t("El sistema hidropónico", "The hydroponic system")}</p>
          <h2>{t("Así nació La Bestia", "How La Bestia was born")}</h2>
          <p>{t(<>Al principio, La Bestia era un conjunto de <strong>tubos largos pegados</strong>, recostados sobre una malla. El agua recorría esos tramos y las plantas ocupaban cada abertura.</>, <>At first, La Bestia was a set of <strong>long glued tubes</strong>, resting on a mesh. Water ran through those stretches and plants occupied each opening.</>)}</p>
        </div>
        <HistoriaPhoto photo={original} className="bestia-original reveal" />
        <div className="bestia-copy reveal">
          <p>{t(<>Después <strong>serrucharon esos tubos</strong> y los reconstruyeron en casa, sobre <strong>tarimas de madera pintadas de blanco</strong>, en forma de <strong>pirámide en cascada</strong>. El agua bajaba de un nivel al siguiente, y el huerto ganó altura.</>, <>Later they <strong>sawed those tubes</strong> and rebuilt them at home, on <strong>wooden pallets painted white</strong>, as a <strong>cascading pyramid</strong>. Water came down from one level to the next, and the garden gained height.</>)}</p>
          <p>{t("Cada foto de esa etapa guarda el mismo impulso: probar, ajustar y volver a armar, con las manos y con lo que había en casa.", "Each photo from that stage keeps the same impulse: try, adjust, and rebuild, with their hands and with what was at home.")}</p>
        </div>
        <div className="bestia-pyramid-grid">
          {pyramid.map((photo) => (
            <HistoriaPhoto key={photo.src} photo={photo} className="reveal" eager />
          ))}
        </div>
      </section>

      <section className="bestia-section bestia-experiments section-space" id="experimentos">
        <div className="wrap">
          <div className="bestia-section-head reveal">
            <p className="eyebrow"><span /> {t("Hechos en casa", "Made at home")}</p>
            <h2>{t("Semilleros y tutoreo", "Seed trays and staking")}</h2>
            <p>{t("Antes y alrededor de La Bestia hubo muchos ensayos pequeños. Germinar, sostener y acompañar cada planta formaba parte del mismo aprendizaje.", "Before and around La Bestia there were many small trials. Germinating, supporting, and accompanying each plant was part of the same learning.")}</p>
          </div>
          <div className="bestia-experiment-grid">
            <article className="bestia-experiment-card reveal">
              <HistoriaPhoto photo={experiments[0]} />
              <h3>{t("Semilleros improvisados", "Improvised seed trays")}</h3>
              <p>{t(<>Germinaron las <strong>primeras semillas en casa</strong> con charolas y materiales cotidianos. Cada brote era una prueba cercana, hecha con lo que había a la mano.</>, <>They germinated the <strong>first seeds at home</strong> with trays and everyday materials. Each sprout was a close trial, made with what was at hand.</>)}</p>
            </article>
            <article className="bestia-experiment-card reveal">
              <HistoriaPhoto photo={experiments[1]} />
              <h3>{t("Tutoreo en casa de Ximena", "Staking at Ximena’s home")}</h3>
              <p>{t(<>En casa de <strong>Ximena</strong> armaron una <strong>estructura de madera</strong> para guiar y sostener las plantas. Esa armazón les dio altura y orden mientras el huerto crecía.</>, <>At <strong>Ximena</strong>’s home they built a <strong>wooden structure</strong> to guide and support the plants. That frame gave them height and order while the garden grew.</>)}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="bestia-section section-space wrap" id="llanta">
        <div className="bestia-section-head reveal">
          <p className="eyebrow"><span /> {t("Antes y meses después", "Before and months later")}</p>
          <h2>{t("De llanta a maceta", "From tire to pot")}</h2>
          <p>{t(<>Una <strong>llanta cortada y doblada</strong> se volvió maceta. El primer día, las suculentas apenas ocupaban la tierra. Meses después, el mismo recipiente estaba lleno de hojas, rosetas y tallos nuevos.</>, <>A <strong>tire cut and folded</strong> became a pot. On the first day, the succulents barely occupied the soil. Months later, the same container was full of leaves, rosettes, and new stems.</>)}</p>
        </div>
        <div className="bestia-compare">
          <article className="bestia-compare-card reveal">
            <p className="bestia-compare-label">{t("Recién plantada", "Freshly planted")}</p>
            <HistoriaPhoto photo={tireBefore} />
          </article>
          <article className="bestia-compare-card reveal">
            <p className="bestia-compare-label">{t("Meses después", "Months later")}</p>
            <HistoriaPhoto photo={tireAfter} />
          </article>
        </div>
      </section>

      <section className="bestia-section bestia-gallery-section section-space" id="galeria">
        <div className="wrap">
          <div className="bestia-section-head reveal">
            <p className="eyebrow"><span /> {t("Primeros pasos", "First steps")}</p>
            <h2>{t("Galería de primeros pasos", "Gallery of first steps")}</h2>
            <p>{t("Estas fotos guardan los primeros cultivos: macetas, tarimas, huacales, cosechas y rincones que fueron tomando forma en casa. Toca una foto para verla más grande.", "These photos keep the first crops: pots, pallets, crates, harvests, and corners that took shape at home. Tap a photo to see it larger.")}</p>
          </div>
          <div className="bestia-gallery">
            {gallery.map((photo) => (
              <HistoriaPhoto key={photo.src} photo={photo} className="reveal" onOpen={setLightbox} />
            ))}
          </div>
        </div>
      </section>

      <section className="bestia-close section-space wrap" id="comienzo">
        <div className="bestia-close-card reveal">
          <p className="eyebrow"><span /> {t("Tu propio comienzo", "Your own beginning")}</p>
          <h2>{t("Puedes empezar hoy con una sola maceta.", "You can start today with a single pot.")}</h2>
          <p>{t(<>Luego, <strong>paso a paso</strong>, el huerto crece contigo: otra semilla, otro rincón con luz, otra cosecha para la mesa. En <strong>Del Patio al Plato</strong> te acompañamos desde ese primer recipiente.</>, <>Then, <strong>step by step</strong>, the garden grows with you: another seed, another corner with light, another harvest for the table. At <strong>Del Patio al Plato</strong> we accompany you from that first container.</>)}</p>
          <div className="bestia-close-links">
            <a className="button hero-primary" href={COURSE_PATH}>{t("Mi primer huerto en casa", "My first home garden")} <ArrowRight size={18} /></a>
            <a className="button secondary-button" href={EBOOK_PATH}>{t("Tu Primera Cosecha", "Your First Harvest")}</a>
            <a className="button forest-button" href="/">{t("Volver al inicio", "Back to home")}</a>
          </div>
        </div>
      </section>
    </main>

    <SiteFooter links={footer} topHref="#inicio" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />

    {lightbox && (
      <div className="bestia-lightbox" role="dialog" aria-modal="true" aria-label={lightbox.caption} onClick={() => setLightbox(null)}>
        <button type="button" className="bestia-lightbox-close" aria-label={t("Cerrar foto", "Close photo")} onClick={() => setLightbox(null)}>
          <X size={20} />
        </button>
        <figure className="bestia-lightbox-figure" onClick={(event) => event.stopPropagation()}>
          <img src={lightbox.src} alt={lightbox.alt} width={lightbox.width} height={lightbox.height} />
          <figcaption>{lightbox.caption}</figcaption>
        </figure>
      </div>
    )}
  </>;
}
