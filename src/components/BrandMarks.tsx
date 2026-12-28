import { IMAGOTIPO_SRC, ISOTIPO_SRC } from "@/lib/brand";

export function Isotipo({ className = "" }: { className?: string }) {
  return <img className={className} src={ISOTIPO_SRC} alt="" aria-hidden="true" width="1600" height="1600" />;
}

export function Imagotipo({ className = "", eager = false }: { className?: string; eager?: boolean }) {
  return (
    <img
      className={className}
      src={IMAGOTIPO_SRC}
      alt="Logo oficial de Del Patio al Plato: semilla, plato, pala, tridente y listoncito"
      width="1600"
      height="1210"
      fetchPriority={eager ? "high" : "auto"}
      loading={eager ? "eager" : "lazy"}
    />
  );
}

export function HeroLeaf() {
  return (
    <svg className="hero-leaf" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21c0-6 3-10 8-12-1 6-4 10-8 12z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 21c0-6-3-10-8-12 1 6 4 10 8 12z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 21V9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
