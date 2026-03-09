import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { C } from "../components/UI";

// ── Card brand detection ──────────────────────────────────────────
const detectCard = (num) => {
  const n = num.replace(/\s/g, "");
  if (/^4/.test(n)) return { brand: "Visa", color: "#1A1F71", pattern: "####  ####  ####  ####" };
  if (/^5[1-5]/.test(n) || /^2[2-7]/.test(n)) return { brand: "Mastercard", color: "#EB001B", pattern: "####  ####  ####  ####" };
  if (/^3[47]/.test(n)) return { brand: "Amex", color: "#006FCF", pattern: "####  ######  #####" };
  if (/^6011/.test(n)) return { brand: "Discover", color: "#FF6600", pattern: "####  ####  ####  ####" };
  if (/^589892/.test(n)) return { brand: "Cabal", color: "#00529B", pattern: "####  ####  ####  ####" };
  return null;
};

const formatCardNum = (val, brand) => {
  const digits = val.replace(/\D/g, "");
  if (brand === "Amex") {
    const p = digits.slice(0, 15);
    if (p.length <= 4) return p;
    if (p.length <= 10) return p.slice(0, 4) + " " + p.slice(4);
    return p.slice(0, 4) + " " + p.slice(4, 10) + " " + p.slice(10);
  }
  const p = digits.slice(0, 16);
  return p.replace(/(.{4})/g, "$1 ").trim();
};

// ── Email via EmailJS (free tier) ────────────────────────────────
const sendOrderEmail = async ({ order, personal, delivery, payment, cart, total }) => {
  const EMAILJS_SERVICE = "service_fravega";
  const EMAILJS_TEMPLATE = "template_order";
  const EMAILJS_KEY = "YOUR_PUBLIC_KEY"; // reemplazar con tu public key de emailjs.com

  const cartRows = cart.map(item =>
    `<tr style="border-bottom:1px solid #eee">
      <td style="padding:10px 0;font-size:14px">${item.name}</td>
      <td style="padding:10px 0;text-align:center;font-size:14px">${item.qty}</td>
      <td style="padding:10px 0;text-align:right;font-size:14px;font-weight:700">$${item.price}</td>
    </tr>`
  ).join("");

  const maskedCard = payment.cardNum
    ? "**** **** **** " + payment.cardNum.replace(/\s/g, "").slice(-4)
    : "-";

  const htmlBody = `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="font-family:'Segoe UI',Arial,sans-serif;background:#f5f5f5;margin:0;padding:0">
  <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.1)">

    <!-- Header -->
    <div style="background:#6B21C8;padding:32px 40px;text-align:center">
      <div style="font-size:28px;font-weight:900;color:#fff;letter-spacing:-1px">FRAVEGA &#9658;</div>
      <div style="color:rgba(255,255,255,0.8);font-size:14px;margin-top:6px">Confirmacion de compra</div>
    </div>

    <!-- Order badge -->
    <div style="background:#F0FDF4;border-bottom:1px solid #BBF7D0;padding:16px 40px;display:flex;align-items:center;gap:12px">
      <div style="width:28px;height:28px;background:#00C851;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <svg width="14" height="14" fill="none" stroke="#fff" stroke-width="3" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <div>
        <div style="font-weight:700;color:#166534;font-size:15px">Tu pedido fue confirmado exitosamente</div>
        <div style="font-size:12px;color:#166534;opacity:0.8">Orden #${order.id} &nbsp;&#183;&nbsp; ${new Date().toLocaleDateString("es-AR", { day: "2-digit", month: "long", year: "numeric" })}</div>
      </div>
    </div>

    <div style="padding:36px 40px">

      <!-- Greeting -->
      <h2 style="font-size:20px;font-weight:800;color:#1F2937;margin:0 0 6px">Hola, ${personal.nombre}!</h2>
      <p style="font-size:14px;color:#6B7280;margin:0 0 28px">Gracias por tu compra. A continuacion encontras el resumen completo de tu pedido.</p>

      <!-- Products -->
      <div style="background:#F9FAFB;border-radius:12px;padding:20px;margin-bottom:24px">
        <div style="font-weight:800;font-size:14px;color:#1F2937;margin-bottom:12px;text-transform:uppercase;letter-spacing:0.5px">Productos</div>
        <table style="width:100%;border-collapse:collapse">
          <thead>
            <tr style="border-bottom:2px solid #E5E7EB">
              <th style="text-align:left;padding:8px 0;font-size:12px;color:#6B7280;font-weight:600">PRODUCTO</th>
              <th style="text-align:center;padding:8px 0;font-size:12px;color:#6B7280;font-weight:600">CANT.</th>
              <th style="text-align:right;padding:8px 0;font-size:12px;color:#6B7280;font-weight:600">PRECIO</th>
            </tr>
          </thead>
          <tbody>${cartRows}</tbody>
          <tfoot>
            <tr>
              <td colspan="2" style="padding:14px 0 0;font-size:17px;font-weight:900;color:#1F2937">Total</td>
              <td style="padding:14px 0 0;text-align:right;font-size:20px;font-weight:900;color:#6B21C8">$${total.toLocaleString("es-AR")}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <!-- Two columns: Datos personales + Entrega -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px">

        <div style="background:#F9FAFB;border-radius:12px;padding:20px">
          <div style="font-weight:800;font-size:13px;color:#1F2937;margin-bottom:14px;text-transform:uppercase;letter-spacing:0.5px">Datos del comprador</div>
          ${[
            ["Nombre", `${personal.nombre} ${personal.apellido}`],
            ["Email", personal.email],
            ["DNI", personal.dni],
            ["Telefono", `+54 ${personal.telefono}`],
          ].map(([k, v]) => `
          <div style="margin-bottom:8px">
            <div style="font-size:11px;color:#9CA3AF;text-transform:uppercase;letter-spacing:0.5px">${k}</div>
            <div style="font-size:13px;font-weight:600;color:#1F2937">${v || "-"}</div>
          </div>`).join("")}
        </div>

        <div style="background:#F9FAFB;border-radius:12px;padding:20px">
          <div style="font-weight:800;font-size:13px;color:#1F2937;margin-bottom:14px;text-transform:uppercase;letter-spacing:0.5px">Entrega</div>
          ${[
            ["Direccion", `${delivery.calle} ${delivery.numero}${delivery.piso ? ", Piso " + delivery.piso : ""}${delivery.depto ? " Dto " + delivery.depto : ""}`],
            ["Localidad", delivery.localidad],
            ["Provincia", delivery.provincia],
            ["Codigo Postal", delivery.cp],
            ["Tipo", delivery.tipoEntrega === "sucursal" ? "Retiro en sucursal" : "Envio a domicilio"],
          ].map(([k, v]) => `
          <div style="margin-bottom:8px">
            <div style="font-size:11px;color:#9CA3AF;text-transform:uppercase;letter-spacing:0.5px">${k}</div>
            <div style="font-size:13px;font-weight:600;color:#1F2937">${v || "-"}</div>
          </div>`).join("")}
        </div>
      </div>

      <!-- Pago -->
      <div style="background:#F9FAFB;border-radius:12px;padding:20px;margin-bottom:28px">
        <div style="font-weight:800;font-size:13px;color:#1F2937;margin-bottom:14px;text-transform:uppercase;letter-spacing:0.5px">Informacion de pago</div>
        <div style="display:flex;gap:24px;flex-wrap:wrap">
          ${[
            ["Metodo", payment.method === "tarjeta" ? "Tarjeta de credito/debito" : "Transferencia bancaria"],
            payment.method === "tarjeta" ? ["Tarjeta", `${payment.cardBrand || ""} ${maskedCard}`] : ["", ""],
            payment.method === "tarjeta" ? ["Cuotas", payment.cuotas === "1" ? "Pago en 1 cuota" : `${payment.cuotas} cuotas sin interes`] : ["", ""],
          ].filter(([k]) => k).map(([k, v]) => `
          <div style="min-width:140px">
            <div style="font-size:11px;color:#9CA3AF;text-transform:uppercase;letter-spacing:0.5px">${k}</div>
            <div style="font-size:13px;font-weight:600;color:#1F2937">${v}</div>
          </div>`).join("")}
        </div>
      </div>

      <!-- Footer message -->
      <div style="border-top:1px solid #E5E7EB;padding-top:24px;text-align:center">
        <p style="font-size:13px;color:#6B7280;margin:0 0 6px">Ante cualquier consulta escribinos a <a href="mailto:ventas@fravega.com" style="color:#6B21C8;font-weight:600">ventas@fravega.com</a></p>
        <p style="font-size:12px;color:#9CA3AF;margin:0">Fravega S.A.C.I. &mdash; Valentin Gomez 2813, Capital Federal, Argentina</p>
      </div>
    </div>

    <!-- Footer bar -->
    <div style="background:#111827;padding:16px 40px;text-align:center">
      <div style="font-size:16px;font-weight:900;color:#fff;letter-spacing:-0.5px">FRAVEGA &#9658;</div>
      <div style="font-size:11px;color:rgba(255,255,255,0.4);margin-top:4px">Copyright 1972-2024 &mdash; Todos los derechos reservados</div>
    </div>
  </div>
</body>
</html>`;

  try {
    await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE,
        template_id: EMAILJS_TEMPLATE,
        user_id: EMAILJS_KEY,
        template_params: {
          to_email: personal.email,
          to_name: personal.nombre,
          order_id: order.id,
          html_content: htmlBody,
        },
      }),
    });
  } catch (err) {
    console.warn("Email no enviado:", err);
  }
};

