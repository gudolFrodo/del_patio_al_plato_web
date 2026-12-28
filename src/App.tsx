import { type ReactNode } from "react";
import { ArrowRight, Sprout, Leaf, Sun, Heart, Users, ShoppingBag, Droplets, Check, Plus, Minus, BookOpen } from "lucide-react";
import { COURSE_URL } from "@/lib/course-link";
import { isCourseCheckoutPath, isCoursePath, isGuideCheckoutPath } from "@/lib/routes";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { HarvestRotator } from "@/components/HarvestRotator";
import { HeroLeaf, Imagotipo } from "@/components/BrandMarks";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WaitlistForm } from "@/components/WaitlistForm";
import { usePageChrome } from "@/hooks/usePageChrome";
import CheckoutPage from "@/pages/CheckoutPage";
import CoursePage from "@/pages/CoursePage";

const pillars = [
  { icon: Sprout, title: "Autosuficiencia alimenticia", text: <>Cultiva <b>una parte de lo que comes</b> y gana autonomía.</> },
  { icon: Heart, title: "El valor, más allá del precio", text: <>Descubre <b>lo que vale un alimento</b> al verlo crecer.</> },
  { icon: Sun, title: "Volver a la naturaleza", text: <>Reconecta con <b>las plantas y sus ciclos vivos</b>.</> },
  { icon: Leaf, title: "Más sano. Más rico. Más real.", text: <>Sabor recién cosechado, <b>sin químicos innecesarios</b>.</> },
  { icon: Users, title: "Una comunidad que cultiva", text: <><b>Nadie aprende a solas:</b> comparte semillas y cosechas.</> },
];

const kits = [
  { icon: Sprout, level: "Nivel 1 · Para empezar", title: "Kit inicial", text: <>Germinados y microgreens: <b>charolas, frasco con tapa de malla y semillas sin tratamiento</b> para tus primeras cosechas.</> },
  { icon: ShoppingBag, level: "Nivel 2 · Para seguir creciendo", title: "Kit de insumos", text: <><b>Fibra de coco, agrolita y cajón estándar de 60×60 cm</b>, más recargas de semillas y sustratos.</> },
  { icon: Droplets, level: "Nivel 3 · Para dar el siguiente paso", title: "Kit de automatización / riego", text: <><b>Riego por goteo o automatización básica e iluminación</b>, para cuando ya tengas práctica.</> },
];

const steps = [
  { title: "Mira tu espacio.", text: <>Descubre qué puedes sembrar con la luz que tienes, en tu balcón, patio, azotea o ventana.</> },
  { title: "Empieza pequeño.", text: <>Tus primeras cosechas salen de un frasco o una charola, <b>con lo que ya tienes en casa</b>.</> },
  { title: "Sigue el orden.", text: <>Videos cortos y animados, de <b>3 a 8 minutos</b>, en 13 módulos, y <b>una revisión breve al día</b> para cuidar lo que crece.</> },
  { title: "Cosecha y crece.", text: <>Cada cultivo tiene su tiempo; aquí te lo decimos claro. Después, si quieres, pasas a la maceta o al cajón.</> },
];

const courseChecks = [
  <><b>Desde cero</b>, aunque nunca hayas sembrado.</>,
  <>Para <b>balcón, patio, azotea</b> o interior.</>,
  <>Primero la <b>opción casera</b>; después, si quieres, nuestras soluciones.</>,
  <>De la <b>primera pregunta</b> a la <b>primera cosecha</b>.</>,
];

const courseIncludes = [
  <><b>92 videos animados</b> de <b>3–8 min</b> en 13 módulos, desde cero.</>,
  <><b>Tu primera cosecha en 5–7 días</b>, con germinados en frasco.</>,
  <><b>20 infografías «Hazlo tú» + 1 guía de bono</b> y el calendario de siembra para México.</>,
  <><b>Plano del cajón de 60×60 cm</b> para balcón, patio o azotea.</>,
  <><b>Guía de mitos vs. buenas prácticas.</b></>,
  <><b>Repasos prácticos, 13 insignias de avance y certificado.</b></>,
  <><b>Comunidad</b> para compartir tus cosechas.</>,
];

