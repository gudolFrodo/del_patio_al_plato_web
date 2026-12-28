import { Moon, Sun } from "lucide-react";
import { usePreferencias } from "@/hooks/use_preferencias";

export function HeaderPrefs() {
  const { tema, idioma, toggleTema, toggleIdioma, t } = usePreferencias();
  const dark = tema === "dark";
  const english = idioma === "en";

  return (
    <div className="header-prefs">
      <button
        type="button"
        role="switch"
        className={`header-switch header-switch-theme${dark ? " is-on" : ""}`}
        aria-checked={dark}
        aria-label={dark ? t("Cambiar a modo claro", "Switch to light mode") : t("Cambiar a modo oscuro", "Switch to dark mode")}
        title={dark ? t("Modo claro", "Light mode") : t("Modo oscuro", "Dark mode")}
        onClick={toggleTema}
      >
        <span className="header-switch-track" aria-hidden="true">
          <span className="header-switch-thumb">
            {dark ? <Moon size={8} strokeWidth={2.4} /> : <Sun size={8} strokeWidth={2.4} />}
          </span>
        </span>
      </button>
      <button
        type="button"
        role="switch"
        className={`header-switch header-switch-lang${english ? " is-on" : ""}`}
        aria-checked={english}
        aria-label={english ? "Cambiar a español" : "Switch to English"}
        title={english ? "Español" : "English"}
        onClick={toggleIdioma}
      >
        <span className="header-switch-track" aria-hidden="true">
          <span className="header-switch-code">{english ? "EN" : "ES"}</span>
          <span className="header-switch-thumb" />
        </span>
      </button>
    </div>
  );
}
