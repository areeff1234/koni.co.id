import { useMemo } from "react";
import { useNews } from "../context/NewsContext";

// ─── useFilteredNews ──────────────────────────────────────────────────────────
export function useFilteredNews() {
  const { state } = useNews();
  const { news, activeCategory, activeTag, searchQuery } = state;

  return useMemo(() => {
    let filtered = [...news];

    if (activeCategory && activeCategory !== "semua") {
      filtered = filtered.filter((n) => n.category === activeCategory);
    }

    if (activeTag) {
      filtered = filtered.filter((n) => n.tags?.includes(activeTag));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.excerpt.toLowerCase().includes(q) ||
          n.tags?.some((t) => t.toLowerCase().includes(q)) ||
          n.author.toLowerCase().includes(q)
      );
    }

    return filtered;
  }, [news, activeCategory, activeTag, searchQuery]);
}

// ─── useTrendingNews ──────────────────────────────────────────────────────────
export function useTrendingNews(limit = 5) {
  const { state } = useNews();
  return useMemo(
    () =>
      [...state.news]
        .filter((n) => n.trending)
        .sort((a, b) => b.views - a.views)
        .slice(0, limit),
    [state.news, limit]
  );
}

// ─── useFeaturedNews ─────────────────────────────────────────────────────────
export function useFeaturedNews() {
  const { state } = useNews();
  return useMemo(
    () => state.news.filter((n) => n.featured),
    [state.news]
  );
}

// ─── useBookmarkedNews ────────────────────────────────────────────────────────
export function useBookmarkedNews() {
  const { state } = useNews();
  return useMemo(
    () => state.news.filter((n) => n.bookmarked),
    [state.news]
  );
}

// ─── useNewsById ──────────────────────────────────────────────────────────────
export function useNewsById(id) {
  const { state } = useNews();
  return useMemo(() => state.news.find((n) => n.id === Number(id)), [state.news, id]);
}

// ─── useComments ─────────────────────────────────────────────────────────────
export function useComments(newsId) {
  const { state } = useNews();
  return useMemo(
    () => state.comments.filter((c) => c.newsId === newsId),
    [state.comments, newsId]
  );
}

// ─── useUnreadNotifications ───────────────────────────────────────────────────
export function useUnreadNotifications() {
  const { state } = useNews();
  return useMemo(
    () => ({ count: state.notifications.filter((n) => !n.read).length, all: state.notifications }),
    [state.notifications]
  );
}
