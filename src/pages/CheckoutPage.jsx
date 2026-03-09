import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { C } from "../components/UI";

const Input = ({ label, value, onChange, placeholder, error, type = "text", prefix, half, autoComplete }) => (
  <div style={{ marginBottom: "16px", flex: half ? 1 : "unset" }}>
    {label && <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "5px" }}>{label}</label>}
    <div style={{ display: "flex", alignItems: "center", border: `1.5px solid ${error ? C.red : C.border}`, borderRadius: "8px", background: "#FAFAFA", transition: "border-color 0.15s" }}>
      {prefix && <span style={{ padding: "0 10px", color: C.textGray, fontSize: "13px", borderRight: `1px solid ${C.border}` }}>{prefix}</span>}
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        autoComplete={autoComplete}
        style={{ flex: 1, height: "42px", border: "none", outline: "none", padding: "0 12px", fontSize: "14px", fontFamily: "inherit", background: "transparent", color: C.text }}
        onFocus={e => !error && (e.target.closest("div").style.borderColor = C.purple)}
        onBlur={e => !error && (e.target.closest("div").style.borderColor = C.border)}
      />
    </div>
    {error && <div style={{ color: C.red, fontSize: "11px", marginTop: "4px" }}>{error}</div>}
  </div>
);

const Select = ({ label, value, onChange, options, error }) => (
  <div style={{ marginBottom: "16px" }}>
    {label && <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "5px" }}>{label}</label>}
    <select value={value} onChange={onChange} style={{ width: "100%", height: "42px", border: `1.5px solid ${error ? C.red : C.border}`, borderRadius: "8px", padding: "0 12px", fontSize: "14px", fontFamily: "inherit", background: "#FAFAFA", color: value ? C.text : C.textGray, outline: "none" }}>
      <option value="">Seleccionar...</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
    {error && <div style={{ color: C.red, fontSize: "11px", marginTop: "4px" }}>{error}</div>}
  </div>
);

const StepBadge = ({ n, label, active, done }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
    <div style={{
      width: "32px", height: "32px", borderRadius: "50%", flexShrink: 0,
      background: done ? C.purple : active ? C.purple : "transparent",
      border: `2px solid ${active || done ? C.purple : C.border}`,
      display: "flex", alignItems: "center", justifyContent: "center",
      color: active || done ? "#fff" : C.textGray, fontWeight: 800, fontSize: "14px"
    }}>
      {done ? <svg width="14" height="14" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg> : n}
    </div>
    <span style={{ fontWeight: active ? 800 : 500, fontSize: "16px", color: active ? C.text : C.textGray }}>{label}</span>
  </div>
);

