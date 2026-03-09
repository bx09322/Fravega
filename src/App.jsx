import { useState, useEffect, useRef } from "react";

const COLORS = {
  primary: "#1a0533",
  purple: "#6B21C8",
  purpleLight: "#8B3DE8",
  cyan: "#00D4FF",
  orange: "#FF6B35",
  pink: "#FF3B8B",
  yellow: "#FFD700",
  green: "#00C851",
  dark: "#0a0a0a",
  darkCard: "#111111",
  gray: "#f5f5f5",
  white: "#ffffff",
  textDark: "#1a1a1a",
  textGray: "#666666",
  border: "#e8e8e8",
  modoBg: "#00B050",
  badge: "#7C3AED",
};

// ─────────────── DATA ───────────────

const navLinks = ["Más Vendidos","Ofertas","Electro Fans","CUPONERA","Beneficio S26","GANGAS"];
const categories = [
  { name: "Celulares", img: "cat-celulares.jpg" },
  { name: "Heladeras Freezers", img: "cat-heladeras.jpg" },
  { name: "Televisores", img: "cat-televisores.jpg" },
  { name: "Lavado", img: "cat-lavado.jpg" },
  { name: "Colchones y Sommiers", img: "cat-colchones.jpg" },
  { name: "Pequeños Electro", img: "cat-pequenos-electro.jpg" },
  { name: "Notebooks", img: "cat-notebooks.jpg" },
  { name: "Muebles", img: "cat-muebles.jpg" },
  { name: "Cocinas y Hornos", img: "cat-cocinas.jpg" },
  { name: "Bicicletas", img: "cat-bicicletas.jpg" },
];

const bannerCategories = [
  { name: "TELEVISORES", off: "30", cuotas: "12", img: "banner-tv.jpg" },
  { name: "CELULARES", off: "20", cuotas: "12", img: "banner-celulares.jpg" },
  { name: "MUEBLES", off: "40", cuotas: "6", img: "banner-muebles.jpg" },
  { name: "PEQUEÑOS DE ELECTRO", off: "50", cuotas: "6", img: "banner-pequenos.jpg" },
];

const ofertasUnicas = [
  {
    name: "Smart TV Samsung 50\" LED 4K Crystal UHD U8000F",
    oldPrice: "679.999", price: "629.999",
    off: "7", cuotas: "9", img: "prod-tv-samsung-50.jpg",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: "15",
    priceNac: "520.660,33"
  },
  {
    name: "Heladera Philco No Frost Side by Side PHSB470XD2...",
    oldPrice: "1.739.999", price: "1.199.999",
    off: "31", cuotas: "6", img: "prod-heladera-philco.jpg",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: "15",
    modo: "20", priceNac: "991.734,71"
  },
  {
    name: "Prepaid Card Samsung S26",
    price: "300.000",
    cuotas: "3", img: "prod-samsung-s26.jpg",
    badge: "Beneficio S26", samsung: true,
    priceNac: "247.933,88", modo: "20"
  },
  {
    name: "Lavarropas Carga Frontal 6,5Kg 800 RPM Philco...",
    oldPrice: "849.999", price: "579.999",
    off: "31", cuotas: "12", img: "prod-lavarropas-philco.jpg",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: "15",
    priceNac: "479.338,02"
  },
  {
    name: "Playstation 5 Ps5 Digital Bundle 2 Astro+GT7",
    oldPrice: "1.399.999", price: "1.199.999",
    off: "14", cuotas: "12", img: "prod-ps5.jpg",
    badge: "OFERTA DEL DÍA", coupon: "FRAVE15", couponOff: "15",
    priceNac: "991.734,71"
  },
];

const novedades = [
  {
    name: "Combo Cocina Esquinero Vik Madesa 399cm + Porta...",
    oldPrice: "5.299.919", price: "3.489.919",
    off: "34", cuotas: "0", img: "prod-cocina-madesa.jpg",
    envio: true, priceNac: "2.884.230,58"
  },
  {
    name: "Hidrolavadora Inalámbrica Admiral 200w 20v con...",
    oldPrice: "179.999", price: "64.999",
    off: "63", cuotas: "3", img: "prod-hidrolavadora-admiral.jpg",
    badge: "ELECTRO FANS", manana: true, modo: "20",
    priceNac: "53.718,18"
  },
  {
    name: "Sommier y Colchón de Resortes 2 Plazas Serta Ni...",
    oldPrice: "1.259.998", price: "755.999",
    off: "40", cuotas: "12", img: "prod-sommier-serta.jpg",
    badge: "ELECTRO FANS", envio: true, priceNac: "624.792,56"
  },
  {
    name: "Bateria de Cocina Aluminio Antiadherente Hudson Lin...",
    oldPrice: "162.495,37", price: "84.000",
    off: "48", cuotas: "3", img: "prod-bateria-hudson.jpg",
    coupon: "BAZAR10", couponOff: "10", modo: "20", manana: true,
    priceNac: "69.421"
  },
  {
    name: "Conjunto Sommier de Espuma Elite Lanin 140 x ...",
    oldPrice: "549.999", price: "309.900",
    off: "43", cuotas: "9", img: "prod-sommier-lanin.jpg",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: "15",
    envio: true, priceNac: "256.115,70"
  },
];

