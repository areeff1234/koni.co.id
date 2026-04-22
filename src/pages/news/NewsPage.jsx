import { useState } from "react";
import { useNews } from "../../context/NewsContext";
import { useFilteredNews, useTrendingNews, useBookmarkedNews } from "../../hooks/useNews";
import { newsCategories } from "../../data/newsData";
import NewsCard from "../../components/news/NewsCard";
import NewsDetail from "../../components/news/NewsDetail";
import PhotoGallery from "../../components/news/PhotoGallery";
import AdminPanel from "../../components/admin/AdminPanel";
import NotificationBell from "../../components/news/NotificationBell";
import "./NewsPage.css";

export default function NewsPage() {
  const { state, dispatch } = useNews();
  const filteredNews = useFilteredNews();
  const trendingNews = useTrendingNews(5);
  const bookmarked = useBookmarkedNews();

  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [showGallery, setShowGallery] = useState(false);

  const handleOpen = (article) => {
    setSelectedArticle(article);
    dispatch({ type: "INCREMENT_VIEW", id: article.id });
  };

  const liveArticles = state.news.filter((n) => n.liveReport);
  const featuredArticles = state.news.filter((n) => n.featured);

  return (
    <section className="news-page" id="berita">
      <div className="container">

        {/* ── PAGE HEADER ──────────────────────────────────────── */}
        <div className="news-page__header">
          <div>
            <p className="section-label">Media & Informasi</p>
            <h2 className="section-title">Portal <span>Berita</span></h2>
          </div>
          <div className="news-page__header-actions">
            <NotificationBell onOpenNews={handleOpen} />
            <button
              className={`news-page__btn ${showBookmarks ? "active" : ""}`}
              onClick={() => setShowBookmarks(!showBookmarks)}
              title="Bookmark saya"
            >
              🔖 {bookmarked.length > 0 && <span className="news-page__count">{bookmarked.length}</span>}
            </button>
            <button className="news-page__btn" onClick={() => setShowGallery(!showGallery)} title="Galeri Foto">
              🖼️
            </button>
            <button className="news-page__admin-btn" onClick={() => setShowAdmin(true)}>
              ⚙️ Admin
            </button>
          </div>
        </div>

        {/* ── LIVE ALERT BAR ────────────────────────────────────── */}
        {liveArticles.length > 0 && (
          <div className="news-page__live-bar" onClick={() => handleOpen(liveArticles[0])}>
            <span className="news-page__live-indicator">
              <span className="live-dot" /> LIVE
            </span>
            <span className="news-page__live-text">{liveArticles[0].title}</span>
            <span className="news-page__live-cta">Baca →</span>
          </div>
        )}

        {/* ── SEARCH ───────────────────────────────────────────── */}
        <div className="news-page__search-bar">
          <span className="news-page__search-icon">🔍</span>
          <input
            className="news-page__search-input"
            placeholder="Cari berita, atlet, event..."
            value={state.searchQuery}
            onChange={(e) => dispatch({ type: "SET_SEARCH", query: e.target.value })}
          />
          {state.searchQuery && (
            <button
              className="news-page__search-clear"
              onClick={() => dispatch({ type: "SET_SEARCH", query: "" })}
            >✕</button>
          )}
        </div>

        {/* ── CATEGORY TABS ─────────────────────────────────────── */}
        <div className="news-page__cats">
          {newsCategories.map((cat) => (
            <button
              key={cat.id}
              className={`news-page__cat-btn ${state.activeCategory === cat.id ? "active" : ""}`}
              style={{ "--cat-color": cat.color }}
              onClick={() => dispatch({ type: "SET_CATEGORY", category: cat.id })}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        {/* ── ACTIVE TAG CHIP ──────────────────────────────────── */}
        {state.activeTag && (
          <div className="news-page__active-tag">
            <span>Tag: <b>#{state.activeTag}</b></span>
            <button onClick={() => dispatch({ type: "SET_TAG", tag: null })}>✕ Hapus filter</button>
          </div>
        )}

        {/* ── BOOKMARKS VIEW ────────────────────────────────────── */}
        {showBookmarks && (
          <div className="news-page__bookmarks">
            <div className="news-page__bookmarks-header">
              <h3>🔖 Artikel Tersimpan ({bookmarked.length})</h3>
              <button onClick={() => setShowBookmarks(false)}>✕</button>
            </div>
            {bookmarked.length === 0 ? (
              <p className="news-page__empty">Belum ada artikel yang disimpan.</p>
            ) : (
              <div className="news-grid news-grid--sm">
                {bookmarked.map((a) => (
                  <NewsCard key={a.id} article={a} size="sm" onOpen={handleOpen} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── MAIN CONTENT LAYOUT ───────────────────────────────── */}
        {!showBookmarks && !showGallery && (
          <div className="news-page__layout">

            {/* Main Feed */}
            <div className="news-page__feed">
              {/* Featured row (only when "semua") */}
              {state.activeCategory === "semua" && !state.searchQuery && !state.activeTag && (
                <div className="news-featured-row">
                  {featuredArticles.slice(0, 3).map((a, i) => (
                    <NewsCard key={a.id} article={a} size={i === 0 ? "lg" : "md"} onOpen={handleOpen} />
                  ))}
                </div>
              )}

              {/* Divider */}
              {state.activeCategory === "semua" && !state.searchQuery && !state.activeTag && (
                <div className="news-page__divider">
                  <span>Semua Berita</span>
                </div>
              )}

              {/* Results info */}
              {(state.searchQuery || state.activeTag || state.activeCategory !== "semua") && (
                <p className="news-page__results-info">
                  {filteredNews.length} artikel ditemukan
                  {state.searchQuery && ` untuk "${state.searchQuery}"`}
                </p>
              )}

              {/* News grid */}
              {filteredNews.length === 0 ? (
                <div className="news-page__not-found">
                  <span>😕</span>
                  <p>Tidak ada berita yang ditemukan.</p>
                  <button
                    className="btn-outline"
                    onClick={() => {
                      dispatch({ type: "SET_SEARCH", query: "" });
                      dispatch({ type: "SET_CATEGORY", category: "semua" });
                    }}
                  >Reset Filter</button>
                </div>
              ) : (
                <div className="news-grid">
                  {filteredNews
                    .filter((a) => !(state.activeCategory === "semua" && !state.searchQuery && !state.activeTag && a.featured))
                    .map((a) => (
                      <NewsCard key={a.id} article={a} size="md" onOpen={handleOpen} />
                    ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="news-page__sidebar">

              {/* Trending */}
              <div className="news-sidebar-block">
                <h4 className="news-sidebar-block__title">🔥 Trending</h4>
                <div className="news-trending-list">
                  {trendingNews.map((a, i) => (
                    <div key={a.id} className="news-trending-item" onClick={() => handleOpen(a)}>
                      <span className="news-trending-item__rank">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <p className="news-trending-item__title">{a.title}</p>
                        <span className="news-trending-item__meta">
                          👁 {a.views.toLocaleString()} · {a.dateFormatted}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags cloud */}
              <div className="news-sidebar-block">
                <h4 className="news-sidebar-block__title">🏷️ Tag Populer</h4>
                <div className="news-tags-cloud">
                  {[...new Set(state.news.flatMap((n) => n.tags || []))].slice(0, 16).map((tag) => (
                    <button
                      key={tag}
                      className={`news-tag-chip ${state.activeTag === tag ? "active" : ""}`}
                      onClick={() => dispatch({ type: "SET_TAG", tag })}
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="news-sidebar-block news-sidebar-block--stats">
                <h4 className="news-sidebar-block__title">📊 Statistik Berita</h4>
                <div className="news-stats-grid">
                  <div className="news-stat-item">
                    <span className="news-stat-value">{state.news.length}</span>
                    <span className="news-stat-label">Total Artikel</span>
                  </div>
                  <div className="news-stat-item">
                    <span className="news-stat-value">{state.news.filter((n) => n.trending).length}</span>
                    <span className="news-stat-label">Trending</span>
                  </div>
                  <div className="news-stat-item">
                    <span className="news-stat-value">{state.news.filter((n) => n.liveReport).length}</span>
                    <span className="news-stat-label">Live Report</span>
                  </div>
                  <div className="news-stat-item">
                    <span className="news-stat-value">{bookmarked.length}</span>
                    <span className="news-stat-label">Tersimpan</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* Gallery Section */}
        {showGallery && <PhotoGallery />}
      </div>

      {/* ── MODALS ─────────────────────────────────────────────── */}
      {selectedArticle && (
        <NewsDetail article={selectedArticle} onClose={() => setSelectedArticle(null)} />
      )}

      {showAdmin && (
        <AdminPanel onClose={() => setShowAdmin(false)} />
      )}
    </section>
  );
}
