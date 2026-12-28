import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowRight, Minus, Send, X } from "lucide-react";
import {
  CHECKOUT_COURSE_PATH,
  CHECKOUT_GUIDE_PATH,
  COURSE_PATH,
  EBOOK_PATH,
  isCheckoutPath,
  isCoursePath,
  isEbookPath,
  isGuideCheckoutPath,
  isSeedPath,
  normalizePath,
} from "@/lib/routes";

type ChatCta = { label: string; href: string };
type ChatChip = { label: string };

type ChatMsg = {
  id: number;
  from: "bot" | "user";
  text: string;
  cta?: ChatCta;
  chips?: ChatChip[];
};

type QuickTopic = {
  label: string;
  reply: string;
  cta?: ChatCta;
};

type ChatAnswer = {
  reply: string;
  cta?: ChatCta;
  chips?: ChatChip[];
};

type ChatPos = { x: number; y: number };
type DockEdge = "left" | "right";
type StoredChat = { x: number; y: number; hidden: boolean; edge: DockEdge };

const STORAGE_KEY = "dpap-chat-widget";
const DRAG_THRESHOLD = 6;
const DOCK_DRAG_THRESHOLD = 5;
const VIEW_PAD = 8;
const DOCK_PEEK_RATIO = 0.48;
const FRICTION = 0.92;
const MIN_INERTIA = 0.18;

const INFO_EMAIL = "info@delpatioalplato.com";
const PATIEROS_EMAIL = "patieros@delpatioalplato.com";

const FALLBACK_CHIPS: ChatChip[] = [
  { label: "Curso «Mi primer huerto en casa»" },
  { label: "Guía «Tu Primer Brote»" },
  { label: "¿Necesito mucho espacio?" },
  { label: "Garantía y contacto" },
];

const ANSWERS = {
  brand: {
    reply:
      "Del Patio al Plato · Huertos Urbanos & Momentos Verdes es un proyecto mexicano de huertos urbanos para departamentos, balcones, ventanas y patios pequeños. Lo fundaron Rodolfo Díaz Covarrubias Olivares y Ximena Eguiarte Van Marjweik, y al acercarte entras a nuestra comunidad de patieros.",
    cta: { label: "Escribir a la comunidad", href: `mailto:${PATIEROS_EMAIL}` },
  },
  course: {
    reply:
      "El curso «Mi primer huerto en casa» es un programa paso a paso desde cero: 4 fases, 13 módulos, videos cortos prácticos y guías descargables para instalar tu huerto en cualquier espacio pequeño, sin experiencia previa. El precio de lanzamiento es $790 MXN (precio regular $1,290 MXN), con garantía de 30 días sin letras chiquitas.",
    cta: { label: "Ver el curso", href: COURSE_PATH },
  },
  ebook: {
    reply:
      "La guía «Tu Primer Brote» es una guía práctica descargable, ideal para empezar hoy mismo con tus primeros cultivos en casa. El precio provisional de lanzamiento es $390 MXN. También puedes verla en /semilla.",
    cta: { label: "Conocer Tu Primer Brote", href: EBOOK_PATH },
  },
  space: {
    reply:
      "Sí se puede empezar con poco: una ventana soleada, un balcón, una azotea o un patio pequeño. Solo hace falta una revisión breve al día. Está pensado para principiantes, incluso si sientes que se te muere hasta un cactus.",
    cta: { label: "Ver el curso", href: COURSE_PATH },
  },
  crops: {
    reply:
      "Puedes cultivar hierbas aromáticas (cilantro en 21–28 días, albahaca, hierbabuena), hojas verdes (espinaca, lechuga, arúgula), brotes y germinados seguros, y hortalizas en maceta como jitomate cherry, rábano y chile. Los germinados en frasco suelen verse en 5–7 días y los microgreens en 7–14 días. Los tiempos son reales y el consumo siempre pide higiene: semillas para germinar, agua potable y lavar antes de comer.",
    cta: { label: "Ver Tu Primer Brote", href: EBOOK_PATH },
  },
  guarantee: {
    reply:
      "El curso tiene garantía total de 30 días. El acceso es 100% en línea, a tu ritmo, desde el celular o la computadora, y el pago es seguro en línea. Si el curso no es para ti, te devolvemos tu pago.",
    cta: { label: "Ir a la inscripción del curso", href: CHECKOUT_COURSE_PATH },
  },
  contact: {
    reply:
      `Con gusto te acompaño. Si tu duda es muy específica, técnica de tu planta o de soporte, escríbenos a ${INFO_EMAIL}. Para temas de la comunidad de patieros, el correo es ${PATIEROS_EMAIL}.`,
    cta: { label: "Escribir a soporte", href: `mailto:${INFO_EMAIL}` },
  },
  fallback: {
    reply:
      `No quiero inventarte una respuesta. Cuéntame un poco más o elige uno de estos temas. Si prefieres hablar con una persona, escríbenos a ${INFO_EMAIL}.`,
    chips: FALLBACK_CHIPS,
    cta: { label: "Escribir a soporte", href: `mailto:${INFO_EMAIL}` },
  },
} as const satisfies Record<string, ChatAnswer>;

