import { cartViews, type CartLine } from "@/lib/cart";
import { formatMxn } from "@/lib/store";

const SUPABASE_URL = "https://ieqfdcqagjuhjolaldtl.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_uxYGA4HL2JRr068FOWZiKA_fImburTE";
const WAITLIST_TABLE = "waitlist_dpap";
const RESERVATION_KEY = "dpap-store-reservation";

export type StoreReservationInput = {
  name: string;
  email: string;
  phone: string;
  estado: string;
  city: string;
  lines: CartLine[];
};

export type StoreReservationOutcome = "ok" | "saved";

export function validateStoreReservation(input: Omit<StoreReservationInput, "lines">, idioma: "es" | "en" = "es"): string | null {
  const en = idioma === "en";
  if (!input.name.trim()) return en ? "Tell us your name so we can greet you." : "Cuéntanos tu nombre para poder saludarte.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) return en ? "Please check your email; something looks missing." : "Revisa tu correo electrónico; parece que falta algo.";
  const digits = input.phone.replace(/\D/g, "");
  if (digits.length < 10) return en ? "Enter a WhatsApp or phone number with at least 10 digits." : "Escribe un WhatsApp o teléfono de al menos 10 dígitos.";
  if (!input.estado.trim()) return en ? "Choose your state." : "Elige tu estado.";
  if (!input.city.trim()) return en ? "Enter your city." : "Escribe tu ciudad.";
  return null;
}

function reservationNote(input: StoreReservationInput) {
  const items = cartViews(input.lines)
    .map(line => `${line.qty} × ${line.item.name}`)
    .join("; ");
  const subtotal = cartViews(input.lines).reduce((sum, line) => sum + line.lineTotal, 0);
  return [
    "reserva_soluciones_dpap",
    `tel:${input.phone.trim()}`,
    `ciudad:${input.city.trim()}`,
    `pedido:${items}`,
    `subtotal:${formatMxn(subtotal)}`,
  ].join(" | ").slice(0, 900);
}

function saveLocalReservation(input: StoreReservationInput) {
  try {
    localStorage.setItem(RESERVATION_KEY, JSON.stringify({
      ...input,
      email: input.email.trim().toLowerCase(),
      savedAt: new Date().toISOString(),
    }));
  } catch {
    /* private mode / blocked storage */
  }
}

async function postReservation(payload: Record<string, string | null>) {
  return fetch(`${SUPABASE_URL}/rest/v1/${WAITLIST_TABLE}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify(payload),
  });
}

export async function submitStoreReservation(input: StoreReservationInput): Promise<StoreReservationOutcome> {
  saveLocalReservation(input);
  const payload = {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    space_type: reservationNote(input),
    source: "soluciones_dpap",
    estado: input.estado.trim() || null,
  };

  try {
    const response = await postReservation(payload);
    if (response.ok) return "ok";
    const body = await response.text();
    if (response.status === 409 || body.includes("23505") || body.includes("duplicate key")) return "ok";
    if (response.status === 400 && payload.estado) {
      const retry = await postReservation({ ...payload, estado: null });
      if (retry.ok) return "ok";
    }
    return "saved";
  } catch {
    return "saved";
  }
}
