import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { useApp } from "../context/AppContext";
import { Header, Footer, C, CuotasBadge, OffBadge, CouponBadge, ProductCard, ElectroFansBadge } from "../components/UI";

const StarRating = ({ rating = 4.5, count = 143 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "16px" }}>
    <div style={{ display: "flex", gap: "2px" }}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i <= Math.round(rating) ? "#F59E0B" : "#E5E7EB"}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
    <span style={{ fontSize: "13px", color: C.purple, fontWeight: 600 }}>{rating}</span>
    <span style={{ fontSize: "13px", color: C.textGray }}>({count} opiniones)</span>
  </div>
);

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, user } = useApp();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState("descripcion");

  const p = PRODUCTS.find(x => x.id === parseInt(id));

  if (!p) return (
    <div style={{ background: "#F5F5F5", minHeight: "100vh" }}>
      <Header />
      <div style={{ maxWidth: "1280px", margin: "80px auto", textAlign: "center" }}>
        <h2 style={{ fontSize: "24px", color: C.text }}>Producto no encontrado</h2>
        <button onClick={() => navigate("/")} style={{ marginTop: "20px", background: C.purple, color: "#fff", border: "none", borderRadius: "10px", padding: "12px 28px", cursor: "pointer", fontFamily: "inherit", fontWeight: 700 }}>Volver al inicio</button>
      </div>
    </div>
  );

  const handleAdd = () => {
    addToCart(p, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  const handleBuy = () => {
    addToCart(p, qty);
    if (!user) {
      navigate("/login?redirect=checkout");
    } else {
      navigate("/checkout");
    }
  };

  const priceNum = parseFloat(String(p.price).replace(/\./g, "").replace(",", ".")) || 0;
  const moreProducts = PRODUCTS.filter(x => x.id !== p.id).slice(0, 6);

  const cards = [
    { name: "VISA", bg: "#1A1F71", color: "#fff" },
    { name: "Mastercard", bg: "#EB001B", color: "#fff" },
    { name: "AMEX", bg: "#006FCF", color: "#fff" },
    { name: "CABAL", bg: "#00529B", color: "#fff" },
  ];

  return (
    <div style={{ background: "#F5F5F5", minHeight: "100vh" }}>
      <Header />

      {/* Breadcrumb */}
      <div style={{ background: C.white, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "10px 20px", fontSize: "12px", color: C.textGray, display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          <a href="#" onClick={e => { e.preventDefault(); navigate("/"); }} style={{ color: C.purple, textDecoration: "none" }}>Inicio</a>
          <span>/</span>
          <span style={{ color: C.purple, cursor: "pointer" }}>{p.category}</span>
          <span>/</span>
          <span style={{ color: C.text, fontWeight: 500 }}>{p.name.slice(0, 50)}{p.name.length > 50 ? "..." : ""}</span>
        </div>
      </div>

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "24px 20px" }}>

        {/* Main product block */}
        <div style={{ background: C.white, borderRadius: "16px", padding: "36px", marginBottom: "20px", boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px" }}>

            {/* LEFT: Gallery */}
            <div>
              <div style={{ width: "100%", aspectRatio: "1", background: "#F9FAFB", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", marginBottom: "14px", position: "relative", border: `1px solid ${C.border}` }}>
                {p.badge === "ELECTRO FANS" && (
                  <div style={{ position: "absolute", top: "16px", right: "16px", zIndex: 2 }}><ElectroFansBadge /></div>
                )}
                {p.off && (
                  <div style={{ position: "absolute", top: "16px", left: "16px", zIndex: 2 }}><OffBadge off={p.off} /></div>
                )}
                <img
                  src={`/images/${p.img}`}
                  alt={p.name}
                  style={{ maxWidth: "75%", maxHeight: "75%", objectFit: "contain", transition: "transform 0.3s" }}
                  onMouseEnter={e => e.target.style.transform = "scale(1.06)"}
                  onMouseLeave={e => e.target.style.transform = "scale(1)"}
                  onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
                />
                <div style={{ display: "none", flexDirection: "column", alignItems: "center", gap: "10px", color: C.textGray, position: "absolute" }}>
                  <div style={{ width: "90px", height: "90px", background: "#E5E7EB", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="40" height="40" fill="none" stroke="#9CA3AF" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
                  </div>
                  <span style={{ fontSize: "12px" }}>Sin imagen</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                {[0, 1, 2, 3].map(i => (
                  <div key={i} onClick={() => setActiveImg(i)} style={{ width: "68px", height: "68px", background: "#F9FAFB", borderRadius: "10px", overflow: "hidden", cursor: "pointer", border: `2px solid ${activeImg === i ? C.purple : C.border}`, display: "flex", alignItems: "center", justifyContent: "center", transition: "border-color 0.15s" }}>
                    <img src={`/images/${p.img}`} alt="" style={{ width: "85%", height: "85%", objectFit: "contain" }} onError={e => e.target.style.opacity = "0.2"} />
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Info */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <span style={{ fontSize: "12px", color: C.textGray }}>Vendido por</span>
                <a href="#" style={{ color: C.purple, fontWeight: 700, fontSize: "12px", textDecoration: "none" }}>Fravega</a>
                <span style={{ color: C.border }}>|</span>
                <span style={{ fontSize: "12px", fontWeight: 600, color: C.text }}>{p.marca}</span>
              </div>

              <h1 style={{ fontSize: "21px", fontWeight: 800, color: C.text, margin: "0 0 10px", lineHeight: 1.35 }}>{p.name}</h1>

              <StarRating />

              {/* Price */}
              <div style={{ background: "#F9FAFB", borderRadius: "12px", padding: "18px 20px", marginBottom: "20px", border: `1px solid ${C.border}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px", flexWrap: "wrap" }}>
                  {p.oldPrice && <span style={{ fontSize: "15px", color: C.textGray, textDecoration: "line-through" }}>${p.oldPrice}</span>}
                  {p.off && <OffBadge off={p.off} />}
                  {p.coupon && <CouponBadge coupon={p.coupon} off={p.couponOff} />}
                </div>
                <div style={{ fontSize: "38px", fontWeight: 900, color: C.text, lineHeight: 1, marginBottom: "4px" }}>
                  ${p.price}
                </div>
                {p.priceNac && <div style={{ fontSize: "11px", color: C.textGray }}>Precio s/imp. nac. ${p.priceNac}</div>}
                {p.cuotas && (
                  <div style={{ marginTop: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                    <CuotasBadge cuotas={p.cuotas} />
                    <span style={{ fontSize: "13px", color: C.purple, fontWeight: 700 }}>
                      de ${Math.round(priceNum / p.cuotas).toLocaleString("es-AR")} c/u
                    </span>
                  </div>
                )}
              </div>

              {/* Promos */}
              <div style={{ marginBottom: "18px" }}>
                <div style={{ fontWeight: 700, fontSize: "13px", marginBottom: "10px", color: C.text }}>Nuestras promociones bancarias</div>
                {p.cuotas && (
                  <div style={{ fontSize: "14px", color: C.purple, fontWeight: 600, marginBottom: "10px" }}>
                    {p.cuotas} cuotas sin interes de ${Math.round(priceNum / p.cuotas).toLocaleString("es-AR")}
                  </div>
                )}
                <div style={{ display: "flex", gap: "6px" }}>
                  {cards.map(card => (
                    <div key={card.name} style={{ background: card.bg, color: card.color, borderRadius: "5px", padding: "4px 9px", fontSize: "10px", fontWeight: 800 }}>{card.name}</div>
                  ))}
                </div>
                <a href="#" style={{ color: C.purple, fontSize: "12px", textDecoration: "none", fontWeight: 500, display: "block", marginTop: "8px" }}>Ver todos los medios de pago</a>
              </div>

              <hr style={{ border: "none", borderTop: `1px solid ${C.border}`, margin: "16px 0" }} />

              {/* Delivery info */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                {[
                  { icon: <svg width="16" height="16" fill="none" stroke={C.green} strokeWidth="2" viewBox="0 0 24 24"><path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/><rect x="9" y="11" width="14" height="10" rx="1"/><circle cx="12" cy="21" r="1"/><circle cx="20" cy="21" r="1"/></svg>, text: <span><strong style={{ color: C.green }}>Envio GRATIS</strong> <span style={{ color: C.textGray, fontSize: "13px" }}>— Llega {p.llegaEn || "en 48hs"}</span></span> },
                  { icon: <svg width="16" height="16" fill="none" stroke={C.purple} strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, text: <span style={{ color: C.textGray, fontSize: "13px" }}>Compra 100% protegida</span> },
                  { icon: <svg width="16" height="16" fill="none" stroke={C.textGray} strokeWidth="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>, text: <span style={{ color: C.textGray, fontSize: "13px" }}>No disponible para retiro en sucursal</span> },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 0", borderBottom: `1px solid ${C.border}` }}>
                    {item.icon}
                    <div>{item.text}</div>
                  </div>
                ))}
              </div>

              {/* Qty selector */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "18px 0 14px" }}>
                <span style={{ fontSize: "13px", color: C.textGray, fontWeight: 500 }}>Cantidad:</span>
                <div style={{ display: "flex", alignItems: "center", border: `1.5px solid ${C.border}`, borderRadius: "9px", overflow: "hidden" }}>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: "36px", height: "38px", background: "#F9FAFB", border: "none", cursor: "pointer", fontSize: "18px", color: C.text, fontFamily: "inherit", borderRight: `1px solid ${C.border}` }}>−</button>
                  <span style={{ width: "40px", textAlign: "center", fontWeight: 700, fontSize: "15px" }}>{qty}</span>
                  <button onClick={() => setQty(q => q + 1)} style={{ width: "36px", height: "38px", background: "#F9FAFB", border: "none", cursor: "pointer", fontSize: "18px", color: C.text, fontFamily: "inherit", borderLeft: `1px solid ${C.border}` }}>+</button>
                </div>
                <span style={{ fontSize: "12px", color: C.green, fontWeight: 600 }}>Stock disponible</span>
              </div>

              {/* Buttons */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <button onClick={handleBuy} style={{ width: "100%", padding: "15px", background: C.purple, color: "#fff", border: "none", borderRadius: "11px", fontSize: "16px", fontWeight: 800, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 14px rgba(107,33,200,0.3)", transition: "background 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.background = C.purpleDark}
                  onMouseLeave={e => e.currentTarget.style.background = C.purple}
                >
                  Comprar ahora
                </button>
                <button onClick={handleAdd} style={{ width: "100%", padding: "13px", background: added ? "#F0FDF4" : C.white, color: added ? C.green : C.purple, border: `1.5px solid ${added ? C.green : C.purple}`, borderRadius: "11px", fontSize: "15px", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" }}>
                  {added ? "Agregado al carrito" : "Agregar al carrito"}
                </button>
              </div>

              {/* Mini trust */}
              <div style={{ display: "flex", gap: "0", marginTop: "14px", background: "#F9FAFB", borderRadius: "10px", overflow: "hidden" }}>
                {["Pago seguro", "Devolucion gratis", "Garantia oficial"].map((text, i) => (
                  <div key={text} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "10px 6px", fontSize: "11px", color: C.textGray, gap: "5px", borderRight: i < 2 ? `1px solid ${C.border}` : "none" }}>
                    <svg width="12" height="12" fill="none" stroke={C.purple} strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ background: C.white, borderRadius: "16px", marginBottom: "20px", overflow: "hidden", boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", borderBottom: `1px solid ${C.border}` }}>
            {["descripcion", "especificaciones"].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: "16px 28px", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: "14px", fontWeight: activeTab === tab ? 800 : 500, color: activeTab === tab ? C.purple : C.textGray, borderBottom: `2px solid ${activeTab === tab ? C.purple : "transparent"}`, marginBottom: "-1px" }}>
                {tab === "descripcion" ? "Descripcion" : "Especificaciones"}
              </button>
            ))}
          </div>
          <div style={{ padding: "28px 32px" }}>
            {activeTab === "descripcion" ? (
              <p style={{ fontSize: "15px", color: C.textGray, lineHeight: 1.8, maxWidth: "680px" }}>{p.descripcion}</p>
            ) : (
              <div style={{ maxWidth: "580px" }}>
                {p.specs?.map((s, i) => (
                  <div key={i} style={{ display: "flex", padding: "12px 0", borderBottom: i < p.specs.length - 1 ? `1px solid ${C.border}` : "none", background: i % 2 === 0 ? "transparent" : "#FAFAFA" }}>
                    <span style={{ width: "180px", flexShrink: 0, fontSize: "13px", color: C.textGray, fontWeight: 500 }}>{s.key}</span>
                    <span style={{ fontSize: "13px", color: C.text, fontWeight: 600 }}>{s.val}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        {moreProducts.length > 0 && (
          <div style={{ background: C.white, borderRadius: "16px", padding: "24px 28px", boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 800, marginBottom: "20px", color: C.text }}>Tambien te puede interesar</h2>
            <div style={{ display: "flex", gap: "14px", overflowX: "auto", paddingBottom: "8px", scrollbarWidth: "none" }}>
              {moreProducts.map(prod => <ProductCard key={prod.id} p={prod} />)}
            </div>
          </div>
        )}
      </main>

      {/* Consultas floating */}
      <button style={{ position: "fixed", bottom: "24px", right: "24px", background: C.purple, color: "#fff", border: "none", borderRadius: "50px", padding: "13px 22px", fontWeight: 700, cursor: "pointer", fontSize: "14px", fontFamily: "inherit", display: "flex", alignItems: "center", gap: "8px", boxShadow: "0 6px 24px rgba(107,33,200,0.45)", zIndex: 50 }}>
        <svg width="16" height="16" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        Consultas
      </button>

      <Footer />
    </div>
  );
}
