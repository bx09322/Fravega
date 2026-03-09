import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { Header, Footer, C } from "../components/UI";

export default function CartPage() {
  const { cart, removeFromCart, updateQty, cartTotal, user } = useApp();
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(null);
  const [couponError, setCouponError] = useState("");

  const VALID_COUPONS = {
    "FRAVE15": { off: 15, label: "15% de descuento" },
    "BAZAR10": { off: 10, label: "10% de descuento" },
    "ELECTRO20": { off: 20, label: "20% de descuento" },
  };

  const handleCoupon = () => {
    const c = coupon.toUpperCase().trim();
    if (VALID_COUPONS[c]) {
      setCouponApplied({ code: c, ...VALID_COUPONS[c] });
      setCouponError("");
    } else {
      setCouponError("Cupon invalido o ya utilizado.");
      setCouponApplied(null);
    }
  };

  const discount = couponApplied ? Math.round(cartTotal * couponApplied.off / 100) : 0;
  const finalTotal = cartTotal - discount;

  const handleCheckout = () => {
    if (!user) {
      navigate("/login?redirect=checkout");
    } else {
      navigate("/checkout");
    }
  };

  return (
    <div style={{ background: "#F5F5F5", minHeight: "100vh" }}>
      <Header />

      {/* Modo banner */}
      <div style={{ background: "#F0FDF4", borderBottom: "1px solid #BBF7D0" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "10px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "22px", height: "22px", background: C.green, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="12" height="12" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div>
              <span style={{ fontWeight: 700, color: "#166534", fontSize: "13px" }}>Paga con MODO y aprovecha un 20% de reintegro en seleccionados!</span>
              <div style={{ fontSize: "12px", color: "#166534", opacity: 0.8 }}>Llevando cualquier producto de la promo te devolvemos hasta $15.000.</div>
            </div>
          </div>
          <button style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: "8px", padding: "6px 14px", fontSize: "13px", cursor: "pointer", fontFamily: "inherit", fontWeight: 500 }}>Conocer promo</button>
        </div>
      </div>

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "28px 20px" }}>
        <h1 style={{ fontSize: "26px", fontWeight: 900, color: C.text, margin: "0 0 20px" }}>Mi Carrito</h1>

        {cart.length === 0 ? (
          <div style={{ background: C.white, borderRadius: "14px", padding: "60px", textAlign: "center" }}>
            <div style={{ width: "80px", height: "80px", background: "#F3F4F6", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <svg width="36" height="36" fill="none" stroke="#9CA3AF" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            </div>
            <h2 style={{ fontSize: "20px", fontWeight: 700, color: C.text, marginBottom: "8px" }}>Tu carrito esta vacio</h2>
            <p style={{ color: C.textGray, marginBottom: "20px" }}>Explora nuestros productos y agrega algo que te guste</p>
            <button onClick={() => navigate("/")} style={{ background: C.purple, color: "#fff", border: "none", borderRadius: "10px", padding: "12px 28px", fontWeight: 700, fontSize: "15px", cursor: "pointer", fontFamily: "inherit" }}>Ver productos</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: "20px", alignItems: "start" }}>

            {/* Cart items */}
            <div style={{ background: C.white, borderRadius: "14px", padding: "24px", border: `1.5px solid ${C.border}` }}>
              <div style={{ fontSize: "13px", color: C.purple, fontWeight: 700, marginBottom: "16px", display: "flex", alignItems: "center", gap: "6px" }}>
                Vendido por Fravega
                <span style={{ color: C.purple, fontSize: "16px" }}>&#9658;</span>
              </div>
              {cart.map((item, idx) => (
                <div key={item.id}>
                  <div style={{ display: "flex", gap: "16px", alignItems: "center", padding: "16px 0" }}>
                    <div style={{ width: "72px", height: "72px", background: "#F9FAFB", borderRadius: "8px", overflow: "hidden", flexShrink: 0, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <img src={`/images/${item.img}`} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "contain" }}
                        onError={e => e.target.style.opacity = "0.2"}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "14px", fontWeight: 600, color: C.text, marginBottom: "4px" }}>{item.name}</div>
                      <button onClick={() => removeFromCart(item.id)} style={{ background: "none", border: "none", color: C.purple, fontSize: "12px", cursor: "pointer", fontFamily: "inherit", fontWeight: 600, padding: 0 }}>Eliminar</button>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ display: "flex", alignItems: "center", border: `1.5px solid ${C.border}`, borderRadius: "8px" }}>
                        <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ width: "30px", height: "30px", background: "none", border: "none", cursor: "pointer", fontSize: "16px", color: C.text }}>-</button>
                        <span style={{ width: "30px", textAlign: "center", fontWeight: 700 }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ width: "30px", height: "30px", background: "none", border: "none", cursor: "pointer", fontSize: "16px", color: C.text }}>+</button>
                      </div>
                      <div style={{ fontSize: "16px", fontWeight: 800, color: C.text, minWidth: "90px", textAlign: "right" }}>
                        $ {(parseFloat(item.price.replace(/\./g, "")) * item.qty).toLocaleString("es-AR")}
                      </div>
                    </div>
                  </div>
                  {idx < cart.length - 1 && <hr style={{ border: "none", borderTop: `1px solid ${C.border}` }} />}
                </div>
              ))}
            </div>

            {/* Summary */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Coupon */}
              <div style={{ background: C.white, borderRadius: "14px", padding: "20px", border: `1.5px solid ${C.border}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                  <span style={{ fontWeight: 700, fontSize: "15px" }}>Cupon de descuento</span>
                  <svg width="16" height="16" fill="none" stroke={C.textGray} strokeWidth="2" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <input
                    value={coupon}
                    onChange={e => { setCoupon(e.target.value); setCouponError(""); }}
                    placeholder="Ingresar cupon"
                    style={{ flex: 1, height: "38px", border: `1.5px solid ${couponError ? C.red : C.border}`, borderRadius: "8px", padding: "0 12px", fontSize: "13px", outline: "none", fontFamily: "inherit" }}
                    onFocus={e => !couponError && (e.target.style.borderColor = C.purple)}
                    onBlur={e => !couponError && (e.target.style.borderColor = C.border)}
                  />
                  <button onClick={handleCoupon} style={{ background: "none", border: `1.5px solid ${C.border}`, borderRadius: "8px", padding: "0 14px", color: C.textGray, cursor: "pointer", fontSize: "13px", fontFamily: "inherit", fontWeight: 600 }}>AGREGAR</button>
                </div>
                {couponError && <div style={{ color: C.red, fontSize: "11px", marginTop: "5px" }}>{couponError}</div>}
                {couponApplied && <div style={{ color: C.green, fontSize: "12px", marginTop: "5px", fontWeight: 600 }}>Cupon aplicado: {couponApplied.label}</div>}
              </div>

              {/* Order summary */}
              <div style={{ background: C.white, borderRadius: "14px", padding: "20px", border: `1.5px solid ${C.border}` }}>
                <h2 style={{ fontSize: "16px", fontWeight: 800, marginBottom: "16px", color: C.text }}>Resumen de compra</h2>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", fontSize: "14px" }}>
                  <span style={{ color: C.textGray }}>Productos ({cart.reduce((a, i) => a + i.qty, 0)})</span>
                  <span>$ {cartTotal.toLocaleString("es-AR")}</span>
                </div>
                {couponApplied && (
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", fontSize: "14px", color: C.green }}>
                    <span>Descuento ({couponApplied.off}%)</span>
                    <span>-$ {discount.toLocaleString("es-AR")}</span>
                  </div>
                )}
                <hr style={{ border: "none", borderTop: `1px solid ${C.border}`, margin: "14px 0" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: "18px", marginBottom: "18px" }}>
                  <span>Total</span>
                  <span>$ {finalTotal.toLocaleString("es-AR")}</span>
                </div>
                <button onClick={handleCheckout} style={{ width: "100%", padding: "14px", background: C.purple, color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: 800, cursor: "pointer", fontFamily: "inherit", marginBottom: "10px" }}>
                  Finalizar compra
                </button>
                <button onClick={() => navigate("/")} style={{ width: "100%", padding: "12px", background: C.white, color: C.text, border: `1.5px solid ${C.border}`, borderRadius: "10px", fontSize: "14px", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                  Continuar comprando
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
