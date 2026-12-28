import { useEffect, type ReactNode } from "react";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import { Imagotipo } from "@/components/BrandMarks";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WaitlistForm } from "@/components/WaitlistForm";
import { usePageChrome } from "@/hooks/usePageChrome";
import { CHECKOUT_COURSE_PATH, CONTACTO_PATH } from "@/lib/routes";

const COURSE_NAV = [
  { href: "/", label: "Inicio" },
  { href: "#temario", label: "Las fases" },
  { href: "#preguntas", label: "FAQ" },
  { href: CONTACTO_PATH, label: "Contacto" },
  { href: "#acceso-fundador", label: "DelPatieros", cta: true },
];

const phases = [
  {
    kicker: "Fase 1 · De la semilla a la raíz",
    image: "/ilustraciones_fases/fase_1_semilla_raiz.webp",
    alt: "Ilustración botánica de una semilla que echa raíz",
    text: <>Prepara tu <strong>espacio</strong>, un sustrato vivo y recipientes simples para empezar con el pie derecho desde el primer día.</>,
  },
  {
    kicker: "Fase 2 · De la raíz al brote",
    image: "/ilustraciones_fases/fase_2_raiz_brote.webp",
    alt: "Ilustración botánica de una raíz que se convierte en brote",
    text: <>Tus primeras siembras, <strong>germinados en frasco</strong> y brotes frescos listos para cortar en pocos días.</>,
  },
  {
    kicker: "Fase 3 · Del brote a la cosecha",
    image: "/ilustraciones_fases/fase_3_brote_cosecha.webp",
    alt: "Ilustración botánica de una planta que llega a la cosecha",
    text: <>Riego sin ahogar, <strong>sol real</strong> y cuidado natural de tus plantas para verlas crecer fuertes y sanas.</>,
  },
  {
    kicker: "Fase 4 · De tu patio a tu plato",
    image: "/ilustraciones_fases/fase_4_patio_plato.webp",
    alt: "Ilustración de cosecha en un plato, del patio a la mesa",
    text: <>Cosecha continua, <strong>semillas propias</strong> y un huerto que se sostiene solo temporada tras temporada.</>,
  },
];

const includes = [
  <><strong>92 videos animados cortos</strong> en 13 módulos.</>,
  <><strong>Más de 50 guías descargables</strong> y listas para imprimir.</>,
  <><strong>Repasos prácticos, 13 insignias de avance y certificado.</strong></>,
  <><strong>Acceso inmediato a todo el curso</strong>, a tu ritmo y en tu espacio.</>,
  <><strong>Garantía de satisfacción de 30 días.</strong></>,
  <>Orientación opcional con <strong>Soluciones DPaP</strong>.</>,
];

const faqs: { q: string; a: ReactNode; safety?: boolean }[] = [
  { q: "¿Necesito experiencia previa?", a: <>No. El curso está hecho <strong>desde cero</strong>, con un camino ordenado y <strong>videos cortos</strong>.</> },
  { q: "¿Necesito mucho espacio?", a: <>Tampoco. Puedes empezar en <strong>un balcón, un patio, una azotea o la ventana de tu cocina</strong>.</> },
  { q: "¿Cuánto tiempo me toma al día?", a: <>Con <strong>una revisión breve al día</strong> basta. Cada video es <strong>corto</strong>, así que avanzas a tu propio ritmo.</> },
  { q: "¿En cuánto tiempo veo mi primera cosecha?", a: <>Depende del cultivo: <strong>microgreens de rábano, 8–12 días</strong> · <strong>cilantro, 21–28 días</strong>. Los germinados en frasco suelen verse en 5–7 días.</>, safety: true },
  { q: "¿Cuándo puedo empezar?", a: <>Tienes <strong>acceso inmediato a todo el curso</strong>, para volver a cada módulo cuando lo necesites.</> },
  { q: "¿Qué pasa si no es para mí?", a: <>Tienes <strong>garantía de satisfacción de 30 días naturales</strong>. Aplica cuando completes el <strong>100% del curso</strong> y solicites el reembolso en <a href="mailto:info@delpatioalplato.com"><strong>info@delpatioalplato.com</strong></a>. Los detalles están en los <a href="/terminos_de_uso"><strong>Términos de uso</strong></a>.</> },
];

function CourseVideoCard() {
  return (
    <figure className="course-video-card">
      <div className="course-video-frame">
        <div className="course-video-stage">
          <span className="course-video-rule" aria-hidden="true" />
          <Imagotipo className="course-video-logo" eager />
          <span className="course-video-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          </span>
        </div>
        <figcaption className="course-video-label">Video de presentación · Próximamente</figcaption>
      </div>
    </figure>
  );
}

