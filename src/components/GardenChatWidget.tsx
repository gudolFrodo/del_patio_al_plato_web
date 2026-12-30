import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Minus, Send, X } from "lucide-react";
import {
  CHECKOUT_COURSE_PATH,
  CHECKOUT_GUIDE_PATH,
  CONTACTO_PATH,
  COURSE_PATH,
  EBOOK_PATH,
  isCheckoutPath,
  isContactoPath,
  isCoursePath,
  isEbookPath,
  isGuideCheckoutPath,
  isSeedPath,
  isStorePath,
  normalizePath,
  STORE_PATH,
} from "@/lib/routes";
import { ISOTIPO_SRC } from "@/lib/brand";
import { usePreferencias } from "@/hooks/use_preferencias";
import type { IdiomaSitio } from "@/lib/preferencias";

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
type StoredChatState = {
  x: number;
  y: number;
  hidden: boolean;
  minimized: boolean;
  edge: DockEdge;
};
const CHAT_POS_STORAGE_KEY = "dpap_chat_pos_v1";
const DRAG_THRESHOLD = 6;
const DOCK_DRAG_THRESHOLD = 5;
const VIEW_PAD = 16;
const DOCK_PEEK_RATIO = 0.48;
const SNAP_MS = 550;
const DOCK_MS = 750;
const EDGE_PUSH_PX = 24;
const FLICK_VX = 0.85;
const DOUBLE_TAP_MS = 280;
const SINGLE_TAP_MS = 280;

const INFO_EMAIL = "info@delpatioalplato.com";
const DEL_PATIEROS_EMAIL = "delpatieros@delpatioalplato.com";

function fallbackChips(idioma: IdiomaSitio): ChatChip[] {
  if (idioma === "en") {
    return [
      { label: "Course “My first home garden”" },
      { label: "Guide “Your First Harvest”" },
      { label: "Do I need a lot of space?" },
      { label: "Guarantee and contact" },
    ];
  }
  return [
    { label: "Curso «Mi primer huerto en casa»" },
    { label: "Guía «Tu Primera Cosecha»" },
    { label: "¿Necesito mucho espacio?" },
    { label: "Garantía y contacto" },
  ];
}

