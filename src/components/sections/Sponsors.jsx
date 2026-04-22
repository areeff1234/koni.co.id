import { sponsors } from "../../data/mockData";
import "./Sponsors.css";

export default function Sponsors() {
  const platinum = sponsors.filter((s) => s.tier === "platinum");
  const gold = sponsors.filter((s) => s.tier === "gold");
  const silver = sponsors.filter((s) => s.tier === "silver");

  return (
    <section className="sponsors" id="sponsor">
      <div className="container">
        <div className="sponsors__header">
          <p className="section-label">Mitra Resmi</p>
          <h2 className="section-title">Sponsor <span>&</span> Partner</h2>
          <p className="sponsors__desc">
            Bersama mitra terpercaya, KONI terus mendorong kemajuan olahraga nasional Indonesia.
          </p>
        </div>

        {/* Platinum */}
        <div className="sponsors__tier">
          <span className="sponsors__tier-label sponsors__tier-label--platinum">🏆 Platinum</span>
          <div className="sponsors__logos sponsors__logos--platinum">
            {platinum.map((s) => (
              <div className="sponsor-badge sponsor-badge--platinum" key={s.name}>
                <span className="sponsor-badge__text">{s.logo}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gold */}
        <div className="sponsors__tier">
          <span className="sponsors__tier-label sponsors__tier-label--gold">🥇 Gold</span>
          <div className="sponsors__logos">
            {gold.map((s) => (
              <div className="sponsor-badge sponsor-badge--gold" key={s.name}>
                <span className="sponsor-badge__text">{s.logo}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Silver */}
        <div className="sponsors__tier">
          <span className="sponsors__tier-label sponsors__tier-label--silver">🥈 Silver</span>
          <div className="sponsors__logos">
            {silver.map((s) => (
              <div className="sponsor-badge sponsor-badge--silver" key={s.name}>
                <span className="sponsor-badge__text">{s.logo}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="sponsors__cta">
          <p>Tertarik menjadi mitra resmi KONI?</p>
          <a href="#cta" className="btn-primary">Hubungi Kami →</a>
        </div>
      </div>
    </section>
  );
}
