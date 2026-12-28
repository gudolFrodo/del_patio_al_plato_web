import { Facebook, Instagram } from "lucide-react";
import { usePreferencias } from "@/hooks/use_preferencias";
import { SOCIAL_LINKS, type SocialNetwork } from "@/lib/social";

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"
      />
    </svg>
  );
}

function SocialIcon({ network }: { network: SocialNetwork }) {
  if (network === "instagram") return <Instagram size={18} strokeWidth={1.8} aria-hidden="true" />;
  if (network === "facebook") return <Facebook size={18} strokeWidth={1.8} aria-hidden="true" />;
  return <XIcon />;
}

export function SocialLinks({ className = "" }: { className?: string }) {
  const { t } = usePreferencias();
  const labels = {
    instagram: t("Instagram de Del Patio al Plato", "Del Patio al Plato on Instagram"),
    facebook: t("Facebook de Del Patio al Plato", "Del Patio al Plato on Facebook"),
    x: t("X de Del Patio al Plato", "Del Patio al Plato on X"),
  } as const;
  return (
    <nav className={`social-links${className ? ` ${className}` : ""}`} aria-label={t("Redes sociales de Del Patio al Plato", "Del Patio al Plato social networks")}>
      {SOCIAL_LINKS.map(link => (
        <a
          key={link.id}
          className="social-link"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={labels[link.id]}
        >
          <SocialIcon network={link.id} />
        </a>
      ))}
    </nav>
  );
}
