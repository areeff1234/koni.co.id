# 🏅 KONI Web — Portal Olahraga Nasional Indonesia v2.0

Aplikasi web **full-stack** KONI — React + Vite (frontend) dan Node.js + Express.js (backend).

---

## ✅ Persyaratan Teknis Terpenuhi

| No | Persyaratan | Implementasi |
|----|---|---|
| 1 | HTML5, CSS3, Responsive Web Design | Semua komponen responsive, CSS Variables, Grid/Flexbox |
| 2 | JavaScript ES6+, Async, Modules | ESM, async/await, fetch API, destructuring, optional chaining |
| 3 | Frontend Framework — React | React 18, JSX, Hooks, Component-based |
| 4 | State Management — Context API | 5 Context: Auth, News, Athlete, Sports, Event |
| 5 | Backend — Node.js + Express.js | REST API lengkap, JWT Auth, bcrypt, CORS, In-memory DB |

---

## 🚀 Cara Menjalankan

### Frontend only (tanpa backend)
```bash
npm install
npm run dev
# → http://localhost:5173
```

### Full Stack (frontend + backend sekaligus)
```bash
npm run install:all    # install semua deps
npm run dev:all        # jalankan keduanya
# Frontend → http://localhost:5173
# Backend  → http://localhost:5000/api/v1
```

### Manual (2 terminal)
```bash
# Terminal 1
cd server && cp .env.example .env && npm run dev

# Terminal 2
npm run dev
```

---

## 🔑 Demo Login

| Role   | Email                | Password   |
|--------|----------------------|------------|
| Admin  | admin@koni.or.id     | admin123   |
| Editor | redaksi@koni.or.id   | redaksi123 |
| User   | user@koni.or.id      | user123    |

> Klik **"Masuk"** di navbar → tekan tombol demo role.

---

## 📡 API Endpoints Utama

```
POST   /api/v1/auth/login               Login + JWT
POST   /api/v1/auth/register            Register akun
GET    /api/v1/news                     List berita
POST   /api/v1/news                     Buat berita (editor/admin)
POST   /api/v1/news/:id/like            Like berita
POST   /api/v1/news/:id/comments        Komentar
GET    /api/v1/athletes                 List atlet
GET    /api/v1/athletes/ranking         Ranking atlet
POST   /api/v1/athletes/:id/verify      Verifikasi atlet
GET    /api/v1/events                   List event
GET    /api/v1/events/live              Event sedang berjalan
POST   /api/v1/events/:id/participants  Registrasi peserta
GET    /api/v1/matches/live             Skor live
PATCH  /api/v1/matches/:id/score        Update skor
POST   /api/v1/tickets/buy              Beli tiket
GET    /api/v1/sports/ranking           Ranking cabor
GET    /api/v1/officials                Daftar wasit
```

---

## 🏗️ Struktur Folder

```
koni-react/          ← Frontend (React + Vite)
  src/
    services/api.js  ← API layer (fetch + async/await)
    context/         ← 5 Context (AuthContext, NewsContext, dll)
    hooks/           ← useApi, useNews, useAthlete, useSports, useEvent
    components/      ← UI + News + Athletes + Sports + Events + Admin
    pages/           ← NewsPage, AthletePage, SportsPage, EventsPage
  vite.config.js     ← Proxy ke backend
  package.json       ← Scripts: dev:all, install:all

server/              ← Backend (Node.js + Express.js)
  index.js           ← Entry point Express
  data/db.js         ← In-memory database
  middleware/
    auth.js          ← JWT verifyToken, requireAdmin
    helpers.js       ← sendSuccess, sendError, paginate
  routes/
    auth.js          ← Login, register, profil
    news.js          ← CRUD berita + like/comment
    athletes.js      ← CRUD atlet + scouting
    sports-events.js ← Sports, Events, Tickets, Matches, Officials
```
