import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { useApp } from "../context/AppContext";
import { Header, Footer, C, CuotasBadge, ModoBadge, OffBadge, CouponBadge, ProductCard, ElectroFansBadge } from "../components/UI";

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useApp();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  const p = PRODUCTS.find(x => x.id === parseInt(id));
  if (!p) return <div>Producto no encontrado</div>;

  const handleAdd = () => {
    addToCart(p, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuy = () => {
    addToCart(p, qty);
    navigate("/carrito");
  };

  const related = PRODUCTS.filter(x => x.id !== p.id && x.category === p.category).slice(0, 5);
  const moreProducts = PRODUCTS.filter(x => x.id !== p.id).slice(0, 5);

  const thumbs = [p.img, p.img, p.img, p.img, p.img];

  return (
    <div style={{ background: "#F5F5F5", minHeight: "100vh" }}>
      <Header />

      {/* Breadcrumb */}
      <div style={{ background: C.white, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "10px 20px", fontSize: "12px", color: C.textGray }}>
          <a href="#" onClick={e => { e.preventDefault(); navigate("/"); }} style={{ color: C.purple, textDecoration: "none" }}>Inicio</a>
          <span style={{ margin: "0 6px" }}>/</span>
          <a href="#" style={{ color: C.purple, textDecoration: "none" }}>{p.category}</a>
          <span style={{ margin: "0 6px" }}>/</span>
          <span style={{ color: C.textGray }}>{p.name.slice(0, 50)}...</span>
        </div>
      </div>

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "28px 20px" }}>
        <div style={{ background: C.white, borderRadius: "14px", padding: "32px", marginBottom: "24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }}>

            {/* Left - Images */}
            <div>
              {/* Main image */}
              <div style={{ width: "100%", aspectRatio: "1", background: "#F9FAFB", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", marginBottom: "14px", position: "relative", border: `1px solid ${C.border}` }}>
                {p.badge === "ELECTRO FANS" && (
                  <div style={{ position: "absolute", top: "14px", right: "14px" }}><ElectroFansBadge /></div>
                )}
                {p.modo && (
                  <div style={{ position: "absolute", bottom: "14px", right: "14px" }}><ModoBadge pct={p.modo} /></div>
                )}
                <img
                  src={`/images/${p.img}`}
                  alt={p.name}
                  style={{ maxWidth: "80%", maxHeight: "80%", objectFit: "contain" }}
                  onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
                />
                <div style={{ display: "none", flexDirection: "column", alignItems: "center", gap: "8px", color: C.textGray }}>
                  <div style={{ width: "80px", height: "80px", background: "#E5E7EB", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="36" height="36" fill="none" stroke="#9CA3AF" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
                  </div>
                  <span style={{ fontSize: "13px", textAlign: "center" }}>{p.img}</span>
                </div>
              </div>

              {/* Thumbnails */}
              <div style={{ display: "flex", gap: "8px" }}>
                {thumbs.map((img, i) => (
                  <div key={i} onClick={() => setActiveImg(i)} style={{ width: "64px", height: "64px", background: "#F9FAFB", borderRadius: "8px", overflow: "hidden", cursor: "pointer", border: `2px solid ${activeImg === i ? C.purple : C.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <img src={`/images/${img}`} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }}
                      onError={e => { e.target.style.opacity = "0.3"; }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Info */}
            <div>
              <div style={{ fontSize: "12px", color: C.textGray, marginBottom: "6px" }}>
                Vendido por <a href="#" style={{ color: C.purple, fontWeight: 600, textDecoration: "none" }}>Fravega</a>
              </div>
              <h1 style={{ fontSize: "22px", fontWeight: 800, color: C.text, margin: "0 0 20px", lineHeight: 1.3 }}>{p.name}</h1>

              {/* Prices */}
              <div style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                  {p.oldPrice && <span style={{ fontSize: "16px", color: C.textGray, textDecoration: "line-through" }}>${p.oldPrice}</span>}
                  {p.off && <OffBadge off={p.off} />}
                  {p.coupon && <CouponBadge coupon={p.coupon} off={p.couponOff} />}
                </div>
                <div style={{ fontSize: "36px", fontWeight: 900, color: C.text, lineHeight: 1 }}>${p.price}</div>
                {p.priceNac && <div style={{ fontSize: "11px", color: C.textGray, marginTop: "4px" }}>Precio s/imp. nac. ${p.priceNac}</div>}
              </div>

              <hr style={{ border: "none", borderTop: `1px solid ${C.border}`, margin: "20px 0" }} />

              {/* Promos bancarias */}
              <div style={{ marginBottom: "20px" }}>
                <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Nuestras promociones bancarias!</div>
                {p.cuotas && (
                  <div style={{ color: C.purple, fontWeight: 600, fontSize: "14px", marginBottom: "8px" }}>
                    {p.cuotas} cuotas sin interes de ${Math.round(parseFloat(p.price.replace(/\./g, "")) / p.cuotas).toLocaleString("es-AR")}
                  </div>
                )}
                <div style={{ display: "flex", gap: "6px", marginBottom: "10px" }}>
                  {["CABAL", "Mastercard", "VISA", "AMEX"].map(card => (
                    <div key={card} style={{ background: "#F3F4F6", borderRadius: "6px", padding: "4px 8px", fontSize: "10px", fontWeight: 700, color: C.text }}>{card}</div>
                  ))}
                </div>
                <a href="#" style={{ color: C.purple, fontSize: "13px", textDecoration: "none", fontWeight: 500 }}>Ver todos los medios de pago</a>
              </div>

              {p.modo && <div style={{ marginBottom: "16px" }}><ModoBadge pct={p.modo} /></div>}

              <hr style={{ border: "none", borderTop: `1px solid ${C.border}`, margin: "20px 0" }} />

              {/* Delivery */}
              <div style={{ marginBottom: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <svg width="20" height="20" fill="none" stroke={C.textGray} strokeWidth="1.8" viewBox="0 0 24 24" style={{ flexShrink: 0, marginTop: "2px" }}><path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/><rect x="9" y="11" width="14" height="10" rx="1"/><circle cx="12" cy="21" r="1"/><circle cx="20" cy="21" r="1"/></svg>
                  <div>
                    <span style={{ fontWeight: 700, color: C.green }}>Envio GRATIS </span>
                    <span style={{ fontSize: "13px", color: C.textGray }}>a <a href="#" style={{ color: C.purple, textDecoration: "none" }}>Capital Federal (1406)</a></span>
                    <div style={{ fontSize: "12px", color: C.textGray }}>Llega en {p.llegaEn || "48hs"}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <svg width="20" height="20" fill="none" stroke={C.textGray} strokeWidth="1.8" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                  <span style={{ fontSize: "13px", color: C.textGray }}>Este producto no puede retirarse por sucursal</span>
                </div>
              </div>

              {/* Qty + Buttons */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", border: `1.5px solid ${C.border}`, borderRadius: "8px", overflow: "hidden" }}>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: "36px", height: "40px", background: "none", border: "none", cursor: "pointer", fontSize: "18px", color: C.text, fontFamily: "inherit" }}>-</button>
                  <span style={{ width: "36px", textAlign: "center", fontWeight: 700, fontSize: "16px" }}>{qty}</span>
                  <button onClick={() => setQty(q => q + 1)} style={{ width: "36px", height: "40px", background: "none", border: "none", cursor: "pointer", fontSize: "18px", color: C.text, fontFamily: "inherit" }}>+</button>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <button onClick={handleBuy} style={{
                  width: "100%", padding: "14px", background: C.purple, color: "#fff",
                  border: "none", borderRadius: "10px", fontSize: "16px", fontWeight: 800,
                  cursor: "pointer", fontFamily: "inherit", transition: "background 0.15s"
                }}
                  onMouseEnter={e => e.currentTarget.style.background = C.purpleDark}
                  onMouseLeave={e => e.currentTarget.style.background = C.purple}
                >
                  Comprar
                </button>
                <button onClick={handleAdd} style={{
                  width: "100%", padding: "13px", background: added ? "#F0FDF4" : C.white,
                  color: added ? C.green : C.purple, border: `1.5px solid ${added ? C.green : C.purple}`,
                  borderRadius: "10px", fontSize: "15px", fontWeight: 700,
                  cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s"
                }}>
                  {added ? "Agregado al carrito!" : "Agregar al carrito"}
                </button>
              </div>

              {/* Consultas */}
              <button style={{
                position: "fixed", bottom: "24px", right: "24px",
                background: C.purple, color: "#fff", border: "none", borderRadius: "50px",
                padding: "12px 20px", fontWeight: 700, cursor: "pointer", fontSize: "14px",
                fontFamily: "inherit", display: "flex", alignItems: "center", gap: "8px",
                boxShadow: "0 4px 20px rgba(107,33,200,0.4)", zIndex: 50
              }}>
                <svg width="16" height="16" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                Consultas
              </button>
            </div>
          </div>
        </div>

        {/* Description + Specs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "28px" }}>
          <div style={{ background: C.white, borderRadius: "14px", padding: "24px" }}>
            <h2 style={{ fontSize: "17px", fontWeight: 800, marginBottom: "14px", color: C.text }}>Descripcion</h2>
            <p style={{ fontSize: "14px", color: C.textGray, lineHeight: 1.7 }}>{p.descripcion}</p>
          </div>
          {p.specs && (
            <div style={{ background: C.white, borderRadius: "14px", padding: "24px" }}>
              <h2 style={{ fontSize: "17px", fontWeight: 800, marginBottom: "14px", color: C.text }}>Especificaciones</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                {p.specs.map((s, i) => (
                  <div key={i} style={{ display: "flex", padding: "10px 0", borderBottom: i < p.specs.length - 1 ? `1px solid ${C.border}` : "none" }}>
                    <span style={{ width: "160px", flexShrink: 0, fontSize: "13px", color: C.textGray, fontWeight: 500 }}>{s.key}</span>
                    <span style={{ fontSize: "13px", color: C.text, fontWeight: 600 }}>{s.val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related */}
        {moreProducts.length > 0 && (
          <div style={{ background: C.white, borderRadius: "14px", padding: "24px 28px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 800, marginBottom: "18px", color: C.text }}>Productos relacionados</h2>
            <div style={{ display: "flex", gap: "14px", overflowX: "auto", paddingBottom: "8px", scrollbarWidth: "none" }}>
              {moreProducts.map(prod => <ProductCard key={prod.id} p={prod} />)}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
