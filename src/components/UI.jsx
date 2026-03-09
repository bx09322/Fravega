import { useApp } from "../context/AppContext";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

const C = {
  purple: "#6B21C8",
  purpleLight: "#7C3AED",
  purpleDark: "#4C1D95",
  cyan: "#00D4FF",
  orange: "#FF6B35",
  green: "#00C851",
  red: "#EF4444",
  dark: "#111827",
  gray: "#F9FAFB",
  border: "#E5E7EB",
  text: "#1F2937",
  textGray: "#6B7280",
  white: "#FFFFFF",
  badge: "#7C3AED",
  modo: "#00B050",
};

export { C };

export const ElectroFansBadge = ({ small }) => (
  <div style={{
    background: "#000", color: "#fff", fontWeight: 900,
    fontSize: small ? "9px" : "10px", lineHeight: 1.1,
    padding: small ? "3px 5px" : "4px 7px",
    borderRadius: "4px", textAlign: "center", whiteSpace: "nowrap",
    display: "inline-block"
  }}>
    <span style={{ color: "#FF6B35" }}>ELECTRO</span>
    <br />
    <span style={{ color: "#fff", fontSize: small ? "11px" : "12px" }}>FANS</span>
  </div>
);

export const CuotasBadge = ({ cuotas }) => (
  <div style={{
    background: C.badge, color: "#fff", borderRadius: "8px",
    padding: "4px 8px", fontSize: "11px", fontWeight: 700,
    display: "inline-flex", alignItems: "center", gap: "3px"
  }}>
    <span style={{ fontSize: "14px", fontWeight: 900 }}>{cuotas}</span>
    <span style={{ fontSize: "9px", lineHeight: 1.2 }}>SIN<br />INTERES</span>
  </div>
);

export const ModoBadge = ({ pct }) => (
  <div style={{
    background: C.modo, color: "#fff", borderRadius: "6px",
    padding: "3px 6px", fontSize: "9px", fontWeight: 800,
    display: "inline-flex", flexDirection: "column", alignItems: "center",
    lineHeight: 1.2
  }}>
    <span style={{ fontSize: "12px", fontWeight: 900 }}>{pct}%</span>
    <span>DE REINTEGRO</span>
    <span style={{ fontSize: "7px", opacity: 0.85 }}>TOPE: $15.000</span>
  </div>
);

export const OffBadge = ({ off }) => (
  <span style={{
    background: C.red, color: "#fff", borderRadius: "4px",
    padding: "2px 7px", fontSize: "11px", fontWeight: 800
  }}>{off}% OFF</span>
);

export const CouponBadge = ({ coupon, off }) => (
  <div style={{
    background: C.purpleLight, color: "#fff", borderRadius: "6px",
    padding: "3px 7px", fontSize: "9px", fontWeight: 700, lineHeight: 1.4
  }}>
    <div style={{ fontWeight: 900 }}>{off}% OFF</div>
    <div style={{ opacity: 0.85 }}>En 1 pago con cupon</div>
    <div style={{ fontWeight: 900, letterSpacing: "0.5px" }}>{coupon}</div>
  </div>
);

