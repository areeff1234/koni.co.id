import { featuredAthletes } from "../../data/mockData";
import "./FeaturedAthletes.css";

export default function FeaturedAthletes() {
  return (
    <section className="athletes" id="atlet">
      <div className="athletes__bg-text" aria-hidden="true">ATLET</div>
      <div className="container">
        <div className="athletes__header">
          <div>
            <p className="section-label">Kebanggaan Bangsa</p>
            <h2 className="section-title">Atlet <span>Nasional</span></h2>
          </div>
          <a href="#" className="btn-outline">Semua Atlet →</a>
        </div>

        <div className="athletes__grid">
          {featuredAthletes.map((athlete, i) => (
            <article className="athlete-card" key={athlete.id} style={{ "--i": i }}>
              <div className="athlete-card__img-wrap">
                <img src={athlete.image} alt={athlete.name} />
                <div className="athlete-card__overlay" />
                <span className="athlete-card__flag">{athlete.flag}</span>
              </div>
              <div className="athlete-card__body">
                <p className="athlete-card__sport">{athlete.sport}</p>
                <h3 className="athlete-card__name">{athlete.name}</h3>
                <div className="athlete-card__badges">
                  <span className="athlete-card__badge athlete-card__badge--rank">
                    🏆 {athlete.rank}
                  </span>
                  <span className="athlete-card__badge athlete-card__badge--medal">
                    🥇 {athlete.medals}
                  </span>
                </div>
                <a href="#" className="athlete-card__link">Profil Lengkap →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
