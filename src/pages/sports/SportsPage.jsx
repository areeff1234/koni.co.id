import { useState } from "react";
import { useSports } from "../../context/SportsContext";
import { useFilteredSports, useSportsRanking } from "../../hooks/useSports";
import { sportsSummary } from "../../data/sportsData";
import SportCard   from "../../components/sports/SportCard";
import SportDetail from "../../components/sports/SportDetail";
import "./SportsPage.css";

const SORT_OPTIONS = [
  { value: "medals",    label: "Total Medali" },
  { value: "athletes",  label: "Jumlah Atlet" },
  { value: "name",      label: "Nama A–Z" },
  { value: "worldRank", label: "Top 10 Dunia" },
];

export default function SportsPage() {
  const { state, dispatch } = useSports();
  const filteredSports = useFilteredSports();
  const rankingSports  = useSportsRanking();

  const [selectedSport, setSelectedSport] = useState(null);
  const [activeTab, setActiveTab] = useState("list"); // list | ranking

  return (
    <section className="sports-page" id="cabor-manajemen">
      <div className="container">

        {/* ── HEADER ──────────────────────────────── */}
        <div className="sports-page__header">
          <div>
            <p className="section-label">Federasi & Cabor</p>
            <h2 className="section-title">Manajemen <span>Cabang Olahraga</span></h2>
          </div>
        </div>

        {/* ── SUMMARY STATS ───────────────────────── */}
        <div className="sports-summary">
          {[
            { label: "Total Cabor",         val: sportsSummary.totalCabor,                   icon: "🏅", color: "#E63946" },
            { label: "Cabor Aktif",         val: sportsSummary.activeCabor,                  icon: "✅", color: "#4ade80" },
            { label: "Afiliasi Int'l",      val: sportsSummary.internationalAffiliations,     icon: "🌍", color: "#2A9D8F" },
            { label: "Total Pelatih",       val: sportsSummary.totalCoaches.toLocaleString(), icon: "💪", color: "#F4A228" },
          ].map((s) => (
            <div className="sports-summary__card" key={s.label} style={{ "--acc": s.color }}>
              <span className="sports-summary__icon">{s.icon}</span>
              <span className="sports-summary__val">{s.val}</span>
              <span className="sports-summary__lbl">{s.label}</span>
            </div>
          ))}
        </div>

        {/* ── TABS ────────────────────────────────── */}
        <div className="sports-page__tabs">
          {[
            { id: "list",    label: "📋 Daftar Cabor" },
            { id: "ranking", label: "🏆 Ranking Cabor" },
          ].map((t) => (
            <button
              key={t.id}
              className={`sports-page__tab ${activeTab === t.id ? "active" : ""}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ══ LIST TAB ══════════════════════════════ */}
        {activeTab === "list" && (
          <div className="sports-list">

            {/* Controls */}
            <div className="sports-list__controls">
              <div className="sports-search">
                <span>🔍</span>
                <input
                  placeholder="Cari cabang olahraga, federasi..."
                  value={state.searchQuery}
                  onChange={(e) => dispatch({ type: "SET_SEARCH", query: e.target.value })}
                />
                {state.searchQuery && (
                  <button onClick={() => dispatch({ type: "SET_SEARCH", query: "" })}>✕</button>
                )}
              </div>
              <select
                className="sports-select"
                value={state.sortBy}
                onChange={(e) => dispatch({ type: "SET_SORT", sortBy: e.target.value })}
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <p className="sports-results-info">
              Menampilkan <b>{filteredSports.length}</b> cabang olahraga
              {state.searchQuery && ` · "${state.searchQuery}"`}
            </p>

            {/* Cards grid */}
            {filteredSports.length === 0 ? (
              <div className="sports-not-found">
                <span>🏅</span>
                <p>Cabang olahraga tidak ditemukan.</p>
                <button className="btn-outline" onClick={() => dispatch({ type: "SET_SEARCH", query: "" })}>
                  Reset Pencarian
                </button>
              </div>
            ) : (
              <div className="sports-grid">
                {filteredSports.map((sport, i) => (
                  <SportCard
                    key={sport.id}
                    sport={sport}
                    rank={i + 1}
                    onOpen={setSelectedSport}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ══ RANKING TAB ═══════════════════════════ */}
        {activeTab === "ranking" && (
          <div className="sports-ranking">
            <div className="sports-ranking__table">
              {/* Header */}
              <div className="sports-ranking__thead">
                <span>Rank</span>
                <span>Cabang Olahraga</span>
                <span>Olimpiade</span>
                <span>Asian Games</span>
                <span>SEA Games</span>
                <span>Total Medali</span>
                <span>Atlet</span>
              </div>

              {rankingSports.map((s, i) => (
                <div
                  className={`sports-ranking__row ${i < 3 ? "sports-ranking__row--top" : ""}`}
                  key={s.id}
                  onClick={() => setSelectedSport(s)}
                  style={{ "--cabor-color": s.color }}
                >
                  <span className="sr__rank">
                    {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`}
                  </span>

                  <div className="sr__sport">
                    <div className="sr__sport-icon">{s.icon}</div>
                    <div>
                      <span className="sr__sport-name">{s.name}</span>
                      <span className="sr__sport-fed">{s.federation.split("(")[1]?.replace(")", "") || ""}</span>
                    </div>
                  </div>

                  <span className="sr__medal sr__medal--olimpiade">
                    🥇 {s.stats.medalsOlimpiade}
                  </span>
                  <span className="sr__medal sr__medal--asian">
                    🌏 {s.stats.medalsAsianGames}
                  </span>
                  <span className="sr__medal sr__medal--sea">
                    🌊 {s.stats.medalsSEAGames}
                  </span>

                  <div className="sr__total">
                    <div className="sr__total-bar">
                      <div
                        className="sr__total-fill"
                        style={{
                          width: `${(s.totalMedals / rankingSports[0].totalMedals) * 100}%`,
                          background: s.color,
                        }}
                      />
                    </div>
                    <span className="sr__total-val">{s.totalMedals}</span>
                  </div>

                  <span className="sr__athletes">
                    👥 {s.stats.totalAthletes.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── DETAIL MODAL ────────────────────────── */}
      {selectedSport && (
        <SportDetail
          sport={selectedSport}
          onClose={() => setSelectedSport(null)}
        />
      )}
    </section>
  );
}
