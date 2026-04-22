import { todayMatches } from "../../data/mockData";
import "./TodayMatches.css";

export default function TodayMatches() {
  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <section className="matches" id="jadwal">
      <div className="container">
        <div className="matches__header">
          <div>
            <p className="section-label">Live & Upcoming</p>
            <h2 className="section-title">Jadwal <span>Hari Ini</span></h2>
            <p className="matches__date">{today}</p>
          </div>
          <a href="#" className="btn-outline">Jadwal Lengkap →</a>
        </div>

        <div className="matches__list">
          {todayMatches.map((match) => (
            <div className={`match-card ${match.status === "live" ? "match-card--live" : ""}`} key={match.id}>
              {match.status === "live" && (
                <div className="match-card__live-tag">
                  <span className="match-card__live-dot" /> LIVE
                </div>
              )}

              <div className="match-card__sport">
                <span className="match-card__sport-icon">{match.icon}</span>
                <div>
                  <span className="match-card__sport-name">{match.sport}</span>
                  <span className="match-card__event">{match.event}</span>
                </div>
              </div>

              <div className="match-card__teams">
                <span className="match-card__team">{match.teamA}</span>
                <div className="match-card__score-wrap">
                  {match.status === "live" ? (
                    <span className="match-card__score">
                      {match.scoreA} <span className="match-card__score-sep">:</span> {match.scoreB}
                    </span>
                  ) : (
                    <span className="match-card__vs">VS</span>
                  )}
                </div>
                <span className="match-card__team match-card__team--right">{match.teamB}</span>
              </div>

              <div className="match-card__info">
                <span className="match-card__time">🕐 {match.time}</span>
                <span className="match-card__venue">📍 {match.venue}</span>
              </div>

              <a href="#" className="match-card__btn">
                {match.status === "live" ? "Tonton Live" : "Reminder"}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