const admiralProducts = [
  {
    name: "Máquina de Coser Admiral AD-MC705 12P",
    oldPrice: "159.999", price: "59.999",
    off: "62", img: "prod-maquina-coser.jpg",
    manana: true, retiro: true
  },
  {
    name: "Freidora Admiral AD-AF5007M 6L",
    oldPrice: "99.999", price: "64.999",
    off: "35", cuotas: "3", img: "prod-freidora-admiral.jpg",
    badge: "ELECTRO FANS", modo: "20", manana: true, retiro: true,
    priceNac: "53.718,18"
  },
  {
    name: "Taladro Inalámbrico Admiral 12v 10mm 1500mah 25Nm",
    oldPrice: "83.999", price: "39.999",
    off: "52", img: "prod-taladro-admiral.jpg",
    badge: "ELECTRO FANS", manana: true, priceNac: "33.057,02"
  },
  {
    name: "Smart TV 60\" 4K UHD Admiral AD60G3FN",
    oldPrice: "999.999", price: "699.999",
    off: "30", img: "prod-tv-admiral-60.jpg",
    manana: true, gratis: true, retiro: true,
    priceNac: "578.511,57"
  },
  {
    name: "Purificador Admiral 60cm 918A Inox",
    oldPrice: "269.999", price: "119.999",
    off: "55", img: "prod-purificador-admiral.jpg",
    badge: "ELECTRO FANS", modo: "20", manana: true,
    priceNac: "99.172,73"
  },
];

const herramientas = [
  {
    name: "Soldadora Inverter Lusqtoff Megairon100-8 Mascara...",
    oldPrice: "242.678,80", price: "127.669",
    off: "47", cuotas: "6", img: "prod-soldadora.jpg",
    badge: "ELECTRO FANS", modo: "20", manana: true, priceNac: "115.537,56"
  },
  {
    name: "Hidrolavadora Admiral 1200w 100 Bar con Autostop +...",
    oldPrice: "149.999", price: "74.999",
    off: "50", img: "prod-hidro-admiral.jpg",
    badge: "ELECTRO FANS", manana: true, retiro: true, priceNac: "67.872,40"
  },
  {
    name: "Desmalezadora Naftera Cilindraje ZERO 52 Cc Mot...",
    oldPrice: "260.400", price: "135.219",
    off: "48", cuotas: "3", img: "prod-desmalezadora.jpg",
    badge: "ELECTRO FANS", modo: "20", manana: true, priceNac: "122.370,14"
  },
  {
    name: "Amoladora Angular Black & Decker G720n-Ar 820 W",
    oldPrice: "79.999", price: "62.999",
    off: "21", cuotas: "3", img: "prod-amoladora.jpg",
    badge: "ELECTRO FANS", modo: "20", manana: true, retiro: true,
    priceNac: "52.065,29"
  },
  {
    name: "Cortadora Recolectora Eléctrica 3/4HP 1300W Pet...",
    oldPrice: "349.999", price: "249.999",
    off: "28", cuotas: "6", img: "prod-cortadora.jpg",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: "15",
    modo: "20", manana: true, priceNac: "206.610,74"
  },
];

const bazarProducts = [
  {
    name: "Organizador De Cajon 16 Divisiones 28x28x12 Atma...",
    oldPrice: "29.039", price: "7.999",
    off: "73", img: "prod-organizador-cajon.jpg",
    badge: "OFERTA DEL DÍA"
  },
  {
    name: "Combo Cesto de Basura y Escobilla para Baño Desor...",
    oldPrice: "49.999", price: "29.999",
    off: "40", img: "prod-cesto-basura.jpg",
    badge: "ELECTRO FANS", manana: true, retiro: true, priceNac: "24.792,56"
  },
  {
    name: "Organizador Zapatero Ajustable F10861",
    oldPrice: "49.999", price: "17.999",
    off: "64", img: "prod-zapatero.jpg",
    badge: "ELECTRO FANS", manana: true, retiro: true, priceNac: "13.687,45"
  },
  {
    name: "Centrifugador Escurridor Eléctrico De Verduras",
    oldPrice: "69.999", price: "29.999",
    off: "57", img: "prod-centrifugador.jpg",
    badge: "ELECTRO FANS", manana: true, retiro: true, priceNac: "24.792,56"
  },
  {
    name: "Budinera 22cm Molde Pan Budin Carbon Antihaderente",
    oldPrice: "19.323", price: "5.499",
    off: "72", img: "prod-budinera.jpg",
    llegaHs: "48hs"
  },
];

