import { useEffect } from "react";
import { Check } from "lucide-react";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WaitlistForm } from "@/components/WaitlistForm";
import { usePageChrome } from "@/hooks/usePageChrome";
import { CHECKOUT_COURSE_PATH, CHECKOUT_GUIDE_PATH, CONTACTO_PATH, COURSE_PATH, EBOOK_PATH } from "@/lib/routes";

type Offer = "course" | "guide";

const COURSE_ITEMS = [
  <><strong>92 videos animados cortos</strong> en 13 módulos.</>,
  <><strong>Más de 50 guías descargables</strong> y listas para imprimir.</>,
  <><strong>Repasos prácticos, 13 insignias de avance y certificado.</strong></>,
  <><strong>Acceso inmediato a todo el curso.</strong></>,
  <><strong>Garantía de satisfacción de 30 días naturales</strong>, aplicable al completar el 100% del curso.</>,
];

const GUIDE_ITEMS = [
  <>Guía digital para leer en <strong>celular, tableta o computadora</strong>.</>,
  <>Paso a paso de <strong>germinados en frasco y microgreens</strong>.</>,
  <>Fichas de cultivo, <strong>calendario para México</strong> y listas imprimibles.</>,
  <><strong>Entrega inmediata</strong> del archivo digital.</>,
];

export default function CheckoutPage({ offer }: { offer: Offer }) {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();
  const isCourse = offer === "course";
  const backHref = isCourse ? COURSE_PATH : EBOOK_PATH;
  const nav = [
    { href: "/", label: "Inicio" },
    { href: backHref, label: isCourse ? "El curso" : "La guía" },
    { href: CONTACTO_PATH, label: "Contacto" },
    { href: isCourse ? CHECKOUT_COURSE_PATH : CHECKOUT_GUIDE_PATH, label: "Inscripción", cta: true },
  ];

  useEffect(() => {
    document.title = isCourse
      ? "Inscripción · Mi primer huerto en casa · Del Patio al Plato"
      : "Inscripción · Tu Primera Cosecha · Del Patio al Plato";
    document.body.classList.add("is-checkout");
    return () => document.body.classList.remove("is-checkout");
  }, [isCourse]);

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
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
          <span>Cultiva lo que comes, cosecha salud</span>
        </p>
        <h1>{isCourse ? "Mi primer huerto en casa" : "Tu Primera Cosecha"}</h1>
        <p className="checkout-lead">
          {isCourse
            ? <>Completa tus datos para unirte a los <strong>DelPatieros</strong> del curso.</>
            : <>Completa tus datos para pedir la <strong>guía digital</strong>.</>}
        </p>
      </section>

      <section className="wrap checkout-grid">
        <article className="checkout-card">
          <p className="eyebrow"><span /> Lo que recibes</p>
          <h2>{isCourse ? "Curso «Mi primer huerto en casa»" : "Ebook · Tu huerto, tu ritmo"}</h2>
          {!isCourse && <p className="ebook-buy-title">Tu Primera Cosecha</p>}
          <ul className="checkout-list">
            {(isCourse ? COURSE_ITEMS : GUIDE_ITEMS).map((item, i) => (
              <li key={i}><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{item}</span></li>
            ))}
          </ul>
          {isCourse ? (
            <div className="checkout-price-block">
              <p className="course-price">$790 MXN</p>
              <p className="course-price-note">Precio fundador de primera apertura</p>
              <p className="course-regular">Precio regular <s>$1,290 MXN</s></p>
              <p className="checkout-guarantee">Garantía de 30 días naturales al completar el 100% del curso · Acceso inmediato</p>
            </div>
          ) : (
            <div className="checkout-price-block">
              <p className="course-price">$390 MXN</p>
              <p className="course-price-note">Precio de primera edición</p>
              <p className="checkout-guarantee">Producto digital de descarga inmediata · Venta definitiva</p>
            </div>
          )}
          <a className="checkout-back" href={backHref}>{isCourse ? "← Volver a la página del curso" : "← Volver a la página de la guía"}</a>
        </article>

        <article className="checkout-card" id="datos">
          <p className="eyebrow"><span /> Tus datos</p>
          <div className="form-panel checkout-form-panel">
            <WaitlistForm
              heading={isCourse ? "Únete a los DelPatieros" : "Pide tu guía"}
              subtitle="Déjanos tu nombre y tu correo. Te avisamos con el siguiente paso."
              submitLabel={isCourse ? "Quiero unirme a los DelPatieros" : "Quiero mi guía"}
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
