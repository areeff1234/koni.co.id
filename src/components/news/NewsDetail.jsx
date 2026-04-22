import { useState, useEffect, useRef } from "react";
import { useNews } from "../../context/NewsContext";
import { useComments } from "../../hooks/useNews";
import "./NewsDetail.css";

export default function NewsDetail({ article, onClose }) {
  const { dispatch } = useNews();
  const comments = useComments(article.id);
  const [commentText, setCommentText] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const detailRef = useRef(null);

  // Increment view on mount
  useEffect(() => {
    dispatch({ type: "INCREMENT_VIEW", id: article.id });
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [article.id, dispatch]);

  const handleLike = () => dispatch({ type: "LIKE_NEWS", id: article.id });
  const handleBookmark = () => dispatch({ type: "BOOKMARK_NEWS", id: article.id });
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: article.title, text: article.excerpt });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleComment = () => {
    if (!commentText.trim()) return;
    dispatch({ type: "ADD_COMMENT", newsId: article.id, content: commentText });
    setCommentText("");
    setReplyTo(null);
  };

  const handleLikeComment = (id) => dispatch({ type: "LIKE_COMMENT", id });

  const paragraphs = article.content.split("\n\n").filter(Boolean);

  return (
    <div className="news-detail-overlay" onClick={onClose}>
      <div className="news-detail" ref={detailRef} onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="news-detail__header">
          {article.liveReport && (
            <div className="news-detail__live-bar">
              <span className="live-dot" /> LAPORAN LANGSUNG – Update terus menerus
            </div>
          )}
          <button className="news-detail__close" onClick={onClose}>✕</button>
        </div>

        <div className="news-detail__scroll">
          {/* Hero image */}
          <div className="news-detail__hero">
            <img src={article.image} alt={article.title} />
            <div className="news-detail__hero-overlay" />
          </div>

          <div className="news-detail__body">
            {/* Category & Tags */}
            <div className="news-detail__meta-top">
              <span className="news-detail__category">{article.category.toUpperCase()}</span>
              <div className="news-detail__tags">
                {article.tags?.map((tag) => (
                  <span key={tag} className="news-detail__tag">#{tag}</span>
                ))}
              </div>
            </div>

            {/* Title */}
            <h1 className="news-detail__title">{article.title}</h1>

            {/* Author & Date */}
            <div className="news-detail__author-row">
              <img src={article.authorAvatar} alt={article.author} className="news-detail__author-img" />
              <div>
                <span className="news-detail__author-name">{article.author}</span>
                <span className="news-detail__date">📅 {article.dateFormatted} &nbsp;·&nbsp; 👁 {article.views.toLocaleString()} tayangan</span>
              </div>
            </div>

            {/* Action bar */}
            <div className="news-detail__actions">
              <button
                className={`nd-action-btn ${article.liked ? "nd-action-btn--active-red" : ""}`}
                onClick={handleLike}
              >
                {article.liked ? "❤️" : "🤍"} <span>{article.likes.toLocaleString()}</span> Suka
              </button>
              <button className="nd-action-btn" onClick={() => detailRef.current?.querySelector(".news-detail__comments")?.scrollIntoView()}>
                💬 <span>{article.comments}</span> Komentar
              </button>
              <button className="nd-action-btn" onClick={handleShare}>
                📤 <span>{article.shares}</span> Bagikan
              </button>
              <button
                className={`nd-action-btn ${article.bookmarked ? "nd-action-btn--active-gold" : ""}`}
                onClick={handleBookmark}
              >
                {article.bookmarked ? "🔖 Tersimpan" : "📌 Simpan"}
              </button>
            </div>

            {/* Content */}
            <div className="news-detail__content">
              {paragraphs.map((para, i) => (
                <p key={i} className={para.startsWith("**") ? "news-detail__content-highlight" : ""}>
                  {para.replace(/\*\*/g, "")}
                </p>
              ))}
            </div>

            {/* Tags footer */}
            <div className="news-detail__tags-footer">
              <span>Tags:</span>
              {article.tags?.map((tag) => (
                <span key={tag} className="news-detail__tag-chip">#{tag}</span>
              ))}
            </div>

            {/* Comments Section */}
            <div className="news-detail__comments">
              <h3 className="news-detail__comments-title">
                💬 Komentar ({comments.length})
              </h3>

              {/* Comment Input */}
              <div className="news-detail__comment-form">
                <div className="news-detail__comment-input-wrap">
                  <textarea
                    placeholder={replyTo ? `Membalas ${replyTo.author}...` : "Tulis komentar kamu..."}
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    rows={3}
                    className="news-detail__comment-input"
                  />
                  {replyTo && (
                    <button className="news-detail__cancel-reply" onClick={() => setReplyTo(null)}>
                      ✕ Batal membalas
                    </button>
                  )}
                </div>
                <button
                  className="btn-primary news-detail__comment-submit"
                  onClick={handleComment}
                  disabled={!commentText.trim()}
                >
                  Kirim →
                </button>
              </div>

              {/* Comment List */}
              <div className="news-detail__comment-list">
                {comments.length === 0 && (
                  <p className="news-detail__no-comments">Belum ada komentar. Jadilah yang pertama! 💬</p>
                )}
                {comments.map((comment) => (
                  <div key={comment.id} className="comment">
                    <img src={comment.avatar} alt={comment.author} className="comment__avatar" />
                    <div className="comment__body">
                      <div className="comment__header">
                        <span className="comment__author">{comment.author}</span>
                        <span className="comment__date">{comment.date}</span>
                      </div>
                      <p className="comment__text">{comment.content}</p>
                      <div className="comment__actions">
                        <button
                          className={`comment__action ${comment.liked ? "comment__action--liked" : ""}`}
                          onClick={() => handleLikeComment(comment.id)}
                        >
                          {comment.liked ? "❤️" : "🤍"} {comment.likes}
                        </button>
                        <button
                          className="comment__action"
                          onClick={() => setReplyTo(comment)}
                        >
                          💬 Balas
                        </button>
                      </div>

                      {/* Replies */}
                      {comment.replies?.map((reply) => (
                        <div key={reply.id} className="comment comment--reply">
                          <img src={reply.avatar} alt={reply.author} className="comment__avatar comment__avatar--sm" />
                          <div className="comment__body">
                            <div className="comment__header">
                              <span className="comment__author">{reply.author}</span>
                              <span className="comment__date">{reply.date}</span>
                            </div>
                            <p className="comment__text">{reply.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
