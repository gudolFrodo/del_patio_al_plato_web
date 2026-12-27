import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Sprout, Leaf, Sun, Heart, Users, ShoppingBag, Droplets, Check } from "lucide-react";
import { submitWaitlist } from "@/lib/supabase_waitlist";
import { validateWaitlist } from "@/lib/waitlist";
import { getCourseHref, HOTMART_COURSE_URL } from "@/lib/course-link";

// Logos oficiales de Del Patio al Plato (DPaP_Claude › Marca › Logo).
const ISOTIPO_SRC = "/logo_dpap_isotipo.png"; // circulito de la semilla → header
const IMAGOTIPO_SRC = "/logo_dpap_imagotipo.png"; // logo completo: semilla, plato, pala, tridente y listoncito → hero y footer

const pillars = [
  { icon: Sprout, title: "Autosuficiencia alimenticia", text: <><b>Empezar con una maceta también cuenta.</b> Cultivar una parte real de tu comida es recuperar un poquito de <b>autonomía</b>, cada día.</> },
  { icon: Heart, title: "El valor, más allá del precio", text: <>Cuando acompañas <b>una semilla hasta la mesa</b>, entiendes lo que vale un alimento: el <b>tiempo</b>, el <b>cuidado</b> y todo lo que te nutre.</> },
  { icon: Sun, title: "Volver a la naturaleza", text: <><b>Poner las manos en la tierra.</b> Observar una hoja nueva. Recuperar el <b>vínculo diario</b> con las plantas y sus ciclos vivos.</> },
  { icon: Leaf, title: "Más sano. Más rico. Más real.", text: <>El sabor de lo <b>recién cosechado</b>, sin químicos innecesarios. Alimentos frescos que conoces porque <b>los viste crecer</b>.</> },
  { icon: Users, title: "Una comunidad que cultiva", text: <><b>Nadie tiene que aprender a solas.</b> Tejer <b>redes huertistas</b> para compartir semillas, cosechas y experiencias entre familias.</> },
];

const kits = [
  { icon: Sprout, level: "Nivel 1 · Para empezar", title: "Kit inicial", text: <><b>Germinados y microgreens:</b> charolas, frasco con tapa de malla y <b>semillas sin tratamiento</b> para tus primeras cosechas.</> },
  { icon: ShoppingBag, level: "Nivel 2 · Para seguir creciendo", title: "Kit de insumos", text: <><b>Fibra de coco</b>, <b>agrolita</b> y <b>cajón estándar de 60×60 cm</b>, más recargas de semillas y sustratos.</> },
  { icon: Droplets, level: "Nivel 3 · Para dar el siguiente paso", title: "Kit de automatización / hidroponía", text: <><b>Riego automatizado</b>, <b>iluminación</b> e <b>hidroponía doméstica</b> para cuando ya tengas práctica.</> },
];

const courseChecks = [
  <><b>Desde cero</b>, aunque nunca hayas sembrado.</>,
  <>Para <b>balcón, patio, azotea</b> o interior.</>,
  <>Primero la <b>opción casera</b>; luego, si quieres, tu proveedor.</>,
  <>De la <b>primera pregunta</b> a la <b>primera cosecha</b>.</>,
];

