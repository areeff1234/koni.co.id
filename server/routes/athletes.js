import { Router } from "express";
import { v4 as uuid } from "uuid";
import { athletes, scoutings } from "../data/db.js";
import { verifyToken, requireAdmin } from "../middleware/auth.js";
import { sendSuccess, sendError, paginate, validateFields } from "../middleware/helpers.js";

const router = Router();

// ─── GET /api/v1/athletes ─────────────────────────────────────────────────────
router.get("/", (req, res) => {
  try {
    const { page = 1, limit = 12, sport, status, pelatnas, search, sort = "rank" } = req.query;
    let list = [...athletes];

    if (sport && sport !== "semua")   list = list.filter(a => a.sport.toLowerCase() === sport.toLowerCase());
    if (status && status !== "semua") list = list.filter(a => a.status === status);
    if (pelatnas === "true")          list = list.filter(a => a.pelatnas);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.sport.toLowerCase().includes(q) ||
        a.province.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sort === "rank")    list.sort((a, b) => a.worldRank - b.worldRank);
    if (sort === "wins")    list.sort((a, b) => b.stats.wins - a.stats.wins);
    if (sort === "winRate") list.sort((a, b) => b.stats.winRate - a.stats.winRate);
    if (sort === "name")    list.sort((a, b) => a.name.localeCompare(b.name));

    sendSuccess(res, paginate(list, page, limit));
  } catch (err) {
    sendError(res, err.message);
  }
});

// ─── GET /api/v1/athletes/ranking ────────────────────────────────────────────
router.get("/ranking", (req, res) => {
  const { limit = 10 } = req.query;
  const ranking = [...athletes]
    .sort((a, b) => a.worldRank - b.worldRank)
    .slice(0, Number(limit));
  sendSuccess(res, ranking);
});

// ─── GET /api/v1/athletes/:id ─────────────────────────────────────────────────
router.get("/:id", (req, res) => {
  const athlete = athletes.find(a => a.id === req.params.id);
  if (!athlete) return sendError(res, "Atlet tidak ditemukan", 404);
  sendSuccess(res, athlete);
});

// ─── POST /api/v1/athletes ────────────────────────────────────────────────────
router.post("/", verifyToken, requireAdmin, (req, res) => {
  try {
    const { name, sport, discipline, province, dob } = req.body;
    validateFields(req.body, ["name", "sport", "discipline", "province"]);

    const newAthlete = {
      id: `a-${uuid()}`,
      ...req.body,
      verified: false,
      pelatnas: false,
      badges: ["debut_nasional"],
      stats: { totalMatches: 0, wins: 0, losses: 0, winRate: 0, titlesWon: 0, pointsEarned: 0 },
      worldRank: 9999, nationalRank: 9999,
      status: "aktif",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    athletes.push(newAthlete);
    sendSuccess(res, newAthlete, "Atlet berhasil ditambahkan", 201);
  } catch (err) {
    sendError(res, err.message, err.statusCode || 500);
  }
});

// ─── PUT /api/v1/athletes/:id ────────────────────────────────────────────────
router.put("/:id", verifyToken, requireAdmin, (req, res) => {
  const idx = athletes.findIndex(a => a.id === req.params.id);
  if (idx === -1) return sendError(res, "Atlet tidak ditemukan", 404);

  athletes[idx] = { ...athletes[idx], ...req.body, updatedAt: new Date().toISOString() };
  sendSuccess(res, athletes[idx], "Data atlet berhasil diperbarui");
});

// ─── DELETE /api/v1/athletes/:id ─────────────────────────────────────────────
router.delete("/:id", verifyToken, requireAdmin, (req, res) => {
  const idx = athletes.findIndex(a => a.id === req.params.id);
  if (idx === -1) return sendError(res, "Atlet tidak ditemukan", 404);
  athletes.splice(idx, 1);
  sendSuccess(res, null, "Atlet berhasil dihapus");
});

// ─── POST /api/v1/athletes/:id/verify ────────────────────────────────────────
router.post("/:id/verify", verifyToken, requireAdmin, (req, res) => {
  const athlete = athletes.find(a => a.id === req.params.id);
  if (!athlete) return sendError(res, "Atlet tidak ditemukan", 404);
  athlete.verified = true;
  athlete.updatedAt = new Date().toISOString();
  sendSuccess(res, athlete, "Atlet berhasil diverifikasi");
});

// ─── GET /api/v1/athletes/scouting ───────────────────────────────────────────
router.get("/scouting/list", (req, res) => {
  const { status } = req.query;
  let list = [...scoutings];
  if (status && status !== "semua") list = list.filter(s => s.status === status);
  sendSuccess(res, list);
});

// ─── POST /api/v1/athletes/scouting ──────────────────────────────────────────
router.post("/scouting/add", verifyToken, (req, res) => {
  try {
    const { name, sport, discipline } = req.body;
    validateFields(req.body, ["name", "sport", "discipline"]);

    const newScout = {
      id: `sc-${uuid()}`,
      ...req.body,
      status: "pending",
      scoutDate: new Date().toISOString().split("T")[0],
      createdAt: new Date().toISOString(),
    };

    scoutings.push(newScout);
    sendSuccess(res, newScout, "Kandidat scouting berhasil ditambahkan", 201);
  } catch (err) {
    sendError(res, err.message, err.statusCode || 500);
  }
});

// ─── PUT /api/v1/athletes/scouting/:id/status ────────────────────────────────
router.put("/scouting/:id/status", verifyToken, requireAdmin, (req, res) => {
  const { status } = req.body;
  const scout = scoutings.find(s => s.id === req.params.id);
  if (!scout) return sendError(res, "Data scouting tidak ditemukan", 404);
  scout.status = status;
  sendSuccess(res, scout, `Status scouting diperbarui menjadi ${status}`);
});

export default router;
