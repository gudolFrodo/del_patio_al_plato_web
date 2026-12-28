import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CROPS = [
  { crop: "Germinados en frasco", range: "5–7 días" },
  { crop: "Microgreens de rábano", range: "8–12 días" },
  { crop: "Microgreens de albahaca", range: "12–16 días" },
  { crop: "Cilantro", range: "21–28 días" },
  { crop: "Rábano en maceta", range: "25–35 días" },
  { crop: "Lechuga de hoja suelta", range: "30–45 días" },
  { crop: "Espinaca", range: "35–45 días" },
  { crop: "Jitomate", range: "80–90 días" },
  { crop: "Chile jalapeño", range: "75–90 días" },
] as const;

export function HarvestRotator() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [rollKey, setRollKey] = useState(0);
  const current = CROPS[index];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % CROPS.length);
      setRollKey((k) => k + 1);
    }, 3000);
    return () => window.clearInterval(id);
  }, [paused, reduced]);

  const goTo = (next: number) => {
    const wrapped = (next + CROPS.length) % CROPS.length;
    setIndex(wrapped);
    setRollKey((k) => k + 1);
  };

  return (
    <div
      className="harvest"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="harvest-head">
        <span className="harvest-label">Primera cosecha</span>
        <p className="harvest-question">¿En cuánto tiempo cosechas?</p>
      </div>

      <div className="harvest-stage">
        <button type="button" className="harvest-arrow" onClick={() => goTo(index - 1)} aria-label="Cultivo anterior">
          <ChevronLeft size={18} />
        </button>
        <div className="harvest-now" aria-live="polite">
          <p className="harvest-crop">{current.crop}</p>
          <p className={`harvest-days${reduced ? "" : " is-rolling"}`} key={rollKey}>
            {current.range}
          </p>
        </div>
        <button type="button" className="harvest-arrow" onClick={() => goTo(index + 1)} aria-label="Cultivo siguiente">
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="harvest-pills" role="tablist" aria-label="Cultivos y tiempos de cosecha">
        {CROPS.map((item, i) => (
          <button
            key={item.crop}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={`harvest-pill${i === index ? " is-active" : ""}`}
            onClick={() => goTo(i)}
          >
            {item.crop}
          </button>
        ))}
      </div>
    </div>
  );
}
