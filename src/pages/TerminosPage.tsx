import { useEffect } from "react";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { usePreferencias } from "@/hooks/use_preferencias";
import { usePageChrome } from "@/hooks/usePageChrome";
import { CHECKOUT_COURSE_PATH, CHECKOUT_GUIDE_PATH, CONTACTO_PATH, STORE_PATH } from "@/lib/routes";

export default function TerminosPage() {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();
  const { idioma, t } = usePreferencias();
  const en = idioma === "en";
  const nav = [
    { href: "/#historia", label: t("Historia", "Story") },
    { href: "/#como-funciona", label: t("Cómo funciona", "How it works") },
    {
      href: "/#soluciones",
      label: "Soluciones DPaP",
      children: [
        { href: "/mi_primer_huerto", label: t("Curso: Mi primer huerto en casa", "Course: My first home garden") },
        { href: "/tu_primera_cosecha", label: t("Ebook: Tu Primera Cosecha", "Ebook: Your First Harvest") },
        { href: STORE_PATH, label: t("Tienda de insumos", "Supply shop"), subtitle: t("Productos físicos e insumos", "Physical products and supplies") },
      ],
    },
    { href: "/#preguntas", label: "FAQ" },
    { href: CONTACTO_PATH, label: t("Contacto", "Contact") },
    { href: "/#acceso-fundador", label: "DelPatieros", cta: true },
  ];
  const footer = [
    { href: "/#historia", label: t("Historia", "Story") },
    { href: "/#como-funciona", label: t("Cómo funciona", "How it works") },
    { href: "/mi_primer_huerto", label: t("Curso", "Course") },
    { href: STORE_PATH, label: "Soluciones DPaP" },
    { href: "/#preguntas", label: "FAQ" },
  ];

  useEffect(() => {
    document.title = t("Términos de uso · Del Patio al Plato", "Terms of use · Del Patio al Plato");
    const description = t(
      "Términos y Condiciones de Uso de Del Patio al Plato. Conoce las reglas del sitio, los productos digitales y la política de pagos y reembolsos.",
      "Terms and Conditions of Use of Del Patio al Plato. Learn the site rules, digital products, and the payment and refund policy.",
    );
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.body.classList.add("is-terminos");
    return () => document.body.classList.remove("is-terminos");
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

    <main id="contenido" className="terminos-main">
      <article className="wrap terminos-article">
        <p className="eyebrow">Del Patio al Plato</p>
        {en ? (
          <>
            <h1>Terms and Conditions of Use</h1>
            <p className="terminos-lead">These terms explain, clearly and closely, how you can use <strong>delpatioalplato.com</strong> and how our digital products work. We invite you to read them calmly before you enroll.</p>
            <p className="terminos-meta">Responsible party: <strong>Del Patio al Plato</strong> · Cancún, Quintana Roo, Mexico · <a href="mailto:info@delpatioalplato.com">info@delpatioalplato.com</a></p>
            <p className="terminos-meta">Last updated: December 2026.</p>
            <section>
              <h2>1. Acceptance of the terms and use of the site</h2>
              <p>By entering <strong>delpatioalplato.com</strong>, browsing its pages, leaving your details, or completing an enrollment, you accept these Terms and Conditions of Use. If you disagree with any part, we ask that you do not use the site or purchase our products.</p>
              <p>The site is meant for people who want to learn to grow food at home, in Mexico and from any small space. We ask you to use it respectfully, with true details, and without trying to damage, copy, or interfere with how the platform works.</p>
            </section>
            <section>
              <h2>2. Products and services offered</h2>
              <p><strong>Del Patio al Plato</strong> offers educational content and, later, a support line for the home garden:</p>
              <ul>
                <li>The digital course <strong>My first home garden</strong>, with enrollment at <a href={CHECKOUT_COURSE_PATH}>/checkout_curso</a>.</li>
                <li>The digital guide <strong>Your First Harvest</strong>, with enrollment at <a href={CHECKOUT_GUIDE_PATH}>/checkout_guia</a>.</li>
                <li>The future <strong>Soluciones DPaP</strong> line, meant to accompany each growing stage when it is available.</li>
              </ul>
              <p>Prices, contents, and opening dates are published on the site. We may update the presentation of each product to keep the information clear and current.</p>
            </section>
            <section>
              <h2>3. Intellectual property</h2>
              <p>All content of <strong>Del Patio al Plato</strong> — including texts, videos, guides, illustrations, photographs, logos, and trademarks — is the exclusive property of <strong>Del Patio al Plato</strong> or is used with authorization.</p>
              <p>When you acquire the course or the guide, you receive a personal-use license. You may consult the material for your own learning. Redistribution, resale, publication, mass lending, or any commercial use of the content without written authorization is prohibited.</p>
            </section>
            <section>
              <h2>4. Payment and refund policy</h2>
              <p>Payments are made in the amounts published at the time of enrollment. Keep your receipt and the email you registered with.</p>
              <h3>Digital course My first home garden</h3>
              <p>For the digital course <strong>My first home garden</strong>, purchased at <a href={CHECKOUT_COURSE_PATH}>/checkout_curso</a>, a satisfaction guarantee of <strong>30 calendar days</strong> applies from the purchase. This guarantee applies <strong>only when the buyer shows they completed the course's Essential Path (its 62 essential videos; the 30 complementary videos are optional)</strong> and requests the refund by writing to <a href="mailto:info@delpatioalplato.com"><strong>info@delpatioalplato.com</strong></a>.</p>
              <h3>Digital guide Your First Harvest</h3>
              <p>The digital guide <strong>Your First Harvest</strong>, purchased at <a href={CHECKOUT_GUIDE_PATH}>/checkout_guia</a>, is a <strong>downloadable digital product with immediate delivery</strong>. Because of that nature, <strong>all sales are final and non-refundable</strong> once the file is delivered.</p>
            </section>
            <section>
              <h2>5. Educational scope and responsibility</h2>
              <p>The content of <strong>Del Patio al Plato</strong> is educational and oriented to domestic urban gardens. We share steps, timing, and care so you can move at your pace at home.</p>
              <p>Results vary with climate, watering, available light, and each person’s care. The material does not replace specialized professional advice when your crop, health, or installation requires it. You decide how to apply what you learned in your space.</p>
            </section>
            <section>
              <h2>6. Protection of personal data</h2>
              <p>The handling of your personal data is explained in our <a href="#aviso-de-privacidad" data-privacy><strong>Privacy Notice</strong></a>. There you will find what data we collect, why we use it, and how we care for it.</p>
              <p>To exercise your rights of access, correction, cancellation, or objection (ARCO), write to <a href="mailto:info@delpatioalplato.com"><strong>info@delpatioalplato.com</strong></a>. Include your name, the email you registered with, and the right you wish to exercise.</p>
            </section>
            <section>
              <h2>7. Changes to the terms and applicable law</h2>
              <p>We may update these terms to reflect changes on the site, in the products, or in applicable rules. The current version will always be the one published at <a href="/terminos_de_uso"><strong>/terminos_de_uso</strong></a>.</p>
              <p>These Terms and Conditions of Use are governed by the federal laws of the United Mexican States. For any clarification, write to us at <a href="mailto:info@delpatioalplato.com"><strong>info@delpatioalplato.com</strong></a>.</p>
            </section>
          </>
        ) : (
          <>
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
              <p>Para el curso digital <strong>Mi primer huerto en casa</strong>, contratado en <a href={CHECKOUT_COURSE_PATH}>/checkout_curso</a>, aplica una garantía de satisfacción de <strong>30 días naturales</strong> a partir de la compra. Esta garantía es aplicable <strong>únicamente cuando el comprador acredite haber completado la Ruta esencial del curso (sus 62 videos esenciales; los 30 videos complementarios son opcionales)</strong> y solicite el reembolso escribiendo a <a href="mailto:info@delpatioalplato.com"><strong>info@delpatioalplato.com</strong></a>.</p>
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
          </>
        )}
      </article>
    </main>

    <SiteFooter links={footer} topHref="#contenido" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}
