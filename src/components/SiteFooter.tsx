import { Imagotipo } from "@/components/BrandMarks";
import { SocialLinks } from "@/components/SocialLinks";
import type { NavLink } from "@/components/SiteHeader";
import { usePreferencias } from "@/hooks/use_preferencias";
import { CONTACTO_PATH, TERMINOS_PATH } from "@/lib/routes";

export function SiteFooter({
  links,
  topHref,
}: {
  links: NavLink[];
  topHref: string;
}) {
  const { t } = usePreferencias();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo-plate"><Imagotipo className="footer-logo" /></span>
            <p className="footer-descriptor">
              {t("Huertos Urbanos", "Urban Gardens")} <span className="footer-amp">&amp;</span>{" "}
              <span className="footer-momentos">{t("Momentos Verdes", "Green Moments")}</span>
            </p>
            <SocialLinks />
          </div>
          <nav className="footer-links" aria-label={t("Enlaces del pie de página", "Footer links")}>
            {links.map((link) => (
              <a key={link.href + link.label} href={link.href}>{link.label}</a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© {new Date().getFullYear()} Del Patio al Plato · delpatioalplato.com</span>
          <div className="footer-bottom-links">
            <a href={CONTACTO_PATH}>{t("Contacto", "Contact")}</a>
            <a href="#aviso-de-privacidad" data-privacy>{t("Aviso de privacidad", "Privacy notice")}</a>
            <a href={TERMINOS_PATH}>{t("Términos de uso", "Terms of use")}</a>
            <a href={topHref} className="to-top">{t("Volver a la raíz ↑", "Back to the top ↑")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
