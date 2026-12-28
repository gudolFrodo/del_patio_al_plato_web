import { Isotipo } from "@/components/BrandMarks";

export type NavLink = { href: string; label: string; cta?: boolean };

export function SiteHeader({
  compact,
  introVisible,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  brandHref,
  links,
}: {
  compact: boolean;
  introVisible: boolean;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  brandHref: string;
  links: NavLink[];
}) {
  return (
    <header className={`site-header${compact ? " is-compact" : ""}`}>
      <div className="wrap header-inner">
        <a href={brandHref} className={`brand${introVisible ? " is-intro" : ""}`} aria-label="Del Patio al Plato, inicio">
          <span className="header-logo-wrap"><Isotipo className="header-logo" /></span>
          <span className="header-brand-clip"><span className="brand-name header-brand-name">Del Patio al Plato</span></span>
        </a>
        <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="nav-principal" onClick={onToggleMenu}>
          {menuOpen ? "Cerrar" : "Menú"}
        </button>
        <nav id="nav-principal" aria-label="Navegación principal" className={menuOpen ? "is-open" : ""} onClick={onCloseMenu}>
          {links.map((link) => (
            <a key={link.href + link.label} href={link.href} className={link.cta ? "nav-cta" : undefined}>{link.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
