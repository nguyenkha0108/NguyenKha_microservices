import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

// Giỏ hàng lưu trong bộ nhớ (state), mất khi tải lại trang
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = (product, quantity) => {
    const qty = Number(quantity);
    if (!qty || qty < 1) return;

    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id
            ? { ...i, quantity: Math.min(i.quantity + qty, product.quantity) }
            : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          stock: product.quantity,
          quantity: Math.min(qty, product.quantity),
        },
      ];
    });
  };

  const updateQuantity = (id, quantity) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, quantity: Math.max(1, Math.min(Number(quantity) || 1, i.stock)) } : i
      )
    );
  };

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clearCart = () => setItems([]);

  const value = useMemo(() => {
    const total = items.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0);
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    return { items, total, count, addItem, updateQuantity, removeItem, clearCart };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart phải được dùng bên trong CartProvider");
  return ctx;
}
