import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartContext";

export function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button
      type="button"
      className="cart-pill"
      onClick={() => setOpen(true)}
      aria-label={count === 1 ? "Abrir carrito, 1 artículo" : `Abrir carrito, ${count} artículos`}
    >
      <ShoppingBag size={18} strokeWidth={2} />
      <span>Carrito</span>
      <span className="cart-pill-count" aria-hidden="true">{count}</span>
    </button>
  );
}