function answersFor(idioma: IdiomaSitio) {
  const chips = fallbackChips(idioma);
  if (idioma === "en") {
    return {
      brand: {
        reply: "Del Patio al Plato · Urban Gardens & Green Moments is a Mexican urban-garden project for apartments, balconies, windows, and small patios. It was founded by Rodolfo Díaz Covarrubias Olivares and Ximena Eguiarte Van Marjweik, and when you come closer you join our community of DelPatieros. If you want to join now, join the DelPatieros. We will write when it is ready for you.",
        cta: { label: "Write to the community", href: CONTACTO_PATH },
      },
      course: {
        reply: "The “My first home garden” course is a step-by-step program from zero: 4 phases, 13 modules, short practical videos, and downloadable guides to set up your garden in any small space, with no previous experience. The launch price is $790 MXN (regular price $1,290 MXN), with a 30-calendar-day satisfaction guarantee after completing the course's Essential Path (62 videos). If later you want to save yourself some errands, visit Soluciones DPaP.",
        cta: { label: "See the course", href: COURSE_PATH },
      },
      ebook: {
        reply: "The “Your First Harvest” guide is a practical downloadable guide, ready to start your first home crops today. The provisional launch price is $390 MXN. You can also see it at /tu_primera_cosecha.",
        cta: { label: "Discover Your First Harvest", href: EBOOK_PATH },
      },
      space: {
        reply: "You can start with little: a sunny window, a balcony, a rooftop, or a small patio. A brief daily check is enough. It is designed for beginners, even if you feel that even a cactus would struggle with you.",
        cta: { label: "See the course", href: COURSE_PATH },
      },
      crops: {
        reply: "You can grow aromatic herbs (cilantro in 21–28 days, basil, mint), leafy greens (spinach, lettuce, arugula), safe sprouts, and potted vegetables such as cherry tomato, radish, and chili. Jar sprouts usually appear in 5–7 days and microgreens in 7–14 days. The timing is real, and eating always asks for hygiene: seeds meant for sprouting, drinking water, and washing before eating.",
        cta: { label: "See Your First Harvest", href: EBOOK_PATH },
      },
      guarantee: {
        reply: "The “My first home garden” course has a 30-calendar-day satisfaction guarantee, available when you complete the course's Essential Path (62 videos) and write to info@delpatioalplato.com. The “Your First Harvest” guide is a digital product with immediate download: once the file is delivered, the sale is final. Details are at /terminos_de_uso.",
        cta: { label: "Go to course enrollment", href: CHECKOUT_COURSE_PATH },
      },
      contact: {
        reply: `Glad to help. If your question is very specific, technical about your plant, or about support, write to ${INFO_EMAIL}. For DelPatieros community topics, the email is ${DEL_PATIEROS_EMAIL}.`,
        cta: { label: "Write to support", href: `mailto:${INFO_EMAIL}` },
      },
      fallback: {
        reply: `I do not want to invent an answer. Tell me a little more or choose one of these topics. If you prefer to talk with a person, write to ${INFO_EMAIL}.`,
        chips,
        cta: { label: "Write to support", href: `mailto:${INFO_EMAIL}` },
      },
    } as const satisfies Record<string, ChatAnswer>;
  }
  return {
    brand: {
      reply:
        "Del Patio al Plato · Huertos Urbanos & Momentos Verdes es un proyecto mexicano de huertos urbanos para departamentos, balcones, ventanas y patios pequeños. Lo fundaron Rodolfo Díaz Covarrubias Olivares y Ximena Eguiarte Van Marjweik, y al acercarte entras a nuestra comunidad de DelPatieros. Si quieres sumarte desde ahora, únete a los DelPatieros. Te avisamos en cuanto esté listo para ti.",
      cta: { label: "Escribir a la comunidad", href: CONTACTO_PATH },
    },
    course: {
      reply:
        "El curso «Mi primer huerto en casa» es un programa paso a paso desde cero: 4 fases, 13 módulos, videos cortos prácticos y guías descargables para instalar tu huerto en cualquier espacio pequeño, sin experiencia previa. El precio de lanzamiento es $790 MXN (precio regular $1,290 MXN), con garantía de satisfacción de 30 días naturales aplicable al completar la Ruta esencial del curso (62 videos). Si más adelante quieres ahorrarte vueltas, visita Soluciones DPaP.",
      cta: { label: "Ver el curso", href: COURSE_PATH },
    },
    ebook: {
      reply:
        "La guía «Tu Primera Cosecha» es una guía práctica descargable, ideal para empezar hoy mismo con tus primeros cultivos en casa. El precio provisional de lanzamiento es $390 MXN. También puedes verla en /tu_primera_cosecha.",
      cta: { label: "Conocer Tu Primera Cosecha", href: EBOOK_PATH },
    },
    space: {
      reply:
        "Sí se puede empezar con poco: una ventana soleada, un balcón, una azotea o un patio pequeño. Solo hace falta una revisión breve al día. Está pensado para principiantes, incluso si sientes que se te muere hasta un cactus.",
      cta: { label: "Ver el curso", href: COURSE_PATH },
    },
    crops: {
      reply:
        "Puedes cultivar hierbas aromáticas (cilantro en 21–28 días, albahaca, hierbabuena), hojas verdes (espinaca, lechuga, arúgula), brotes y germinados seguros, y hortalizas en maceta como jitomate cherry, rábano y chile. Los germinados en frasco suelen verse en 5–7 días y los microgreens en 7–14 días. Los tiempos son reales y el consumo siempre pide higiene: semillas para germinar, agua potable y lavar antes de comer.",
      cta: { label: "Ver Tu Primera Cosecha", href: EBOOK_PATH },
    },
    guarantee: {
      reply:
        "El curso «Mi primer huerto en casa» tiene garantía de satisfacción de 30 días naturales, aplicable cuando completes la Ruta esencial del curso (62 videos) y escribas a info@delpatioalplato.com. La guía «Tu Primera Cosecha» es un producto digital de descarga inmediata: una vez entregado el archivo, la venta es definitiva. Los detalles están en /terminos_de_uso.",
      cta: { label: "Ir a la inscripción del curso", href: CHECKOUT_COURSE_PATH },
    },
    contact: {
      reply:
        `Con gusto te acompaño. Si tu duda es muy específica, técnica de tu planta o de soporte, escríbenos a ${INFO_EMAIL}. Para temas de la comunidad de DelPatieros, el correo es ${DEL_PATIEROS_EMAIL}.`,
      cta: { label: "Escribir a soporte", href: `mailto:${INFO_EMAIL}` },
    },
    fallback: {
      reply:
        `No quiero inventarte una respuesta. Cuéntame un poco más o elige uno de estos temas. Si prefieres hablar con una persona, escríbenos a ${INFO_EMAIL}.`,
      chips,
      cta: { label: "Escribir a soporte", href: `mailto:${INFO_EMAIL}` },
    },
  } as const satisfies Record<string, ChatAnswer>;
}

