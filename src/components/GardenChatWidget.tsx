import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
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

type ChatPos = { x: number; y: number };
type DockEdge = "left" | "right";
type StoredChat = { x: number; y: number; hidden: boolean; edge: DockEdge };

const STORAGE_KEY = "dpap-chat-widget";
const DRAG_THRESHOLD = 6;
const VIEW_PAD = 8;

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
      "Son 92 videos animados cortos (3–8 min) en 13 módulos desde cero, 20 infografías «Hazlo tú» + 1 guía de bono, calendario de siembra para México, plano de cajón 60×60 cm, repasos prácticos, 13 insignias de avance y certificado, acceso de por vida y garantía de 30 días.",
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
        "El curso incluye 92 videos animados en 13 módulos, 20 infografías «Hazlo tú» + 1 guía de bono, repasos prácticos, 13 insignias de avance y certificado, acceso de por vida y garantía de 30 días.",
      cta: { label: "Ir al curso", href: "#curso" },
    };
  }
  return {
    reply:
      "Con gusto te ayudo. Puedes ver todo lo que incluye el curso animado o dejar tu nombre y correo en Acceso fundador para recibir el aviso de apertura.",
    cta: { label: "Ir al curso", href: "#curso" },
  };
}

function resolveChatHref(href: string) {
  const onCourse = typeof window !== "undefined" && window.location.pathname.includes("mi_primer_huerto");
  if (!onCourse) return href;
  if (href === "#curso") return "#temario";
  if (href === "#como-funciona" || href === "#soluciones") return `/${href}`;
  return href;
}

function launcherSize() {
  return window.innerWidth <= 760 ? 50 : 62;
}

function clampPos(x: number, y: number, size = launcherSize()): ChatPos {
  const maxX = Math.max(VIEW_PAD, window.innerWidth - size - VIEW_PAD);
  const maxY = Math.max(VIEW_PAD, window.innerHeight - size - VIEW_PAD);
  return {
    x: Math.min(Math.max(VIEW_PAD, x), maxX),
    y: Math.min(Math.max(VIEW_PAD, y), maxY),
  };
}

function dockPos(edge: DockEdge, y: number, size = launcherSize()): ChatPos {
  const peek = Math.round(size * 0.35);
  const maxY = Math.max(VIEW_PAD, window.innerHeight - size - VIEW_PAD);
  return {
    x: edge === "left" ? peek - size : window.innerWidth - peek,
    y: Math.min(Math.max(VIEW_PAD, y), maxY),
  };
}

function nearestEdge(x: number, size = launcherSize()): DockEdge {
  return x + size / 2 < window.innerWidth / 2 ? "left" : "right";
}

function snapIfNearEdge(pos: ChatPos, size = launcherSize()): ChatPos {
  const snapZone = 56;
  if (pos.x <= snapZone) return clampPos(20, pos.y, size);
  if (pos.x + size >= window.innerWidth - snapZone) return clampPos(window.innerWidth - size - 20, pos.y, size);
  return pos;
}

function defaultPos(): ChatPos {
  const size = launcherSize();
  const inset = 20;
  return clampPos(window.innerWidth - size - inset, window.innerHeight - size - inset, size);
}

function readStored(): StoredChat | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredChat>;
    if (typeof parsed.x !== "number" || typeof parsed.y !== "number") return null;
    return {
      x: parsed.x,
      y: parsed.y,
      hidden: Boolean(parsed.hidden),
      edge: parsed.edge === "left" ? "left" : "right",
    };
  } catch {
    return null;
  }
}

function writeStored(value: StoredChat) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* private mode / blocked storage */
  }
}

