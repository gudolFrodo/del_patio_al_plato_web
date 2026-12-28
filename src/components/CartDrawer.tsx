import { useEffect, useRef, useState, type FormEvent } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { mexicoStates } from "@/lib/brand";
import { formatMxn } from "@/lib/store";
import { submitStoreReservation, validateStoreReservation } from "@/lib/store_reservation";

type Step = "cart" | "checkout" | "done";

export function CartDrawer() {
  const { open, setOpen, views, subtotal, setQty, removeItem, lines, clear } = useCart();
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
    const message = validateStoreReservation({ name, email, phone, estado, city });
    if (message) {
      setError(message);
      return;
    }
    if (!lines.length) {
      setError("Agrega al menos un kit o producto para apartar tu pedido.");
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
            <h2 id="cart-title">{step === "done" ? "Pedido apartado" : step === "checkout" ? "Tus datos" : "Carrito de compras"}</h2>
          </div>
          <button ref={closeRef} type="button" className="cart-close" onClick={() => setOpen(false)} aria-label="Cerrar carrito">
            <X size={20} />
          </button>
        </header>

        {step === "done" ? (
          <div className="cart-confirm" role="status">
            <span className="confirmation-icon" aria-hidden="true">✓</span>
            <h3>Gracias, {savedName}.</h3>
            <p>Apartamos tu pedido de Soluciones DPaP. Te escribimos por correo o WhatsApp para confirmar disponibilidad y el siguiente paso.</p>
            <p className="cart-pay-note">El cobro en línea con tarjeta quedará listo en cuanto conectemos el pago. Mientras tanto, tu reserva queda registrada.</p>
            <button type="button" className="button forest-button" onClick={() => setOpen(false)}>Seguir viendo la tienda</button>
          </div>
        ) : step === "checkout" ? (
          <form className="cart-checkout" onSubmit={onSubmit} noValidate>
            <p className="cart-checkout-lead">Déjanos tus datos para apartar el pedido. El subtotal es <strong>{formatMxn(subtotal)}</strong>.</p>
            <label htmlFor="cart-name">Nombre</label>
            <input id="cart-name" name="name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="¿Cómo te llamas?" />
            <label htmlFor="cart-email">Correo</label>
            <input id="cart-email" name="email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="tu@correo.com" />
            <label htmlFor="cart-phone">WhatsApp / Teléfono</label>
            <input id="cart-phone" name="phone" type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="55 0000 0000" />
            <label htmlFor="cart-estado">Estado</label>
            <select id="cart-estado" name="estado" value={estado} onChange={e => setEstado(e.target.value)}>
              <option value="">Elige tu estado</option>
              {mexicoStates.map(state => <option key={state} value={state}>{state}</option>)}
            </select>
            <label htmlFor="cart-city">Ciudad</label>
            <input id="cart-city" name="city" autoComplete="address-level2" value={city} onChange={e => setCity(e.target.value)} placeholder="Tu ciudad" />
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button forest-button form-submit" type="submit" disabled={sending}>
              {sending ? "Apartando tu pedido…" : "Apartar pedido"}
            </button>
            <button type="button" className="cart-back" onClick={() => { setStep("cart"); setError(""); }}>Volver al carrito</button>
            <p className="demo-note">En Del Patio al Plato nos comprometemos a proteger tus datos porque sabemos lo importante que es tu privacidad y tu tranquilidad. Tu información se queda bajo nuestro resguardo y te escribimos para confirmar esta reserva de Soluciones DPaP. Más en nuestro <a href="#aviso-de-privacidad" data-privacy>Aviso de privacidad</a>.</p>
          </form>
        ) : (
          <>
            {views.length === 0 ? (
              <div className="cart-empty">
                <p>Tu carrito está listo para el primer kit o producto.</p>
                <button type="button" className="button secondary-button" onClick={() => setOpen(false)}>Ver la tienda</button>
              </div>
            ) : (
              <ul className="cart-lines">
                {views.map(line => (
                  <li key={line.id} className="cart-line">
                    <div>
                      <p className="cart-line-name">{line.item.name}</p>
                      <p className="cart-line-price">{formatMxn(line.item.priceMxn)}</p>
                    </div>
                    <div className="cart-qty">
                      <button type="button" aria-label={`Quitar una unidad de ${line.item.name}`} onClick={() => setQty(line.id, line.qty - 1)}><Minus size={14} /></button>
                      <span>{line.qty}</span>
                      <button type="button" aria-label={`Agregar una unidad de ${line.item.name}`} onClick={() => setQty(line.id, line.qty + 1)}><Plus size={14} /></button>
                    </div>
                    <p className="cart-line-total">{formatMxn(line.lineTotal)}</p>
                    <button type="button" className="cart-remove" onClick={() => removeItem(line.id)}>Quitar</button>
                  </li>
                ))}
              </ul>
            )}
            <footer className="cart-drawer-foot">
              <p className="cart-subtotal"><span>Subtotal</span><strong>{formatMxn(subtotal)}</strong></p>
              <button
                type="button"
                className="button forest-button"
                disabled={!views.length}
                onClick={() => setStep("checkout")}
              >
                Continuar con tus datos
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
