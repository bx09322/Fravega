import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { C } from "../components/UI";

const Input = ({ label, type = "text", value, onChange, placeholder, error, autoComplete }) => (
  <div style={{ marginBottom: "16px" }}>
    {label && <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: C.text, marginBottom: "5px" }}>{label}</label>}
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      autoComplete={autoComplete}
      style={{
        width: "100%", height: "44px", border: `1.5px solid ${error ? C.red : C.border}`,
        borderRadius: "8px", padding: "0 14px", fontSize: "14px",
        outline: "none", fontFamily: "inherit", color: C.text, background: "#FAFAFA",
        boxSizing: "border-box", transition: "border-color 0.15s"
      }}
      onFocus={e => !error && (e.target.style.borderColor = C.purple)}
      onBlur={e => !error && (e.target.style.borderColor = C.border)}
    />
    {error && <div style={{ color: C.red, fontSize: "11px", marginTop: "4px" }}>{error}</div>}
  </div>
);

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login } = useApp();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get("redirect") || "/";

  const validate = () => {
    const e = {};
    if (!email) e.email = "Ingresa tu email";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Email invalido";
    if (!password) e.password = "Ingresa tu contraseña";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    setTimeout(() => {
      const res = login(email, password);
      if (res.ok) {
        navigate(redirect === "checkout" ? "/checkout" : "/");
      } else {
        setErrors({ general: res.error });
      }
      setLoading(false);
    }, 400);
  };

  return (
    <div style={{ background: "#F5F5F5", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Minimal header */}
      <header style={{ background: C.white, borderBottom: `1px solid ${C.border}`, padding: "0 20px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "5px" }}>
          <span style={{ fontWeight: 900, fontSize: "22px", letterSpacing: "-1px", color: "#000" }}>FRAVEGA</span>
          <span style={{ color: C.purple, fontSize: "18px", fontWeight: 900 }}>&#9658;</span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: C.textGray }}>
          <svg width="14" height="14" fill="none" stroke={C.textGray} strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          SITIO SEGURO
        </div>
      </header>

      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
        <div style={{ width: "100%", maxWidth: "440px" }}>
          <div style={{ background: C.white, borderRadius: "16px", padding: "36px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
            <h1 style={{ fontSize: "24px", fontWeight: 900, marginBottom: "6px", color: C.text }}>Iniciar sesion</h1>
            <p style={{ color: C.textGray, fontSize: "14px", marginBottom: "28px" }}>Accede a tu cuenta para continuar</p>

            {errors.general && (
              <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: "8px", padding: "10px 14px", marginBottom: "16px", color: C.red, fontSize: "13px", fontWeight: 600 }}>
                {errors.general}
              </div>
            )}

            <Input label="Email" type="email" value={email} onChange={e => { setEmail(e.target.value); setErrors({}); }} placeholder="tu@correo.com" error={errors.email} autoComplete="email" />
            <Input label="Contrasena" type="password" value={password} onChange={e => { setPassword(e.target.value); setErrors({}); }} placeholder="Tu contrasena" error={errors.password} autoComplete="current-password" />

            <a href="#" style={{ color: C.purple, fontSize: "13px", textDecoration: "none", fontWeight: 600, display: "block", marginBottom: "20px" }}>Olvide mi contrasena</a>

            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                width: "100%", padding: "14px", background: loading ? "#A78BFA" : C.purple,
                color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px",
                fontWeight: 800, cursor: loading ? "not-allowed" : "pointer", fontFamily: "inherit",
                letterSpacing: "0.5px"
              }}>
              {loading ? "Ingresando..." : "INGRESAR"}
            </button>

            <div style={{ textAlign: "center", marginTop: "20px", fontSize: "14px", color: C.textGray }}>
              No tenes cuenta?{" "}
              <Link to={`/registro${redirect !== "/" ? `?redirect=${redirect}` : ""}`} style={{ color: C.purple, fontWeight: 700, textDecoration: "none" }}>
                Registrate
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer style={{ background: C.white, borderTop: `1px solid ${C.border}`, padding: "16px 20px", textAlign: "center", fontSize: "11px", color: C.textGray }}>
        Copyright 1972-2024 | Fravega S.A.C.I. | Capital Federal | Argentina
      </footer>
    </div>
  );
}