function Isotipo({ className = "" }: { className?: string }) {
  return <img className={className} src={ISOTIPO_SRC} alt="" aria-hidden="true" width="1600" height="1600" />;
}
function Imagotipo({ className = "", eager = false }: { className?: string; eager?: boolean }) {
  return <img className={className} src={IMAGOTIPO_SRC} alt="Logo oficial de Del Patio al Plato: semilla, plato, pala, tridente y listoncito" width="1600" height="1210" fetchPriority={eager ? "high" : "auto"} loading={eager ? "eager" : "lazy"} />;
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => { setReady(true); }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const cleanName = String(data.get("name") ?? "").trim();
    const cleanEmail = String(data.get("email") ?? "").trim();
    const space = String(data.get("space") ?? "").trim();
    const result = validateWaitlist(cleanName, cleanEmail);
    if (result) { setError(result); return; }
    setSending(true);
    setError("");
    const outcome = await submitWaitlist({ name: cleanName, email: cleanEmail, spaceType: space || null });
    setSending(false);
    if (outcome === "duplicate") {
      setError("¡Este correo ya está registrado en la lista de espera!");
      return;
    }
    if (outcome === "error") {
      setError("No pudimos guardar tus datos en este momento. Inténtalo de nuevo en unos minutos.");
      return;
    }
    setName(cleanName);
    setNotice("¡Listo! Ya quedaste en la lista de espera de Del Patio al Plato.");
    setSubmitted(true);
  }
  const courseHref = getCourseHref(HOTMART_COURSE_URL);
  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <header className="site-header wrap">
      <a href="#inicio" className="brand" aria-label="Del Patio al Plato, inicio"><Isotipo className="header-logo" /><span>Del Patio al Plato</span></a>
      <nav aria-label="Navegación principal"><a href="#historia">Los 5 pilares</a><a href="#tienda">Tu proveedor</a><a href="#curso">El curso</a><a href="#lista" className="nav-cta">Lista de espera</a></nav>
    </header>
    <main id="contenido">
      <section className="hero wrap" id="inicio">
        <div className="hero-copy"><div className="eyebrow"><span /> MIRA LO QUE COMES</div>
          <h1 className="hero-title-brand">Del Patio al Plato,<br /><em>huertos urbanos</em></h1>
          <p className="hero-intro"><b>Cultiva tus propios alimentos</b> en espacios pequeños, <b>sin miedo</b>.</p>
          <p className="hero-description">En un <b>balcón</b>, un <b>patio</b>, una <b>azotea</b> o dentro de tu casa. Paso a paso, con lo que tienes a la mano. <b>No importa el espacio: importa empezar.</b></p>
          <div className="hero-actions"><a className="button primary-button course-link" href={courseHref}>Ir al curso en Hotmart <ArrowRight size={18} /></a><a className="button secondary-button" href="#lista">Unirme a la lista de espera</a></div>
          <p className="hero-note"><Sprout size={16} /> Pequeños espacios. <b>Grandes raíces.</b></p>
        </div>
        <div className="hero-art"><div className="art-arch"><span className="arch-line" /><span className="art-sun" /><div className="hero-logo-panel"><Imagotipo className="hero-logo" eager /><span className="logo-caption">LA VIDA SE CULTIVA</span></div><div className="soil-lines" /></div></div>
      </section>
      <div className="manifesto-strip"><span>Menos distancia entre la tierra y tu plato.</span><span className="strip-dot">✦</span><span>Más vida en lo cotidiano.</span></div>

      <section id="historia" className="story-section section-space">
        <div className="wrap"><div className="story-heading"><div><p className="eyebrow">NUESTRA HISTORIA</p><h2>Volver a la tierra.<br /><em>Volver a nosotros.</em></h2></div><div className="story-intro"><p>Del Patio al Plato nace de una pregunta sencilla: <b>¿y si empezamos a mirar de verdad lo que comemos?</b></p><p>No se trata de hacerlo todo ni de hacerlo perfecto. Se trata de <b>sembrar algo propio</b> y descubrir lo mucho que cambia cuando lo vemos crecer.</p></div></div>
        <p className="pillars-badge">LOS 5 PILARES DE DEL PATIO AL PLATO</p>
        <div className="pillars">{pillars.map(({ icon: Icon, title, text }, i) => <article className="pillar" key={title}><div className="pillar-top"><span className="pillar-icon"><Icon size={24} strokeWidth={1.5} /></span><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
        <p className="story-closing">Una semilla pequeña. Una manera distinta de vivir. <Sprout size={22} strokeWidth={1.3} /></p></div>
      </section>

      <section className="store-section section-space wrap" id="tienda">
        <div className="store-head"><div><p className="eyebrow">ADELANTO DE LA TIENDA</p><h2>Tu proveedor <em>Del Patio al Plato</em></h2><p className="section-description">Primero aprendes a hacerlo con lo que tienes a la mano. Y si quieres <b>ahorrarte vueltas</b>, aquí tendrás <b>lo esencial</b> listo para cada etapa.</p></div><span className="coming-tag"><span /> Próximamente</span></div>
        <div className="kits-grid">{kits.map(({ icon: Icon, level, title, text }) => <article className="kit" key={title}><span className="kit-icon"><Icon size={32} strokeWidth={1.4} /></span><div><p className="kit-level">{level}</p><h3>{title}</h3><p className="kit-text">{text}</p><span className="kit-soon">Próximamente</span></div></article>)}</div>
      </section>

      <section className="course-section wrap" id="curso">
        <div className="course-panel">
          <div className="course-copy"><p className="eyebrow">EL CURSO · APRENDER HACIENDO</p><h2>Curso “Del Patio al Plato”:<br /><em>paso a paso y en animación</em></h2><p className="course-lead">Un curso <b>animado, visual y paso a paso</b> desde cero, para cultivar <b>sin miedo</b> en cualquier espacio.</p>
            <ul className="course-checks">{courseChecks.map((c, i) => <li key={i}><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{c}</span></li>)}</ul></div>
          <div className="course-cta"><p className="course-kicker">ACCESO AL CURSO</p><p className="course-title">Empieza hoy</p><p className="course-sub">A tu ritmo. En tu espacio.</p><a className="button primary-button course-link" href={courseHref}>Inscribirme en Hotmart <ArrowRight size={18} /></a><p className="course-dest">Te lleva a <span>Hotmart</span></p></div>
        </div>
      </section>

      <section id="lista" className="waitlist-section"><div className="wrap waitlist-grid"><div className="waitlist-copy"><p className="eyebrow">CREZCAMOS JUNTOS</p><h2>Tu próximo comienzo<br />puede ser <em>una semilla.</em></h2><p>Estamos echando raíces. Déjanos tu <b>nombre</b> y tu <b>correo</b> para avisarte de <b>lo que viene</b> en Del Patio al Plato.</p>
        <ul className="waitlist-points"><li><i /><span><b>A tu ritmo.</b> En tu espacio.</span></li><li><i /><span>Te avisamos del <b>curso</b> y de <b>tu proveedor</b> Del Patio al Plato.</span></li><li><i /><span>Usamos tus datos <b>solo para avisarte</b>.</span></li></ul></div>
      <div className="form-panel">{submitted ? <div className="confirmation" role="status"><span className="confirmation-icon"><Check size={28} /></span><p className="eyebrow">UN PRIMER PASO</p><h3>Gracias por acercarte, {name}.</h3><p>Qué bonito encontrar a alguien con ganas de cultivar.</p><p className="demo-note">{notice}</p><button type="button" className="text-button" onClick={() => setSubmitted(false)}>Volver al formulario <ArrowRight size={16} /></button></div> : <form onSubmit={submit} noValidate><h3>Hagamos espacio para lo que viene.</h3><p className="form-subtitle">Empieza por presentarte. Lo demás, paso a paso.</p><label htmlFor="name">Nombre</label><input id="name" name="name" autoComplete="given-name" placeholder="¿Cómo te llamas?" required /><label htmlFor="email">Correo electrónico</label><input id="email" name="email" type="email" autoComplete="email" placeholder="tu@correo.com" required /><fieldset><legend>Tipo de espacio <span>(opcional)</span></legend><div className="space-options">{["Patio", "Balcón", "Azotea", "Interior"].map(space => <label key={space}><input type="radio" name="space" value={space} /><span>{space}</span></label>)}</div></fieldset>{error && <p className="form-error" role="alert">{error}</p>}<button className="button primary-button form-submit" type="submit" disabled={!ready || sending}>{!ready ? "Preparando formulario…" : sending ? "Guardando tu lugar…" : "Quiero mi lugar en la lista"} <ArrowRight size={18} /></button><p className="demo-note">Usaremos tu nombre y correo solo para avisarte.</p></form>}</div></div></section>
    </main>
    <footer className="site-footer"><div className="wrap"><div className="footer-top"><div className="footer-brand"><span className="footer-logo-plate"><Imagotipo className="footer-logo" /></span><div><span className="footer-name">Del Patio al Plato</span><p>Mira lo que comes · Pequeños espacios. Grandes raíces.</p></div></div><nav className="footer-links" aria-label="Enlaces del pie de página"><a href="#historia">Los 5 pilares</a><a href="#tienda">Tu proveedor</a><a href="#curso">El curso</a><a href="#lista">Lista de espera</a></nav></div><div className="footer-bottom"><span>© 2026 Del Patio al Plato</span><span>delpatioalplato.com</span><span>Hecho con raíces y propósito.</span></div></div></footer>
  </>;
}