// ── Components ────────────────────────────────────────────────────

const FInput = ({ label, value, onChange, placeholder, error, type = "text", autoComplete, maxLength, hint }) => {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: "16px" }}>
      {label && <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: C.textGray, marginBottom: "5px", textTransform: "uppercase", letterSpacing: "0.4px" }}>{label}</label>}
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        autoComplete={autoComplete} maxLength={maxLength}
        style={{ width: "100%", height: "44px", border: `1.5px solid ${error ? C.red : focused ? C.purple : C.border}`, borderRadius: "9px", padding: "0 14px", fontSize: "14px", outline: "none", fontFamily: "inherit", color: C.text, background: "#FAFAFA", boxSizing: "border-box", transition: "border-color 0.15s" }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {hint && !error && <div style={{ fontSize: "11px", color: C.textGray, marginTop: "3px" }}>{hint}</div>}
      {error && <div style={{ fontSize: "11px", color: C.red, marginTop: "3px", fontWeight: 600 }}>{error}</div>}
    </div>
  );
};

const FSelect = ({ label, value, onChange, options, error }) => (
  <div style={{ marginBottom: "16px" }}>
    {label && <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: C.textGray, marginBottom: "5px", textTransform: "uppercase", letterSpacing: "0.4px" }}>{label}</label>}
    <select value={value} onChange={onChange} style={{ width: "100%", height: "44px", border: `1.5px solid ${error ? C.red : C.border}`, borderRadius: "9px", padding: "0 14px", fontSize: "14px", fontFamily: "inherit", background: "#FAFAFA", color: value ? C.text : C.textGray, outline: "none" }}>
      <option value="">Seleccionar...</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
    {error && <div style={{ fontSize: "11px", color: C.red, marginTop: "3px", fontWeight: 600 }}>{error}</div>}
  </div>
);

