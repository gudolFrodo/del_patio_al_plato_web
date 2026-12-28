import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SocialLinks } from "@/components/SocialLinks";
import { usePreferencias } from "@/hooks/use_preferencias";
import { usePageChrome } from "@/hooks/usePageChrome";
import { CONTACTO_PATH, COURSE_PATH, EBOOK_PATH } from "@/lib/routes";
import { submitContacto } from "@/lib/supabase_contacto";

const MENSAJE_MAX = 1000;

type FieldErrors = {
  correo?: string;
  asunto?: string;
  mensaje?: string;
  nombre?: string;
};

export default function ContactoPage() {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();
  const { idioma, t } = usePreferencias();
  const [ready, setReady] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [correo, setCorreo] = useState("");
  const [asunto, setAsunto] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [nombre, setNombre] = useState("");
  const nav = [
    { href: "/", label: t("Inicio", "Home") },
    { href: EBOOK_PATH, label: t("Tu Primera Cosecha", "Your First Harvest") },
    { href: COURSE_PATH, label: t("Curso", "Course") },
    { href: CONTACTO_PATH, label: t("Contacto", "Contact") },
  ];

  useEffect(() => { setReady(true); }, []);

  useEffect(() => {
    document.title = t("Contacto · Comunidad de DelPatieros · Del Patio al Plato", "Contact · DelPatieros community · Del Patio al Plato");
    const description = t(
      "Escríbele a la comunidad de Del Patio al Plato. Déjanos tu correo, el título y tu mensaje; te respondemos con calma.",
      "Write to the Del Patio al Plato community. Leave your email, a title, and your message; we reply with care.",
    );
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.body.classList.add("is-contacto");
    return () => document.body.classList.remove("is-contacto");
  }, [idioma, t]);

  function formatCount(value: number) {
    return value.toLocaleString(idioma === "en" ? "en-US" : "es-MX");
  }

  function validateCorreo(value: string) {
    const clean = value.trim();
    if (clean.length < 3 || clean.length > 180 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      return t("Revisa tu correo electrónico; parece que falta algo.", "Please check your email; something looks missing.");
    }
    return undefined;
  }

  function validateAsunto(value: string) {
    const clean = value.trim();
    if (clean.length < 1) return t("Escribe un título breve para tu mensaje.", "Write a short title for your message.");
    if (clean.length > 140) return t("El título puede tener hasta 140 caracteres.", "The title can have up to 140 characters.");
    return undefined;
  }

  function validateMensaje(value: string) {
    const clean = value.trim();
    if (clean.length < 2) return t("Cuéntanos un poco más en tu mensaje.", "Tell us a little more in your message.");
    if (clean.length > MENSAJE_MAX) return t("El mensaje puede tener hasta 1,000 caracteres.", "The message can have up to 1,000 characters.");
    return undefined;
  }

  function validateNombre(value: string) {
    const clean = value.trim();
    if (clean.length > 120) return t("El nombre puede tener hasta 120 caracteres.", "The name can have up to 120 characters.");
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
      setError(t("No pudimos enviar tu mensaje en este momento. Inténtalo de nuevo en unos minutos.", "We could not send your message just now. Please try again in a few minutes."));
      return;
    }
    setSubmitted(true);
  }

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

    <main id="contenido">
      <section className="contacto-hero wrap hero-enter" id="inicio">
        <div className="contacto-copy">
          <p className="eyebrow">{t("Comunidad de DelPatieros", "DelPatieros community")}</p>
          <h1>{t("Escríbenos", "Write to us")}</h1>
          <p className="contacto-lead">{t(<>Este es el buzón de la comunidad de <strong>Del Patio al Plato</strong>. Comparte tu duda, tu cosecha o lo que quieras contarnos. Te leemos con calma y te respondemos a tu correo.</>, <>This is the community mailbox of <strong>Del Patio al Plato</strong>. Share a question, a harvest, or whatever you want to tell us. We read with care and reply to your email.</>)}</p>
          <ul className="contacto-points">
            <li><i aria-hidden="true" /><span>{t("Un espacio cercano para hablar de tu huerto en casa.", "A close space to talk about your home garden.")}</span></li>
            <li><i aria-hidden="true" /><span>{t("Tu mensaje llega directo a la comunidad de DelPatieros.", "Your message goes straight to the DelPatieros community.")}</span></li>
            <li><i aria-hidden="true" /><span>{t("Cuidamos tus datos y te compartimos novedades, recursos útiles y avisos de la comunidad. Puedes darte de baja en un solo clic.", "We care for your data and share news, useful resources, and community notes. You can unsubscribe in one click.")}</span></li>
          </ul>
          <SocialLinks className="contacto-social" />
        </div>

        <div className="form-panel contacto-form-panel">
          {submitted ? (
            <div className="confirmation" role="status">
              <span className="confirmation-icon"><svg viewBox="0 0 52 52" width="34" height="34" aria-hidden="true"><path className="check-draw" d="M14 27 l8 8 l16 -18" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              <p className="eyebrow">{t("Mensaje recibido", "Message received")}</p>
              <h3>{t("Tu mensaje ya está con la comunidad.", "Your message is already with the community.")}</h3>
              <p>{t("Gracias por escribirnos. Lo leemos con calma y te respondemos a tu correo.", "Thank you for writing. We read with care and reply to your email.")}</p>
              <div className="contacto-confirm-actions">
                <button className="button forest-button" type="button" onClick={resetForm}>{t("Enviar otro mensaje", "Send another message")}</button>
                <a className="button secondary-button" href="/">{t("Volver al inicio", "Back to home")}</a>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h3>{t("Tu mensaje", "Your message")}</h3>
              <p className="form-subtitle">{t("Completa los datos y envíanos tu nota. El nombre es opcional.", "Fill in the details and send your note. The name is optional.")}</p>

              <div className="contacto-field">
                <label htmlFor="correo">{t("Tu correo", "Your email")}</label>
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
                <label htmlFor="asunto">{t("Título del mensaje", "Message title")}</label>
                <input
                  id="asunto"
                  name="asunto"
                  type="text"
                  placeholder={t("¿De qué quieres hablarnos?", "What would you like to tell us?")}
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
                <label htmlFor="mensaje">{t("Mensaje", "Message")}</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  placeholder={t("Cuéntanos con calma lo que tienes en mente.", "Tell us calmly what you have in mind.")}
                  required
                  maxLength={MENSAJE_MAX}
                  rows={7}
                  value={mensaje}
                  onChange={e => { setMensaje(e.target.value); if (fieldErrors.mensaje) setFieldErrors(prev => ({ ...prev, mensaje: undefined })); if (error) setError(""); }}
                  onBlur={() => setFieldErrors(prev => ({ ...prev, mensaje: mensaje.trim() ? validateMensaje(mensaje) : prev.mensaje }))}
                  aria-invalid={!!fieldErrors.mensaje}
                  aria-describedby={fieldErrors.mensaje ? "mensaje-error mensaje-count" : "mensaje-count"}
                />
                <p className={`char-counter${mensaje.length >= MENSAJE_MAX ? " is-limit" : ""}`} id="mensaje-count">{formatCount(mensaje.length)} / 1,000 {t("caracteres", "characters")}</p>
                {fieldErrors.mensaje && <p className="field-error" id="mensaje-error">{fieldErrors.mensaje}</p>}
              </div>

              <div className="contacto-field">
                <label htmlFor="nombre">{t("Tu nombre", "Your name")} <span>{t("(opcional)", "(optional)")}</span></label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  autoComplete="given-name"
                  placeholder={t("¿Cómo te llamas?", "What is your name?")}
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
                {!ready ? t("Preparando formulario…", "Preparing the form…") : sending ? t("Enviando tu mensaje…", "Sending your message…") : t("Enviar mensaje", "Send message")} {!sending && <ArrowRight size={18} />}
              </button>
              <p className="demo-note">{t("Al enviar aceptas nuestro ", "By sending you accept our ")}<a href="#aviso-de-privacidad" data-privacy><b>{t("Aviso de privacidad", "Privacy notice")}</b></a>{t(". Cuidamos tus datos y te compartimos novedades, recursos útiles y avisos de la comunidad. Puedes darte de baja en un solo clic.", ". We care for your data and share news, useful resources, and community notes. You can unsubscribe in one click.")}</p>
            </form>
          )}
        </div>
      </section>
    </main>

    <SiteFooter links={nav.filter(link => link.href !== CONTACTO_PATH)} topHref="#inicio" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}
