import { useState, useEffect } from "react";
import { videoHighlights, countdownEvents } from "../../data/mockData";
import "./VideoCountdown.css";

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const calc = () => {
      const diff = new Date(targetDate) - new Date();
      if (diff <= 0) return setTimeLeft({ d: 0, h: 0, m: 0, s: 0 });
      setTimeLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}

function CountdownItem({ event }) {
  const { d, h, m, s } = useCountdown(event.date);
  return (
    <div className="countdown-card" style={{ "--accent": event.color }}>
      <span className="countdown-card__icon">{event.icon}</span>
      <div className="countdown-card__info">
        <h4 className="countdown-card__name">{event.name}</h4>
        <p className="countdown-card__loc">📍 {event.location}</p>
      </div>
      <div className="countdown-card__timer">
        {[{ v: d, l: "Hari" }, { v: h, l: "Jam" }, { v: m, l: "Mnt" }, { v: s, l: "Dtk" }].map(({ v, l }) => (
          <div className="countdown-card__unit" key={l}>
            <span className="countdown-card__number">{String(v ?? 0).padStart(2, "0")}</span>
            <span className="countdown-card__label">{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function VideoCountdown() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section className="vid-countdown" id="video">
      <div className="container">
        <div className="vid-countdown__grid">

          {/* Videos */}
          <div className="vid-countdown__videos">
            <p className="section-label">Highlights</p>
            <h2 className="section-title">Video <span>Terbaik</span></h2>

            <div className="video-list">
              {videoHighlights.map((vid) => (
                <div className="video-item" key={vid.id} onClick={() => setActiveVideo(vid)}>
                  <div className="video-item__thumb">
                    <img
                      src={`https://img.youtube.com/vi/${vid.youtubeId}/mqdefault.jpg`}
                      alt={vid.title}
                    />
                    <button className="video-item__play" aria-label="Play">▶</button>
                    <span className="video-item__duration">{vid.duration}</span>
                  </div>
                  <div className="video-item__info">
                    <p className="video-item__title">{vid.title}</p>
                    <span className="video-item__views">👁 {vid.views} Tayangan</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Countdowns */}
          <div className="vid-countdown__countdowns">
            <p className="section-label">Hitung Mundur</p>
            <h2 className="section-title">Event <span>Besar</span></h2>

            <div className="countdown-list">
              {countdownEvents.map((ev) => (
                <CountdownItem key={ev.id} event={ev} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {activeVideo && (
        <div className="video-modal" onClick={() => setActiveVideo(null)}>
          <div className="video-modal__inner" onClick={(e) => e.stopPropagation()}>
            <button className="video-modal__close" onClick={() => setActiveVideo(null)}>✕</button>
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
              allow="autoplay; encrypted-media"
              allowFullScreen
              title={activeVideo.title}
            />
          </div>
        </div>
      )}
    </section>
  );
}
