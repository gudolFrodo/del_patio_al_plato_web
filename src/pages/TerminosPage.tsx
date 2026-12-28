import { useEffect } from "react";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { usePageChrome } from "@/hooks/usePageChrome";
import { CHECKOUT_COURSE_PATH, CHECKOUT_GUIDE_PATH, CONTACTO_PATH, STORE_PATH } from "@/lib/routes";

const TERMINOS_NAV = [
  { href: "/#historia", label: "Historia" },
  { href: "/#como-funciona", label: "Cómo funciona" },
  {
    href: "/#soluciones",
    label: "Soluciones DPaP",
    children: [
      { href: "/mi_primer_huerto", label: "Curso: Mi primer huerto en casa" },
      { href: "/tu_primera_cosecha", label: "Ebook: Tu Primera Cosecha" },
      { href: STORE_PATH, label: "Tienda de insumos", subtitle: "Productos físicos e insumos" },
    ],
  },
  { href: "/#preguntas", label: "FAQ" },
  { href: CONTACTO_PATH, label: "Contacto" },
  { href: "/#acceso-fundador", label: "DelPatieros", cta: true },
];

const TERMINOS_FOOTER = [
  { href: "/#historia", label: "Historia" },
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/mi_primer_huerto", label: "Curso" },
  { href: STORE_PATH, label: "Soluciones DPaP" },
  { href: "/#preguntas", label: "FAQ" },
];

