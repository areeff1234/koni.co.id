import { useState, useEffect } from "react";
import { useAthlete } from "../../context/AthleteContext";
import { badgeTypes } from "../../data/athleteData";
import "./AthleteProfile.css";

const TABS = [
  { id: "overview",  label: "Overview",    icon: "👤" },
  { id: "prestasi",  label: "Prestasi",    icon: "🏆" },
  { id: "matches",   label: "Riwayat",     icon: "📋" },
  { id: "stats",     label: "Statistik",   icon: "📊" },
  { id: "training",  label: "Latihan",     icon: "💪" },
  { id: "injury",    label: "Cedera",      icon: "🩺" },
  { id: "dokumen",   label: "Dokumen",     icon: "📁" },
  { id: "badges",    label: "Badge",       icon: "🎖️" },
];

const severityColor  = { ringan: "#4ade80", sedang: "#F4A228", berat: "#E63946" };
const intensityColor = { ringan: "#4ade80", sedang: "#F4A228", tinggi: "#E63946" };
const docStatusColor = { verified: "#4ade80", pending: "#F4A228", rejected: "#E63946" };
const tierColor      = { legendary: "#FFD700", epic: "#a855f7", rare: "#3b82f6", common: "#4ade80" };

export default function AthleteProfile({ athlete, onClose }) {
  const { dispatch } = useAthlete();
  const [tab, setTab] = useState("overview");
  const [injuryForm, setInjuryForm] = useState({ show: false, type: "", severity: "ringan", recovery: "", notes: "" });
  const [docForm, setDocForm] = useState({ show: false, name: "", type: "identitas" });

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const age = new Date().getFullYear() - new Date(athlete.dob).getFullYear();
  const maxStat = Math.max(...(athlete.performanceChart?.map((d) => d.value) || [100]));

  const handleAddInjury = () => {
    if (!injuryForm.type) return;
    dispatch({ type: "ADD_INJURY", athleteId: athlete.id, injury: { ...injuryForm, status: "aktif", date: new Date().toISOString().split("T")[0] } });
    setInjuryForm({ show: false, type: "", severity: "ringan", recovery: "", notes: "" });
  };

  const handleUploadDoc = () => {
    if (!docForm.name) return;
    dispatch({ type: "UPLOAD_DOCUMENT", athleteId: athlete.id, doc: { name: docForm.name, type: docForm.type } });
    setDocForm({ show: false, name: "", type: "identitas" });
  };

  return (
    <div className="ap-overlay" onClick={onClose}>
      <div className="ap" onClick={(e) => e.stopPropagation()}>

        {/* ── HERO ─────────────────────────────────────────────── */}
        <div className="ap__hero">
          <img src={athlete.photoFull || athlete.photo} alt={athlete.name} className="ap__hero-bg" />
          <div className="ap__hero-overlay" />
          <button className="ap__close" onClick={onClose}>✕</button>

          <div className="ap__hero-content">
            <img src={athlete.photo} alt={athlete.name} className="ap__avatar" />
            <div className="ap__hero-info">
              <div className="ap__hero-top">
                <span className="ap__sport-tag">{athlete.sportIcon} {athlete.sport} · {athlete.discipline}</span>
                {athlete.verified && <span className="ap__verified-tag">✓ Terverifikasi KONI</span>}
                {athlete.pelatnas && <span className="ap__pelatnas-tag">🏅 PELATNAS</span>}
              </div>
              <h1 className="ap__name">{athlete.name}</h1>
              {athlete.nickname && <p className="ap__nickname">"{athlete.nickname}"</p>}
              <div className="ap__hero-stats">
                <div className="ap__hstat">
                  <span className="ap__hstat-val">#{athlete.worldRank}</span>
                  <span className="ap__hstat-lbl">Dunia</span>
                </div>
                <div className="ap__hstat">
                  <span className="ap__hstat-val">#{athlete.nationalRank}</span>
                  <span className="ap__hstat-lbl">Nasional</span>
                </div>
                <div className="ap__hstat">
                  <span className="ap__hstat-val">{athlete.stats.winRate}%</span>
                  <span className="ap__hstat-lbl">Win Rate</span>
                </div>
                <div className="ap__hstat">
                  <span className="ap__hstat-val">{athlete.stats.titlesWon}</span>
                  <span className="ap__hstat-lbl">Gelar</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── TABS ─────────────────────────────────────────────── */}
        <div className="ap__tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`ap__tab ${tab === t.id ? "ap__tab--active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              <span className="ap__tab-icon">{t.icon}</span>
              <span className="ap__tab-label">{t.label}</span>
            </button>
          ))}
        </div>

        {/* ── CONTENT ──────────────────────────────────────────── */}
        <div className="ap__body">

          {/* ── OVERVIEW ──────────────────────────── */}
          {tab === "overview" && (
            <div className="ap__section ap__overview">
              <div className="ap__overview-grid">
                {/* Bio */}
                <div className="ap__block ap__block--full">
                  <h4 className="ap__block-title">📝 Biografi</h4>
                  <p className="ap__bio">{athlete.bio}</p>
                </div>

                {/* Personal Info */}
                <div className="ap__block">
                  <h4 className="ap__block-title">👤 Informasi Pribadi</h4>
                  <div className="ap__info-list">
                    {[
                      ["Nama Lengkap",  athlete.name],
                      ["Tanggal Lahir", new Date(athlete.dob).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })],
                      ["Usia",          `${age} tahun`],
                      ["Jenis Kelamin", athlete.gender],
                      ["Tinggi",        `${athlete.height} cm`],
                      ["Berat",         `${athlete.weight} kg`],
                      ["Golongan Darah",athlete.bloodType],
                      ["Agama",         athlete.religion],
                      ["Provinsi",      athlete.province],
                    ].map(([k, v]) => (
                      <div className="ap__info-row" key={k}>
                        <span className="ap__info-key">{k}</span>
                        <span className="ap__info-val">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sport Info */}
                <div className="ap__block">
                  <h4 className="ap__block-title">🏅 Informasi Keolahragaan</h4>
                  <div className="ap__info-list">
                    {[
                      ["Cabang Olahraga", `${athlete.sportIcon} ${athlete.sport}`],
                      ["Disiplin",        athlete.discipline],
                      ["Pelatih",         athlete.coach],
                      ["Klub",            athlete.club],
                      ["Status Pelatnas", athlete.pelatnas ? "✅ Aktif" : "❌ Tidak"],
                      ["Status Atlet",    athlete.status],
                      ["Bergabung",       `${athlete.joinedYear} (${new Date().getFullYear() - athlete.joinedYear} thn)`],
                      ["Email",           athlete.email],
                    ].map(([k, v]) => (
                      <div className="ap__info-row" key={k}>
                        <span className="ap__info-key">{k}</span>
                        <span className="ap__info-val">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rank History */}
                <div className="ap__block ap__block--full">
                  <h4 className="ap__block-title">📈 Riwayat Ranking Dunia</h4>
                  <div className="ap__rank-chart">
                    {athlete.rankHistory?.map((r, i) => {
                      const maxRank = Math.max(...athlete.rankHistory.map((x) => x.rank));
                      const barH = ((maxRank - r.rank + 1) / maxRank) * 100;
                      return (
                        <div className="ap__rank-bar-wrap" key={i}>
                          <span className="ap__rank-bar-val">#{r.rank}</span>
                          <div className="ap__rank-bar-track">
                            <div className="ap__rank-bar" style={{ height: `${barH}%` }} />
                          </div>
                          <span className="ap__rank-bar-month">{r.month.split(" ")[0]}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── PRESTASI ──────────────────────────── */}
          {tab === "prestasi" && (
            <div className="ap__section">
              <div className="ap__achievements">
                {athlete.achievements.map((a, i) => (
                  <div className="ap__achievement-item" key={i}>
                    <div className="ap__achievement-year">{a.year}</div>
                    <div className="ap__achievement-line" />
                    <div className="ap__achievement-content">
                      <span className={`ap__achievement-medal ap__achievement-medal--${a.result.toLowerCase()}`}>
                        {a.result === "Emas" ? "🥇" : a.result === "Perak" ? "🥈" : a.result === "Perunggu" ? "🥉" : "🏅"} {a.result}
                      </span>
                      <h4 className="ap__achievement-event">{a.event}</h4>
                      <span className="ap__achievement-loc">📍 {a.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── MATCH HISTORY ─────────────────────── */}
          {tab === "matches" && (
            <div className="ap__section">
              <div className="ap__table-wrap">
                <table className="ap__table">
                  <thead>
                    <tr>
                      <th>Tanggal</th><th>Event</th><th>Lawan</th><th>Hasil</th><th>Skor</th><th>Babak</th>
                    </tr>
                  </thead>
                  <tbody>
                    {athlete.matchHistory?.map((m) => (
                      <tr key={m.id}>
                        <td className="ap__td-date">{new Date(m.date).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</td>
                        <td className="ap__td-event">{m.event}</td>
                        <td className="ap__td-opponent">{m.opponent}</td>
                        <td>
                          <span className={`ap__result-badge ap__result-badge--${m.result === "Menang" || m.result === "Emas" ? "win" : m.result === "Perak" ? "silver" : "loss"}`}>
                            {m.result}
                          </span>
                        </td>
                        <td className="ap__td-score">{m.score}</td>
                        <td className="ap__td-round">{m.round}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── STATISTICS ────────────────────────── */}
          {tab === "stats" && (
            <div className="ap__section">
              <div className="ap__stats-grid">
                {/* Key numbers */}
                {[
                  { label: "Total Pertandingan", val: athlete.stats.totalMatches, icon: "🎯" },
                  { label: "Kemenangan",          val: athlete.stats.wins,         icon: "✅" },
                  { label: "Kekalahan",           val: athlete.stats.losses,       icon: "❌" },
                  { label: "Win Rate",            val: `${athlete.stats.winRate}%`, icon: "📊" },
                  { label: "Total Gelar",         val: athlete.stats.titlesWon,    icon: "🏆" },
                  { label: "Poin Diraih",         val: athlete.stats.pointsEarned?.toLocaleString(), icon: "⭐" },
                ].map((s) => (
                  <div className="ap__stat-card" key={s.label}>
                    <span className="ap__stat-icon">{s.icon}</span>
                    <span className="ap__stat-val">{s.val}</span>
                    <span className="ap__stat-lbl">{s.label}</span>
                  </div>
                ))}
              </div>

              {/* Performance chart */}
              {athlete.performanceChart?.length > 0 && (
                <div className="ap__block" style={{ marginTop: 24 }}>
                  <h4 className="ap__block-title">📈 Performa 6 Bulan Terakhir (Win Rate %)</h4>
                  <div className="ap__perf-chart">
                    {athlete.performanceChart.map((d, i) => (
                      <div className="ap__perf-col" key={i}>
                        <span className="ap__perf-val">{d.value}%</span>
                        <div className="ap__perf-bar-track">
                          <div
                            className="ap__perf-bar"
                            style={{ height: `${(d.value / 100) * 100}%` }}
                          />
                        </div>
                        <span className="ap__perf-month">{d.month}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Extra sport-specific stats */}
              <div className="ap__block" style={{ marginTop: 24 }}>
                <h4 className="ap__block-title">🔬 Statistik Spesifik</h4>
                <div className="ap__info-list">
                  {Object.entries(athlete.stats)
                    .filter(([k]) => !["totalMatches","wins","losses","winRate","titlesWon","pointsEarned"].includes(k))
                    .map(([k, v]) => (
                      <div className="ap__info-row" key={k}>
                        <span className="ap__info-key">{k.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase())}</span>
                        <span className="ap__info-val">{v}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* ── TRAINING ──────────────────────────── */}
          {tab === "training" && (
            <div className="ap__section">
              <div className="ap__training-grid">
                {athlete.trainingSchedule?.map((t, i) => (
                  <div className="ap__training-card" key={i} style={{ "--int-color": intensityColor[t.intensity] }}>
                    <div className="ap__training-day">{t.day}</div>
                    <div className="ap__training-body">
                      <div className="ap__training-header">
                        <span className="ap__training-type">{t.type}</span>
                        <span
                          className="ap__training-intensity"
                          style={{ background: `${intensityColor[t.intensity]}20`, color: intensityColor[t.intensity], border: `1px solid ${intensityColor[t.intensity]}40` }}
                        >
                          {t.intensity.toUpperCase()}
                        </span>
                      </div>
                      <span className="ap__training-time">⏰ {t.time}</span>
                      <span className="ap__training-loc">📍 {t.location}</span>
                    </div>
                  </div>
                ))}
                {athlete.trainingSchedule?.length === 0 && (
                  <p className="ap__empty">Belum ada jadwal latihan.</p>
                )}
              </div>
            </div>
          )}

          {/* ── INJURY ────────────────────────────── */}
          {tab === "injury" && (
            <div className="ap__section">
              <div className="ap__injury-header">
                <h4 className="ap__block-title">🩺 Riwayat Cedera</h4>
                <button
                  className="btn-primary ap__add-btn"
                  onClick={() => setInjuryForm({ ...injuryForm, show: true })}
                >
                  + Tambah Cedera
                </button>
              </div>

              {injuryForm.show && (
                <div className="ap__form-card">
                  <h5>Tambah Riwayat Cedera</h5>
                  <div className="ap__form-grid">
                    <div className="ap__form-group">
                      <label>Jenis Cedera</label>
                      <input value={injuryForm.type} onChange={(e) => setInjuryForm({ ...injuryForm, type: e.target.value })} placeholder="Contoh: Keseleo Lutut Kanan" />
                    </div>
                    <div className="ap__form-group">
                      <label>Tingkat Keparahan</label>
                      <select value={injuryForm.severity} onChange={(e) => setInjuryForm({ ...injuryForm, severity: e.target.value })}>
                        <option value="ringan">Ringan</option>
                        <option value="sedang">Sedang</option>
                        <option value="berat">Berat</option>
                      </select>
                    </div>
                    <div className="ap__form-group">
                      <label>Estimasi Pemulihan</label>
                      <input value={injuryForm.recovery} onChange={(e) => setInjuryForm({ ...injuryForm, recovery: e.target.value })} placeholder="Contoh: 4 minggu" />
                    </div>
                    <div className="ap__form-group ap__form-group--full">
                      <label>Catatan Medis</label>
                      <textarea value={injuryForm.notes} onChange={(e) => setInjuryForm({ ...injuryForm, notes: e.target.value })} rows={2} placeholder="Detail cedera, penanganan, dll..." />
                    </div>
                  </div>
                  <div className="ap__form-actions">
                    <button className="btn-outline" onClick={() => setInjuryForm({ ...injuryForm, show: false })}>Batal</button>
                    <button className="btn-primary" onClick={handleAddInjury}>Simpan</button>
                  </div>
                </div>
              )}

              {athlete.injuries?.length === 0 && !injuryForm.show && (
                <div className="ap__empty-state">
                  <span>✅</span>
                  <p>Tidak ada riwayat cedera. Atlet dalam kondisi prima!</p>
                </div>
              )}

              <div className="ap__injury-list">
                {athlete.injuries?.map((inj) => (
                  <div className="ap__injury-card" key={inj.id} style={{ "--sev-color": severityColor[inj.severity] }}>
                    <div className="ap__injury-left">
                      <span className="ap__injury-date">{new Date(inj.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</span>
                      <h4 className="ap__injury-type">{inj.type}</h4>
                      <p className="ap__injury-notes">{inj.notes}</p>
                    </div>
                    <div className="ap__injury-right">
                      <span className="ap__injury-severity" style={{ color: severityColor[inj.severity], borderColor: `${severityColor[inj.severity]}40`, background: `${severityColor[inj.severity]}12` }}>
                        {inj.severity.toUpperCase()}
                      </span>
                      <span className="ap__injury-recovery">⏱ {inj.recovery}</span>
                      <span className={`ap__injury-status ${inj.status === "sembuh" ? "sembuh" : "aktif"}`}>
                        {inj.status === "sembuh" ? "✅ Sembuh" : "🔴 Aktif"}
                      </span>
                      {inj.status !== "sembuh" && (
                        <button
                          className="ap__resolve-btn"
                          onClick={() => dispatch({ type: "RESOLVE_INJURY", athleteId: athlete.id, injuryId: inj.id })}
                        >
                          Tandai Sembuh
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── DOKUMEN ───────────────────────────── */}
          {tab === "dokumen" && (
            <div className="ap__section">
              <div className="ap__injury-header">
                <h4 className="ap__block-title">📁 Dokumen Atlet</h4>
                <button className="btn-primary ap__add-btn" onClick={() => setDocForm({ ...docForm, show: true })}>
                  + Upload Dokumen
                </button>
              </div>

              {docForm.show && (
                <div className="ap__form-card">
                  <h5>Upload Dokumen Baru</h5>
                  <div className="ap__form-grid">
                    <div className="ap__form-group">
                      <label>Nama Dokumen</label>
                      <input value={docForm.name} onChange={(e) => setDocForm({ ...docForm, name: e.target.value })} placeholder="Contoh: Sertifikat Medis 2025" />
                    </div>
                    <div className="ap__form-group">
                      <label>Jenis Dokumen</label>
                      <select value={docForm.type} onChange={(e) => setDocForm({ ...docForm, type: e.target.value })}>
                        {["identitas","medis","kontrak","sertifikasi","pendidikan","lainnya"].map((t) => (
                          <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="ap__form-actions">
                    <button className="btn-outline" onClick={() => setDocForm({ ...docForm, show: false })}>Batal</button>
                    <button className="btn-primary" onClick={handleUploadDoc}>Upload</button>
                  </div>
                </div>
              )}

              <div className="ap__doc-list">
                {athlete.documents?.map((doc) => (
                  <div className="ap__doc-item" key={doc.id}>
                    <span className="ap__doc-icon">
                      {doc.type === "medis" ? "🏥" : doc.type === "kontrak" ? "📝" : doc.type === "sertifikasi" ? "🎓" : "📄"}
                    </span>
                    <div className="ap__doc-info">
                      <span className="ap__doc-name">{doc.name}</span>
                      <span className="ap__doc-meta">{doc.type} · {doc.date}</span>
                    </div>
                    <span
                      className="ap__doc-status"
                      style={{ color: docStatusColor[doc.status], background: `${docStatusColor[doc.status]}15`, border: `1px solid ${docStatusColor[doc.status]}30` }}
                    >
                      {doc.status === "verified" ? "✓ Terverifikasi" : doc.status === "pending" ? "⏳ Menunggu" : "✗ Ditolak"}
                    </span>
                    {doc.status === "pending" && (
                      <button
                        className="ap__verify-doc-btn"
                        onClick={() => dispatch({ type: "VERIFY_DOCUMENT", athleteId: athlete.id, docId: doc.id })}
                      >
                        Verifikasi
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── BADGES ────────────────────────────── */}
          {tab === "badges" && (
            <div className="ap__section">
              <div className="ap__badges-intro">
                <p>Badge prestasi diberikan berdasarkan pencapaian resmi yang telah diverifikasi KONI.</p>
              </div>
              <div className="ap__badges-grid">
                {Object.entries(badgeTypes).map(([key, badge]) => {
                  const owned = athlete.badges?.includes(key);
                  return (
                    <div
                      key={key}
                      className={`ap__badge-item ${owned ? "ap__badge-item--owned" : "ap__badge-item--locked"}`}
                      style={{ "--badge-color": badge.color }}
                    >
                      <div className="ap__badge-icon-wrap">
                        <span className="ap__badge-icon">{badge.icon}</span>
                        {!owned && <span className="ap__badge-lock">🔒</span>}
                      </div>
                      <span className="ap__badge-label">{badge.label}</span>
                      <span className={`ap__badge-tier ap__badge-tier--${badge.tier}`} style={{ color: tierColor[badge.tier] }}>
                        {badge.tier.toUpperCase()}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
