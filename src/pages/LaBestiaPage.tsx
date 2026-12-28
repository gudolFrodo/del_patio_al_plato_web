import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { usePageChrome } from "@/hooks/usePageChrome";
import { BESTIA_PATH, CONTACTO_PATH, COURSE_PATH, EBOOK_PATH } from "@/lib/routes";

const BESTIA_NAV = [
  { href: "/", label: "Inicio" },
  { href: "#la-bestia", label: "La Bestia" },
  { href: "#experimentos", label: "Experimentos" },
  { href: "#galeria", label: "Galería" },
  { href: CONTACTO_PATH, label: "Contacto" },
  { href: COURSE_PATH, label: "Mi primer huerto en casa", cta: true },
];

const BESTIA_FOOTER = [
  { href: "/", label: "Inicio" },
  { href: BESTIA_PATH, label: "La Bestia" },
  { href: COURSE_PATH, label: "Mi primer huerto en casa" },
  { href: EBOOK_PATH, label: "Tu Primera Cosecha" },
];

type Photo = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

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
        <button type="button" className="bestia-figure-open" onClick={() => onOpen(photo)} aria-label={`Ampliar foto: ${photo.caption}`}>
          {image}
        </button>
      ) : image}
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}

export default function LaBestiaPage() {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();
  const [lightbox, setLightbox] = useState<Photo | null>(null);

  useEffect(() => {
    document.title = "La Bestia · Nuestra historia · Del Patio al Plato";
    const description = "Cómo Rodolfo y Ximena empezaron a cultivar en casa y construyeron La Bestia, un sistema hidropónico de PVC en forma de pirámide en cascada.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.body.classList.add("is-historia");
    return () => document.body.classList.remove("is-historia");
  }, []);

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
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <SiteHeader
      compact={compact}
      introVisible={introVisible}
      menuOpen={menuOpen}
      onToggleMenu={() => setMenuOpen(v => !v)}
      onCloseMenu={() => setMenuOpen(false)}
      brandHref="/"
      links={BESTIA_NAV}
    />

    <main id="contenido">
      <section className="hero wrap hero-enter bestia-hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow story-eyebrow">Nuestra historia</p>
          <h1 className="bestia-hero-title">La Bestia</h1>
          <p className="hero-lead">Un sistema hidropónico de PVC, armado en casa.</p>
          <p className="hero-description">
            <strong>Rodolfo y Ximena</strong> empezaron a experimentar cultivando en casa: una maceta, un poco de tierra y la curiosidad de ver crecer lo que sembraban. Con el tiempo llegaron a construir un sistema hidropónico enorme de tubos de PVC al que apodaron <strong>«La Bestia»</strong>.
          </p>
          <div className="hero-actions">
            <a className="button hero-primary" href="#la-bestia">Ver la historia <ArrowRight size={18} /></a>
            <a className="button secondary-button" href="#galeria">Ver la galería</a>
          </div>
        </div>
        <HistoriaPhoto photo={PYRAMID[0]} eager className="bestia-hero-photo" />
      </section>

      <div className="manifesto-strip">
        <span>De una maceta en casa a un huerto que se comparte.</span>
        <span className="strip-dot" aria-hidden="true">✦</span>
        <span>La vida se cultiva.</span>
      </div>

      <section className="bestia-section section-space wrap" id="la-bestia">
        <div className="bestia-section-head reveal">
          <p className="eyebrow"><span /> El sistema hidropónico</p>
          <h2>Así nació La Bestia</h2>
          <p>Al principio, La Bestia era un conjunto de <strong>tubos largos pegados</strong>, recostados sobre una malla. El agua recorría esos tramos y las plantas ocupaban cada abertura.</p>
        </div>
        <HistoriaPhoto photo={ORIGINAL} className="bestia-original reveal" />
        <div className="bestia-copy reveal">
          <p>Después <strong>serrucharon esos tubos</strong> y los reconstruyeron en casa, sobre <strong>tarimas de madera pintadas de blanco</strong>, en forma de <strong>pirámide en cascada</strong>. El agua bajaba de un nivel al siguiente, y el huerto ganó altura.</p>
          <p>Cada foto de esa etapa guarda el mismo impulso: probar, ajustar y volver a armar, con las manos y con lo que había en casa.</p>
        </div>
        <div className="bestia-pyramid-grid">
          {PYRAMID.map((photo) => (
            <HistoriaPhoto key={photo.src} photo={photo} className="reveal" eager />
          ))}
        </div>
      </section>

      <section className="bestia-section bestia-experiments section-space" id="experimentos">
        <div className="wrap">
          <div className="bestia-section-head reveal">
            <p className="eyebrow"><span /> Hechos en casa</p>
            <h2>Semilleros y tutoreo</h2>
            <p>Antes y alrededor de La Bestia hubo muchos ensayos pequeños. Germinar, sostener y acompañar cada planta formaba parte del mismo aprendizaje.</p>
          </div>
          <div className="bestia-experiment-grid">
            <article className="bestia-experiment-card reveal">
              <HistoriaPhoto photo={EXPERIMENTS[0]} />
              <h3>Semilleros improvisados</h3>
              <p>Germinaron las <strong>primeras semillas en casa</strong> con charolas y materiales cotidianos. Cada brote era una prueba cercana, hecha con lo que había a la mano.</p>
            </article>
            <article className="bestia-experiment-card reveal">
              <HistoriaPhoto photo={EXPERIMENTS[1]} />
              <h3>Tutoreo en casa de Ximena</h3>
              <p>En casa de <strong>Ximena</strong> armaron una <strong>estructura de madera</strong> para guiar y sostener las plantas. Esa armazón les dio altura y orden mientras el huerto crecía.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="bestia-section section-space wrap" id="llanta">
        <div className="bestia-section-head reveal">
          <p className="eyebrow"><span /> Antes y meses después</p>
          <h2>De llanta a maceta</h2>
          <p>Una <strong>llanta cortada y doblada</strong> se volvió maceta. El primer día, las suculentas apenas ocupaban la tierra. Meses después, el mismo recipiente estaba lleno de hojas, rosetas y tallos nuevos.</p>
        </div>
        <div className="bestia-compare">
          <article className="bestia-compare-card reveal">
            <p className="bestia-compare-label">Recién plantada</p>
            <HistoriaPhoto photo={TIRE_BEFORE} />
          </article>
          <article className="bestia-compare-card reveal">
            <p className="bestia-compare-label">Meses después</p>
            <HistoriaPhoto photo={TIRE_AFTER} />
          </article>
        </div>
      </section>

      <section className="bestia-section bestia-gallery-section section-space" id="galeria">
        <div className="wrap">
          <div className="bestia-section-head reveal">
            <p className="eyebrow"><span /> Primeros pasos</p>
            <h2>Galería de primeros pasos</h2>
            <p>Estas fotos guardan los primeros cultivos: macetas, tarimas, huacales, cosechas y rincones que fueron tomando forma en casa. Toca una foto para verla más grande.</p>
          </div>
          <div className="bestia-gallery">
            {GALLERY.map((photo) => (
              <HistoriaPhoto key={photo.src} photo={photo} className="reveal" onOpen={setLightbox} />
            ))}
          </div>
        </div>
      </section>

      <section className="bestia-close section-space wrap" id="comienzo">
        <div className="bestia-close-card reveal">
          <p className="eyebrow"><span /> Tu propio comienzo</p>
          <h2>Puedes empezar hoy con una sola maceta.</h2>
          <p>Luego, <strong>paso a paso</strong>, el huerto crece contigo: otra semilla, otro rincón con luz, otra cosecha para la mesa. En <strong>Del Patio al Plato</strong> te acompañamos desde ese primer recipiente.</p>
          <div className="bestia-close-links">
            <a className="button hero-primary" href={COURSE_PATH}>Mi primer huerto en casa <ArrowRight size={18} /></a>
            <a className="button secondary-button" href={EBOOK_PATH}>Tu Primera Cosecha</a>
            <a className="button forest-button" href="/">Volver al inicio</a>
          </div>
        </div>
      </section>
    </main>

    <SiteFooter links={BESTIA_FOOTER} topHref="#inicio" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />

    {lightbox && (
      <div className="bestia-lightbox" role="dialog" aria-modal="true" aria-label={lightbox.caption} onClick={() => setLightbox(null)}>
        <button type="button" className="bestia-lightbox-close" aria-label="Cerrar foto" onClick={() => setLightbox(null)}>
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