const QUICK_TOPICS: QuickTopic[] = [
  { label: "¿Qué es Del Patio al Plato?", reply: ANSWERS.brand.reply, cta: ANSWERS.brand.cta },
  { label: "Curso «Mi primer huerto en casa»", reply: ANSWERS.course.reply, cta: ANSWERS.course.cta },
  { label: "Guía «Tu Primer Brote»", reply: ANSWERS.ebook.reply, cta: ANSWERS.ebook.cta },
  { label: "¿Necesito mucho espacio?", reply: ANSWERS.space.reply, cta: ANSWERS.space.cta },
];

function matchReply(input: string): ChatAnswer {
  const q = input.toLowerCase();
  if (/patiero|comunidad|qui[eé]nes somos|qui[eé]n(es)? (son|fund)|fundador|rodolfo|ximena|qu[eé] es del patio|momentos verdes|huertos urbanos/.test(q)) {
    return ANSWERS.brand;
  }
  if (/patiero@|comunidad de patieros/.test(q)) {
    return ANSWERS.brand;
  }
  if (/planta|hoja|plaga|amarill|hongo|pulg[oó]n|mancha|enferm|soporte|contacto|correo|humano|ayuda t[eé]cnica|mi planta/.test(q)) {
    return ANSWERS.contact;
  }
  if (/garant[ií]a|devoluci[oó]n|reembolso|pago|pagar|acceso|celular|computadora|en l[ií]nea|online/.test(q)) {
    return ANSWERS.guarantee;
  }
  if (/ebook|gu[ií]a|tu primer brote|semilla|descargable|\$?390/.test(q)) {
    return ANSWERS.ebook;
  }
  if (/curso|mi primer huerto|m[oó]dulo|fase|\$?790|1,?290|inscri|certificado|incluye/.test(q)) {
    return ANSWERS.course;
  }
  if (/cilantro|albahaca|hierbabuena|espinaca|lechuga|ar[uú]gula|germinad|brote|microgreen|jitomate|tomate|r[aá]bano|chile|cultiv|cosecha|d[ií]as/.test(q)) {
    return ANSWERS.crops;
  }
  if (/espacio|balc[oó]n|patio|azotea|ventana|depa|departamento|interior|luz|tiempo|revisi[oó]n|experiencia|principiante|cactus|kit|maceta/.test(q)) {
    return ANSWERS.space;
  }
  if (/precio|costo|cuesta/.test(q)) {
    return {
      reply:
        "El curso «Mi primer huerto en casa» está en $790 MXN de lanzamiento (regular $1,290 MXN). La guía «Tu Primer Brote» está en $390 MXN de lanzamiento provisional. Ambos tienen garantía de 30 días.",
      chips: [
        { label: "Curso «Mi primer huerto en casa»" },
        { label: "Guía «Tu Primer Brote»" },
      ],
    };
  }
  return ANSWERS.fallback;
}

function currentPath() {
  return typeof window === "undefined" ? "/" : normalizePath(window.location.pathname);
}

function onCoursePage() {
  return isCoursePath(currentPath());
}

function courseSafeReply(reply: string) {
  if (!onCoursePage()) return reply;
  return reply.replaceAll("acceso de por vida", "acceso inmediato a todo el curso");
}

