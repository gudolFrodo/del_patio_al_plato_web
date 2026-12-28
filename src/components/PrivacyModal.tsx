import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export function PrivacyModal({ onClose }: { onClose: () => void }) {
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
        <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label="Cerrar Aviso de privacidad"><X size={20} /></button>
        <p className="eyebrow">DEL PATIO AL PLATO</p>
        <h2 id="privacy-title">Aviso de privacidad</h2>
        <p>En <b>Del Patio al Plato</b> nos comprometemos a <b>proteger tus datos</b> porque sabemos lo importante que es tu privacidad y tu tranquilidad. Tu información se queda bajo nuestro resguardo y te escribimos únicamente cuando tenemos algo valioso para tu huerto; además, puedes ajustar tus preferencias o salir cuando quieras.</p>
        <h3>Responsable</h3>
        <p><b>Del Patio al Plato</b> (RDC), responsable de delpatioalplato.com, con domicilio en Ciudad de México, México (domicilio físico para notificaciones disponible previa solicitud en <a href="mailto:info@delpatioalplato.com">info@delpatioalplato.com</a>), es responsable del tratamiento de tus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y su normativa aplicable.</p>
        <h3>Qué datos recabamos</h3>
        <p>Cuando te unes a los <b>Primeros Patieros</b>, solicitamos tu <b>nombre</b> y tu <b>correo electrónico</b>. De forma opcional, puedes indicar el <b>estado</b> donde vives. Si apartas un pedido de <b>Soluciones DPaP</b>, también pedimos tu <b>WhatsApp o teléfono</b>, tu <b>estado</b> y tu <b>ciudad</b> para confirmar la reserva.</p>
        <h3>Para qué los usamos</h3>
        <p>Usamos tus datos para avisarte de novedades de Del Patio al Plato, como la apertura del curso y la llegada de Soluciones DPaP. Tu información se queda bajo nuestro resguardo y te escribimos únicamente cuando tenemos algo valioso para tu huerto. Recabamos los datos de contacto necesarios para esa comunicación.</p>
        <h3>Cómo los protegemos</h3>
        <p>Los datos se guardan en un servicio de base de datos con acceso restringido. El sitio público permite registrar datos, y la consulta permanece con acceso restringido.</p>
        <h3>Tus derechos ARCO</h3>
        <p>Puedes solicitar el <b>acceso, rectificación, cancelación u oposición</b> al uso de tus datos personales, así como revocar tu consentimiento o limitar su uso o divulgación, escribiendo a <a href="mailto:info@delpatioalplato.com"><b>info@delpatioalplato.com</b></a>. Tu solicitud deberá indicar tu nombre, el correo con el que te registraste y el derecho que deseas ejercer.</p>
        <h3>Cambios a este aviso</h3>
        <p>Cualquier cambio a este Aviso de privacidad se publicará en esta misma página.</p>
        <p className="modal-updated">Última actualización: diciembre de 2026.</p>
      </div>
    </div>
  );
}
