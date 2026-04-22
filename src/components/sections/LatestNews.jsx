import { latestNews } from "../../data/mockData";
import "./LatestNews.css";

export default function LatestNews() {
  return (
    <section className="news" id="berita">
      <div className="container">
        <div className="news__header">
          <div>
            <p className="section-label">Terkini</p>
            <h2 className="section-title">Berita <span>Terbaru</span></h2>
          </div>
          <a href="#" className="btn-outline news__see-all">Semua Berita →</a>
        </div>

        <div className="news__grid">
          {/* Featured */}
          <article className="news__card news__card--featured">
            <div className="news__card-img">
              <img src={latestNews[0].image} alt={latestNews[0].title} />
              <span className="news__badge news__badge--hot">🔥 Hot</span>
              <span className="news__category">{latestNews[0].category}</span>
            </div>
            <div className="news__card-body">
              <h3 className="news__card-title">{latestNews[0].title}</h3>
              <p className="news__card-excerpt">{latestNews[0].excerpt}</p>
              <div className="news__card-meta">
                <span className="news__date">📅 {latestNews[0].date}</span>
                <a href="#" className="news__read-more">Baca →</a>
              </div>
            </div>
          </article>

          {/* Side list */}
          <div className="news__side">
            {latestNews.slice(1).map((item) => (
              <article className="news__card news__card--small" key={item.id}>
                <div className="news__card-img-small">
                  <img src={item.image} alt={item.title} />
                  <span className="news__category">{item.category}</span>
                </div>
                <div className="news__card-body">
                  <h3 className="news__card-title">{item.title}</h3>
                  <div className="news__card-meta">
                    <span className="news__date">📅 {item.date}</span>
                    <a href="#" className="news__read-more">Baca →</a>
                  </div>
                </div>
              </article>
            ))}

            {/* Extra CTA card */}
            <div className="news__cta-card">
              <p className="news__cta-text">Pantau terus perkembangan olahraga nasional</p>
              <a href="#" className="btn-primary">Newsletter KONI</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
