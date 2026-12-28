import { type ReactNode } from "react";
import { ArrowRight, Sprout, Leaf, Sun, Heart, Users, ShoppingBag, Droplets, Check, Plus, Minus } from "lucide-react";
import { COURSE_URL } from "@/lib/course-link";
import { BESTIA_PATH, CONTACTO_PATH, EBOOK_PATH, STORE_PATH, isBestiaPath, isContactoPath, isCourseCheckoutPath, isCoursePath, isEbookPath, isGuideCheckoutPath, isLegacyEbookPath, isStorePath, isTerminosPath } from "@/lib/routes";
import { STORE_KITS, kitHref } from "@/lib/store";
import { EbookCover } from "@/components/EbookCover";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { HarvestRotator } from "@/components/HarvestRotator";
import { HeroLeaf, Imagotipo } from "@/components/BrandMarks";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WaitlistForm } from "@/components/WaitlistForm";
import { usePageChrome } from "@/hooks/usePageChrome";
import CheckoutPage from "@/pages/CheckoutPage";
import ContactoPage from "@/pages/ContactoPage";
import CoursePage from "@/pages/CoursePage";
import EbookPage from "@/pages/EbookPage";
import LaBestiaPage from "@/pages/LaBestiaPage";
import StorePage from "@/pages/StorePage";
import TerminosPage from "@/pages/TerminosPage";

const pillars = [
  { icon: Sprout, title: "Autosuficiencia alimenticia", text: <>Cultiva <strong>una parte de lo que comes</strong> y gana autonomía.</> },
  { icon: Heart, title: "El valor, más allá del precio", text: <>Descubre <strong>lo que vale un alimento</strong> al verlo crecer.</> },
  { icon: Sun, title: "Volver a la naturaleza", text: <>Reconecta con <strong>las plantas y sus ciclos vivos</strong>.</> },
  { icon: Leaf, title: "Más sano. Más rico. Más real.", text: <>Sabor recién cosechado, <strong>sin químicos innecesarios</strong>.</> },
  { icon: Users, title: "Una comunidad que cultiva", text: <><strong>Nadie aprende a solas:</strong> comparte semillas y cosechas.</> },
];

const KIT_ICONS = [Sprout, ShoppingBag, Droplets] as const;
const kits = STORE_KITS.map((kit, i) => ({
  icon: KIT_ICONS[i],
  level: `${kit.level} · ${kit.space}`,
  title: kit.space,
  text: kit.blurb,
  href: kitHref(kit.anchor),
}));

const steps = [
  { title: "Mira tu espacio.", text: <>Descubre qué puedes sembrar con la <strong>luz que tienes</strong>, en tu balcón, patio, azotea o ventana.</> },
  { title: "Empieza pequeño.", text: <>Tus primeras cosechas salen de un frasco o una charola, <strong>con lo que ya tienes en casa</strong>.</> },
  { title: "Sigue el orden.", text: <><strong>Videos cortos</strong> y animados, en 13 módulos, y <strong>una revisión breve al día</strong> para cuidar lo que crece.</> },
  { title: "Cosecha y crece.", text: <>Cada cultivo tiene <strong>su tiempo</strong>; aquí te lo decimos claro. Después, si quieres, pasas a la maceta o al cajón.</> },
];

const courseChecks = [
  <><strong>Desde cero</strong>, aunque nunca hayas sembrado.</>,
  <>Para <strong>balcón, patio, azotea</strong> o interior.</>,
  <>Primero la <strong>opción casera</strong>; después, si quieres, nuestras soluciones.</>,
  <>De la <strong>primera pregunta</strong> a la <strong>primera cosecha</strong>.</>,
];

const courseIncludes = [
  <><strong>92 videos animados cortos</strong> en 13 módulos, desde cero.</>,
  <><strong>Tu primera cosecha en 5–7 días</strong>, con germinados en frasco.</>,
  <><strong>20 infografías «Hazlo tú» + 1 guía extra</strong> y el calendario de siembra para México.</>,
  <><strong>Plano del cajón de 60×60 cm</strong> para balcón, patio o azotea.</>,
  <><strong>Guía de mitos vs. buenas prácticas.</strong></>,
  <><strong>Repasos prácticos, 13 insignias de avance y certificado.</strong></>,
  <><strong>Comunidad</strong> para compartir tus cosechas.</>,
];

const deliverables = ["Acceso de por vida", "Garantía de 30 días", "A tu ritmo, en tu espacio", "Sin kit obligatorio"];