function quickTopics(idioma: IdiomaSitio): QuickTopic[] {
  const answers = answersFor(idioma);
  if (idioma === "en") {
    return [
      { label: "What is Del Patio al Plato?", reply: answers.brand.reply, cta: answers.brand.cta },
      { label: "Course “My first home garden”", reply: answers.course.reply, cta: answers.course.cta },
      { label: "Guide “Your First Harvest”", reply: answers.ebook.reply, cta: answers.ebook.cta },
      { label: "Do I need a lot of space?", reply: answers.space.reply, cta: answers.space.cta },
    ];
  }
  return [
    { label: "¿Qué es Del Patio al Plato?", reply: answers.brand.reply, cta: answers.brand.cta },
    { label: "Curso «Mi primer huerto en casa»", reply: answers.course.reply, cta: answers.course.cta },
    { label: "Guía «Tu Primera Cosecha»", reply: answers.ebook.reply, cta: answers.ebook.cta },
    { label: "¿Necesito mucho espacio?", reply: answers.space.reply, cta: answers.space.cta },
  ];
}

function matchReply(input: string, idioma: IdiomaSitio): ChatAnswer {
  const answers = answersFor(idioma);
  const q = input.toLowerCase();
  if (/delpatieros|del patieros|patiero|comunidad|community|qui[eé]nes somos|who (are|is)|qui[eé]n(es)? (son|fund)|fundador|founder|rodolfo|ximena|qu[eé] es del patio|what is del patio|momentos verdes|green moments|huertos urbanos|urban gardens/.test(q)) {
    return answers.brand;
  }
  if (/delpatieros@|patiero@|comunidad de (del )?patieros/.test(q)) {
    return answers.brand;
  }
  if (/planta|plant|hoja|leaf|plaga|pest|amarill|yellow|hongo|fung|pulg[oó]n|aphid|mancha|spot|enferm|disease|soporte|support|contacto|contact|correo|email|humano|human|ayuda t[eé]cnica|technical|mi planta|my plant/.test(q)) {
    return answers.contact;
  }
  if (/garant[ií]a|guarantee|devoluci[oó]n|refund|reembolso|pago|payment|pagar|pay|acceso|access|celular|phone|computadora|computer|en l[ií]nea|online/.test(q)) {
    return answers.guarantee;
  }
  if (/ebook|gu[ií]a|guide|tu primera cosecha|your first harvest|tu primer brote|semilla|seed|descargable|download|\$?390/.test(q)) {
    return answers.ebook;
  }
  if (/curso|course|mi primer huerto|my first home garden|m[oó]dulo|module|fase|phase|\$?790|1,?290|inscri|enroll|certificado|certificate|incluye|include/.test(q)) {
    return answers.course;
  }
  if (/cilantro|albahaca|basil|hierbabuena|mint|espinaca|spinach|lechuga|lettuce|ar[uú]gula|germinad|sprout|brote|microgreen|jitomate|tomate|tomato|r[aá]bano|radish|chile|chili|cultiv|grow|cosecha|harvest|d[ií]as|days/.test(q)) {
    return answers.crops;
  }
  if (/espacio|space|balc[oó]n|balcony|patio|azotea|rooftop|ventana|window|depa|departamento|apartment|interior|luz|light|tiempo|time|revisi[oó]n|check|experiencia|experience|principiante|beginner|cactus|kit|maceta|pot/.test(q)) {
    return answers.space;
  }
  if (/precio|price|costo|cost|cuesta|how much/.test(q)) {
    return idioma === "en"
      ? {
          reply: "The “My first home garden” course is $790 MXN at launch (regular $1,290 MXN), with a 30-calendar-day guarantee after completing the course's Essential Path (62 videos). The “Your First Harvest” guide is $390 MXN at provisional launch and, because it downloads immediately, the sale is final.",
          chips: [
            { label: "Course “My first home garden”" },
            { label: "Guide “Your First Harvest”" },
          ],
        }
      : {
          reply:
            "El curso «Mi primer huerto en casa» está en $790 MXN de lanzamiento (regular $1,290 MXN), con garantía de 30 días naturales al completar la Ruta esencial del curso (62 videos). La guía «Tu Primera Cosecha» está en $390 MXN de lanzamiento provisional y, por ser de descarga inmediata, su venta es definitiva.",
          chips: [
            { label: "Curso «Mi primer huerto en casa»" },
            { label: "Guía «Tu Primera Cosecha»" },
          ],
        };
  }
  return answers.fallback;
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
    if (href === "#como-funciona" || href === "#preguntas") return `/${href}`;
    if (href === "#soluciones") return STORE_PATH;
    return href;
  }

  if (isStorePath(path)) {
    if (href === "#curso") return COURSE_PATH;
    if (href === "#acceso-fundador") return "/#acceso-fundador";
    if (href === "#como-funciona") return "/#como-funciona";
    if (href === "#soluciones") return STORE_PATH;
    if (href === "#preguntas") return "/#preguntas";
    return href;
  }

  if (isContactoPath(path)) {
    if (href === "#curso") return COURSE_PATH;
    if (href === "#acceso-fundador") return "/#acceso-fundador";
    if (href === "#como-funciona") return "/#como-funciona";
    if (href === "#soluciones") return STORE_PATH;
    if (href === "#preguntas") return "/#preguntas";
    return href;
  }

  if (isEbookPath(path) || isSeedPath(path)) {
    if (href === "#curso") return COURSE_PATH;
    if (href === "#acceso-fundador") return CHECKOUT_GUIDE_PATH;
    if (href === "#como-funciona") return "/#como-funciona";
    if (href === "#soluciones") return STORE_PATH;
    if (href === "#preguntas") return "#preguntas";
    return href;
  }

  if (isCheckoutPath(path)) {
    if (href === "#curso") return isGuideCheckoutPath(path) ? EBOOK_PATH : COURSE_PATH;
    if (href === "#acceso-fundador") return "#datos";
    if (href === "#como-funciona") return "/#como-funciona";
    if (href === "#soluciones") return STORE_PATH;
    return href.startsWith("#") ? `/${href}` : href;
  }

  return href;
}

