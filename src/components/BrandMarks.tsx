import { usePreferencias } from "@/hooks/use_preferencias";
import { IMAGOTIPO_SRC, ISOTIPO_SRC } from "@/lib/brand";

export function Isotipo({ className = "" }: { className?: string }) {
  return <img className={className} src={ISOTIPO_SRC} alt="" aria-hidden="true" width="1600" height="1600" loading="eager" decoding="sync" />;
}

export function Imagotipo({ className = "", eager = false }: { className?: string; eager?: boolean }) {
  const { t } = usePreferencias();
  return (
    <img
      className={className}
      src={IMAGOTIPO_SRC}
      alt={t(
        "Logo oficial de Del Patio al Plato: semilla, plato, pala, tridente y listoncito",
        "Official Del Patio al Plato logo: seed, plate, trowel, fork, and ribbon",
      )}
      width="1600"
      height="1210"
      fetchPriority={eager ? "high" : "auto"}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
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