const tecnoProducts = [
  {
    name: "Smart TV TCL 32\" QLED FHD 32S5K Google TV",
    oldPrice: "322.399", price: "309.999",
    off: "0", cuotas: "9", img: "prod-tv-tcl-32.jpg",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: "15",
    gratis: true, retiro: true, priceNac: "256.197,52"
  },
  {
    name: "Celular Motorola Edge 60 Fusion 8 GB 256 GB Panto...",
    oldPrice: "799.999", price: "699.999",
    off: "12", cuotas: "12", img: "prod-moto-edge60.jpg",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: "15",
    gratis: true, retiro: true, priceNac: "578.511,57"
  },
  {
    name: "Notebook Lenovo IdeaPad Slim 5i i7 16\" FULL HD + IP...",
    oldPrice: "2.028.361", price: "1.419.852,70",
    off: "30", img: "prod-notebook-lenovo.jpg",
    llegaHs: "48hs", priceNac: "1.284.934,57"
  },
  {
    name: "Router TP-Link Wi-Fi Multimodo 2,4GHz 300Mbp...",
    oldPrice: "27.999", price: "14.999",
    off: "46", cuotas: "3", img: "prod-router-tplink.jpg",
    modo: "20", manana: true, retiro: true, priceNac: "13.573,76"
  },
  {
    name: "Aire Acondicionado Inverter Admiral AD09AGINV 2300F...",
    price: "699.999",
    cuotas: "3", img: "prod-aire-admiral.jpg",
    modo: "20", gratis: true, priceNac: "578.511,57"
  },
];

const heleradasLavado = [
  {
    name: "Lavarropas Philco Predicta PHLF6510P2 Carga Frontal...",
    oldPrice: "749.999", price: "559.999",
    off: "25", cuotas: "6", img: "prod-lavarro-philco-pred.jpg",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: "15",
    modo: "20", gratis: true, priceNac: "462.809,09"
  },
  {
    name: "Heladera Drean HDR280F50B Cíclica 277 L...",
    price: "686.999",
    cuotas: "6", img: "prod-heladera-drean.jpg",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: "15",
    modo: "20", gratis: true, priceNac: "567.787,77"
  },
  {
    name: "Lavarropas Smartlife 6K SL-WMU061000W",
    oldPrice: "599.999", price: "499.999",
    off: "16", cuotas: "6", img: "prod-lavarro-smartlife.jpg",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: "15",
    modo: "20", gratis: true, priceNac: "413.222,31"
  },
  {
    name: "Heladera No Frost Smartlife Inverter 260 litros SL-...",
    oldPrice: "889.999", price: "799.999",
    off: "10", cuotas: "12", img: "prod-heladera-smartlife.jpg",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: "15",
    gratis: true, priceNac: "661.156,20"
  },
  {
    name: "Lavasecarropas Philco Inverter PHLS128-2GSN 12...",
    price: "959.999",
    cuotas: "6", img: "prod-lavasecarropas-philco.jpg",
    badge: "ELECTRO FANS", coupon: "FRAVE15", couponOff: "15",
    modo: "20", gratis: true, priceNac: "868.777,38"
  },
];

// ─────────────── COMPONENTS ───────────────

const ElectroFansBadge = ({ small }) => (
  <div style={{
    background: "#000", color: "#fff", fontWeight: 900,
    fontSize: small ? "9px" : "11px",
    lineHeight: 1.1, padding: small ? "3px 5px" : "4px 7px",
    borderRadius: "4px", textAlign: "center", whiteSpace: "nowrap"
  }}>
    <span style={{ color: "#FF6B35" }}>ELECTRO</span>
    <br />
    <span style={{ color: "#fff", fontSize: small ? "11px" : "13px" }}>FANS</span>
  </div>
);

const CuotasBadge = ({ cuotas, sinInteres = true }) => (
  <div style={{
    background: COLORS.badge, color: "#fff", borderRadius: "8px",
    padding: "4px 8px", fontSize: "11px", fontWeight: 700,
    display: "inline-flex", alignItems: "center", gap: "4px"
  }}>
    <span style={{ fontSize: "14px", fontWeight: 900 }}>{cuotas}</span>
    <span style={{ fontSize: "9px", lineHeight: 1.2 }}>SIN<br />INTERÉS</span>
  </div>
);

const ModoBadge = ({ pct }) => (
  <div style={{
    background: COLORS.modoBg, color: "#fff", borderRadius: "6px",
    padding: "3px 6px", fontSize: "10px", fontWeight: 800,
    display: "inline-flex", flexDirection: "column", alignItems: "center",
    lineHeight: 1.2
  }}>
    <span style={{ fontSize: "13px" }}>{pct}%</span>
    <span style={{ fontSize: "8px" }}>DE REINTEGRO</span>
    <span style={{ fontSize: "7px", color: "#d4ffd4" }}>TOPE: $15.000</span>
  </div>
);

const OffBadge = ({ off }) => (
  <span style={{
    background: "#ff3333", color: "#fff", borderRadius: "4px",
    padding: "2px 7px", fontSize: "12px", fontWeight: 800
  }}>{off}% OFF</span>
);

