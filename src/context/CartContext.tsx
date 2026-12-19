import React, { createContext, useContext, useState, useEffect } from 'react';
import { catalogue as products, type Product } from '@/data/products';

export interface CartItem {
  id: string; // unique id for cart item (product.id + size)
  product: Product;
  selectedSize: string;
  quantity: number;
}

interface CartContextType {
  remember: boolean;
  setRemember: (value: boolean) => void;
  storageError: boolean;
  items: CartItem[];
  addToCart: (product: Product, selectedSize: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const cartKey = "packfolio_cart";
const consentKey = "packfolio_remember";

function hasConsent() {
  try { return localStorage.getItem(consentKey) === "yes"; }
  catch { return false; }
}

function serializeCart(items: CartItem[]) {
  return JSON.stringify(items.map(({product, selectedSize, quantity}) =>
    ({ productId: product.id, selectedSize, quantity })));
}

function readCart(raw: string | null): CartItem[] {
  try {
    const rows = JSON.parse(raw ?? "[]");
    if (!Array.isArray(rows)) return [];
    return rows.flatMap(row => {
      const product = products.find(p => p.id === (row?.productId ?? row?.product?.id));
      if (!product || !product.sizes.includes(row.selectedSize) ||
          !Number.isSafeInteger(row.quantity) || row.quantity < product.moq) return [];
      return [{ id: product.id + "-" + row.selectedSize, product, selectedSize: row.selectedSize, quantity: row.quantity }];
    });
  } catch { return []; }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [storageError, setStorageError] = useState(false);
  const [remember, updateRemember] = useState(hasConsent);
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      // Existing carts used full product records. Keep those selections for this tab.
      return readCart(remember ? localStorage.getItem(cartKey)
        : sessionStorage.getItem(cartKey) ?? localStorage.getItem(cartKey));
    } catch { return []; }
  });

  function setRemember(value: boolean) {
    try {
      if (value) {
        localStorage.setItem(cartKey, serializeCart(items));
        localStorage.setItem(consentKey, "yes");
      } else {
        localStorage.removeItem(consentKey);
        localStorage.removeItem(cartKey);
      }
      updateRemember(value);
    } catch { setStorageError(true); }
  }

  useEffect(() => {
    function syncPreference(event: StorageEvent) {
      if (event.key !== consentKey && event.key !== null && event.key !== cartKey) return;
      const enabled = hasConsent();
      updateRemember(enabled);
      if (enabled) setItems(readCart(localStorage.getItem(cartKey)));
    }
    window.addEventListener("storage", syncPreference);
    return () => window.removeEventListener("storage", syncPreference);
  }, []);

  useEffect(() => {
    try {
      if (remember !== hasConsent()) return;
      const store = remember ? localStorage : sessionStorage;
      if (items.length) store.setItem(cartKey, serializeCart(items));
      else store.removeItem(cartKey);
      (remember ? sessionStorage : localStorage).removeItem(cartKey);
      setStorageError(false);
    } catch { setStorageError(true); }
  }, [items, remember]);

  const addToCart = (product: Product, selectedSize: string, quantity: number) => {
    setItems((prev) => {
      const existingId = `${product.id}-${selectedSize}`;
      const existingItem = prev.find(item => item.id === existingId);

      if (existingItem) {
        return prev.map(item => 
          item.id === existingId 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...prev, { id: existingId, product, selectedSize, quantity }];
    });
  };

  const removeFromCart = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => setItems([]);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider value={{ remember, setRemember, storageError, items, addToCart, removeFromCart, updateQuantity, clearCart, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
