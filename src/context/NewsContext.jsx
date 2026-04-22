import { createContext, useContext, useReducer, useEffect } from "react";
import { allNews, sampleComments } from "../data/newsData";

// ─── INITIAL STATE ─────────────────────────────────────────────────────────────
const initialState = {
  news: allNews,
  comments: sampleComments,
  bookmarks: [],
  notifications: [
    { id: 1, text: "Artikel baru: Final Indonesia Masters dimulai!", time: "2 mnt lalu", read: false, newsId: 5 },
    { id: 2, text: "Trending: Indonesia ditunjuk tuan rumah SEA Games 2031", time: "1 jam lalu", read: false, newsId: 4 },
    { id: 3, text: "Update live report: Kevin/Marcus menang game pertama", time: "2 jam lalu", read: true, newsId: 5 },
  ],
  searchQuery: "",
  activeCategory: "semua",
  activeTag: null,
  adminUser: { name: "Admin KONI", role: "admin", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=60&q=80" },
};

// ─── REDUCER ──────────────────────────────────────────────────────────────────
function newsReducer(state, action) {
  switch (action.type) {

    case "LIKE_NEWS":
      return {
        ...state,
        news: state.news.map((n) =>
          n.id === action.id
            ? { ...n, liked: !n.liked, likes: n.liked ? n.likes - 1 : n.likes + 1 }
            : n
        ),
      };

    case "BOOKMARK_NEWS":
      return {
        ...state,
        news: state.news.map((n) =>
          n.id === action.id ? { ...n, bookmarked: !n.bookmarked } : n
        ),
        bookmarks: state.news.find((n) => n.id === action.id)?.bookmarked
          ? state.bookmarks.filter((id) => id !== action.id)
          : [...state.bookmarks, action.id],
      };

    case "ADD_COMMENT":
      return {
        ...state,
        comments: [
          ...state.comments,
          {
            id: Date.now(),
            newsId: action.newsId,
            author: "Anda",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=60&q=80",
            content: action.content,
            date: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }),
            likes: 0,
            liked: false,
            replies: [],
          },
        ],
        news: state.news.map((n) =>
          n.id === action.newsId ? { ...n, comments: n.comments + 1 } : n
        ),
      };

    case "LIKE_COMMENT":
      return {
        ...state,
        comments: state.comments.map((c) =>
          c.id === action.id
            ? { ...c, liked: !c.liked, likes: c.liked ? c.likes - 1 : c.likes + 1 }
            : c
        ),
      };

    case "ADD_NEWS":
      return {
        ...state,
        news: [
          {
            ...action.news,
            id: Date.now(),
            likes: 0,
            views: 0,
            comments: 0,
            shares: 0,
            bookmarked: false,
            liked: false,
            trending: false,
            liveReport: false,
            dateFormatted: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }),
            date: new Date().toISOString().split("T")[0],
            author: state.adminUser.name,
            authorAvatar: state.adminUser.avatar,
          },
          ...state.news,
        ],
        notifications: [
          { id: Date.now(), text: `Artikel baru: ${action.news.title}`, time: "Baru saja", read: false, newsId: Date.now() },
          ...state.notifications,
        ],
      };

    case "UPDATE_NEWS":
      return {
        ...state,
        news: state.news.map((n) =>
          n.id === action.id ? { ...n, ...action.updates } : n
        ),
      };

    case "DELETE_NEWS":
      return {
        ...state,
        news: state.news.filter((n) => n.id !== action.id),
      };

    case "TOGGLE_FEATURED":
      return {
        ...state,
        news: state.news.map((n) =>
          n.id === action.id ? { ...n, featured: !n.featured } : n
        ),
      };

    case "TOGGLE_TRENDING":
      return {
        ...state,
        news: state.news.map((n) =>
          n.id === action.id ? { ...n, trending: !n.trending } : n
        ),
      };

    case "SET_CATEGORY":
      return { ...state, activeCategory: action.category, activeTag: null };

    case "SET_TAG":
      return { ...state, activeTag: action.tag, activeCategory: "semua" };

    case "SET_SEARCH":
      return { ...state, searchQuery: action.query };

    case "READ_NOTIFICATION":
      return {
        ...state,
        notifications: state.notifications.map((n) =>
          n.id === action.id ? { ...n, read: true } : n
        ),
      };

    case "READ_ALL_NOTIFICATIONS":
      return {
        ...state,
        notifications: state.notifications.map((n) => ({ ...n, read: true })),
      };

    case "INCREMENT_VIEW":
      return {
        ...state,
        news: state.news.map((n) =>
          n.id === action.id ? { ...n, views: n.views + 1 } : n
        ),
      };

    default:
      return state;
  }
}

// ─── CONTEXT ──────────────────────────────────────────────────────────────────
const NewsContext = createContext(null);

export function NewsProvider({ children }) {
  const [state, dispatch] = useReducer(newsReducer, initialState);

  // Persist bookmarks to localStorage
  useEffect(() => {
    const saved = localStorage.getItem("koni_bookmarks");
    if (saved) {
      const ids = JSON.parse(saved);
      ids.forEach((id) => dispatch({ type: "BOOKMARK_NEWS", id }));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("koni_bookmarks", JSON.stringify(state.bookmarks));
  }, [state.bookmarks]);

  return (
    <NewsContext.Provider value={{ state, dispatch }}>
      {children}
    </NewsContext.Provider>
  );
}

export const useNews = () => {
  const ctx = useContext(NewsContext);
  if (!ctx) throw new Error("useNews must be inside NewsProvider");
  return ctx;
};
