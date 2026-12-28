import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { mexicoStates } from "@/lib/brand";
import { TERMINOS_PATH } from "@/lib/routes";
import { submitWaitlist } from "@/lib/supabase_waitlist";

export function WaitlistForm({
  heading = "DelPatieros",
  subtitle = "Únete a los DelPatieros. Te avisamos en cuanto esté listo para ti.",
  submitLabel = "Únete a los DelPatieros",
  termsOffer,
}: {
  heading?: string;
  subtitle?: string;
  submitLabel?: string;
  termsOffer?: "course" | "guide";
}) {
  const [ready, setReady] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string }>({});
  const [name, setName] = useState("");
  const [sending, setSending] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const termsRequired = termsOffer === "course" || termsOffer === "guide";
  const termsBlocked = termsRequired && !termsAccepted;

  useEffect(() => { setReady(true); }, []);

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
      setError("Marca la casilla para aceptar los Términos de uso y continuar.");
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
      setError("¡Este correo ya forma parte de los DelPatieros en Del Patio al Plato!");
      return;
    }
    if (outcome === "error") {
      setError("No pudimos guardar tus datos en este momento. Inténtalo de nuevo en unos minutos.");
      return;
    }
    setName(cleanName);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="confirmation" role="status">
        <span className="confirmation-icon"><svg viewBox="0 0 52 52" width="34" height="34" aria-hidden="true"><path className="check-draw" d="M14 27 l8 8 l16 -18" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        <p className="eyebrow">Un primer paso</p>
        <h3>Gracias por acercarte, {name}.</h3>
        <p>Qué bonito encontrar a alguien con ganas de cultivar.</p>
        <p className="demo-note">¡Listo! Ya formas parte de los <b>DelPatieros</b> en Del Patio al Plato. Te avisamos en cuanto esté listo para ti y cuando llegue Soluciones DPaP.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <h3>{heading}</h3>
      <p className="form-subtitle">{subtitle}</p>
      <div className="form-row">
        <div>
          <label htmlFor="name">Nombre</label>
          <input id="name" name="name" autoComplete="given-name" placeholder="¿Cómo te llamas?" required onBlur={onBlur} onInput={onInput} aria-invalid={!!fieldErrors.name} aria-describedby={fieldErrors.name ? "name-error" : undefined} />
          {fieldErrors.name && <p className="field-error" id="name-error">{fieldErrors.name}</p>}
        </div>
        <div>
          <label htmlFor="email">Correo</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="tu@correo.com" required onBlur={onBlur} onInput={onInput} aria-invalid={!!fieldErrors.email} aria-describedby={fieldErrors.email ? "email-error" : undefined} />
          {fieldErrors.email && <p className="field-error" id="email-error">{fieldErrors.email}</p>}
        </div>
      </div>
      <div className="state-field">
        <label htmlFor="estado">¿En qué estado vives? <span>(opcional)</span></label>
        <select id="estado" name="estado" defaultValue="">
          <option value="">Elige tu estado</option>
          {mexicoStates.map(state => <option key={state} value={state}>{state}</option>)}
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
                if (event.currentTarget.checked && error.startsWith("Marca la casilla")) setError("");
              }}
            />
            <span>
              {termsOffer === "course" ? (
                <>He leído y acepto los <a href={TERMINOS_PATH} onClick={(event) => event.stopPropagation()}>Términos de uso</a>, incluida la política de garantía de 30 días (aplicable al completar el 100% del curso).</>
              ) : (
                <>He leído y acepto los <a href={TERMINOS_PATH} onClick={(event) => event.stopPropagation()}>Términos de uso</a> y entiendo que al ser una guía digital de descarga inmediata no aplica reembolso.</>
              )}
            </span>
          </label>
          {termsBlocked && <p className="terms-accept-note" role="status">Marca la casilla para aceptar los Términos de uso y continuar.</p>}
        </div>
      )}
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className={`button forest-button form-submit${sending ? " is-loading" : ""}`} type="submit" disabled={!ready || sending || termsBlocked}>
        {sending && <span className="spinner" aria-hidden="true" />}
        {!ready ? "Preparando formulario…" : sending ? "Guardando tu lugar…" : submitLabel} {!sending && <ArrowRight size={18} />}
      </button>
      <p className="demo-note">Al registrarte aceptas nuestro <a href="#aviso-de-privacidad" data-privacy><b>Aviso de privacidad</b></a>. Cuidamos tus datos y te compartimos novedades, recursos útiles y avisos de la comunidad. Puedes darte de baja en un solo clic.</p>
    </form>
  );
}
