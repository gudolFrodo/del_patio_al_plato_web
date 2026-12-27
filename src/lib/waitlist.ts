export function validateWaitlist(name: string, email: string): string | null {
  if (!name.trim()) return "Cuéntanos tu nombre para poder saludarte.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Revisa tu correo electrónico; parece que falta algo.";
  return null;
}
