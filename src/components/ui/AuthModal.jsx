import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "./AuthModal.css";

export default function AuthModal({ onClose }) {
  const { login, register, state } = useAuth();
  const [mode, setMode]     = useState("login"); // login | register
  const [form, setForm]     = useState({ name: "", email: "", password: "", confirm: "" });
  const [localErr, setLocalErr] = useState("");

  const handleField = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLocalErr("");

    if (mode === "login") {
      const result = await login(form.email, form.password);
      if (result.success) onClose?.();
    } else {
      if (form.password !== form.confirm) { setLocalErr("Password tidak cocok"); return; }
      if (form.password.length < 6) { setLocalErr("Password minimal 6 karakter"); return; }
      const result = await register(form.name, form.email, form.password);
      if (result.success) onClose?.();
    }
  };

  const DEMO_ACCOUNTS = [
    { label: "Admin",  email: "admin@koni.or.id",   password: "admin123" },
    { label: "Editor", email: "redaksi@koni.or.id", password: "redaksi123" },
    { label: "User",   email: "user@koni.or.id",    password: "user123" },
  ];

  const quickLogin = async (acc) => {
    setForm(f => ({ ...f, email: acc.email, password: acc.password }));
    const result = await login(acc.email, acc.password);
    if (result.success) onClose?.();
  };

  const displayError = localErr || state.error;

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={e => e.stopPropagation()}>
        <button className="auth-modal__close" onClick={onClose}>✕</button>

        {/* Logo */}
        <div className="auth-modal__logo">
          <div className="auth-modal__logo-icon">🏅</div>
          <div>
            <span className="auth-modal__logo-main">KONI</span>
            <span className="auth-modal__logo-sub">Portal Olahraga Nasional</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="auth-modal__tabs">
          <button className={`auth-modal__tab ${mode === "login" ? "active" : ""}`} onClick={() => setMode("login")}>Masuk</button>
          <button className={`auth-modal__tab ${mode === "register" ? "active" : ""}`} onClick={() => setMode("register")}>Daftar</button>
        </div>

        {/* Form */}
        <form className="auth-modal__form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="auth-modal__field">
              <label>Nama Lengkap</label>
              <input name="name" value={form.name} onChange={handleField} placeholder="Nama lengkap Anda" required />
            </div>
          )}
          <div className="auth-modal__field">
            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleField} placeholder="email@koni.or.id" required />
          </div>
          <div className="auth-modal__field">
            <label>Password</label>
            <input name="password" type="password" value={form.password} onChange={handleField} placeholder="Min. 6 karakter" required />
          </div>
          {mode === "register" && (
            <div className="auth-modal__field">
              <label>Konfirmasi Password</label>
              <input name="confirm" type="password" value={form.confirm} onChange={handleField} placeholder="Ulangi password" required />
            </div>
          )}

          {displayError && (
            <div className="auth-modal__error">⚠️ {displayError}</div>
          )}

          <button
            type="submit"
            className="btn-primary auth-modal__submit"
            disabled={state.loading}
          >
            {state.loading ? "⏳ Memproses..." : mode === "login" ? "Masuk →" : "Buat Akun →"}
          </button>
        </form>

        {/* Demo accounts */}
        {mode === "login" && (
          <div className="auth-modal__demo">
            <p className="auth-modal__demo-label">Demo Akun:</p>
            <div className="auth-modal__demo-btns">
              {DEMO_ACCOUNTS.map(acc => (
                <button
                  key={acc.label}
                  className="auth-modal__demo-btn"
                  onClick={() => quickLogin(acc)}
                  disabled={state.loading}
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Backend status note */}
        <p className="auth-modal__note">
          💡 Login demo berfungsi tanpa server. Jalankan <code>server/</code> untuk API penuh.
        </p>
      </div>
    </div>
  );
}
