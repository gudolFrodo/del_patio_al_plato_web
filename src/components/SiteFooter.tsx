import { Imagotipo } from "@/components/BrandMarks";
import { SocialLinks } from "@/components/SocialLinks";
import type { NavLink } from "@/components/SiteHeader";
import { CONTACTO_PATH, TERMINOS_PATH } from "@/lib/routes";

export function SiteFooter({
  links,
  topHref,
}: {
  links: NavLink[];
  topHref: string;
}) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo-plate"><Imagotipo className="footer-logo" /></span>
            <p className="footer-descriptor">
              Huertos Urbanos <span className="footer-amp">&amp;</span>{" "}
              <span className="footer-momentos">Momentos Verdes</span>
            </p>
            <SocialLinks />
          </div>
          <nav className="footer-links" aria-label="Enlaces del pie de página">
            {links.map((link) => (
              <a key={link.href + link.label} href={link.href}>{link.label}</a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© {new Date().getFullYear()} Del Patio al Plato · delpatioalplato.com</span>
          <div className="footer-bottom-links">
            <a href={CONTACTO_PATH}>Contacto</a>
            <a href="#aviso-de-privacidad" data-privacy>Aviso de privacidad</a>
            <a href={TERMINOS_PATH}>Términos de uso</a>
            <a href={topHref} className="to-top">Volver a la raíz ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
