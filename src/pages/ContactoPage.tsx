import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SocialLinks } from "@/components/SocialLinks";
import { usePageChrome } from "@/hooks/usePageChrome";
import { CONTACTO_PATH, COURSE_PATH, EBOOK_PATH } from "@/lib/routes";
import { submitContacto } from "@/lib/supabase_contacto";

const CONTACTO_NAV = [
  { href: "/", label: "Inicio" },
  { href: EBOOK_PATH, label: "Tu Primera Cosecha" },
  { href: COURSE_PATH, label: "Curso" },
  { href: CONTACTO_PATH, label: "Contacto" },
];

const MENSAJE_MAX = 1000;

type FieldErrors = {
  correo?: string;
  asunto?: string;
  mensaje?: string;
  nombre?: string;
};

function formatCount(value: number) {
  return value.toLocaleString("es-MX");
}

export default function ContactoPage() {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();
  const [ready, setReady] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [correo, setCorreo] = useState("");
  const [asunto, setAsunto] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [nombre, setNombre] = useState("");

  useEffect(() => { setReady(true); }, []);

  useEffect(() => {
    document.title = "Contacto · Comunidad de Del Patieros · Del Patio al Plato";
    const description = "Escríbele a la comunidad de Del Patio al Plato. Déjanos tu correo, el título y tu mensaje; te respondemos con calma.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.body.classList.add("is-contacto");
    return () => document.body.classList.remove("is-contacto");
  }, []);

  function validateCorreo(value: string) {
    const clean = value.trim();
    if (clean.length < 3 || clean.length > 180 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      return "Revisa tu correo electrónico; parece que falta algo.";
    }
    return undefined;
  }

  function validateAsunto(value: string) {
    const clean = value.trim();
    if (clean.length < 1) return "Escribe un título breve para tu mensaje.";
    if (clean.length > 140) return "El título puede tener hasta 140 caracteres.";
    return undefined;
  }

  function validateMensaje(value: string) {
    const clean = value.trim();
    if (clean.length < 2) return "Cuéntanos un poco más en tu mensaje.";
    if (clean.length > MENSAJE_MAX) return "El mensaje puede tener hasta 1,000 caracteres.";
    return undefined;
  }

  function validateNombre(value: string) {
    const clean = value.trim();
    if (clean.length > 120) return "El nombre puede tener hasta 120 caracteres.";
    return undefined;
  }

  function resetForm() {
    setSubmitted(false);
    setSending(false);
    setError("");
    setFieldErrors({});
    setCorreo("");
    setAsunto("");
    setMensaje("");
    setNombre("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const nextErrors: FieldErrors = {
      correo: validateCorreo(correo),
      asunto: validateAsunto(asunto),
      mensaje: validateMensaje(mensaje),
      nombre: validateNombre(nombre),
    };
    if (nextErrors.correo || nextErrors.asunto || nextErrors.mensaje || nextErrors.nombre) {
      setFieldErrors(nextErrors);
      setError("");
      return;
    }
    setSending(true);
    setError("");
    const outcome = await submitContacto({ nombre, correo, asunto, mensaje });
    setSending(false);
    if (outcome === "error") {
      setError("No pudimos enviar tu mensaje en este momento. Inténtalo de nuevo en unos minutos.");
      return;
    }
    setSubmitted(true);
  }

  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <SiteHeader
      compact={compact}
      introVisible={introVisible}
      menuOpen={menuOpen}
      onToggleMenu={() => setMenuOpen(v => !v)}
      onCloseMenu={() => setMenuOpen(false)}
      brandHref="/"
      links={CONTACTO_NAV}
    />

    <main id="contenido">
      <section className="contacto-hero wrap hero-enter" id="inicio">
        <div className="contacto-copy">
          <p className="eyebrow">Comunidad de Del Patieros</p>
          <h1>Escríbenos</h1>
          <p className="contacto-lead">Este es el buzón de la comunidad de <strong>Del Patio al Plato</strong>. Comparte tu duda, tu cosecha o lo que quieras contarnos. Te leemos con calma y te respondemos a tu correo.</p>
          <ul className="contacto-points">
            <li><i aria-hidden="true" /><span>Un espacio cercano para hablar de tu huerto en casa.</span></li>
            <li><i aria-hidden="true" /><span>Tu mensaje llega directo a la comunidad de Del Patieros.</span></li>
            <li><i aria-hidden="true" /><span>Cuidamos tus datos y te compartimos novedades, recursos útiles y avisos de la comunidad. Puedes darte de baja en un solo clic.</span></li>
          </ul>
          <SocialLinks className="contacto-social" />
        </div>

        <div className="form-panel contacto-form-panel">
          {submitted ? (
            <div className="confirmation" role="status">
              <span className="confirmation-icon"><svg viewBox="0 0 52 52" width="34" height="34" aria-hidden="true"><path className="check-draw" d="M14 27 l8 8 l16 -18" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              <p className="eyebrow">Mensaje recibido</p>
              <h3>Tu mensaje ya está con la comunidad.</h3>
              <p>Gracias por escribirnos. Lo leemos con calma y te respondemos a tu correo.</p>
              <div className="contacto-confirm-actions">
                <button className="button forest-button" type="button" onClick={resetForm}>Enviar otro mensaje</button>
                <a className="button secondary-button" href="/">Volver al inicio</a>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h3>Tu mensaje</h3>
              <p className="form-subtitle">Completa los datos y envíanos tu nota. El nombre es opcional.</p>

              <div className="contacto-field">
                <label htmlFor="correo">Tu correo</label>
                <input
                  id="correo"
                  name="correo"
                  type="email"
                  autoComplete="email"
                  placeholder="tu@correo.com"
                  required
                  maxLength={180}
                  value={correo}
                  onChange={e => { setCorreo(e.target.value); if (fieldErrors.correo) setFieldErrors(prev => ({ ...prev, correo: undefined })); if (error) setError(""); }}
                  onBlur={() => setFieldErrors(prev => ({ ...prev, correo: correo.trim() ? validateCorreo(correo) : prev.correo }))}
                  aria-invalid={!!fieldErrors.correo}
                  aria-describedby={fieldErrors.correo ? "correo-error" : undefined}
                />
                {fieldErrors.correo && <p className="field-error" id="correo-error">{fieldErrors.correo}</p>}
              </div>

              <div className="contacto-field">
                <label htmlFor="asunto">Título del mensaje</label>
                <input
                  id="asunto"
                  name="asunto"
                  type="text"
                  placeholder="¿De qué quieres hablarnos?"
                  required
                  maxLength={140}
                  value={asunto}
                  onChange={e => { setAsunto(e.target.value); if (fieldErrors.asunto) setFieldErrors(prev => ({ ...prev, asunto: undefined })); if (error) setError(""); }}
                  onBlur={() => setFieldErrors(prev => ({ ...prev, asunto: asunto.trim() ? validateAsunto(asunto) : prev.asunto }))}
                  aria-invalid={!!fieldErrors.asunto}
                  aria-describedby={fieldErrors.asunto ? "asunto-error" : undefined}
                />
                {fieldErrors.asunto && <p className="field-error" id="asunto-error">{fieldErrors.asunto}</p>}
              </div>

              <div className="contacto-field">
                <label htmlFor="mensaje">Mensaje</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  placeholder="Cuéntanos con calma lo que tienes en mente."
                  required
                  maxLength={MENSAJE_MAX}
                  rows={7}
                  value={mensaje}
                  onChange={e => { setMensaje(e.target.value); if (fieldErrors.mensaje) setFieldErrors(prev => ({ ...prev, mensaje: undefined })); if (error) setError(""); }}
                  onBlur={() => setFieldErrors(prev => ({ ...prev, mensaje: mensaje.trim() ? validateMensaje(mensaje) : prev.mensaje }))}
                  aria-invalid={!!fieldErrors.mensaje}
                  aria-describedby={fieldErrors.mensaje ? "mensaje-error mensaje-count" : "mensaje-count"}
                />
                <p className={`char-counter${mensaje.length >= MENSAJE_MAX ? " is-limit" : ""}`} id="mensaje-count">{formatCount(mensaje.length)} / 1,000 caracteres</p>
                {fieldErrors.mensaje && <p className="field-error" id="mensaje-error">{fieldErrors.mensaje}</p>}
              </div>

              <div className="contacto-field">
                <label htmlFor="nombre">Tu nombre <span>(opcional)</span></label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  autoComplete="given-name"
                  placeholder="¿Cómo te llamas?"
                  maxLength={120}
                  value={nombre}
                  onChange={e => { setNombre(e.target.value); if (fieldErrors.nombre) setFieldErrors(prev => ({ ...prev, nombre: undefined })); }}
                  onBlur={() => setFieldErrors(prev => ({ ...prev, nombre: validateNombre(nombre) }))}
                  aria-invalid={!!fieldErrors.nombre}
                  aria-describedby={fieldErrors.nombre ? "nombre-error" : undefined}
                />
                {fieldErrors.nombre && <p className="field-error" id="nombre-error">{fieldErrors.nombre}</p>}
              </div>

              {error && <p className="form-error" role="alert">{error}</p>}
              <button className={`button forest-button form-submit${sending ? " is-loading" : ""}`} type="submit" disabled={!ready || sending}>
                {sending && <span className="spinner" aria-hidden="true" />}
                {!ready ? "Preparando formulario…" : sending ? "Enviando tu mensaje…" : "Enviar mensaje"} {!sending && <ArrowRight size={18} />}
              </button>
              <p className="demo-note">Al enviar aceptas nuestro <a href="#aviso-de-privacidad" data-privacy><b>Aviso de privacidad</b></a>. Cuidamos tus datos y te compartimos novedades, recursos útiles y avisos de la comunidad. Puedes darte de baja en un solo clic.</p>
            </form>
          )}
        </div>
      </section>
    </main>

    <SiteFooter links={CONTACTO_NAV.filter(link => link.href !== CONTACTO_PATH)} topHref="#inicio" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}