const deliverables = ["Acceso de por vida", "Garantía de 30 días", "A tu ritmo, en tu espacio", "Sin kit obligatorio"];

const faqs: { q: string; a: ReactNode; safety?: boolean }[] = [
  { q: "1. ¿Necesito comprar un kit?", a: <>No. Primero aprendes <b>con lo que ya tienes en casa</b>. Si más adelante quieres ahorrarte vueltas, <span className="brand-name">Del Patio al Plato</span> Soluciones tendrá opciones listas, pero <b>nunca es obligatorio</b>.</> },
  { q: "2. ¿Necesito mucho espacio?", a: <>Tampoco. Puedes empezar en <b>un balcón, un patio, una azotea o la ventana de tu cocina</b>.</> },
  { q: "3. ¿Cuánto tiempo me toma al día?", a: <>Con <b>una revisión breve al día</b> basta. Cada video dura entre <b>3 y 8 minutos</b>, así que avanzas <b>a tu propio ritmo</b>.</> },
  { q: "4. ¿En cuánto tiempo veo mi primera cosecha?", a: <>Depende del cultivo: <b>germinados en frasco, 5–7 días</b> · <b>microgreens, 7–14 días</b> · <b>cilantro, 21–28 días</b>.</>, safety: true },
  { q: "5. ¿Qué hacen con mis datos si pido mi Acceso fundador?", a: <>Los usamos <b>solo para avisarte</b> cuando abra el curso y cuando llegue <span className="brand-name">Del Patio al Plato</span> Soluciones. <b>Nada de spam</b> ni de compartir tus datos. Más en nuestro <a href="#aviso-de-privacidad" data-privacy>Aviso de privacidad</a>.</> },
];