const CouponBadge = ({ coupon, off }) => (
  <div style={{
    background: COLORS.purpleLight, color: "#fff", borderRadius: "6px",
    padding: "3px 7px", fontSize: "10px", fontWeight: 700
  }}>
    <div>{off}% OFF</div>
    <div style={{ fontSize: "8px", opacity: 0.9 }}>En 1 pago con cupón</div>
    <div style={{ fontWeight: 900, letterSpacing: "0.5px" }}>{coupon}</div>
  </div>
);

const ProductCard = ({ p, style }) => (
  <div style={{
    background: "#fff", borderRadius: "12px",
    border: `1px solid ${COLORS.border}`,
    padding: "16px 14px 14px", width: "220px", flexShrink: 0,
    cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s",
    position: "relative", overflow: "hidden",
    ...style
  }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 32px rgba(107,33,200,0.15)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}
  >
    {/* Badges top row */}
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px", minHeight: "40px" }}>
      <div>
        {p.coupon && <CouponBadge coupon={p.coupon} off={p.couponOff} />}
      </div>
      <div>
        {p.badge === "ELECTRO FANS" && <ElectroFansBadge />}
        {p.badge === "OFERTA DEL DÍA" && (
          <div style={{ background: COLORS.purpleLight, color: "#fff", borderRadius: "6px", padding: "4px 8px", fontSize: "10px", fontWeight: 800, textAlign: "center" }}>¡OFERTA<br />DEL DÍA!</div>
        )}
        {p.badge === "Beneficio S26" && (
          <div style={{ background: "#FFD700", color: "#000", borderRadius: "6px", padding: "4px 8px", fontSize: "10px", fontWeight: 800, textAlign: "center" }}>Beneficio<br />S26</div>
        )}
        {p.samsung && (
          <div style={{ background: "#1428A0", color: "#fff", borderRadius: "6px", padding: "4px 8px", fontSize: "9px", fontWeight: 700, textAlign: "center" }}>SAMSUNG</div>
        )}
      </div>
    </div>

    {/* Product image placeholder */}
    <div style={{
      width: "100%", height: "150px", background: COLORS.gray,
      borderRadius: "8px", marginBottom: "12px",
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden", position: "relative"
    }}>
      <img
        src={`/images/${p.img}`}
        alt={p.name}
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
        onError={e => {
          e.target.style.display = "none";
          e.target.nextSibling.style.display = "flex";
        }}
      />
      <div style={{
        display: "none", width: "100%", height: "100%",
        alignItems: "center", justifyContent: "center",
        flexDirection: "column", gap: "6px", color: "#999", fontSize: "11px",
        position: "absolute", top: 0, left: 0, background: COLORS.gray
      }}>
        <span style={{ fontSize: "32px" }}>📦</span>
        <span style={{ textAlign: "center", padding: "0 8px" }}>{p.img.replace("prod-", "").replace(".jpg", "")}</span>
      </div>
    </div>

    {/* Cuotas + Modo */}
    <div style={{ display: "flex", gap: "6px", marginBottom: "8px", flexWrap: "wrap" }}>
      {p.cuotas && <CuotasBadge cuotas={p.cuotas} />}
      {p.modo && <ModoBadge pct={p.modo} />}
    </div>

    {/* Product name */}
    <p style={{ fontSize: "13px", color: COLORS.textDark, margin: "0 0 8px", lineHeight: 1.4, minHeight: "36px", fontWeight: 500 }}>{p.name}</p>

    {/* Prices */}
    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px", flexWrap: "wrap" }}>
      {p.oldPrice && <span style={{ color: COLORS.textGray, textDecoration: "line-through", fontSize: "12px" }}>${p.oldPrice}</span>}
      {p.off && p.off !== "0" && <OffBadge off={p.off} />}
    </div>
    <div style={{ fontSize: "22px", fontWeight: 900, color: COLORS.textDark, marginBottom: "2px" }}>${p.price}</div>
    {p.priceNac && <div style={{ fontSize: "10px", color: COLORS.textGray }}>Precio s/imp. nac. ${p.priceNac}</div>}

    {/* Delivery */}
    <div style={{ marginTop: "10px", fontSize: "12px", fontWeight: 600 }}>
      {p.gratis && <span style={{ color: COLORS.green }}>Llega GRATIS mañana</span>}
      {p.envio && !p.gratis && <span style={{ color: COLORS.green }}>Envío GRATIS</span>}
      {p.manana && !p.gratis && !p.envio && <span style={{ color: COLORS.textGray }}>Llega mañana</span>}
      {p.llegaHs && <span style={{ color: COLORS.textGray }}>Llega en {p.llegaHs}</span>}
      {p.retiro && <span style={{ color: "#0066cc", marginLeft: "6px" }}>¡Retiralo YA!</span>}
    </div>
  </div>
);

