// Clave pública (publishable) de Supabase: está diseñada para vivir en el navegador.
// La seguridad real la da Row Level Security: anon solo puede INSERTAR, nunca leer correos.
const SUPABASE_URL = "https://ieqfdcqagjuhjolaldtl.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_uxYGA4HL2JRr068FOWZiKA_fImburTE";
const WAITLIST_TABLE = "waitlist_dpap";

export type WaitlistOutcome = "ok" | "duplicate" | "error";

type WaitlistPayload = {
  name: string;
  email: string;
  space_type: string | null;
  source: string;
  estado?: string | null;
};

async function postWaitlist(payload: WaitlistPayload): Promise<Response> {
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

function isDuplicate(status: number, body: string) {
  return status === 409 || body.includes("23505") || body.includes("duplicate key");
}

export async function submitWaitlist(input: { name: string; email: string; spaceType: string | null; estado?: string | null }): Promise<WaitlistOutcome> {
  try {
    const payload: WaitlistPayload = {
      name: input.name,
      email: input.email.toLowerCase(),
      space_type: input.spaceType,
      source: "landing_v2_1",
    };
    if (input.estado) payload.estado = input.estado;

    let response = await postWaitlist(payload);
    if (response.ok) return "ok";
    let body = await response.text();
    if (isDuplicate(response.status, body)) return "duplicate";

    // Si la columna `estado` aún no está migrada, reintentar sin ese campo.
    if (response.status === 400 && payload.estado) {
      const { estado: _estado, ...withoutEstado } = payload;
      response = await postWaitlist(withoutEstado);
      if (response.ok) return "ok";
      body = await response.text();
      if (isDuplicate(response.status, body)) return "duplicate";
    }
    return "error";
  } catch {
    return "error";
  }
}
