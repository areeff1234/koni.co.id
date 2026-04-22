import { useState } from "react";
import { useEvent } from "../../context/EventContext";
import { useFilteredEvents, useLiveEvents, useAllLiveMatches } from "../../hooks/useEvent";
import { eventCategories, eventStatusConfig, eventSummary } from "../../data/eventData";
import EventCard        from "../../components/events/EventCard";
import EventDetail      from "../../components/events/EventDetail";
import EventCalendar    from "../../components/events/EventCalendar";
import AdminEventPanel  from "../../components/events/AdminEventPanel";
import "./EventsPage.css";

const SORT_OPTIONS = [
  { value: "date",         label: "Tanggal Terdekat" },
  { value: "name",         label: "Nama A–Z" },
  { value: "participants", label: "Peserta Terbanyak" },
];

export default function EventsPage() {
  const { state, dispatch } = useEvent();
  const filtered   = useFilteredEvents();
  const liveEvents = useLiveEvents();
  const liveMatches = useAllLiveMatches();

  const [selectedEvent, setSelectedEvent]   = useState(null);
  const [showAdmin, setShowAdmin]           = useState(false);
  const [activeTab, setActiveTab]           = useState("list"); // list | calendar

  const fmtDate = d => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

  return (
    <section className="events-page" id="events">
      <div className="container">

        {/* ── HEADER ──────────────────────────────── */}
        <div className="events-page__header">
          <div>
            <p className="section-label">Kompetisi & Pertandingan</p>
            <h2 className="section-title">Manajemen <span>Event</span></h2>
          </div>
          <button className="events-page__admin-btn" onClick={() => setShowAdmin(true)}>
            ⚙️ Admin Event
          </button>
        </div>

        {/* ── LIVE ALERT ──────────────────────────── */}
        {liveMatches.length > 0 && (
          <div className="events-live-strip">
            <span className="events-live-strip__pill">
              <span className="ev-live-dot" /> LIVE SEKARANG
            </span>
            <div className="events-live-strip__matches">
              {liveMatches.map(m => (
                <div className="events-live-match" key={m.id}
                  style={{ borderColor: `${m.eventColor}50` }}
                  onClick={() => setSelectedEvent(state.events.find(e => e.id === m.eventId))}
                >
                  <span style={{ color: m.eventColor }}>{m.playerA}</span>
                  <span className="events-live-match__score">
                    {m.set1A !== null ? `${m.set1A}-${m.set1B}` : ""}
                    {m.set2A !== null ? `, ${m.set2A}-${m.set2B}` : ""}
                  </span>
                  <span style={{ color: m.eventColor }}>{m.playerB}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── SUMMARY CARDS ───────────────────────── */}
        <div className="events-summary">
          {[
            { label: "Total Event",     val: state.events.length,                            icon: "🏅", color: "#6C63FF" },
            { label: "Sedang Berjalan", val: liveEvents.length,                              icon: "🔴", color: "#E63946" },
            { label: "Akan Datang",     val: state.events.filter(e=>e.status==="upcoming").length, icon: "🔜", color: "#F4A228" },
            { label: "Selesai",         val: state.events.filter(e=>e.status==="completed").length, icon: "✅", color: "#4ade80" },
          ].map(s => (
            <div className="events-summary__card" key={s.label} style={{ "--acc": s.color }}>
              <span className="events-summary__icon">{s.icon}</span>
              <span className="events-summary__val">{s.val}</span>
              <span className="events-summary__lbl">{s.label}</span>
            </div>
          ))}
        </div>

        {/* ── TABS ────────────────────────────────── */}
        <div className="events-page__tabs">
          {[
            { id: "list",     label: "📋 Daftar Event" },
            { id: "calendar", label: "📅 Kalender" },
          ].map(t => (
            <button
              key={t.id}
              className={`events-page__tab ${activeTab === t.id ? "active" : ""}`}
              onClick={() => setActiveTab(t.id)}
            >{t.label}</button>
          ))}
        </div>

        {/* ══ LIST TAB ══════════════════════════════ */}
        {activeTab === "list" && (
          <div className="events-list">

            {/* Controls */}
            <div className="events-controls">
              <div className="events-search">
                <span>🔍</span>
                <input
                  placeholder="Cari event, venue, kota..."
                  value={state.searchQuery}
                  onChange={e => dispatch({ type: "SET_SEARCH", query: e.target.value })}
                />
                {state.searchQuery && (
                  <button onClick={() => dispatch({ type: "SET_SEARCH", query: "" })}>✕</button>
                )}
              </div>
              <select className="events-select" value={state.filterStatus}
                onChange={e => dispatch({ type: "SET_FILTER_STATUS", status: e.target.value })}>
                <option value="semua">Semua Status</option>
                {Object.entries(eventStatusConfig).map(([k, cfg]) => (
                  <option key={k} value={k}>{cfg.label}</option>
                ))}
              </select>
              <select className="events-select" value={state.sortBy}
                onChange={e => dispatch({ type: "SET_SORT", sortBy: e.target.value })}>
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            {/* Category pills */}
            <div className="events-cats">
              {eventCategories.map(cat => (
                <button
                  key={cat.id}
                  className={`events-cat-btn ${state.filterCategory === cat.id ? "active" : ""}`}
                  onClick={() => dispatch({ type: "SET_FILTER_CATEGORY", category: cat.id })}
                >
                  {cat.icon} {cat.label}
                  <span>{cat.id === "semua" ? state.events.length : state.events.filter(e => e.category === cat.id).length}</span>
                </button>
              ))}
            </div>

            <p className="events-results-info">
              <b>{filtered.length}</b> event ditemukan
              {state.searchQuery && ` · "${state.searchQuery}"`}
            </p>

            {/* Featured / Ongoing section */}
            {liveEvents.length > 0 && !state.searchQuery && state.filterStatus === "semua" && (
              <div className="events-featured-section">
                <h3 className="events-section-title">🔴 Sedang Berlangsung</h3>
                <div className="events-grid events-grid--featured">
                  {liveEvents.map(ev => (
                    <EventCard key={ev.id} event={ev} onOpen={setSelectedEvent} />
                  ))}
                </div>
              </div>
            )}

            {/* Main grid */}
            {filtered.filter(e => e.status !== "ongoing" || state.filterStatus !== "semua" || state.searchQuery).length > 0 && (
              <>
                {liveEvents.length > 0 && !state.searchQuery && state.filterStatus === "semua" && (
                  <h3 className="events-section-title" style={{ marginBottom: 16 }}>📋 Semua Event</h3>
                )}
                <div className="events-grid">
                  {filtered
                    .filter(e => !(e.status === "ongoing" && !state.searchQuery && state.filterStatus === "semua"))
                    .map(ev => <EventCard key={ev.id} event={ev} onOpen={setSelectedEvent} />)}
                </div>
              </>
            )}

            {filtered.length === 0 && (
              <div className="events-not-found">
                <span>🏅</span>
                <p>Tidak ada event yang ditemukan.</p>
                <button className="btn-outline" onClick={() => {
                  dispatch({ type: "SET_SEARCH", query: "" });
                  dispatch({ type: "SET_FILTER_STATUS", status: "semua" });
                  dispatch({ type: "SET_FILTER_CATEGORY", category: "semua" });
                }}>Reset Filter</button>
              </div>
            )}
          </div>
        )}

        {/* ══ CALENDAR TAB ══════════════════════════ */}
        {activeTab === "calendar" && (
          <div className="events-calendar-layout">
            <div className="events-calendar-main">
              <EventCalendar onSelectEvent={calEv => {
                const found = state.events.find(e => e.slug?.includes(calEv.name.toLowerCase().replace(/\s+/g,"-").replace(/[^a-z0-9-]/g,"")));
                if (found) setSelectedEvent(found);
              }} />
            </div>
            <div className="events-calendar-sidebar">
              <h4 className="events-sidebar-title">🗓️ Event Mendatang</h4>
              <div className="events-upcoming-list">
                {[...state.events]
                  .filter(e => e.status === "upcoming" || e.status === "ongoing")
                  .sort((a,b) => new Date(a.startDate) - new Date(b.startDate))
                  .slice(0, 6)
                  .map(ev => (
                    <div className="events-upcoming-item" key={ev.id}
                      style={{ "--ev-color": ev.color }}
                      onClick={() => setSelectedEvent(ev)}
                    >
                      <div className="events-upcoming-date">
                        <span className="events-upcoming-day">{new Date(ev.startDate).getDate()}</span>
                        <span className="events-upcoming-month">
                          {new Date(ev.startDate).toLocaleDateString("id-ID", { month: "short" })}
                        </span>
                      </div>
                      <div className="events-upcoming-info">
                        <span className="events-upcoming-sport">{ev.sportIcon} {ev.sport}</span>
                        <p className="events-upcoming-name">{ev.name}</p>
                        <span className="events-upcoming-venue">📍 {ev.city}</span>
                      </div>
                      <div className="events-upcoming-status-dot" />
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MODALS */}
      {selectedEvent && (
        <EventDetail event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
      {showAdmin && (
        <AdminEventPanel onClose={() => setShowAdmin(false)} />
      )}
    </section>
  );
}
