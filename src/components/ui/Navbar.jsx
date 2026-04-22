import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import AuthModal from "./AuthModal";
import "./Navbar.css";

const navLinks = [
  { label: "Berita",  href: "#berita"            },
  { label: "Event",   href: "#events"            },
  { label: "Cabor",   href: "#cabor-manajemen"   },
  { label: "Atlet",   href: "#atlet"             },
  { label: "Sponsor", href: "#sponsor"           },
];

export default function Navbar() {
  const { state: authState, logout } = useAuth();
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [showAuth,   setShowAuth]   = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close user menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
  };

  const roleBadge = {
    admin:  { label: "Admin",  color: "#E63946" },
    editor: { label: "Editor", color: "#F4A228" },
    user:   { label: "User",   color: "#4ade80"  },
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <div className="navbar__inner container">

          {/* Logo */}
          <a href="#hero" className="navbar__logo">
            <div className="navbar__logo-badge"><span>🏅</span></div>
            <div className="navbar__logo-text">
              <span className="navbar__logo-main">KONI</span>
              <span className="navbar__logo-sub">Komite Olahraga Nasional Indonesia</span>
            </div>
          </a>

          {/* Links */}
          <ul className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="navbar__actions">
            {authState.isLoggedIn ? (
              /* ── User avatar + dropdown ── */
              <div className="navbar__user" ref={userMenuRef}>
                <button
                  className="navbar__user-btn"
                  onClick={() => setUserMenuOpen(v => !v)}
                >
                  <img
                    src={authState.user?.avatar}
                    alt={authState.user?.name}
                    className="navbar__user-avatar"
                  />
                  <span className="navbar__user-name">{authState.user?.name?.split(" ")[0]}</span>
                  <span className="navbar__user-chevron">{userMenuOpen ? "▲" : "▼"}</span>
                </button>

                {userMenuOpen && (
                  <div className="navbar__user-menu">
                    <div className="navbar__user-menu-header">
                      <img src={authState.user?.avatar} alt="" />
                      <div>
                        <p className="navbar__user-menu-name">{authState.user?.name}</p>
                        <p className="navbar__user-menu-email">{authState.user?.email}</p>
                        <span
                          className="navbar__user-role-badge"
                          style={{ background: `${roleBadge[authState.user?.role]?.color}20`, color: roleBadge[authState.user?.role]?.color, border: `1px solid ${roleBadge[authState.user?.role]?.color}40` }}
                        >
                          {roleBadge[authState.user?.role]?.label}
                        </span>
                      </div>
                    </div>
                    <div className="navbar__user-menu-divider" />
                    <a href="#profil"  className="navbar__user-menu-item" onClick={() => setUserMenuOpen(false)}>👤 Profil Saya</a>
                    <a href="#atlet"   className="navbar__user-menu-item" onClick={() => setUserMenuOpen(false)}>🏃 Data Atlet</a>
                    {["admin","editor"].includes(authState.user?.role) && (
                      <a href="#berita" className="navbar__user-menu-item" onClick={() => setUserMenuOpen(false)}>⚙️ Admin Panel</a>
                    )}
                    <div className="navbar__user-menu-divider" />
                    <button className="navbar__user-menu-item navbar__user-menu-logout" onClick={handleLogout}>
                      🚪 Keluar
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* ── Login button ── */
              <button className="navbar__login-btn" onClick={() => setShowAuth(true)}>
                👤 Masuk
              </button>
            )}

            <a href="#cta" className="navbar__cta btn-primary">Daftar Atlet</a>

            <button
              className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      {/* Auth Modal */}
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </>
  );
}
