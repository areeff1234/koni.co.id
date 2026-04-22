import { useState, useEffect } from "react";
import { useSports } from "../../context/SportsContext";
import { useSportAthletes } from "../../hooks/useSports";
import "./SportDetail.css";

const TABS = [
  { id: "overview",  icon: "🏛️", label: "Overview"  },
  { id: "athletes",  icon: "🏃", label: "Atlet"     },
  { id: "events",    icon: "🗓️", label: "Event"     },
  { id: "stats",     icon: "📊", label: "Statistik" },
  { id: "org",       icon: "🏢", label: "Organisasi"},
  { id: "training",  icon: "🏟️", label: "Training"  },
];

const medalColor = { Emas: "#FFD700", Perak: "#C0C0C0", Perunggu: "#CD7F32" };

export default function SportDetail({ sport, onClose }) {
  const [tab, setTab] = useState("overview");
  const { dispatch } = useSports();
  const athletes = useSportAthletes(sport.name);   // synced from AthleteContext

  const [eventForm, setEventForm] = useState({ show: false, name: "", date: "", location: "" });

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleAddEvent = () => {
    if (!eventForm.name || !eventForm.date) return;
    dispatch({
      type: "ADD_EVENT_TO_SPORT",
      sportId: sport.id,
      event: { name: eventForm.name, date: eventForm.date, location: eventForm.location },
    });
    setEventForm({ show: false, name: "", date: "", location: "" });
  };

  const totalMedals = sport.stats.medalsOlimpiade + sport.stats.medalsAsianGames + sport.stats.medalsSEAGames;
  const maxPerf     = Math.max(...(sport.performanceHistory?.map((p) => p.medals) || [1]));
  const maxWin      = Math.max(...(sport.monthlyPerformance?.map((m) => m.win + m.lose) || [1]));

  return (
    <div className="sd-overlay" onClick={onClose}>
      <div className="sd" onClick={(e) => e.stopPropagation()}>

        {/* ── HERO ──────────────────────────────────────────── */}
        <div className="sd__hero" style={{ "--sd-color": sport.color }}>
          <img src={sport.coverImage} alt={sport.name} className="sd__hero-bg" />
          <div className="sd__hero-overlay" />
          <button className="sd__close" onClick={onClose}>✕</button>

          <div className="sd__hero-content">
            <div className="sd__hero-icon">{sport.icon}</div>
            <div className="sd__hero-info">
              <div className="sd__hero-tags">
                <span className="sd__tag sd__tag--fed">{sport.federation.split("(")[0].trim()}</span>
                <span className="sd__tag sd__tag--intl">🌍 {sport.internationalFederation}</span>
                <span className={`sd__tag sd__tag--status ${sport.status === "aktif" ? "aktif" : ""}`}>
                  {sport.status === "aktif" ? "✅ Aktif" : "⏸ Nonaktif"}
                </span>
              </div>
              <h1 className="sd__hero-title">{sport.name}</h1>
              <p className="sd__hero-est">Berdiri: {sport.established} · HQ: {sport.headquarter}</p>

              <div className="sd__hero-quickstats">
                {[
                  { v: sport.stats.totalAthletes.toLocaleString(), l: "Total Atlet" },
                  { v: sport.stats.pelaatnasAthletes,              l: "Pelatnas" },
                  { v: totalMedals,                                l: "Total Medali" },
                  { v: sport.stats.worldRankTop10,                 l: "Top 10 Dunia" },
                ].map(({ v, l }) => (
                  <div className="sd__hqs" key={l}>
                    <span className="sd__hqs-val">{v}</span>
                    <span className="sd__hqs-lbl">{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── TABS ──────────────────────────────────────────── */}
        <div className="sd__tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`sd__tab ${tab === t.id ? "sd__tab--active" : ""}`}
              style={{ "--sd-color": sport.color }}
              onClick={() => setTab(t.id)}
            >
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>

        {/* ── BODY ──────────────────────────────────────────── */}
        <div className="sd__body">

          {/* ─── OVERVIEW ─────────────────────────── */}
          {tab === "overview" && (
            <div className="sd__section">
              <div className="sd__overview-grid">

                {/* Description */}
                <div className="sd__block sd__block--full">
                  <h4 className="sd__block-title">📖 Tentang {sport.name}</h4>
                  <p className="sd__desc">{sport.description}</p>
                  <div className="sd__disciplines">
                    <span className="sd__disciplines-label">Disiplin:</span>
                    {sport.disciplines.map((d) => (
                      <span key={d} className="sd__discipline-chip">{d}</span>
                    ))}
                  </div>
                </div>

                {/* Quick info */}
                <div className="sd__block">
                  <h4 className="sd__block-title">ℹ️ Informasi Umum</h4>
                  <div className="sd__info-list">
                    {[
                      ["Federasi Nasional",   sport.federation],
                      ["Federasi Int'l",      sport.internationalFederation],
                      ["Tahun Berdiri",       sport.established],
                      ["Markas Besar",        sport.headquarter],
                      ["Website",            sport.website],
                      ["Jumlah Klub",        sport.stats.totalClubs.toLocaleString()],
                      ["Anggaran Tahunan",   sport.stats.annualBudget],
                    ].map(([k, v]) => (
                      <div className="sd__info-row" key={k}>
                        <span className="sd__info-key">{k}</span>
                        <span className="sd__info-val">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div className="sd__block">
                  <h4 className="sd__block-title">🏆 Prestasi Terbaru</h4>
                  <div className="sd__achievement-list">
                    {sport.achievements.map((a, i) => (
                      <div className="sd__achievement-item" key={i}>
                        <span className="sd__achievement-year">{a.year}</span>
                        <div>
                          <p className="sd__achievement-event">{a.event}</p>
                          <p className="sd__achievement-result" style={{ color: sport.color }}>{a.result}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Medals breakdown */}
                <div className="sd__block sd__block--full">
                  <h4 className="sd__block-title">🏅 Distribusi Medali Internasional</h4>
                  <div className="sd__medals-row">
                    {[
                      { label: "Olimpiade",    val: sport.stats.medalsOlimpiade,  icon: "🏅", color: "#a855f7" },
                      { label: "Asian Games",  val: sport.stats.medalsAsianGames, icon: "🌏", color: "#F4A228" },
                      { label: "SEA Games",    val: sport.stats.medalsSEAGames,   icon: "🌊", color: "#2A9D8F" },
                      { label: "World Champ.", val: sport.stats.worldChampionsTitles, icon: "🌍", color: sport.color },
                    ].map(({ label, val, icon, color }) => (
                      <div className="sd__medal-box" key={label} style={{ "--m-color": color }}>
                        <span className="sd__medal-box-icon">{icon}</span>
                        <span className="sd__medal-box-val">{val}</span>
                        <span className="sd__medal-box-lbl">{label}</span>
                        <div className="sd__medal-box-bar">
                          <div className="sd__medal-box-fill" style={{ width: `${Math.min((val / Math.max(totalMedals, 1)) * 100 * 2, 100)}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── ATHLETES ─────────────────────────── */}
          {tab === "athletes" && (
            <div className="sd__section">
              <div className="sd__athletes-header">
                <div>
                  <h4 className="sd__block-title">🏃 Atlet {sport.name}</h4>
                  <p className="sd__athletes-subtitle">
                    {athletes.length > 0
                      ? `${athletes.length} atlet terdaftar dari AthleteContext`
                      : "Data atlet terhubung langsung dari Manajemen Atlet"}
                  </p>
                </div>
                <div className="sd__athletes-summary">
                  <span>Total Pelatnas: <b>{sport.stats.pelaatnasAthletes}</b></span>
                  <span>Total Aktif: <b>{sport.stats.activeAthletes.toLocaleString()}</b></span>
                </div>
              </div>

              {athletes.length > 0 ? (
                <div className="sd__athlete-cards">
                  {athletes.map((a) => (
                    <div className="sd__athlete-card" key={a.id} style={{ "--sd-color": sport.color }}>
                      <img src={a.photo} alt={a.name} className="sd__athlete-photo" />
                      <div className="sd__athlete-info">
                        <div className="sd__athlete-header">
                          <h4 className="sd__athlete-name">{a.name}</h4>
                          {a.verified && <span className="sd__athlete-verified">✓</span>}
                          {a.pelatnas && <span className="sd__athlete-pelatnas">PELATNAS</span>}
                        </div>
                        <span className="sd__athlete-disc">{a.discipline}</span>
                        <div className="sd__athlete-row">
                          <span className="sd__athlete-rank-badge">#{a.worldRank} Dunia</span>
                          <span className="sd__athlete-stat">{a.stats.winRate}% win</span>
                          <span className="sd__athlete-stat">🏆 {a.stats.titlesWon}</span>
                        </div>
                        <div className="sd__athlete-badges">
                          {a.badges?.slice(0, 4).map((b, i) => (
                            <span key={i} className="sd__athlete-badge-icon" title={b}>
                              {["🥇","🥈","🥉","🏅","🌟","📊","🌍","⭐","💪","🎯","🏛️","👑"][i % 12]}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="sd__athlete-chart">
                        {a.performanceChart?.map((p, i) => (
                          <div key={i} className="sd__athlete-bar-wrap">
                            <div className="sd__athlete-bar-track">
                              <div
                                className="sd__athlete-bar-fill"
                                style={{ height: `${p.value}%`, background: sport.color }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="sd__empty-state">
                  <span>🏃</span>
                  <p>Belum ada atlet terdaftar di cabang ini yang tersinkron.</p>
                  <p className="sd__empty-hint">
                    Tambahkan atlet melalui menu <b>Manajemen Atlet</b> dengan cabang olahraga "<b>{sport.name}</b>"
                  </p>
                </div>
              )}

              {/* Pelatnas summary table */}
              <div className="sd__block" style={{ marginTop: 24 }}>
                <h4 className="sd__block-title">📋 Ringkasan Atlet Pelatnas</h4>
                <div className="sd__pelatnas-table">
                  <div className="sd__pelatnas-thead">
                    <span>Disiplin</span><span>Putra</span><span>Putri</span><span>Total</span>
                  </div>
                  {sport.disciplines.slice(0, 5).map((d, i) => (
                    <div className="sd__pelatnas-row" key={d}>
                      <span>{d}</span>
                      <span>{Math.floor(Math.random() * 4) + 1}</span>
                      <span>{Math.floor(Math.random() * 4) + 1}</span>
                      <span className="sd__pelatnas-total">{Math.floor(Math.random() * 6) + 2}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ─── EVENTS ───────────────────────────── */}
          {tab === "events" && (
            <div className="sd__section">
              <div className="sd__events-header">
                <h4 className="sd__block-title">🗓️ Event & Kompetisi</h4>
                <button
                  className="btn-primary sd__add-btn"
                  onClick={() => setEventForm({ ...eventForm, show: true })}
                >
                  + Tambah Event
                </button>
              </div>

              {eventForm.show && (
                <div className="sd__form-card">
                  <h5>Tambah Event Baru</h5>
                  <div className="sd__form-grid">
                    <div className="sd__form-group sd__form-group--full">
                      <label>Nama Event *</label>
                      <input
                        value={eventForm.name}
                        onChange={(e) => setEventForm({ ...eventForm, name: e.target.value })}
                        placeholder="Nama kejuaraan / kompetisi"
                      />
                    </div>
                    <div className="sd__form-group">
                      <label>Tanggal *</label>
                      <input
                        type="date"
                        value={eventForm.date}
                        onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                      />
                    </div>
                    <div className="sd__form-group">
                      <label>Lokasi</label>
                      <input
                        value={eventForm.location}
                        onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                        placeholder="Kota, Negara"
                      />
                    </div>
                  </div>
                  <div className="sd__form-actions">
                    <button className="btn-outline" onClick={() => setEventForm({ ...eventForm, show: false })}>Batal</button>
                    <button className="btn-primary" onClick={handleAddEvent}>Simpan</button>
                  </div>
                </div>
              )}

              <div className="sd__events-list">
                {sport.recentEvents.map((ev) => (
                  <div
                    className={`sd__event-card sd__event-card--${ev.status}`}
                    key={ev.id}
                    style={{ "--sd-color": sport.color }}
                  >
                    <div className="sd__event-status-bar" />
                    <div className="sd__event-left">
                      <span className="sd__event-date">
                        {new Date(ev.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                      </span>
                      <h4 className="sd__event-name">{ev.name}</h4>
                      <span className="sd__event-location">📍 {ev.location}</span>
                    </div>
                    <div className="sd__event-right">
                      <span className={`sd__event-badge sd__event-badge--${ev.status}`}>
                        {ev.status === "selesai" ? "✅ Selesai" : ev.status === "upcoming" ? "🔜 Upcoming" : "🔴 Berlangsung"}
                      </span>
                      {ev.medalsWon !== null && (
                        <div className="sd__event-medals">
                          <span>🏅</span>
                          <span className="sd__event-medals-count">{ev.medalsWon} Medali</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─── STATISTICS ───────────────────────── */}
          {tab === "stats" && (
            <div className="sd__section">
              {/* KPI cards */}
              <div className="sd__kpi-grid">
                {[
                  { label: "Total Atlet",     val: sport.stats.totalAthletes.toLocaleString(),  icon: "🏃", accent: sport.color },
                  { label: "Atlet Aktif",     val: sport.stats.activeAthletes.toLocaleString(), icon: "✅", accent: "#4ade80" },
                  { label: "Pelatnas",        val: sport.stats.pelaatnasAthletes,               icon: "🏅", accent: "#F4A228" },
                  { label: "Total Klub",      val: sport.stats.totalClubs.toLocaleString(),     icon: "🏟️", accent: "#6C63FF" },
                  { label: "Emas Olimpiade",  val: sport.stats.medalsOlimpiade,                 icon: "🥇", accent: "#FFD700" },
                  { label: "Emas Asian Games",val: sport.stats.medalsAsianGames,                icon: "🌏", accent: "#F4A228" },
                  { label: "Emas SEA Games",  val: sport.stats.medalsSEAGames,                  icon: "🌊", accent: "#2A9D8F" },
                  { label: "Top 10 Dunia",   val: sport.stats.worldRankTop10,                  icon: "⭐", accent: "#E63946" },
                ].map(({ label, val, icon, accent }) => (
                  <div className="sd__kpi-card" key={label} style={{ "--accent": accent }}>
                    <span className="sd__kpi-icon">{icon}</span>
                    <span className="sd__kpi-val">{val}</span>
                    <span className="sd__kpi-lbl">{label}</span>
                  </div>
                ))}
              </div>

              {/* Yearly performance chart */}
              <div className="sd__block" style={{ marginTop: 24 }}>
                <h4 className="sd__block-title">📈 Performa Tahunan (Jumlah Medali)</h4>
                <div className="sd__year-chart">
                  {sport.performanceHistory?.map((p) => (
                    <div className="sd__year-col" key={p.year}>
                      <span className="sd__year-val">{p.medals}</span>
                      <div className="sd__year-bar-track">
                        <div
                          className="sd__year-bar"
                          style={{
                            height: `${(p.medals / maxPerf) * 100}%`,
                            background: sport.color,
                          }}
                        />
                      </div>
                      <span className="sd__year-label">{p.year}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Monthly win/loss */}
              <div className="sd__block" style={{ marginTop: 16 }}>
                <h4 className="sd__block-title">📊 Performa Bulanan (Menang / Kalah)</h4>
                <div className="sd__monthly-chart">
                  {sport.monthlyPerformance?.map((m, i) => {
                    const total = m.win + m.lose;
                    const winH  = total > 0 ? (m.win  / total) * 100 : 50;
                    const loseH = total > 0 ? (m.lose / total) * 100 : 50;
                    return (
                      <div className="sd__monthly-col" key={i}>
                        <div className="sd__monthly-stacked">
                          <div
                            className="sd__monthly-win"
                            style={{ height: `${(m.win / maxWin) * 100}%`, background: sport.color }}
                            title={`Menang: ${m.win}`}
                          />
                          <div
                            className="sd__monthly-lose"
                            style={{ height: `${(m.lose / maxWin) * 100}%` }}
                            title={`Kalah: ${m.lose}`}
                          />
                        </div>
                        <div className="sd__monthly-labels">
                          <span className="sd__monthly-nums">{m.win}M/{m.lose}K</span>
                          <span className="sd__monthly-month">{m.month}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="sd__chart-legend">
                  <span style={{ color: sport.color }}>■ Menang</span>
                  <span style={{ color: "#E63946" }}>■ Kalah</span>
                </div>
              </div>
            </div>
          )}

          {/* ─── ORGANISATION ─────────────────────── */}
          {tab === "org" && (
            <div className="sd__section">
              {/* Leadership */}
              <div className="sd__block">
                <h4 className="sd__block-title">👑 Pimpinan Pengurus</h4>
                <div className="sd__leadership">
                  {[
                    { ...sport.orgStructure.ketua,    role: "ketua" },
                    { ...sport.orgStructure.sekjen,   role: "sekjen" },
                    { ...sport.orgStructure.bendahara,role: "bendahara" },
                  ].map((p) => (
                    <div className="sd__leader-card" key={p.role} style={{ "--sd-color": sport.color }}>
                      <img src={p.photo} alt={p.name} className="sd__leader-photo" />
                      <div className="sd__leader-info">
                        <span className="sd__leader-role">
                          {p.role === "ketua" ? "👑 Ketua Umum" : p.role === "sekjen" ? "📋 Sekretaris Jenderal" : "💰 Bendahara Umum"}
                        </span>
                        <h4 className="sd__leader-name">{p.name}</h4>
                        <span className="sd__leader-title">{p.title}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bidang */}
              <div className="sd__block" style={{ marginTop: 16 }}>
                <h4 className="sd__block-title">🏢 Bidang & Komisi</h4>
                <div className="sd__bidang-grid">
                  {sport.orgStructure.bidang?.map((b, i) => (
                    <div className="sd__bidang-card" key={i} style={{ "--sd-color": sport.color }}>
                      <div className="sd__bidang-icon">
                        {["📊","📚","🤝","🎯","📱","🌐"][i % 6]}
                      </div>
                      <div>
                        <p className="sd__bidang-name">{b.name}</p>
                        <p className="sd__bidang-title">{b.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coaching staff */}
              <div className="sd__block" style={{ marginTop: 16 }}>
                <h4 className="sd__block-title">💪 Staf Kepelatihan</h4>
                <div className="sd__coaches">
                  {sport.orgStructure.pelatih?.map((p, i) => (
                    <div className="sd__coach-row" key={i}>
                      <div className="sd__coach-avatar">
                        {p.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="sd__coach-info">
                        <span className="sd__coach-name">{p.name}</span>
                        <span className="sd__coach-title">{p.title}</span>
                      </div>
                      <span className="sd__coach-disc" style={{ color: sport.color, borderColor: `${sport.color}30`, background: `${sport.color}12` }}>
                        {p.discipline}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Org Chart visual */}
              <div className="sd__block" style={{ marginTop: 16 }}>
                <h4 className="sd__block-title">🗂️ Bagan Organisasi</h4>
                <div className="sd__org-chart" style={{ "--sd-color": sport.color }}>
                  <div className="sd__org-node sd__org-node--top">
                    <span>{sport.icon}</span>
                    <p>{sport.federation.split("(")[0].trim()}</p>
                  </div>
                  <div className="sd__org-connector" />
                  <div className="sd__org-row">
                    {["Ketua Umum", "Sekretaris Jenderal", "Bendahara Umum"].map((r) => (
                      <div className="sd__org-node sd__org-node--mid" key={r}><p>{r}</p></div>
                    ))}
                  </div>
                  <div className="sd__org-connector" />
                  <div className="sd__org-row sd__org-row--wide">
                    {["Bidang Prestasi", "Bidang Pembinaan", "Bidang Pendidikan", "Bidang Luar Negeri"].map((b) => (
                      <div className="sd__org-node sd__org-node--bot" key={b}><p>{b}</p></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── TRAINING CENTERS ─────────────────── */}
          {tab === "training" && (
            <div className="sd__section">
              <div className="sd__block sd__block--full">
                <h4 className="sd__block-title">🏟️ Pusat Pelatihan</h4>
                <div className="sd__training-centers">
                  {sport.trainingCenters?.map((tc, i) => (
                    <div
                      className="sd__training-center-card"
                      key={i}
                      style={{ "--sd-color": sport.color }}
                    >
                      <div className="sd__tc-icon">{sport.icon}</div>
                      <div className="sd__tc-info">
                        <h4 className="sd__tc-name">{tc.name}</h4>
                        <span className="sd__tc-city">📍 {tc.city}</span>
                        <div className="sd__tc-meta">
                          <span className="sd__tc-type">{tc.type}</span>
                          <span className="sd__tc-capacity">👥 Kapasitas: {tc.capacity} atlet</span>
                        </div>
                      </div>
                      <div className="sd__tc-capacity-bar">
                        <div
                          className="sd__tc-capacity-fill"
                          style={{
                            width: `${Math.min((tc.capacity / 120) * 100, 100)}%`,
                            background: sport.color
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Training info */}
              <div className="sd__block" style={{ marginTop: 16 }}>
                <h4 className="sd__block-title">📋 Info Latihan Nasional</h4>
                <div className="sd__info-list">
                  {[
                    ["Total Pelatnas",      `${sport.stats.pelaatnasAthletes} Atlet`],
                    ["Durasi Pelatnas",     "Sepanjang Tahun"],
                    ["Evaluasi Rutin",      "Setiap 3 Bulan"],
                    ["Seleksi Nasional",    "Januari & Juli"],
                    ["Anggaran Pelatnas",   sport.stats.annualBudget],
                    ["Jumlah Pelatih",      `${sport.orgStructure.pelatih?.length || 0} Pelatih Nasional`],
                  ].map(([k, v]) => (
                    <div className="sd__info-row" key={k}>
                      <span className="sd__info-key">{k}</span>
                      <span className="sd__info-val">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
