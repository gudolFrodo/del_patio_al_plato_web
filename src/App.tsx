import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Sprout, Leaf, Sun, Heart, Users, ShoppingBag, Droplets, Check, Plus, Minus, X, BookOpen } from "lucide-react";
import { submitWaitlist } from "@/lib/supabase_waitlist";
import { validateWaitlist } from "@/lib/waitlist";
import { COURSE_URL } from "@/lib/course-link";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { HarvestRotator } from "@/components/HarvestRotator";

// Logos oficiales de Del Patio al Plato.
const ISOTIPO_SRC = "/logo_dpap_isotipo.png"; // header
const IMAGOTIPO_SRC = "/logo_dpap_imagotipo.png"; // hero y footer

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
  <><b>Quiz, retos, insignias y certificado final.</b></>,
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

const mexicoStates = [
  "Aguascalientes", "Baja California", "Baja California Sur", "Campeche", "Chiapas", "Chihuahua",
  "Ciudad de México", "Coahuila", "Colima", "Durango", "Estado de México", "Guanajuato", "Guerrero",
  "Hidalgo", "Jalisco", "Michoacán", "Morelos", "Nayarit", "Nuevo León", "Oaxaca", "Puebla",
  "Querétaro", "Quintana Roo", "San Luis Potosí", "Sinaloa", "Sonora", "Tabasco", "Tamaulipas",
  "Tlaxcala", "Veracruz", "Yucatán", "Zacatecas", "Fuera de México",
];

function Photo({ name, alt, className = "", eager = false, width, height }: { name: string; alt: string; className?: string; eager?: boolean; width: number; height: number }) {
  return (
    <picture className={className}>
      <source srcSet={`/fotos/${name}.webp`} type="image/webp" />
      <img src={`/fotos/${name}.jpg`} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : "auto"} />
    </picture>
  );
}

function Isotipo({ className = "" }: { className?: string }) {
  return <img className={className} src={ISOTIPO_SRC} alt="" aria-hidden="true" width="1600" height="1600" />;
}
function Imagotipo({ className = "", eager = false }: { className?: string; eager?: boolean }) {
  return <img className={className} src={IMAGOTIPO_SRC} alt="Logo oficial de Del Patio al Plato: semilla, plato, pala, tridente y listoncito" width="1600" height="1210" fetchPriority={eager ? "high" : "auto"} loading={eager ? "eager" : "lazy"} />;
}

