export function validateWaitlist(name: string, email: string, idioma: "es" | "en" = "es"): string | null {
  const en = idioma === "en";
  if (!name.trim()) return en ? "Tell us your name so we can greet you." : "Cuéntanos tu nombre para poder saludarte.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return en ? "Please check your email; something looks missing." : "Revisa tu correo electrónico; parece que falta algo.";
  return null;
}
