import { Imagotipo } from "@/components/BrandMarks";
import type { NavLink } from "@/components/SiteHeader";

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
            <div>
              <span className="footer-name brand-name">Del Patio al Plato</span>
              <p className="footer-descriptor">
                <span className="brand-name">Del Patio al Plato</span>
                {" · "}
                <span className="desc-full">
                  Huertos Urbanos <span className="footer-amp">&amp;</span>{" "}
                  <span className="footer-momentos">Momentos Verdes</span>
                </span>
                <span className="desc-tight">Huertos Urbanos</span>
              </p>
              <p className="footer-claim">Huertos urbanos en casa</p>
            </div>
          </div>
          <nav className="footer-links" aria-label="Enlaces del pie de página">
            {links.map((link) => (
              <a key={link.href + link.label} href={link.href}>{link.label}</a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Del Patio al Plato · delpatioalplato.com</span>
          <a href="#aviso-de-privacidad" data-privacy>Aviso de privacidad</a>
          <a href={topHref} className="to-top">Volver a la raíz ↑</a>
        </div>
      </div>
    </footer>
  );
}
