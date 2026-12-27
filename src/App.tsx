import { useEffect, useState, type FormEvent } from "react";
import { ArrowDown, ArrowRight, Sprout, Leaf, Sun, Heart, Users, BookOpen, Package, Check } from "lucide-react";
import { submitWaitlist } from "@/lib/supabase_waitlist";

const LOGO_SRC = "/dpap_icono_hojas_2d.png";
import { validateWaitlist } from "@/lib/waitlist";
import { getCourseHref, HOTMART_COURSE_URL } from "@/lib/course-link";

const pillars = [
  { icon: Sprout, title: "Autosuficiencia alimenticia", text: "Empezar con una maceta también cuenta. Cultivar una parte real de tu comida es recuperar un poquito de autonomía, cada día." },
  { icon: Heart, title: "El valor, más allá del precio", text: "Cuando acompañas una semilla hasta la mesa, entiendes lo que vale un alimento: el tiempo, el cuidado y todo lo que te nutre." },
  { icon: Sun, title: "Volver a la naturaleza", text: "Poner las manos en la tierra. Observar una hoja nueva. Recuperar el vínculo diario con las plantas y sus ciclos vivos." },
  { icon: Leaf, title: "Más sano. Más rico. Más real.", text: "El sabor de lo recién cosechado, sin químicos innecesarios. Alimentos frescos que conoces porque los viste crecer." },
  { icon: Users, title: "Una comunidad que cultiva", text: "Nadie tiene que aprender a solas. Tejer redes huertistas para compartir semillas, cosechas y experiencias entre familias." },
];