const faqs: { q: string; a: ReactNode; safety?: boolean }[] = [
  { q: "1. ¿Necesito mucho espacio?", a: <>Puedes empezar en <strong>un balcón, un patio, una azotea o la ventana de tu cocina</strong>. Observa cuántas horas de luz recibe ese rincón: con esa pista eliges mejor qué sembrar primero. El camino está pensado para <strong>espacios reales de casa</strong>, con un frasco, una charola, una maceta o un cajón pequeño, y avanzas con calma donde ya vives.</> },
  { q: "2. ¿Cuánto tiempo me toma al día?", a: <>Con <strong>una revisión breve al día</strong> basta para acompañar lo que crece: miras humedad, luz y el avance de tus plantas. Cada video es <strong>corto</strong>, así que lo ves cuando te acomode y lo retomas cuando lo necesites. Avanzas <strong>a tu propio ritmo</strong>, en tu espacio y con tu agenda, y esa revisión diaria te ayuda a cuidar lo sembrado con calma.</> },
  { q: "3. ¿En cuánto tiempo veo mi primera cosecha?", a: <>El tiempo de tu primera cosecha depende del <strong>cultivo</strong>, de tu <strong>clima o zona</strong> y de la <strong>luz que recibe tu espacio</strong>. En el tablero de tiempos verás ejemplos reales: <strong>germinados en frasco, 5 a 12 días</strong>; <strong>microgreens, 8 a 16 días</strong>; <strong>cilantro, 21 a 28 días</strong>. Las hortalizas de fruto como <strong>calabacita, pepino o jitomate</strong> toman un poco más, alrededor de <strong>50 a 90 días</strong> según el clima y la luz. Por eso en el curso combinas cultivos rápidos con los de ciclo largo: empiezas a cosechar desde los primeros días mientras lo demás crece. <a href="#tiempos-cosecha">Consulta el tablero de tiempos por cultivo ↑</a></>, safety: true },
  { q: "4. ¿Necesito comprar un kit?", a: <>Primero aprendes <strong>con lo que ya tienes en casa</strong>: un frasco, una charola o una maceta. Así empiezas hoy, con materiales sencillos y pasos claros para ver crecer tus primeras siembras. Si más adelante quieres ahorrarte vueltas, visita <a href="/soluciones_dpap"><strong>Soluciones DPaP</strong></a>; el kit es <strong>opcional</strong> y tú eliges cuándo dar ese paso.</> },
  { q: "5. ¿Qué hacen con mis datos si me uno a los DelPatieros?", a: <>En <strong>Del Patio al Plato</strong> sabemos lo valiosa que es tu privacidad, por eso <strong>cuidamos y respetamos tus datos</strong>. Usamos tu correo para compartirte <strong>novedades, recursos útiles y avisos de nuestra comunidad</strong>, con <strong>baja en un solo clic</strong> cuando quieras. Más detalles en nuestro <a href="#aviso-de-privacidad" data-privacy><strong>Aviso de privacidad</strong></a>.</> },
];

const HOME_NAV = [
  { href: "#historia", label: "Historia" },
  { href: "#como-funciona", label: "Cómo funciona" },
  {
    href: "#soluciones",
    label: "Soluciones DPaP",
    children: [
      { href: "/mi_primer_huerto", label: "Curso: Mi primer huerto en casa" },
      { href: "/tu_primera_cosecha", label: "Ebook: Tu Primera Cosecha" },
      { href: STORE_PATH, label: "Tienda de insumos", subtitle: "Productos físicos e insumos" },
    ],
  },
  { href: "#preguntas", label: "FAQ" },
  { href: CONTACTO_PATH, label: "Contacto" },
  { href: "#acceso-fundador", label: "DelPatieros", cta: true },
];

const HOME_FOOTER = [
  { href: "#historia", label: "Historia" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#curso", label: "Curso" },
  { href: STORE_PATH, label: "Soluciones DPaP" },
  { href: "#preguntas", label: "FAQ" },
];

function Photo({ name, alt, className = "", eager = false, width, height }: { name: string; alt: string; className?: string; eager?: boolean; width: number; height: number }) {
  return (
    <picture className={className}>
      <source srcSet={`/fotos/${name}.webp`} type="image/webp" />
      <img src={`/fotos/${name}.jpg`} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : "auto"} />
    </picture>
  );
}

