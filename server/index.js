// ─────────────────────────────────────────────────────────────────────────────
// server/index.js  —  KONI REST API  (Node.js + Express.js)
// ─────────────────────────────────────────────────────────────────────────────
import express from "express";
import cors    from "cors";
import morgan  from "morgan";
import dotenv  from "dotenv";

dotenv.config();

// ── Routes
import authRouter    from "./routes/auth.js";
import newsRouter    from "./routes/news.js";
import athleteRouter from "./routes/athletes.js";
import {
  sportsRouter, eventsRouter, ticketsRouter,
  matchRouter,  officialsRouter,
} from "./routes/sports-events.js";

// ── Middleware helpers
import { errorHandler, notFound, requestLogger } from "./middleware/helpers.js";

const app  = express();
const PORT = process.env.PORT || 5000;
const BASE = `/api/${process.env.API_VERSION || "v1"}`;

// ─── GLOBAL MIDDLEWARE ────────────────────────────────────────────────────────
app.use(cors({
  origin:      process.env.CORS_ORIGIN || "http://localhost:5173",
  credentials: true,
  methods:     ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(requestLogger);

// ─── HEALTH CHECK ─────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    name:    "KONI REST API",
    version: process.env.API_VERSION || "v1",
    status:  "running",
    timestamp: new Date().toISOString(),
    endpoints: {
      auth:      `${BASE}/auth`,
      news:      `${BASE}/news`,
      athletes:  `${BASE}/athletes`,
      sports:    `${BASE}/sports`,
      events:    `${BASE}/events`,
      tickets:   `${BASE}/tickets`,
      matches:   `${BASE}/matches`,
      officials: `${BASE}/officials`,
    },
  });
});

app.get(`${BASE}/health`, (req, res) => {
  res.json({ success: true, status: "healthy", uptime: process.uptime(), memory: process.memoryUsage() });
});

// ─── API ROUTES ───────────────────────────────────────────────────────────────
app.use(`${BASE}/auth`,       authRouter);
app.use(`${BASE}/news`,       newsRouter);
app.use(`${BASE}/athletes`,   athleteRouter);
app.use(`${BASE}/sports`,     sportsRouter);
app.use(`${BASE}/events`,     eventsRouter);
app.use(`${BASE}/tickets`,    ticketsRouter);
app.use(`${BASE}/matches`,    matchRouter);
app.use(`${BASE}/officials`,  officialsRouter);

// ─── ERROR HANDLERS ───────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── START SERVER ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🏅 ─────────────────────────────────────────`);
  console.log(`   KONI API Server running on port ${PORT}`);
  console.log(`   Base URL : http://localhost:${PORT}${BASE}`);
  console.log(`   Env      : ${process.env.NODE_ENV || "development"}`);
  console.log(`🏅 ─────────────────────────────────────────\n`);
});

export default app;
