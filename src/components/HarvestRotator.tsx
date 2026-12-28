import { useEffect, useState } from "react";

const CROPS = [
  { crop: "Germinados", min: 5, max: 12 },
  { crop: "Microgreens", min: 8, max: 16 },
  { crop: "Rábano", min: 25, max: 35 },
  { crop: "Lechuga", min: 30, max: 45 },
  { crop: "Espinaca", min: 35, max: 45 },
  { crop: "Jitomate", min: 80, max: 90 },
  { crop: "Chile", min: 75, max: 90 },
  { crop: "Zanahoria", min: 70, max: 80 },
  { crop: "Pepino", min: 55, max: 70 },
] as const;

const HOLD_MS = 3200;
const FLIP_MS = 580;
const DIGIT_STAGGER_MS = 60;
const FLIP_TOTAL_MS = FLIP_MS + DIGIT_STAGGER_MS * 3;

function pad2(value: number) {
  return String(value).padStart(2, "0");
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
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [reduced, setReduced] = useState(false);
  const current = CROPS[index];
  const prior = CROPS[previous];
  const currentDigits = digitsOf(current);
  const priorDigits = digitsOf(prior);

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
        <span className="harvest-label">Primera cosecha</span>
        <p className="harvest-question">¿En cuánto tiempo cosechas?</p>
      </div>

      <div className="harvest-board" aria-live="polite">
        <p className="sr-only">
          {current.crop}, {current.min} a {current.max} días
        </p>
        <SplitFlap
          value={current.crop}
          previous={prior.crop}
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
        <span className="harvest-dias">días</span>
      </div>
    </div>
  );
}
