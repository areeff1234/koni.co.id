// ─────────────────────────────────────────────────────────────────────────────
// server/data/db.js
// In-memory database (seeded with real KONI data)
// Replace with MongoDB/PostgreSQL adapter in production
// ─────────────────────────────────────────────────────────────────────────────
import { v4 as uuid } from "uuid";
import bcrypt from "bcryptjs";

// ─── USERS ────────────────────────────────────────────────────────────────────
export const users = [
  {
    id: "u-001",
    name: "Admin KONI",
    email: "admin@koni.or.id",
    password: bcrypt.hashSync("admin123", 10),
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=60&q=80",
    createdAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "u-002",
    name: "Redaksi KONI",
    email: "redaksi@koni.or.id",
    password: bcrypt.hashSync("redaksi123", 10),
    role: "editor",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80",
    createdAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "u-003",
    name: "Pengunjung Demo",
    email: "user@koni.or.id",
    password: bcrypt.hashSync("user123", 10),
    role: "user",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c305?w=60&q=80",
    createdAt: "2025-04-01T00:00:00Z",
  },
];

// ─── NEWS ─────────────────────────────────────────────────────────────────────
export const news = [
  {
    id: "n-001",
    slug: "apriyani-fadia-raih-gelar-thailand-open-2025",
    category: "prestasi",
    title: "Apriyani/Fadia Raih Gelar di Thailand Open 2025",
    excerpt: "Pasangan ganda putri Indonesia tampil dominan sepanjang turnamen dan menutup dengan kemenangan gemilang.",
    content: "Pasangan ganda putri Indonesia, Apriyani Rahayu dan Siti Fadia Silva Ramadhanti, berhasil meraih gelar juara di Thailand Open 2025...",
    date: "2025-04-14",
    author: "Redaksi KONI",
    authorId: "u-002",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1200&q=80",
    tags: ["bulutangkis", "ganda putri", "thailand open"],
    likes: 2341, views: 18420, comments: 87, shares: 412,
    featured: true, trending: true, hot: true, liveReport: false,
    createdAt: "2025-04-14T08:00:00Z",
    updatedAt: "2025-04-14T08:00:00Z",
  },
  {
    id: "n-002",
    slug: "nurul-fajar-pecahkan-rekor-nasional-renang",
    category: "prestasi",
    title: "Nurul Fajar Pecahkan Rekor Nasional 100m Gaya Bebas",
    excerpt: "Atlet muda berusia 19 tahun ini mencatatkan waktu 48.72 detik.",
    content: "Atlet renang muda kebanggaan Indonesia, Nurul Fajar Hidayat, berhasil memecahkan rekor nasional...",
    date: "2025-04-13",
    author: "Budi Santoso",
    authorId: "u-002",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=1200&q=80",
    tags: ["renang", "rekor nasional"],
    likes: 1876, views: 14200, comments: 54, shares: 298,
    featured: false, trending: true, hot: false, liveReport: false,
    createdAt: "2025-04-13T09:00:00Z",
    updatedAt: "2025-04-13T09:00:00Z",
  },
  {
    id: "n-003",
    slug: "indonesia-resmi-tuan-rumah-sea-games-2031",
    category: "nasional",
    title: "Indonesia Resmi Ditunjuk Tuan Rumah SEA Games 2031",
    excerpt: "Keputusan SEAGF menetapkan Indonesia sebagai tuan rumah SEA Games 2031.",
    content: "Southeast Asian Games Federation (SEAGF) secara resmi menunjuk Indonesia sebagai tuan rumah SEA Games 2031...",
    date: "2025-04-10",
    author: "Redaksi KONI",
    authorId: "u-001",
    image: "https://images.unsplash.com/photo-1569517282132-25d22f4573e6?w=1200&q=80",
    tags: ["sea games 2031", "tuan rumah", "nasional"],
    likes: 5820, views: 42100, comments: 213, shares: 1240,
    featured: true, trending: true, hot: true, liveReport: false,
    createdAt: "2025-04-10T10:00:00Z",
    updatedAt: "2025-04-10T10:00:00Z",
  },
  {
    id: "n-004",
    slug: "final-indonesia-masters-live-report",
    category: "event",
    title: "🔴 LIVE: Final Indonesia Masters 2025",
    excerpt: "Ikuti laporan langsung partai final ganda putra Indonesia Masters 2025.",
    content: "LIVE REPORT – Final Ganda Putra Indonesia Masters 2025...",
    date: "2025-04-18",
    author: "Tim Redaksi",
    authorId: "u-002",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&q=80",
    tags: ["live", "indonesia masters", "bulutangkis", "final"],
    likes: 3102, views: 28400, comments: 342, shares: 876,
    featured: true, trending: true, hot: true, liveReport: true,
    createdAt: "2025-04-18T09:00:00Z",
    updatedAt: "2025-04-18T09:00:00Z",
  },
];