export default function CheckoutPage() {
  const { user, cart, cartTotal, clearCart } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});

  const [personal, setPersonal] = useState({
    email: user?.email || "",
    nombre: user?.nombre?.split(" ")[0] || "",
    apellido: user?.nombre?.split(" ").slice(1).join(" ") || "",
    dni: "",
    telefono: "",
    movil: false,
    promos: false,
    facturaA: false,
  });

  const [delivery, setDelivery] = useState({
    provincia: "", localidad: "", calle: "", numero: "", piso: "", depto: "", cp: "",
  });

  const [payment, setPayment] = useState({
    method: "", card: "", cardNum: "", cardName: "", expiry: "", cvv: "", cuotas: "1",
  });

  const [orderDone, setOrderDone] = useState(false);
  const [orderId] = useState(() => Math.floor(Math.random() * 9000000) + 1000000);

  const provinces = ["Buenos Aires", "Ciudad Autonoma de Buenos Aires", "Catamarca", "Chaco", "Chubut", "Cordoba", "Corrientes", "Entre Rios", "Formosa", "Jujuy", "La Pampa", "La Rioja", "Mendoza", "Misiones", "Neuquen", "Rio Negro", "Salta", "San Juan", "San Luis", "Santa Cruz", "Santa Fe", "Santiago del Estero", "Tierra del Fuego", "Tucuman"];

  const validatePersonal = () => {
    const e = {};
    if (!personal.nombre.trim()) e.nombre = "Requerido";
    if (!personal.apellido.trim()) e.apellido = "Requerido";
    if (!personal.dni.trim()) e.dni = "Requerido";
    if (!personal.telefono.trim()) e.telefono = "Requerido";
    return e;
  };

  const validateDelivery = () => {
    const e = {};
    if (!delivery.provincia) e.provincia = "Requerido";
    if (!delivery.localidad.trim()) e.localidad = "Requerido";
    if (!delivery.calle.trim()) e.calle = "Requerido";
    if (!delivery.numero.trim()) e.numero = "Requerido";
    if (!delivery.cp.trim()) e.cp = "Requerido";
    return e;
  };

  const validatePayment = () => {
    const e = {};
    if (!payment.method) e.method = "Selecciona un medio de pago";
    if (payment.method === "tarjeta") {
      if (!payment.card) e.card = "Selecciona la tarjeta";
      if (!payment.cardNum || payment.cardNum.replace(/\s/g, "").length < 16) e.cardNum = "Numero invalido";
      if (!payment.cardName.trim()) e.cardName = "Requerido";
      if (!payment.expiry) e.expiry = "Requerido";
      if (!payment.cvv || payment.cvv.length < 3) e.cvv = "CVV invalido";
    }
    return e;
  };

  const setP = (key) => (e) => {
    setPersonal(f => ({ ...f, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };
  const setD = (key) => (e) => {
    setDelivery(f => ({ ...f, [key]: e.target.value }));
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };
  const setPay = (key) => (e) => {
    setPayment(f => ({ ...f, [key]: e.target.value }));
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const handleContinue = () => {
    if (step === 1) {
      const e = validatePersonal();
      if (Object.keys(e).length) { setErrors(e); return; }
      setStep(2);
    } else if (step === 2) {
      const e = validateDelivery();
      if (Object.keys(e).length) { setErrors(e); return; }
      setStep(3);
    } else if (step === 3) {
      const e = validatePayment();
      if (Object.keys(e).length) { setErrors(e); return; }
      setOrderDone(true);
      clearCart();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatCard = (val) => {
    const v = val.replace(/\D/g, "").slice(0, 16);
    return v.replace(/(.{4})/g, "$1 ").trim();
  };

  if (orderDone) {
    return (
      <div style={{ background: "#F5F5F5", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <header style={{ background: C.white, borderBottom: `1px solid ${C.border}`, padding: "0 20px", height: "64px", display: "flex", alignItems: "center" }}>
          <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "5px" }}>
            <span style={{ fontWeight: 900, fontSize: "22px", letterSpacing: "-1px", color: "#000" }}>FRAVEGA</span>
            <span style={{ color: C.purple, fontSize: "18px" }}>&#9658;</span>
          </Link>
        </header>
        <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
          <div style={{ background: C.white, borderRadius: "16px", padding: "60px 48px", textAlign: "center", maxWidth: "520px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
            <div style={{ width: "72px", height: "72px", background: "#F0FDF4", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <svg width="32" height="32" fill="none" stroke={C.green} strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h1 style={{ fontSize: "26px", fontWeight: 900, color: C.text, marginBottom: "10px" }}>Compra realizada!</h1>
            <p style={{ color: C.textGray, fontSize: "15px", marginBottom: "20px" }}>
              Tu pedido <strong style={{ color: C.text }}>#{orderId}</strong> fue confirmado correctamente.
            </p>
            <div style={{ background: "#F9FAFB", borderRadius: "12px", padding: "20px", marginBottom: "24px" }}>
              <div style={{ fontSize: "13px", color: C.textGray, marginBottom: "12px" }}>Resumen del pedido</div>
              {cart.length === 0 && (
                <div style={{ fontSize: "14px", color: C.text, fontWeight: 600 }}>Ver mis pedidos en Mi cuenta</div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "16px", marginTop: "8px", paddingTop: "12px", borderTop: `1px solid ${C.border}` }}>
                <span>Total pagado</span>
                <span>$ {cartTotal.toLocaleString("es-AR")}</span>
              </div>
            </div>
            <p style={{ color: C.textGray, fontSize: "13px", marginBottom: "28px" }}>
              Recibirás un email de confirmación en <strong>{personal.email}</strong>
            </p>
            <button onClick={() => navigate("/")} style={{ background: C.purple, color: "#fff", border: "none", borderRadius: "10px", padding: "13px 32px", fontWeight: 800, fontSize: "15px", cursor: "pointer", fontFamily: "inherit", width: "100%" }}>
              Volver al inicio
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div style={{ background: "#F5F5F5", minHeight: "100vh" }}>
      <header style={{ background: C.white, borderBottom: `1px solid ${C.border}`, padding: "0 20px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "5px" }}>
          <span style={{ fontWeight: 900, fontSize: "22px", letterSpacing: "-1px", color: "#000" }}>FRAVEGA</span>
          <span style={{ color: C.purple, fontSize: "18px" }}>&#9658;</span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: C.textGray }}>
          <svg width="14" height="14" fill="none" stroke={C.textGray} strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          SITIO SEGURO
        </div>
      </header>

      <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: 900, color: C.text }}>Finalizar la compra</h1>
          <button onClick={() => navigate("/carrito")} style={{ background: "none", border: "none", color: C.purple, fontSize: "13px", cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>Volver al carrito</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "20px", alignItems: "start" }}>

          {/* Left */}
          <div>
            {/* Step 1 */}
            <div style={{ background: C.white, borderRadius: "14px", marginBottom: "14px", overflow: "hidden", border: `1.5px solid ${step === 1 ? C.purple : C.border}` }}>
              <div style={{ padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: step > 1 ? "pointer" : "default" }}
                onClick={() => step > 1 && setStep(1)}>
                <StepBadge n={1} label="Datos Personales y Tipo de Factura" active={step === 1} done={step > 1} />
                {step > 1 && <span style={{ color: C.purple, fontSize: "13px", fontWeight: 600 }}>Editar</span>}
              </div>

              {step === 1 && (
                <div style={{ padding: "0 24px 24px", borderTop: `1px solid ${C.border}` }}>
                  <p style={{ fontSize: "12px", color: C.textGray, marginBottom: "20px", marginTop: "16px" }}>
                    Los datos del comprador deben coincidir con los datos del titular de la tarjeta con la que se va a realizar la transaccion
                  </p>

                  <Input label="Correo" value={personal.email} onChange={setP("email")} placeholder="tu@correo.com" type="email" error={errors.email} autoComplete="email" />

                  <div style={{ display: "flex", gap: "16px" }}>
                    <Input label="Nombre" value={personal.nombre} onChange={setP("nombre")} placeholder="" error={errors.nombre} half autoComplete="given-name" />
                    <Input label="Apellido" value={personal.apellido} onChange={setP("apellido")} placeholder="" error={errors.apellido} half autoComplete="family-name" />
                  </div>
                  <Input label="DNI" value={personal.dni} onChange={setP("dni")} placeholder="" error={errors.dni} autoComplete="off" />
                  <div style={{ marginBottom: "16px" }}>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "5px" }}>Telefono / Movil</label>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ display: "flex", alignItems: "center", border: `1.5px solid ${errors.telefono ? C.red : C.border}`, borderRadius: "8px", background: "#FAFAFA", flex: 1 }}>
                        <span style={{ padding: "0 10px", color: C.textGray, fontSize: "13px", borderRight: `1px solid ${C.border}` }}>+54</span>
                        <input value={personal.telefono} onChange={setP("telefono")} style={{ flex: 1, height: "42px", border: "none", outline: "none", padding: "0 12px", fontSize: "14px", fontFamily: "inherit", background: "transparent" }} autoComplete="tel" />
                      </div>
                      <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", cursor: "pointer" }}>
                        <input type="checkbox" checked={personal.movil} onChange={setP("movil")} />
                        Movil
                      </label>
                    </div>
                    {errors.telefono && <div style={{ color: C.red, fontSize: "11px", marginTop: "4px" }}>{errors.telefono}</div>}
                  </div>

                  <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: C.textGray, cursor: "pointer", marginBottom: "14px" }}>
                    <input type="checkbox" checked={personal.promos} onChange={setP("promos")} />
                    Quiero recibir promociones por mail.
                  </label>

                  <button type="button" onClick={() => setPersonal(f => ({ ...f, facturaA: !f.facturaA }))} style={{ background: "none", border: "none", color: C.purple, fontSize: "13px", cursor: "pointer", fontFamily: "inherit", fontWeight: 600, padding: 0, marginBottom: "20px" }}>
                    Quiero Factura A V
                  </button>

                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button onClick={handleContinue} style={{ background: C.purple, color: "#fff", border: "none", borderRadius: "10px", padding: "13px 40px", fontWeight: 800, fontSize: "14px", cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.5px" }}>
                      CONTINUAR
                    </button>
                  </div>
                </div>
              )}
              {step > 1 && (
                <div style={{ padding: "10px 24px 14px", fontSize: "13px", color: C.textGray, borderTop: `1px solid ${C.border}` }}>
                  {personal.nombre} {personal.apellido} | {personal.email}
                </div>
              )}
            </div>

            {/* Step 2 */}
            <div style={{ background: C.white, borderRadius: "14px", marginBottom: "14px", overflow: "hidden", border: `1.5px solid ${step === 2 ? C.purple : C.border}`, opacity: step < 2 ? 0.6 : 1 }}>
              <div style={{ padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: step > 2 ? "pointer" : "default" }}
                onClick={() => step > 2 && setStep(2)}>
                <StepBadge n={2} label="Domicilio y Entrega" active={step === 2} done={step > 2} />
                {step > 2 && <span style={{ color: C.purple, fontSize: "13px", fontWeight: 600 }}>Editar</span>}
              </div>

              {step === 2 && (
                <div style={{ padding: "0 24px 24px", borderTop: `1px solid ${C.border}` }}>
                  <div style={{ marginTop: "16px" }}>
                    <Select label="Provincia" value={delivery.provincia} onChange={setD("provincia")} options={provinces} error={errors.provincia} />
                    <Input label="Localidad / Partido" value={delivery.localidad} onChange={setD("localidad")} placeholder="" error={errors.localidad} />
                    <div style={{ display: "flex", gap: "16px" }}>
                      <div style={{ flex: 2 }}><Input label="Calle" value={delivery.calle} onChange={setD("calle")} placeholder="" error={errors.calle} autoComplete="street-address" /></div>
                      <div style={{ flex: 1 }}><Input label="Numero" value={delivery.numero} onChange={setD("numero")} placeholder="" error={errors.numero} /></div>
                    </div>
                    <div style={{ display: "flex", gap: "16px" }}>
                      <Input label="Piso (opcional)" value={delivery.piso} onChange={setD("piso")} placeholder="" half />
                      <Input label="Depto (opcional)" value={delivery.depto} onChange={setD("depto")} placeholder="" half />
                    </div>
                    <Input label="Codigo Postal" value={delivery.cp} onChange={setD("cp")} placeholder="" error={errors.cp} autoComplete="postal-code" />
                  </div>

                  {/* Delivery options */}
                  <div style={{ marginBottom: "20px" }}>
                    <label style={{ fontSize: "13px", fontWeight: 600, color: C.text, display: "block", marginBottom: "10px" }}>Tipo de entrega</label>
                    {[
                      { val: "envio", label: "Envio a domicilio", sub: "Gratis - Llega en 48hs" },
                      { val: "sucursal", label: "Retiro en sucursal", sub: "Disponible en mas de 100 sucursales" },
                    ].map(opt => (
                      <label key={opt.val} style={{ display: "flex", gap: "10px", padding: "12px", border: `1.5px solid ${delivery.tipoEntrega === opt.val ? C.purple : C.border}`, borderRadius: "8px", cursor: "pointer", marginBottom: "8px", background: delivery.tipoEntrega === opt.val ? "#FAF5FF" : C.white }}>
                        <input type="radio" name="entrega" value={opt.val} checked={delivery.tipoEntrega === opt.val} onChange={setD("tipoEntrega")} style={{ marginTop: "2px" }} />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: "14px" }}>{opt.label}</div>
                          <div style={{ fontSize: "12px", color: C.green, fontWeight: 600 }}>{opt.sub}</div>
                        </div>
                      </label>
                    ))}
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button onClick={handleContinue} style={{ background: C.purple, color: "#fff", border: "none", borderRadius: "10px", padding: "13px 40px", fontWeight: 800, fontSize: "14px", cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.5px" }}>
                      CONTINUAR
                    </button>
                  </div>
                </div>
              )}
              {step < 2 && (
                <div style={{ padding: "10px 24px 14px", fontSize: "13px", color: C.textGray, borderTop: `1px solid ${C.border}` }}>
                  Aun falta llenar con los datos
                </div>
              )}
              {step > 2 && (
                <div style={{ padding: "10px 24px 14px", fontSize: "13px", color: C.textGray, borderTop: `1px solid ${C.border}` }}>
                  {delivery.calle} {delivery.numero}, {delivery.localidad}, {delivery.provincia}
                </div>
              )}
            </div>

            {/* Step 3 */}
            <div style={{ background: C.white, borderRadius: "14px", marginBottom: "14px", overflow: "hidden", border: `1.5px solid ${step === 3 ? C.purple : C.border}`, opacity: step < 3 ? 0.6 : 1 }}>
              <div style={{ padding: "20px 24px" }}>
                <StepBadge n={3} label="Pago" active={step === 3} done={false} />
              </div>

              {step === 3 && (
                <div style={{ padding: "0 24px 24px", borderTop: `1px solid ${C.border}` }}>
                  <div style={{ marginTop: "16px" }}>
                    <label style={{ fontSize: "13px", fontWeight: 600, color: C.text, display: "block", marginBottom: "12px" }}>Medio de pago</label>
                    {errors.method && <div style={{ color: C.red, fontSize: "12px", marginBottom: "10px" }}>{errors.method}</div>}

                    {[
                      { val: "tarjeta", label: "Tarjeta de credito / debito" },
                      { val: "transferencia", label: "Transferencia bancaria" },
                      { val: "modo", label: "MODO - 20% de reintegro" },
                      { val: "efectivo", label: "Pago en efectivo (Rapipago / PagoFacil)" },
                    ].map(opt => (
                      <label key={opt.val} style={{ display: "flex", gap: "10px", padding: "12px 14px", border: `1.5px solid ${payment.method === opt.val ? C.purple : C.border}`, borderRadius: "8px", cursor: "pointer", marginBottom: "8px", background: payment.method === opt.val ? "#FAF5FF" : C.white, alignItems: "center" }}>
                        <input type="radio" name="pago" value={opt.val} checked={payment.method === opt.val}
                          onChange={e => { setPay("method")(e); setErrors(prev => ({ ...prev, method: undefined })); }}
                        />
                        <span style={{ fontWeight: 600, fontSize: "14px" }}>{opt.label}</span>
                        {opt.val === "modo" && <span style={{ marginLeft: "auto", background: "#00B050", color: "#fff", borderRadius: "4px", padding: "2px 8px", fontSize: "11px", fontWeight: 700 }}>20% OFF</span>}
                      </label>
                    ))}

                    {payment.method === "tarjeta" && (
                      <div style={{ background: "#F9FAFB", borderRadius: "12px", padding: "20px", marginTop: "14px", border: `1px solid ${C.border}` }}>
                        <Select label="Tarjeta" value={payment.card} onChange={setPay("card")} options={["Visa", "Mastercard", "American Express", "Cabal", "Naranja X"]} error={errors.card} />

                        <div style={{ marginBottom: "16px" }}>
                          <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "5px" }}>Numero de tarjeta</label>
                          <input value={payment.cardNum} onChange={e => setPayment(f => ({ ...f, cardNum: formatCard(e.target.value) }))}
                            placeholder="0000 0000 0000 0000" maxLength={19}
                            style={{ width: "100%", height: "42px", border: `1.5px solid ${errors.cardNum ? C.red : C.border}`, borderRadius: "8px", padding: "0 12px", fontSize: "14px", fontFamily: "inherit", background: C.white, outline: "none", boxSizing: "border-box", letterSpacing: "2px" }}
                            onFocus={e => e.target.style.borderColor = C.purple} onBlur={e => e.target.style.borderColor = errors.cardNum ? C.red : C.border}
                          />
                          {errors.cardNum && <div style={{ color: C.red, fontSize: "11px", marginTop: "4px" }}>{errors.cardNum}</div>}
                        </div>

                        <Input label="Nombre del titular" value={payment.cardName} onChange={setPay("cardName")} placeholder="Igual que en la tarjeta" error={errors.cardName} autoComplete="cc-name" />

                        <div style={{ display: "flex", gap: "16px" }}>
                          <div style={{ flex: 1, marginBottom: "16px" }}>
                            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "5px" }}>Vencimiento</label>
                            <input value={payment.expiry} onChange={e => {
                              let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                              if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
                              setPayment(f => ({ ...f, expiry: v }));
                            }}
                              placeholder="MM/AA" maxLength={5}
                              style={{ width: "100%", height: "42px", border: `1.5px solid ${errors.expiry ? C.red : C.border}`, borderRadius: "8px", padding: "0 12px", fontSize: "14px", fontFamily: "inherit", background: C.white, outline: "none", boxSizing: "border-box" }}
                              onFocus={e => e.target.style.borderColor = C.purple} onBlur={e => e.target.style.borderColor = errors.expiry ? C.red : C.border}
                            />
                            {errors.expiry && <div style={{ color: C.red, fontSize: "11px", marginTop: "4px" }}>{errors.expiry}</div>}
                          </div>
                          <div style={{ flex: 1, marginBottom: "16px" }}>
                            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "5px" }}>CVV</label>
                            <input value={payment.cvv} onChange={e => setPayment(f => ({ ...f, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                              placeholder="123" maxLength={4}
                              style={{ width: "100%", height: "42px", border: `1.5px solid ${errors.cvv ? C.red : C.border}`, borderRadius: "8px", padding: "0 12px", fontSize: "14px", fontFamily: "inherit", background: C.white, outline: "none", boxSizing: "border-box" }}
                              onFocus={e => e.target.style.borderColor = C.purple} onBlur={e => e.target.style.borderColor = errors.cvv ? C.red : C.border}
                            />
                            {errors.cvv && <div style={{ color: C.red, fontSize: "11px", marginTop: "4px" }}>{errors.cvv}</div>}
                          </div>
                        </div>

                        <div style={{ marginBottom: "0" }}>
                          <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "5px" }}>Cuotas</label>
                          <select value={payment.cuotas} onChange={setPay("cuotas")} style={{ width: "100%", height: "42px", border: `1.5px solid ${C.border}`, borderRadius: "8px", padding: "0 12px", fontSize: "14px", fontFamily: "inherit", background: C.white, outline: "none" }}>
                            {[1, 3, 6, 9, 12].map(n => (
                              <option key={n} value={n}>{n === 1 ? "1 cuota" : `${n} cuotas sin interes`} - $ {Math.round(cartTotal / n).toLocaleString("es-AR")} c/u</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}

                    {payment.method === "transferencia" && (
                      <div style={{ background: "#F9FAFB", borderRadius: "12px", padding: "20px", marginTop: "14px", border: `1px solid ${C.border}`, fontSize: "14px", color: C.text }}>
                        <div style={{ fontWeight: 700, marginBottom: "10px" }}>Datos bancarios para transferencia:</div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "6px", color: C.textGray }}>
                          <span><strong style={{ color: C.text }}>Banco:</strong> Banco Santander</span>
                          <span><strong style={{ color: C.text }}>CBU:</strong> 0720-0415-2000049375-7</span>
                          <span><strong style={{ color: C.text }}>CUIT:</strong> 30-50006944-2</span>
                          <span><strong style={{ color: C.text }}>Razon Social:</strong> Fravega S.A.C.I.</span>
                        </div>
                        <div style={{ marginTop: "12px", padding: "10px", background: "#FEF9C3", borderRadius: "8px", fontSize: "12px", color: "#854D0E" }}>
                          Una vez realizada la transferencia, el pedido se confirmara en un plazo de 2 horas habiles.
                        </div>
                      </div>
                    )}
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "20px" }}>
                    <button onClick={handleContinue} style={{ background: C.purple, color: "#fff", border: "none", borderRadius: "10px", padding: "13px 40px", fontWeight: 800, fontSize: "14px", cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.5px" }}>
                      CONFIRMAR COMPRA
                    </button>
                  </div>
                </div>
              )}
              {step < 3 && (
                <div style={{ padding: "10px 24px 14px", fontSize: "13px", color: C.textGray, borderTop: `1px solid ${C.border}` }}>
                  Aun falta llenar con los datos
                </div>
              )}
            </div>
          </div>

          {/* Right - Summary */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {/* Product mini */}
            {cart.map(item => (
              <div key={item.id} style={{ background: C.white, borderRadius: "12px", padding: "14px", border: `1px solid ${C.border}`, display: "flex", gap: "12px", alignItems: "center" }}>
                <div style={{ width: "52px", height: "52px", background: "#F3F4F6", borderRadius: "8px", overflow: "hidden", flexShrink: 0, position: "relative" }}>
                  <img src={`/images/${item.img}`} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} onError={e => e.target.style.opacity = "0"} />
                  <div style={{ position: "absolute", top: "-6px", right: "-6px", background: C.red, color: "#fff", borderRadius: "50%", width: "18px", height: "18px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 800 }}>{item.qty}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "12px", color: C.text, fontWeight: 600, lineHeight: 1.3 }}>{item.name.slice(0, 50)}{item.name.length > 50 ? "..." : ""}</div>
                  <div style={{ fontSize: "13px", fontWeight: 800, color: C.text, marginTop: "4px" }}>$ {item.price}</div>
                </div>
              </div>
            ))}

            {/* Coupon */}
            <div style={{ background: C.white, borderRadius: "12px", padding: "16px", border: `1px solid ${C.border}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <span style={{ fontWeight: 700, fontSize: "14px" }}>Cupon de descuento</span>
                <svg width="14" height="14" fill="none" stroke={C.textGray} strokeWidth="2" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <input placeholder="Ingresar cupon" style={{ flex: 1, height: "36px", border: `1.5px solid ${C.border}`, borderRadius: "7px", padding: "0 10px", fontSize: "12px", fontFamily: "inherit", outline: "none" }} />
                <button style={{ background: "none", border: `1.5px solid ${C.border}`, borderRadius: "7px", padding: "0 12px", color: C.textGray, fontSize: "12px", cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>AGREGAR</button>
              </div>
            </div>

            {/* Total */}
            <div style={{ background: C.white, borderRadius: "12px", padding: "18px", border: `1px solid ${C.border}` }}>
              <h3 style={{ fontSize: "15px", fontWeight: 800, marginBottom: "14px", color: C.text }}>Resumen de compra</h3>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", marginBottom: "10px" }}>
                <span style={{ color: C.textGray }}>Productos ({cart.reduce((a, i) => a + i.qty, 0)})</span>
                <span>$ {cartTotal.toLocaleString("es-AR")}</span>
              </div>
              <hr style={{ border: "none", borderTop: `1px solid ${C.border}`, margin: "12px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: "17px", marginBottom: "16px" }}>
                <span>Total</span>
                <span>$ {cartTotal.toLocaleString("es-AR")}</span>
              </div>
              <button onClick={handleContinue} disabled={step < 3} style={{
                width: "100%", padding: "13px", background: step < 3 ? "#E5E7EB" : C.purple,
                color: step < 3 ? C.textGray : "#fff", border: "none", borderRadius: "10px",
                fontSize: "14px", fontWeight: 800, cursor: step < 3 ? "not-allowed" : "pointer", fontFamily: "inherit"
              }}>
                Finalizar compra
              </button>
            </div>
          </div>
        </div>

        {/* Footer legal */}
        <div style={{ marginTop: "40px", borderTop: `1px solid ${C.border}`, paddingTop: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
            <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "5px" }}>
              <span style={{ fontWeight: 900, fontSize: "18px", letterSpacing: "-0.5px", color: "#000" }}>FRAVEGA</span>
              <span style={{ color: C.purple, fontSize: "16px" }}>&#9658;</span>
            </Link>
          </div>
          <p style={{ fontSize: "11px", color: C.textGray, lineHeight: 1.6 }}>
            Copyright 1972-2024 | Todos los derechos reservados Fravega.com. Fravega S.A.C.I. e I. Valentin Gomez 2813 (1191) | Capital Federal | Argentina
          </p>
          <p style={{ fontSize: "11px", color: C.textGray, lineHeight: 1.6, marginTop: "6px" }}>
            Las fotos son a modo ilustrativo. La venta de cualquiera de los productos publicados esta sujeta a la verificacion de stock. Los precios online y los planes de financiacion para los productos presentados son validos exclusivamente para la compra via internet.
          </p>
        </div>
      </main>
    </div>
  );
}