const HorizontalScroll = ({ children }) => {
  const ref = useRef(null);
  const scroll = (dir) => { ref.current.scrollBy({ left: dir * 250, behavior: "smooth" }); };
  return (
    <div style={{ position: "relative" }}>
      <button onClick={() => scroll(-1)} style={{
        position: "absolute", left: "-16px", top: "50%", transform: "translateY(-50%)",
        zIndex: 10, background: "#fff", border: `1px solid ${COLORS.border}`,
        borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer",
        fontSize: "18px", boxShadow: "0 2px 8px rgba(0,0,0,0.12)", display: "flex",
        alignItems: "center", justifyContent: "center"
      }}>‹</button>
      <div ref={ref} style={{
        display: "flex", gap: "16px", overflowX: "auto", padding: "8px 0 16px",
        scrollbarWidth: "none", msOverflowStyle: "none"
      }}>
        {children}
      </div>
      <button onClick={() => scroll(1)} style={{
        position: "absolute", right: "-16px", top: "50%", transform: "translateY(-50%)",
        zIndex: 10, background: "#fff", border: `1px solid ${COLORS.border}`,
        borderRadius: "50%", width: "40px", height: "40px", cursor: "pointer",
        fontSize: "18px", boxShadow: "0 2px 8px rgba(0,0,0,0.12)", display: "flex",
        alignItems: "center", justifyContent: "center"
      }}>›</button>
    </div>
  );
};

const SectionTitle = ({ title, link }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
    <h2 style={{ fontSize: "22px", fontWeight: 800, color: COLORS.textDark, margin: 0 }}>{title}</h2>
    {link && <a href="#" style={{ color: COLORS.purple, fontWeight: 600, fontSize: "14px", textDecoration: "none" }}>{link}</a>}
  </div>
);

// ─────────────── MAIN APP ───────────────

