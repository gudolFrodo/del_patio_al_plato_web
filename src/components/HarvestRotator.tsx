import { useEffect, useState } from "react";
import { usePreferencias } from "@/hooks/use_preferencias";

const CROPS = [
  { crop: { es: "Germinados", en: "Sprouts" }, min: 5, max: 12 },
  { crop: { es: "Microgreens", en: "Microgreens" }, min: 8, max: 16 },
  { crop: { es: "Rábano", en: "Radish" }, min: 25, max: 35 },
  { crop: { es: "Lechuga", en: "Lettuce" }, min: 30, max: 45 },
  { crop: { es: "Espinaca", en: "Spinach" }, min: 35, max: 45 },
  { crop: { es: "Jitomate", en: "Tomato" }, min: 80, max: 90 },
  { crop: { es: "Chile", en: "Chili" }, min: 75, max: 90 },
  { crop: { es: "Zanahoria", en: "Carrot" }, min: 70, max: 80 },
  { crop: { es: "Pepino", en: "Cucumber" }, min: 55, max: 70 },
] as const;

const HOLD_MS = 3200;
const FLIP_MS = 580;
const DIGIT_STAGGER_MS = 60;
const FLIP_TOTAL_MS = FLIP_MS + DIGIT_STAGGER_MS * 3;

function pad2(value: number) {
  return String(value).padStart(2, "0");
}

function cropName(item: (typeof CROPS)[number], idioma: "es" | "en") {
  return item.crop[idioma];
}

function digitsOf(item: (typeof CROPS)[number]) {
  const start = pad2(item.min);
  const end = pad2(item.max);
  return [start[0], start[1], end[0], end[1]] as const;
}

function SplitFlap({
  value,
  previous,
  flipping,
  delay = 0,
  reduced,
  variant,
}: {
  value: string;
  previous: string;
  flipping: boolean;
  delay?: number;
  reduced: boolean;
  variant: "crop" | "digit";
}) {
  const [phase, setPhase] = useState<"idle" | "armed" | "flip">("idle");
  const [from, setFrom] = useState(value);
  const [to, setTo] = useState(value);

  useEffect(() => {
    if (!flipping || reduced || previous === value) {
      setFrom(value);
      setTo(value);
      setPhase("idle");
      return;
    }

    setFrom(previous);
    setTo(value);
    setPhase("armed");

    const startId = window.setTimeout(() => setPhase("flip"), delay);
    const endId = window.setTimeout(() => {
      setFrom(value);
      setTo(value);
      setPhase("idle");
    }, delay + FLIP_MS);

    return () => {
      window.clearTimeout(startId);
      window.clearTimeout(endId);
    };
  }, [flipping, previous, value, delay, reduced]);

  const shownTop = phase === "flip" ? to : from;
  const shownBottom = phase === "idle" ? to : from;

  return (
    <span
      className={`split-flap split-flap-${variant}${phase === "flip" ? " is-flipping" : ""}`}
      aria-hidden="true"
    >
      <span className="split-flap-face split-flap-top">
        <span>{shownTop}</span>
      </span>
      <span className="split-flap-face split-flap-bottom">
        <span>{shownBottom}</span>
      </span>
      {phase === "flip" ? (
        <>
          <span className="split-flap-leaf split-flap-leaf-top">
            <span>{from}</span>
          </span>
          <span className="split-flap-leaf split-flap-leaf-bottom">
            <span>{to}</span>
          </span>
        </>
      ) : null}
      <span className="split-flap-hinge" />
    </span>
  );
}

export function HarvestRotator() {
  const { idioma, t } = usePreferencias();
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [reduced, setReduced] = useState(false);
  const current = CROPS[index];
  const prior = CROPS[previous];
  const currentDigits = digitsOf(current);
  const priorDigits = digitsOf(prior);
  const currentCrop = cropName(current, idioma);
  const priorCrop = cropName(prior, idioma);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let timer = 0;

    const loop = () => {
      timer = window.setTimeout(() => {
        if (cancelled) return;
        setIndex((currentIndex) => {
          setPrevious(currentIndex);
          return (currentIndex + 1) % CROPS.length;
        });
        if (reduced) {
          loop();
          return;
        }
        setFlipping(true);
        timer = window.setTimeout(() => {
          if (cancelled) return;
          setFlipping(false);
          loop();
        }, FLIP_TOTAL_MS);
      }, HOLD_MS);
    };

    loop();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [reduced]);

  return (
    <div className="harvest" id="tiempos-cosecha">
      <div className="harvest-head">
        <span className="harvest-label">{t("Primera cosecha", "First harvest")}</span>
        <p className="harvest-question">{t("¿En cuánto tiempo cosechas?", "How soon can you harvest?")}</p>
      </div>

      <div className="harvest-board" aria-live="polite">
        <p className="sr-only">
          {currentCrop}, {current.min} {t("a", "to")} {current.max} {t("días", "days")}
        </p>
        <SplitFlap
          value={currentCrop}
          previous={priorCrop}
          flipping={flipping}
          reduced={reduced}
          variant="crop"
        />
        <div className="harvest-score" aria-hidden="true">
          <SplitFlap value={currentDigits[0]} previous={priorDigits[0]} flipping={flipping} delay={0} reduced={reduced} variant="digit" />
          <SplitFlap value={currentDigits[1]} previous={priorDigits[1]} flipping={flipping} delay={DIGIT_STAGGER_MS} reduced={reduced} variant="digit" />
          <span className="harvest-dash">–</span>
          <SplitFlap value={currentDigits[2]} previous={priorDigits[2]} flipping={flipping} delay={DIGIT_STAGGER_MS * 2} reduced={reduced} variant="digit" />
          <SplitFlap value={currentDigits[3]} previous={priorDigits[3]} flipping={flipping} delay={DIGIT_STAGGER_MS * 3} reduced={reduced} variant="digit" />
        </div>
        <span className="harvest-dias">{t("días", "days")}</span>
      </div>
    </div>
  );
}
