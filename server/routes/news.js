import { Router } from "express";
import { v4 as uuid } from "uuid";
import { news, comments } from "../data/db.js";
import { verifyToken, requireEditorOrAdmin } from "../middleware/auth.js";
import { sendSuccess, sendError, paginate, validateFields } from "../middleware/helpers.js";

const router = Router();

// ─── GET /api/v1/news ─────────────────────────────────────────────────────────
// Query: ?page=1&limit=10&category=&search=&trending=&featured=&tag=
router.get("/", (req, res) => {
  try {
    const { page = 1, limit = 10, category, search, trending, featured, tag, sort = "date" } = req.query;
    let list = [...news];

    if (category && category !== "semua") list = list.filter(n => n.category === category);
    if (trending === "true") list = list.filter(n => n.trending);
    if (featured === "true") list = list.filter(n => n.featured);
    if (tag) list = list.filter(n => n.tags?.includes(tag));
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(n =>
        n.title.toLowerCase().includes(q) ||
        n.excerpt.toLowerCase().includes(q) ||
        n.tags?.some(t => t.toLowerCase().includes(q))
      );
    }

    // Sort
    if (sort === "views")  list.sort((a, b) => b.views - a.views);
    if (sort === "likes")  list.sort((a, b) => b.likes - a.likes);
    if (sort === "date")   list.sort((a, b) => new Date(b.date) - new Date(a.date));

    const result = paginate(list, page, limit);
    sendSuccess(res, result);
  } catch (err) {
    sendError(res, err.message);
  }
});

// ─── GET /api/v1/news/trending ────────────────────────────────────────────────
router.get("/trending", (req, res) => {
  const { limit = 5 } = req.query;
  const trending = [...news]
    .filter(n => n.trending)
    .sort((a, b) => b.views - a.views)
    .slice(0, Number(limit));
  sendSuccess(res, trending);
});

// ─── GET /api/v1/news/:id ─────────────────────────────────────────────────────
router.get("/:id", (req, res) => {
  const article = news.find(n => n.id === req.params.id || n.slug === req.params.id);
  if (!article) return sendError(res, "Berita tidak ditemukan", 404);

  // Increment views
  article.views++;

  // Attach comments
  const articleComments = comments.filter(c => c.newsId === article.id);
  sendSuccess(res, { ...article, commentsList: articleComments });
});

// ─── POST /api/v1/news ────────────────────────────────────────────────────────
router.post("/", verifyToken, requireEditorOrAdmin, (req, res) => {
  try {
    const { title, excerpt, content, category, image, tags, featured, hot, liveReport } = req.body;
    validateFields(req.body, ["title", "excerpt", "content", "category"]);

    const newArticle = {
      id:       `n-${uuid()}`,
      slug:     title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      title, excerpt, content, category,
      image:    image || "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&q=80",
      tags:     Array.isArray(tags) ? tags : (tags || "").split(",").map(t => t.trim()).filter(Boolean),
      date:     new Date().toISOString().split("T")[0],
      author:   req.user.name,
      authorId: req.user.id,
      likes: 0, views: 0, comments: 0, shares: 0,
      featured: Boolean(featured), trending: false,
      hot:      Boolean(hot), liveReport: Boolean(liveReport),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    news.unshift(newArticle);
    sendSuccess(res, newArticle, "Berita berhasil dipublikasikan", 201);
  } catch (err) {
    sendError(res, err.message, err.statusCode || 500);
  }
});

// ─── PUT /api/v1/news/:id ─────────────────────────────────────────────────────
router.put("/:id", verifyToken, requireEditorOrAdmin, (req, res) => {
  const idx = news.findIndex(n => n.id === req.params.id);
  if (idx === -1) return sendError(res, "Berita tidak ditemukan", 404);

  const { title, excerpt, content, category, image, tags, featured, hot, liveReport, trending } = req.body;
  if (title)       news[idx].title = title;
  if (excerpt)     news[idx].excerpt = excerpt;
  if (content)     news[idx].content = content;
  if (category)    news[idx].category = category;
  if (image)       news[idx].image = image;
  if (tags)        news[idx].tags = Array.isArray(tags) ? tags : tags.split(",").map(t => t.trim());
  if (featured !== undefined) news[idx].featured = Boolean(featured);
  if (hot !== undefined)      news[idx].hot = Boolean(hot);
  if (trending !== undefined) news[idx].trending = Boolean(trending);
  if (liveReport !== undefined) news[idx].liveReport = Boolean(liveReport);
  news[idx].updatedAt = new Date().toISOString();

  sendSuccess(res, news[idx], "Berita berhasil diperbarui");
});

// ─── DELETE /api/v1/news/:id ──────────────────────────────────────────────────
router.delete("/:id", verifyToken, requireEditorOrAdmin, (req, res) => {
  const idx = news.findIndex(n => n.id === req.params.id);
  if (idx === -1) return sendError(res, "Berita tidak ditemukan", 404);
  news.splice(idx, 1);
  sendSuccess(res, null, "Berita berhasil dihapus");
});

// ─── POST /api/v1/news/:id/like ───────────────────────────────────────────────
router.post("/:id/like", (req, res) => {
  const article = news.find(n => n.id === req.params.id);
  if (!article) return sendError(res, "Berita tidak ditemukan", 404);
  article.likes++;
  sendSuccess(res, { likes: article.likes });
});

// ─── POST /api/v1/news/:id/share ──────────────────────────────────────────────
router.post("/:id/share", (req, res) => {
  const article = news.find(n => n.id === req.params.id);
  if (!article) return sendError(res, "Berita tidak ditemukan", 404);
  article.shares++;
  sendSuccess(res, { shares: article.shares });
});

// ─── GET /api/v1/news/:id/comments ───────────────────────────────────────────
router.get("/:id/comments", (req, res) => {
  const articleComments = comments.filter(c => c.newsId === req.params.id);
  sendSuccess(res, articleComments);
});

// ─── POST /api/v1/news/:id/comments ──────────────────────────────────────────
router.post("/:id/comments", (req, res) => {
  try {
    const { author, avatar, content } = req.body;
    validateFields(req.body, ["author", "content"]);

    const article = news.find(n => n.id === req.params.id);
    if (!article) return sendError(res, "Berita tidak ditemukan", 404);

    const newComment = {
      id: `c-${uuid()}`,
      newsId:  req.params.id,
      author,
      avatar:  avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(author)}&background=E63946&color=fff`,
      content,
      likes: 0,
      createdAt: new Date().toISOString(),
    };

    comments.push(newComment);
    article.comments++;
    sendSuccess(res, newComment, "Komentar berhasil ditambahkan", 201);
  } catch (err) {
    sendError(res, err.message, err.statusCode || 500);
  }
});

export default router;