const StepHeader = ({ n, label, active, done, onClick }) => (
  <div onClick={done && !active ? onClick : undefined} style={{ padding: "20px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: done && !active ? "pointer" : "default" }}>
    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
      <div style={{ width: "34px", height: "34px", borderRadius: "50%", flexShrink: 0, background: done || active ? C.purple : "transparent", border: `2px solid ${done || active ? C.purple : C.border}`, display: "flex", alignItems: "center", justifyContent: "center", color: done || active ? "#fff" : C.textGray, fontWeight: 800, fontSize: "14px" }}>
        {done
          ? <svg width="14" height="14" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
          : n
        }
      </div>
      <span style={{ fontWeight: active ? 800 : 600, fontSize: "16px", color: active ? C.text : done ? C.text : C.textGray }}>{label}</span>
    </div>
    {done && !active && <span style={{ color: C.purple, fontSize: "13px", fontWeight: 700 }}>Editar</span>}
  </div>
);

// ── Visual credit card ─────────────────────────────────────────────
const VisualCard = ({ cardNum, cardName, expiry, brand }) => {
  const info = brand || null;
  const displayNum = cardNum.padEnd(info?.brand === "Amex" ? 15 : 16, "·").replace(/(.{4})/g, "$1 ").trim();

  return (
    <div style={{ width: "100%", aspectRatio: "1.586", borderRadius: "16px", background: info ? `linear-gradient(135deg, ${info.color} 0%, ${info.color}cc 100%)` : "linear-gradient(135deg, #374151 0%, #111827 100%)", padding: "22px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between", color: "#fff", boxShadow: "0 8px 32px rgba(0,0,0,0.25)", position: "relative", overflow: "hidden", marginBottom: "18px" }}>
      <div style={{ position: "absolute", top: "-30px", right: "-30px", width: "160px", height: "160px", borderRadius: "50%", background: "rgba(255,255,255,0.07)" }} />
      <div style={{ position: "absolute", bottom: "-40px", left: "-20px", width: "200px", height: "200px", borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ fontSize: "13px", fontWeight: 700, opacity: 0.8 }}>{info?.brand || "Tarjeta"}</div>
        <svg width="38" height="24" viewBox="0 0 38 24" fill="none">
          <circle cx="15" cy="12" r="10" fill="rgba(255,255,255,0.3)"/>
          <circle cx="23" cy="12" r="10" fill="rgba(255,255,255,0.2)"/>
        </svg>
      </div>
      <div style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "3px", opacity: 0.95, fontVariantNumeric: "tabular-nums" }}>
        {displayNum}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: "9px", opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "2px" }}>Titular</div>
          <div style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.5px" }}>{cardName || "NOMBRE APELLIDO"}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "9px", opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "2px" }}>Vence</div>
          <div style={{ fontSize: "13px", fontWeight: 700 }}>{expiry || "MM/AA"}</div>
        </div>
      </div>
    </div>
  );
};

// ── Main Checkout ─────────────────────────────────────────────────
const PROVINCES = ["Buenos Aires", "Ciudad Autonoma de Buenos Aires", "Catamarca", "Chaco", "Chubut", "Cordoba", "Corrientes", "Entre Rios", "Formosa", "Jujuy", "La Pampa", "La Rioja", "Mendoza", "Misiones", "Neuquen", "Rio Negro", "Salta", "San Juan", "San Luis", "Santa Cruz", "Santa Fe", "Santiago del Estero", "Tierra del Fuego", "Tucuman"];