// ─── COMMENTS (news) ──────────────────────────────────────────────────────────
export const comments = [
  {
    id: "c-001", newsId: "n-001", userId: "u-003",
    author: "Budi Prasetyo", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80",
    content: "Bangga banget sama Apriyani dan Fadia! 🇮🇩🏸", likes: 142,
    createdAt: "2025-04-14T10:00:00Z",
  },
  {
    id: "c-002", newsId: "n-001", userId: "u-003",
    author: "Andi Kurniawan", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=60&q=80",
    content: "Perjalanan mereka dari junior hingga jadi juara dunia luar biasa!", likes: 89,
    createdAt: "2025-04-14T11:00:00Z",
  },
];

// ─── ATHLETES ─────────────────────────────────────────────────────────────────
export const athletes = [
  {
    id: "a-001",
    name: "Kevin Sanjaya Sukamuljo",
    nickname: "The Minion",
    dob: "1995-08-02",
    age: 29,
    gender: "Laki-laki",
    height: 168, weight: 62,
    sport: "Bulutangkis", sportIcon: "🏸", discipline: "Ganda Putra",
    province: "Kalimantan Utara",
    coach: "Herry Iman Pierngadi",
    club: "Djarum Super",
    pelatnas: true, status: "aktif", verified: true,
    worldRank: 1, nationalRank: 1,
    photo: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80",
    stats: { totalMatches: 342, wins: 298, losses: 44, winRate: 87.1, titlesWon: 48, pointsEarned: 124500 },
    badges: ["olimpiade_emas", "asian_games_emas", "sea_games_emas", "mvp"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-04-14T00:00:00Z",
  },
  {
    id: "a-002",
    name: "Windy Cantika Aisah",
    nickname: "Si Cantik Perak",
    dob: "2003-09-24",
    age: 21,
    gender: "Perempuan",
    height: 158, weight: 49,
    sport: "Angkat Besi", sportIcon: "🏋️", discipline: "49 kg Putri",
    province: "Jawa Barat",
    coach: "Dirdja Wihardja",
    club: "Pelatnas KONI",
    pelatnas: true, status: "aktif", verified: true,
    worldRank: 2, nationalRank: 1,
    photo: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80",
    stats: { totalMatches: 87, wins: 71, losses: 16, winRate: 81.6, titlesWon: 12, pointsEarned: 45200 },
    badges: ["olimpiade_perak", "sea_games_emas", "rekor_nasional"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-04-14T00:00:00Z",
  },
  {
    id: "a-003",
    name: "Lalu Muhammad Zohri",
    nickname: "Kilat dari Lombok",
    dob: "1999-01-01",
    age: 26,
    gender: "Laki-laki",
    height: 176, weight: 68,
    sport: "Atletik", sportIcon: "🏃", discipline: "Lari 100m & 200m",
    province: "Nusa Tenggara Barat",
    coach: "Michael Thompson",
    club: "Pelatnas KONI",
    pelatnas: true, status: "aktif", verified: true,
    worldRank: 28, nationalRank: 1,
    photo: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80",
    stats: { totalMatches: 156, wins: 98, losses: 58, winRate: 62.8, titlesWon: 22, pointsEarned: 32800 },
    badges: ["sea_games_emas", "rekor_nasional"],
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-04-14T00:00:00Z",
  },
];

// ─── SPORTS ───────────────────────────────────────────────────────────────────
export const sports = [
  {
    id: "s-001", slug: "bulutangkis", name: "Bulutangkis", icon: "🏸", color: "#E63946",
    federation: "PBSI", internationalFederation: "BWF", established: 1951,
    headquarter: "Jakarta", status: "aktif",
    description: "Cabang olahraga andalan Indonesia dengan ratusan gelar dunia.",
    stats: { totalAthletes: 4200, activeAthletes: 3800, pelaatnasAthletes: 48, medalsOlimpiade: 22, medalsAsianGames: 38, medalsSEAGames: 95 },
    createdAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "s-002", slug: "angkat-besi", name: "Angkat Besi", icon: "🏋️", color: "#F4A228",
    federation: "PABBSI", internationalFederation: "IWF", established: 1953,
    headquarter: "Jakarta", status: "aktif",
    description: "Sumber medali konsisten Indonesia di kejuaraan internasional.",
    stats: { totalAthletes: 1850, activeAthletes: 1200, pelaatnasAthletes: 28, medalsOlimpiade: 14, medalsAsianGames: 26, medalsSEAGames: 58 },
    createdAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "s-003", slug: "atletik", name: "Atletik", icon: "🏃", color: "#2A9D8F",
    federation: "PASI", internationalFederation: "World Athletics", established: 1950,
    headquarter: "Jakarta", status: "aktif",
    description: "Induk dari segala olahraga dengan basis atlet terbesar Indonesia.",
    stats: { totalAthletes: 8200, activeAthletes: 6500, pelaatnasAthletes: 42, medalsOlimpiade: 3, medalsAsianGames: 18, medalsSEAGames: 72 },
    createdAt: "2025-01-01T00:00:00Z",
  },
];

// ─── EVENTS ───────────────────────────────────────────────────────────────────
export const events = [
  {
    id: "e-001",
    slug: "indonesia-masters-2025",
    name: "Indonesia Masters 2025",
    category: "internasional",
    sport: "Bulutangkis", sportIcon: "🏸", color: "#E63946",
    status: "ongoing", featured: true,
    startDate: "2025-04-14", endDate: "2025-04-20",
    registrationDeadline: "2025-04-01",
    venue: "Istora Gelora Bung Karno", city: "Jakarta Selatan",
    province: "DKI Jakarta", capacity: 7000,
    description: "Turnamen bulutangkis bergengsi BWF Super 500 di Istora Senayan Jakarta.",
    organizer: "PBSI", prize: "USD 440.000", level: "BWF Super 500",
    thumbImage: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&q=80",
    coverImage: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1200&q=80",
    stats: { totalParticipants: 248, totalMatches: 89, matchesCompleted: 54, countries: 18, registeredTickets: 5840, maxTickets: 7000 },
    createdAt: "2025-03-01T00:00:00Z",
    updatedAt: "2025-04-18T00:00:00Z",
  },
  {
    id: "e-002",
    slug: "seleknas-sea-games-2025",
    name: "Seleknas SEA Games 2025",
    category: "nasional",
    sport: "Multi-Cabor", sportIcon: "🌏", color: "#6C63FF",
    status: "upcoming", featured: true,
    startDate: "2025-06-10", endDate: "2025-06-20",
    registrationDeadline: "2025-05-20",
    venue: "Komplek GBK", city: "Jakarta Selatan",
    province: "DKI Jakarta", capacity: 20000,
    description: "Seleksi Nasional untuk menentukan atlet SEA Games 2025 Thailand.",
    organizer: "KONI Pusat", prize: "Kontrak Pelatnas", level: "Seleksi Nasional",
    thumbImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=80",
    coverImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&q=80",
    stats: { totalParticipants: 0, totalMatches: 0, matchesCompleted: 0, countries: 1, registeredTickets: 0, maxTickets: 20000 },
    createdAt: "2025-04-01T00:00:00Z",
    updatedAt: "2025-04-01T00:00:00Z",
  },
];

// ─── TICKETS ──────────────────────────────────────────────────────────────────
export const tickets = [
  { id: "t-001", eventId: "e-001", type: "Kategori A – Tribune Utama", price: 250000, available: 320, total: 500, color: "#FFD700" },
  { id: "t-002", eventId: "e-001", type: "Kategori B – Tribune Samping", price: 150000, available: 580, total: 1000, color: "#C0C0C0" },
  { id: "t-003", eventId: "e-001", type: "Kategori C – Tribune Berdiri", price: 75000, available: 1240, total: 2000, color: "#CD7F32" },
  { id: "t-004", eventId: "e-001", type: "VIP Package", price: 750000, available: 48, total: 100, color: "#a855f7" },
];

// ─── MATCH RESULTS ────────────────────────────────────────────────────────────
export const matchResults = [
  {
    id: "m-001", eventId: "e-001",
    playerA: "Kevin/Marcus", playerB: "Ahsan/Hendra",
    discipline: "MD", round: "Semifinal",
    status: "completed", winner: "A",
    score: "21-18, 18-21, 21-19",
    set1A: 21, set1B: 18, set2A: 18, set2B: 21, set3A: 21, set3B: 19,
    date: "2025-04-14", time: "10:00", court: "Court 1", duration: "68 mnt",
    createdAt: "2025-04-14T10:00:00Z",
  },
  {
    id: "m-002", eventId: "e-001",
    playerA: "Viktor Axelsen", playerB: "Anthony Ginting",
    discipline: "MS", round: "Semifinal",
    status: "live", winner: null,
    score: "21-19, 14-12",
    set1A: 21, set1B: 19, set2A: 14, set2B: 12, set3A: null, set3B: null,
    date: "2025-04-14", time: "16:00", court: "Court 1", duration: "55 mnt",
    createdAt: "2025-04-14T16:00:00Z",
  },
];

// ─── SCOUTING ─────────────────────────────────────────────────────────────────
export const scoutings = [
  {
    id: "sc-001", name: "Ahmad Fauzi", dob: "2008-03-15", age: 16,
    province: "Jawa Tengah", sport: "Bulutangkis", sportIcon: "🏸",
    discipline: "Tunggal Putra", currentClub: "PB Djarum Kudus",
    scoutedBy: "Herry Iman Pierngadi", scoutDate: "2025-03-20",
    rating: 4.5, potential: "Sangat Tinggi", status: "review",
    notes: "Refleks luar biasa untuk usianya.",
    skills: { teknik: 88, fisik: 82, mental: 79, taktik: 75 },
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    createdAt: "2025-03-20T00:00:00Z",
  },
];

// ─── OFFICIALS ────────────────────────────────────────────────────────────────
export const officials = [
  { id: "of-001", name: "Ahmad Firdaus", role: "Wasit Utama", cert: "BWF Grade 1", sport: "Bulutangkis", status: "aktif", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80", createdAt: "2025-01-01T00:00:00Z" },
  { id: "of-002", name: "Surya Dinata",  role: "Wasit Lapangan", cert: "BWF Grade 2", sport: "Bulutangkis", status: "aktif", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80", createdAt: "2025-01-01T00:00:00Z" },
];

// ─── LIVE SCORES (in-memory for WebSocket-like polling) ───────────────────────
export const liveScores = new Map(); // matchId → { set1A, set1B, set2A, set2B, ... }
liveScores.set("m-002", { set1A: 21, set1B: 19, set2A: 14, set2B: 12, status: "live", lastUpdated: Date.now() });
