import { useNews } from "../../context/NewsContext";
import "./NewsCard.css";

export default function NewsCard({ article, size = "md", onOpen }) {
  const { dispatch } = useNews();

  const handleLike = (e) => {
    e.stopPropagation();
    dispatch({ type: "LIKE_NEWS", id: article.id });
  };

  const handleBookmark = (e) => {
    e.stopPropagation();
    dispatch({ type: "BOOKMARK_NEWS", id: article.id });
  };

  const handleShare = (e) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({ title: article.title, text: article.excerpt, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link disalin!");
    }
    dispatch({ type: "UPDATE_NEWS", id: article.id, updates: { shares: article.shares + 1 } });
  };

  return (
    <article
      className={`news-card news-card--${size} ${article.liveReport ? "news-card--live" : ""}`}
      onClick={() => onOpen?.(article)}
    >
      {/* Image */}
      <div className="news-card__img-wrap">
        <img src={article.imageMd || article.image} alt={article.title} loading="lazy" />
        <div className="news-card__img-overlay" />

        {/* Badges */}
        <div className="news-card__badges">
          {article.liveReport && (
            <span className="news-card__badge news-card__badge--live">
              <span className="live-dot" /> LIVE
            </span>
          )}
          {article.hot && !article.liveReport && (
            <span className="news-card__badge news-card__badge--hot">🔥 Hot</span>
          )}
          {article.featured && !article.liveReport && !article.hot && (
            <span className="news-card__badge news-card__badge--featured">⭐ Featured</span>
          )}
        </div>

        <span className="news-card__category">{article.category}</span>
      </div>

      {/* Body */}
      <div className="news-card__body">
        {/* Tags */}
        {size !== "sm" && article.tags?.length > 0 && (
          <div className="news-card__tags">
            {article.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="news-card__tag">#{tag}</span>
            ))}
          </div>
        )}

        <h3 className="news-card__title">{article.title}</h3>

        {size === "lg" && (
          <p className="news-card__excerpt">{article.excerpt}</p>
        )}

        {/* Meta */}
        <div className="news-card__meta">
          <div className="news-card__author">
            <img src={article.authorAvatar} alt={article.author} />
            <div>
              <span className="news-card__author-name">{article.author}</span>
              <span className="news-card__date">{article.dateFormatted}</span>
            </div>
          </div>
        </div>

        {/* Stats & Actions */}
        <div className="news-card__footer">
          <div className="news-card__stats">
            <span>👁 {article.views.toLocaleString()}</span>
            <span>💬 {article.comments}</span>
          </div>
          <div className="news-card__actions">
            <button
              className={`news-card__action-btn ${article.liked ? "active" : ""}`}
              onClick={handleLike}
              title="Suka"
            >
              {article.liked ? "❤️" : "🤍"} {article.likes}
            </button>
            <button
              className={`news-card__action-btn ${article.bookmarked ? "active" : ""}`}
              onClick={handleBookmark}
              title="Simpan"
            >
              {article.bookmarked ? "🔖" : "📌"}
            </button>
            <button className="news-card__action-btn" onClick={handleShare} title="Bagikan">
              📤
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
