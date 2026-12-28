import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { usePreferencias } from "@/hooks/use_preferencias";

export function PrivacyModal({ onClose }: { onClose: () => void }) {
  const { t } = usePreferencias();
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="privacy-title" onClick={e => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label={t("Cerrar Aviso de privacidad", "Close privacy notice")}><X size={20} /></button>
        <p className="eyebrow">DEL PATIO AL PLATO</p>
        <h2 id="privacy-title">{t("Aviso de privacidad", "Privacy notice")}</h2>
        <p>{t("En ", "At ")}<b>Del Patio al Plato</b>{t(" sabemos lo valiosa que es tu privacidad, por eso ", " we know how valuable your privacy is, so ")}<b>{t("cuidamos y respetamos tus datos", "we care for and respect your data")}</b>{t(". Usamos tu correo para compartirte ", ". We use your email to share ")}<b>{t("novedades, recursos útiles y avisos de nuestra comunidad", "news, useful resources, and notes from our community")}</b>{t(", con ", ", with ")}<b>{t("baja en un solo clic", "one-click unsubscribe")}</b>{t(" cuando quieras.", " whenever you want.")}</p>
        <h3>{t("Responsable", "Who is responsible")}</h3>
        <p><b>Del Patio al Plato</b>{t(" (RDC), responsable de delpatioalplato.com, con domicilio en Ciudad de México, México (domicilio físico para notificaciones disponible previa solicitud en ", " (RDC), responsible for delpatioalplato.com, based in Mexico City, Mexico (a physical address for notices is available on request at ")}<a href="mailto:info@delpatioalplato.com">info@delpatioalplato.com</a>{t("), es responsable del tratamiento de tus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y su normativa aplicable.", "), is responsible for handling your personal data under Mexico’s Federal Law on Protection of Personal Data Held by Private Parties and its applicable rules.")}</p>
        <h3>{t("Qué datos recabamos", "What data we collect")}</h3>
        <p>{t("Cuando te unes a los ", "When you join the ")}<b>DelPatieros</b>{t(", solicitamos tu ", ", we ask for your ")}<b>{t("nombre", "name")}</b>{t(" y tu ", " and your ")}<b>{t("correo electrónico", "email")}</b>{t(". De forma opcional, puedes indicar el ", ". Optionally, you can share the ")}<b>{t("estado", "state")}</b>{t(" donde vives. Si apartas un pedido de ", " where you live. If you reserve a ")}<b>Soluciones DPaP</b>{t(", también pedimos tu ", " order, we also ask for your ")}<b>{t("WhatsApp o teléfono", "WhatsApp or phone")}</b>{t(", tu ", ", your ")}<b>{t("estado", "state")}</b>{t(" y tu ", " and your ")}<b>{t("ciudad", "city")}</b>{t(" para confirmar la reserva.", " to confirm the reservation.")}</p>
        <h3>{t("Para qué los usamos", "How we use it")}</h3>
        <p>{t("Usamos tu correo para compartirte novedades, recursos útiles y avisos de nuestra comunidad, con baja en un solo clic cuando quieras.", "We use your email to share news, useful resources, and community notes, with one-click unsubscribe whenever you want.")}</p>
        <h3>{t("Cómo los protegemos", "How we protect it")}</h3>
        <p>{t("Los datos se guardan en un servicio de base de datos con acceso restringido. El sitio público permite registrar datos, y la consulta permanece con acceso restringido.", "Data is stored in a database service with restricted access. The public site can register data, and reading it stays restricted.")}</p>
        <h3>{t("Tus derechos ARCO", "Your ARCO rights")}</h3>
        <p>{t("Puedes solicitar el ", "You can request ")}<b>{t("acceso, rectificación, cancelación u oposición", "access, correction, cancellation, or objection")}</b>{t(" al uso de tus datos personales, así como revocar tu consentimiento o limitar su uso o divulgación, escribiendo a ", " regarding the use of your personal data, and you can withdraw consent or limit its use or sharing, by writing to ")}<a href="mailto:info@delpatioalplato.com"><b>info@delpatioalplato.com</b></a>{t(". Tu solicitud deberá indicar tu nombre, el correo con el que te registraste y el derecho que deseas ejercer.", ". Your request should include your name, the email you registered with, and the right you wish to exercise.")}</p>
        <h3>{t("Cambios a este aviso", "Changes to this notice")}</h3>
        <p>{t("Cualquier cambio a este Aviso de privacidad se publicará en esta misma página.", "Any change to this privacy notice will be published on this same page.")}</p>
        <p className="modal-updated">{t("Última actualización: diciembre de 2026.", "Last updated: December 2026.")}</p>
      </div>
    </div>
  );
}
