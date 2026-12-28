import { useEffect, useRef, useState, type FormEvent } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { usePreferencias } from "@/hooks/use_preferencias";
import { mexicoStates } from "@/lib/brand";
import { formatMxn } from "@/lib/store";
import { nombreArticulo } from "@/lib/tienda_idioma";
import { submitStoreReservation, validateStoreReservation } from "@/lib/store_reservation";

type Step = "cart" | "checkout" | "done";

export function CartDrawer() {
  const { open, setOpen, views, subtotal, setQty, removeItem, lines, clear } = useCart();
  const { idioma, t } = usePreferencias();
  const [step, setStep] = useState<Step>("cart");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [estado, setEstado] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [savedName, setSavedName] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, setOpen]);

  useEffect(() => {
    if (!open) {
      setStep("cart");
      setError("");
    }
  }, [open, views.length]);

  if (!open) return null;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const message = validateStoreReservation({ name, email, phone, estado, city }, idioma);
    if (message) {
      setError(message);
      return;
    }
    if (!lines.length) {
      setError(t("Agrega al menos un kit o producto para apartar tu pedido.", "Add at least one kit or product to reserve your order."));
      setStep("cart");
      return;
    }
    setSending(true);
    setError("");
    await submitStoreReservation({ name, email, phone, estado, city, lines });
    setSending(false);
    setSavedName(name.trim());
    clear();
    setStep("done");
  }

  return (
    <div className="cart-backdrop" onClick={() => setOpen(false)}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        onClick={e => e.stopPropagation()}
      >
        <header className="cart-drawer-head">
          <div>
            <p className="eyebrow">Soluciones DPaP</p>
            <h2 id="cart-title">{step === "done" ? t("Pedido apartado", "Order reserved") : step === "checkout" ? t("Tus datos", "Your details") : t("Carrito de compras", "Shopping cart")}</h2>
          </div>
          <button ref={closeRef} type="button" className="cart-close" onClick={() => setOpen(false)} aria-label={t("Cerrar carrito", "Close cart")}>
            <X size={20} />
          </button>
        </header>

        {step === "done" ? (
          <div className="cart-confirm" role="status">
            <span className="confirmation-icon" aria-hidden="true">✓</span>
            <h3>{t(`Gracias, ${savedName}.`, `Thank you, ${savedName}.`)}</h3>
            <p>{t("Apartamos tu pedido de Soluciones DPaP. Te escribimos por correo o WhatsApp para confirmar disponibilidad y el siguiente paso.", "We reserved your Soluciones DPaP order. We will write by email or WhatsApp to confirm availability and the next step.")}</p>
            <p className="cart-pay-note">{t("El cobro en línea con tarjeta quedará listo en cuanto conectemos el pago. Mientras tanto, tu reserva queda registrada.", "Online card payment will be ready once we connect checkout. Meanwhile, your reservation is saved.")}</p>
            <button type="button" className="button forest-button" onClick={() => setOpen(false)}>{t("Seguir viendo la tienda", "Keep browsing the shop")}</button>
          </div>
        ) : step === "checkout" ? (
          <form className="cart-checkout" onSubmit={onSubmit} noValidate>
            <p className="cart-checkout-lead">{t("Déjanos tus datos para apartar el pedido. El subtotal es ", "Leave your details to reserve the order. The subtotal is ")}<strong>{formatMxn(subtotal)}</strong>.</p>
            <label htmlFor="cart-name">{t("Nombre", "Name")}</label>
            <input id="cart-name" name="name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder={t("¿Cómo te llamas?", "What is your name?")} />
            <label htmlFor="cart-email">{t("Correo", "Email")}</label>
            <input id="cart-email" name="email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="tu@correo.com" />
            <label htmlFor="cart-phone">{t("WhatsApp / Teléfono", "WhatsApp / Phone")}</label>
            <input id="cart-phone" name="phone" type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="55 0000 0000" />
            <label htmlFor="cart-estado">{t("Estado", "State")}</label>
            <select id="cart-estado" name="estado" value={estado} onChange={e => setEstado(e.target.value)}>
              <option value="">{t("Elige tu estado", "Choose your state")}</option>
              {mexicoStates.map(state => <option key={state} value={state}>{state === "Fuera de México" ? t("Fuera de México", "Outside Mexico") : state}</option>)}
            </select>
            <label htmlFor="cart-city">{t("Ciudad", "City")}</label>
            <input id="cart-city" name="city" autoComplete="address-level2" value={city} onChange={e => setCity(e.target.value)} placeholder={t("Tu ciudad", "Your city")} />
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button forest-button form-submit" type="submit" disabled={sending}>
              {sending ? t("Apartando tu pedido…", "Reserving your order…") : t("Apartar pedido", "Reserve order")}
            </button>
            <button type="button" className="cart-back" onClick={() => { setStep("cart"); setError(""); }}>{t("Volver al carrito", "Back to cart")}</button>
            <p className="demo-note">{t("Cuidamos tus datos y te compartimos novedades, recursos útiles y avisos de la comunidad. Puedes darte de baja en un solo clic. Más en nuestro ", "We care for your data and share news, useful resources, and community notes. You can unsubscribe in one click. More in our ")}<a href="#aviso-de-privacidad" data-privacy>{t("Aviso de privacidad", "Privacy notice")}</a>.</p>
          </form>
        ) : (
          <>
            {views.length === 0 ? (
              <div className="cart-empty">
                <p>{t("Tu carrito está listo para el primer kit o producto.", "Your cart is ready for the first kit or product.")}</p>
                <button type="button" className="button secondary-button" onClick={() => setOpen(false)}>{t("Ver la tienda", "See the shop")}</button>
              </div>
            ) : (
              <ul className="cart-lines">
                {views.map(line => (
                  <li key={line.id} className="cart-line">
                    <div>
                      <p className="cart-line-name">{nombreArticulo(line.item, idioma)}</p>
                      <p className="cart-line-price">{formatMxn(line.item.priceMxn)}</p>
                    </div>
                    <div className="cart-qty">
                      <button type="button" aria-label={t(`Quitar una unidad de ${nombreArticulo(line.item, idioma)}`, `Remove one ${nombreArticulo(line.item, idioma)}`)} onClick={() => setQty(line.id, line.qty - 1)}><Minus size={14} /></button>
                      <span>{line.qty}</span>
                      <button type="button" aria-label={t(`Agregar una unidad de ${nombreArticulo(line.item, idioma)}`, `Add one ${nombreArticulo(line.item, idioma)}`)} onClick={() => setQty(line.id, line.qty + 1)}><Plus size={14} /></button>
                    </div>
                    <p className="cart-line-total">{formatMxn(line.lineTotal)}</p>
                    <button type="button" className="cart-remove" onClick={() => removeItem(line.id)}>{t("Quitar", "Remove")}</button>
                  </li>
                ))}
              </ul>
            )}
            <footer className="cart-drawer-foot">
              <p className="cart-subtotal"><span>{t("Subtotal", "Subtotal")}</span><strong>{formatMxn(subtotal)}</strong></p>
              <button
                type="button"
                className="button forest-button"
                disabled={!views.length}
                onClick={() => setStep("checkout")}
              >
                {t("Continuar con tus datos", "Continue with your details")}
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