export function GardenChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [hidden, setHidden] = useState(false);
  const [edge, setEdge] = useState<DockEdge>("right");
  const [pos, setPos] = useState<ChatPos>(() => (typeof window === "undefined" ? { x: 0, y: 0 } : defaultPos()));
  const [ready, setReady] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 1,
      from: "bot",
      text: "¡Hola! Soy el asistente de Del Patio al Plato. ¿Qué te gustaría saber sobre el curso o cómo empezar tu huerto en casa?",
    },
  ]);
  const dragRef = useRef({
    pointerId: -1,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    moved: false,
  });
  const posRef = useRef(pos);
  const hiddenRef = useRef(hidden);
  const edgeRef = useRef(edge);
  posRef.current = pos;
  hiddenRef.current = hidden;
  edgeRef.current = edge;

  useEffect(() => {
    const stored = readStored();
    const next = stored ? clampPos(stored.x, stored.y) : defaultPos();
    setPos(next);
    setHidden(Boolean(stored?.hidden));
    setEdge(stored?.edge ?? "right");
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    writeStored({ ...pos, hidden, edge });
  }, [ready, pos, hidden, edge]);

  useEffect(() => {
    const onResize = () => setPos((prev) => clampPos(prev.x, prev.y));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const persistNow = (nextPos: ChatPos, nextHidden = hiddenRef.current, nextEdge = edgeRef.current) => {
    writeStored({ ...nextPos, hidden: nextHidden, edge: nextEdge });
  };

  const hideWidget = () => {
    const nextEdge = nearestEdge(posRef.current.x);
    setOpen(false);
    setHidden(true);
    setEdge(nextEdge);
    persistNow(posRef.current, true, nextEdge);
  };

  const restoreWidget = () => {
    const restored = clampPos(posRef.current.x, posRef.current.y);
    setPos(restored);
    setHidden(false);
    persistNow(restored, false, edgeRef.current);
  };

  const onLauncherPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: posRef.current.x,
      origY: posRef.current.y,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onLauncherPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) <= DRAG_THRESHOLD) return;
    drag.moved = true;
    setDragging(true);
    setPos(clampPos(drag.origX + dx, drag.origY + dy));
  };

  const endDrag = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    drag.pointerId = -1;
    if (drag.moved) {
      const next = snapIfNearEdge(clampPos(posRef.current.x, posRef.current.y));
      const nextEdge = nearestEdge(next.x);
      setPos(next);
      setEdge(nextEdge);
      persistNow(next, false, nextEdge);
    }
    setDragging(false);
  };

  const onLauncherClick = () => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }
    setOpen((v) => !v);
  };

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

  if (!ready) return null;

  const size = typeof window === "undefined" ? 62 : launcherSize();
  const docked = hidden ? dockPos(edge, pos.y, size) : pos;
  const panelBelow = docked.y < window.innerHeight / 2;
  const panelLeft = docked.x < window.innerWidth / 2;

  return (
    <div
      className={`dpap-chat-root${dragging ? " is-dragging" : ""}${hidden ? ` is-docked is-${edge}` : ""}${panelBelow ? " panel-below" : ""}${panelLeft ? " panel-left" : " panel-right"}`}
      style={{ left: docked.x, top: docked.y }}
      aria-live="polite"
    >
      {open && !hidden && (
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
                    href={resolveChatHref(m.cta.href)}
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

      <div className="dpap-chat-launcher-wrap" style={{ width: size, height: size }}>
        <button
          type="button"
          className={`dpap-chat-launcher${open ? " is-open" : ""}${dragging ? " is-dragging" : ""}${hidden ? " is-docked" : ""}`}
          onPointerDown={hidden ? undefined : onLauncherPointerDown}
          onPointerMove={hidden ? undefined : onLauncherPointerMove}
          onPointerUp={hidden ? undefined : endDrag}
          onPointerCancel={hidden ? undefined : endDrag}
          onClick={hidden ? restoreWidget : onLauncherClick}
          aria-expanded={open}
          aria-label={hidden ? "Mostrar asistente Del Patio al Plato" : open ? "Cerrar asistente Del Patio al Plato" : "Abrir asistente Del Patio al Plato"}
        >
          <span className="dpap-launcher-ring" aria-hidden="true" />
          <img src="/logo_dpap_isotipo.png" alt="Asistente Del Patio al Plato" width={36} height={36} />
        </button>
        {!hidden && <button
          type="button"
          className="dpap-chat-hide"
          onClick={hideWidget}
          aria-label="Esconder asistente"
        >
          <X size={12} strokeWidth={2.6} />
        </button>}
      </div>
    </div>
  );
}
