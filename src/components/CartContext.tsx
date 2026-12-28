import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { addCartLine, cartCount, cartSubtotal, cartViews, readCart, setCartQty, writeCart, type CartLine } from "@/lib/cart";

type CartContextValue = {
  lines: CartLine[];
  views: ReturnType<typeof cartViews>;
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  addItem: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => readCart());
  const [open, setOpen] = useState(false);

  useEffect(() => {
    writeCart(lines);
  }, [lines]);

  const value = useMemo<CartContextValue>(() => ({
    lines,
    views: cartViews(lines),
    count: cartCount(lines),
    subtotal: cartSubtotal(lines),
    open,
    setOpen,
    addItem: (id: string) => {
      setLines(prev => addCartLine(prev, id));
      setOpen(true);
    },
    setQty: (id: string, qty: number) => setLines(prev => setCartQty(prev, id, qty)),
    removeItem: (id: string) => setLines(prev => prev.filter(line => line.id !== id)),
    clear: () => setLines([]),
  }), [lines, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart needs CartProvider");
  return value;
}
