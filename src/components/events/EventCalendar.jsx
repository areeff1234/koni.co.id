import { useState } from "react";
import { calendarEvents } from "../../data/eventData";
import "./EventCalendar.css";

const MONTHS = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const DAYS   = ["Min","Sen","Sel","Rab","Kam","Jum","Sab"];

export default function EventCalendar({ onSelectEvent }) {
  const today = new Date();
  const [viewYear,  setViewYear]  = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth()); // 0-based

  const firstDay    = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => { if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y-1); } else setViewMonth(m => m-1); };
  const nextMonth = () => { if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y+1); } else setViewMonth(m => m+1); };

  // Build event map: "YYYY-MM-DD" → events[]
  const eventMap = {};
  calendarEvents.forEach(ev => {
    if (!eventMap[ev.date]) eventMap[ev.date] = [];
    eventMap[ev.date].push(ev);
  });

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="ev-cal">
      {/* Header */}
      <div className="ev-cal__header">
        <button className="ev-cal__nav" onClick={prevMonth}>‹</button>
        <h3 className="ev-cal__title">{MONTHS[viewMonth]} {viewYear}</h3>
        <button className="ev-cal__nav" onClick={nextMonth}>›</button>
      </div>

      {/* Day labels */}
      <div className="ev-cal__days-header">
        {DAYS.map(d => <span key={d} className="ev-cal__day-label">{d}</span>)}
      </div>

      {/* Grid */}
      <div className="ev-cal__grid">
        {cells.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} className="ev-cal__cell ev-cal__cell--empty" />;
          const dateStr = `${viewYear}-${String(viewMonth+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
          const dayEvents = eventMap[dateStr] || [];
          const isToday   = day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
          return (
            <div
              key={day}
              className={`ev-cal__cell ${isToday ? "ev-cal__cell--today" : ""} ${dayEvents.length > 0 ? "ev-cal__cell--has-events" : ""}`}
            >
              <span className="ev-cal__day-num">{day}</span>
              <div className="ev-cal__cell-events">
                {dayEvents.slice(0, 2).map(ev => (
                  <div
                    key={ev.id}
                    className="ev-cal__event-dot"
                    style={{ background: ev.color, borderColor: `${ev.color}60` }}
                    title={ev.name}
                    onClick={() => onSelectEvent?.(ev)}
                  >
                    <span>{ev.name.length > 14 ? ev.name.slice(0,14)+"…" : ev.name}</span>
                  </div>
                ))}
                {dayEvents.length > 2 && (
                  <span className="ev-cal__more">+{dayEvents.length - 2}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="ev-cal__legend">
        {[
          { color: "#E63946", label: "Berlangsung" },
          { color: "#6C63FF", label: "Akan Datang" },
          { color: "#4ade80", label: "Selesai" },
        ].map(({ color, label }) => (
          <div className="ev-cal__legend-item" key={label}>
            <div className="ev-cal__legend-dot" style={{ background: color }} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