export function RegisterPage() {
  const [form, setForm] = useState({ nombre: "", apellido: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { register } = useApp();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get("redirect") || "/";

  const set = (key) => (e) => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors({}); };

  const validate = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = "Ingresa tu nombre";
    if (!form.apellido.trim()) e.apellido = "Ingresa tu apellido";
    if (!form.email) e.email = "Ingresa tu email";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Email invalido";
    if (!form.password) e.password = "Ingresa una contrasena";
    else if (form.password.length < 6) e.password = "Minimo 6 caracteres";
    if (!form.confirm) e.confirm = "Confirma tu contrasena";
    else if (form.password !== form.confirm) e.confirm = "Las contrasenas no coinciden";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    setTimeout(() => {
      const res = register(form.email, form.password, `${form.nombre} ${form.apellido}`);
      if (res.ok) {
        navigate(redirect === "checkout" ? "/checkout" : "/");
      } else {
        setErrors({ general: res.error });
      }
      setLoading(false);
    }, 400);
  };

  return (
    <div style={{ background: "#F5F5F5", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header style={{ background: C.white, borderBottom: `1px solid ${C.border}`, padding: "0 20px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "5px" }}>
          <span style={{ fontWeight: 900, fontSize: "22px", letterSpacing: "-1px", color: "#000" }}>FRAVEGA</span>
          <span style={{ color: C.purple, fontSize: "18px", fontWeight: 900 }}>&#9658;</span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: C.textGray }}>
          <svg width="14" height="14" fill="none" stroke={C.textGray} strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          SITIO SEGURO
        </div>
      </header>

      <main style={{ flex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "36px 20px" }}>
        <div style={{ width: "100%", maxWidth: "860px", display: "grid", gridTemplateColumns: "1fr 340px", gap: "24px" }}>
          {/* Form */}
          <div style={{ background: C.white, borderRadius: "16px", padding: "36px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
            <h1 style={{ fontSize: "24px", fontWeight: 900, marginBottom: "6px", color: C.text }}>Crear cuenta</h1>
            <p style={{ color: C.textGray, fontSize: "14px", marginBottom: "6px" }}>Rapido. Facil. Seguro.</p>
            <p style={{ color: C.textGray, fontSize: "13px", marginBottom: "28px" }}>
              Ya tenes cuenta?{" "}
              <Link to={`/login${redirect !== "/" ? `?redirect=${redirect}` : ""}`} style={{ color: C.purple, fontWeight: 700, textDecoration: "none" }}>Inicia sesion</Link>
            </p>

            {errors.general && (
              <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: "8px", padding: "10px 14px", marginBottom: "16px", color: C.red, fontSize: "13px", fontWeight: 600 }}>
                {errors.general}
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
              <Input label="Nombre" value={form.nombre} onChange={set("nombre")} placeholder="Tu nombre" error={errors.nombre} autoComplete="given-name" />
              <Input label="Apellido" value={form.apellido} onChange={set("apellido")} placeholder="Tu apellido" error={errors.apellido} autoComplete="family-name" />
            </div>
            <Input label="Email" type="email" value={form.email} onChange={set("email")} placeholder="tu@correo.com" error={errors.email} autoComplete="email" />
            <Input label="Contrasena" type="password" value={form.password} onChange={set("password")} placeholder="Minimo 6 caracteres" error={errors.password} autoComplete="new-password" />
            <Input label="Confirmar contrasena" type="password" value={form.confirm} onChange={set("confirm")} placeholder="Repeti tu contrasena" error={errors.confirm} autoComplete="new-password" />

            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                width: "100%", padding: "14px", background: loading ? "#A78BFA" : C.purple,
                color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px",
                fontWeight: 800, cursor: loading ? "not-allowed" : "pointer", fontFamily: "inherit",
                letterSpacing: "0.5px"
              }}>
              {loading ? "Creando cuenta..." : "CREAR CUENTA"}
            </button>
          </div>

          {/* Side info */}
          <div style={{ background: C.white, borderRadius: "16px", padding: "28px", border: `1.5px solid ${C.border}`, height: "fit-content" }}>
            <p style={{ color: C.purple, fontWeight: 700, fontSize: "14px", marginBottom: "18px" }}>
              Guardamos tu correo electronico de manera 100% segura para:
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                "Identificar su perfil",
                "Notificar sobre los estados de su compra",
                "Guardar el historial de compras",
                "Facilitar el proceso de compras",
              ].map(item => (
                <div key={item} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <div style={{ width: "20px", height: "20px", background: C.dark, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", marginTop: "1px" }}>
                    <svg width="10" height="10" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <span style={{ fontSize: "13px", color: C.text }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer style={{ background: C.white, borderTop: `1px solid ${C.border}`, padding: "16px 20px", textAlign: "center", fontSize: "11px", color: C.textGray }}>
        Copyright 1972-2024 | Fravega S.A.C.I. | Capital Federal | Argentina
      </footer>
    </div>
  );
}
