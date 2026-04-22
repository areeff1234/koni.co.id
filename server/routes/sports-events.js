import { Router } from "express";
import { v4 as uuid } from "uuid";
import { sports, events, tickets, matchResults, officials, liveScores } from "../data/db.js";
import { verifyToken, requireAdmin } from "../middleware/auth.js";
import { sendSuccess, sendError, paginate, validateFields } from "../middleware/helpers.js";

// ─── SPORTS ROUTER ────────────────────────────────────────────────────────────
export const sportsRouter = Router();

sportsRouter.get("/", (req, res) => {
  const { search, status, sort = "medals" } = req.query;
  let list = [...sports];
  if (status && status !== "semua") list = list.filter(s => s.status === status);
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(s => s.name.toLowerCase().includes(q) || s.federation.toLowerCase().includes(q));
  }
  if (sort === "athletes") list.sort((a, b) => b.stats.totalAthletes - a.stats.totalAthletes);
  if (sort === "medals")   list.sort((a, b) => (b.stats.medalsOlimpiade + b.stats.medalsAsianGames) - (a.stats.medalsOlimpiade + a.stats.medalsAsianGames));
  if (sort === "name")     list.sort((a, b) => a.name.localeCompare(b.name));
  sendSuccess(res, list);
});

sportsRouter.get("/ranking", (req, res) => {
  const ranking = [...sports].map(s => ({
    ...s,
    totalMedals: s.stats.medalsOlimpiade + s.stats.medalsAsianGames + s.stats.medalsSEAGames,
  })).sort((a, b) => b.totalMedals - a.totalMedals);
  sendSuccess(res, ranking);
});

sportsRouter.get("/:slug", (req, res) => {
  const sport = sports.find(s => s.slug === req.params.slug || s.id === req.params.slug);
  if (!sport) return sendError(res, "Cabang olahraga tidak ditemukan", 404);
  sendSuccess(res, sport);
});

sportsRouter.put("/:id", verifyToken, requireAdmin, (req, res) => {
  const idx = sports.findIndex(s => s.id === req.params.id);
  if (idx === -1) return sendError(res, "Cabang olahraga tidak ditemukan", 404);
  sports[idx] = { ...sports[idx], ...req.body, updatedAt: new Date().toISOString() };
  sendSuccess(res, sports[idx], "Data cabor berhasil diperbarui");
});

// ─── EVENTS ROUTER ────────────────────────────────────────────────────────────
export const eventsRouter = Router();

eventsRouter.get("/", (req, res) => {
  const { page = 1, limit = 10, category, status, sport, search, sort = "date" } = req.query;
  let list = [...events];
  if (category && category !== "semua") list = list.filter(e => e.category === category);
  if (status && status !== "semua")     list = list.filter(e => e.status === status);
  if (sport && sport !== "semua")       list = list.filter(e => e.sport.toLowerCase().includes(sport.toLowerCase()));
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(e => e.name.toLowerCase().includes(q) || e.city.toLowerCase().includes(q));
  }
  if (sort === "date") list.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  sendSuccess(res, paginate(list, page, limit));
});

eventsRouter.get("/live", (req, res) => {
  const live = events.filter(e => e.status === "ongoing");
  sendSuccess(res, live);
});

eventsRouter.get("/:id", (req, res) => {
  const event = events.find(e => e.id === req.params.id || e.slug === req.params.id);
  if (!event) return sendError(res, "Event tidak ditemukan", 404);

  const eventTickets  = tickets.filter(t => t.eventId === event.id);
  const eventMatches  = matchResults.filter(m => m.eventId === event.id);
  const eventOfficials = officials.filter(o => (event.officialIds || []).includes(o.id));

  sendSuccess(res, { ...event, tickets: eventTickets, matches: eventMatches, officials: eventOfficials });
});