export default function TerminosPage() {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();

  useEffect(() => {
    document.title = "Términos de uso · Del Patio al Plato";
    const description = "Términos y Condiciones de Uso de Del Patio al Plato. Conoce las reglas del sitio, los productos digitales y la política de pagos y reembolsos.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.body.classList.add("is-terminos");
    return () => document.body.classList.remove("is-terminos");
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
      links={TERMINOS_NAV}
    />

    <main id="contenido" className="terminos-main">
      <article className="wrap terminos-article">
        <p className="eyebrow">Del Patio al Plato</p>
        <h1>Términos y Condiciones de Uso</h1>
        <p className="terminos-lead">Estos términos explican, con claridad y cercanía, cómo puedes usar <strong>delpatioalplato.com</strong> y cómo funcionan nuestros productos digitales. Te invitamos a leerlos con calma antes de inscribirte.</p>
        <p className="terminos-meta">Responsable: <strong>Del Patio al Plato</strong> · Cancún, Quintana Roo, México · <a href="mailto:info@delpatioalplato.com">info@delpatioalplato.com</a></p>
        <p className="terminos-meta">Última actualización: diciembre de 2026.</p>

        <section>
          <h2>1. Aceptación de los términos y uso del sitio</h2>
          <p>Al entrar a <strong>delpatioalplato.com</strong>, navegar sus páginas, dejar tus datos o completar una inscripción, aceptas estos Términos y Condiciones de Uso. Si no estás de acuerdo con alguna parte, te pedimos que no uses el sitio ni contrates nuestros productos.</p>
          <p>El sitio está pensado para personas que desean aprender a cultivar alimentos en casa, en México y desde cualquier espacio pequeño. Te pedimos usarlo de forma respetuosa, con datos verdaderos y sin intentar dañar, copiar o interferir con el funcionamiento de la plataforma.</p>
        </section>

        <section>
          <h2>2. Productos y servicios ofrecidos</h2>
          <p><strong>Del Patio al Plato</strong> ofrece contenido educativo y, más adelante, una línea de apoyo para el huerto en casa:</p>
          <ul>
            <li>El curso digital <strong>Mi primer huerto en casa</strong>, con inscripción en <a href={CHECKOUT_COURSE_PATH}>/checkout_curso</a>.</li>
            <li>La guía digital <strong>Tu Primera Cosecha</strong>, con inscripción en <a href={CHECKOUT_GUIDE_PATH}>/checkout_guia</a>.</li>
            <li>La futura línea <strong>Soluciones DPaP</strong>, pensada para acompañar cada etapa del cultivo cuando esté disponible.</li>
          </ul>
          <p>Los precios, contenidos y fechas de apertura se publican en el sitio. Podemos actualizar la presentación de cada producto para mantener la información clara y vigente.</p>
        </section>

        <section>
          <h2>3. Propiedad intelectual</h2>
          <p>Todo el contenido de <strong>Del Patio al Plato</strong> —incluyendo textos, videos, guías, ilustraciones, fotografías, logotipos y marcas— es propiedad exclusiva de <strong>Del Patio al Plato</strong> o se usa con autorización.</p>
          <p>Cuando adquieres el curso o la guía, recibes una licencia de uso personal. Puedes consultar el material para tu propio aprendizaje. Queda prohibida la redistribución, reventa, publicación, préstamo masivo o cualquier uso comercial del contenido sin autorización escrita.</p>
        </section>

        <section>
          <h2>4. Política de pagos y reembolsos</h2>
          <p>Los pagos se realizan en los montos publicados al momento de la inscripción. Conserva tu comprobante y el correo con el que te registraste.</p>
          <h3>Curso digital Mi primer huerto en casa</h3>
          <p>Para el curso digital <strong>Mi primer huerto en casa</strong>, contratado en <a href={CHECKOUT_COURSE_PATH}>/checkout_curso</a>, aplica una garantía de satisfacción de <strong>30 días naturales</strong> a partir de la compra. Esta garantía es aplicable <strong>únicamente cuando el comprador acredite haber completado el 100% del curso</strong> y solicite el reembolso escribiendo a <a href="mailto:info@delpatioalplato.com"><strong>info@delpatioalplato.com</strong></a>.</p>
          <h3>Guía digital Tu Primera Cosecha</h3>
          <p>La guía digital <strong>Tu Primera Cosecha</strong>, contratada en <a href={CHECKOUT_GUIDE_PATH}>/checkout_guia</a>, es un <strong>producto digital descargable con entrega inmediata</strong>. Por esa naturaleza, <strong>todas las ventas son definitivas y no reembolsables</strong> una vez entregado el archivo.</p>
        </section>

        <section>
          <h2>5. Alcance educativo y responsabilidad</h2>
          <p>El contenido de <strong>Del Patio al Plato</strong> es educativo y está orientado a huertos urbanos domésticos. Compartimos pasos, tiempos y cuidados para que avances a tu ritmo en casa.</p>
          <p>Los resultados varían según el clima, el riego, la luz disponible y los cuidados de cada persona. El material no sustituye asesoría profesional especializada cuando tu cultivo, salud o instalación lo requieran. Tú decides cómo aplicar lo aprendido en tu espacio.</p>
        </section>

        <section>
          <h2>6. Protección de datos personales</h2>
          <p>El tratamiento de tus datos personales se explica en nuestro <a href="#aviso-de-privacidad" data-privacy><strong>Aviso de Privacidad</strong></a>. Ahí encontrarás qué datos recabamos, para qué los usamos y cómo los cuidamos.</p>
          <p>Para ejercer tus derechos de acceso, rectificación, cancelación u oposición (ARCO), escribe a <a href="mailto:info@delpatioalplato.com"><strong>info@delpatioalplato.com</strong></a>. Indica tu nombre, el correo con el que te registraste y el derecho que deseas ejercer.</p>
        </section>

        <section>
          <h2>7. Modificaciones a los términos y legislación aplicable</h2>
          <p>Podemos actualizar estos términos para reflejar cambios en el sitio, en los productos o en la normativa aplicable. La versión vigente será siempre la publicada en <a href="/terminos_de_uso"><strong>/terminos_de_uso</strong></a>.</p>
          <p>Estos Términos y Condiciones de Uso se rigen por las leyes federales de los Estados Unidos Mexicanos. Para cualquier aclaración, escríbenos a <a href="mailto:info@delpatioalplato.com"><strong>info@delpatioalplato.com</strong></a>.</p>
        </section>
      </article>
    </main>

    <SiteFooter links={TERMINOS_FOOTER} topHref="#contenido" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}
