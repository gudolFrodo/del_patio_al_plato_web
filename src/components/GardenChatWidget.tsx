import { useState, type FormEvent } from "react";
import { ArrowRight, Send, X } from "lucide-react";

type ChatMsg = {
  id: number;
  from: "bot" | "user";
  text: string;
  cta?: { label: string; href: string };
};

type QuickTopic = {
  label: string;
  reply: string;
  cta?: { label: string; href: string };
};

const QUICK_TOPICS: QuickTopic[] = [
  {
    label: "¿Necesito mucho espacio o un kit?",
    reply:
      "No necesitas jardín ni comprar un kit. Puedes empezar en un balcón, patio, azotea o la ventana de tu cocina usando un frasco o una charola que ya tienes en casa.",
    cta: { label: "Ver cómo funciona", href: "#como-funciona" },
  },
  {
    label: "¿Qué incluye el curso?",
    reply:
      "Son 92 videos animados cortos (3–8 min) en 13 módulos desde cero, 20 infografías «Hazlo tú» + 1 guía de bono, calendario de siembra para México, plano de cajón 60×60 cm, quiz, insignias, certificado final, acceso de por vida y garantía de 30 días.",
    cta: { label: "Ir al curso", href: "#curso" },
  },
  {
    label: "¿En cuánto tiempo cosecho?",
    reply:
      "Tu primera cosecha llega en 5–7 días con germinados en frasco, en 7–14 días con microgreens y en 21–28 días con cilantro, con una revisión breve al día.",
    cta: { label: "Ir al curso", href: "#curso" },
  },
  {
    label: "Quiero mi Acceso fundador",
    reply:
      "Te llevo directo al registro de Acceso fundador para apartar tu lugar y avisarte apenas abra el curso.",
    cta: { label: "Pedir Acceso fundador", href: "#acceso-fundador" },
  },
];

function matchReply(input: string): { reply: string; cta?: { label: string; href: string } } {
  const q = input.toLowerCase();
  if (/kit|material|comprar|semilla|sustrato|maceta|proveedor|solucion/.test(q)) {
    return {
      reply:
        "No es obligatorio comprar kit. En el curso primero aprendes con lo que ya tienes en casa, y después, si quieres ahorrarte vueltas, tendrás acceso a Del Patio al Plato Soluciones.",
      cta: { label: "Ver soluciones", href: "#soluciones" },
    };
  }
  if (/espacio|balc[oó]n|patio|azotea|ventana|depa|departamento|interior|luz/.test(q)) {
    return {
      reply:
        "Está diseñado justo para espacios pequeños: balcón, patio, azotea o la ventana de tu cocina. En el paso 1 ves qué sembrar según la luz que tienes.",
      cta: { label: "Ir al curso", href: "#curso" },
    };
  }
  if (/cosecha|d[ií]as|tiempo|cu[aá]nto|tarda|minuto|diario|revisi[oó]n/.test(q)) {
    return {
      reply:
        "Con una revisión breve al día basta. Cosechas germinados en 5–7 días, microgreens en 7–14 días y cilantro en 21–28 días. Los videos duran de 3 a 8 minutos para ir a tu ritmo.",
      cta: { label: "Ir al curso", href: "#curso" },
    };
  }
  if (/precio|costo|cuesta|pagar|garant[ií]a|curso|m[oó]dulo|incluye|inscri|certificado|vida/.test(q)) {
    return {
      reply:
        "El curso incluye 92 videos animados en 13 módulos, 20 infografías «Hazlo tú» + 1 guía de bono, quiz, insignias, certificado final, acceso de por vida y garantía de 30 días.",
      cta: { label: "Ir al curso", href: "#curso" },
    };
  }
  return {
    reply:
      "Con gusto te ayudo. Puedes ver todo lo que incluye el curso animado o dejar tu nombre y correo en Acceso fundador para recibir el aviso de apertura.",
    cta: { label: "Ir al curso", href: "#curso" },
  };
}

export function GardenChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 1,
      from: "bot",
      text: "¡Hola! Soy el asistente de Del Patio al Plato. ¿Qué te gustaría saber sobre el curso o cómo empezar tu huerto en casa?",
    },
  ]);

  const askTopic = (topic: QuickTopic) => {
    const now = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: now, from: "user", text: topic.label },
      { id: now + 1, from: "bot", text: topic.reply, cta: topic.cta },
    ]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const now = Date.now();
    const { reply, cta } = matchReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: now, from: "user", text: trimmed },
      { id: now + 1, from: "bot", text: reply, cta },
    ]);
    setInput("");
  };

  return (
    <div className="dpap-chat-root" aria-live="polite">
      {open && (
        <section className="dpap-chat-panel" role="dialog" aria-label="Asistente Del Patio al Plato">
          <header className="dpap-chat-head">
            <div className="dpap-chat-brand">
              <span className="dpap-chat-avatar">
                <img src="/logo_dpap_isotipo.png" alt="" width={28} height={28} />
              </span>
              <div>
                <strong>Del Patio al Plato</strong>
                <span>Asistente de huerto y curso</span>
              </div>
            </div>
            <button
              type="button"
              className="dpap-chat-close"
              onClick={() => setOpen(false)}
              aria-label="Cerrar asistente"
            >
              <X size={18} />
            </button>
          </header>

          <div className="dpap-chat-body">
            {messages.map((m) => (
              <div key={m.id} className={`dpap-msg dpap-msg-${m.from}`}>
                <p>{m.text}</p>
                {m.cta && (
                  <a
                    href={m.cta.href}
                    className="dpap-msg-cta"
                    onClick={() => setOpen(false)}
                  >
                    {m.cta.label} <ArrowRight size={14} />
                  </a>
                )}
              </div>
            ))}
            <div className="dpap-quick-grid">
              {QUICK_TOPICS.map((t) => (
                <button
                  key={t.label}
                  type="button"
                  className="dpap-quick-btn"
                  onClick={() => askTopic(t)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <form className="dpap-chat-form" onSubmit={onSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu duda sobre el curso…"
              aria-label="Escribe tu duda"
            />
            <button type="submit" aria-label="Enviar pregunta" className="dpap-send-btn">
              <Send size={16} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className={`dpap-chat-launcher${open ? " is-open" : ""}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Cerrar asistente Del Patio al Plato" : "Abrir asistente Del Patio al Plato"}
      >
        <span className="dpap-launcher-ring" aria-hidden="true" />
        <img src="/logo_dpap_isotipo.png" alt="Asistente Del Patio al Plato" width={36} height={36} />
      </button>
    </div>
  );
}