function HomePage() {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();
  const courseHref = COURSE_URL.trim() || "/mi_primer_huerto";

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <SiteHeader
      compact={compact}
      introVisible={introVisible}
      menuOpen={menuOpen}
      onToggleMenu={() => setMenuOpen(v => !v)}
      onCloseMenu={() => setMenuOpen(false)}
      brandHref="#inicio"
      links={HOME_NAV}
    />

    <main id="contenido">
      <section className="hero wrap hero-enter" id="inicio">
        <div className="hero-copy">
          <h1 className="hero-title hero-brand-line"><span className="hero-brand">Del Patio al Plato</span><span className="hero-brand-sep" aria-hidden="true"> · </span><span className="hero-huertos">Huertos Urbanos</span></h1>
          <p className="hero-eyebrow"><span className="hero-eyebrow-dash" aria-hidden="true" /><span><em>Pequeños Espacios,</em> <strong>Grandes Sabores</strong></span><HeroLeaf /></p>
          <p className="hero-lead">Tu comida puede empezar mucho más cerca de ti.</p>
          <p className="hero-description">Cultiva en casa <strong>una parte de lo que comes</strong>, aunque tengas <strong>poco espacio</strong>. En un <strong>balcón, patio, azotea</strong> o la ventana de tu cocina — paso a paso, en <strong>videos cortos y animados</strong>.</p>
          <div className="hero-actions">
            <a className="button hero-primary" href="#curso">Ir al curso <ArrowRight size={18} /></a>
            <a className="button secondary-button" href="#acceso-fundador">DelPatieros</a>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-arch">
            <span className="arch-line" /><span className="art-sun" />
            <div className="hero-logo-panel"><Imagotipo className="hero-logo" eager /><span className="logo-caption"><span className="cap-full">HUERTOS URBANOS <span className="logo-amp">&amp;</span> MOMENTOS VERDES</span><span className="cap-tight">HUERTOS URBANOS</span></span></div>
          </div>
        </div>
      </section>

      <div className="acceso-landing" id="acceso-fundador">
        <div className="manifesto-strip"><span>Menos distancia entre un huerto y tu plato.</span><span className="strip-dot">✦</span><span>La vida se cultiva.</span><span className="strip-dot">✦</span><span>Más vida en lo cotidiano.</span></div>

        <section className="waitlist-section">
          <div className="wrap">
            <div className="waitlist-intro reveal">
              <h2 className="waitlist-heading">DelPatieros</h2>
            </div>
            <div className="waitlist-grid">
              <div className="waitlist-copy reveal">
                <p className="eyebrow">Crezcamos juntos</p>
                <p>Estamos echando raíces con el curso y <strong>Soluciones DPaP</strong>. Súmate a nuestra comunidad de <strong>DelPatieros</strong> y te avisamos en cuanto todo esté listo para ti.</p>
                <ul className="waitlist-points"><li><i /><span><strong>A tu ritmo.</strong> En tu espacio.</span></li><li><i /><span>Con la naturaleza de tu lado.</span></li></ul>
              </div>
              <div className="form-panel reveal">
                <WaitlistForm
                  heading="Acompáñanos desde el inicio"
                  subtitle="Te escribimos solo cuando abramos puertas y cuando llegue Soluciones DPaP."
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="ebook-section wrap" id="ebook">
        <div className="ebook-panel reveal">
          <div className="ebook-copy">
            <p className="eyebrow ebook-series-line">Ebook · Tu huerto, tu ritmo</p>
            <h2>Tu Primera Cosecha</h2>
            <p className="ebook-lead">Una guía digital para quien quiere empezar a leer con calma y cultivar en casa <strong>una parte de lo que comes</strong>.</p>
            <p className="ebook-description">Si prefieres avanzar a tu propio ritmo, esta guía práctica te acompaña <strong>paso a paso</strong>: germinados en frasco, microgreens y el cuidado sencillo de lo que siembras, aunque tengas poco espacio. En un balcón, un patio, una azotea o la ventana de tu cocina.</p>
            <ul className="ebook-points">
              <li><i aria-hidden="true" /> Paso a paso, con ilustraciones claras</li>
              <li><i aria-hidden="true" /> Primero la opción casera: frasco, charola o maceta</li>
              <li><i aria-hidden="true" /> Tiempos reales de cada cultivo</li>
            </ul>
            <a className="button ebook-button" href={EBOOK_PATH}>Conocer la guía <ArrowRight size={18} /></a>
          </div>
          <EbookCover href={EBOOK_PATH} />
        </div>
      </section>

      <section id="historia" className="story-section section-space">
        <div className="wrap">
          <div className="story-heading reveal">
            <div className="story-copy">
              <p className="eyebrow story-eyebrow">Nuestra historia</p>
              <h2>Todo empezó con una maceta en casa.</h2>
              <div className="story-intro">
                <p className="story-lead"><strong>Todo empezó con una maceta, un poco de tierra y la sorpresa de cortar algo que tú mismo viste crecer.</strong></p>
                <p>En <strong>Del Patio al Plato</strong> descubrimos que no hace falta un rancho ni un jardín enorme para cambiar cómo vives tu comida. Basta un <strong>rincón con luz</strong>, una semilla y unos minutos al día para bajar el ritmo, meter las manos a la tierra y volver a sentir <strong>orgullo de lo que llega a tu mesa</strong>.</p>
                <p>Pasamos por lo mismo que casi todos al empezar: consejos hechos para otros climas, plantas que se secan sin explicación y la idea de que cultivar en casa es solo para expertos. Por eso reunimos años de <strong>prueba, error y cosechas reales</strong> para volverlo algo claro, alcanzable y disfrutable desde el primer brote.</p>
                <p>No se trata de producirlo todo ni de hacerlo perfecto. Se trata de <strong>sembrar algo tuyo</strong>, saborear la diferencia de lo recién cortado y llevar, a tu ritmo, un pedacito de vida <strong>del patio al plato</strong>. Así, con calma, vamos tejiendo nuestra comunidad de <strong>DelPatieros</strong>: quienes cultivan en casa, se acompañan y celebran cada cosecha.</p>
              </div>
            </div>
            <Photo className="story-photo" name="foto_real_chiles_colores" alt="Chiles de colores rojo, amarillo y verde creciendo en un cajón de cultivo" width={438} height={554} />
          </div>
          <p className="pillars-badge">Los 5 pilares de Del Patio al Plato</p>
          <div className="pillars">{pillars.map(({ icon: Icon, title, text }, i) => <article className="pillar reveal" style={{ transitionDelay: `${i * 70}ms` }} key={title}><div className="pillar-top"><span className="pillar-icon"><Icon size={24} strokeWidth={1.5} /></span><span className="pillar-num">0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
          <p className="story-closing">Una semilla pequeña. Una manera distinta de vivir. <Sprout size={22} strokeWidth={1.3} /></p>
          <p className="story-more">
            <a href={BESTIA_PATH}>Conocer más <ArrowRight size={16} /></a>
          </p>
        </div>
      </section>

      <section className="method-section wrap" id="como-funciona">
        <div className="method-panel reveal">
          <p className="method-support">Cultiva tus propios alimentos en espacios pequeños.</p>
          <p className="method-seed">Tu próximo comienzo puede ser <em>una semilla.</em></p>
          <div className="method-head">
            <div className="method-head-copy">
              <p className="eyebrow">Cómo funciona</p>
              <h2>Así funciona el método: <span className="method-steps-inline">Cuatro pasos sencillos</span></h2>
              <p className="method-quote">Un camino ordenado para acompañarte desde tu primera semilla hasta tu primera cosecha.</p>
            </div>
            <figure className="method-progression"><Photo name="foto_real_maduracion_jitomates" alt="Evolución real de maduración de jitomates cosechados en casa: de verde a rojo maduro" width={547} height={302} /></figure>
          </div>
          <ol className="steps">{steps.map((s, i) => <li key={s.title}><span className="step-num">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
          <HarvestRotator />
        </div>
      </section>

      <section className="course-section wrap" id="curso">
        <div className="course-panel reveal">
          <div className="course-copy">
            <p className="eyebrow">El curso · Aprender haciendo</p>
            <h2>Curso «Del Patio al Plato»:<br /><em>paso a paso y en animación</em></h2>
            <p className="course-lead">Un curso <strong>100% animado</strong>, visual y paso a paso desde cero, para cultivar <strong>sin miedo</strong> y aunque tengas poco espacio. <strong>Videos cortos</strong>, para avanzar <strong>a tu ritmo</strong>.</p>
            <ul className="course-checks">{courseChecks.map((c, i) => <li key={i}><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{c}</span></li>)}</ul>
            <p className="course-path">Un camino ordenado para acompañarte desde tu primera semilla hasta tu primera cosecha.</p>
            <p className="includes-label">Lo que incluye</p>
            <ul className="course-includes">{courseIncludes.map((c, i) => <li key={i}>{c}</li>)}</ul>
          </div>
          <div className="course-cta">
            <p className="course-kicker">Acceso al curso</p>
            <p className="course-title">Empieza hoy</p>
            <p className="course-sub">A tu ritmo. En tu espacio.</p>
            <p className="diff-label">Lo que te llevas</p>
            <ul className="deliverables">{deliverables.map(d => <li key={d}><span className="check-dot orange"><Check size={12} strokeWidth={3} /></span>{d}</li>)}</ul>
            <a className="button primary-button course-link" href={courseHref}>Ir al curso <ArrowRight size={18} /></a>
            <p className="course-dest">Únete a los DelPatieros. Te avisamos en cuanto esté listo para ti.</p>
            <a className="course-founder" href="#acceso-fundador">DelPatieros <ArrowRight size={14} /></a>
          </div>
        </div>
      </section>

      <section className="faq-section section-space wrap" id="preguntas">
        <div className="faq-grid">
          <div className="faq-head reveal"><p className="eyebrow">Preguntas frecuentes</p><h2>Resolvemos tus<br />dudas, <em>paso a paso</em></h2></div>
          <div className="faq-list">{faqs.map((f, i) => <details className="faq reveal" key={f.q} open={i === 0}><summary><span>{f.q}</span><span className="faq-icon" aria-hidden="true"><Plus className="ico-plus" size={16} /><Minus className="ico-minus" size={16} /></span></summary><div className="faq-body"><p>{f.a}</p>{f.safety ? <p className="faq-safety"><strong>Nota de seguridad:</strong> antes de comer germinados crudos, lávalos y enjuágalos con agua limpia; usa siempre semillas para germinar y agua potable, y consúmelos frescos.</p> : null}</div></details>)}</div>
        </div>
      </section>

      <section className="store-section section-space wrap" id="soluciones">
        <div className="store-head reveal">
          <div>
            <p className="eyebrow">Soluciones DPaP</p>
            <h2>Soluciones DPaP</h2>
            <p className="section-description">Primero aprendes a hacerlo <strong>con lo que ya tienes en casa</strong>: un frasco, una charola, una maceta. Y cuando quieras <strong>ahorrarte vueltas</strong>, <span className="brand-name">Del Patio al Plato</span> te soluciona lo esencial para cada etapa.</p>
            <a className="button forest-button store-shop-link" href={STORE_PATH}>Ver Tienda <ArrowRight size={18} /></a>
          </div>
          <div className="store-photos">
            <Photo name="foto_real_cajones_madera" alt="Tres cajones de cultivo de madera con repisa integrada en un patio" width={566} height={507} />
            <Photo name="foto_real_cajon_madera_detalle" alt="Detalle de cajón de cultivo de madera con albahaca, lechuga, frascos y recetario" width={541} height={531} />
          </div>
        </div>
        <div className="kits-grid">{kits.map(({ icon: Icon, level, title, text, href }, i) => <article className="kit reveal" style={{ transitionDelay: `${i * 70}ms` }} key={title}><span className="kit-icon"><Icon size={30} strokeWidth={1.4} /></span><div><p className="kit-level">{level}</p><h3>{title}</h3><p className="kit-text">{text}</p><a className="button forest-button kit-view" href={href}>Ver Kit</a></div></article>)}</div>
        <p className="store-closing">Menos vueltas. Más tiempo para cultivar.</p>
      </section>
    </main>

    <SiteFooter links={HOME_FOOTER} topHref="#inicio" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}

export default function App() {
  if (typeof window !== "undefined") {
    const path = window.location.pathname;
    if (isCoursePath(path)) return <CoursePage />;
    if (isStorePath(path)) return <StorePage />;
    if (isBestiaPath(path)) return <LaBestiaPage />;
    if (isContactoPath(path)) return <ContactoPage />;
    if (isTerminosPath(path)) return <TerminosPage />;
    if (isLegacyEbookPath(path)) {
      window.location.replace(`${EBOOK_PATH}${window.location.search}${window.location.hash}`);
      return null;
    }
    if (isEbookPath(path)) return <EbookPage variant="cosecha" />;
    if (isGuideCheckoutPath(path)) return <CheckoutPage offer="guide" />;
    if (isCourseCheckoutPath(path)) return <CheckoutPage offer="course" />;
  }
  return <HomePage />;
}
