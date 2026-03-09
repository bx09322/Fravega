import { useState } from "react";
import { Header, Footer, ProductCard, HorizontalScroll, SectionTitle, C, ElectroFansBadge } from "../components/UI";
import { PRODUCTS } from "../data/products";

const bannerCategories = [
  { name: "TELEVISORES", off: 30, cuotas: 12 },
  { name: "CELULARES", off: 20, cuotas: 12 },
  { name: "MUEBLES", off: 40, cuotas: 6 },
  { name: "PEQUENOS DE ELECTRO", off: 50, cuotas: 6 },
];

const categories = [
  "Celulares", "Heladeras Freezers", "Televisores", "Lavado",
  "Colchones y Sommiers", "Pequenos Electro", "Notebooks",
  "Muebles", "Cocinas y Hornos", "Bicicletas",
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <div style={{ background: "#F5F5F5", minHeight: "100vh" }}>
      <Header />

      {/* Hero */}
      <div style={{ background: "#000", position: "relative" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "32px 60px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "240px" }}>
          <div>
            <div style={{ fontSize: "68px", fontWeight: 900, color: "#FF6B35", letterSpacing: "-2px", lineHeight: 0.95 }}>ELECTRO</div>
            <div style={{ fontSize: "68px", fontWeight: 900, color: "#00D4FF", letterSpacing: "-2px", lineHeight: 0.95 }}>FANS</div>
          </div>

          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "64px", lineHeight: 1 }}>
              <svg width="90" height="90" viewBox="0 0 100 100" fill="none">
                <rect x="15" y="30" width="70" height="55" rx="6" fill="#C8822A" stroke="#A0661A" strokeWidth="2"/>
                <rect x="15" y="30" width="70" height="18" rx="6" fill="#A0661A"/>
                <rect x="38" y="10" width="24" height="22" rx="4" fill="#C8822A" stroke="#A0661A" strokeWidth="2"/>
                <circle cx="50" cy="56" r="8" fill="#F5A623" opacity="0.9"/>
                <path d="M46 56 L49 59 L54 52" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div style={{ color: "#fff", fontSize: "22px", fontWeight: 800, fontStyle: "italic", marginTop: "6px" }}>Aprovechalo!</div>
          </div>

          <div style={{ background: C.purple, borderRadius: "14px", display: "flex", overflow: "hidden" }}>
            <div style={{ textAlign: "center", padding: "16px 22px", borderRight: "1px solid rgba(255,255,255,0.25)" }}>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "10px", fontWeight: 600 }}>HASTA</div>
              <div style={{ color: "#fff", fontSize: "44px", fontWeight: 900, lineHeight: 1 }}>50<span style={{ fontSize: "20px" }}>%</span></div>
              <div style={{ color: "#fff", fontWeight: 800 }}>OFF</div>
            </div>
            <div style={{ textAlign: "center", padding: "16px 22px", borderRight: "1px solid rgba(255,255,255,0.25)" }}>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "10px", fontWeight: 600 }}>HASTA</div>
              <div style={{ color: "#fff", fontSize: "44px", fontWeight: 900, lineHeight: 1 }}>12</div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: "12px" }}>SIN<br />INTERES</div>
            </div>
            <div style={{ textAlign: "center", padding: "16px 22px", background: "#fff", margin: "-1px" }}>
              <div style={{ color: C.purple, fontSize: "13px", fontWeight: 800 }}>ENVIO</div>
              <div style={{ color: C.purple, fontSize: "44px", fontWeight: 900, lineHeight: 1 }}>24</div>
              <div style={{ color: C.purple, fontWeight: 800 }}>HS</div>
            </div>
          </div>
          <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "10px", position: "absolute", bottom: "14px", right: "60px" }}>*EN SELECCIONADOS</div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "6px", paddingBottom: "14px" }}>
          {[0, 1, 2].map(i => (
            <button key={i} onClick={() => setActiveSlide(i)} style={{
              width: i === activeSlide ? "20px" : "7px", height: "7px",
              borderRadius: "4px", background: i === activeSlide ? "#00D4FF" : "rgba(255,255,255,0.35)",
              border: "none", cursor: "pointer", transition: "all 0.3s", padding: 0
            }} />
          ))}
        </div>
      </div>

      {/* Payment strip */}
      <div style={{ background: C.white, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "12px 20px", display: "flex", justifyContent: "center" }}>
          {[
            { title: "Paga con credito y debito", sub: "Ver promociones" },
            { title: "Fravega Creditos.", sub: "Conoce mas", link: "Simula tu Credito." },
            { title: "Envios a todo el pais y retiro gratis", sub: "en mas de 100 sucursales" },
          ].map((item, i) => (
            <div key={i} style={{ flex: 1, display: "flex", alignItems: "center", gap: "10px", padding: "0 28px", borderRight: i < 2 ? `1px solid ${C.border}` : "none" }}>
              <div style={{ width: "32px", height: "32px", background: "#F3F4F6", borderRadius: "50%", flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: "12px", color: C.text }}>
                  {item.title} {item.link && <a href="#" style={{ color: C.purple, fontWeight: 600, textDecoration: "none" }}>{item.link}</a>}
                </div>
                <a href="#" style={{ color: C.purple, fontWeight: 600, fontSize: "11px", textDecoration: "none" }}>{item.sub}</a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "28px 20px" }}>

        {/* Categories */}
        <div style={{ background: C.white, borderRadius: "14px", padding: "18px 20px", marginBottom: "28px", overflowX: "auto" }}>
          <div style={{ display: "flex", gap: "6px", minWidth: "max-content" }}>
            {categories.map(cat => (
              <div key={cat} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "7px", cursor: "pointer", padding: "8px 10px", borderRadius: "10px", transition: "background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.background = "#F3F4F6"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <div style={{ width: "64px", height: "52px", background: "#F3F4F6", borderRadius: "8px", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: "36px", height: "36px", background: "#E5E7EB", borderRadius: "6px" }} />
                </div>
                <span style={{ fontSize: "11px", textAlign: "center", color: C.text, fontWeight: 500, maxWidth: "70px", lineHeight: 1.3 }}>{cat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Electro Fans banners */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px", marginBottom: "36px" }}>
          {bannerCategories.map(b => (
            <div key={b.name} style={{ background: "#000", borderRadius: "14px", padding: "18px", cursor: "pointer", minHeight: "155px", transition: "transform 0.2s", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <div>
                <div style={{ fontSize: "10px", fontWeight: 900, marginBottom: "4px" }}>
                  <span style={{ color: "#FF6B35" }}>ELECTRO</span>
                  <span style={{ color: "#fff" }}>FANS</span>
                </div>
                <div style={{ color: "#fff", fontWeight: 900, fontSize: "16px", lineHeight: 1.2 }}>{b.name}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                <div style={{ background: C.badge, borderRadius: "7px", padding: "5px 10px", display: "inline-block" }}>
                  <div style={{ color: "#fff", fontSize: "9px" }}>HASTA</div>
                  <div style={{ color: "#fff", fontSize: "20px", fontWeight: 900, lineHeight: 1 }}>{b.off}<span style={{ fontSize: "12px" }}>%</span></div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: "11px" }}>OFF</div>
                </div>
                <div style={{ background: C.badge, borderRadius: "7px", padding: "4px 10px", display: "inline-block" }}>
                  <div style={{ color: "#fff", fontSize: "9px" }}>HASTA</div>
                  <div style={{ color: "#fff", fontSize: "16px", fontWeight: 900, lineHeight: 1 }}>{b.cuotas}</div>
                  <div style={{ color: "#fff", fontSize: "9px", fontWeight: 700 }}>SIN INTERES</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Ofertas unicas */}
        <div style={{ background: "#111827", borderRadius: "18px", padding: "24px 28px", marginBottom: "36px" }}>
          <h2 style={{ color: "#FF6B35", fontWeight: 900, fontSize: "24px", margin: "0 0 18px" }}>Ofertas unicas</h2>
          <HorizontalScroll>
            {PRODUCTS.slice(0, 5).map(p => <ProductCard key={p.id} p={p} />)}
          </HorizontalScroll>
        </div>

        {/* All products */}
        <div style={{ background: C.white, borderRadius: "14px", padding: "24px 28px", marginBottom: "28px" }}>
          <SectionTitle title="Nuestros elegidos de tecno y electro" />
          <HorizontalScroll>
            {PRODUCTS.map(p => <ProductCard key={p.id} p={p} />)}
          </HorizontalScroll>
        </div>

        {/* Cuponera banner */}
        <div style={{ background: "#000", borderRadius: "14px", marginBottom: "28px", padding: "22px 36px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div>
              <span style={{ color: "#FF6B35", fontWeight: 900, fontSize: "32px" }}>CUPONERA</span>
              <span style={{ color: "#00D4FF", fontWeight: 900, fontSize: "32px" }}> FANS</span>
            </div>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "12px", marginTop: "3px" }}>9 AL 18 DE MARZO EN SELECCIONADOS</div>
          </div>
          <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
            <div style={{ background: C.purple, borderRadius: "10px", padding: "10px 16px", textAlign: "center" }}>
              <div style={{ color: "#fff", fontSize: "10px" }}>Cupon</div>
              <div style={{ color: "#fff", fontWeight: 900, fontSize: "18px" }}>$30000</div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "9px" }}>DE DESCUENTO</div>
            </div>
            <div style={{ color: "#fff", fontSize: "28px", fontWeight: 900 }}>15<span style={{ fontSize: "15px" }}>%</span> OFF</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "20px" }}>+</div>
            <div style={{ color: "#fff", fontSize: "28px", fontWeight: 900 }}>10<span style={{ fontSize: "15px" }}>%</span> OFF</div>
          </div>
          <button style={{ background: C.purpleLight, color: "#fff", border: "none", borderRadius: "50px", padding: "12px 28px", fontWeight: 900, fontSize: "16px", cursor: "pointer", fontFamily: "inherit" }}>Fijate</button>
        </div>

        {/* More products */}
        <div style={{ background: C.white, borderRadius: "14px", padding: "24px 28px" }}>
          <SectionTitle title="Fijate lo nuevo" />
          <HorizontalScroll>
            {[...PRODUCTS].reverse().map(p => <ProductCard key={p.id} p={p} />)}
          </HorizontalScroll>
        </div>

      </main>
      <Footer />
    </div>
  );
}
