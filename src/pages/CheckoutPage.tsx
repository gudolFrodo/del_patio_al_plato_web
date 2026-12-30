import { useEffect } from "react";
import { Check } from "lucide-react";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WaitlistForm } from "@/components/WaitlistForm";
import { usePreferencias } from "@/hooks/use_preferencias";
import { usePageChrome } from "@/hooks/usePageChrome";
import { CHECKOUT_COURSE_PATH, CHECKOUT_GUIDE_PATH, CONTACTO_PATH, COURSE_PATH, EBOOK_PATH } from "@/lib/routes";

type Offer = "course" | "guide";

export default function CheckoutPage({ offer }: { offer: Offer }) {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();
  const { idioma, t } = usePreferencias();
  const isCourse = offer === "course";
  const backHref = isCourse ? COURSE_PATH : EBOOK_PATH;
  const nav = [
    { href: "/", label: t("Inicio", "Home") },
    { href: backHref, label: isCourse ? t("El curso", "The course") : t("La guía", "The guide") },
    { href: CONTACTO_PATH, label: t("Contacto", "Contact") },
    { href: isCourse ? CHECKOUT_COURSE_PATH : CHECKOUT_GUIDE_PATH, label: t("Inscripción", "Enrollment"), cta: true },
  ];
  const courseItems = [
    t(<><strong>92 videos animados cortos</strong> en 13 módulos.</>, <><strong>92 short animated videos</strong> in 13 modules.</>),
    t(<><strong>Más de 50 guías descargables</strong> y listas para imprimir.</>, <><strong>More than 50 downloadable guides</strong>, ready to print.</>),
    t(<><strong>Repasos prácticos, 13 insignias para lograrlo paso a paso y certificado.</strong></>, <><strong>Practical reviews, 13 badges to get there step by step, and a certificate.</strong></>),
    t(<><strong>Acceso inmediato a todo el curso.</strong></>, <><strong>Immediate access to the full course.</strong></>),
    t(<><strong>Garantía de satisfacción de 30 días naturales</strong>, aplicable al completar la Ruta esencial del curso (62 videos).</>, <><strong>30-calendar-day satisfaction guarantee</strong>, available after completing the course's Essential Path (62 videos).</>),
  ];
  const guideItems = [
    t(<>Guía digital para leer en <strong>celular, tableta o computadora</strong>.</>, <>Digital guide to read on a <strong>phone, tablet, or computer</strong>.</>),
    t(<>Paso a paso de <strong>germinados en frasco y microgreens</strong>.</>, <>Step by step for <strong>jar sprouts and microgreens</strong>.</>),
    t(<>Fichas de cultivo, <strong>calendario para México</strong> y listas imprimibles.</>, <>Crop sheets, a <strong>calendar for Mexico</strong>, and printable lists.</>),
    t(<><strong>Entrega inmediata</strong> del archivo digital.</>, <><strong>Immediate delivery</strong> of the digital file.</>),
  ];

  useEffect(() => {
    document.title = isCourse
      ? t("Inscripción · Mi primer huerto en casa · Del Patio al Plato", "Enrollment · My first home garden · Del Patio al Plato")
      : t("Inscripción · Tu Primera Cosecha · Del Patio al Plato", "Enrollment · Your First Harvest · Del Patio al Plato");
    document.body.classList.add("is-checkout");
    return () => document.body.classList.remove("is-checkout");
  }, [isCourse, idioma, t]);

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

    <main id="contenido" className="checkout-main">
      <section className="wrap checkout-hero">
        <p className="hero-eyebrow checkout-tagline">
          <span className="hero-eyebrow-dash" aria-hidden="true" />
          <span>{t("Cultiva lo que comes, cosecha salud", "Grow what you eat, harvest health")}</span>
        </p>
        <h1>{isCourse ? t("Mi primer huerto en casa", "My first home garden") : t("Tu Primera Cosecha", "Your First Harvest")}</h1>
        <p className="checkout-lead">
          {isCourse
            ? t(<>Completa tus datos para unirte a los <strong>DelPatieros</strong> del curso.</>, <>Complete your details to join the course <strong>DelPatieros</strong>.</>)
            : t(<>Completa tus datos para pedir la <strong>guía digital</strong>.</>, <>Complete your details to request the <strong>digital guide</strong>.</>)}
        </p>
      </section>

      <section className="wrap checkout-grid">
        <article className="checkout-card">
          <p className="eyebrow"><span /> {t("Lo que recibes", "What you receive")}</p>
          <h2>{isCourse ? t("Curso «Mi primer huerto en casa»", "Course “My first home garden”") : t("Ebook · Tu huerto, tu ritmo", "Ebook · Your garden, your pace")}</h2>
          {!isCourse && <p className="ebook-buy-title">{t("Tu Primera Cosecha", "Your First Harvest")}</p>}
          <ul className="checkout-list">
            {(isCourse ? courseItems : guideItems).map((item, i) => (
              <li key={i}><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{item}</span></li>
            ))}
          </ul>
          {isCourse ? (
            <div className="checkout-price-block">
              <p className="course-price">$790 MXN</p>
              <p className="course-price-note">{t("Precio fundador de primera apertura", "Founder price for the first opening")}</p>
              <p className="course-regular">{t("Precio regular", "Regular price")} <s>$1,290 MXN</s></p>
              <p className="checkout-guarantee">{t("Garantía de 30 días naturales al completar la Ruta esencial del curso (62 videos) · Acceso inmediato", "30-calendar-day guarantee after completing the course's Essential Path (62 videos) · Immediate access")}</p>
            </div>
          ) : (
            <div className="checkout-price-block">
              <p className="course-price">$390 MXN</p>
              <p className="course-price-note">{t("Precio de primera edición", "First-edition price")}</p>
              <p className="checkout-guarantee">{t("Producto digital de descarga inmediata · Venta definitiva", "Digital product with immediate download · Final sale")}</p>
            </div>
          )}
          <a className="checkout-back" href={backHref}>{isCourse ? t("← Volver a la página del curso", "← Back to the course page") : t("← Volver a la página de la guía", "← Back to the guide page")}</a>
        </article>

        <article className="checkout-card" id="datos">
          <p className="eyebrow"><span /> {t("Tus datos", "Your details")}</p>
          <div className="form-panel checkout-form-panel">
            <WaitlistForm
              heading={isCourse ? t("Únete a los DelPatieros", "Join the DelPatieros") : t("Pide tu guía", "Request your guide")}
              subtitle={t("Déjanos tu nombre y tu correo. Te avisamos con el siguiente paso.", "Leave your name and email. We will write with the next step.")}
              submitLabel={isCourse ? t("Quiero unirme a los DelPatieros", "I want to join the DelPatieros") : t("Quiero mi guía", "I want my guide")}
              termsOffer={isCourse ? "course" : "guide"}
            />
          </div>
        </article>
      </section>
    </main>

    <SiteFooter links={nav.filter(link => !link.cta && link.href !== CONTACTO_PATH)} topHref="#contenido" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}