function HeroLeaf() {
  return (
    <svg className="hero-leaf" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21c0-6 3-10 8-12-1 6-4 10-8 12z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 21c0-6-3-10-8-12 1 6 4 10 8 12z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 21V9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function PrivacyModal({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="privacy-title" onClick={e => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label="Cerrar Aviso de privacidad"><X size={20} /></button>
        <p className="eyebrow">DEL PATIO AL PLATO</p>
        <h2 id="privacy-title">Aviso de privacidad</h2>
        <h3>Responsable</h3>
        <p><b>Del Patio al Plato</b> (RDC), responsable de delpatioalplato.com, con domicilio en Ciudad de México, México (domicilio físico para notificaciones disponible previa solicitud en <a href="mailto:info@delpatioalplato.com">info@delpatioalplato.com</a>), es responsable del tratamiento de tus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y su normativa aplicable.</p>
        <h3>Qué datos recabamos</h3>
        <p>Cuando pides tu <b>Acceso fundador</b>, solicitamos tu <b>nombre</b> y tu <b>correo electrónico</b>. De forma opcional, puedes indicar el <b>estado</b> donde vives.</p>
        <h3>Para qué los usamos</h3>
        <p>Usamos tus datos <b>solo para avisarte</b> de novedades de Del Patio al Plato, como la apertura del curso y la llegada de Del Patio al Plato Soluciones. No los vendemos ni los compartimos con terceros para fines distintos a los aquí descritos. No recabamos datos personales sensibles.</p>
        <h3>Cómo los protegemos</h3>
        <p>Los datos se guardan en un servicio de base de datos con acceso restringido. El sitio público solo permite registrar datos, no consultarlos.</p>
        <h3>Tus derechos ARCO</h3>
        <p>Puedes solicitar el <b>acceso, rectificación, cancelación u oposición</b> al uso de tus datos personales, así como revocar tu consentimiento o limitar su uso o divulgación, escribiendo a <a href="mailto:info@delpatioalplato.com"><b>info@delpatioalplato.com</b></a>. Tu solicitud deberá indicar tu nombre, el correo con el que te registraste y el derecho que deseas ejercer.</p>
        <h3>Cambios a este aviso</h3>
        <p>Cualquier cambio a este Aviso de privacidad se publicará en esta misma página.</p>
        <p className="modal-updated">Última actualización: diciembre de 2026.</p>
      </div>
    </div>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string }>({});
  const [name, setName] = useState("");
  const [sending, setSending] = useState(false);
  const [compact, setCompact] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => { setReady(true); }, []);

  // 1 · Header que se compacta suave al bajar.
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 3 · Entrada sutil de bloques, una sola vez.
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) { items.forEach(el => el.classList.add("is-visible")); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Aviso de privacidad: cualquier enlace [data-privacy] o #aviso-de-privacidad abre el modal.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-privacy], a[href='#aviso-de-privacidad']");
      if (a) { e.preventDefault(); setPrivacyOpen(true); }
    };
    document.addEventListener("click", onClick);
    if (window.location.hash === "#aviso-de-privacidad") setPrivacyOpen(true);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function validateField(field: "name" | "email", value: string) {
    if (field === "name") return value.trim() ? undefined : "Cuéntanos tu nombre para poder saludarte.";
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? undefined : "Revisa tu correo electrónico; parece que falta algo.";
  }
  function onBlur(e: React.FocusEvent<HTMLInputElement>) {
    const field = e.currentTarget.name as "name" | "email";
    if (field !== "name" && field !== "email") return;
    const value = e.currentTarget.value;
    if (!value.trim() && field === "email") return;
    setFieldErrors(prev => ({ ...prev, [field]: validateField(field, value) }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const cleanName = String(data.get("name") ?? "").trim();
    const cleanEmail = String(data.get("email") ?? "").trim();
    const estado = String(data.get("estado") ?? "").trim();
    const result = validateWaitlist(cleanName, cleanEmail);
    if (result) { setError(result); return; }
    setSending(true);
    setError("");
    const outcome = await submitWaitlist({ name: cleanName, email: cleanEmail, spaceType: null, estado: estado || null });
    setSending(false);
    if (outcome === "duplicate") {
      setError("¡Este correo ya tiene su Acceso fundador en Del Patio al Plato!");
      return;
    }
    if (outcome === "error") {
      setError("No pudimos guardar tus datos en este momento. Inténtalo de nuevo en unos minutos.");
      return;
    }
    setName(cleanName);
    setSubmitted(true);
  }

  const courseHref = COURSE_URL.trim() || "/mi_primer_huerto";

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <header className={`site-header${compact ? " is-compact" : ""}`}>
      <div className="wrap header-inner">
        <a href="#inicio" className="brand" aria-label="Del Patio al Plato, inicio"><Isotipo className="header-logo" /><span className="brand-name">Del Patio al Plato</span></a>
        <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="nav-principal" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? "Cerrar" : "Menú"}</button>
        <nav id="nav-principal" aria-label="Navegación principal" className={menuOpen ? "is-open" : ""} onClick={() => setMenuOpen(false)}>
          <a href="#historia">Historia</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#curso">Curso</a>
          <a href="#soluciones">Soluciones</a>
          <a href="#preguntas">Preguntas</a>
          <a href="#acceso-fundador" className="nav-cta">Acceso fundador</a>
        </nav>
      </div>
    </header>

    <main id="contenido">
      <section className="hero wrap hero-enter" id="inicio">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span className="hero-eyebrow-dash" aria-hidden="true" /><span><em>Pequeños espacios,</em> <strong>grandes raíces</strong></span><HeroLeaf /></p>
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
            {submitted ? (
              <div className="confirmation" role="status">
                <span className="confirmation-icon"><svg viewBox="0 0 52 52" width="34" height="34" aria-hidden="true"><path className="check-draw" d="M14 27 l8 8 l16 -18" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                <p className="eyebrow">Un primer paso</p>
                <h3>Gracias por acercarte, {name}.</h3>
                <p>Qué bonito encontrar a alguien con ganas de cultivar.</p>
                <p className="demo-note">¡Listo! Ya tienes tu <b>Acceso fundador</b> en Del Patio al Plato. Te avisaremos cuando abra el curso y cuando llegue Del Patio al Plato Soluciones.</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h3>Hagamos espacio para lo que viene.</h3>
                <p className="form-subtitle">Pide tu acceso fundador y te avisamos cuando abra el curso.</p>
                <div className="form-row">
                  <div><label htmlFor="name">Nombre</label><input id="name" name="name" autoComplete="given-name" placeholder="¿Cómo te llamas?" required onBlur={onBlur} aria-invalid={!!fieldErrors.name} aria-describedby={fieldErrors.name ? "name-error" : undefined} />{fieldErrors.name && <p className="field-error" id="name-error">{fieldErrors.name}</p>}</div>
                  <div><label htmlFor="email">Correo electrónico</label><input id="email" name="email" type="email" autoComplete="email" placeholder="tu@correo.com" required onBlur={onBlur} aria-invalid={!!fieldErrors.email} aria-describedby={fieldErrors.email ? "email-error" : undefined} />{fieldErrors.email && <p className="field-error" id="email-error">{fieldErrors.email}</p>}</div>
                </div>
                <div className="state-field">
                  <label htmlFor="estado">¿En qué estado vives? <span>(opcional)</span></label>
                  <select id="estado" name="estado" defaultValue="">
                    <option value="">Elige tu estado</option>
                    {mexicoStates.map(state => <option key={state} value={state}>{state}</option>)}
                  </select>
                </div>
                {error && <p className="form-error" role="alert">{error}</p>}
                <button className={`button forest-button form-submit${sending ? " is-loading" : ""}`} type="submit" disabled={!ready || sending}>{sending && <span className="spinner" aria-hidden="true" />}{!ready ? "Preparando formulario…" : sending ? "Guardando tu lugar…" : "Pide tu acceso fundador"} {!sending && <ArrowRight size={18} />}</button>
                <p className="demo-note">Al registrarte aceptas nuestro <a href="#aviso-de-privacidad" data-privacy><b>Aviso de privacidad</b></a>. Usaremos tu nombre y correo solo para avisarte de Del Patio al Plato.</p>
              </form>
            )}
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
            <p className="ebook-cover-sub">Pequeños espacios, grandes raíces</p>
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
                <p><b>Del Patio al Plato · Huertos Urbanos &amp; Momentos Verdes</b> nació de algo cotidiano: muchas personas quieren cultivar en casa, pero se frenan creyendo que hace falta un jardín grande o equipo caro.</p>
                <p>Desde talleres presenciales y huertos reales en México, armamos un método sencillo y gradual: <b>observar tu luz, empezar con lo que ya tienes</b> y cuidar el agua y el suelo vivo.</p>
                <p>No necesitas producirlo todo ni hacerlo perfecto; basta con <b>sembrar algo tuyo</b> y llevarlo, a tu ritmo, del patio al plato.</p>
              </div>
            </div>
            <Photo className="story-photo" name="foto_real_chiles_colores" alt="Chiles de colores rojo, amarillo y verde creciendo en un cajón de cultivo" width={438} height={554} />
          </div>
          <div className="founders reveal">
            <p className="eyebrow">Quiénes estamos detrás</p>
            <div className="founders-grid">
              <article className="founder-card">
                <img src="/fotos/fundador_rodolfo_dco.jpg" alt="Retrato de Rodolfo Díaz Covarrubias Olivares" width={96} height={96} />
                <div>
                  <h3>Rodolfo Díaz Covarrubias Olivares</h3>
                  <p className="founder-role">Socio Fundador y Co-instructor</p>
                  <p>Impulsor y director general de Del Patio al Plato. Diseña la visión educativa y acompaña a quienes inician para que cultivar en casa sea claro y disfrutable.</p>
                </div>
              </article>
              <article className="founder-card">
                <img src="/fotos/fundadora_ximena_evm.jpg" alt="Retrato de Ximena Eguiarte Van Marjweik" width={96} height={96} />
                <div>
                  <h3>Ximena Eguiarte Van Marjweik</h3>
                  <p className="founder-role">Socia Fundadora y Co-instructora</p>
                  <p>Encabeza los talleres presenciales, las instalaciones de huertos urbanos y los proveedores en CDMX y Región Centro. Lleva la experiencia real en tierra a cada lección.</p>
                </div>
              </article>
            </div>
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

    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand"><span className="footer-logo-plate"><Imagotipo className="footer-logo" /></span><div><span className="footer-name brand-name">Del Patio al Plato</span><p className="footer-descriptor"><span className="brand-name">Del Patio al Plato</span> · <span className="desc-full">Huertos Urbanos &amp; Momentos Verdes</span><span className="desc-tight">Huertos Urbanos</span></p><p className="footer-claim">Pequeños espacios, grandes raíces</p></div></div>
          <nav className="footer-links" aria-label="Enlaces del pie de página"><a href="#historia">Historia</a><a href="#como-funciona">Cómo funciona</a><a href="#curso">Curso</a><a href="#soluciones">Soluciones</a><a href="#preguntas">Preguntas</a><a href="#acceso-fundador">Acceso fundador</a></nav>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Del Patio al Plato · delpatioalplato.com</span><a href="#aviso-de-privacidad" data-privacy>Aviso de privacidad</a><a href="#inicio" className="to-top">Volver a la raíz ↑</a></div>
      </div>
    </footer>
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}
