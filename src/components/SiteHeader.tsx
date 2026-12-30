import { useEffect, useId, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { ChevronDown, Info } from "lucide-react";
import { Isotipo } from "@/components/BrandMarks";
import { HeaderPrefs } from "@/components/header_prefs";
import { usePreferencias } from "@/hooks/use_preferencias";
import {
  isCoursePath,
  normalizePath,
} from "@/lib/routes";

export type NavChild = { href: string; label: string; subtitle?: string };
export type NavLink = { href: string; label: string; cta?: boolean; children?: NavChild[] };

const DEL_PATIEROS_LABEL = "DelPatieros";

function isDelPatierosLink(link: NavLink) {
  return link.label === DEL_PATIEROS_LABEL;
}

function defaultDelPatierosHref() {
  if (typeof window === "undefined") return "/#acceso-fundador";
  const path = normalizePath(window.location.pathname);
  if (path === "/" || isCoursePath(path)) return "#acceso-fundador";
  return "/#acceso-fundador";
}

function canHoverOpen() {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function NavDropdown({ link }: { link: NavLink }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>(0);
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const items = link.children ?? [];

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = 0;
    }
  };

  const openNow = () => {
    clearCloseTimer();
    setOpen(true);
  };

  const closeSoon = () => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  const closeNow = () => {
    clearCloseTimer();
    setOpen(false);
  };

  useEffect(() => () => clearCloseTimer(), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNow();
    };
    const onPointer = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) closeNow();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className={`nav-dropdown${open ? " is-open" : ""}`}
      onMouseEnter={() => { if (canHoverOpen()) openNow(); }}
      onMouseLeave={() => { if (canHoverOpen()) closeSoon(); }}
    >
      <button
        type="button"
        className="nav-dropdown-trigger"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={menuId}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (canHoverOpen()) {
            setOpen(true);
            return;
          }
          setOpen((value) => !value);
        }}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) openNow();
        }}
      >
        {link.label}
        <ChevronDown className="nav-dropdown-caret" size={16} strokeWidth={2.4} aria-hidden="true" />
      </button>
      <div
        id={menuId}
        className="nav-dropdown-menu"
        role="menu"
        aria-label={link.label}
        aria-hidden={!open}
      >
        {items.map((item) => (
          <a
            key={item.href + item.label}
            href={item.href}
            role="menuitem"
            tabIndex={open ? 0 : -1}
            onClick={() => closeNow()}
          >
            <span>{item.label}</span>
            {item.subtitle ? <small>{item.subtitle}</small> : null}
          </a>
        ))}
      </div>
    </div>
  );
}

function DelPatierosBadge({ href }: { href: string }) {
  const { t } = usePreferencias();
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>(0);
  const popoverId = useId();
  const [open, setOpen] = useState(false);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = 0;
    }
  };

  const openNow = () => {
    clearCloseTimer();
    setOpen(true);
  };

  const closeSoon = () => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  const closeNow = () => {
    clearCloseTimer();
    setOpen(false);
  };

  useEffect(() => () => clearCloseTimer(), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeNow();
    };
    const onPointer = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) closeNow();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className={`del-patieros-wrap${open ? " is-open" : ""}`}
      onMouseEnter={() => { if (canHoverOpen()) openNow(); }}
      onMouseLeave={() => { if (canHoverOpen()) closeSoon(); }}
    >
      <div className="del-patieros-pill">
        <a
          className="nav-cta del-patieros-link"
          href={href}
          aria-describedby={open ? popoverId : undefined}
          onFocus={() => openNow()}
          onBlur={(event) => {
            if (!wrapRef.current?.contains(event.relatedTarget as Node)) closeSoon();
          }}
        >
          {DEL_PATIEROS_LABEL}
        </a>
        <button
          type="button"
          className="del-patieros-info"
          aria-expanded={open}
          aria-controls={popoverId}
          aria-label={t("Quiénes son los DelPatieros", "Who the DelPatieros are")}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) openNow();
          }}
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setOpen((value) => !value);
          }}
        >
          <Info size={14} strokeWidth={2.4} aria-hidden="true" />
        </button>
      </div>
      <div
        id={popoverId}
        className="del-patieros-pop"
        role="dialog"
        aria-labelledby={`${popoverId}-title`}
        aria-hidden={!open}
      >
        <p className="del-patieros-pop-kicker" id={`${popoverId}-title`}>{t("¿Quiénes son los DelPatieros?", "Who are the DelPatieros?")}</p>
        <p className="del-patieros-pop-body">{t("Estamos abriendo nuestra generación de lanzamiento para los primeros huertistas de Del Patio al Plato, los primeros DelPatieros.", "We are opening our launch generation for the first home gardeners of Del Patio al Plato, the first DelPatieros.")}</p>
        <a className="del-patieros-pop-cta" href={href} tabIndex={open ? 0 : -1}>{t("Apartar mi lugar →", "Save my place →")}</a>
      </div>
    </div>
  );
}

export function SiteHeader({
  compact,
  introVisible,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  brandHref,
  links,
  actions,
  delPatierosHref,
}: {
  compact: boolean;
  introVisible: boolean;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  brandHref: string;
  links: NavLink[];
  actions?: ReactNode;
  delPatierosHref?: string;
}) {
  const { t, idioma } = usePreferencias();
  const cohortLink = links.find(isDelPatierosLink);
  const navLinks = links.filter((link) => !isDelPatierosLink(link));
  const href = delPatierosHref ?? cohortLink?.href ?? defaultDelPatierosHref();
  const navRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const button = menuToggleRef.current;
    if (!nav || !button) return;

    const syncMenuAlign = () => {
      const compactMenu = window.matchMedia("(max-width: 1220px)").matches;
      if (!menuOpen || !compactMenu) {
        nav.style.paddingRight = "";
        return;
      }
      const inset = document.documentElement.clientWidth - button.getBoundingClientRect().right;
      nav.style.paddingRight = `${Math.max(0, inset)}px`;
    };

    syncMenuAlign();
    window.addEventListener("resize", syncMenuAlign);
    return () => {
      window.removeEventListener("resize", syncMenuAlign);
      nav.style.paddingRight = "";
    };
  }, [menuOpen, idioma]);

  return (
    <header className={`site-header${compact ? " is-compact" : ""}`}>
      <div className="wrap header-inner">
        <a href={brandHref} className={`brand${introVisible ? " is-intro" : ""}`} aria-label={t("Del Patio al Plato, inicio", "Del Patio al Plato, home")}>
          <span className="header-logo-wrap"><Isotipo className="header-logo" /></span>
          <span className="header-brand-clip"><span className="brand-name header-brand-name">Del Patio al Plato</span></span>
        </a>
        <nav
          ref={navRef}
          id="nav-principal"
          aria-label={t("Navegación principal", "Main navigation")}
          className={menuOpen ? "is-open" : ""}
          onClick={(event: MouseEvent<HTMLElement>) => {
            if ((event.target as HTMLElement).closest("a[href]")) onCloseMenu();
          }}
        >
          {navLinks.map((link) => (
            link.children?.length
              ? <NavDropdown key={link.href + link.label} link={link} />
              : <a key={link.href + link.label} href={link.href} className={link.cta ? "nav-cta" : undefined}>{link.label}</a>
          ))}
        </nav>
        <div className="header-tools">
          <DelPatierosBadge href={href} />
          {actions}
          <button ref={menuToggleRef} type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="nav-principal" onClick={onToggleMenu}>
            {menuOpen ? t("Cerrar", "Close") : t("Menú", "Menu")}
          </button>
          <HeaderPrefs />
        </div>
      </div>
    </header>
  );
}
