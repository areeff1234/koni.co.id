// ─── Response Helpers ─────────────────────────────────────────────────────────
export const sendSuccess = (res, data, message = "Berhasil", statusCode = 200) =>
  res.status(statusCode).json({ success: true, message, data });

export const sendError = (res, message = "Terjadi kesalahan", statusCode = 500) =>
  res.status(statusCode).json({ success: false, message });

// ─── Global Error Handler ─────────────────────────────────────────────────────
export const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${req.method} ${req.path}:`, err.message);
  sendError(res, err.message || "Internal server error", err.statusCode || 500);
};

// ─── 404 Handler ──────────────────────────────────────────────────────────────
export const notFound = (req, res) => {
  sendError(res, `Route ${req.method} ${req.path} tidak ditemukan`, 404);
};

// ─── Request Logger ───────────────────────────────────────────────────────────
export const requestLogger = (req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    const color = res.statusCode >= 400 ? "\x1b[31m" : "\x1b[32m";
    console.log(`${color}[${res.statusCode}]\x1b[0m ${req.method} ${req.path} — ${duration}ms`);
  });
  next();
};

// ─── Pagination Helper ────────────────────────────────────────────────────────
export const paginate = (array, page = 1, limit = 10) => {
  const start = (page - 1) * limit;
  const end   = start + limit;
  return {
    data:       array.slice(start, end),
    pagination: {
      total:    array.length,
      page:     Number(page),
      limit:    Number(limit),
      totalPages: Math.ceil(array.length / limit),
      hasNext:  end < array.length,
      hasPrev:  start > 0,
    },
  };
};

// ─── Validate Required Fields ─────────────────────────────────────────────────
export const validateFields = (body, fields) => {
  const missing = fields.filter(f => !body[f] && body[f] !== 0);
  if (missing.length > 0) {
    throw { statusCode: 400, message: `Field wajib tidak lengkap: ${missing.join(", ")}` };
  }
};