export const ProductCard = ({ p }) => {
  const { addToCart } = useApp();
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/producto/${p.id}`)}
      style={{
        background: C.white, borderRadius: "12px",
        border: `1px solid ${C.border}`,
        padding: "14px", width: "215px", flexShrink: 0,
        cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s",
        position: "relative",
      }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 32px rgba(107,33,200,0.14)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px", minHeight: "38px" }}>
        <div>{p.coupon && <CouponBadge coupon={p.coupon} off={p.couponOff} />}</div>
        <div>
          {p.badge === "ELECTRO FANS" && <ElectroFansBadge />}
          {p.badge === "OFERTA DEL DIA" && (
            <div style={{ background: C.purpleLight, color: "#fff", borderRadius: "6px", padding: "3px 7px", fontSize: "10px", fontWeight: 800, textAlign: "center" }}>OFERTA<br />DEL DIA</div>
          )}
          {p.badge === "Beneficio S26" && (
            <div style={{ background: "#FFD700", color: "#000", borderRadius: "6px", padding: "3px 7px", fontSize: "10px", fontWeight: 800, textAlign: "center" }}>Beneficio<br />S26</div>
          )}
        </div>
      </div>

      <div style={{ width: "100%", height: "145px", background: "#F3F4F6", borderRadius: "8px", marginBottom: "12px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative" }}>
        <img src={`/images/${p.img}`} alt={p.name}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
          onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
        />
        <div style={{ display: "none", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", position: "absolute", background: "#F3F4F6", fontSize: "11px", color: "#9CA3AF", flexDirection: "column", gap: "4px" }}>
          <div style={{ width: "40px", height: "40px", background: "#E5E7EB", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" fill="none" stroke="#9CA3AF" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
          </div>
          <span style={{ textAlign: "center", padding: "0 8px", fontSize: "10px" }}>{p.img}</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: "5px", marginBottom: "8px", flexWrap: "wrap" }}>
        {p.cuotas && <CuotasBadge cuotas={p.cuotas} />}
        {p.modo && <ModoBadge pct={p.modo} />}
      </div>

      <p style={{ fontSize: "13px", color: C.text, margin: "0 0 8px", lineHeight: 1.4, minHeight: "34px", fontWeight: 500 }}>{p.name}</p>

      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "3px", flexWrap: "wrap" }}>
        {p.oldPrice && <span style={{ color: C.textGray, textDecoration: "line-through", fontSize: "12px" }}>${p.oldPrice}</span>}
        {p.off && <OffBadge off={p.off} />}
      </div>
      <div style={{ fontSize: "20px", fontWeight: 900, color: C.text }}>${p.price}</div>
      {p.priceNac && <div style={{ fontSize: "10px", color: C.textGray, marginTop: "1px" }}>Precio s/imp. nac. ${p.priceNac}</div>}

      <div style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600 }}>
        {p.envio === "GRATIS" && <span style={{ color: C.green }}>Envio GRATIS{p.llegaEn === "mañana" ? " mañana" : ""}</span>}
        {p.llegaEn && p.llegaEn !== "mañana" && <span style={{ color: C.textGray, marginLeft: "4px" }}>Llega en {p.llegaEn}</span>}
      </div>

      <button
        onClick={e => { e.stopPropagation(); addToCart(p); }}
        style={{
          marginTop: "10px", width: "100%", background: C.purple, color: "#fff",
          border: "none", borderRadius: "8px", padding: "8px", fontWeight: 700,
          fontSize: "13px", cursor: "pointer", fontFamily: "inherit",
          transition: "background 0.15s"
        }}
        onMouseEnter={e => e.currentTarget.style.background = C.purpleDark}
        onMouseLeave={e => e.currentTarget.style.background = C.purple}
      >
        Agregar al carrito
      </button>
    </div>
  );
};

export const Header = () => {
  const { user, logout, cartCount } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const navLinks = ["Mas Vendidos", "Ofertas", "Electro Fans", "CUPONERA", "Beneficio S26", "GANGAS"];

  return (
    <header style={{ background: C.white, boxShadow: "0 2px 12px rgba(0,0,0,0.07)", position: "sticky", top: 0, zIndex: 200 }}>
      {/* Top bar */}
      <div style={{ background: "#FAFAFA", borderBottom: `1px solid ${C.border}`, fontSize: "11px", color: C.textGray }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 20px", display: "flex", justifyContent: "space-between", alignItems: "center", height: "34px" }}>
          <div style={{ display: "flex", gap: "20px" }}>
            {["Segui tu compra", "Servicio tecnico", "Sucursales", "Venta telefonica", "Centro de ayuda"].map(item => (
              <a key={item} href="#" style={{ color: C.textGray, textDecoration: "none", fontSize: "11px" }}>{item}</a>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <span style={{ fontWeight: 900, fontSize: "13px", color: "#000", letterSpacing: "-0.5px" }}>FRAVEGA</span>
            <span style={{ color: C.purple, fontWeight: 700 }}>creditos</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", gap: "20px", height: "60px" }}>
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "5px", flexShrink: 0 }}>
          <span style={{ fontWeight: 900, fontSize: "22px", letterSpacing: "-1px", color: "#000" }}>FRAVEGA</span>
          <span style={{ color: C.purple, fontSize: "18px", fontWeight: 900 }}>&#9658;</span>
        </Link>

        <div style={{ fontSize: "11px", color: C.textGray, flexShrink: 0 }}>
          Estas en <a href="#" style={{ color: C.purple, fontWeight: 600 }}>Capital Federal (1406)</a>
        </div>

        <div style={{ flex: 1, position: "relative" }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === "Enter" && navigate(`/?q=${search}`)}
            placeholder="Fijate en Fravega"
            style={{
              width: "100%", height: "40px", borderRadius: "8px",
              border: `1.5px solid ${C.border}`, padding: "0 46px 0 14px",
              fontSize: "14px", outline: "none", boxSizing: "border-box",
              fontFamily: "inherit", color: C.text, background: "#FAFAFA",
            }}
            onFocus={e => e.target.style.borderColor = C.purple}
            onBlur={e => e.target.style.borderColor = C.border}
          />
          <button
            onClick={() => navigate(`/?q=${search}`)}
            style={{
              position: "absolute", right: 0, top: 0, height: "40px", width: "44px",
              background: C.purple, border: "none", borderRadius: "0 8px 8px 0",
              cursor: "pointer", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center"
            }}>
            <svg width="16" height="16" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          </button>
        </div>

        <div style={{ display: "flex", gap: "12px", alignItems: "center", flexShrink: 0 }}>
          {user ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1px" }}>
              <span style={{ fontSize: "11px", color: C.textGray }}>Hola, {user.nombre?.split(" ")[0]}</span>
              <button onClick={logout} style={{ background: "none", border: "none", color: C.purple, fontSize: "11px", cursor: "pointer", fontWeight: 600, fontFamily: "inherit" }}>Salir</button>
            </div>
          ) : (
            <button onClick={() => navigate("/login")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "1px", color: C.textGray, fontFamily: "inherit" }}>
              <svg width="22" height="22" fill="none" stroke={C.textGray} strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
              <span style={{ fontSize: "11px" }}>Mi cuenta</span>
            </button>
          )}
          <button onClick={() => navigate("/carrito")} style={{ background: "none", border: "none", cursor: "pointer", position: "relative", display: "flex", alignItems: "center", color: C.text }}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            {cartCount > 0 && (
              <span style={{
                position: "absolute", top: "-5px", right: "-7px",
                background: C.purple, color: "#fff", borderRadius: "50%",
                width: "18px", height: "18px", fontSize: "10px", fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>{cartCount}</span>
            )}
          </button>
        </div>
      </div>

      {/* Nav */}
      <div style={{ borderTop: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", height: "40px", gap: "2px" }}>
          <button style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px", padding: "0 10px", height: "40px", fontSize: "13px", color: C.text, fontWeight: 700, fontFamily: "inherit" }}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            Categorias
          </button>
          {navLinks.map(link => (
            <Link key={link} to="/" style={{
              color: ["Electro Fans", "Beneficio S26"].includes(link) ? C.purple : C.text,
              fontWeight: ["Mas Vendidos", "Electro Fans", "Beneficio S26"].includes(link) ? 700 : 500,
              textDecoration: "none", padding: "0 10px", height: "40px",
              display: "flex", alignItems: "center", fontSize: "13px",
              borderBottom: ["Electro Fans", "Mas Vendidos"].includes(link) ? `2px solid ${C.purple}` : "2px solid transparent"
            }}>{link}</Link>
          ))}
          <div style={{ flex: 1 }} />
          {["Simula tu Credito", "Tiendas Oficiales", "Vende en Fravega"].map(link => (
            <a key={link} href="#" style={{ color: C.textGray, textDecoration: "none", padding: "0 8px", fontSize: "12px" }}>{link}</a>
          ))}
        </div>
      </div>
    </header>
  );
};

export const Footer = () => (
  <footer style={{ background: "#111827", color: "#fff", padding: "48px 0 24px", marginTop: "60px" }}>
    <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 20px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "32px", marginBottom: "40px" }}>
        {[
          { title: "Atencion al cliente", items: ["Centro de ayuda", "Segui tu compra", "Devoluciones y cambios", "Garantias", "Politica de privacidad"] },
          { title: "Compra en Fravega", items: ["Tiendas oficiales", "Cuponera", "Fravega Creditos", "Simula tu credito", "Vende en Fravega"] },
          { title: "Fravega", items: ["Quienes somos", "Sustentabilidad", "Trabaja con nosotros", "Prensa", "Sucursales"] },
          { title: "Seguinos", items: ["Instagram", "Facebook", "Twitter / X", "YouTube", "TikTok"] },
        ].map(col => (
          <div key={col.title}>
            <h3 style={{ fontWeight: 800, marginBottom: "14px", fontSize: "13px" }}>{col.title}</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "7px" }}>
              {col.items.map(item => (
                <li key={item}><a href="#" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none", fontSize: "12px" }}>{item}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <span style={{ fontWeight: 900, fontSize: "18px", letterSpacing: "-0.5px" }}>FRAVEGA</span>
          <span style={{ color: C.purple, fontSize: "16px", marginLeft: "4px" }}>&#9658;</span>
        </div>
        <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "11px" }}>
          Copyright 1972-2024 | Todos los derechos reservados Fravega.com. Fravega S.A.C.I.
        </div>
      </div>
    </div>
  </footer>
);

export const HorizontalScroll = ({ children }) => {
  const ref = { current: null };
  return (
    <div style={{ position: "relative" }}>
      <div ref={n => ref.current = n} style={{ display: "flex", gap: "14px", overflowX: "auto", padding: "8px 2px 14px", scrollbarWidth: "none" }}>
        {children}
      </div>
    </div>
  );
};

export const SectionTitle = ({ title, link }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "18px" }}>
    <h2 style={{ fontSize: "20px", fontWeight: 800, color: C.text, margin: 0 }}>{title}</h2>
    {link && <a href="#" style={{ color: C.purple, fontWeight: 600, fontSize: "13px", textDecoration: "none" }}>{link}</a>}
  </div>
);
