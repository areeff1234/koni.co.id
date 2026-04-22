import { useState, useEffect } from "react";
import { heroSlides } from "../../data/mockData";
import "./HeroBanner.css";

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => goTo((current + 1) % heroSlides.length), 5500);
    return () => clearInterval(timer);
  }, [current]);

  const goTo = (idx) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => { setCurrent(idx); setAnimating(false); }, 400);
  };

  const slide = heroSlides[current];

  return (
    <section className="hero" id="hero">
      {/* Background Images */}
      {heroSlides.map((s, i) => (
        <div
          key={s.id}
          className={`hero__bg ${i === current ? "hero__bg--active" : ""}`}
          style={{ backgroundImage: `url(${s.image})` }}
        />
      ))}

      {/* Overlay */}
      <div className="hero__overlay" />
      <div className="hero__overlay-diagonal" />

      {/* Content */}
      <div className={`hero__content container ${animating ? "hero__content--exit" : "hero__content--enter"}`}>
        <span className="hero__tag">
          <span className="hero__tag-dot" />
          {slide.tag}
        </span>
        <h1 className="hero__title">{slide.title}</h1>
        <p className="hero__subtitle">{slide.subtitle}</p>
        <div className="hero__actions">
          <a href="#" className="btn-primary">
            {slide.cta} <span>→</span>
          </a>
          <a href="#jadwal" className="btn-outline">Jadwal Hari Ini</a>
        </div>
      </div>

      {/* Slide Numbers */}
      <div className="hero__dots">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            className={`hero__dot ${i === current ? "hero__dot--active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="hero__counter">
        <span className="hero__counter-current">{String(current + 1).padStart(2, "0")}</span>
        <span className="hero__counter-sep">/</span>
        <span className="hero__counter-total">{String(heroSlides.length).padStart(2, "0")}</span>
      </div>

      {/* Scroll hint */}
      <div className="hero__scroll-hint">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>

      {/* Stats Bar */}
      <div className="hero__stats-bar">
        <div className="container">
          <div className="hero__stats-inner">
            {[
              { value: "72", label: "Cabang Olahraga" },
              { value: "45K+", label: "Atlet Aktif" },
              { value: "1.2K", label: "Medali Internasional" },
              { value: "38", label: "Event Aktif 2025" },
            ].map((stat) => (
              <div className="hero__stat" key={stat.label}>
                <span className="hero__stat-value">{stat.value}</span>
                <span className="hero__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
