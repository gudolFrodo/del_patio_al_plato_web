import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { usePreferencias } from "@/hooks/use_preferencias";

export function CartButton() {
  const { count, setOpen } = useCart();
  const { t } = usePreferencias();
  return (
    <button
      type="button"
      className="cart-pill"
      onClick={() => setOpen(true)}
      aria-label={count === 1 ? t("Abrir carrito, 1 artículo", "Open cart, 1 item") : t(`Abrir carrito, ${count} artículos`, `Open cart, ${count} items`)}
    >
      <ShoppingBag size={18} strokeWidth={2} />
      <span>{t("Carrito", "Cart")}</span>
      <span className="cart-pill-count" aria-hidden="true">{count}</span>
    </button>
  );
}
