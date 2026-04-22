import { useState } from "react";
import { useAthlete } from "../../context/AthleteContext";
import { useFilteredAthletes, useAthleteRanking, useSportsList } from "../../hooks/useAthlete";
import { athleteSummary, badgeTypes } from "../../data/athleteData";
import AthleteCard from "../../components/athletes/AthleteCard";
import AthleteProfile from "../../components/athletes/AthleteProfile";
import ScoutingPanel from "../../components/athletes/ScoutingPanel";
import "./AthletePage.css";

const SORT_OPTIONS = [
  { value: "rank",    label: "Ranking Dunia" },
  { value: "name",    label: "Nama A-Z" },
  { value: "wins",    label: "Kemenangan" },
  { value: "winRate", label: "Win Rate" },
  { value: "titles",  label: "Jumlah Gelar" },
];

const STATUS_FILTERS = [
  { value: "semua",    label: "Semua" },
  { value: "aktif",    label: "Aktif" },
  { value: "pelatnas", label: "Pelatnas" },
  { value: "verified", label: "Terverifikasi" },
];

export default function AthletePage() {
  const { state, dispatch } = useAthlete();
  const athletes = useFilteredAthletes();
  const ranking = useAthleteRanking(5);
  const sports = useSportsList();

  const [selectedAthlete, setSelectedAthlete] = useState(null);
  const [showScouting, setShowScouting] = useState(false);
  const [viewMode, setViewMode] = useState("grid"); // grid | list
  const [activeTab, setActiveTab] = useState("roster"); // roster | ranking | badges

  return (
    <section className="athlete-page" id="atlet">
      <div className="container">

        {/* ── HEADER ──────────────────────────────────────────── */}
        <div className="athlete-page__header">
          <div>
            <p className="section-label">Data & Profil</p>
            <h2 className="section-title">Manajemen <span>Atlet</span></h2>
          </div>
          <div className="athlete-page__header-actions">
            <button className="athlete-page__scout-btn" onClick={() => setShowScouting(true)}>
              🔭 Scouting
              {state.scouting.filter((s) => s.status === "pending").length > 0 && (
                <span className="athlete-page__scout-count">
                  {state.scouting.filter((s) => s.status === "pending").length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* ── SUMMARY STATS ────────────────────────────────────── */}
        <div className="athlete-summary">
          {[
            { label: "Total Atlet",    val: athleteSummary.total.toLocaleString(),   icon: "🏃", color: "#E63946" },
            { label: "Atlet Aktif",    val: athleteSummary.active.toLocaleString(),  icon: "✅", color: "#4ade80" },
            { label: "Pelatnas",       val: athleteSummary.pelatnas,                 icon: "🏅", color: "#F4A228" },
            { label: "Baru Tahun Ini", val: `+${athleteSummary.newThisYear.toLocaleString()}`, icon: "🆕", color: "#6C63FF" },
          ].map((s) => (
            <div className="athlete-summary__card" key={s.label} style={{ "--acc": s.color }}>
              <span className="athlete-summary__icon">{s.icon}</span>
              <span className="athlete-summary__val">{s.val}</span>
              <span className="athlete-summary__label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* ── TABS ─────────────────────────────────────────────── */}
        <div className="athlete-page__tabs">
          {[
            { id: "roster",  label: "📋 Daftar Atlet" },
            { id: "ranking", label: "🏆 Ranking" },
            { id: "badges",  label: "🎖️ Papan Badge" },
          ].map((t) => (
            <button
              key={t.id}
              className={`athlete-page__tab ${activeTab === t.id ? "active" : ""}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ══ ROSTER TAB ═══════════════════════════════════════ */}
        {activeTab === "roster" && (
          <div className="athlete-roster">
            {/* Controls */}
            <div className="athlete-roster__controls">
              {/* Search */}
              <div className="athlete-search">
                <span>🔍</span>
                <input
                  placeholder="Cari atlet, cabor, provinsi..."
                  value={state.searchQuery}
                  onChange={(e) => dispatch({ type: "SET_SEARCH", query: e.target.value })}
                />
                {state.searchQuery && (
                  <button onClick={() => dispatch({ type: "SET_SEARCH", query: "" })}>✕</button>
                )}
              </div>

              {/* Sort */}
              <select
                className="athlete-select"
                value={state.sortBy}
                onChange={(e) => dispatch({ type: "SET_SORT", sortBy: e.target.value })}
              >
                {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>

              {/* View toggle */}
              <div className="athlete-view-toggle">
                <button className={viewMode === "grid" ? "active" : ""} onClick={() => setViewMode("grid")}>⊞</button>
                <button className={viewMode === "list" ? "active" : ""} onClick={() => setViewMode("list")}>☰</button>
              </div>
            </div>

            {/* Sport filter pills */}
            <div className="athlete-sport-filters">
              {sports.map((sport) => (
                <button
                  key={sport}
                  className={`athlete-sport-btn ${state.filterSport === sport ? "active" : ""}`}
                  onClick={() => dispatch({ type: "SET_FILTER_SPORT", sport })}
                >
                  {sport === "semua" ? "🏅 Semua" : sport}
                </button>
              ))}
            </div>

            {/* Status filter */}
            <div className="athlete-status-filters">
              {STATUS_FILTERS.map((sf) => (
                <button
                  key={sf.value}
                  className={`athlete-status-btn ${state.filterStatus === sf.value ? "active" : ""}`}
                  onClick={() => dispatch({ type: "SET_FILTER_STATUS", status: sf.value })}
                >
                  {sf.label}
                  <span>{
                    sf.value === "semua" ? state.athletes.length
                    : sf.value === "pelatnas" ? state.athletes.filter((a) => a.pelatnas).length
                    : sf.value === "verified" ? state.athletes.filter((a) => a.verified).length
                    : state.athletes.filter((a) => a.status === sf.value).length
                  }</span>
                </button>
              ))}
            </div>

            {/* Results */}
            <p className="athlete-results-info">
              Menampilkan <b>{athletes.length}</b> atlet
              {state.searchQuery && ` · pencarian "${state.searchQuery}"`}
            </p>

            {/* Grid / List */}
            {athletes.length === 0 ? (
              <div className="athlete-not-found">
                <span>🏃</span>
                <p>Tidak ada atlet yang ditemukan.</p>
                <button className="btn-outline" onClick={() => {
                  dispatch({ type: "SET_SEARCH", query: "" });
                  dispatch({ type: "SET_FILTER_SPORT", sport: "semua" });
                  dispatch({ type: "SET_FILTER_STATUS", status: "semua" });
                }}>Reset Filter</button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="athlete-grid">
                {athletes.map((a) => (
                  <AthleteCard key={a.id} athlete={a} onOpen={setSelectedAthlete} />
                ))}
              </div>
            ) : (
              <div className="athlete-list-view">
                {athletes.map((a) => (
                  <div className="athlete-list-row" key={a.id} onClick={() => setSelectedAthlete(a)}>
                    <span className="alr__rank">#{a.worldRank}</span>
                    <img src={a.photo} alt={a.name} className="alr__photo" />
                    <div className="alr__info">
                      <span className="alr__name">{a.name}</span>
                      <span className="alr__meta">{a.sportIcon} {a.sport} · {a.discipline} · {a.province}</span>
                    </div>
                    <div className="alr__stats">
                      <span className="alr__stat"><b>{a.stats.winRate}%</b><small>Win Rate</small></span>
                      <span className="alr__stat"><b>{a.stats.titlesWon}</b><small>Gelar</small></span>
                    </div>
                    <div className="alr__badges">
                      {a.badges?.slice(0,3).map((b) => (
                        <span key={b} title={badgeTypes[b]?.label}>{badgeTypes[b]?.icon}</span>
                      ))}
                    </div>
                    {a.verified && <span className="alr__verified">✓</span>}
                    <span className="alr__arrow">→</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ══ RANKING TAB ══════════════════════════════════════ */}
        {activeTab === "ranking" && (
          <div className="athlete-ranking">
            <div className="athlete-ranking__table">
              <div className="athlete-ranking__thead">
                <span>Rank</span><span>Atlet</span><span>Cabor</span>
                <span>Win Rate</span><span>Gelar</span><span>Poin</span>
              </div>
              {[...state.athletes].sort((a,b) => a.worldRank - b.worldRank).map((a) => (
                <div
                  className={`athlete-ranking__row ${a.worldRank <= 3 ? "athlete-ranking__row--top" : ""}`}
                  key={a.id}
                  onClick={() => setSelectedAthlete(a)}
                >
                  <span className="atkr__rank">
                    {a.worldRank === 1 ? "🥇" : a.worldRank === 2 ? "🥈" : a.worldRank === 3 ? "🥉" : `#${a.worldRank}`}
                  </span>
                  <div className="atkr__athlete">
                    <img src={a.photo} alt={a.name} />
                    <div>
                      <span className="atkr__name">{a.name}</span>
                      <span className="atkr__nat">🇮🇩 {a.province}</span>
                    </div>
                    {a.verified && <span className="atkr__verified">✓</span>}
                  </div>
                  <span className="atkr__sport">{a.sportIcon} {a.discipline}</span>
                  <div className="atkr__winrate">
                    <div className="atkr__bar">
                      <div className="atkr__bar-fill" style={{ width: `${a.stats.winRate}%` }} />
                    </div>
                    <span>{a.stats.winRate}%</span>
                  </div>
                  <span className="atkr__titles">🏆 {a.stats.titlesWon}</span>
                  <span className="atkr__points">{a.stats.pointsEarned?.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ BADGES TAB ════════════════════════════════════════ */}
        {activeTab === "badges" && (
          <div className="athlete-badges-board">
            <p className="athlete-badges-desc">
              Papan badge menampilkan distribusi prestasi seluruh atlet KONI berdasarkan pencapaian yang telah diverifikasi.
            </p>
            <div className="athlete-badges-grid">
              {Object.entries(badgeTypes).map(([key, badge]) => {
                const holders = state.athletes.filter((a) => a.badges?.includes(key));
                return (
                  <div className="badge-board-card" key={key} style={{ "--badge-color": badge.color }}>
                    <div className="badge-board-card__icon">{badge.icon}</div>
                    <div className="badge-board-card__info">
                      <span className="badge-board-card__name">{badge.label}</span>
                      <span className={`badge-board-card__tier badge-board-card__tier--${badge.tier}`}>
                        {badge.tier.toUpperCase()}
                      </span>
                    </div>
                    <div className="badge-board-card__holders">
                      {holders.slice(0, 4).map((a) => (
                        <img
                          key={a.id} src={a.photo} alt={a.name}
                          className="badge-board-card__holder-img"
                          title={a.name}
                          onClick={() => setSelectedAthlete(a)}
                        />
                      ))}
                      {holders.length > 4 && (
                        <span className="badge-board-card__more">+{holders.length - 4}</span>
                      )}
                      {holders.length === 0 && (
                        <span className="badge-board-card__none">Belum ada</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ── MODALS ───────────────────────────────────────────── */}
      {selectedAthlete && (
        <AthleteProfile athlete={selectedAthlete} onClose={() => setSelectedAthlete(null)} />
      )}
      {showScouting && (
        <ScoutingPanel onClose={() => setShowScouting(false)} />
      )}
    </section>
  );
}
