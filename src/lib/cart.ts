import { findStoreItem, type StoreItem } from "@/lib/store";

export const CART_STORAGE_KEY = "dpap-store-cart";

export type CartLine = {
  id: string;
  qty: number;
};

export type CartLineView = CartLine & {
  item: StoreItem;
  lineTotal: number;
};

export function readCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(entry => {
        if (!entry || typeof entry !== "object") return null;
        const id = "id" in entry ? String(entry.id) : "";
        const qty = "qty" in entry ? Number(entry.qty) : 0;
        if (!findStoreItem(id) || !Number.isFinite(qty) || qty < 1) return null;
        return { id, qty: Math.min(Math.floor(qty), 20) };
      })
      .filter((line): line is CartLine => line !== null);
  } catch {
    return [];
  }
}

export function writeCart(lines: CartLine[]) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
  } catch {
    /* private mode / blocked storage */
  }
}

export function cartCount(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.qty, 0);
}

export function cartViews(lines: CartLine[]): CartLineView[] {
  return lines.flatMap(line => {
    const item = findStoreItem(line.id);
    if (!item) return [];
    return [{ ...line, item, lineTotal: item.priceMxn * line.qty }];
  });
}

export function cartSubtotal(lines: CartLine[]) {
  return cartViews(lines).reduce((sum, line) => sum + line.lineTotal, 0);
}

export function addCartLine(lines: CartLine[], id: string, qty = 1): CartLine[] {
  if (!findStoreItem(id)) return lines;
  const existing = lines.find(line => line.id === id);
  if (!existing) return [...lines, { id, qty: Math.min(qty, 20) }];
  return lines.map(line => line.id === id ? { ...line, qty: Math.min(line.qty + qty, 20) } : line);
}

export function setCartQty(lines: CartLine[], id: string, qty: number): CartLine[] {
  if (qty < 1) return lines.filter(line => line.id !== id);
  return lines.map(line => line.id === id ? { ...line, qty: Math.min(Math.floor(qty), 20) } : line);
}
