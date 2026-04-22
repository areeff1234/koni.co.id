import "./SportCard.css";

export default function SportCard({ sport, rank, onOpen }) {
  const totalMedals = sport.stats.medalsOlimpiade + sport.stats.medalsAsianGames + sport.stats.medalsSEAGames;
  const winTotal    = sport.monthlyPerformance?.reduce((s, m) => s + m.win, 0) || 0;
  const loseTotal   = sport.monthlyPerformance?.reduce((s, m) => s + m.lose, 0) || 0;
  const winRate     = winTotal + loseTotal > 0 ? Math.round((winTotal / (winTotal + loseTotal)) * 100) : 0;

  return (
    <article
      className="sport-card"
      style={{ "--cabor-color": sport.color, "--cabor-color-sec": sport.colorSecondary }}
      onClick={() => onOpen?.(sport)}
    >
      {/* Rank */}
      <div className="sport-card__rank">
        <span className="sport-card__rank-num">{rank <= 3 ? ["🥇","🥈","🥉"][rank-1] : `#${rank}`}</span>
      </div>

      {/* Cover image */}
      <div className="sport-card__cover">
        <img src={sport.thumbImage} alt={sport.name} loading="lazy" />
        <div className="sport-card__cover-overlay" />
        <div className="sport-card__cover-gradient" />
      </div>

      {/* Icon badge */}
      <div className="sport-card__icon-badge">
        <span>{sport.icon}</span>
      </div>

      {/* Body */}
      <div className="sport-card__body">
        <span className="sport-card__federation">{sport.federation.split("(")[0].trim()}</span>
        <h3 className="sport-card__name">{sport.name}</h3>

        {/* Mini stats bar */}
        <div className="sport-card__stats">
          <div className="sport-card__stat">
            <span className="sport-card__stat-val">{sport.stats.totalAthletes.toLocaleString()}</span>
            <span className="sport-card__stat-lbl">Atlet</span>
          </div>
          <div className="sport-card__stat-divider" />
          <div className="sport-card__stat">
            <span className="sport-card__stat-val">{totalMedals}</span>
            <span className="sport-card__stat-lbl">Medali</span>
          </div>
          <div className="sport-card__stat-divider" />
          <div className="sport-card__stat">
            <span className="sport-card__stat-val">{winRate}%</span>
            <span className="sport-card__stat-lbl">Win Rate</span>
          </div>
        </div>

        {/* Mini perf chart */}
        <div className="sport-card__minichart">
          {sport.monthlyPerformance?.map((m, i) => {
            const total = m.win + m.lose;
            const h = total > 0 ? Math.round((m.win / total) * 100) : 0;
            return (
              <div key={i} className="sport-card__minibar-wrap" title={`${m.month}: ${m.win}M ${m.lose}K`}>
                <div className="sport-card__minibar-track">
                  <div className="sport-card__minibar-fill" style={{ height: `${h}%` }} />
                </div>
                <span className="sport-card__minibar-label">{m.month}</span>
              </div>
            );
          })}
        </div>

        <div className="sport-card__footer">
          <span className="sport-card__disciplines">
            {sport.disciplines.length} disiplin
          </span>
          <span className="sport-card__cta">Detail →</span>
        </div>
      </div>
    </article>
  );
}
