import { sportsRanking } from "../../data/mockData";
import "./SportsRanking.css";

export default function SportsRanking() {
  return (
    <section className="ranking" id="ranking">
      <div className="container">
        <div className="ranking__header">
          <div>
            <p className="section-label">Performa</p>
            <h2 className="section-title">Ranking <span>Cabor</span></h2>
          </div>
          <a href="#" className="btn-outline">Lihat Semua →</a>
        </div>

        <div className="ranking__table">
          <div className="ranking__thead">
            <span>#</span>
            <span>Cabang Olahraga</span>
            <span>Total Medali</span>
            <span>Atlet Aktif</span>
            <span>Tren</span>
          </div>

          {sportsRanking.map((item) => (
            <div
              className={`ranking__row ${item.rank === 1 ? "ranking__row--top" : ""}`}
              key={item.rank}
            >
              <span className="ranking__rank">
                {item.rank === 1 ? "🥇" : item.rank === 2 ? "🥈" : item.rank === 3 ? "🥉" : `#${item.rank}`}
              </span>
              <div className="ranking__sport">
                <span className="ranking__sport-icon">{item.icon}</span>
                <span className="ranking__sport-name">{item.name}</span>
              </div>
              <div className="ranking__medals">
                <div
                  className="ranking__medals-bar"
                  style={{ "--bar-w": `${(item.medals / 142) * 100}%` }}
                />
                <span>{item.medals}</span>
              </div>
              <span className="ranking__athletes">{item.athletes.toLocaleString()}</span>
              <span className={`ranking__trend ranking__trend--${item.trend}`}>
                {item.trend === "up" ? "↑" : item.trend === "down" ? "↓" : "→"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