function launcherSize() {
  return window.innerWidth <= 760 ? 50 : 62;
}

function isMobileChat() {
  return window.innerWidth <= 760;
}

function safeAreaInsetBottom() {
  if (typeof document === "undefined" || !document.body) return 0;
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;padding-bottom:env(safe-area-inset-bottom, 0px)";
  document.body.appendChild(probe);
  const inset = parseFloat(getComputedStyle(probe).paddingBottom) || 0;
  probe.remove();
  return inset;
}

function chatRightInset() {
  return isMobileChat() ? 16 : 20;
}

function chatBottomInset() {
  return isMobileChat() ? 14 + safeAreaInsetBottom() : 18;
}

function clampPos(x: number, y: number, size = launcherSize()): ChatPos {
  const maxX = Math.max(VIEW_PAD, window.innerWidth - size - chatRightInset());
  const maxY = Math.max(VIEW_PAD, window.innerHeight - size - chatBottomInset());
  return {
    x: Math.min(Math.max(VIEW_PAD, x), maxX),
    y: Math.min(Math.max(VIEW_PAD, y), maxY),
  };
}

function dragClampPos(x: number, y: number, size = launcherSize()): ChatPos {
  const maxY = Math.max(VIEW_PAD, window.innerHeight - size - chatBottomInset());
  const minX = -Math.round(size * 0.55);
  const maxX = window.innerWidth - Math.round(size * 0.45);
  return {
    x: Math.min(Math.max(minX, x), maxX),
    y: Math.min(Math.max(VIEW_PAD, y), maxY),
  };
}

function shouldDockEdge(x: number, pointerX: number, vx: number, size = launcherSize()): DockEdge | null {
  const vw = window.innerWidth;
  const nearRight = x + size / 2 >= vw - 88 || pointerX >= vw - 72;
  const nearLeft = x + size / 2 <= 88 || pointerX <= 72;
  const pastRight = pointerX >= vw - EDGE_PUSH_PX || x + size >= vw - 4;
  const pastLeft = pointerX <= EDGE_PUSH_PX || x <= 4;
  const flickRight = vx >= FLICK_VX && nearRight;
  const flickLeft = vx <= -FLICK_VX && nearLeft;
  if ((nearRight && pastRight) || flickRight) return "right";
  if ((nearLeft && pastLeft) || flickLeft) return "left";
  return null;
}

function dockPos(edge: DockEdge, y: number, size = launcherSize()): ChatPos {
  const peek = Math.round(size * DOCK_PEEK_RATIO);
  const maxY = Math.max(VIEW_PAD, window.innerHeight - size - chatBottomInset());
  return {
    x: edge === "left" ? peek - size : window.innerWidth - peek,
    y: Math.min(Math.max(VIEW_PAD, y), maxY),
  };
}

function nearestEdge(x: number, size = launcherSize()): DockEdge {
  return x + size / 2 < window.innerWidth / 2 ? "left" : "right";
}

function snapPos(x: number, y: number, size = launcherSize()): ChatPos {
  const edge = nearestEdge(x, size);
  const snappedX = edge === "left" ? VIEW_PAD : window.innerWidth - size - chatRightInset();
  return clampPos(snappedX, y, size);
}

function defaultPos(): ChatPos {
  const size = launcherSize();
  return clampPos(
    window.innerWidth - size - chatRightInset(),
    window.innerHeight - size - chatBottomInset(),
    size,
  );
}

function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const sampleX = (t: number) => ((1 - 3 * x2 + 3 * x1) * t + (3 * x2 - 6 * x1)) * t * t + 3 * x1 * t;
  const sampleY = (t: number) => ((1 - 3 * y2 + 3 * y1) * t + (3 * y2 - 6 * y1)) * t * t + 3 * y1 * t;
  const sampleDX = (t: number) => (3 * (1 - 3 * x2 + 3 * x1) * t + 2 * (3 * x2 - 6 * x1)) * t + 3 * x1;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const dx = sampleDX(t);
      if (Math.abs(dx) < 1e-6) break;
      t -= (sampleX(t) - x) / dx;
    }
    return sampleY(Math.min(1, Math.max(0, t)));
  };
}

