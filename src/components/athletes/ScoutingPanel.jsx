import { useState } from "react";
import { useAthlete } from "../../context/AthleteContext";
import "./ScoutingPanel.css";

const statusConfig = {
  pending:  { label: "Menunggu Review", color: "#F4A228", bg: "rgba(244,162,40,0.1)" },
  review:   { label: "Dalam Review",    color: "#6C63FF", bg: "rgba(108,99,255,0.1)" },
  approved: { label: "Disetujui",       color: "#4ade80", bg: "rgba(74,222,128,0.1)" },
  rejected: { label: "Ditolak",         color: "#E63946", bg: "rgba(230,57,70,0.1)"  },
};

const EMPTY_FORM = {
  name: "", dob: "", province: "", sport: "", sportIcon: "🏅",
  discipline: "", currentClub: "", scoutedBy: "",
  rating: 3, potential: "Tinggi", notes: "", achievements: "",
  photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&q=80",
};

export default function ScoutingPanel({ onClose }) {
  const { state, dispatch } = useAthlete();
  const [view, setView] = useState("list"); // list | add
  const [form, setForm] = useState(EMPTY_FORM);
  const [filterStatus, setFilterStatus] = useState("semua");

  const filtered = filterStatus === "semua"
    ? state.scouting
    : state.scouting.filter((s) => s.status === filterStatus);

  const handleField = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.sport) return alert("Nama dan cabang olahraga wajib diisi!");
    dispatch({
      type: "ADD_SCOUTING",
      scout: {
        ...form,
        age: new Date().getFullYear() - new Date(form.dob).getFullYear(),
        achievements: form.achievements.split(",").map((a) => a.trim()).filter(Boolean),
        skills: { teknik: 70, fisik: 70, mental: 65, taktik: 65 },
        rating: Number(form.rating),
      },
    });
    setView("list");
    setForm(EMPTY_FORM);
  };

  const changeStatus = (id, status) => {
    dispatch({ type: "UPDATE_SCOUTING_STATUS", id, status });
  };

  return (
    <div className="scout-overlay" onClick={onClose}>
      <div className="scout-panel" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="scout-panel__header">
          <div className="scout-panel__title-row">
            {view === "add" && (
              <button className="admin-back-btn" onClick={() => setView("list")}>← Kembali</button>
            )}
            <h2 className="scout-panel__title">
              🔭 {view === "list" ? "Sistem Scouting Atlet" : "Tambah Kandidat Scouting"}
            </h2>
          </div>
          <button className="admin-panel__close" onClick={onClose}>✕</button>
        </div>

        {/* ── LIST ─────────────────────────────────────── */}
        {view === "list" && (
          <div className="scout-list">
            {/* Toolbar */}
            <div className="scout-list__toolbar">
              <div className="scout-filters">
                {["semua", "pending", "review", "approved", "rejected"].map((s) => (
                  <button
                    key={s}
                    className={`scout-filter-btn ${filterStatus === s ? "active" : ""}`}
                    onClick={() => setFilterStatus(s)}
                  >
                    {s === "semua" ? "Semua" : statusConfig[s]?.label}
                    <span className="scout-filter-count">
                      {s === "semua" ? state.scouting.length : state.scouting.filter((x) => x.status === s).length}
                    </span>
                  </button>
                ))}
              </div>
              <button className="btn-primary scout-add-btn" onClick={() => setView("add")}>
                + Tambah Kandidat
              </button>
            </div>

            {/* Cards */}
            <div className="scout-cards">
              {filtered.map((scout) => {
                const cfg = statusConfig[scout.status];
                return (
                  <div className="scout-card" key={scout.id}>
                    <div className="scout-card__left">
                      <img src={scout.photo} alt={scout.name} className="scout-card__photo" />
                      <div className="scout-card__info">
                        <h4 className="scout-card__name">{scout.name}</h4>
                        <span className="scout-card__sport">{scout.sportIcon} {scout.sport} · {scout.discipline}</span>
                        <span className="scout-card__meta">📍 {scout.province} · 🎂 {scout.age} thn · 🏟 {scout.currentClub}</span>
                      </div>
                    </div>

                    <div className="scout-card__mid">
                      {/* Skill bars */}
                      <div className="scout-skills">
                        {Object.entries(scout.skills).map(([skill, val]) => (
                          <div className="scout-skill" key={skill}>
                            <span className="scout-skill__label">{skill.charAt(0).toUpperCase() + skill.slice(1)}</span>
                            <div className="scout-skill__bar">
                              <div className="scout-skill__fill" style={{ width: `${val}%` }} />
                            </div>
                            <span className="scout-skill__val">{val}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="scout-card__right">
                      {/* Rating */}
                      <div className="scout-rating">
                        {"★".repeat(Math.floor(scout.rating))}{"☆".repeat(5 - Math.floor(scout.rating))}
                        <span>{scout.rating}/5</span>
                      </div>
                      <span className="scout-potential">{scout.potential}</span>

                      {/* Status badge */}
                      <span
                        className="scout-status"
                        style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}30` }}
                      >
                        {cfg.label}
                      </span>

                      {/* Actions */}
                      <div className="scout-card__actions">
                        {scout.status === "pending" && (
                          <button className="scout-btn scout-btn--review" onClick={() => changeStatus(scout.id, "review")}>
                            Review
                          </button>
                        )}
                        {scout.status === "review" && (
                          <>
                            <button className="scout-btn scout-btn--approve" onClick={() => changeStatus(scout.id, "approved")}>Setujui</button>
                            <button className="scout-btn scout-btn--reject" onClick={() => changeStatus(scout.id, "rejected")}>Tolak</button>
                          </>
                        )}
                        {scout.status === "approved" && (
                          <span className="scout-approved-label">✅ Masuk Pelatnas</span>
                        )}
                        {scout.status === "rejected" && (
                          <button className="scout-btn scout-btn--review" onClick={() => changeStatus(scout.id, "pending")}>
                            Ajukan Ulang
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {filtered.length === 0 && (
                <div className="scout-empty">
                  <span>🔭</span>
                  <p>Tidak ada kandidat di kategori ini.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── ADD FORM ─────────────────────────────────── */}
        {view === "add" && (
          <div className="scout-form">
            <div className="scout-form__grid">
              {[
                { label: "Nama Lengkap *", name: "name", type: "input", placeholder: "Nama lengkap kandidat" },
                { label: "Tanggal Lahir", name: "dob",  type: "input", inputType: "date" },
                { label: "Provinsi",      name: "province", type: "input", placeholder: "Provinsi asal" },
                { label: "Cabang Olahraga *", name: "sport", type: "input", placeholder: "Bulutangkis, Renang, dll" },
                { label: "Disiplin",      name: "discipline", type: "input", placeholder: "Tunggal Putra, 100m, dll" },
                { label: "Klub Saat Ini", name: "currentClub", type: "input", placeholder: "Nama klub / sekolah" },
                { label: "Scout Oleh",    name: "scoutedBy", type: "input", placeholder: "Nama pelatih / scout" },
              ].map(({ label, name, type, placeholder, inputType }) => (
                <div className="scout-form__group" key={name}>
                  <label>{label}</label>
                  <input
                    name={name}
                    type={inputType || "text"}
                    value={form[name]}
                    onChange={handleField}
                    placeholder={placeholder}
                  />
                </div>
              ))}

              <div className="scout-form__group">
                <label>Rating (1-5)</label>
                <select name="rating" value={form.rating} onChange={handleField}>
                  {[1,2,3,4,5].map((r) => <option key={r} value={r}>{r} ★</option>)}
                </select>
              </div>

              <div className="scout-form__group">
                <label>Potensi</label>
                <select name="potential" value={form.potential} onChange={handleField}>
                  {["Rendah","Sedang","Sedang-Tinggi","Tinggi","Sangat Tinggi"].map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div className="scout-form__group scout-form__group--full">
                <label>Prestasi (pisah dengan koma)</label>
                <input name="achievements" value={form.achievements} onChange={handleField} placeholder="Juara Nasional Junior, Rekor Daerah, dll" />
              </div>

              <div className="scout-form__group scout-form__group--full">
                <label>Catatan Scout</label>
                <textarea name="notes" value={form.notes} onChange={handleField} rows={3} placeholder="Observasi dan catatan mendetail tentang kandidat..." />
              </div>
            </div>

            <div className="scout-form__footer">
              <button className="btn-outline" onClick={() => setView("list")}>Batal</button>
              <button className="btn-primary" onClick={handleSubmit}>Simpan Kandidat</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
