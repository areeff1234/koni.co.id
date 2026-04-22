import { badgeTypes } from "../../data/athleteData";
import "./AthleteCard.css";

const tierColor = { legendary: "#FFD700", epic: "#a855f7", rare: "#3b82f6", common: "#4ade80" };

export default function AthleteCard({ athlete, onOpen }) {
  const topBadges = athlete.badges?.slice(0, 3).map((b) => badgeTypes[b]).filter(Boolean);

  return (
    <article className="athlete-card" onClick={() => onOpen?.(athlete)}>
      {/* Rank badge */}
      <div className="athlete-card__rank">
        <span className="athlete-card__rank-label">RANK</span>
        <span className="athlete-card__rank-num">#{athlete.worldRank}</span>
      </div>

      {/* Verified */}
      {athlete.verified && <span className="athlete-card__verified" title="Terverifikasi KONI">✓</span>}

      {/* Photo */}
      <div className="athlete-card__photo-wrap">
        <img src={athlete.photo} alt={athlete.name} loading="lazy" />
        <div className="athlete-card__photo-overlay" />
        {athlete.pelatnas && <span className="athlete-card__pelatnas">PELATNAS</span>}
      </div>

      {/* Info */}
      <div className="athlete-card__info">
        <span className="athlete-card__sport">
          {athlete.sportIcon} {athlete.sport}
        </span>
        <h3 className="athlete-card__name">{athlete.name}</h3>
        <span className="athlete-card__discipline">{athlete.discipline}</span>

        {/* Stats row */}
        <div className="athlete-card__stats">
          <div className="athlete-card__stat">
            <span className="athlete-card__stat-val">{athlete.stats.wins}</span>
            <span className="athlete-card__stat-lbl">Menang</span>
          </div>
          <div className="athlete-card__stat-sep" />
          <div className="athlete-card__stat">
            <span className="athlete-card__stat-val">{athlete.stats.winRate}%</span>
            <span className="athlete-card__stat-lbl">Win Rate</span>
          </div>
          <div className="athlete-card__stat-sep" />
          <div className="athlete-card__stat">
            <span className="athlete-card__stat-val">{athlete.stats.titlesWon}</span>
            <span className="athlete-card__stat-lbl">Gelar</span>
          </div>
        </div>

        {/* Badges */}
        {topBadges?.length > 0 && (
          <div className="athlete-card__badges">
            {topBadges.map((badge) => (
              <span
                key={badge.label}
                className={`athlete-card__badge athlete-card__badge--${badge.tier}`}
                style={{ "--badge-color": badge.color }}
                title={badge.label}
              >
                {badge.icon}
              </span>
            ))}
            {athlete.badges.length > 3 && (
              <span className="athlete-card__badge-more">+{athlete.badges.length - 3}</span>
            )}
          </div>
        )}

        <div className="athlete-card__footer">
          <span className="athlete-card__province">📍 {athlete.province}</span>
          <span className="athlete-card__link">Profil →</span>
        </div>
      </div>
    </article>
  );
}