const SNAP_EASE = cubicBezier(0.34, 1.45, 0.64, 1);
const DOCK_EASE = cubicBezier(0.22, 1, 0.36, 1);

const PANEL_EDGE = 12;
const PANEL_GAP = 12;
const PANEL_MAX_W = 360;
const PANEL_MAX_H = 520;
const PANEL_MIN_H = 220;

function headerBottomPx() {
  if (typeof document === "undefined") return 76;
  return document.querySelector("header")?.getBoundingClientRect().bottom ?? 76;
}

function panelLayout(pos: ChatPos, size: number) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const headerBottom = headerBottomPx();
  const ceiling = headerBottom + PANEL_EDGE;
  const floor = vh - PANEL_EDGE;
  const width = Math.min(PANEL_MAX_W, Math.max(240, vw - PANEL_EDGE * 2));
  const maxHeightCap = Math.max(PANEL_MIN_H, vh - headerBottom - 28);
  const spaceAbove = pos.y - PANEL_GAP - ceiling;
  const spaceBelow = floor - (pos.y + size + PANEL_GAP);
  const upperHalf = pos.y + size / 2 < vh / 2;
  const openBelow = upperHalf || spaceAbove < PANEL_MIN_H;

  let top: number;
  let maxHeight: number;
  if (openBelow) {
    top = Math.max(ceiling, pos.y + size + PANEL_GAP);
    maxHeight = Math.min(PANEL_MAX_H, maxHeightCap, Math.max(PANEL_MIN_H, floor - top));
  } else {
    maxHeight = Math.min(PANEL_MAX_H, maxHeightCap, Math.max(PANEL_MIN_H, spaceAbove));
    top = pos.y - PANEL_GAP - maxHeight;
    if (top < ceiling) {
      top = ceiling;
      maxHeight = Math.min(PANEL_MAX_H, maxHeightCap, Math.max(PANEL_MIN_H, floor - top));
    }
  }

  if (top + maxHeight > floor) {
    maxHeight = Math.max(PANEL_MIN_H, floor - top);
    if (top + maxHeight > floor) top = Math.max(ceiling, floor - maxHeight);
  }

  const preferLeft = pos.x + size / 2 < vw / 2;
  let left = preferLeft ? pos.x : pos.x + size - width;
  left = Math.min(Math.max(PANEL_EDGE, left), Math.max(PANEL_EDGE, vw - width - PANEL_EDGE));

  return { top, left, width, maxHeight, openBelow, headerBottom };
}

