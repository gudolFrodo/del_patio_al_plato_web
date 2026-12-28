import { useEffect, type ReactNode } from "react";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import { EbookCover } from "@/components/EbookCover";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { usePageChrome } from "@/hooks/usePageChrome";
import { CHECKOUT_GUIDE_PATH, CONTACTO_PATH } from "@/lib/routes";

const EBOOK_NAV = [
  { href: "/", label: "Inicio" },
  { href: "#incluye", label: "Lo que incluye" },
  { href: "#preguntas", label: "FAQ" },
  { href: CONTACTO_PATH, label: "Contacto" },
  { href: CHECKOUT_GUIDE_PATH, label: "Quiero mi guía", cta: true },
];

const includes = [
  <><strong>Paso a paso</strong> de germinados en frasco, del remojo a la cosecha.</>,
  <><strong>Microgreens en charola</strong>, con tiempos claros de 7–14 días.</>,
  <><strong>Fichas de cultivo</strong>, calendario para México y listas imprimibles.</>,
  <>Primero la <strong>opción casera</strong>: frasco, charola o maceta.</>,
  <><strong>Una revisión breve al día</strong> para cuidar lo que crece.</>,
  <>Entrega <strong>inmediata</strong> del archivo digital.</>,
];

const cards = [
  { num: "01", title: "Mira tu espacio", text: <>Aprende a leer la <strong>luz que tienes</strong> y a elegir qué sembrar en tu balcón, patio, azotea o ventana.</> },
  { num: "02", title: "Germinados en frasco", text: <>El paso a paso completo, del remojo a la cosecha, para ver tus primeros germinados en <strong>5–7 días</strong>.</> },
  { num: "03", title: "Microgreens en charola", text: <>Cómo preparar la charola y el sustrato, y qué esperar en <strong>7–14 días</strong>.</> },
  { num: "04", title: "Cuidado diario sencillo", text: <>Una rutina de <strong>una revisión breve al día</strong> para acompañar lo que crece.</> },
  { num: "05", title: "Manejo responsable", text: <>Buenas prácticas de higiene, riego y <strong>cuidado natural</strong> desde el primer día.</> },
  { num: "06", title: "Calendario para México", text: <>Qué sembrar según la temporada, con <strong>tiempos claros</strong> para cada cultivo.</> },
];

const faqs: { q: string; a: ReactNode; safety?: boolean }[] = [
  { q: "¿Qué materiales necesito para empezar?", a: <><strong>Muy poco y fácil de conseguir.</strong> Empiezas con lo básico —un frasco de vidrio, una charola o una maceta, semillas y sustrato sencillo— y la guía te dice exactamente qué elegir según tu espacio y presupuesto.</> },
  { q: "¿Necesito experiencia previa?", a: <>Tampoco. Está pensado <strong>desde cero</strong>, con pasos cortos e ilustrados.</> },
  { q: "¿Cuánto tiempo al día necesito?", a: <>Con <strong>una revisión breve al día</strong> puedes acompañar tus germinados y revisar humedad y luz.</> },
  { q: "¿En qué formato lo recibo?", a: <>La recibes en <strong>formato digital</strong>, para leerla en tu celular, tableta o computadora.</> },
  { q: "¿Y si no es para mí?", a: <>La guía es un <strong>producto digital de descarga inmediata</strong>. Una vez entregado el archivo, la venta es definitiva. Los detalles están en los <a href="/terminos_de_uso"><strong>Términos de uso</strong></a>.</> },
];

const guideVsCourseFaq: { q: string; a: ReactNode } = {
  q: "¿Cuál es la diferencia entre la guía Tu Primera Cosecha y el curso Mi primer huerto en casa?",
  a: <>La guía <strong>Tu Primera Cosecha</strong> es la guía escrita práctica para leer a tu ritmo, consultar tablas de tiempos y arrancar tus primeros cultivos desde hoy. El curso <strong>Mi primer huerto en casa</strong> es el recorrido completo en videos cortos y animados, dividido en cuatro fases paso a paso, acompañado de comunidad para acompañarte desde la primera semilla hasta tu cosecha en casa.</>,
};

