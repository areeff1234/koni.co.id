import { sportsCategories } from "../../data/mockData";
import "./QuickNav.css";

export default function QuickNav() {
  return (
    <section className="quicknav" id="cabor">
      <div className="quicknav__bg" aria-hidden="true" />
      <div className="container">
        <div className="quicknav__header">
          <p className="section-label">Eksplorasi</p>
          <h2 className="section-title">Cabang <span>Olahraga</span></h2>
        </div>

        <div className="quicknav__grid">
          {sportsCategories.map((sport, i) => (
            <a
              href={`#${sport.slug}`}
              className="quicknav__card"
              key={sport.slug}
              style={{ "--i": i }}
            >
              <span className="quicknav__card-icon">{sport.icon}</span>
              <span className="quicknav__card-name">{sport.name}</span>
              <span className="quicknav__card-arrow">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