function readStoredChatState(): StoredChatState | null {
  try {
    const raw = localStorage.getItem(CHAT_POS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredChatState>;
    if (typeof parsed.x !== "number" || typeof parsed.y !== "number") return null;
    if (!Number.isFinite(parsed.x) || !Number.isFinite(parsed.y)) return null;
    return {
      x: parsed.x,
      y: parsed.y,
      hidden: Boolean(parsed.hidden),
      minimized: Boolean(parsed.minimized),
      edge: parsed.edge === "left" ? "left" : "right",
    };
  } catch {
    return null;
  }
}

function writeStoredChatState(state: StoredChatState) {
  try {
    localStorage.setItem(CHAT_POS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* private mode / blocked storage */
  }
}

function clampRestoredPos(stored: StoredChatState | null): StoredChatState {
  if (!stored) {
    return { ...defaultPos(), hidden: false, minimized: false, edge: "right" };
  }
  const edge = stored.edge === "left" || stored.edge === "right" ? stored.edge : nearestEdge(stored.x);
  if (stored.hidden) {
    const docked = dockPos(edge, stored.y);
    return { x: docked.x, y: docked.y, hidden: true, minimized: true, edge };
  }
  const clamped = clampPos(stored.x, stored.y);
  return { x: clamped.x, y: clamped.y, hidden: false, minimized: stored.minimized, edge };
}

function initialChatState(): StoredChatState {
  if (typeof window === "undefined") {
    return { x: 0, y: 0, hidden: false, minimized: false, edge: "right" };
  }
  return clampRestoredPos(readStoredChatState());
}

function shouldLockPageScroll() {
  return window.innerWidth <= 760 || window.matchMedia("(pointer: coarse)").matches;
}

function isChatMessagesTarget(target: EventTarget | null) {
  return target instanceof Element && Boolean(target.closest(".dpap-chat-messages"));
}

export function GardenChatWidget() {
  const { idioma, t } = usePreferencias();
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(() => initialChatState().minimized);
  const [input, setInput] = useState("");
  const [hidden, setHidden] = useState(() => initialChatState().hidden);
  const [edge, setEdge] = useState<DockEdge>(() => initialChatState().edge);
  const [pos, setPos] = useState<ChatPos>(() => {
    const initial = initialChatState();
    return { x: initial.x, y: initial.y };
  });
  const [ready, setReady] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [layoutTick, setLayoutTick] = useState(0);
  const greeting = t(
    "¡Hola! Soy el asistente de Del Patio al Plato. Puedo contarte del curso «Mi primer huerto en casa», de la guía «Tu Primera Cosecha» o de cómo empezar en poco espacio.",
    "Hello! I am the Del Patio al Plato assistant. I can tell you about the “My first home garden” course, the “Your First Harvest” guide, or how to start in a small space.",
  );
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 1,
      from: "bot",
      text: greeting,
    },
  ]);
  const [usedChipLabels, setUsedChipLabels] = useState<string[]>([]);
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
  const motionRef = useRef<number | null>(null);
  const spinTimerRef = useRef<number | null>(null);
  const tapTimerRef = useRef<number | null>(null);
  const lastTapRef = useRef(0);
  const lockedScrollYRef = useRef(0);
  posRef.current = pos;
  hiddenRef.current = hidden;
  edgeRef.current = edge;

  const stopMotion = () => {
    if (motionRef.current != null) {
      cancelAnimationFrame(motionRef.current);
      motionRef.current = null;
    }
  };

  const animatePos = (target: ChatPos, duration: number, ease: (t: number) => number, clampFrame: (x: number, y: number) => ChatPos) => {
    stopMotion();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || duration <= 0) {
      const settled = clampFrame(target.x, target.y);
      setPos(settled);
      return settled;
    }
    const start = posRef.current;
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const e = ease(t);
      const next = clampFrame(start.x + (target.x - start.x) * e, start.y + (target.y - start.y) * e);
      setPos(next);
      if (t < 1) {
        motionRef.current = requestAnimationFrame(step);
      } else {
        motionRef.current = null;
        const settled = clampFrame(target.x, target.y);
        setPos(settled);
      }
    };
    motionRef.current = requestAnimationFrame(step);
    return target;
  };

  useEffect(() => {
    setMessages([{ id: 1, from: "bot", text: greeting }]);
    setUsedChipLabels([]);
  }, [greeting]);

  useEffect(() => {
    const restored = clampRestoredPos(readStoredChatState());
    setPos({ x: restored.x, y: restored.y });
    setHidden(restored.hidden);
    setEdge(restored.edge);
    setMinimized(restored.minimized);
    setReady(true);
    return () => {
      stopMotion();
      if (spinTimerRef.current != null) window.clearTimeout(spinTimerRef.current);
      if (tapTimerRef.current != null) window.clearTimeout(tapTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    writeStoredChatState({ x: pos.x, y: pos.y, hidden, minimized, edge });
  }, [ready, pos, hidden, minimized, edge]);

  useEffect(() => {
    if (!open || hidden || !shouldLockPageScroll()) return;

    const scrollY = lockedScrollYRef.current || window.scrollY;
    const html = document.documentElement;
    const body = document.body;
    const prev = {
      htmlOverflow: html.style.overflow,
      htmlOverscroll: html.style.overscrollBehavior,
      bodyOverflow: body.style.overflow,
      bodyOverscroll: body.style.overscrollBehavior,
      bodyTouchAction: body.style.touchAction,
    };

    html.classList.add("dpap-chat-scroll-lock");
    body.classList.add("dpap-chat-scroll-lock");
    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";
    body.style.touchAction = "none";
    window.scrollTo(0, scrollY);

    const freezeScroll = () => {
      if (window.scrollY !== scrollY) window.scrollTo(0, scrollY);
    };
    const preventBackgroundScroll = (event: Event) => {
      if (isChatMessagesTarget(event.target)) return;
      event.preventDefault();
    };

    window.addEventListener("scroll", freezeScroll, { passive: true });
    document.addEventListener("touchmove", preventBackgroundScroll, { passive: false });
    document.addEventListener("wheel", preventBackgroundScroll, { passive: false });

    return () => {
      window.removeEventListener("scroll", freezeScroll);
      document.removeEventListener("touchmove", preventBackgroundScroll);
      document.removeEventListener("wheel", preventBackgroundScroll);
      html.classList.remove("dpap-chat-scroll-lock");
      body.classList.remove("dpap-chat-scroll-lock");
      html.style.overflow = prev.htmlOverflow;
      html.style.overscrollBehavior = prev.htmlOverscroll;
      body.style.overflow = prev.bodyOverflow;
      body.style.overscrollBehavior = prev.bodyOverscroll;
      body.style.touchAction = prev.bodyTouchAction;
      window.scrollTo(0, scrollY);
    };
  }, [open, hidden]);

  useEffect(() => {
    const onResize = () => {
      stopMotion();
      setPos((prev) => (hiddenRef.current ? dockPos(edgeRef.current, prev.y) : clampPos(prev.x, prev.y)));
    };
    const onViewport = () => setLayoutTick((n) => n + 1);
    window.addEventListener("resize", onResize);
    window.addEventListener("resize", onViewport);
    window.addEventListener("scroll", onViewport, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("resize", onViewport);
      window.removeEventListener("scroll", onViewport);
    };
  }, []);

  const hideWidget = (forcedEdge?: DockEdge) => {
    stopMotion();
    const nextEdge = forcedEdge ?? nearestEdge(posRef.current.x);
    const docked = dockPos(nextEdge, posRef.current.y);
    setOpen(false);
    setMinimized(true);
    setHidden(true);
    setEdge(nextEdge);
    animatePos(docked, DOCK_MS, DOCK_EASE, (_x, y) => dockPos(nextEdge, y));
  };

  const restoreWidget = () => {
    stopMotion();
    const restored = snapPos(
      edgeRef.current === "left" ? VIEW_PAD : window.innerWidth - launcherSize() - chatRightInset(),
      posRef.current.y,
    );
    setHidden(false);
    animatePos(restored, DOCK_MS, DOCK_EASE, clampPos);
  };

  const onLauncherPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    stopMotion();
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
    if (tapTimerRef.current != null) {
      window.clearTimeout(tapTimerRef.current);
      tapTimerRef.current = null;
    }
    lastTapRef.current = 0;
    if (hiddenRef.current) {
      hiddenRef.current = false;
      setHidden(false);
    }
    setDragging(true);
    setOpen(false);
    setMinimized(true);
    setPos(dragClampPos(drag.origX + dx, drag.origY + dy));
  };

  const endDrag = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    drag.pointerId = -1;
    if (drag.moved) {
      const size = launcherSize();
      const dockEdge = shouldDockEdge(posRef.current.x, e.clientX, drag.vx, size);
      if (dockEdge) {
        hideWidget(dockEdge);
      } else {
        const next = clampPos(posRef.current.x, posRef.current.y);
        const nextEdge = nearestEdge(next.x);
        const snapped = snapPos(next.x, next.y);
        setHidden(false);
        setEdge(nextEdge);
        animatePos(snapped, SNAP_MS, SNAP_EASE, clampPos);
      }
    }
    setDragging(false);
  };

  const clearTapTimer = () => {
    if (tapTimerRef.current != null) {
      window.clearTimeout(tapTimerRef.current);
      tapTimerRef.current = null;
    }
  };

  const handleLauncherTap = () => {
    const now = Date.now();
    if (now - lastTapRef.current <= DOUBLE_TAP_MS) {
      clearTapTimer();
      lastTapRef.current = 0;
      if (hiddenRef.current) restoreWidget();
      else hideWidget();
      return;
    }
    lastTapRef.current = now;
    clearTapTimer();
    tapTimerRef.current = window.setTimeout(() => {
      tapTimerRef.current = null;
      lastTapRef.current = 0;
      if (hiddenRef.current) {
        restoreWidget();
        return;
      }
      triggerSpin();
      setOpen((v) => {
        if (!v) {
          lockedScrollYRef.current = window.scrollY;
          setMinimized(false);
          return true;
        }
        setMinimized(true);
        return false;
      });
    }, SINGLE_TAP_MS);
  };

  const triggerSpin = () => {
    setSpinning(false);
    if (spinTimerRef.current != null) window.clearTimeout(spinTimerRef.current);
    window.requestAnimationFrame(() => {
      setSpinning(true);
      spinTimerRef.current = window.setTimeout(() => {
        setSpinning(false);
        spinTimerRef.current = null;
      }, 760);
    });
  };

  const onLauncherClick = () => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }
    handleLauncherTap();
  };

  const pushExchange = (userText: string, answer: ChatAnswer) => {
    const now = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: now, from: "user", text: userText },
      { id: now + 1, from: "bot", text: courseSafeReply(answer.reply), cta: answer.cta, chips: answer.chips },
    ]);
  };

  const markChipUsed = (label: string) => {
    setUsedChipLabels((prev) => (prev.includes(label) ? prev : [...prev, label]));
  };

  const remainingQuickTopics = quickTopics(idioma).filter((topic) => !usedChipLabels.includes(topic.label));

  const askTopic = (topic: QuickTopic) => {
    markChipUsed(topic.label);
    pushExchange(topic.label, topic);
  };

  const askChip = (chip: ChatChip) => {
    markChipUsed(chip.label);
    pushExchange(chip.label, matchReply(chip.label, idioma));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    pushExchange(trimmed, matchReply(trimmed, idioma));
    setInput("");
  };

  if (!ready) return null;

  const size = typeof window === "undefined" ? 62 : launcherSize();
  const panelLeft = pos.x + size / 2 < (typeof window === "undefined" ? 0 : window.innerWidth / 2);
  const layout = typeof window === "undefined" ? null : panelLayout(pos, size);
  void layoutTick;
  const panelStyle: CSSProperties | undefined = layout
    ? {
        position: "fixed",
        zIndex: 99999,
        top: layout.top,
        left: layout.left,
        right: "auto",
        bottom: "auto",
        width: layout.width,
        maxHeight: `min(${layout.maxHeight}px, calc(100dvh - ${layout.headerBottom}px - 28px))`,
      }
    : undefined;

  const widget = (
    <div
      className={`dpap-chat-root${panelLeft ? " panel-left" : " panel-right"}${layout?.openBelow ? " panel-below" : ""}${dragging ? " is-dragging" : ""}${hidden ? ` is-docked is-${edge}` : ""}`}
      style={{ left: pos.x, top: pos.y, width: size, height: size, right: "auto", bottom: "auto", zIndex: 99999 }}
      aria-live="polite"
    >
      {open && !hidden && (
        <section className="dpap-chat-panel" role="dialog" aria-label={t("Asistente Del Patio al Plato", "Del Patio al Plato assistant")} style={panelStyle}>
          <header className="dpap-chat-head">
            <div className="dpap-chat-brand">
              <span className="dpap-chat-avatar">
                <img src={ISOTIPO_SRC} alt="" width={36} height={36} />
              </span>
              <div>
                <strong>Del Patio al Plato</strong>
                <span>{t("Asistente de huerto y curso", "Garden and course assistant")}</span>
              </div>
            </div>
            <button
              type="button"
              className="dpap-chat-close"
              onClick={() => {
                setOpen(false);
                setMinimized(true);
              }}
              aria-label={t("Cerrar asistente", "Close assistant")}
            >
              <X size={18} />
            </button>
          </header>

          <div className="dpap-chat-body dpap-chat-messages">
            {messages.map((m) => (
              <div key={m.id} className={`dpap-msg dpap-msg-${m.from}`}>
                <p>{m.text}</p>
                {m.cta && (
                  <a
                    href={resolveChatHref(m.cta.href)}
                    className="dpap-msg-cta"
                    onClick={() => {
                      setOpen(false);
                      setMinimized(true);
                    }}
                  >
                    {m.cta.label} <ArrowRight size={14} />
                  </a>
                )}
                {m.chips && m.chips.some((chip) => !usedChipLabels.includes(chip.label)) && (
                  <div className="dpap-quick-grid dpap-msg-chips">
                    {m.chips.filter((chip) => !usedChipLabels.includes(chip.label)).map((chip) => (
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
            {remainingQuickTopics.length > 0 && (
              <div className="dpap-quick-grid">
                {remainingQuickTopics.map((topic) => (
                  <button
                    key={topic.label}
                    type="button"
                    className="dpap-quick-btn"
                    onClick={() => askTopic(topic)}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className="dpap-chat-form" onSubmit={onSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("Escribe tu duda sobre el curso…", "Write your question about the course…")}
              aria-label={t("Escribe tu duda", "Write your question")}
            />
            <button type="submit" aria-label={t("Enviar pregunta", "Send question")} className="dpap-send-btn">
              <Send size={16} />
            </button>
          </form>
        </section>
      )}

      <div
        className={`dpap-chat-launcher-wrap${minimized && !open ? " is-minimized" : ""}`}
        style={{ width: size, height: size }}
      >
        {!hidden && (
          <button
            type="button"
            className="dpap-chat-hide"
            aria-label={t("Esconder asistente", "Hide assistant")}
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
          className={`dpap-chat-launcher${open ? " is-open" : ""}${dragging ? " is-dragging" : ""}${hidden ? " is-docked" : ""}${spinning ? " is-spinning" : ""}${minimized && !open ? " is-minimized" : ""}`}
          onPointerDown={onLauncherPointerDown}
          onPointerMove={(e) => {
            if (dragRef.current.pointerId === e.pointerId) e.preventDefault();
            onLauncherPointerMove(e);
          }}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClick={onLauncherClick}
          onDoubleClick={(e) => e.preventDefault()}
          aria-expanded={open}
          aria-label={hidden ? t("Mostrar asistente Del Patio al Plato", "Show Del Patio al Plato assistant") : open ? t("Cerrar asistente Del Patio al Plato", "Close Del Patio al Plato assistant") : t("Abrir asistente Del Patio al Plato", "Open Del Patio al Plato assistant")}
        >
          <img src={ISOTIPO_SRC} alt={t("Asistente Del Patio al Plato", "Del Patio al Plato assistant")} width={62} height={62} />
        </button>
      </div>
    </div>
  );

  return typeof document === "undefined" ? widget : createPortal(widget, document.body);
}
