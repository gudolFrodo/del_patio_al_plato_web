// Clave pública (publishable) de Supabase: está diseñada para vivir en el navegador.
// La seguridad real la da Row Level Security: anon solo puede INSERTAR, nunca leer correos.
const SUPABASE_URL = "https://ieqfdcqagjuhjolaldtl.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_uxYGA4HL2JRr068FOWZiKA_fImburTE";
const WAITLIST_TABLE = "waitlist_dpap";

export type WaitlistOutcome = "ok" | "duplicate" | "error";

export async function submitWaitlist(input: { name: string; email: string; spaceType: string | null }): Promise<WaitlistOutcome> {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/${WAITLIST_TABLE}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: input.name,
        email: input.email.toLowerCase(),
        space_type: input.spaceType,
        source: "delpatioalplato.com",
      }),
    });
    if (response.ok) return "ok";
    if (response.status === 409) return "duplicate";
    const body = await response.text();
    if (body.includes("23505") || body.includes("duplicate key")) return "duplicate";
    return "error";
  } catch {
    return "error";
  }
}
