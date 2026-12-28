// Clave pública (publishable) de Supabase: está diseñada para vivir en el navegador.
// La seguridad real la da Row Level Security: anon solo puede INSERTAR, nunca leer mensajes.
const SUPABASE_URL = "https://ieqfdcqagjuhjolaldtl.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_uxYGA4HL2JRr068FOWZiKA_fImburTE";
const CONTACTO_TABLE = "mensajes_comunidad_dpap";

export type ContactoOutcome = "ok" | "error";

type ContactoPayload = {
  nombre: string | null;
  correo: string;
  asunto: string;
  mensaje: string;
  origen_ruta: string;
};

async function postContacto(payload: ContactoPayload): Promise<Response> {
  return fetch(`${SUPABASE_URL}/rest/v1/${CONTACTO_TABLE}`, {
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

export async function submitContacto(input: {
  nombre: string;
  correo: string;
  asunto: string;
  mensaje: string;
}): Promise<ContactoOutcome> {
  try {
    const payload: ContactoPayload = {
      nombre: input.nombre.trim() || null,
      correo: input.correo.trim(),
      asunto: input.asunto.trim(),
      mensaje: input.mensaje.trim(),
      origen_ruta: "/contacto",
    };
    const response = await postContacto(payload);
    return response.ok ? "ok" : "error";
  } catch {
    return "error";
  }
}
