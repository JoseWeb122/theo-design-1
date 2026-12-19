import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Product } from "./data";

export interface CartLine {
  key: string;
  id: string;
  handle: string;
  title: string;
  price: number;
  image: string;
  fallback: string;
  color: string;
  size?: string;
  qty: number;
  collection: string;
}

interface ShopState {
  cart: CartLine[];
  wishlist: string[];
  recent: string[];
  bagOpen: boolean;
  searchOpen: boolean;
  quickView: Product | null;
  toast: string | null;
  addToBag: (p: Product, color: string, size: string | undefined, qty?: number) => void;
  removeLine: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clearCart: () => void;
  toggleWish: (id: string) => void;
  isWished: (id: string) => boolean;
  setBagOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  setQuickView: (p: Product | null) => void;
  subtotal: number;
  count: number;
  markViewed: (handle: string) => void;
}

const ShopCtx = createContext<ShopState | null>(null);

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — session-only state */
  }
};

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => read<CartLine[]>("theo.cart", []));
  const [wishlist, setWishlist] = useState<string[]>(() => read<string[]>("theo.wishlist", []));
  const [recent, setRecent] = useState<string[]>(() => read<string[]>("theo.recent", []));
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => write("theo.cart", cart), [cart]);
  useEffect(() => write("theo.wishlist", wishlist), [wishlist]);
  useEffect(() => write("theo.recent", recent), [recent]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const addToBag = useCallback(
    (p: Product, color: string, size: string | undefined, qty = 1) => {
      const key = `${p.id}|${color}|${size ?? "os"}`;
      setCart((prev) => {
        const found = prev.find((l) => l.key === key);
        if (found) {
          return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
        }
        return [
          ...prev,
          {
            key,
            id: p.id,
            handle: p.handle,
            title: p.title,
            price: p.price,
            image: p.image,
            fallback: p.fallback,
            color,
            size,
            qty,
            collection: p.collection,
          },
        ];
      });
      setToast(`Added — ${p.title}`);
      setBagOpen(true);
    },
    []
  );

  const removeLine = useCallback((key: string) => {
    setCart((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((l) => l.key !== key)
        : prev.map((l) => (l.key === key ? { ...l, qty } : l))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWish = useCallback(
    (id: string) => {
      const added = !wishlist.includes(id);
      setWishlist((prev) =>
        added
          ? prev.includes(id)
            ? prev
            : [...prev, id]
          : prev.filter((x) => x !== id)
      );
      setToast(added ? "Saved to your wishlist" : "Removed from wishlist");
    },
    [wishlist]
  );

  const isWished = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const markViewed = useCallback((handle: string) => {
    setRecent((prev) => [handle, ...prev.filter((h) => h !== handle)].slice(0, 8));
  }, []);

  const subtotal = useMemo(
    () => cart.reduce((sum, l) => sum + l.price * l.qty, 0),
    [cart]
  );
  const count = useMemo(() => cart.reduce((n, l) => n + l.qty, 0), [cart]);

  const value: ShopState = {
    cart,
    wishlist,
    recent,
    bagOpen,
    searchOpen,
    quickView,
    toast,
    addToBag,
    removeLine,
    setQty,
    clearCart,
    toggleWish,
    isWished,
    setBagOpen,
    setSearchOpen,
    setQuickView,
    subtotal,
    count,
    markViewed,
  };

  return <ShopCtx.Provider value={value}>{children}</ShopCtx.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopCtx);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}

export const money = (n: number) =>
  `$${n.toFixed(2).replace(/\.00$/, ".00")}`;
