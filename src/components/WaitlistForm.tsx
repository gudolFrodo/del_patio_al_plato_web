import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { usePreferencias } from "@/hooks/use_preferencias";
import { mexicoStates } from "@/lib/brand";
import { TERMINOS_PATH } from "@/lib/routes";
import { submitWaitlist } from "@/lib/supabase_waitlist";

export function WaitlistForm({
  heading,
  subtitle,
  submitLabel,
  termsOffer,
}: {
  heading?: string;
  subtitle?: string;
  submitLabel?: string;
  termsOffer?: "course" | "guide";
}) {
  const { t } = usePreferencias();
  const [ready, setReady] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string }>({});
  const [name, setName] = useState("");
  const [sending, setSending] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const termsRequired = termsOffer === "course" || termsOffer === "guide";
  const termsBlocked = termsRequired && !termsAccepted;
  const formHeading = heading ?? "DelPatieros";
  const formSubtitle = subtitle ?? t("Únete a los DelPatieros. Te avisamos en cuanto esté listo para ti.", "Join the DelPatieros. We will write when it is ready for you.");
  const formSubmit = submitLabel ?? t("Únete a los DelPatieros", "Join the DelPatieros");

  useEffect(() => { setReady(true); }, []);

  function validateField(field: "name" | "email", value: string) {
    if (field === "name") return value.trim() ? undefined : t("Cuéntanos tu nombre para poder saludarte.", "Tell us your name so we can greet you.");
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? undefined : t("Revisa tu correo electrónico; parece que falta algo.", "Please check your email; something looks missing.");
  }

  function onBlur(e: React.FocusEvent<HTMLInputElement>) {
    const field = e.currentTarget.name as "name" | "email";
    if (field !== "name" && field !== "email") return;
    const value = e.currentTarget.value;
    if (!value.trim() && field === "email") return;
    setFieldErrors(prev => ({ ...prev, [field]: validateField(field, value) }));
  }

  function onInput(e: React.FormEvent<HTMLInputElement>) {
    const field = e.currentTarget.name as "name" | "email";
    if (field !== "name" && field !== "email") return;
    const value = e.currentTarget.value;
    setFieldErrors(prev => ({ ...prev, [field]: value.trim() ? validateField(field, value) : prev[field] }));
    if (error) setError("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    if (termsBlocked) {
      setError(t("Marca la casilla para aceptar los Términos de uso y continuar.", "Check the box to accept the Terms of use and continue."));
      return;
    }
    const form = event.currentTarget;
    const data = new FormData(form);
    const cleanName = String(data.get("name") ?? "").trim();
    const cleanEmail = String(data.get("email") ?? "").trim();
    const estado = String(data.get("estado") ?? "").trim();
    const nameError = validateField("name", cleanName);
    const emailError = validateField("email", cleanEmail);
    if (nameError || emailError) {
      setFieldErrors({ name: nameError, email: emailError });
      setError("");
      return;
    }
    setSending(true);
    setError("");
    const outcome = await submitWaitlist({ name: cleanName, email: cleanEmail, spaceType: null, estado: estado || null });
    setSending(false);
    if (outcome === "duplicate") {
      setError(t("¡Este correo ya forma parte de los DelPatieros en Del Patio al Plato!", "This email is already part of the DelPatieros at Del Patio al Plato!"));
      return;
    }
    if (outcome === "error") {
      setError(t("No pudimos guardar tus datos en este momento. Inténtalo de nuevo en unos minutos.", "We could not save your details just now. Please try again in a few minutes."));
      return;
    }
    setName(cleanName);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="confirmation" role="status">
        <span className="confirmation-icon"><svg viewBox="0 0 52 52" width="34" height="34" aria-hidden="true"><path className="check-draw" d="M14 27 l8 8 l16 -18" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        <p className="eyebrow">{t("Un primer paso", "A first step")}</p>
        <h3>{t(`Gracias por acercarte, ${name}.`, `Thank you for coming closer, ${name}.`)}</h3>
        <p>{t("Qué bonito encontrar a alguien con ganas de cultivar.", "It is lovely to meet someone eager to grow food.")}</p>
        <p className="demo-note">{t("¡Listo! Ya formas parte de los ", "You are in. You are now part of the ")}<b>DelPatieros</b>{t(" en Del Patio al Plato. Te avisamos en cuanto esté listo para ti y cuando llegue Soluciones DPaP.", " at Del Patio al Plato. We will write when it is ready for you and when Soluciones DPaP arrives.")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <h3>{formHeading}</h3>
      <p className="form-subtitle">{formSubtitle}</p>
      <div className="form-row">
        <div>
          <label htmlFor="name">{t("Nombre", "Name")}</label>
          <input id="name" name="name" autoComplete="given-name" placeholder={t("¿Cómo te llamas?", "What is your name?")} required onBlur={onBlur} onInput={onInput} aria-invalid={!!fieldErrors.name} aria-describedby={fieldErrors.name ? "name-error" : undefined} />
          {fieldErrors.name && <p className="field-error" id="name-error">{fieldErrors.name}</p>}
        </div>
        <div>
          <label htmlFor="email">{t("Correo", "Email")}</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="tu@correo.com" required onBlur={onBlur} onInput={onInput} aria-invalid={!!fieldErrors.email} aria-describedby={fieldErrors.email ? "email-error" : undefined} />
          {fieldErrors.email && <p className="field-error" id="email-error">{fieldErrors.email}</p>}
        </div>
      </div>
      <div className="state-field">
        <label htmlFor="estado">{t("¿En qué estado vives?", "Which state do you live in?")} <span>{t("(opcional)", "(optional)")}</span></label>
        <select id="estado" name="estado" defaultValue="">
          <option value="">{t("Elige tu estado", "Choose your state")}</option>
          {mexicoStates.map(state => <option key={state} value={state}>{state === "Fuera de México" ? t("Fuera de México", "Outside Mexico") : state}</option>)}
        </select>
      </div>
      {termsRequired && (
        <div className="terms-accept">
          <label htmlFor="acepto-terminos">
            <input
              id="acepto-terminos"
              name="acepto_terminos"
              type="checkbox"
              checked={termsAccepted}
              onChange={(event) => {
                setTermsAccepted(event.currentTarget.checked);
                if (event.currentTarget.checked && (error.startsWith("Marca la casilla") || error.startsWith("Check the box"))) setError("");
              }}
            />
            <span>
              {termsOffer === "course" ? (
                <>{t("He leído y acepto los ", "I have read and accept the ")}<a href={TERMINOS_PATH} onClick={(event) => event.stopPropagation()}>{t("Términos de uso", "Terms of use")}</a>{t(", incluida la política de garantía de 30 días (aplicable al completar la Ruta esencial del curso (62 videos)).", ", including the 30-day guarantee policy (available after completing the course's Essential Path (62 videos)).")}</>
              ) : (
                <>{t("He leído y acepto los ", "I have read and accept the ")}<a href={TERMINOS_PATH} onClick={(event) => event.stopPropagation()}>{t("Términos de uso", "Terms of use")}</a>{t(" y entiendo que al ser una guía digital de descarga inmediata no aplica reembolso.", " and I understand that this digital guide is delivered immediately, so refunds do not apply.")}</>
              )}
            </span>
          </label>
          {termsBlocked && <p className="terms-accept-note" role="status">{t("Marca la casilla para aceptar los Términos de uso y continuar.", "Check the box to accept the Terms of use and continue.")}</p>}
        </div>
      )}
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className={`button forest-button form-submit${sending ? " is-loading" : ""}`} type="submit" disabled={!ready || sending || termsBlocked}>
        {sending && <span className="spinner" aria-hidden="true" />}
        {!ready ? t("Preparando formulario…", "Preparing the form…") : sending ? t("Guardando tu lugar…", "Saving your place…") : formSubmit} {!sending && <ArrowRight size={18} />}
      </button>
      <p className="demo-note">{t("Al registrarte aceptas nuestro ", "By registering you accept our ")}<a href="#aviso-de-privacidad" data-privacy><b>{t("Aviso de privacidad", "Privacy notice")}</b></a>{t(". Cuidamos tus datos y te compartimos novedades, recursos útiles y avisos de la comunidad. Puedes darte de baja en un solo clic.", ". We care for your data and share news, useful resources, and community notes. You can unsubscribe in one click.")}</p>
    </form>
  );
}
