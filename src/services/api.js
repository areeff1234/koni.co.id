// ─────────────────────────────────────────────────────────────────────────────
// src/services/api.js  —  Frontend API Service Layer
// ES6 Modules + Async/Await + Fetch API
// ─────────────────────────────────────────────────────────────────────────────

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

// ─── HTTP Helper ──────────────────────────────────────────────────────────────
const getToken = () => localStorage.getItem("koni_token");

const request = async (endpoint, options = {}) => {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `HTTP ${response.status}`);
    }

    return data;
  } catch (err) {
    // If backend unavailable, don't crash — log and rethrow
    console.warn(`[API] ${options.method || "GET"} ${endpoint} failed:`, err.message);
    throw err;
  }
};

const get    = (url, params) => {
  const query = params ? "?" + new URLSearchParams(params).toString() : "";
  return request(`${url}${query}`);
};
const post   = (url, body)   => request(url, { method: "POST",   body: JSON.stringify(body) });
const put    = (url, body)   => request(url, { method: "PUT",    body: JSON.stringify(body) });
const patch  = (url, body)   => request(url, { method: "PATCH",  body: JSON.stringify(body) });
const del    = (url)         => request(url, { method: "DELETE" });

// ─── AUTH API ─────────────────────────────────────────────────────────────────
export const authAPI = {
  login:    (credentials) => post("/auth/login", credentials),
  register: (data)        => post("/auth/register", data),
  me:       ()            => get("/auth/me"),
  updateMe: (data)        => put("/auth/me", data),
};

// ─── NEWS API ─────────────────────────────────────────────────────────────────
export const newsAPI = {
  getAll:       (params) => get("/news", params),
  getTrending:  (limit)  => get("/news/trending", { limit }),
  getOne:       (id)     => get(`/news/${id}`),
  create:       (data)   => post("/news", data),
  update:       (id, d)  => put(`/news/${id}`, d),
  delete:       (id)     => del(`/news/${id}`),
  like:         (id)     => post(`/news/${id}/like`),
  share:        (id)     => post(`/news/${id}/share`),
  getComments:  (id)     => get(`/news/${id}/comments`),
  addComment:   (id, d)  => post(`/news/${id}/comments`, d),
};

// ─── ATHLETES API ─────────────────────────────────────────────────────────────
export const athletesAPI = {
  getAll:       (params) => get("/athletes", params),
  getRanking:   (limit)  => get("/athletes/ranking", { limit }),
  getOne:       (id)     => get(`/athletes/${id}`),
  create:       (data)   => post("/athletes", data),
  update:       (id, d)  => put(`/athletes/${id}`, d),
  delete:       (id)     => del(`/athletes/${id}`),
  verify:       (id)     => post(`/athletes/${id}/verify`),
  // Scouting
  getScouting:  (params) => get("/athletes/scouting/list", params),
  addScouting:  (data)   => post("/athletes/scouting/add", data),
  updateScoutingStatus: (id, status) => put(`/athletes/scouting/${id}/status`, { status }),
};

// ─── SPORTS API ───────────────────────────────────────────────────────────────
export const sportsAPI = {
  getAll:    (params) => get("/sports", params),
  getRanking:()       => get("/sports/ranking"),
  getOne:    (slug)   => get(`/sports/${slug}`),
  update:    (id, d)  => put(`/sports/${id}`, d),
};

// ─── EVENTS API ───────────────────────────────────────────────────────────────
export const eventsAPI = {
  getAll:         (params) => get("/events", params),
  getLive:        ()       => get("/events/live"),
  getOne:         (id)     => get(`/events/${id}`),
  create:         (data)   => post("/events", data),
  update:         (id, d)  => put(`/events/${id}`, d),
  delete:         (id)     => del(`/events/${id}`),
  updateStatus:   (id, s)  => patch(`/events/${id}/status`, { status: s }),
  registerParticipant: (id, d) => post(`/events/${id}/participants`, d),
};

// ─── TICKETS API ──────────────────────────────────────────────────────────────
export const ticketsAPI = {
  getByEvent: (eventId) => get(`/tickets/event/${eventId}`),
  buy:        (data)    => post("/tickets/buy", data),
};

// ─── MATCHES / LIVE SCORE API ─────────────────────────────────────────────────
export const matchesAPI = {
  getByEvent:  (eventId) => get(`/matches/event/${eventId}`),
  getLive:     ()        => get("/matches/live"),
  getScore:    (id)      => get(`/matches/${id}/score`),
  updateScore: (id, d)   => patch(`/matches/${id}/score`, d),
  setResult:   (id, d)   => patch(`/matches/${id}/result`, d),
};

// ─── OFFICIALS API ────────────────────────────────────────────────────────────
export const officialsAPI = {
  getAll:  (params) => get("/officials", params),
  create:  (data)   => post("/officials", data),
  update:  (id, d)  => put(`/officials/${id}`, d),
  delete:  (id)     => del(`/officials/${id}`),
};

// ─── Token management ─────────────────────────────────────────────────────────
export const tokenManager = {
  set:    (token) => localStorage.setItem("koni_token", token),
  get:    ()      => localStorage.getItem("koni_token"),
  remove: ()      => localStorage.removeItem("koni_token"),
  isSet:  ()      => !!localStorage.getItem("koni_token"),
};