export default function EbookPage({ variant }: { variant: "cosecha" | "semilla" }) {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();
  const isSeed = variant === "semilla";
  const pageFaqs = isSeed ? faqs : [...faqs, guideVsCourseFaq];

  useEffect(() => {
    document.title = isSeed
      ? "Guía para empezar · Otra forma de empezar · Del Patio al Plato"
      : "Ebook · Tu Primera Cosecha · Del Patio al Plato";
    const description = isSeed
      ? "Otra forma de empezar: una guía digital para cultivar en casa una parte de lo que comes, a tu ritmo y con lo que ya tienes."
      : "Tu Primera Cosecha: una guía digital para empezar a cultivar en casa, paso a paso y a tu ritmo.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.body.classList.add("is-ebook");
    return () => document.body.classList.remove("is-ebook");
  }, [isSeed]);

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <SiteHeader
      compact={compact}
      introVisible={introVisible}
      menuOpen={menuOpen}
      onToggleMenu={() => setMenuOpen(v => !v)}
      onCloseMenu={() => setMenuOpen(false)}
      brandHref="/"
      links={EBOOK_NAV}
    />

    <main id="contenido">
      <section className="hero wrap hero-enter ebook-hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow ebook-series-line">{isSeed ? "Otra forma de empezar" : "Ebook · Tu huerto, tu ritmo"}</p>
          <h1 className="course-hero-title">{isSeed ? "Empieza con una guía clara" : "Tu Primera Cosecha"}</h1>
          <p className="hero-description">
            Una guía digital para quien quiere empezar con calma y cultivar en casa <strong>una parte de lo que comes</strong>, aunque tengas <strong>poco espacio</strong>. En un balcón, un patio, una azotea o la ventana de tu cocina.
          </p>
          <div className="hero-actions">
            <a className="button hero-primary" href={CHECKOUT_GUIDE_PATH}>Quiero mi guía <ArrowRight size={18} /></a>
            <a className="button secondary-button" href="#incluye">Lo que incluye</a>
          </div>
        </div>
        <EbookCover pilotVideo={!isSeed} />
      </section>

      <div className="manifesto-strip">
        <span>Menos distancia entre un huerto y tu plato.</span>
        <span className="strip-dot">✦</span>
        <span>La vida se cultiva.</span>
        <span className="strip-dot">✦</span>
        <span>Más vida en lo cotidiano.</span>
      </div>

      <section className="ebook-includes section-space wrap" id="incluye">
        <div className="ebook-includes-head reveal">
          <p className="eyebrow">Lo que incluye</p>
          <h2>Una guía para empezar <em>sin miedo</em></h2>
          <p>Lectura práctica, pensada para que pases de la duda a tu <strong>primera siembra</strong> con pasos claros y tiempos reales.</p>
        </div>
        <ul className="ebook-includes-list">
          {includes.map((item, i) => (
            <li key={i}><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{item}</span></li>
          ))}
        </ul>
        <div className="ebook-card-grid">
          {cards.map((card) => (
            <article className="ebook-info-card reveal" key={card.num}>
              <span className="pillar-num">{card.num}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="course-offer section-space wrap" id="precio">
        <div className="course-offer-card reveal">
          <div className="course-offer-includes">
            <p className="eyebrow">Primera edición</p>
            <h2>Tu primera cosecha, explicada paso a paso</h2>
            <ul>
              <li><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>Una guía completa, pensada para <strong>México</strong>.</span></li>
              <li><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>Paso a paso de <strong>germinados en frasco</strong> y microgreens.</span></li>
              <li><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>Se lee en <strong>celular, tableta o computadora</strong>.</span></li>
            </ul>
          </div>
          <div className="course-offer-founder">
            <p className="course-kicker ebook-series-line">Ebook · Tu huerto, tu ritmo</p>
            <p className="ebook-buy-title">Tu Primera Cosecha</p>
            <p className="course-price">$390 MXN</p>
            <p className="course-price-note">Precio de primera edición</p>
            <ul className="course-founder-points">
              <li>Descarga inmediata</li>
              <li>Formato digital</li>
            </ul>
            <a className="button hero-primary course-checkout-link" href={CHECKOUT_GUIDE_PATH}>Quiero mi guía <ArrowRight size={18} /></a>
          </div>
        </div>
      </section>

      <section className="faq-section section-space wrap" id="preguntas">
        <div className="faq-grid">
          <div className="faq-head reveal">
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2>Resolvemos tus<br />dudas, <em>paso a paso</em></h2>
          </div>
          <div className="faq-list">
            {pageFaqs.map((f, i) => (
              <details className="faq reveal" key={f.q} open={i === 0}>
                <summary>
                  <span>{f.q}</span>
                  <span className="faq-icon" aria-hidden="true"><Plus className="ico-plus" size={16} /><Minus className="ico-minus" size={16} /></span>
                </summary>
                <div className="faq-body"><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>

    <SiteFooter links={EBOOK_NAV.filter(link => !link.cta && link.href !== CONTACTO_PATH)} topHref="#inicio" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}