const HOME_NAV = [
  { href: "#historia", label: "Historia" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#curso", label: "Curso" },
  { href: "#soluciones", label: "Soluciones" },
  { href: "#preguntas", label: "Preguntas" },
  { href: "#acceso-fundador", label: "Acceso fundador", cta: true },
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
          <p className="hero-eyebrow"><span className="hero-eyebrow-dash" aria-hidden="true" /><span><em>Pequeños Espacios,</em> <strong>Grandes Raíces</strong></span><HeroLeaf /></p>
          <h1 className="hero-title"><span className="hero-brand">Del Patio al Plato</span><span className="hero-huertos">Huertos Urbanos</span></h1>
          <p className="hero-lead">Tu comida puede empezar mucho más cerca de ti.</p>
          <p className="hero-description">Cultiva en casa una parte de lo que comes, aunque tengas poco espacio. En un balcón, patio, azotea o la ventana de tu cocina — paso a paso, en videos cortos y animados.</p>
          <div className="hero-actions">
            <a className="button hero-primary" href="#curso">Ir al curso <ArrowRight size={18} /></a>
            <a className="button secondary-button" href="#acceso-fundador">Acceso fundador</a>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-arch">
            <span className="arch-line" /><span className="art-sun" />
            <div className="hero-logo-panel"><Imagotipo className="hero-logo" eager /><span className="logo-caption"><span className="cap-full">HUERTOS URBANOS &amp; MOMENTOS VERDES</span><span className="cap-tight">HUERTOS URBANOS</span></span></div>
          </div>
        </div>
      </section>

      <div className="manifesto-strip"><span>Menos distancia entre la tierra y tu plato.</span><span className="strip-dot">✦</span><span>La vida se cultiva.</span><span className="strip-dot">✦</span><span>Más vida en lo cotidiano.</span></div>

      <section id="acceso-fundador" className="waitlist-section">
        <div className="wrap waitlist-grid">
          <div className="waitlist-copy reveal">
            <p className="eyebrow">Crezcamos juntos</p>
            <h2>Tu próximo comienzo<br />puede ser <em>una semilla.</em></h2>
            <p>Estamos echando raíces. Déjanos tu <b>nombre</b> y tu <b>correo</b> y te avisamos cuando abra el curso y cuando llegue <span className="brand-name">Del Patio al Plato</span> Soluciones.</p>
            <ul className="waitlist-points"><li><i /><span><b>A tu ritmo.</b> En tu espacio.</span></li><li><i /><span>Con la naturaleza de tu lado.</span></li></ul>
          </div>
          <div className="form-panel reveal">
            <WaitlistForm />
          </div>
        </div>
      </section>

      <section className="ebook-section wrap" id="ebook">
        <div className="ebook-panel reveal">
          <div className="ebook-copy">
            <p className="eyebrow">Ebook · Lectura a tu ritmo</p>
            <h2>Tu primer brote</h2>
            <p className="ebook-lead">Una guía digital para quien quiere empezar a leer con calma y cultivar en casa <b>una parte de lo que comes</b>.</p>
            <p className="ebook-description">Si prefieres avanzar a tu propio ritmo, esta guía práctica te acompaña paso a paso: germinados en frasco, microgreens y el cuidado sencillo de lo que siembras, aunque tengas poco espacio. En un balcón, un patio, una azotea o la ventana de tu cocina.</p>
            <ul className="ebook-points">
              <li><i aria-hidden="true" /> Paso a paso, con ilustraciones claras</li>
              <li><i aria-hidden="true" /> Primero la opción casera: frasco, charola o maceta</li>
              <li><i aria-hidden="true" /> Tiempos reales de cada cultivo</li>
            </ul>
            <a className="button ebook-button" href="/tu_primer_brote">Conocer la guía <ArrowRight size={18} /></a>
          </div>
          <div className="ebook-cover" aria-hidden="true">
            <span className="ebook-cover-kicker">Ebook</span>
            <p className="ebook-cover-title">Tu primer brote</p>
            <p className="ebook-cover-sub">Una guía para empezar en casa</p>
            <Imagotipo className="ebook-cover-logo" />
            <span className="ebook-cover-foot">DEL PATIO AL PLATO</span>
            <BookOpen className="ebook-cover-icon" size={22} strokeWidth={1.6} />
          </div>
        </div>
      </section>

      <section id="historia" className="story-section section-space">
        <div className="wrap">
          <div className="story-heading reveal">
            <div className="story-copy">
              <p className="eyebrow">Nuestra historia</p>
              <h2>Cultiva tu propia<br /><em>comida en casa.</em></h2>
              <div className="story-intro">
                <p className="story-lead"><b>Todo empezó con una maceta, un poco de tierra y la sorpresa de cortar algo que tú mismo viste crecer.</b></p>
                <p>En <b>Del Patio al Plato</b> descubrimos que no hace falta un rancho ni un jardín enorme para cambiar cómo vives tu comida. Basta un rincón con luz, una semilla y unos minutos al día para bajar el ritmo, meter las manos a la tierra y volver a sentir orgullo de lo que llega a tu mesa.</p>
                <p>Pasamos por lo mismo que casi todos al empezar: consejos hechos para otros climas, plantas que se secan sin explicación y la idea de que cultivar en casa es solo para expertos. Por eso reunimos años de prueba, error y cosechas reales para volverlo algo claro, alcanzable y disfrutable desde el primer brote.</p>
                <p>No se trata de producirlo todo ni de hacerlo perfecto. Se trata de <b>sembrar algo tuyo</b>, saborear la diferencia de lo recién cortado y llevar, a tu ritmo, un pedacito de vida del patio al plato.</p>
              </div>
            </div>
            <Photo className="story-photo" name="foto_real_chiles_colores" alt="Chiles de colores rojo, amarillo y verde creciendo en un cajón de cultivo" width={438} height={554} />
          </div>
          <p className="pillars-badge">Los 5 pilares de Del Patio al Plato</p>
          <div className="pillars">{pillars.map(({ icon: Icon, title, text }, i) => <article className="pillar reveal" style={{ transitionDelay: `${i * 70}ms` }} key={title}><div className="pillar-top"><span className="pillar-icon"><Icon size={24} strokeWidth={1.5} /></span><span className="pillar-num">0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
          <p className="story-closing">Una semilla pequeña. Una manera distinta de vivir. <Sprout size={22} strokeWidth={1.3} /></p>
        </div>
      </section>

      <section className="method-section wrap" id="como-funciona">
        <div className="method-panel reveal">
          <p className="method-support">Cultiva tus propios alimentos en espacios pequeños, <b>sin miedo</b>.</p>
          <div className="method-head">
            <div className="method-head-copy">
              <p className="eyebrow">Cómo funciona</p>
              <h2>Así funciona el método: <em>4 pasos sencillos</em></h2>
              <p className="method-quote">«Un camino ordenado, no videos sueltos.»</p>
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
            <p className="course-lead">Un curso <b>100% animado</b>, visual y paso a paso desde cero, para cultivar <b>sin miedo</b> y aunque tengas poco espacio. Videos cortos, de <b>3 a 8 minutos</b>, para avanzar <b>a tu ritmo</b>.</p>
            <ul className="course-checks">{courseChecks.map((c, i) => <li key={i}><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{c}</span></li>)}</ul>
            <p className="course-path">Un camino ordenado, no videos sueltos.</p>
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
            <p className="course-dest">Mientras abre el curso, pide tu Acceso fundador y te avisamos.</p>
            <a className="course-founder" href="#acceso-fundador">Acceso fundador <ArrowRight size={14} /></a>
          </div>
        </div>
      </section>

      <section className="faq-section section-space wrap" id="preguntas">
        <div className="faq-grid">
          <div className="faq-head reveal"><p className="eyebrow">Preguntas frecuentes</p><h2>Resolvemos tus<br />dudas, <em>paso a paso</em></h2></div>
          <div className="faq-list">{faqs.map((f, i) => <details className="faq reveal" key={f.q} open={i === 0}><summary><span>{f.q}</span><span className="faq-icon" aria-hidden="true"><Plus className="ico-plus" size={16} /><Minus className="ico-minus" size={16} /></span></summary><div className="faq-body"><p>{f.a}</p>{f.safety ? <p className="faq-safety"><b>Nota de seguridad:</b> antes de comer germinados crudos, lávalos y enjuágalos con agua limpia; usa siempre semillas para germinar y agua potable, y consúmelos frescos.</p> : null}</div></details>)}</div>
        </div>
      </section>

      <section className="store-section section-space wrap" id="soluciones">
        <div className="store-head reveal">
          <div>
            <p className="eyebrow"><span className="brand-name">Del Patio al Plato</span> Soluciones</p>
            <h2><span className="brand-name">Del Patio al Plato</span> Soluciones <span className="coming-tag"><span /> Próximamente</span></h2>
            <p className="section-description">Primero aprendes a hacerlo <b>con lo que ya tienes en casa</b>: un frasco, una charola, una maceta. Y cuando quieras <b>ahorrarte vueltas</b>, <span className="brand-name">Del Patio al Plato</span> te soluciona lo esencial para cada etapa. <b>Sin obligaciones.</b></p>
          </div>
          <div className="store-photos">
            <Photo name="foto_real_cajones_madera" alt="Tres cajones de cultivo de madera con repisa integrada en un patio" width={566} height={507} />
            <Photo name="foto_real_cajon_madera_detalle" alt="Detalle de cajón de cultivo de madera con albahaca, lechuga, frascos y recetario" width={541} height={531} />
          </div>
        </div>
        <div className="kits-grid">{kits.map(({ icon: Icon, level, title, text }, i) => <article className="kit reveal" style={{ transitionDelay: `${i * 70}ms` }} key={title}><span className="kit-icon"><Icon size={30} strokeWidth={1.4} /></span><div><p className="kit-level">{level}</p><h3>{title}</h3><p className="kit-text">{text}</p><span className="kit-soon">Próximamente</span></div></article>)}</div>
        <p className="store-closing">Menos vueltas. Más tiempo para cultivar.</p>
      </section>
    </main>

    <SiteFooter links={HOME_NAV.filter(link => !link.cta)} topHref="#inicio" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}

export default function App() {
  if (typeof window !== "undefined") {
    const path = window.location.pathname;
    if (isCoursePath(path)) return <CoursePage />;
    if (isGuideCheckoutPath(path)) return <CheckoutPage offer="guide" />;
    if (isCourseCheckoutPath(path)) return <CheckoutPage offer="course" />;
  }
  return <HomePage />;
}