function resolveChatHref(href: string) {
  const path = currentPath();
  if (href.startsWith("http") || href.startsWith("mailto:")) return href;

  if (isCoursePath(path)) {
    if (href === "#curso") return "#temario";
    if (href === "#acceso-fundador") return "#acceso-fundador";
    if (href === "#como-funciona" || href === "#soluciones" || href === "#preguntas") return `/${href}`;
    return href;
  }

  if (isEbookPath(path) || isSeedPath(path)) {
    if (href === "#curso") return COURSE_PATH;
    if (href === "#acceso-fundador") return CHECKOUT_GUIDE_PATH;
    if (href === "#como-funciona") return "/#como-funciona";
    if (href === "#soluciones") return "#incluye";
    if (href === "#preguntas") return "#preguntas";
    return href;
  }

  if (isCheckoutPath(path)) {
    if (href === "#curso") return isGuideCheckoutPath(path) ? EBOOK_PATH : COURSE_PATH;
    if (href === "#acceso-fundador") return "#datos";
    if (href === "#como-funciona") return "/#como-funciona";
    if (href === "#soluciones") return "/#soluciones";
    return href.startsWith("#") ? `/${href}` : href;
  }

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
  const peek = Math.round(size * DOCK_PEEK_RATIO);
  const maxY = Math.max(VIEW_PAD, window.innerHeight - size - VIEW_PAD);
  return {
    x: edge === "left" ? peek - size : window.innerWidth - peek,
    y: Math.min(Math.max(VIEW_PAD, y), maxY),
  };
}

