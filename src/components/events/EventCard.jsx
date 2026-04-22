import { eventStatusConfig } from "../../data/eventData";
import "./EventCard.css";

export default function EventCard({ event, onOpen }) {
  const cfg    = eventStatusConfig[event.status] || eventStatusConfig.upcoming;
  const start  = new Date(event.startDate);
  const end    = new Date(event.endDate);
  const ticketPct = event.stats.maxTickets > 0
    ? Math.round((event.stats.registeredTickets / event.stats.maxTickets) * 100)
    : 0;

  const fmtDate = (d) => d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

  return (
    <article
      className={`event-card event-card--${event.status}`}
      style={{ "--ev-color": event.color }}
      onClick={() => onOpen?.(event)}
    >
      {/* Cover */}
      <div className="event-card__cover">
        <img src={event.thumbImage} alt={event.name} loading="lazy" />
        <div className="event-card__cover-gradient" />

        {/* Status pill */}
        <span
          className="event-card__status"
          style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}40` }}
        >
          {event.status === "ongoing" && <span className="ev-live-dot" />}
          {cfg.label}
        </span>

        {event.featured && (
          <span className="event-card__featured">⭐ Featured</span>
        )}
      </div>

      {/* Body */}
      <div className="event-card__body">
        <div className="event-card__sport">
          <span>{event.sportIcon}</span>
          <span>{event.sport}</span>
          <span className="event-card__category-dot">·</span>
          <span>{event.category}</span>
        </div>

        <h3 className="event-card__name">{event.name}</h3>

        <div className="event-card__meta">
          <span>📅 {fmtDate(start)} – {fmtDate(end)}</span>
          <span>📍 {event.venue}, {event.city}</span>
        </div>

        {/* Stats row */}
        <div className="event-card__stats">
          <div className="event-card__stat">
            <span className="event-card__stat-val">{event.stats.totalParticipants || "–"}</span>
            <span className="event-card__stat-lbl">Peserta</span>
          </div>
          <div className="event-card__stat-sep" />
          <div className="event-card__stat">
            <span className="event-card__stat-val">{event.stats.matchesCompleted}/{event.stats.totalMatches || "–"}</span>
            <span className="event-card__stat-lbl">Partai</span>
          </div>
          <div className="event-card__stat-sep" />
          <div className="event-card__stat">
            <span className="event-card__stat-val">{event.prize || "–"}</span>
            <span className="event-card__stat-lbl">Hadiah</span>
          </div>
        </div>

        {/* Ticket bar */}
        {event.stats.maxTickets > 0 && (
          <div className="event-card__ticket-bar">
            <div className="event-card__ticket-label">
              <span>🎟 Tiket</span>
              <span>{ticketPct}% terjual</span>
            </div>
            <div className="event-card__ticket-track">
              <div
                className="event-card__ticket-fill"
                style={{ width: `${ticketPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="event-card__footer">
          <span className="event-card__organizer">🏛 {event.organizer}</span>
          <span className="event-card__cta">Detail →</span>
        </div>
      </div>
    </article>
  );
}
