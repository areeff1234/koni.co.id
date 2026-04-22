import { useState, useEffect } from "react";
import { useEvent } from "../../context/EventContext";
import { eventStatusConfig } from "../../data/eventData";
import "./EventDetail.css";

const TABS = [
  { id: "overview",     icon: "🏛️", label: "Overview"    },
  { id: "schedule",     icon: "📅", label: "Jadwal"      },
  { id: "bracket",      icon: "🗂️", label: "Bracket"     },
  { id: "participants", icon: "👥", label: "Peserta"     },
  { id: "tickets",      icon: "🎟️", label: "Tiket"       },
  { id: "results",      icon: "🏆", label: "Hasil"       },
  { id: "officials",    icon: "🦺", label: "Official"    },
  { id: "stats",        icon: "📊", label: "Statistik"   },
];

export default function EventDetail({ event: initialEvent, onClose }) {
  const { state, dispatch } = useEvent();
  const event = state.events.find(e => e.id === initialEvent.id) || initialEvent;

  const [tab, setTab]       = useState("overview");
  const [ticketQty, setTicketQty]   = useState({});
  const [regForm, setRegForm]       = useState({ show: false, name: "", country: "🇮🇩 Indonesia", discipline: "" });
  const [resultForm, setResultForm] = useState({ show: false, discipline: "", gold: "", silver: "", bronze: "" });
  const [officialForm, setOfficialForm] = useState({ show: false, name: "", role: "", cert: "", sport: event.sport });
  const [liveInterval, setLiveInterval] = useState(null);

  const allOfficials = state.officials.filter(o => event.officials?.includes(o.id));

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; clearInterval(liveInterval); };
  }, [liveInterval]);

  // Simulate live score updates
  const startLiveMode = (matchId) => {
    const iv = setInterval(() => {
      const ev = state.events.find(e => e.id === event.id);
      const liveMatch = ev?.schedule?.flatMap(d => d.sessions)?.find(s => s.id === matchId && s.status === "live");
      if (!liveMatch) { clearInterval(iv); return; }
      const newSet2A = Math.min((liveMatch.set2A || 0) + Math.floor(Math.random() * 2), 21);
      dispatch({ type: "UPDATE_LIVE_SCORE", eventId: event.id, matchId, updates: { set2A: newSet2A } });
    }, 3000);
    setLiveInterval(iv);
  };

  const handleBuyTicket = (ticketId) => {
    const qty = ticketQty[ticketId] || 1;
    dispatch({ type: "BUY_TICKET", eventId: event.id, ticketId, qty });
    setTicketQty(prev => ({ ...prev, [ticketId]: 1 }));
    alert(`✅ ${qty} tiket berhasil dipesan!`);
  };

  const handleRegister = () => {
    if (!regForm.name || !regForm.discipline) return;
    dispatch({ type: "REGISTER_PARTICIPANT", eventId: event.id, participant: { ...regForm } });
    setRegForm({ show: false, name: "", country: "🇮🇩 Indonesia", discipline: "" });
  };

  const handleUploadResult = () => {
    if (!resultForm.discipline || !resultForm.gold) return;
    dispatch({ type: "UPLOAD_RESULT", eventId: event.id, result: { ...resultForm, status: "final" } });
    setResultForm({ show: false, discipline: "", gold: "", silver: "", bronze: "" });
  };

  const handleAddOfficial = () => {
    if (!officialForm.name) return;
    dispatch({ type: "ADD_OFFICIAL", official: { ...officialForm } });
    setOfficialForm({ show: false, name: "", role: "", cert: "", sport: event.sport });
  };

  const allMatches = event.schedule?.flatMap(d => d.sessions) || [];
  const liveMatches = allMatches.filter(s => s.status === "live");
  const cfg = eventStatusConfig[event.status] || eventStatusConfig.upcoming;

  const fmtDate = (d) => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="ed-overlay" onClick={onClose}>
      <div className="ed" onClick={e => e.stopPropagation()}>

        {/* HERO */}
        <div className="ed__hero" style={{ "--ev-color": event.color }}>
          <img src={event.coverImage} alt={event.name} className="ed__hero-bg" />
          <div className="ed__hero-overlay" />
          <button className="ed__close" onClick={onClose}>✕</button>
          {event.status === "ongoing" && (
            <div className="ed__live-banner">
              <span className="ev-live-dot" /> SEDANG BERLANGSUNG – {liveMatches.length} partai live
            </div>
          )}
          <div className="ed__hero-content">
            <div className="ed__hero-sport">{event.sportIcon}</div>
            <div className="ed__hero-info">
              <div className="ed__hero-tags">
                <span className="ed__tag" style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}30` }}>
                  {event.status === "ongoing" && <span className="ev-live-dot" />} {cfg.label}
                </span>
                <span className="ed__tag ed__tag--cat">{event.category}</span>
                {event.level && <span className="ed__tag ed__tag--level">{event.level}</span>}
              </div>
              <h1 className="ed__hero-title">{event.name}</h1>
              <div className="ed__hero-meta">
                <span>📅 {fmtDate(event.startDate)} – {fmtDate(event.endDate)}</span>
                <span>📍 {event.venue}, {event.city}</span>
                <span>🏛 {event.organizer}</span>
              </div>
              <div className="ed__hero-stats">
                {[
                  { v: event.stats.totalParticipants || 0, l: "Peserta" },
                  { v: `${event.stats.matchesCompleted}/${event.stats.totalMatches || 0}`, l: "Partai" },
                  { v: event.prize || "–", l: "Hadiah" },
                  { v: event.stats.countries, l: "Negara" },
                ].map(({ v, l }) => (
                  <div className="ed__hstat" key={l}>
                    <span className="ed__hstat-val">{v}</span>
                    <span className="ed__hstat-lbl">{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="ed__tabs">
          {TABS.map(t => (
            <button
              key={t.id}
              className={`ed__tab ${tab === t.id ? "ed__tab--active" : ""}`}
              style={{ "--ev-color": event.color }}
              onClick={() => setTab(t.id)}
            >
              <span>{t.icon}</span> {t.label}
              {t.id === "schedule" && liveMatches.length > 0 && (
                <span className="ed__tab-badge">{liveMatches.length}</span>
              )}
            </button>
          ))}
        </div>

        {/* BODY */}
        <div className="ed__body">

          {/* ── OVERVIEW ─────────────────────────── */}
          {tab === "overview" && (
            <div className="ed__section">
              <div className="ed__overview-grid">
                <div className="ed__block ed__block--full">
                  <h4 className="ed__block-title">📖 Tentang Event</h4>
                  <p className="ed__desc">{event.description}</p>
                  <div className="ed__disciplines">
                    {event.disciplines?.map(d => (
                      <span key={d} className="ed__disc-chip" style={{ borderColor: `${event.color}40`, color: event.color }}>{d}</span>
                    ))}
                  </div>
                </div>
                <div className="ed__block">
                  <h4 className="ed__block-title">ℹ️ Info Event</h4>
                  <div className="ed__info-list">
                    {[
                      ["Venue",           event.venue],
                      ["Kota",            `${event.city}, ${event.province}`],
                      ["Kapasitas",       event.capacity?.toLocaleString() + " penonton"],
                      ["Tanggal Mulai",   fmtDate(event.startDate)],
                      ["Tanggal Selesai", fmtDate(event.endDate)],
                      ["Deadline Reg.",   fmtDate(event.registrationDeadline)],
                      ["Penyelenggara",   event.organizer],
                      ["Total Hadiah",    event.prize || "–"],
                    ].map(([k, v]) => (
                      <div className="ed__info-row" key={k}>
                        <span className="ed__info-key">{k}</span>
                        <span className="ed__info-val">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="ed__block">
                  <h4 className="ed__block-title">📊 Progress Event</h4>
                  <div className="ed__progress-items">
                    {[
                      { label: "Partai Selesai", cur: event.stats.matchesCompleted, max: event.stats.totalMatches || 1, color: event.color },
                      { label: "Tiket Terjual",  cur: event.stats.registeredTickets, max: event.stats.maxTickets || 1, color: "#F4A228" },
                      { label: "Peserta",         cur: event.stats.totalParticipants, max: 300, color: "#4ade80" },
                    ].map(({ label, cur, max, color }) => {
                      const pct = Math.min(Math.round((cur / max) * 100), 100);
                      return (
                        <div className="ed__progress-item" key={label}>
                          <div className="ed__progress-header">
                            <span>{label}</span>
                            <span style={{ color }}>{cur} / {max}</span>
                          </div>
                          <div className="ed__progress-track">
                            <div className="ed__progress-fill" style={{ width: `${pct}%`, background: color }} />
                          </div>
                          <span className="ed__progress-pct">{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── SCHEDULE / LIVE SCORE ────────────── */}
          {tab === "schedule" && (
            <div className="ed__section">
              {liveMatches.length > 0 && (
                <div className="ed__live-section">
                  <h4 className="ed__block-title" style={{ color: event.color }}>🔴 Pertandingan Live</h4>
                  {liveMatches.map(m => (
                    <div className="ed__live-match" key={m.id} style={{ "--ev-color": event.color }}>
                      <div className="ed__live-match-header">
                        <span className="ed__live-pill"><span className="ev-live-dot" /> LIVE</span>
                        <span className="ed__live-round">{m.round} – {m.discipline}</span>
                        <span className="ed__live-court">🏟 {m.court}</span>
                        <span className="ed__live-duration">⏱ {m.duration}</span>
                      </div>
                      <div className="ed__live-scoreboard">
                        <div className="ed__live-player">
                          <span className="ed__live-player-name">{m.playerA}</span>
                        </div>
                        <div className="ed__live-scores">
                          {[{ a: m.set1A, b: m.set1B }, { a: m.set2A, b: m.set2B }, { a: m.set3A, b: m.set3B }].map((set, i) =>
                            set.a !== null ? (
                              <div className="ed__live-set" key={i}>
                                <span className={set.a > set.b ? "ed__score-win" : ""}>{set.a}</span>
                                <span className="ed__score-sep">–</span>
                                <span className={set.b > set.a ? "ed__score-win" : ""}>{set.b}</span>
                              </div>
                            ) : null
                          )}
                        </div>
                        <div className="ed__live-player ed__live-player--right">
                          <span className="ed__live-player-name">{m.playerB}</span>
                        </div>
                      </div>
                      <div className="ed__live-actions">
                        <button className="ed__live-btn" onClick={() => startLiveMode(m.id)}>
                          ▶ Simulasi Update
                        </button>
                        <button className="ed__live-btn ed__live-btn--finish"
                          onClick={() => dispatch({ type: "SET_MATCH_RESULT", eventId: event.id, matchId: m.id, winner: "A", score: `${m.set1A}-${m.set1B}, ${m.set2A}-${m.set2B}` })}>
                          ✅ Selesaikan
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {event.schedule?.map((day, di) => (
                <div className="ed__schedule-day" key={di}>
                  <h4 className="ed__schedule-date">
                    📅 {new Date(day.date).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                  </h4>
                  <div className="ed__matches-list">
                    {day.sessions.map(m => (
                      <div className={`ed__match-row ed__match-row--${m.status}`} key={m.id} style={{ "--ev-color": event.color }}>
                        <div className="ed__match-time">
                          <span>{m.time}</span>
                          <span className="ed__match-court">{m.court}</span>
                        </div>
                        <div className="ed__match-info">
                          <span className="ed__match-round">{m.round} · {m.discipline}</span>
                          <div className="ed__match-players">
                            <span className={`ed__match-player ${m.winner === "A" ? "winner" : ""}`}>{m.playerA}</span>
                            <span className="ed__match-vs">
                              {m.status === "live" ? (
                                <span className="ed__match-live-dot"><span className="ev-live-dot" /></span>
                              ) : m.status === "completed" ? (
                                <span className="ed__match-score">{m.scoreA}</span>
                              ) : "VS"}
                            </span>
                            <span className={`ed__match-player ed__match-player--r ${m.winner === "B" ? "winner" : ""}`}>{m.playerB}</span>
                          </div>
                          {m.duration && <span className="ed__match-duration">⏱ {m.duration}</span>}
                        </div>
                        <span className={`ed__match-status ed__match-status--${m.status}`}>
                          {m.status === "completed" ? "✅" : m.status === "live" ? "🔴" : "🔜"}
                          {m.status === "completed" ? " Selesai" : m.status === "live" ? " Live" : " Upcoming"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {(!event.schedule || event.schedule.length === 0) && (
                <div className="ed__empty"><span>📅</span><p>Jadwal belum tersedia.</p></div>
              )}
            </div>
          )}

          {/* ── BRACKET ──────────────────────────── */}
          {tab === "bracket" && (
            <div className="ed__section">
              {event.bracket ? (
                <div className="ed__bracket" style={{ "--ev-color": event.color }}>
                  <div className="ed__bracket-header">
                    <h4 className="ed__block-title">🗂️ Bracket – {event.bracket.discipline}</h4>
                  </div>
                  <div className="ed__bracket-grid">
                    {event.bracket.rounds.map((round, ri) => (
                      <div className="ed__bracket-round" key={ri}>
                        <div className="ed__bracket-round-label">{round.name}</div>
                        <div className="ed__bracket-matches">
                          {round.matches.map(m => (
                            <div className={`ed__bracket-match ${m.winner ? "has-winner" : ""}`} key={m.id}>
                              <div className={`ed__bm-team ${m.winner === "A" ? "ed__bm-team--win" : ""}`}>
                                <span>{m.teamA}</span>
                                {m.winner === "A" && <span className="ed__bm-trophy">🏆</span>}
                              </div>
                              {m.score && <div className="ed__bm-score">{m.score}</div>}
                              <div className={`ed__bm-team ${m.winner === "B" ? "ed__bm-team--win" : ""}`}>
                                <span>{m.teamB}</span>
                                {m.winner === "B" && <span className="ed__bm-trophy">🏆</span>}
                              </div>
                              {!m.winner && <div className="ed__bm-tbd">TBD</div>}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="ed__empty"><span>🗂️</span><p>Bracket belum tersedia untuk event ini.</p></div>
              )}
            </div>
          )}

          {/* ── PARTICIPANTS ─────────────────────── */}
          {tab === "participants" && (
            <div className="ed__section">
              <div className="ed__sec-header">
                <h4 className="ed__block-title">👥 Peserta Terdaftar ({event.participants.length})</h4>
                <button className="btn-primary ed__add-btn"
                  onClick={() => setRegForm({ ...regForm, show: true })}>+ Daftar Peserta</button>
              </div>

              {regForm.show && (
                <div className="ed__form-card">
                  <h5>Registrasi Peserta Baru</h5>
                  <div className="ed__form-grid">
                    {[
                      { label: "Nama Peserta / Tim *", key: "name", ph: "Nama lengkap / pasangan" },
                      { label: "Negara / Daerah",       key: "country", ph: "🇮🇩 Indonesia" },
                    ].map(({ label, key, ph }) => (
                      <div className="ed__form-group" key={key}>
                        <label>{label}</label>
                        <input value={regForm[key]} onChange={e => setRegForm({ ...regForm, [key]: e.target.value })} placeholder={ph} />
                      </div>
                    ))}
                    <div className="ed__form-group">
                      <label>Disiplin *</label>
                      <select value={regForm.discipline} onChange={e => setRegForm({ ...regForm, discipline: e.target.value })}>
                        <option value="">Pilih disiplin</option>
                        {event.disciplines?.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="ed__form-actions">
                    <button className="btn-outline" onClick={() => setRegForm({ ...regForm, show: false })}>Batal</button>
                    <button className="btn-primary" onClick={handleRegister}>Daftarkan</button>
                  </div>
                </div>
              )}

              <div className="ed__participants-table">
                <div className="ed__pt-thead">
                  <span>#</span><span>Nama</span><span>Negara</span><span>Disiplin</span><span>Seed</span><span>Status</span>
                </div>
                {event.participants.map((p, i) => (
                  <div className="ed__pt-row" key={p.id}>
                    <span className="ed__pt-num">{i + 1}</span>
                    <span className="ed__pt-name">{p.name}</span>
                    <span className="ed__pt-country">{p.country}</span>
                    <span className="ed__pt-disc">{p.discipline}</span>
                    <span className="ed__pt-seed">{p.seeded ? `#${p.seeded}` : "–"}</span>
                    <span className={`ed__pt-status ed__pt-status--${p.status || "pending"}`}>
                      {p.status === "active" ? "✅ Aktif" : "⏳ Pending"}
                    </span>
                  </div>
                ))}
                {event.participants.length === 0 && (
                  <div className="ed__empty"><span>👥</span><p>Belum ada peserta terdaftar.</p></div>
                )}
              </div>
            </div>
          )}

          {/* ── TICKETS ──────────────────────────── */}
          {tab === "tickets" && (
            <div className="ed__section">
              <div className="ed__tickets-header">
                <h4 className="ed__block-title">🎟️ Tiket Online</h4>
                <div className="ed__ticket-summary">
                  <span>Terjual: <b>{event.stats.registeredTickets.toLocaleString()}</b></span>
                  <span>Kapasitas: <b>{event.stats.maxTickets.toLocaleString()}</b></span>
                </div>
              </div>
              <div className="ed__tickets-grid">
                {event.tickets?.map(t => {
                  const sold = t.total - t.available;
                  const pct  = Math.round((sold / t.total) * 100);
                  const qty  = ticketQty[t.id] || 1;
                  return (
                    <div className="ed__ticket-card" key={t.id} style={{ "--tc": t.color }}>
                      <div className="ed__ticket-top">
                        <div className="ed__ticket-type">{t.type}</div>
                        {t.note && <span className="ed__ticket-free">{t.note}</span>}
                        <div className="ed__ticket-price">
                          {t.price === 0 ? "GRATIS" : `Rp ${t.price.toLocaleString()}`}
                        </div>
                      </div>
                      <div className="ed__ticket-avail">
                        <div className="ed__ticket-bar-track">
                          <div className="ed__ticket-bar-fill" style={{ width: `${pct}%` }} />
                        </div>
                        <span>{t.available.toLocaleString()} tersedia dari {t.total.toLocaleString()}</span>
                      </div>
                      <div className="ed__ticket-buy">
                        <div className="ed__ticket-qty">
                          <button onClick={() => setTicketQty(p => ({ ...p, [t.id]: Math.max(1, (p[t.id]||1)-1) }))}>−</button>
                          <span>{qty}</span>
                          <button onClick={() => setTicketQty(p => ({ ...p, [t.id]: Math.min(t.available, (p[t.id]||1)+1) }))}>+</button>
                        </div>
                        <button
                          className="btn-primary ed__ticket-btn"
                          disabled={t.available === 0}
                          onClick={() => handleBuyTicket(t.id)}
                        >
                          {t.available === 0 ? "Habis" : "Beli Tiket"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── RESULTS ──────────────────────────── */}
          {tab === "results" && (
            <div className="ed__section">
              <div className="ed__sec-header">
                <h4 className="ed__block-title">🏆 Hasil Pertandingan</h4>
                <button className="btn-primary ed__add-btn" onClick={() => setResultForm({ ...resultForm, show: true })}>
                  + Upload Hasil
                </button>
              </div>
              {resultForm.show && (
                <div className="ed__form-card">
                  <h5>Upload Hasil Resmi</h5>
                  <div className="ed__form-grid">
                    <div className="ed__form-group">
                      <label>Disiplin *</label>
                      <select value={resultForm.discipline} onChange={e => setResultForm({ ...resultForm, discipline: e.target.value })}>
                        <option value="">Pilih disiplin</option>
                        {event.disciplines?.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    {["gold","silver","bronze"].map(medal => (
                      <div className="ed__form-group" key={medal}>
                        <label>{medal === "gold" ? "🥇 Emas" : medal === "silver" ? "🥈 Perak" : "🥉 Perunggu"}</label>
                        <input value={resultForm[medal]} onChange={e => setResultForm({ ...resultForm, [medal]: e.target.value })} placeholder="Nama atlet / tim" />
                      </div>
                    ))}
                  </div>
                  <div className="ed__form-actions">
                    <button className="btn-outline" onClick={() => setResultForm({ ...resultForm, show: false })}>Batal</button>
                    <button className="btn-primary" onClick={handleUploadResult}>Upload Resmi</button>
                  </div>
                </div>
              )}
              <div className="ed__results-list">
                {event.results?.map((r, i) => (
                  <div className="ed__result-card" key={i} style={{ "--ev-color": event.color }}>
                    <div className="ed__result-disc">
                      <span>{event.sportIcon}</span>
                      <h4>{r.discipline}</h4>
                      <span className={`ed__result-status ed__result-status--${r.status}`}>
                        {r.status === "final" ? "✅ Final" : "⏳ Ongoing"}
                      </span>
                    </div>
                    <div className="ed__result-podium">
                      {[{ m: "🥇", v: r.gold, c: "#FFD700" }, { m: "🥈", v: r.silver, c: "#C0C0C0" }, { m: "🥉", v: r.bronze, c: "#CD7F32" }].map(({ m, v, c }) => (
                        <div className="ed__podium-item" key={m} style={{ "--pc": c }}>
                          <span className="ed__podium-medal">{m}</span>
                          <span className="ed__podium-name">{v || "TBD"}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                {(!event.results || event.results.length === 0) && (
                  <div className="ed__empty"><span>🏆</span><p>Belum ada hasil yang diunggah.</p></div>
                )}
              </div>
            </div>
          )}

          {/* ── OFFICIALS ────────────────────────── */}
          {tab === "officials" && (
            <div className="ed__section">
              <div className="ed__sec-header">
                <h4 className="ed__block-title">🦺 Wasit & Official ({allOfficials.length})</h4>
                <button className="btn-primary ed__add-btn" onClick={() => setOfficialForm({ ...officialForm, show: true })}>
                  + Tambah Official
                </button>
              </div>
              {officialForm.show && (
                <div className="ed__form-card">
                  <h5>Tambah Wasit / Official</h5>
                  <div className="ed__form-grid">
                    {[
                      { label: "Nama *",       key: "name", ph: "Nama lengkap" },
                      { label: "Peran *",      key: "role", ph: "Wasit Utama, Juri, dll" },
                      { label: "Sertifikasi", key: "cert", ph: "BWF Grade 1, dll" },
                    ].map(({ label, key, ph }) => (
                      <div className="ed__form-group" key={key}>
                        <label>{label}</label>
                        <input value={officialForm[key]} onChange={e => setOfficialForm({ ...officialForm, [key]: e.target.value })} placeholder={ph} />
                      </div>
                    ))}
                  </div>
                  <div className="ed__form-actions">
                    <button className="btn-outline" onClick={() => setOfficialForm({ ...officialForm, show: false })}>Batal</button>
                    <button className="btn-primary" onClick={handleAddOfficial}>Tambahkan</button>
                  </div>
                </div>
              )}
              <div className="ed__officials-grid">
                {allOfficials.map(o => (
                  <div className="ed__official-card" key={o.id} style={{ "--ev-color": event.color }}>
                    <img src={o.photo} alt={o.name} className="ed__official-photo" />
                    <div className="ed__official-info">
                      <span className="ed__official-role">{o.role}</span>
                      <h4 className="ed__official-name">{o.name}</h4>
                      <div className="ed__official-meta">
                        <span className="ed__official-cert">🎓 {o.cert}</span>
                        <span className="ed__official-sport">⚽ {o.sport}</span>
                      </div>
                    </div>
                    <button
                      className="ed__official-remove"
                      onClick={() => dispatch({ type: "REMOVE_OFFICIAL", eventId: event.id, officialId: o.id })}
                      title="Hapus dari event"
                    >✕</button>
                  </div>
                ))}
                {/* Assign existing officials */}
                <div className="ed__official-assign">
                  <h5>Tambah dari Daftar Official</h5>
                  {state.officials.filter(o => !event.officials?.includes(o.id)).map(o => (
                    <div className="ed__assign-row" key={o.id}>
                      <img src={o.photo} alt={o.name} className="ed__assign-photo" />
                      <span>{o.name} – {o.role}</span>
                      <button
                        className="ed__assign-btn"
                        onClick={() => dispatch({ type: "ASSIGN_OFFICIAL", eventId: event.id, officialId: o.id })}
                      >+ Tugaskan</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── STATISTICS ───────────────────────── */}
          {tab === "stats" && (
            <div className="ed__section">
              <div className="ed__stats-kpis">
                {[
                  { label: "Total Partai",    v: event.stats.totalMatches || 0,      icon: "🎯", color: event.color },
                  { label: "Partai Selesai",  v: event.stats.matchesCompleted,       icon: "✅", color: "#4ade80"  },
                  { label: "Partai Live",     v: liveMatches.length,                 icon: "🔴", color: "#E63946"  },
                  { label: "Peserta",         v: event.stats.totalParticipants,      icon: "👥", color: "#F4A228"  },
                  { label: "Negara",          v: event.stats.countries,              icon: "🌍", color: "#6C63FF"  },
                  { label: "Tiket Terjual",   v: event.stats.registeredTickets.toLocaleString(), icon: "🎟️", color: "#2A9D8F" },
                ].map(({ label, v, icon, color }) => (
                  <div className="ed__kpi-card" key={label} style={{ "--accent": color }}>
                    <span className="ed__kpi-icon">{icon}</span>
                    <span className="ed__kpi-val">{v}</span>
                    <span className="ed__kpi-lbl">{label}</span>
                  </div>
                ))}
              </div>
              {/* Match completion chart */}
              <div className="ed__block" style={{ marginTop: 20 }}>
                <h4 className="ed__block-title">📈 Progress Partai per Ronde</h4>
                {event.schedule?.map((day, di) => {
                  const total     = day.sessions.length;
                  const completed = day.sessions.filter(s => s.status === "completed").length;
                  const live      = day.sessions.filter(s => s.status === "live").length;
                  const pct       = total > 0 ? Math.round((completed / total) * 100) : 0;
                  return (
                    <div className="ed__day-stat" key={di}>
                      <span className="ed__day-stat-date">{new Date(day.date).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</span>
                      <div className="ed__day-stat-bar-wrap">
                        <div className="ed__day-stat-bar-track">
                          <div className="ed__day-stat-bar-fill" style={{ width: `${pct}%`, background: event.color }} />
                        </div>
                        <span>{completed}/{total} selesai {live > 0 && `· ${live} live`}</span>
                      </div>
                      <span className="ed__day-stat-pct">{pct}%</span>
                    </div>
                  );
                })}
              </div>
              {/* Discipline results summary */}
              {event.results?.length > 0 && (
                <div className="ed__block" style={{ marginTop: 16 }}>
                  <h4 className="ed__block-title">🏅 Ringkasan Medali</h4>
                  <div className="ed__medals-summary">
                    <div className="ed__medals-row-head">
                      <span>Disiplin</span><span>🥇</span><span>🥈</span><span>🥉</span>
                    </div>
                    {event.results.map((r, i) => (
                      <div className="ed__medals-row" key={i}>
                        <span className="ed__medals-disc">{r.discipline}</span>
                        <span className="ed__medals-name" style={{ color: "#FFD700" }}>{r.gold || "–"}</span>
                        <span className="ed__medals-name" style={{ color: "#C0C0C0" }}>{r.silver || "–"}</span>
                        <span className="ed__medals-name" style={{ color: "#CD7F32" }}>{r.bronze || "–"}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