function BrandLogo({ className = "" }: { className?: string }) {
  return <img className={className} src={LOGO_SRC} alt="Del Patio al Plato" width="458" height="522" fetchPriority={className === "hero-logo" ? "high" : "auto"} loading={className === "footer-logo" ? "lazy" : "eager"} />;
}
function Botanical({ className = "" }: { className?: string }) {
  return <div className={`botanical ${className}`} aria-hidden="true"><span className="stem" />{Array.from({ length: 8 }, (_, i) => <span key={i} className={`botanical-leaf leaf-${i}`} />)}</div>;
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
  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <header className="site-header wrap">
      <a href="#inicio" className="brand" aria-label="Del Patio al Plato, inicio"><BrandLogo className="header-logo" /><span>Del Patio al Plato</span></a>
      <nav aria-label="Navegación principal"><a href="#historia">Nuestra historia</a><a href="#ecosistema">Lo que viene</a><a href="#lista" className="nav-cta">Crezcamos juntos <ArrowRight size={15} /></a></nav>
    </header>
    <main id="contenido">
      <section className="hero wrap" id="inicio">
        <div className="hero-copy"><div className="eyebrow"><span /> DE LA TIERRA A TU MESA</div>
          <h1>Mira lo<br />que <em>comes.</em></h1>
          <p className="hero-intro">Tu comida puede empezar<br className="desktop-break" /> mucho más cerca de ti.</p>
          <p className="hero-description">Cultiva en casa tu propia comida real y sana. En un balcón, un patio, una azotea o un jardín. No importa el espacio: importa empezar.</p>
          <div className="hero-actions"><a className="button primary-button" href="#lista">Únete a la lista de espera <ArrowRight size={18} /></a><a className="button secondary-button course-link" href={getCourseHref(HOTMART_COURSE_URL)}>Ver curso en Hotmart · Próximamente <ArrowRight size={16} /></a></div>
          <p className="hero-note"><Sprout size={16} /> Pequeños espacios. Grandes raíces.</p>
        </div>
        <div className="hero-art"><div className="art-arch"><span className="arch-line" /><Botanical className="plant-left" /><Botanical className="plant-right" /><div className="hero-logo-panel"><BrandLogo className="hero-logo" /><span className="hero-brand-name">Del Patio al Plato</span><span className="logo-caption">LA VIDA SE CULTIVA</span></div><span className="art-sun" /><div className="soil-lines" /></div><div className="art-label"><span className="label-line" /> Cultivar es volver a lo esencial. <span className="label-line" /></div><span className="art-side-note">ECHEMOS RAÍCES, JUNTOS.</span></div>
      </section>
      <div className="manifesto-strip"><span>Menos distancia entre la tierra y tu plato.</span><span className="strip-dot">✦</span><span>Más vida en lo cotidiano.</span></div>
      <section id="historia" className="story-section section-space">
        <div className="wrap"><div className="story-heading"><div><p className="eyebrow">NUESTRA HISTORIA</p><h2>Volver a la tierra.<br /><em>Volver a nosotros.</em></h2></div><div className="story-intro"><p>Del Patio al Plato nace de una pregunta sencilla: ¿y si empezamos a mirar de verdad lo que comemos?</p><p>No se trata de hacerlo todo ni de hacerlo perfecto. Se trata de sembrar algo propio, entender de dónde viene nuestra comida y descubrir lo mucho que cambia cuando la vemos crecer.</p></div></div>
        <div className="pillars">{pillars.map(({ icon: Icon, title, text }, i) => <article className="pillar" key={title}><div className="pillar-top"><Icon size={27} strokeWidth={1.4} /><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
        <p className="story-closing">Una semilla pequeña. Una manera distinta de vivir. <Sprout size={22} strokeWidth={1.3} /></p></div>
      </section>
      <section className="ecosystem section-space wrap" id="ecosistema"><div className="ecosystem-heading"><div><p className="eyebrow">LO QUE ESTAMOS CULTIVANDO</p><h2>Todo empieza con <em>una semilla.</em></h2></div><span className="coming-tag"><span /> Próximamente</span></div><p className="section-description">Estamos preparando un ecosistema para acompañarte, de la primera siembra a tu primera cosecha.</p>
        <div className="ecosystem-grid"><article className="ecosystem-card"><div className="card-icon"><BookOpen size={30} strokeWidth={1.3} /></div><span className="card-kicker">APRENDER HACIENDO</span><h3>El Curso<br />“Del Patio al Plato”</h3><p>Un paso a paso desde cero para cultivar en cualquier espacio: balcón, patio, azotea o jardín. Con los pies en la tierra y las manos en la práctica.</p><div className="card-footer">De la primera pregunta a la primera cosecha <ArrowRight size={18} /></div><a className="button secondary-button course-link card-course-link" href={getCourseHref(HOTMART_COURSE_URL)}>Ver curso en Hotmart · Próximamente <ArrowRight size={16} /></a></article>
        <article className="ecosystem-card kit-card"><div className="card-icon"><Package size={30} strokeWidth={1.3} /></div><span className="card-kicker">LO ESENCIAL, A MANO</span><h3>Insumos y kits<br />para echar raíces</h3><p>Tu proveedor de sustratos, semillas, recipientes y kits pensados para ahorrarte vueltas. Lo que necesitas para empezar, sin complicaciones.</p><div className="card-footer">Menos vueltas. Más tiempo para cultivar. <ArrowRight size={18} /></div></article></div>
      </section>
      <section id="lista" className="waitlist-section"><div className="wrap waitlist-grid"><div className="waitlist-copy"><p className="eyebrow">CREZCAMOS JUNTOS</p><h2>Tu próximo comienzo<br />puede ser <em>una semilla.</em></h2><p>Estamos echando raíces. Déjanos tu nombre y correo para dar el primer paso hacia esta comunidad que cultiva.</p><div className="waitlist-footnote"><Sprout size={22} strokeWidth={1.3} /><span>A tu ritmo. En tu espacio.<br />Con la naturaleza de tu lado.</span></div><Botanical className="waitlist-plant" /></div>
      <div className="form-panel">{submitted ? <div className="confirmation" role="status"><span className="confirmation-icon"><Check size={28} /></span><p className="eyebrow">UN PRIMER PASO</p><h3>Gracias por acercarte, {name}.</h3><p>Qué bonito encontrar a alguien con ganas de cultivar.</p><p className="demo-note">{notice}</p><button type="button" className="text-button" onClick={() => setSubmitted(false)}>Volver al formulario <ArrowRight size={16} /></button></div> : <form onSubmit={submit} noValidate><h3>Hagamos espacio para lo que viene.</h3><p className="form-subtitle">Empieza por presentarte. Lo demás, paso a paso.</p><label htmlFor="name">Nombre</label><input id="name" name="name" autoComplete="given-name" placeholder="¿Cómo te llamas?" required /><label htmlFor="email">Correo electrónico</label><input id="email" name="email" type="email" autoComplete="email" placeholder="tu@correo.com" required /><fieldset><legend>¿Dónde te gustaría cultivar? <span>(opcional)</span></legend><div className="space-options">{["Balcón", "Patio", "Azotea", "Jardín"].map(space => <label key={space}><input type="radio" name="space" value={space} /><span>{space}</span></label>)}</div></fieldset>{error && <p className="form-error" role="alert">{error}</p>}<button className="button primary-button form-submit" type="submit" disabled={!ready || sending}>{!ready ? "Preparando formulario…" : sending ? "Guardando tu lugar…" : "Únete a la lista de espera"} <ArrowRight size={18} /></button><p className="demo-note">Usaremos tu nombre y correo solo para avisarte de lo que viene en Del Patio al Plato.</p></form>}</div></div></section>
    </main>
    <footer className="site-footer wrap"><div className="footer-top"><div className="brand footer-brand"><BrandLogo className="footer-logo" /><div><span>Del Patio al Plato</span><p>Del Patio al Plato · Mira lo que comes</p></div></div><a href="#inicio" className="back-top">Volver a la raíz <ArrowDown size={16} /></a></div><div className="footer-bottom"><span>© 2026 Del Patio al Plato</span><span>Próximamente en delpatioalplato.com</span><span>Hecho con raíces y propósito.</span></div></footer>
  </>;
}