function nearestEdge(x: number, size = launcherSize()): DockEdge {
  return x + size / 2 < window.innerWidth / 2 ? "left" : "right";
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
  const [spinning, setSpinning] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 1,
      from: "bot",
      text: "¡Hola! Soy el asistente de Del Patio al Plato. Puedo contarte del curso «Mi primer huerto en casa», de la guía «Tu Primer Brote» o de cómo empezar en poco espacio.",
    },
  ]);
  const dragRef = useRef({
    pointerId: -1,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    lastX: 0,
    lastY: 0,
    lastT: 0,
    vx: 0,
    vy: 0,
    moved: false,
  });
  const posRef = useRef(pos);
  const hiddenRef = useRef(hidden);
  const edgeRef = useRef(edge);
  const inertiaRef = useRef<number | null>(null);
  const spinTimerRef = useRef<number | null>(null);
  posRef.current = pos;
  hiddenRef.current = hidden;
  edgeRef.current = edge;

  const persistNow = (nextPos: ChatPos, nextHidden = hiddenRef.current, nextEdge = edgeRef.current) => {
    writeStored({ ...nextPos, hidden: nextHidden, edge: nextEdge });
  };

  const stopInertia = () => {
    if (inertiaRef.current != null) {
      cancelAnimationFrame(inertiaRef.current);
      inertiaRef.current = null;
    }
  };

  useEffect(() => {
    const stored = readStored();
    if (stored) {
      const nextEdge = stored.edge;
      const restored = stored.hidden ? dockPos(nextEdge, stored.y) : clampPos(stored.x, stored.y);
      setPos(restored);
      setHidden(stored.hidden);
      setEdge(nextEdge);
    } else {
      setPos(defaultPos());
    }
    setReady(true);
    return () => {
      stopInertia();
      if (spinTimerRef.current != null) window.clearTimeout(spinTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    writeStored({ ...pos, hidden, edge });
  }, [ready, pos, hidden, edge]);

  useEffect(() => {
    const onResize = () => {
      setPos((prev) => (hiddenRef.current ? dockPos(edgeRef.current, prev.y) : clampPos(prev.x, prev.y)));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const hideWidget = () => {
    stopInertia();
    const nextEdge = nearestEdge(posRef.current.x);
    const docked = dockPos(nextEdge, posRef.current.y);
    setOpen(false);
    setHidden(true);
    setEdge(nextEdge);
    setPos(docked);
    persistNow(docked, true, nextEdge);
  };

  const restoreWidget = () => {
    const restored = clampPos(
      edgeRef.current === "left" ? 20 : window.innerWidth - launcherSize() - 20,
      posRef.current.y,
    );
    setPos(restored);
    setHidden(false);
    persistNow(restored, false, edgeRef.current);
  };

  const runInertia = (vx: number, vy: number) => {
    stopInertia();
    let x = posRef.current.x;
    let y = posRef.current.y;
    let velX = vx;
    let velY = vy;
    const step = () => {
      velX *= FRICTION;
      velY *= FRICTION;
      x += velX;
      y += velY;
      const next = clampPos(x, y);
      if (next.x !== x) velX = 0;
      if (next.y !== y) velY = 0;
      x = next.x;
      y = next.y;
      setPos(next);
      if (Math.hypot(velX, velY) > MIN_INERTIA) {
        inertiaRef.current = requestAnimationFrame(step);
      } else {
        inertiaRef.current = null;
        persistNow(next, false, nearestEdge(next.x));
        setEdge(nearestEdge(next.x));
      }
    };
    inertiaRef.current = requestAnimationFrame(step);
  };

  const onLauncherPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    stopInertia();
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: posRef.current.x,
      origY: posRef.current.y,
      lastX: e.clientX,
      lastY: e.clientY,
      lastT: performance.now(),
      vx: 0,
      vy: 0,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onLauncherPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const now = performance.now();
    const dt = Math.max(8, now - drag.lastT);
    drag.vx = ((e.clientX - drag.lastX) / dt) * 16;
    drag.vy = ((e.clientY - drag.lastY) / dt) * 16;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    drag.lastT = now;
    const threshold = hiddenRef.current ? DOCK_DRAG_THRESHOLD : DRAG_THRESHOLD;
    if (!drag.moved && Math.hypot(dx, dy) <= threshold) return;
    drag.moved = true;
    if (hiddenRef.current) {
      hiddenRef.current = false;
      setHidden(false);
    }
    setDragging(true);
    setOpen(false);
    setPos(clampPos(drag.origX + dx, drag.origY + dy));
  };

  const endDrag = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    drag.pointerId = -1;
    if (drag.moved) {
      const next = clampPos(posRef.current.x, posRef.current.y);
      const nextEdge = nearestEdge(next.x);
      setPos(next);
      setEdge(nextEdge);
      persistNow(next, false, nextEdge);
      if (Math.hypot(drag.vx, drag.vy) > 0.6) runInertia(drag.vx, drag.vy);
    }
    setDragging(false);
  };

  const triggerSpin = () => {
    setSpinning(false);
    if (spinTimerRef.current != null) window.clearTimeout(spinTimerRef.current);
    window.requestAnimationFrame(() => {
      setSpinning(true);
      spinTimerRef.current = window.setTimeout(() => {
        setSpinning(false);
        spinTimerRef.current = null;
      }, 560);
    });
  };

  const onLauncherClick = () => {
    if (hiddenRef.current) {
      restoreWidget();
      return;
    }
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }
    triggerSpin();
    setOpen((v) => !v);
  };

  const pushExchange = (userText: string, answer: ChatAnswer) => {
    const now = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: now, from: "user", text: userText },
      { id: now + 1, from: "bot", text: courseSafeReply(answer.reply), cta: answer.cta, chips: answer.chips },
    ]);
  };

  const askTopic = (topic: QuickTopic) => {
    pushExchange(topic.label, topic);
  };

  const askChip = (chip: ChatChip) => {
    pushExchange(chip.label, matchReply(chip.label));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    pushExchange(trimmed, matchReply(trimmed));
    setInput("");
  };

  if (!ready) return null;

  const size = typeof window === "undefined" ? 62 : launcherSize();
  const panelLeft = pos.x + size / 2 < (typeof window === "undefined" ? 0 : window.innerWidth / 2);
  const panelBelow = pos.y < 280;

  return (
    <div
      className={`dpap-chat-root${panelLeft ? " panel-left" : " panel-right"}${panelBelow ? " panel-below" : ""}${dragging ? " is-dragging" : ""}${hidden ? ` is-docked is-${edge}` : ""}`}
      style={{ left: pos.x, top: pos.y, width: size, height: size, right: "auto", bottom: "auto" }}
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
                {m.chips && m.chips.length > 0 && (
                  <div className="dpap-quick-grid dpap-msg-chips">
                    {m.chips.map((chip) => (
                      <button
                        key={chip.label}
                        type="button"
                        className="dpap-quick-btn"
                        onClick={() => askChip(chip)}
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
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
        {!hidden && (
          <button
            type="button"
            className="dpap-chat-hide"
            aria-label="Esconder asistente"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              hideWidget();
            }}
          >
            <Minus size={14} />
          </button>
        )}
        <button
          type="button"
          className={`dpap-chat-launcher${open ? " is-open" : ""}${dragging ? " is-dragging" : ""}${hidden ? " is-docked" : ""}${spinning ? " is-spinning" : ""}`}
          onPointerDown={onLauncherPointerDown}
          onPointerMove={onLauncherPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClick={onLauncherClick}
          aria-expanded={open}
          aria-label={hidden ? "Mostrar asistente Del Patio al Plato" : open ? "Cerrar asistente Del Patio al Plato" : "Abrir asistente Del Patio al Plato"}
        >
          <img src="/logo_dpap_isotipo.png" alt="Asistente Del Patio al Plato" width={62} height={62} />
        </button>
      </div>
    </div>
  );
}