export default function CheckoutPage() {
  const { user, cart, cartTotal, clearCart } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [orderId] = useState(() => Math.floor(Math.random() * 9000000) + 1000000);
  const [orderDone, setOrderDone] = useState(false);

  const [personal, setPersonal] = useState({
    email: user?.email || "",
    nombre: user?.nombre?.split(" ")[0] || "",
    apellido: user?.nombre?.split(" ").slice(1).join(" ") || "",
    dni: "",
    telefono: "",
    movil: false,
    promos: false,
  });

  const [delivery, setDelivery] = useState({
    provincia: "", localidad: "", calle: "", numero: "", piso: "", depto: "", cp: "",
    tipoEntrega: "envio",
  });

  const [payment, setPayment] = useState({
    method: "tarjeta",
    cardNum: "", cardName: "", expiry: "", cvv: "", cuotas: "1",
    cardBrand: "",
  });

  // Auto-detect card brand
  useEffect(() => {
    const info = detectCard(payment.cardNum);
    setPayment(prev => ({ ...prev, cardBrand: info?.brand || "" }));
  }, [payment.cardNum]);

  const setP = (key) => (e) => { setPersonal(f => ({ ...f, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value })); setErrors(p => ({ ...p, [key]: undefined })); };
  const setD = (key) => (e) => { setDelivery(f => ({ ...f, [key]: e.target.value })); setErrors(p => ({ ...p, [key]: undefined })); };
  const setPay = (key, val) => { setPayment(f => ({ ...f, [key]: val !== undefined ? val : f[key] })); setErrors(p => ({ ...p, [key]: undefined })); };

  const validateStep1 = () => {
    const e = {};
    if (!personal.nombre.trim()) e.nombre = "Campo requerido";
    if (!personal.apellido.trim()) e.apellido = "Campo requerido";
    if (!personal.dni.trim()) e.dni = "Campo requerido";
    else if (!/^\d{7,8}$/.test(personal.dni)) e.dni = "DNI invalido (7-8 digitos)";
    if (!personal.telefono.trim()) e.telefono = "Campo requerido";
    return e;
  };

  const validateStep2 = () => {
    const e = {};
    if (!delivery.provincia) e.provincia = "Selecciona una provincia";
    if (!delivery.localidad.trim()) e.localidad = "Campo requerido";
    if (!delivery.calle.trim()) e.calle = "Campo requerido";
    if (!delivery.numero.trim()) e.numero = "Campo requerido";
    if (!delivery.cp.trim()) e.cp = "Campo requerido";
    else if (!/^\d{4}$/.test(delivery.cp)) e.cp = "CP invalido (4 digitos)";
    return e;
  };

  const validateStep3 = () => {
    const e = {};
    if (payment.method === "tarjeta") {
      const raw = payment.cardNum.replace(/\s/g, "");
      if (!raw || raw.length < 13) e.cardNum = "Numero de tarjeta invalido";
      if (!payment.cardName.trim()) e.cardName = "Ingresa el nombre del titular";
      if (!payment.expiry || payment.expiry.length < 5) e.expiry = "Fecha invalida";
      if (!payment.cvv || payment.cvv.length < 3) e.cvv = "CVV invalido";
    }
    return e;
  };

  const handleContinue = async () => {
    let e = {};
    if (step === 1) e = validateStep1();
    if (step === 2) e = validateStep2();
    if (step === 3) e = validateStep3();
    if (Object.keys(e).length) { setErrors(e); return; }

    if (step < 3) {
      setStep(s => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Final submit
    setSending(true);
    await sendOrderEmail({
      order: { id: orderId },
      personal,
      delivery,
      payment,
      cart,
      total: cartTotal,
    });
    clearCart();
    setSending(false);
    setOrderDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ── ORDER CONFIRMED SCREEN ──
  if (orderDone) {
    return (
      <div style={{ background: "#F5F5F5", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <header style={{ background: C.white, borderBottom: `1px solid ${C.border}`, padding: "0 20px", height: "64px", display: "flex", alignItems: "center" }}>
          <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "5px" }}>
            <span style={{ fontWeight: 900, fontSize: "22px", letterSpacing: "-1px", color: "#000" }}>FRAVEGA</span>
            <span style={{ color: C.purple, fontSize: "18px", fontWeight: 900 }}>&#9658;</span>
          </Link>
        </header>
        <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
          <div style={{ background: C.white, borderRadius: "20px", padding: "56px 48px", textAlign: "center", maxWidth: "480px", width: "100%", boxShadow: "0 8px 40px rgba(0,0,0,0.1)" }}>
            <div style={{ width: "80px", height: "80px", background: "#F0FDF4", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
              <svg width="36" height="36" fill="none" stroke={C.green} strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h1 style={{ fontSize: "26px", fontWeight: 900, color: C.text, marginBottom: "8px" }}>Compra confirmada</h1>
            <p style={{ color: C.textGray, fontSize: "15px", marginBottom: "20px", lineHeight: 1.6 }}>
              Tu pedido <strong style={{ color: C.text }}>#{orderId}</strong> fue procesado correctamente.
            </p>

            <div style={{ background: "#F9FAFB", borderRadius: "12px", padding: "20px", marginBottom: "24px", textAlign: "left" }}>
              <div style={{ fontSize: "12px", color: C.textGray, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "12px" }}>Resumen del pedido</div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: C.text, fontWeight: 800, paddingTop: "8px" }}>
                <span>Total pagado</span>
                <span style={{ color: C.purple }}>$ {cartTotal.toLocaleString("es-AR")}</span>
              </div>
            </div>

            <div style={{ background: "#EEF2FF", borderRadius: "10px", padding: "14px 16px", marginBottom: "28px", display: "flex", alignItems: "center", gap: "10px" }}>
              <svg width="18" height="18" fill="none" stroke={C.purple} strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <p style={{ fontSize: "13px", color: C.purple, margin: 0, fontWeight: 600, textAlign: "left" }}>
                Enviamos la confirmacion a <strong>{personal.email}</strong>
              </p>
            </div>

            <button onClick={() => navigate("/")} style={{ background: C.purple, color: "#fff", border: "none", borderRadius: "11px", padding: "14px 32px", fontWeight: 800, fontSize: "15px", cursor: "pointer", fontFamily: "inherit", width: "100%", boxShadow: "0 4px 14px rgba(107,33,200,0.3)" }}>
              Volver al inicio
            </button>
          </div>
        </main>
      </div>
    );
  }

  const cardInfo = detectCard(payment.cardNum);

  return (
    <div style={{ background: "#F5F5F5", minHeight: "100vh" }}>
      {/* Header */}
      <header style={{ background: C.white, borderBottom: `1px solid ${C.border}`, padding: "0 20px", height: "60px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "5px" }}>
          <span style={{ fontWeight: 900, fontSize: "21px", letterSpacing: "-1px", color: "#000" }}>FRAVEGA</span>
          <span style={{ color: C.purple, fontSize: "17px", fontWeight: 900 }}>&#9658;</span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: C.textGray }}>
          <svg width="13" height="13" fill="none" stroke={C.textGray} strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          SITIO SEGURO
        </div>
      </header>

      <main style={{ maxWidth: "1060px", margin: "0 auto", padding: "28px 20px" }}>

        {/* Title + back */}
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "24px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: 900, color: C.text, margin: 0 }}>Finalizar la compra</h1>
          <button onClick={() => navigate("/carrito")} style={{ background: "none", border: "none", color: C.purple, fontSize: "13px", cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>
            Volver al carrito
          </button>
        </div>

        {/* Progress bar */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: "24px", background: C.white, borderRadius: "12px", padding: "14px 24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          {["Datos personales", "Entrega", "Pago"].map((label, i) => (
            <div key={label} style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : "unset" }}>
              <div style={{ display: "flex", align: "center", gap: "8px", alignItems: "center" }}>
                <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: step > i + 1 ? C.purple : step === i + 1 ? C.purple : "#E5E7EB", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {step > i + 1
                    ? <svg width="12" height="12" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                    : <span style={{ fontSize: "12px", fontWeight: 800, color: step === i + 1 ? "#fff" : "#9CA3AF" }}>{i + 1}</span>
                  }
                </div>
                <span style={{ fontSize: "13px", fontWeight: step === i + 1 ? 700 : 500, color: step === i + 1 ? C.text : C.textGray, whiteSpace: "nowrap" }}>{label}</span>
              </div>
              {i < 2 && <div style={{ flex: 1, height: "2px", background: step > i + 1 ? C.purple : "#E5E7EB", margin: "0 12px", transition: "background 0.3s" }} />}
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "20px", alignItems: "start" }}>

          {/* LEFT: Steps */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>

            {/* ── STEP 1: Personal data ── */}
            <div style={{ background: C.white, borderRadius: "14px", overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", border: `1.5px solid ${step === 1 ? C.purple : "transparent"}` }}>
              <StepHeader n={1} label="Datos Personales y Facturacion" active={step === 1} done={step > 1} onClick={() => setStep(1)} />

              {step === 1 && (
                <div style={{ padding: "0 28px 28px", borderTop: `1px solid ${C.border}` }}>
                  <p style={{ fontSize: "12px", color: C.textGray, margin: "16px 0 20px", lineHeight: 1.5 }}>
                    Los datos deben coincidir con los del titular de la tarjeta con la que vas a realizar la transaccion.
                  </p>
                  <FInput label="Email" value={personal.email} onChange={setP("email")} type="email" placeholder="tu@correo.com" error={errors.email} autoComplete="email" hint="Te enviaremos la confirmacion de compra" />
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                    <FInput label="Nombre" value={personal.nombre} onChange={setP("nombre")} placeholder="Tu nombre" error={errors.nombre} autoComplete="given-name" />
                    <FInput label="Apellido" value={personal.apellido} onChange={setP("apellido")} placeholder="Tu apellido" error={errors.apellido} autoComplete="family-name" />
                  </div>
                  <FInput label="DNI" value={personal.dni} onChange={setP("dni")} placeholder="Sin puntos" error={errors.dni} autoComplete="off" maxLength={8} />
                  <div style={{ marginBottom: "16px" }}>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: C.textGray, marginBottom: "5px", textTransform: "uppercase", letterSpacing: "0.4px" }}>Telefono / Movil</label>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", border: `1.5px solid ${errors.telefono ? C.red : C.border}`, borderRadius: "9px", background: "#FAFAFA", flex: 1, height: "44px" }}>
                        <span style={{ padding: "0 12px", color: C.textGray, fontSize: "13px", borderRight: `1px solid ${C.border}`, height: "100%", display: "flex", alignItems: "center" }}>+54</span>
                        <input value={personal.telefono} onChange={setP("telefono")} style={{ flex: 1, height: "100%", border: "none", outline: "none", padding: "0 12px", fontSize: "14px", fontFamily: "inherit", background: "transparent" }} autoComplete="tel" />
                      </div>
                      <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", cursor: "pointer", whiteSpace: "nowrap" }}>
                        <input type="checkbox" checked={personal.movil} onChange={setP("movil")} />
                        Es movil
                      </label>
                    </div>
                    {errors.telefono && <div style={{ fontSize: "11px", color: C.red, marginTop: "3px", fontWeight: 600 }}>{errors.telefono}</div>}
                  </div>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: C.textGray, cursor: "pointer", marginBottom: "24px" }}>
                    <input type="checkbox" checked={personal.promos} onChange={setP("promos")} />
                    Quiero recibir promociones y novedades por email
                  </label>
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button onClick={handleContinue} style={{ background: C.purple, color: "#fff", border: "none", borderRadius: "10px", padding: "13px 36px", fontWeight: 800, fontSize: "14px", cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.5px", boxShadow: "0 3px 12px rgba(107,33,200,0.3)" }}>
                      Continuar
                    </button>
                  </div>
                </div>
              )}
              {step > 1 && (
                <div style={{ padding: "0 28px 16px", borderTop: `1px solid ${C.border}`, fontSize: "13px", color: C.textGray }}>
                  {personal.nombre} {personal.apellido} &middot; {personal.email} &middot; DNI {personal.dni}
                </div>
              )}
            </div>

            {/* ── STEP 2: Delivery ── */}
            <div style={{ background: C.white, borderRadius: "14px", overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", border: `1.5px solid ${step === 2 ? C.purple : "transparent"}`, opacity: step < 2 ? 0.55 : 1 }}>
              <StepHeader n={2} label="Domicilio y Entrega" active={step === 2} done={step > 2} onClick={() => setStep(2)} />

              {step === 2 && (
                <div style={{ padding: "0 28px 28px", borderTop: `1px solid ${C.border}` }}>
                  <div style={{ marginTop: "20px" }}>
                    <FSelect label="Provincia" value={delivery.provincia} onChange={setD("provincia")} options={PROVINCES} error={errors.provincia} />
                    <FInput label="Localidad / Partido" value={delivery.localidad} onChange={setD("localidad")} placeholder="" error={errors.localidad} />
                    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "14px" }}>
                      <FInput label="Calle" value={delivery.calle} onChange={setD("calle")} placeholder="" error={errors.calle} autoComplete="street-address" />
                      <FInput label="Numero" value={delivery.numero} onChange={setD("numero")} placeholder="" error={errors.numero} />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" }}>
                      <FInput label="Piso (opcional)" value={delivery.piso} onChange={setD("piso")} placeholder="" />
                      <FInput label="Depto (opcional)" value={delivery.depto} onChange={setD("depto")} placeholder="" />
                      <FInput label="Codigo Postal" value={delivery.cp} onChange={setD("cp")} placeholder="Ej: 1406" error={errors.cp} autoComplete="postal-code" maxLength={4} />
                    </div>
                  </div>

                  <div style={{ marginBottom: "24px" }}>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: C.textGray, marginBottom: "10px", textTransform: "uppercase", letterSpacing: "0.4px" }}>Tipo de entrega</label>
                    {[
                      { val: "envio", label: "Envio a domicilio", sub: "Envio GRATIS — Llega en 48hs" },
                      { val: "sucursal", label: "Retiro en sucursal", sub: "Disponible en mas de 100 sucursales — Sin costo" },
                    ].map(opt => (
                      <label key={opt.val} onClick={() => setDelivery(f => ({ ...f, tipoEntrega: opt.val }))} style={{ display: "flex", gap: "12px", padding: "14px 16px", border: `1.5px solid ${delivery.tipoEntrega === opt.val ? C.purple : C.border}`, borderRadius: "10px", cursor: "pointer", marginBottom: "8px", background: delivery.tipoEntrega === opt.val ? "#FAF5FF" : C.white, transition: "all 0.15s" }}>
                        <div style={{ width: "18px", height: "18px", borderRadius: "50%", border: `2px solid ${delivery.tipoEntrega === opt.val ? C.purple : C.border}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", marginTop: "2px" }}>
                          {delivery.tipoEntrega === opt.val && <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: C.purple }} />}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: "14px", color: C.text }}>{opt.label}</div>
                          <div style={{ fontSize: "12px", color: C.green, fontWeight: 600 }}>{opt.sub}</div>
                        </div>
                      </label>
                    ))}
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button onClick={handleContinue} style={{ background: C.purple, color: "#fff", border: "none", borderRadius: "10px", padding: "13px 36px", fontWeight: 800, fontSize: "14px", cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.5px", boxShadow: "0 3px 12px rgba(107,33,200,0.3)" }}>
                      Continuar
                    </button>
                  </div>
                </div>
              )}
              {step > 2 && (
                <div style={{ padding: "0 28px 16px", borderTop: `1px solid ${C.border}`, fontSize: "13px", color: C.textGray }}>
                  {delivery.calle} {delivery.numero}, {delivery.localidad}, {delivery.provincia} ({delivery.cp}) &middot; {delivery.tipoEntrega === "sucursal" ? "Retiro en sucursal" : "Envio a domicilio"}
                </div>
              )}
              {step < 2 && (
                <div style={{ padding: "0 28px 16px", borderTop: `1px solid ${C.border}`, fontSize: "13px", color: C.textGray }}>
                  Completa primero tus datos personales
                </div>
              )}
            </div>

            {/* ── STEP 3: Payment ── */}
            <div style={{ background: C.white, borderRadius: "14px", overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", border: `1.5px solid ${step === 3 ? C.purple : "transparent"}`, opacity: step < 3 ? 0.55 : 1 }}>
              <StepHeader n={3} label="Pago" active={step === 3} done={false} onClick={() => {}} />

              {step === 3 && (
                <div style={{ padding: "0 28px 28px", borderTop: `1px solid ${C.border}` }}>
                  <div style={{ marginTop: "20px" }}>
                    {/* Payment method selector */}
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: C.textGray, marginBottom: "10px", textTransform: "uppercase", letterSpacing: "0.4px" }}>Medio de pago</label>
                    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                      {[
                        { val: "tarjeta", label: "Tarjeta credito / debito" },
                        { val: "transferencia", label: "Transferencia bancaria" },
                      ].map(opt => (
                        <label key={opt.val} onClick={() => setPayment(f => ({ ...f, method: opt.val }))} style={{ flex: 1, display: "flex", gap: "10px", padding: "13px 14px", border: `1.5px solid ${payment.method === opt.val ? C.purple : C.border}`, borderRadius: "10px", cursor: "pointer", background: payment.method === opt.val ? "#FAF5FF" : C.white, transition: "all 0.15s", alignItems: "center" }}>
                          <div style={{ width: "16px", height: "16px", borderRadius: "50%", border: `2px solid ${payment.method === opt.val ? C.purple : C.border}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            {payment.method === opt.val && <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: C.purple }} />}
                          </div>
                          <span style={{ fontSize: "13px", fontWeight: 600, color: C.text }}>{opt.label}</span>
                        </label>
                      ))}
                    </div>

                    {/* Tarjeta form */}
                    {payment.method === "tarjeta" && (
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                        {/* Visual card */}
                        <div>
                          <VisualCard
                            cardNum={payment.cardNum}
                            cardName={payment.cardName.toUpperCase()}
                            expiry={payment.expiry}
                            brand={cardInfo}
                          />

                          {/* Card logos */}
                          <div style={{ display: "flex", gap: "8px", marginBottom: "10px", flexWrap: "wrap" }}>
                            {[
                              { name: "VISA", bg: "#1A1F71" },
                              { name: "Mastercard", bg: "#EB001B" },
                              { name: "AMEX", bg: "#006FCF" },
                              { name: "CABAL", bg: "#00529B" },
                            ].map(c => (
                              <div key={c.name} style={{ background: c.bg, color: "#fff", borderRadius: "4px", padding: "3px 8px", fontSize: "10px", fontWeight: 800, opacity: cardInfo && cardInfo.brand.toLowerCase() !== c.name.toLowerCase() ? 0.35 : 1, transition: "opacity 0.2s" }}>
                                {c.name}
                              </div>
                            ))}
                          </div>
                          {cardInfo && (
                            <div style={{ fontSize: "12px", color: C.purple, fontWeight: 700 }}>
                              Tarjeta detectada: {cardInfo.brand}
                            </div>
                          )}
                        </div>

                        {/* Card fields */}
                        <div>
                          <div style={{ marginBottom: "16px" }}>
                            <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: C.textGray, marginBottom: "5px", textTransform: "uppercase", letterSpacing: "0.4px" }}>Numero de tarjeta</label>
                            <input
                              value={payment.cardNum}
                              onChange={e => {
                                const formatted = formatCardNum(e.target.value, cardInfo);
                                setPay("cardNum", formatted);
                              }}
                              placeholder="0000 0000 0000 0000"
                              maxLength={cardInfo?.brand === "Amex" ? 17 : 19}
                              style={{ width: "100%", height: "44px", border: `1.5px solid ${errors.cardNum ? C.red : C.border}`, borderRadius: "9px", padding: "0 14px", fontSize: "15px", fontFamily: "inherit", background: "#FAFAFA", outline: "none", letterSpacing: "2px", boxSizing: "border-box" }}
                              onFocus={e => e.target.style.borderColor = C.purple}
                              onBlur={e => e.target.style.borderColor = errors.cardNum ? C.red : C.border}
                            />
                            {errors.cardNum && <div style={{ fontSize: "11px", color: C.red, marginTop: "3px", fontWeight: 600 }}>{errors.cardNum}</div>}
                          </div>

                          <FInput label="Nombre del titular" value={payment.cardName} onChange={e => setPay("cardName", e.target.value.toUpperCase())} placeholder="Igual que figura en la tarjeta" error={errors.cardName} autoComplete="cc-name" />

                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                            <div style={{ marginBottom: "16px" }}>
                              <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: C.textGray, marginBottom: "5px", textTransform: "uppercase", letterSpacing: "0.4px" }}>Vencimiento</label>
                              <input
                                value={payment.expiry}
                                onChange={e => {
                                  let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                                  if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
                                  setPay("expiry", v);
                                }}
                                placeholder="MM/AA" maxLength={5}
                                style={{ width: "100%", height: "44px", border: `1.5px solid ${errors.expiry ? C.red : C.border}`, borderRadius: "9px", padding: "0 14px", fontSize: "15px", fontFamily: "inherit", background: "#FAFAFA", outline: "none", letterSpacing: "2px", boxSizing: "border-box" }}
                                onFocus={e => e.target.style.borderColor = C.purple}
                                onBlur={e => e.target.style.borderColor = errors.expiry ? C.red : C.border}
                              />
                              {errors.expiry && <div style={{ fontSize: "11px", color: C.red, marginTop: "3px", fontWeight: 600 }}>{errors.expiry}</div>}
                            </div>
                            <div style={{ marginBottom: "16px" }}>
                              <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: C.textGray, marginBottom: "5px", textTransform: "uppercase", letterSpacing: "0.4px" }}>CVV</label>
                              <input
                                value={payment.cvv}
                                onChange={e => setPay("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))}
                                placeholder={cardInfo?.brand === "Amex" ? "4 dig." : "3 dig."} maxLength={4}
                                style={{ width: "100%", height: "44px", border: `1.5px solid ${errors.cvv ? C.red : C.border}`, borderRadius: "9px", padding: "0 14px", fontSize: "15px", fontFamily: "inherit", background: "#FAFAFA", outline: "none", letterSpacing: "2px", boxSizing: "border-box" }}
                                onFocus={e => e.target.style.borderColor = C.purple}
                                onBlur={e => e.target.style.borderColor = errors.cvv ? C.red : C.border}
                              />
                              {errors.cvv && <div style={{ fontSize: "11px", color: C.red, marginTop: "3px", fontWeight: 600 }}>{errors.cvv}</div>}
                            </div>
                          </div>

                          <div>
                            <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: C.textGray, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.4px" }}>Cuotas</label>
                            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                              {[1, 3, 6, 9, 12].map(n => (
                                <label key={n} onClick={() => setPay("cuotas", String(n))} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", border: `1.5px solid ${payment.cuotas === String(n) ? C.purple : C.border}`, borderRadius: "8px", cursor: "pointer", background: payment.cuotas === String(n) ? "#FAF5FF" : C.white, transition: "all 0.15s" }}>
                                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                                    <div style={{ width: "14px", height: "14px", borderRadius: "50%", border: `2px solid ${payment.cuotas === String(n) ? C.purple : C.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                      {payment.cuotas === String(n) && <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: C.purple }} />}
                                    </div>
                                    <span style={{ fontSize: "13px", fontWeight: 600, color: C.text }}>
                                      {n === 1 ? "1 pago" : `${n} cuotas sin interes`}
                                    </span>
                                  </div>
                                  <span style={{ fontSize: "13px", fontWeight: 700, color: n > 1 ? C.purple : C.textGray }}>
                                    ${Math.round(cartTotal / n).toLocaleString("es-AR")} c/u
                                  </span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Transferencia */}
                    {payment.method === "transferencia" && (
                      <div style={{ background: "#F9FAFB", borderRadius: "12px", padding: "22px", border: `1px solid ${C.border}` }}>
                        <div style={{ fontWeight: 800, fontSize: "15px", color: C.text, marginBottom: "16px" }}>Datos para transferencia bancaria</div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                          {[
                            ["Banco", "Banco Santander"],
                            ["CBU", "0720-0415-2000049375-7"],
                            ["Alias", "FRAVEGA.PAGOS"],
                            ["CUIT", "30-50006944-2"],
                            ["Razon Social", "Fravega S.A.C.I."],
                          ].map(([k, v]) => (
                            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
                              <span style={{ fontSize: "13px", color: C.textGray, fontWeight: 500 }}>{k}</span>
                              <span style={{ fontSize: "13px", color: C.text, fontWeight: 700, userSelect: "all" }}>{v}</span>
                            </div>
                          ))}
                        </div>
                        <div style={{ marginTop: "16px", padding: "12px 14px", background: "#FEF9C3", borderRadius: "8px", fontSize: "12px", color: "#854D0E", lineHeight: 1.5 }}>
                          Una vez realizada la transferencia, el pedido se confirma en un plazo de 2 horas habiles. Asegurate de transferir el monto exacto.
                        </div>
                      </div>
                    )}
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "24px" }}>
                    <button onClick={handleContinue} disabled={sending} style={{ background: sending ? "#A78BFA" : C.purple, color: "#fff", border: "none", borderRadius: "10px", padding: "14px 36px", fontWeight: 800, fontSize: "15px", cursor: sending ? "not-allowed" : "pointer", fontFamily: "inherit", letterSpacing: "0.5px", boxShadow: "0 4px 14px rgba(107,33,200,0.3)", display: "flex", alignItems: "center", gap: "10px" }}>
                      {sending && <svg width="16" height="16" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24" style={{ animation: "spin 1s linear infinite" }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>}
                      {sending ? "Procesando..." : "Confirmar compra"}
                    </button>
                  </div>
                </div>
              )}
              {step < 3 && (
                <div style={{ padding: "0 28px 16px", borderTop: `1px solid ${C.border}`, fontSize: "13px", color: C.textGray }}>
                  Completa primero los pasos anteriores
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Order summary */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", position: "sticky", top: "80px" }}>

            {/* Products */}
            <div style={{ background: C.white, borderRadius: "14px", padding: "18px", boxShadow: "0 1px 6px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: "13px", fontWeight: 700, color: C.text, marginBottom: "14px" }}>Tu pedido</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {cart.map(item => (
                  <div key={item.id} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <div style={{ width: "48px", height: "48px", background: "#F3F4F6", borderRadius: "8px", overflow: "hidden", flexShrink: 0, position: "relative", border: `1px solid ${C.border}` }}>
                      <img src={`/images/${item.img}`} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} onError={e => e.target.style.opacity = "0"} />
                      <div style={{ position: "absolute", top: "-5px", right: "-5px", background: C.purple, color: "#fff", borderRadius: "50%", width: "16px", height: "16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "9px", fontWeight: 800 }}>{item.qty}</div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "11px", color: C.text, fontWeight: 600, lineHeight: 1.3 }}>{item.name.slice(0, 42)}{item.name.length > 42 ? "..." : ""}</div>
                      <div style={{ fontSize: "13px", fontWeight: 800, color: C.text, marginTop: "2px" }}>$ {item.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Total */}
            <div style={{ background: C.white, borderRadius: "14px", padding: "18px", boxShadow: "0 1px 6px rgba(0,0,0,0.07)" }}>
              <div style={{ fontSize: "13px", fontWeight: 700, color: C.text, marginBottom: "14px" }}>Resumen</div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: C.textGray, marginBottom: "8px" }}>
                <span>Subtotal</span>
                <span>$ {cartTotal.toLocaleString("es-AR")}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: C.green, marginBottom: "14px", fontWeight: 600 }}>
                <span>Envio</span>
                <span>GRATIS</span>
              </div>
              <hr style={{ border: "none", borderTop: `1px solid ${C.border}`, margin: "0 0 14px" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: "18px", color: C.text, marginBottom: "16px" }}>
                <span>Total</span>
                <span>$ {cartTotal.toLocaleString("es-AR")}</span>
              </div>
              {payment.method === "tarjeta" && payment.cuotas > 1 && (
                <div style={{ fontSize: "12px", color: C.purple, fontWeight: 600, textAlign: "center", marginBottom: "12px" }}>
                  {payment.cuotas} cuotas sin interes de ${Math.round(cartTotal / parseInt(payment.cuotas)).toLocaleString("es-AR")}
                </div>
              )}
              <button onClick={handleContinue} disabled={step < 3 || sending} style={{ width: "100%", padding: "13px", background: step < 3 ? "#E5E7EB" : C.purple, color: step < 3 ? C.textGray : "#fff", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: 800, cursor: step < 3 ? "not-allowed" : "pointer", fontFamily: "inherit" }}>
                Finalizar compra
              </button>
              <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "14px" }}>
                {["Pago seguro", "Datos protegidos"].map(t => (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "11px", color: C.textGray }}>
                    <svg width="11" height="11" fill="none" stroke={C.purple} strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Legal footer */}
        <div style={{ marginTop: "40px", borderTop: `1px solid ${C.border}`, paddingTop: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
          <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "4px", marginBottom: "6px" }}>
            <span style={{ fontWeight: 900, fontSize: "16px", letterSpacing: "-0.5px", color: "#000" }}>FRAVEGA</span>
            <span style={{ color: C.purple, fontSize: "14px" }}>&#9658;</span>
          </Link>
          <p style={{ fontSize: "11px", color: C.textGray, lineHeight: 1.6, margin: 0 }}>Copyright 1972-2024 | Todos los derechos reservados Fravega.com. Fravega S.A.C.I. e I. Valentin Gomez 2813 (1191) | Capital Federal | Argentina</p>
          <p style={{ fontSize: "11px", color: C.textGray, lineHeight: 1.6, margin: 0 }}>Las fotos son a modo ilustrativo. La venta de cualquiera de los productos publicados esta sujeta a la verificacion de stock.</p>
        </div>
      </main>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
