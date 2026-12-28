import { useEffect } from "react";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import { Imagotipo } from "@/components/BrandMarks";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WaitlistForm } from "@/components/WaitlistForm";
import { courseFaqs, courseIncludes, courseNav, coursePhases } from "@/copy/curso";
import { videoPorIdioma } from "@/config/videos_idioma";
import { usePreferencias } from "@/hooks/use_preferencias";
import { usePageChrome } from "@/hooks/usePageChrome";
import { CHECKOUT_COURSE_PATH, CONTACTO_PATH } from "@/lib/routes";

function CourseVideoCard() {
  const { idioma, t } = usePreferencias();
  const fuente = videoPorIdioma("curso_presentacion", idioma);
  const caption = t("Video de presentación · Próximamente", "Presentation video · Coming soon");

  if (fuente.src) {
    return (
      <figure className="course-video-card">
        <div className="course-video-frame">
          <video className="course-video-player" controls playsInline preload="none" poster={fuente.poster ?? undefined}>
            <source src={fuente.src} type="video/mp4" />
          </video>
          <figcaption className="course-video-label">{t("Video de presentación", "Presentation video")}</figcaption>
        </div>
      </figure>
    );
  }

  if (fuente.href) {
    return (
      <figure className="course-video-card">
        <a className="course-video-frame" href={fuente.href} target="_blank" rel="noopener noreferrer">
          <div className="course-video-stage">
            <span className="course-video-rule" aria-hidden="true" />
            <Imagotipo className="course-video-logo" eager />
            <span className="course-video-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
              </svg>
            </span>
          </div>
          <figcaption className="course-video-label">{t("Ver video de presentación", "Watch the presentation video")}</figcaption>
        </a>
      </figure>
    );
  }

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
        <figcaption className="course-video-label">{caption}</figcaption>
      </div>
    </figure>
  );
}

export default function CoursePage() {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();
  const { idioma, t } = usePreferencias();
  const nav = courseNav(idioma);
  const phases = coursePhases(idioma);
  const includes = courseIncludes(idioma);
  const faqs = courseFaqs(idioma);

  useEffect(() => {
    document.title = t("Mi primer huerto en casa · Del Patio al Plato", "My first home garden · Del Patio al Plato");
    const description = t(
      "Cultiva tus primeros alimentos frescos en tu balcón, patio, azotea o ventana de cocina — paso a paso, con videos cortos y animados y una revisión breve al día.",
      "Grow your first fresh foods on your balcony, patio, rooftop, or kitchen window — step by step, with short animated videos and a brief daily check.",
    );
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.body.classList.add("is-course");
    return () => document.body.classList.remove("is-course");
  }, [idioma, t]);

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
      <section className="hero wrap hero-enter course-hero" id="inicio">
        <div className="hero-copy">
          <p className="hero-eyebrow course-hero-eyebrow">
            <span className="hero-eyebrow-dash" aria-hidden="true" />
            <span><em>{t("Curso en línea", "Online course")}</em> · <strong>Del Patio al Plato</strong></span>
          </p>
          <h1 className="course-hero-title">{t("Mi primer huerto en casa", "My first home garden")}</h1>
          <p className="hero-description course-hero-subtitle">{t(<>Cultiva tus primeros alimentos frescos en tu <strong>balcón, patio, azotea o ventana de cocina</strong> — paso a paso, con <strong>videos cortos y animados</strong> y una revisión breve al día.</>, <>Grow your first fresh foods on your <strong>balcony, patio, rooftop, or kitchen window</strong> — step by step, with <strong>short animated videos</strong> and a brief daily check.</>)}</p>
          <div className="hero-actions">
            <a className="button hero-primary" href={CHECKOUT_COURSE_PATH}>{t("Quiero unirme a los DelPatieros", "I want to join the DelPatieros")} <ArrowRight size={18} /></a>
            <a className="button secondary-button" href="#temario">{t("Ver las 4 fases", "See the 4 phases")}</a>
          </div>
        </div>
        <CourseVideoCard />
      </section>

      <div className="manifesto-strip course-facts">
        <span>{t("Módulos y videos para llevarlo a tu paso", "Modules and videos to follow at your pace")}</span>
        <span className="strip-dot" aria-hidden="true">✦</span>
        <span>{t("Más de 50 guías descargables", "More than 50 downloadable guides")}</span>
        <span className="strip-dot" aria-hidden="true">✦</span>
        <span>{t("Acceso inmediato a todo el curso", "Immediate access to the full course")}</span>
        <span className="strip-dot" aria-hidden="true">✦</span>
        <span>{t("Garantía de 30 días", "30-day guarantee")}</span>
      </div>

      <section className="course-temario section-space wrap" id="temario">
        <div className="course-temario-head reveal">
          <h2>{t("Las cuatro fases del curso", "The four phases of the course")}</h2>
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
            <p className="eyebrow"><span /> {t("Qué incluye", "What it includes")}</p>
            <h2>{t("Todo lo que te llevas", "Everything you take with you")}</h2>
            <ul>
              {includes.map((item, i) => (
                <li key={i}><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{item}</span></li>
              ))}
            </ul>
          </div>
          <div className="course-offer-founder">
            <p className="course-kicker">DelPatieros</p>
            <p className="course-price">$790 MXN</p>
            <p className="course-price-note">{t("Precio fundador de primera apertura", "Founder price for the first opening")}</p>
            <p className="course-regular">{t("Precio regular", "Regular price")} <s>$1,290 MXN</s></p>
            <ul className="course-founder-points">
              <li>{t("Garantía de 30 días", "30-day guarantee")}</li>
              <li>{t("Acceso inmediato a todo el curso", "Immediate access to the full course")}</li>
            </ul>
            <a className="button hero-primary course-checkout-link" href={CHECKOUT_COURSE_PATH}>{t("Continuar a la inscripción", "Continue to enrollment")} <ArrowRight size={18} /></a>
            <div className="form-panel course-form-panel">
              <WaitlistForm
                heading={t("Únete a los DelPatieros", "Join the DelPatieros")}
                subtitle={t("Déjanos tu nombre y tu correo. Te avisamos en cuanto esté listo para ti.", "Leave your name and email. We will write when it is ready for you.")}
                submitLabel={t("Quiero unirme a los DelPatieros", "I want to join the DelPatieros")}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section section-space wrap" id="preguntas">
        <div className="faq-grid">
          <div className="faq-head reveal">
            <p className="eyebrow"><span /> {t("Preguntas frecuentes", "Frequently asked questions")}</p>
            <h2>{t(<>Resolvemos tus<br />dudas, <em>paso a paso</em></>, <>We answer your<br />questions, <em>step by step</em></>)}</h2>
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
                  {f.safety ? <p className="faq-safety"><strong>{t("Nota de seguridad:", "Safety note:")}</strong> {t("antes de comer germinados crudos, lávalos y enjuágalos con agua limpia; usa siempre semillas para germinar y agua potable, y consúmelos frescos. Por precaución, niñas y niños pequeños, personas mayores, embarazadas y personas con defensas bajas deberían evitar comerlos crudos.", "before eating raw sprouts, wash and rinse them with clean water; always use seeds meant for sprouting and drinking water, and eat them fresh. As a precaution, young children, older adults, pregnant people, and people with weaker defenses should avoid eating them raw.")}</p> : null}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>

    <SiteFooter links={nav.filter(link => !link.cta && link.href !== CONTACTO_PATH)} topHref="#inicio" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}
