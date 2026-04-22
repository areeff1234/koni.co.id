import jwt from "jsonwebtoken";
import { users } from "../data/db.js";

// ─── verifyToken ───────────────────────────────────────────────────────────────
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ success: false, message: "Akses ditolak. Token tidak ditemukan." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "koni_secret");
    const user = users.find(u => u.id === decoded.id);
    if (!user) return res.status(401).json({ success: false, message: "User tidak ditemukan." });
    req.user = { id: user.id, name: user.name, email: user.email, role: user.role };
    next();
  } catch (err) {
    return res.status(403).json({ success: false, message: "Token tidak valid atau sudah kadaluarsa." });
  }
};

// ─── requireAdmin ──────────────────────────────────────────────────────────────
export const requireAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ success: false, message: "Akses hanya untuk admin." });
  }
  next();
};

// ─── requireEditorOrAdmin ─────────────────────────────────────────────────────
export const requireEditorOrAdmin = (req, res, next) => {
  if (!["admin", "editor"].includes(req.user?.role)) {
    return res.status(403).json({ success: false, message: "Akses hanya untuk editor dan admin." });
  }
  next();
};