export default function CoursePage() {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();

  useEffect(() => {
    document.title = "Mi primer huerto en casa · Del Patio al Plato";
    const description = "Cultiva tus primeros alimentos frescos en tu balcón, patio, azotea o ventana de cocina — paso a paso, con videos cortos y animados y una revisión breve al día.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.body.classList.add("is-course");
    return () => document.body.classList.remove("is-course");
  }, []);

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <SiteHeader
      compact={compact}
      introVisible={introVisible}
      menuOpen={menuOpen}
      onToggleMenu={() => setMenuOpen(v => !v)}
      onCloseMenu={() => setMenuOpen(false)}
      brandHref="/"
      links={COURSE_NAV}
    />

    <main id="contenido">
      <section className="hero wrap hero-enter course-hero" id="inicio">
        <div className="hero-copy">
          <p className="hero-eyebrow course-hero-eyebrow">
            <span className="hero-eyebrow-dash" aria-hidden="true" />
            <span><em>Curso en línea</em> · <strong>Del Patio al Plato</strong></span>
          </p>
          <h1 className="course-hero-title">Mi primer huerto en casa</h1>
          <p className="hero-description course-hero-subtitle">Cultiva tus primeros alimentos frescos en tu <strong>balcón, patio, azotea o ventana de cocina</strong> — paso a paso, con <strong>videos cortos y animados</strong> y una revisión breve al día.</p>
          <div className="hero-actions">
            <a className="button hero-primary" href={CHECKOUT_COURSE_PATH}>Quiero unirme a los DelPatieros <ArrowRight size={18} /></a>
            <a className="button secondary-button" href="#temario">Ver las 4 fases</a>
          </div>
        </div>
        <CourseVideoCard />
      </section>

      <div className="manifesto-strip course-facts">
        <span>Módulos y videos para llevarlo a tu paso</span>
        <span className="strip-dot" aria-hidden="true">✦</span>
        <span>Más de 50 guías descargables</span>
        <span className="strip-dot" aria-hidden="true">✦</span>
        <span>Acceso inmediato a todo el curso</span>
        <span className="strip-dot" aria-hidden="true">✦</span>
        <span>Garantía de 30 días</span>
      </div>

      <section className="course-temario section-space wrap" id="temario">
        <div className="course-temario-head reveal">
          <h2>Las cuatro fases del curso</h2>
        </div>
        <div className="course-phase-grid">
          {phases.map((phase, i) => (
            <article className="course-phase-card reveal" style={{ transitionDelay: `${i * 70}ms` }} key={phase.kicker}>
              <div className="course-phase-art">
                <img src={phase.image} alt={phase.alt} width={900} height={675} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
              </div>
              <p className="course-phase-kicker">{phase.kicker}</p>
              <p className="course-phase-text">{phase.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="course-offer section-space wrap" id="acceso-fundador">
        <div className="course-offer-card reveal">
          <div className="course-offer-includes">
            <p className="eyebrow"><span /> Qué incluye</p>
            <h2>Todo lo que te llevas</h2>
            <ul>
              {includes.map((item, i) => (
                <li key={i}><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{item}</span></li>
              ))}
            </ul>
          </div>
          <div className="course-offer-founder">
            <p className="course-kicker">DelPatieros</p>
            <p className="course-price">$790 MXN</p>
            <p className="course-price-note">Precio fundador de primera apertura</p>
            <p className="course-regular">Precio regular <s>$1,290 MXN</s></p>
            <ul className="course-founder-points">
              <li>Garantía de 30 días</li>
              <li>Acceso inmediato a todo el curso</li>
            </ul>
            <a className="button hero-primary course-checkout-link" href={CHECKOUT_COURSE_PATH}>Continuar a la inscripción <ArrowRight size={18} /></a>
            <div className="form-panel course-form-panel">
              <WaitlistForm
                heading="Únete a los DelPatieros"
                subtitle="Déjanos tu nombre y tu correo. Te avisamos en cuanto esté listo para ti."
                submitLabel="Quiero unirme a los DelPatieros"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section section-space wrap" id="preguntas">
        <div className="faq-grid">
          <div className="faq-head reveal">
            <p className="eyebrow"><span /> Preguntas frecuentes</p>
            <h2>Resolvemos tus<br />dudas, <em>paso a paso</em></h2>
          </div>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <details className="faq reveal" key={f.q} open={i === 0}>
                <summary>
                  <span>{f.q}</span>
                  <span className="faq-icon" aria-hidden="true"><Plus className="ico-plus" size={16} /><Minus className="ico-minus" size={16} /></span>
                </summary>
                <div className="faq-body">
                  <p>{f.a}</p>
                  {f.safety ? <p className="faq-safety"><strong>Nota de seguridad:</strong> antes de comer germinados crudos, lávalos y enjuágalos con agua limpia; usa siempre semillas para germinar y agua potable, y consúmelos frescos. Por precaución, niñas y niños pequeños, personas mayores, embarazadas y personas con defensas bajas deberían evitar comerlos crudos.</p> : null}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>

    <SiteFooter links={COURSE_NAV.filter(link => !link.cta && link.href !== CONTACTO_PATH)} topHref="#inicio" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}
