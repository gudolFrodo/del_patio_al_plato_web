import { useEffect, type ReactNode } from "react";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import { Imagotipo } from "@/components/BrandMarks";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WaitlistForm } from "@/components/WaitlistForm";
import { usePageChrome } from "@/hooks/usePageChrome";
import { CHECKOUT_COURSE_PATH } from "@/lib/routes";

const COURSE_NAV = [
  { href: "/", label: "Inicio" },
  { href: "#temario", label: "Temario" },
  { href: "#preguntas", label: "Preguntas" },
  { href: "#acceso-fundador", label: "Acceso fundador", cta: true },
];

const phases = [
  {
    kicker: "Fase 1 · De la semilla a la raíz",
    modules: "M1–M5",
    text: "Conoce tu espacio, la luz real de tu casa, recipientes, sustrato vivo y tu primera siembra sin complicaciones.",
  },
  {
    kicker: "Fase 2 · De la raíz al brote",
    modules: "M6–M9",
    text: "Riego con criterio, nutrición natural, observación diaria y prevención tranquila de plagas con manejo responsable.",
  },
  {
    kicker: "Fase 3 · Del brote al patio",
    modules: "M10",
    text: "Tu primera cosecha real en casa — de brotes y aromáticas en días a hojas y frutos que llegan directo a tu mesa.",
  },
  {
    kicker: "Fase 4 · Del patio al plato",
    modules: "M11–M12",
    text: "Cómo mantener tu huerto vivo temporada tras temporada, guardar semillas y disfrutar tu cosecha en la cocina.",
  },
];

const includes = [
  "92 videos animados cortos, de 3 a 8 minutos, en 13 módulos.",
  "53 guías descargables y listas para imprimir.",
  "Repasos prácticos, 13 insignias de avance y certificado.",
  "Acceso de por vida, a tu ritmo y en tu espacio.",
  "Garantía de satisfacción de 30 días.",
  "Orientación opcional con Del Patio al Plato Soluciones.",
];

const faqs: { q: string; a: ReactNode; safety?: boolean }[] = [
  { q: "¿Necesito experiencia previa?", a: <>No. El curso está hecho <b>desde cero</b>, con un camino ordenado y videos cortos de 3 a 8 minutos.</> },
  { q: "¿Necesito mucho espacio?", a: <>Tampoco. Puedes empezar en <b>un balcón, un patio, una azotea o la ventana de tu cocina</b>.</> },
  { q: "¿Cuánto tiempo me toma al día?", a: <>Con <b>una revisión breve al día</b> basta. Cada video dura entre <b>3 y 8 minutos</b>, así que avanzas a tu propio ritmo.</> },
  { q: "¿En cuánto tiempo veo mi primera cosecha?", a: <>Depende del cultivo: <b>microgreens de rábano, 8–12 días</b> · <b>cilantro, 21–28 días</b>. Los germinados en frasco suelen verse en 5–7 días.</>, safety: true },
  { q: "¿Por cuánto tiempo tengo acceso?", a: <>Tienes <b>acceso de por vida</b> al curso, para volver a cada módulo cuando lo necesites.</> },
  { q: "¿Qué pasa si no es para mí?", a: <>Tienes <b>garantía de 30 días</b>. Si el curso no es para ti, te devolvemos tu pago.</> },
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
        <figcaption className="course-video-label">Video de presentación · 6–8 min · Próximamente</figcaption>
      </div>
    </figure>
  );
}

export default function CoursePage() {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();

  useEffect(() => {
    document.title = "Mi primer huerto en casa · Del Patio al Plato";
    const description = "Cultiva tus primeros alimentos frescos en tu balcón, patio, azotea o ventana de cocina — paso a paso, con videos cortos y animados de 3 a 8 minutos y una revisión breve al día.";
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
          <p className="hero-description course-hero-subtitle">Cultiva tus primeros alimentos frescos en tu balcón, patio, azotea o ventana de cocina — paso a paso, con videos cortos y animados de 3 a 8 minutos y una revisión breve al día.</p>
          <div className="hero-actions">
            <a className="button hero-primary" href={CHECKOUT_COURSE_PATH}>Quiero mi acceso fundador <ArrowRight size={18} /></a>
            <a className="button secondary-button" href="#temario">Ver las 4 fases</a>
          </div>
        </div>
        <CourseVideoCard />
      </section>

      <div className="manifesto-strip course-facts">
        <span>13 módulos · 92 videos cortos (3–8 min)</span>
        <span className="strip-dot">✦</span>
        <span>53 guías descargables</span>
        <span className="strip-dot">✦</span>
        <span>Acceso de por vida</span>
        <span className="strip-dot">✦</span>
        <span>Garantía de 30 días</span>
      </div>

      <section className="course-temario section-space wrap" id="temario">
        <div className="course-temario-head reveal">
          <p className="eyebrow"><span /> Temario 2.0</p>
          <h2>Las 4 fases del curso</h2>
          <p className="course-temario-intro">Módulo 0: Bienvenida y tu primer logro rápido</p>
        </div>
        <div className="course-phase-grid">
          {phases.map((phase, i) => (
            <article className="course-phase-card reveal" style={{ transitionDelay: `${i * 70}ms` }} key={phase.kicker}>
              <p className="course-phase-kicker">{phase.kicker}</p>
              <p className="course-phase-modules">{phase.modules}</p>
              <p>{phase.text}</p>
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
              {includes.map(item => (
                <li key={item}><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{item}</span></li>
              ))}
            </ul>
          </div>
          <div className="course-offer-founder">
            <p className="course-kicker">Acceso Fundador</p>
            <p className="course-price">$790 MXN</p>
            <p className="course-price-note">Precio fundador de primera apertura</p>
            <p className="course-regular">Precio regular <s>$1,290 MXN</s></p>
            <ul className="course-founder-points">
              <li>Garantía de 30 días</li>
              <li>Acceso de por vida</li>
            </ul>
            <a className="button hero-primary course-checkout-link" href={CHECKOUT_COURSE_PATH}>Continuar a la inscripción <ArrowRight size={18} /></a>
            <div className="form-panel course-form-panel">
              <WaitlistForm
                heading="Pide tu acceso fundador"
                subtitle="Déjanos tu nombre y tu correo. Te avisamos cuando abra el curso."
                submitLabel="Quiero mi acceso fundador"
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
                  {f.safety ? <p className="faq-safety"><b>Nota de seguridad:</b> antes de comer germinados crudos, lávalos y enjuágalos con agua limpia; usa siempre semillas para germinar y agua potable, y consúmelos frescos. Por precaución, niñas y niños pequeños, personas mayores, embarazadas y personas con defensas bajas deberían evitar comerlos crudos.</p> : null}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>

    <SiteFooter links={COURSE_NAV.filter(link => !link.cta)} topHref="#inicio" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}