eventsRouter.post("/", verifyToken, requireAdmin, (req, res) => {
  try {
    const { name, sport, startDate, endDate } = req.body;
    validateFields(req.body, ["name", "sport", "startDate", "endDate"]);

    const newEvent = {
      id: `e-${uuid()}`,
      slug: name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      ...req.body,
      status: "upcoming",
      stats: { totalParticipants: 0, totalMatches: 0, matchesCompleted: 0, countries: 1, registeredTickets: 0, maxTickets: req.body.capacity || 1000 },
      officialIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    events.unshift(newEvent);
    sendSuccess(res, newEvent, "Event berhasil dibuat", 201);
  } catch (err) {
    sendError(res, err.message, err.statusCode || 500);
  }
});

eventsRouter.put("/:id", verifyToken, requireAdmin, (req, res) => {
  const idx = events.findIndex(e => e.id === req.params.id);
  if (idx === -1) return sendError(res, "Event tidak ditemukan", 404);
  events[idx] = { ...events[idx], ...req.body, updatedAt: new Date().toISOString() };
  sendSuccess(res, events[idx], "Event berhasil diperbarui");
});

eventsRouter.delete("/:id", verifyToken, requireAdmin, (req, res) => {
  const idx = events.findIndex(e => e.id === req.params.id);
  if (idx === -1) return sendError(res, "Event tidak ditemukan", 404);
  events.splice(idx, 1);
  sendSuccess(res, null, "Event berhasil dihapus");
});

eventsRouter.patch("/:id/status", verifyToken, requireAdmin, (req, res) => {
  const { status } = req.body;
  const event = events.find(e => e.id === req.params.id);
  if (!event) return sendError(res, "Event tidak ditemukan", 404);
  event.status = status;
  event.updatedAt = new Date().toISOString();
  sendSuccess(res, event, `Status event diubah menjadi ${status}`);
});

// ─── PARTICIPANTS ─────────────────────────────────────────────────────────────
eventsRouter.post("/:id/participants", (req, res) => {
  try {
    const { name, country, discipline } = req.body;
    validateFields(req.body, ["name", "discipline"]);

    const event = events.find(e => e.id === req.params.id);
    if (!event) return sendError(res, "Event tidak ditemukan", 404);
    if (event.status === "completed") return sendError(res, "Event sudah selesai", 400);

    const participant = { id: `p-${uuid()}`, ...req.body, status: "pending", registeredAt: new Date().toISOString() };
    if (!event.participants) event.participants = [];
    event.participants.push(participant);
    event.stats.totalParticipants++;
    event.updatedAt = new Date().toISOString();

    sendSuccess(res, participant, "Registrasi berhasil!", 201);
  } catch (err) {
    sendError(res, err.message, err.statusCode || 500);
  }
});

// ─── TICKETS ROUTER ───────────────────────────────────────────────────────────
export const ticketsRouter = Router();

ticketsRouter.get("/event/:eventId", (req, res) => {
  const eventTickets = tickets.filter(t => t.eventId === req.params.eventId);
  sendSuccess(res, eventTickets);
});

ticketsRouter.post("/buy", (req, res) => {
  try {
    const { ticketId, qty = 1, buyerName, buyerEmail } = req.body;
    validateFields(req.body, ["ticketId", "buyerName", "buyerEmail"]);

    const ticket = tickets.find(t => t.id === ticketId);
    if (!ticket) return sendError(res, "Tiket tidak ditemukan", 404);
    if (ticket.available < qty) return sendError(res, `Stok tidak cukup. Tersisa: ${ticket.available}`, 400);

    ticket.available -= qty;

    // Update event stats
    const event = events.find(e => e.id === ticket.eventId);
    if (event) { event.stats.registeredTickets += qty; event.updatedAt = new Date().toISOString(); }

    const orderNumber = `KONI-${Date.now()}`;
    sendSuccess(res, {
      orderNumber,
      ticket: { ...ticket },
      qty,
      buyerName,
      totalPrice: ticket.price * qty,
      purchasedAt: new Date().toISOString(),
    }, `${qty} tiket berhasil dipesan! No: ${orderNumber}`);
  } catch (err) {
    sendError(res, err.message, err.statusCode || 500);
  }
});

// ─── MATCH / LIVE SCORE ROUTER ────────────────────────────────────────────────
export const matchRouter = Router();

matchRouter.get("/event/:eventId", (req, res) => {
  const matches = matchResults.filter(m => m.eventId === req.params.eventId);
  sendSuccess(res, matches);
});

matchRouter.get("/live", (req, res) => {
  const liveMatches = matchResults.filter(m => m.status === "live");
  sendSuccess(res, liveMatches);
});

matchRouter.get("/:id/score", (req, res) => {
  const score = liveScores.get(req.params.id) || null;
  const match = matchResults.find(m => m.id === req.params.id);
  if (!match) return sendError(res, "Pertandingan tidak ditemukan", 404);
  sendSuccess(res, { ...match, liveScore: score });
});

matchRouter.patch("/:id/score", verifyToken, (req, res) => {
  const { set1A, set1B, set2A, set2B, set3A, set3B } = req.body;
  const match = matchResults.find(m => m.id === req.params.id);
  if (!match) return sendError(res, "Pertandingan tidak ditemukan", 404);

  const update = { set1A, set1B, set2A, set2B, set3A, set3B, status: "live", lastUpdated: Date.now() };
  Object.keys(update).forEach(k => { if (update[k] !== undefined) match[k] = update[k]; });
  liveScores.set(req.params.id, { ...update, lastUpdated: Date.now() });

  sendSuccess(res, match, "Skor berhasil diperbarui");
});

matchRouter.patch("/:id/result", verifyToken, requireAdmin, (req, res) => {
  const { winner, score } = req.body;
  const match = matchResults.find(m => m.id === req.params.id);
  if (!match) return sendError(res, "Pertandingan tidak ditemukan", 404);
  match.status = "completed";
  match.winner = winner;
  match.score = score;
  match.updatedAt = new Date().toISOString();
  liveScores.delete(req.params.id);
  sendSuccess(res, match, "Hasil pertandingan berhasil diupload");
});

// ─── OFFICIALS ROUTER ─────────────────────────────────────────────────────────
export const officialsRouter = Router();

officialsRouter.get("/", (req, res) => {
  const { sport } = req.query;
  let list = [...officials];
  if (sport) list = list.filter(o => o.sport.toLowerCase() === sport.toLowerCase());
  sendSuccess(res, list);
});

officialsRouter.post("/", verifyToken, requireAdmin, (req, res) => {
  try {
    const { name, role, cert, sport } = req.body;
    validateFields(req.body, ["name", "role", "sport"]);

    const newOfficial = {
      id: `of-${uuid()}`, ...req.body, status: "aktif",
      createdAt: new Date().toISOString(),
    };

    officials.push(newOfficial);
    sendSuccess(res, newOfficial, "Official berhasil ditambahkan", 201);
  } catch (err) {
    sendError(res, err.message, err.statusCode || 500);
  }
});

officialsRouter.put("/:id", verifyToken, requireAdmin, (req, res) => {
  const idx = officials.findIndex(o => o.id === req.params.id);
  if (idx === -1) return sendError(res, "Official tidak ditemukan", 404);
  officials[idx] = { ...officials[idx], ...req.body, updatedAt: new Date().toISOString() };
  sendSuccess(res, officials[idx], "Data official berhasil diperbarui");
});

officialsRouter.delete("/:id", verifyToken, requireAdmin, (req, res) => {
  const idx = officials.findIndex(o => o.id === req.params.id);
  if (idx === -1) return sendError(res, "Official tidak ditemukan", 404);
  officials.splice(idx, 1);
  sendSuccess(res, null, "Official berhasil dihapus");
});
