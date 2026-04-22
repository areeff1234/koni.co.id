import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v4 as uuid } from "uuid";
import { users } from "../data/db.js";
import { verifyToken } from "../middleware/auth.js";
import { sendSuccess, sendError, validateFields } from "../middleware/helpers.js";

const router = Router();

// ─── POST /api/v1/auth/login ──────────────────────────────────────────────────
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    validateFields(req.body, ["email", "password"]);

    const user = users.find(u => u.email === email);
    if (!user) return sendError(res, "Email atau password salah", 401);

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return sendError(res, "Email atau password salah", 401);

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || "koni_secret",
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

    const { password: _, ...userWithoutPassword } = user;
    sendSuccess(res, { token, user: userWithoutPassword }, "Login berhasil");
  } catch (err) {
    sendError(res, err.message, err.statusCode || 500);
  }
});

// ─── POST /api/v1/auth/register ───────────────────────────────────────────────
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    validateFields(req.body, ["name", "email", "password"]);

    if (users.find(u => u.email === email)) {
      return sendError(res, "Email sudah digunakan", 409);
    }

    if (password.length < 6) return sendError(res, "Password minimal 6 karakter", 400);

    const hashed = await bcrypt.hash(password, 10);
    const newUser = {
      id: `u-${uuid()}`,
      name, email,
      password: hashed,
      role: "user",
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=E63946&color=fff`,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);

    const token = jwt.sign(
      { id: newUser.id, role: newUser.role },
      process.env.JWT_SECRET || "koni_secret",
      { expiresIn: "7d" }
    );

    const { password: _, ...userWithoutPassword } = newUser;
    sendSuccess(res, { token, user: userWithoutPassword }, "Registrasi berhasil", 201);
  } catch (err) {
    sendError(res, err.message, err.statusCode || 500);
  }
});

// ─── GET /api/v1/auth/me ──────────────────────────────────────────────────────
router.get("/me", verifyToken, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) return sendError(res, "User tidak ditemukan", 404);
  const { password: _, ...userWithoutPassword } = user;
  sendSuccess(res, userWithoutPassword, "Profil berhasil diambil");
});

// ─── PUT /api/v1/auth/me ──────────────────────────────────────────────────────
router.put("/me", verifyToken, async (req, res) => {
  try {
    const idx = users.findIndex(u => u.id === req.user.id);
    if (idx === -1) return sendError(res, "User tidak ditemukan", 404);

    const { name, avatar, currentPassword, newPassword } = req.body;

    if (newPassword) {
      if (!currentPassword) return sendError(res, "Password lama wajib diisi", 400);
      const isMatch = await bcrypt.compare(currentPassword, users[idx].password);
      if (!isMatch) return sendError(res, "Password lama tidak sesuai", 401);
      users[idx].password = await bcrypt.hash(newPassword, 10);
    }

    if (name) users[idx].name = name;
    if (avatar) users[idx].avatar = avatar;
    users[idx].updatedAt = new Date().toISOString();

    const { password: _, ...updated } = users[idx];
    sendSuccess(res, updated, "Profil berhasil diperbarui");
  } catch (err) {
    sendError(res, err.message, 500);
  }
});

export default router;
