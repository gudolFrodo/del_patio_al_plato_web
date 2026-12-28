import { Moon, Sun } from "lucide-react";
import { usePreferencias } from "@/hooks/use_preferencias";

export function HeaderPrefs() {
  const { tema, idioma, toggleTema, toggleIdioma, t } = usePreferencias();
  const dark = tema === "dark";
  const nextLang = idioma === "es" ? "EN" : "ES";

  return (
    <div className="header-prefs">
      <button
        type="button"
        className="header-pref-btn"
        onClick={toggleTema}
        aria-pressed={dark}
        aria-label={dark ? t("Cambiar a modo claro", "Switch to light mode") : t("Cambiar a modo oscuro", "Switch to dark mode")}
        title={dark ? t("Modo claro", "Light mode") : t("Modo oscuro", "Dark mode")}
      >
        {dark ? <Sun size={16} strokeWidth={2.2} aria-hidden="true" /> : <Moon size={16} strokeWidth={2.2} aria-hidden="true" />}
      </button>
      <button
        type="button"
        className="header-pref-btn header-lang-btn"
        onClick={toggleIdioma}
        aria-label={idioma === "es" ? "Switch to English" : "Cambiar a español"}
        title={idioma === "es" ? "English" : "Español"}
      >
        {nextLang}
      </button>
    </div>
  );
}