export default function App() {
  const [searchVal, setSearchVal] = useState("");
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <div style={{ fontFamily: "'Nunito', 'Segoe UI', sans-serif", background: "#f5f5f5", minHeight: "100vh", color: COLORS.textDark }}>

      {/* ── TOP BAR ── */}
      <div style={{ background: COLORS.white, borderBottom: `1px solid ${COLORS.border}`, fontSize: "12px", color: COLORS.textGray }}>
        <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "0 20px", display: "flex", justifyContent: "space-between", alignItems: "center", height: "36px" }}>
          <div style={{ display: "flex", gap: "24px" }}>
            {["🚚 Seguí tu compra", "⚙️ Servicio técnico", "🏪 Sucursales", "📞 Venta telefónica", "💬 Centro de ayuda"].map(item => (
              <a key={item} href="#" style={{ color: COLORS.textGray, textDecoration: "none", fontSize: "12px" }}>{item}</a>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ fontWeight: 900, fontSize: "14px", letterSpacing: "-0.5px", color: "#000" }}>FRÁVEGA</span>
            <span style={{ color: COLORS.purple, fontWeight: 700 }}>▶ créditos</span>
          </div>
        </div>
      </div>

      {/* ── HEADER ── */}
      <header style={{ background: COLORS.white, boxShadow: "0 2px 12px rgba(0,0,0,0.08)", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", gap: "24px", height: "64px" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
            <span style={{ fontWeight: 900, fontSize: "24px", letterSpacing: "-1px", color: "#000" }}>FRÁVEGA</span>
            <span style={{ color: COLORS.purple, fontSize: "20px" }}>▶</span>
          </div>

          {/* Location */}
          <div style={{ fontSize: "12px", color: COLORS.textGray, flexShrink: 0, display: "flex", alignItems: "center", gap: "4px" }}>
            <span>📍</span>
            <span>Estás en <a href="#" style={{ color: COLORS.purple }}>Capital Federal (1406)</a></span>
          </div>

          {/* Search */}
          <div style={{ flex: 1, position: "relative" }}>
            <input
              value={searchVal}
              onChange={e => setSearchVal(e.target.value)}
              placeholder="Fijate en Frávega"
              style={{
                width: "100%", height: "42px", borderRadius: "8px",
                border: `1.5px solid ${COLORS.border}`, padding: "0 48px 0 16px",
                fontSize: "14px", outline: "none", boxSizing: "border-box",
                fontFamily: "inherit", color: COLORS.textDark, background: "#fafafa"
              }}
            />
            <button style={{
              position: "absolute", right: "0", top: "0", height: "42px", width: "48px",
              background: COLORS.purple, border: "none", borderRadius: "0 8px 8px 0",
              cursor: "pointer", color: "#fff", fontSize: "18px"
            }}>🔍</button>
          </div>

          {/* Account + Cart */}
          <div style={{ display: "flex", gap: "16px", alignItems: "center", flexShrink: 0 }}>
            <button style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", fontSize: "12px", color: COLORS.textGray }}>
              <span style={{ fontSize: "22px" }}>👤</span>
              <span>Mi cuenta</span>
            </button>
            <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: "26px", color: COLORS.textDark }}>🛒</button>
          </div>
        </div>

        {/* ── NAV ── */}
        <div style={{ borderTop: `1px solid ${COLORS.border}` }}>
          <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", gap: "4px", height: "44px" }}>
            <button style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", padding: "0 12px", height: "44px", fontSize: "14px", color: COLORS.textDark, fontWeight: 700 }}>
              ☰ Categorías
            </button>
            {navLinks.map(link => (
              <a key={link} href="#" style={{
                color: link === "Electro Fans" ? COLORS.purple : link === "Beneficio S26" ? COLORS.purple : COLORS.textDark,
                fontWeight: link === "Más Vendidos" || link === "Electro Fans" || link === "Beneficio S26" ? 700 : 500,
                textDecoration: "none", padding: "0 12px", height: "44px",
                display: "flex", alignItems: "center", fontSize: "14px",
                borderBottom: link === "Electro Fans" || link === "Más Vendidos" ? `3px solid ${COLORS.purple}` : "3px solid transparent"
              }}>{link}</a>
            ))}
            <div style={{ flex: 1 }} />
            {["Simulá tu Crédito", "Tiendas Oficiales", "Vendé en Frávega"].map(link => (
              <a key={link} href="#" style={{ color: COLORS.textGray, fontWeight: 500, textDecoration: "none", padding: "0 10px", fontSize: "13px" }}>{link}</a>
            ))}
          </div>
        </div>
      </header>

      {/* ── HERO BANNER ── */}
      <div style={{ background: "#000", position: "relative", overflow: "hidden" }}>
        <div style={{
          maxWidth: "1300px", margin: "0 auto", padding: "40px 60px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          minHeight: "260px"
        }}>
          {/* Left */}
          <div>
            <div style={{ lineHeight: 0.9 }}>
              <div style={{ fontSize: "72px", fontWeight: 900, color: COLORS.orange, letterSpacing: "-2px", lineHeight: 1 }}>ELECTRO</div>
              <div style={{ fontSize: "72px", fontWeight: 900, color: COLORS.cyan, letterSpacing: "-2px", lineHeight: 1 }}>FANS</div>
            </div>
          </div>

          {/* Center - Box mascot placeholder */}
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "80px" }}>📦</div>
            <div style={{
              fontFamily: "'Pacifico', cursive, sans-serif",
              color: "#fff", fontSize: "28px", fontStyle: "italic", fontWeight: 700,
              textShadow: "2px 2px 0 rgba(0,0,0,0.5)"
            }}>¡Aprovechalo!</div>
          </div>

          {/* Right - Promo badges */}
          <div style={{ background: COLORS.purple, borderRadius: "16px", padding: "20px 24px", display: "flex", gap: "0", overflow: "hidden" }}>
            <div style={{ textAlign: "center", padding: "0 20px", borderRight: "1px solid rgba(255,255,255,0.3)" }}>
              <div style={{ color: "#fff", fontSize: "11px", fontWeight: 600, marginBottom: "4px" }}>HASTA</div>
              <div style={{ color: "#fff", fontSize: "48px", fontWeight: 900, lineHeight: 1 }}>50<span style={{ fontSize: "24px" }}>%</span></div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: "16px" }}>OFF</div>
            </div>
            <div style={{ textAlign: "center", padding: "0 20px", borderRight: "1px solid rgba(255,255,255,0.3)" }}>
              <div style={{ color: "#fff", fontSize: "11px", fontWeight: 600, marginBottom: "4px" }}>HASTA</div>
              <div style={{ color: "#fff", fontSize: "48px", fontWeight: 900, lineHeight: 1 }}>12</div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: "14px" }}>SIN<br />INTERÉS</div>
            </div>
            <div style={{ textAlign: "center", padding: "0 20px", background: "#fff", borderRadius: "12px", margin: "-8px" }}>
              <div style={{ color: COLORS.purple, fontSize: "14px", fontWeight: 800 }}>ENVÍO</div>
              <div style={{ color: COLORS.purple, fontSize: "48px", fontWeight: 900, lineHeight: 1 }}>24</div>
              <div style={{ color: COLORS.purple, fontWeight: 800 }}>HS</div>
            </div>
          </div>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "11px", position: "absolute", bottom: "16px", right: "60px" }}>*EN SELECCIONADOS</div>
        </div>

        {/* Slide dots */}
        <div style={{ display: "flex", justifyContent: "center", gap: "6px", paddingBottom: "12px" }}>
          {[0, 1, 2].map(i => (
            <button key={i} onClick={() => setActiveSlide(i)} style={{
              width: i === activeSlide ? "20px" : "8px", height: "8px",
              borderRadius: "4px", background: i === activeSlide ? COLORS.cyan : "rgba(255,255,255,0.4)",
              border: "none", cursor: "pointer", transition: "all 0.3s"
            }} />
          ))}
        </div>
      </div>

      {/* ── PAYMENT STRIP ── */}
      <div style={{ background: COLORS.white, borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "14px 20px", display: "flex", gap: "0", justifyContent: "center" }}>
          {[
            { icon: "💳", title: "Pagá con crédito y débito", sub: "Ver promociones", logos: ["VISA", "MC", "AMEX", "MODO"] },
            { icon: "💰", title: "Frávega Créditos.", sub: "Conocé más", link: "Simulá tu Crédito." },
            { icon: "🚚", title: "Envíos a todo el país y retiro gratis", sub: "en más de 100 sucursales" },
          ].map((item, i) => (
            <div key={i} style={{
              flex: 1, display: "flex", alignItems: "center", gap: "12px", padding: "0 32px",
              borderRight: i < 2 ? `1px solid ${COLORS.border}` : "none"
            }}>
              <span style={{ fontSize: "28px" }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: "13px", color: COLORS.textDark }}>
                  {item.title} {item.link && <a href="#" style={{ color: COLORS.purple, fontWeight: 600, textDecoration: "none" }}>{item.link}</a>}
                </div>
                <a href="#" style={{ color: COLORS.purple, fontWeight: 600, fontSize: "12px", textDecoration: "none" }}>{item.sub}</a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <main style={{ maxWidth: "1300px", margin: "0 auto", padding: "32px 20px" }}>

        {/* ── CATEGORIES ── */}
        <div style={{ background: COLORS.white, borderRadius: "16px", padding: "20px 24px", marginBottom: "32px", overflowX: "auto" }}>
          <div style={{ display: "flex", gap: "8px", minWidth: "max-content" }}>
            {categories.map(cat => (
              <div key={cat.name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", cursor: "pointer", padding: "8px 10px", borderRadius: "10px", transition: "background 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background = COLORS.gray}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <div style={{ width: "70px", height: "60px", background: COLORS.gray, borderRadius: "8px", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <img src={`/images/${cat.img}`} alt={cat.name} style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "block"; }}
                  />
                  <span style={{ display: "none", fontSize: "28px" }}>🛍️</span>
                </div>
                <span style={{ fontSize: "11px", textAlign: "center", color: COLORS.textDark, fontWeight: 500, maxWidth: "72px", lineHeight: 1.3 }}>{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── ELECTRO FANS BANNER CATEGORIES ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "40px" }}>
          {bannerCategories.map(b => (
            <div key={b.name} style={{
              background: "#000", borderRadius: "14px", padding: "20px", cursor: "pointer",
              position: "relative", overflow: "hidden", minHeight: "160px",
              transition: "transform 0.2s", display: "flex", flexDirection: "column", justifyContent: "space-between"
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <div>
                <div style={{ fontSize: "11px", fontWeight: 900 }}>
                  <span style={{ color: COLORS.orange }}>ELECTRO</span>
                  <span style={{ color: "#fff" }}>FANS</span>
                </div>
                <div style={{ color: "#fff", fontWeight: 900, fontSize: "18px", marginTop: "4px", lineHeight: 1.2 }}>{b.name}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ background: COLORS.badge, borderRadius: "8px", padding: "6px 10px", display: "inline-block" }}>
                  <div style={{ color: "#fff", fontSize: "10px" }}>HASTA</div>
                  <div style={{ color: "#fff", fontSize: "22px", fontWeight: 900, lineHeight: 1 }}>{b.off}<span style={{ fontSize: "14px" }}>%</span></div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: "12px" }}>OFF</div>
                </div>
                <div style={{ background: COLORS.badge, borderRadius: "8px", padding: "4px 10px", display: "inline-block" }}>
                  <div style={{ color: "#fff", fontSize: "10px" }}>HASTA</div>
                  <div style={{ color: "#fff", fontSize: "18px", fontWeight: 900, lineHeight: 1 }}>{b.cuotas}</div>
                  <div style={{ color: "#fff", fontSize: "10px", fontWeight: 700 }}>SIN INTERÉS</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── OFERTAS ÚNICAS ── */}
        <div style={{ background: "#111", borderRadius: "20px", padding: "28px 32px", marginBottom: "40px" }}>
          <h2 style={{ color: COLORS.orange, fontWeight: 900, fontSize: "26px", margin: "0 0 20px" }}>Ofertas únicas</h2>
          <HorizontalScroll>
            {ofertasUnicas.map((p, i) => (
              <ProductCard key={i} p={p} style={{ background: "#1c1c1c", border: "1px solid #333" }} />
            ))}
          </HorizontalScroll>
        </div>

        {/* ── FIJATE LO NUEVO ── */}
        <section style={{ background: COLORS.white, borderRadius: "16px", padding: "28px 32px", marginBottom: "32px" }}>
          <SectionTitle title="Fijate lo nuevo" />
          <HorizontalScroll>
            {novedades.map((p, i) => <ProductCard key={i} p={p} />)}
          </HorizontalScroll>
        </section>

        {/* ── CUPONERA FANS BANNER ── */}
        <div style={{
          background: "#000", borderRadius: "16px", marginBottom: "32px",
          padding: "24px 40px", display: "flex", alignItems: "center", justifyContent: "space-between",
          overflow: "hidden"
        }}>
          <div>
            <div style={{ lineHeight: 1 }}>
              <span style={{ color: COLORS.orange, fontWeight: 900, fontSize: "36px" }}>CUPONERA</span>
              <span style={{ color: COLORS.cyan, fontWeight: 900, fontSize: "36px" }}> FANS</span>
            </div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", marginTop: "4px" }}>9 AL 18 DE MARZO EN SELECCIONADOS</div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <div style={{ background: COLORS.purple, borderRadius: "12px", padding: "12px 20px", textAlign: "center" }}>
              <div style={{ color: "#fff", fontSize: "11px" }}>Cupón</div>
              <div style={{ color: "#fff", fontWeight: 900, fontSize: "20px" }}>$30000</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "10px" }}>DE DESCUENTO</div>
            </div>
            <div style={{ color: "#fff", fontSize: "32px", fontWeight: 900 }}>15<span style={{ fontSize: "18px" }}>%</span></div>
            <div style={{ color: "#fff", fontSize: "20px" }}>OFF</div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "24px" }}>+</div>
            <div style={{ color: "#fff", fontSize: "32px", fontWeight: 900 }}>10<span style={{ fontSize: "18px" }}>%</span></div>
            <div style={{ color: "#fff", fontSize: "20px" }}>OFF</div>
          </div>
          <button style={{
            background: COLORS.purpleLight, color: "#fff", border: "none", borderRadius: "50px",
            padding: "14px 32px", fontWeight: 900, fontSize: "18px", cursor: "pointer"
          }}>Fijate</button>
        </div>

        {/* ── ADMIRAL ── */}
        <section style={{ background: "#0a1628", borderRadius: "16px", padding: "28px 32px", marginBottom: "32px" }}>
          <SectionTitle title={<span style={{ color: "#fff" }}>Conocé nuestra marca <span style={{ color: COLORS.cyan }}>ADMIRAL</span></span>} link="Ver más" />
          <HorizontalScroll>
            {admiralProducts.map((p, i) => <ProductCard key={i} p={p} style={{ background: "#132044", border: "1px solid #1e3460" }} />)}
          </HorizontalScroll>
        </section>

        {/* ── HERRAMIENTAS ── */}
        <section style={{ background: COLORS.white, borderRadius: "16px", padding: "28px 32px", marginBottom: "32px" }}>
          <SectionTitle title="Nuestros elegidos de Herramientas" />
          <HorizontalScroll>
            {herramientas.map((p, i) => <ProductCard key={i} p={p} />)}
          </HorizontalScroll>
        </section>

        {/* ── BAZAR ── */}
        <section style={{ background: COLORS.white, borderRadius: "16px", padding: "28px 32px", marginBottom: "32px" }}>
          <SectionTitle title="Nuestros elegidos de bazar" />
          <HorizontalScroll>
            {bazarProducts.map((p, i) => <ProductCard key={i} p={p} />)}
          </HorizontalScroll>
        </section>

        {/* ── TECNO Y ELECTRO ── */}
        <section style={{ background: COLORS.white, borderRadius: "16px", padding: "28px 32px", marginBottom: "32px" }}>
          <SectionTitle title="Nuestros elegidos de tecno y electro" />
          <HorizontalScroll>
            {tecnoProducts.map((p, i) => <ProductCard key={i} p={p} />)}
          </HorizontalScroll>
        </section>

        {/* ── HELADERAS Y LAVADO ── */}
        <section style={{ background: COLORS.white, borderRadius: "16px", padding: "28px 32px", marginBottom: "32px" }}>
          <SectionTitle title="Nuestros elegidos de Heladeras y Lavado" />
          <HorizontalScroll>
            {heleradasLavado.map((p, i) => <ProductCard key={i} p={p} />)}
          </HorizontalScroll>
        </section>

      </main>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#111", color: "#fff", padding: "48px 0 24px" }}>
        <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "0 20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "32px", marginBottom: "40px" }}>
            {[
              {
                title: "Atención al cliente",
                items: ["Centro de ayuda", "Seguí tu compra", "Devoluciones y cambios", "Garantías", "Política de privacidad"]
              },
              {
                title: "Comprá en Frávega",
                items: ["Tiendas oficiales", "Cuponera", "Frávega Créditos", "Simulá tu crédito", "Vendé en Frávega"]
              },
              {
                title: "Frávega",
                items: ["Quiénes somos", "Sustentabilidad", "Trabajá con nosotros", "Prensa", "Sucursales"]
              },
              {
                title: "Seguinos",
                items: ["Instagram", "Facebook", "Twitter / X", "YouTube", "TikTok"]
              }
            ].map(col => (
              <div key={col.title}>
                <h3 style={{ fontWeight: 800, marginBottom: "16px", fontSize: "14px", color: "#fff" }}>{col.title}</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                  {col.items.map(item => (
                    <li key={item}><a href="#" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none", fontSize: "13px" }}>{item}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontWeight: 900, fontSize: "20px", letterSpacing: "-1px" }}>FRÁVEGA</span>
              <span style={{ color: COLORS.purple, fontSize: "18px" }}> ▶</span>
            </div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px" }}>
              © {new Date().getFullYear()} Frávega S.A.C.I. · Todos los derechos reservados
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
