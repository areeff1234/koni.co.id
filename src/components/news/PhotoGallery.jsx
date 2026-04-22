import { useState } from "react";
import { photoGallery } from "../../data/newsData";
import "./PhotoGallery.css";

export default function PhotoGallery() {
  const [lightbox, setLightbox] = useState(null);
  const [filter, setFilter] = useState("Semua");

  const categories = ["Semua", ...new Set(photoGallery.map((p) => p.category))];
  const filtered = filter === "Semua" ? photoGallery : photoGallery.filter((p) => p.category === filter);

  const navigate = (dir) => {
    const idx = filtered.findIndex((p) => p.id === lightbox.id);
    const next = (idx + dir + filtered.length) % filtered.length;
    setLightbox(filtered[next]);
  };

  return (
    <section className="gallery" id="galeri">
      <div className="container">
        <div className="gallery__header">
          <div>
            <p className="section-label">Media Visual</p>
            <h2 className="section-title">Galeri <span>Foto</span></h2>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="gallery__filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`gallery__filter-btn ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="gallery__grid">
          {filtered.map((photo, i) => (
            <div
              key={photo.id}
              className={`gallery__item ${i === 0 ? "gallery__item--large" : ""}`}
              onClick={() => setLightbox(photo)}
              style={{ "--i": i }}
            >
              <img src={photo.thumb} alt={photo.title} loading="lazy" />
              <div className="gallery__item-overlay">
                <div className="gallery__item-info">
                  <span className="gallery__item-cat">{photo.category}</span>
                  <p className="gallery__item-title">{photo.title}</p>
                  <span className="gallery__item-event">{photo.event}</span>
                </div>
                <span className="gallery__item-zoom">🔍</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="gallery__lightbox" onClick={() => setLightbox(null)}>
          <button className="gallery__lb-close" onClick={() => setLightbox(null)}>✕</button>
          <button className="gallery__lb-nav gallery__lb-nav--prev" onClick={(e) => { e.stopPropagation(); navigate(-1); }}>‹</button>

          <div className="gallery__lb-content" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.image} alt={lightbox.title} />
            <div className="gallery__lb-info">
              <span className="gallery__lb-cat">{lightbox.category}</span>
              <h3 className="gallery__lb-title">{lightbox.title}</h3>
              <span className="gallery__lb-event">📅 {lightbox.event} · {lightbox.date}</span>
            </div>
          </div>

          <button className="gallery__lb-nav gallery__lb-nav--next" onClick={(e) => { e.stopPropagation(); navigate(1); }}>›</button>
        </div>
      )}
    </section>
  );
}
