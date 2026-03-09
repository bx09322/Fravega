import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext(null);

const safePrice = (priceStr) => {
  if (typeof priceStr === "number") return priceStr;
  return parseFloat(String(priceStr).replace(/\./g, "").replace(",", ".")) || 0;
};

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("fravega_user")) || null; } catch { return null; }
  });
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("fravega_cart")) || []; } catch { return []; }
  });
  const [users, setUsers] = useState(() => {
    try { return JSON.parse(localStorage.getItem("fravega_users")) || []; } catch { return []; }
  });

  useEffect(() => { localStorage.setItem("fravega_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("fravega_user", JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem("fravega_users", JSON.stringify(users)); }, [users]);

  const register = (email, password, nombre) => {
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase()))
      return { ok: false, error: "Ya existe una cuenta con ese email." };
    const newUser = { email, password, nombre, id: Date.now() };
    setUsers(prev => [...prev, newUser]);
    setUser(newUser);
    return { ok: true };
  };

  const login = (email, password) => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) return { ok: false, error: "Email o contrasena incorrectos." };
    setUser(found);
    return { ok: true };
  };

  const logout = () => setUser(null);

  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...product, qty }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const updateQty = (id, qty) => {
    if (qty < 1) { removeFromCart(id); return; }
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((acc, i) => acc + i.qty, 0);
  const cartTotal = cart.reduce((acc, i) => acc + safePrice(i.price) * i.qty, 0);

  return (
    <AppContext.Provider value={{ user, login, logout, register, cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
