import { useEffect } from "react";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import { EbookCover } from "@/components/EbookCover";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ebookCards, ebookFaqs, ebookGuideVsCourseFaq, ebookIncludes, ebookNav } from "@/copy/ebook";
import { usePreferencias } from "@/hooks/use_preferencias";
import { usePageChrome } from "@/hooks/usePageChrome";
import { CHECKOUT_GUIDE_PATH, CONTACTO_PATH } from "@/lib/routes";

export default function EbookPage({ variant }: { variant: "cosecha" | "semilla" }) {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();
  const { idioma, t } = usePreferencias();
  const isSeed = variant === "semilla";
  const nav = ebookNav(idioma);
  const includes = ebookIncludes(idioma);
  const cards = ebookCards(idioma);
  const faqs = ebookFaqs(idioma);
  const pageFaqs = isSeed ? faqs : [...faqs, ebookGuideVsCourseFaq(idioma)];

  useEffect(() => {
    document.title = isSeed
      ? t("Guía para empezar · Otra forma de empezar · Del Patio al Plato", "Guide to start · Another way to begin · Del Patio al Plato")
      : t("Ebook · Tu Primera Cosecha · Del Patio al Plato", "Ebook · Your First Harvest · Del Patio al Plato");
    const description = isSeed
      ? t(
        "Otra forma de empezar: una guía digital para cultivar en casa una parte de lo que comes, a tu ritmo y con lo que ya tienes.",
        "Another way to begin: a digital guide to grow at home a share of what you eat, at your pace and with what you already have.",
      )
      : t(
        "Tu Primera Cosecha: una guía digital para empezar a cultivar en casa, paso a paso y a tu ritmo.",
        "Your First Harvest: a digital guide to start growing at home, step by step and at your pace.",
      );
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.body.classList.add("is-ebook");
    return () => document.body.classList.remove("is-ebook");
  }, [isSeed, idioma, t]);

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
      <section className="hero wrap hero-enter ebook-hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow ebook-series-line">{isSeed ? t("Otra forma de empezar", "Another way to begin") : t("Ebook · Tu huerto, tu ritmo", "Ebook · Your garden, your pace")}</p>
          <h1 className="course-hero-title">{isSeed ? t("Empieza con una guía clara", "Start with a clear guide") : t("Tu Primera Cosecha", "Your First Harvest")}</h1>
          <p className="hero-description">
            {t(<>Una guía digital para quien quiere empezar con calma y cultivar en casa <strong>una parte de lo que comes</strong>, aunque tengas <strong>poco espacio</strong>. En un balcón, un patio, una azotea o la ventana de tu cocina.</>, <>A digital guide for anyone who wants to start calmly and grow at home <strong>a share of what you eat</strong>, even if you have <strong>little space</strong>. On a balcony, a patio, a rooftop, or your kitchen window.</>)}
          </p>
          <div className="hero-actions">
            <a className="button hero-primary" href={CHECKOUT_GUIDE_PATH}>{t("Quiero mi guía", "I want my guide")} <ArrowRight size={18} /></a>
            <a className="button secondary-button" href="#incluye">{t("Lo que incluye", "What it includes")}</a>
          </div>
        </div>
        <EbookCover
          title={isSeed ? t("Empieza con una guía clara", "Start with a clear guide") : t("Tu Primera Cosecha", "Your First Harvest")}
          subtitle={t("Una guía para empezar en casa", "A guide to start at home")}
          pilotVideo={!isSeed}
        />
      </section>

      <div className="manifesto-strip">
        <span>{t("Menos distancia entre un huerto y tu plato.", "Less distance between a garden and your plate.")}</span>
        <span className="strip-dot">✦</span>
        <span>{t("La vida se cultiva.", "Life is cultivated.")}</span>
        <span className="strip-dot">✦</span>
        <span>{t("Más vida en lo cotidiano.", "More life in the everyday.")}</span>
      </div>

      <section className="ebook-includes section-space wrap" id="incluye">
        <div className="ebook-includes-head reveal">
          <p className="eyebrow">{t("Lo que incluye", "What it includes")}</p>
          <h2>{t(<>Una guía para empezar <em>sin miedo</em></>, <>A guide to start <em>without fear</em></>)}</h2>
          <p>{t(<>Lectura práctica, pensada para que pases de la duda a tu <strong>primera siembra</strong> con pasos claros y tiempos reales.</>, <>Practical reading, designed so you move from doubt to your <strong>first sowing</strong> with clear steps and real timing.</>)}</p>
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
            <p className="eyebrow">{t("Primera edición", "First edition")}</p>
            <h2>{t("Tu primera cosecha, explicada paso a paso", "Your first harvest, explained step by step")}</h2>
            <ul>
              <li><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{t(<>Una guía completa, pensada para <strong>México</strong>.</>, <>A complete guide, designed for <strong>Mexico</strong>.</>)}</span></li>
              <li><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{t(<>Paso a paso de <strong>germinados en frasco</strong> y microgreens.</>, <>Step by step for <strong>jar sprouts</strong> and microgreens.</>)}</span></li>
              <li><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{t(<>Se lee en <strong>celular, tableta o computadora</strong>.</>, <>It reads on a <strong>phone, tablet, or computer</strong>.</>)}</span></li>
            </ul>
          </div>
          <div className="course-offer-founder">
            <p className="course-kicker ebook-series-line">{t("Ebook · Tu huerto, tu ritmo", "Ebook · Your garden, your pace")}</p>
            <p className="ebook-buy-title">{t("Tu Primera Cosecha", "Your First Harvest")}</p>
            <p className="course-price">$390 MXN</p>
            <p className="course-price-note">{t("Precio de primera edición", "First-edition price")}</p>
            <ul className="course-founder-points">
              <li>{t("Descarga inmediata", "Immediate download")}</li>
              <li>{t("Formato digital", "Digital format")}</li>
            </ul>
            <a className="button hero-primary course-checkout-link" href={CHECKOUT_GUIDE_PATH}>{t("Quiero mi guía", "I want my guide")} <ArrowRight size={18} /></a>
          </div>
        </div>
      </section>

      <section className="faq-section section-space wrap" id="preguntas">
        <div className="faq-grid">
          <div className="faq-head reveal">
            <p className="eyebrow">{t("Preguntas frecuentes", "Frequently asked questions")}</p>
            <h2>{t(<>Resolvemos tus<br />dudas, <em>paso a paso</em></>, <>We answer your<br />questions, <em>step by step</em></>)}</h2>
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

    <SiteFooter links={nav.filter(link => !link.cta && link.href !== CONTACTO_PATH)} topHref="#inicio" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}
