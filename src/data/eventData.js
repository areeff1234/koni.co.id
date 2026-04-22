// ─────────────────────────────────────────────────────────────────────────────
// EVENT DATA — synced with sportsData.js & athleteData.js
// ─────────────────────────────────────────────────────────────────────────────

export const eventCategories = [
  { id: "semua",        label: "Semua",        icon: "🏅" },
  { id: "nasional",     label: "Nasional",     icon: "🇮🇩" },
  { id: "internasional",label: "Internasional",icon: "🌍" },
  { id: "daerah",       label: "Daerah",       icon: "📍" },
  { id: "kejuaraan",    label: "Kejuaraan",    icon: "🏆" },
  { id: "pelatihan",    label: "Pelatihan",    icon: "💪" },
];

export const eventStatusConfig = {
  upcoming:   { label: "Akan Datang",  color: "#6C63FF", bg: "rgba(108,99,255,0.1)" },
  ongoing:    { label: "Berlangsung",  color: "#E63946", bg: "rgba(230,57,70,0.1)"  },
  completed:  { label: "Selesai",      color: "#4ade80", bg: "rgba(74,222,128,0.1)" },
  cancelled:  { label: "Dibatalkan",   color: "#94a3b8", bg: "rgba(148,163,184,0.1)"},
};

// ─── OFFICIALS ────────────────────────────────────────────────────────────────
export const officialsData = [
  { id: 1, name: "Ahmad Firdaus",    role: "Wasit Utama",     cert: "BWF Grade 1",       sport: "Bulutangkis", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",  status: "aktif" },
  { id: 2, name: "Surya Dinata",     role: "Wasit Lapangan",  cert: "BWF Grade 2",       sport: "Bulutangkis", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80",  status: "aktif" },
  { id: 3, name: "Kartini Wulandari",role: "Juri Teknis",     cert: "IWF Level A",       sport: "Angkat Besi", photo: "https://images.unsplash.com/photo-1494790108755-2616b332c305?w=80&q=80",  status: "aktif" },
  { id: 4, name: "Bambang Eko",      role: "Starter",         cert: "World Athletics L2",sport: "Atletik",     photo: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=80&q=80",  status: "aktif" },
  { id: 5, name: "Lee Sun Ho",       role: "Head Referee",    cert: "WT Grade 1",        sport: "Taekwondo",   photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&q=80",  status: "aktif" },
  { id: 6, name: "Rini Anggraeni",   role: "Wasit Renang",    cert: "World Aquatics L1", sport: "Renang",      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80",  status: "aktif" },
];

// ─── EVENTS ───────────────────────────────────────────────────────────────────
export const eventsData = [
  {
    id: 1,
    slug: "indonesia-masters-2025",
    name: "Indonesia Masters 2025",
    shortName: "INA Masters",
    category: "internasional",
    sport: "Bulutangkis",
    sportIcon: "🏸",
    color: "#E63946",
    status: "ongoing",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1200&q=80",
    thumbImage: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&q=80",

    // Dates
    startDate: "2025-04-14",
    endDate:   "2025-04-20",
    registrationDeadline: "2025-04-01",

    // Location
    venue: "Istora Gelora Bung Karno",
    city:  "Jakarta Selatan",
    province: "DKI Jakarta",
    capacity: 7000,
    address: "Jl. Pintu Satu Senayan, Jakarta",
    mapUrl: "https://maps.google.com",

    // Details
    description: "Indonesia Masters adalah turnamen bulu tangkis bergengsi BWF Super 500 yang diselenggarakan setiap tahun di Istora Senayan Jakarta. Turnamen ini menjadi ajang pembuktian para atlet terbaik dunia sekaligus menjadi kebanggaan tuan rumah Indonesia.",
    organizer: "PBSI (Persatuan Bulutangkis Seluruh Indonesia)",
    prize: "USD 440.000",
    level: "BWF Super 500",
    disciplines: ["MS", "WS", "MD", "WD", "XD"],

    // Stats
    stats: {
      totalParticipants: 248,
      totalMatches:      89,
      matchesCompleted:  54,
      countries:         18,
      registeredTickets: 5840,
      maxTickets:        7000,
    },

    // Tickets
    tickets: [
      { id: 1, type: "Kategori A – Tribune Utama", price: 250000, available: 320,  total: 500,  color: "#FFD700" },
      { id: 2, type: "Kategori B – Tribune Samping",price: 150000, available: 580,  total: 1000, color: "#C0C0C0" },
      { id: 3, type: "Kategori C – Tribune Berdiri", price: 75000,  available: 1240, total: 2000, color: "#CD7F32" },
      { id: 4, type: "VIP Package",                 price: 750000, available: 48,   total: 100,  color: "#a855f7" },
    ],

    // Participants
    participants: [
      { id: 1, name: "Kevin Sanjaya / Marcus Gideon", country: "🇮🇩 Indonesia", discipline: "MD", seeded: 1, status: "active", athlete_id: 1 },
      { id: 2, name: "Ahsan / Hendra Setiawan",       country: "🇮🇩 Indonesia", discipline: "MD", seeded: 3, status: "active" },
      { id: 3, name: "Liang Wei Keng / Wang Chang",   country: "🇨🇳 China",     discipline: "MD", seeded: 2, status: "active" },
      { id: 4, name: "Fajar Alfian / Muhammad Rian",  country: "🇮🇩 Indonesia", discipline: "MD", seeded: 4, status: "active" },
      { id: 5, name: "Apriyani / Fadia",              country: "🇮🇩 Indonesia", discipline: "WD", seeded: 1, status: "active" },
      { id: 6, name: "Zheng Yu / Li Wen Mei",         country: "🇨🇳 China",     discipline: "WD", seeded: 2, status: "active" },
    ],

    // Schedule (matches)
    schedule: [
      {
        date: "2025-04-14",
        sessions: [
          {
            id: 1, time: "10:00", court: "Court 1", discipline: "MD",
            playerA: "Kevin/Marcus", playerB: "Ahsan/Hendra",
            status: "completed", scoreA: "21-18, 18-21, 21-19", winner: "A",
            set1A: 21, set1B: 18, set2A: 18, set2B: 21, set3A: 21, set3B: 19,
            round: "Semifinal", duration: "68 mnt", officials: [1,2],
          },
          {
            id: 2, time: "13:00", court: "Court 2", discipline: "WD",
            playerA: "Apriyani/Fadia", playerB: "Zheng Yu/Li Wen Mei",
            status: "completed", scoreA: "21-15, 21-18", winner: "A",
            set1A: 21, set1B: 15, set2A: 21, set2B: 18, set3A: null, set3B: null,
            round: "Semifinal", duration: "42 mnt", officials: [1],
          },
          {
            id: 3, time: "16:00", court: "Court 1", discipline: "MS",
            playerA: "Viktor Axelsen", playerB: "Anthony Ginting",
            status: "live", scoreA: "21-19, 14-…", winner: null,
            set1A: 21, set1B: 19, set2A: 14, set2B: 12, set3A: null, set3B: null,
            round: "Semifinal", duration: "55 mnt", officials: [2],
          },
        ],
      },
      {
        date: "2025-04-20",
        sessions: [
          {
            id: 4, time: "11:00", court: "Court 1", discipline: "MD",
            playerA: "Kevin/Marcus", playerB: "Liang Wei Keng/Wang Chang",
            status: "upcoming", scoreA: null, winner: null,
            round: "Final", duration: null, officials: [1,2],
          },
          {
            id: 5, time: "14:00", court: "Court 1", discipline: "WD",
            playerA: "Apriyani/Fadia", playerB: "Nami Matsuyama/Chiharu Shida",
            status: "upcoming", scoreA: null, winner: null,
            round: "Final", duration: null, officials: [1],
          },
        ],
      },
    ],

    // Bracket (MD)
    bracket: {
      discipline: "MD",
      rounds: [
        {
          name: "Perempat Final",
          matches: [
            { id: "b1", teamA: "Kevin/Marcus (1)",  teamB: "Fajar/Rian (4)",      winner: "A", score: "21-16, 21-14" },
            { id: "b2", teamA: "Ahsan/Hendra (3)",  teamB: "Liu Yu Chen/Ou (8)",  winner: "A", score: "21-18, 18-21, 21-17" },
            { id: "b3", teamA: "Liang/Wang (2)",    teamB: "Takuro/Yugo (5)",     winner: "A", score: "21-19, 21-16" },
            { id: "b4", teamA: "Kim/Seo (6)",       teamB: "Sabar/Reza (7)",      winner: "B", score: "19-21, 21-18, 18-21" },
          ],
        },
        {
          name: "Semifinal",
          matches: [
            { id: "b5", teamA: "Kevin/Marcus (1)",  teamB: "Ahsan/Hendra (3)",   winner: "A", score: "21-18, 18-21, 21-19" },
            { id: "b6", teamA: "Liang/Wang (2)",    teamB: "Sabar/Reza",         winner: "A", score: "21-15, 21-17" },
          ],
        },
        {
          name: "Final",
          matches: [
            { id: "b7", teamA: "Kevin/Marcus (1)",  teamB: "Liang/Wang (2)",     winner: null, score: null },
          ],
        },
      ],
    },

    // Results
    results: [
      { discipline: "MD", gold: "Kevin / Marcus",     silver: "Liang / Wang",     bronze: "Ahsan / Hendra",     status: "ongoing" },
      { discipline: "WD", gold: "TBD",                silver: "TBD",              bronze: "Apriyani / Fadia",   status: "ongoing" },
      { discipline: "MS", gold: "TBD",                silver: "TBD",              bronze: null,                  status: "ongoing" },
    ],

    // Registered officials
    officials: [1, 2],
  },

  {
    id: 2,
    slug: "kejurnas-atletik-2025",
    name: "Kejuaraan Nasional Atletik 2025",
    shortName: "Kejurnas Atletik",
    category: "nasional",
    sport: "Atletik",
    sportIcon: "🏃",
    color: "#2A9D8F",
    status: "completed",
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1200&q=80",
    thumbImage: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&q=80",

    startDate: "2025-02-05",
    endDate:   "2025-02-08",
    registrationDeadline: "2025-01-25",

    venue: "Stadion Utama Gelora Bung Karno",
    city:  "Jakarta Selatan",
    province: "DKI Jakarta",
    capacity: 15000,
    address: "Jl. Pintu Satu Senayan",

    description: "Kejuaraan Nasional Atletik 2025 merupakan ajang seleksi dan pembuktian atlet atletik terbaik Indonesia. Turnamen ini menampung seluruh nomor atletik dari lari jarak pendek hingga lempar.",
    organizer: "PASI",
    prize: "Rp 500 Juta",
    level: "Nasional A",
    disciplines: ["100m PA", "100m PI", "200m PA", "400m PA", "800m PA", "1500m", "5000m", "110m gawang", "Lompat Jauh", "Tolak Peluru"],

    stats: {
      totalParticipants: 412,
      totalMatches: 124,
      matchesCompleted: 124,
      countries: 1,
      registeredTickets: 3200,
      maxTickets: 15000,
    },

    tickets: [
      { id: 1, type: "Tribune A",         price: 100000, available: 0,    total: 800,  color: "#FFD700" },
      { id: 2, type: "Tribune B",         price: 50000,  available: 0,    total: 2000, color: "#C0C0C0" },
      { id: 3, type: "Tribune Umum",      price: 25000,  available: 0,    total: 5000, color: "#CD7F32" },
    ],

    participants: [
      { id: 1, name: "Lalu Muhammad Zohri", country: "🇮🇩 Indonesia", discipline: "100m PA", seeded: 1, status: "active", athlete_id: 3 },
      { id: 2, name: "Nurul Ikhsan",        country: "🇮🇩 Indonesia", discipline: "100m PA", seeded: 2, status: "active" },
      { id: 3, name: "Erwin Tanaka",        country: "🇮🇩 Indonesia", discipline: "200m PA", seeded: 1, status: "active" },
    ],

    schedule: [
      {
        date: "2025-02-08",
        sessions: [
          { id: 6, time: "09:00", court: "Lintasan Utama", discipline: "100m PA Final",
            playerA: "Lalu M. Zohri", playerB: "Nurul Ikhsan",
            status: "completed", scoreA: "9.94 dtk", winner: "A",
            set1A: null, set1B: null, round: "Final", duration: "10 dtk", officials: [4] },
        ],
      },
    ],

    bracket: null,

    results: [
      { discipline: "100m PA", gold: "Lalu M. Zohri (9.94 dtk)",    silver: "Nurul Ikhsan (10.02 dtk)", bronze: "Erwin Tanaka (10.11 dtk)", status: "final" },
      { discipline: "100m PI", gold: "Alvin Tehupeiory (11.38 dtk)", silver: "Eki Febri (11.52 dtk)",   bronze: "Nanda Mei (11.61 dtk)",    status: "final" },
      { discipline: "400m PA", gold: "Ihsan Rifandi (45.9 dtk)",     silver: "Agus Supriyanto (46.3)",  bronze: "Bagas Putra (46.8 dtk)",   status: "final" },
    ],

    officials: [4],
  },

  {
    id: 3,
    slug: "world-weightlifting-championship-2025",
    name: "World Weightlifting Championship 2025",
    shortName: "WWC 2025",
    category: "internasional",
    sport: "Angkat Besi",
    sportIcon: "🏋️",
    color: "#F4A228",
    status: "completed",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80",
    thumbImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",

    startDate: "2025-04-01",
    endDate:   "2025-04-07",
    registrationDeadline: "2025-03-01",

    venue: "IMPACT Arena",
    city:  "Nonthaburi",
    province: "Bangkok, Thailand",
    capacity: 8000,
    address: "99 Popular Road, Nonthaburi, Thailand",

    description: "Kejuaraan Dunia Angkat Besi IWF 2025 menjadi panggung terbesar para lifter terbaik dunia. Indonesia mengirimkan 4 atlet terbaiknya termasuk Windy Cantika dan Eko Yuli.",
    organizer: "IWF & TAWA",
    prize: "USD 220.000",
    level: "World Championship",
    disciplines: ["49kg PI", "55kg PI", "61kg PI", "49kg PA", "55kg PA", "61kg PA", "73kg PA"],

    stats: {
      totalParticipants: 318,
      totalMatches: 318,
      matchesCompleted: 318,
      countries: 68,
      registeredTickets: 6200,
      maxTickets: 8000,
    },

    tickets: [
      { id: 1, type: "Tribun VIP", price: 1200000, available: 0,   total: 200,  color: "#FFD700" },
      { id: 2, type: "Tribun A",   price: 600000,  available: 0,   total: 800,  color: "#C0C0C0" },
      { id: 3, type: "Tribun B",   price: 300000,  available: 0,   total: 2000, color: "#CD7F32" },
    ],

    participants: [
      { id: 1, name: "Windy Cantika Aisah",    country: "🇮🇩 Indonesia", discipline: "49kg PI", seeded: 2, status: "active", athlete_id: 2 },
      { id: 2, name: "Eko Yuli Irawan",        country: "🇮🇩 Indonesia", discipline: "73kg PA", seeded: 1, status: "active" },
      { id: 3, name: "Luo Shifang",            country: "🇨🇳 China",     discipline: "49kg PI", seeded: 1, status: "active" },
    ],

    schedule: [
      {
        date: "2025-04-05",
        sessions: [
          { id: 7, time: "14:00", court: "Platform A", discipline: "49kg PI Final",
            playerA: "Windy Cantika (INA)", playerB: "Luo Shifang (CHN)",
            status: "completed", scoreA: "Total: 211 kg", winner: "B",
            set1A: null, set1B: null, round: "Final", duration: "25 mnt", officials: [3] },
        ],
      },
    ],

    bracket: null,

    results: [
      { discipline: "49kg PI", gold: "Luo Shifang (CHN) – 214kg", silver: "Windy Cantika (INA) – 211kg", bronze: "Kuo Hsing-Chun (TPE) – 208kg", status: "final" },
      { discipline: "73kg PA", gold: "Eko Yuli Irawan (INA) – 357kg", silver: "Chen Lijun (CHN) – 354kg", bronze: "Arli Chontuk (KAZ) – 349kg", status: "final" },
    ],

    officials: [3],
  },

  {
    id: 4,
    slug: "sea-games-2025-qualifier",
    name: "Seleknas SEA Games 2025",
    shortName: "Seleknas SEA Games",
    category: "nasional",
    sport: "Multi-Cabor",
    sportIcon: "🌏",
    color: "#6C63FF",
    status: "upcoming",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&q=80",
    thumbImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=80",

    startDate: "2025-06-10",
    endDate:   "2025-06-20",
    registrationDeadline: "2025-05-20",

    venue: "Komplek GBK",
    city:  "Jakarta Selatan",
    province: "DKI Jakarta",
    capacity: 20000,
    address: "Jl. Pintu Satu Senayan, Jakarta",

    description: "Seleksi Nasional untuk menentukan atlet yang akan mewakili Indonesia di SEA Games 2025 Thailand. Seleksi melibatkan 28 cabang olahraga dengan total 320 kuota atlet.",
    organizer: "KONI Pusat",
    prize: "Kontrak Pelatnas",
    level: "Seleksi Nasional",
    disciplines: ["Bulutangkis", "Atletik", "Renang", "Angkat Besi", "Taekwondo", "Panahan", "dan 22 cabor lainnya"],

    stats: {
      totalParticipants: 0,
      totalMatches: 0,
      matchesCompleted: 0,
      countries: 1,
      registeredTickets: 0,
      maxTickets: 20000,
    },

    tickets: [
      { id: 1, type: "Tribune Utama", price: 0,     available: 10000, total: 10000, color: "#4ade80", note: "Gratis" },
      { id: 2, type: "VIP Area",      price: 250000, available: 500,  total: 500,   color: "#FFD700" },
    ],

    participants: [],

    schedule: [],
    bracket: null,
    results: [],
    officials: [1, 2, 3, 4, 5, 6],
  },
];

// ─── CALENDAR (all events summary for calendar view) ─────────────────────────
export const calendarEvents = [
  { id: 1,  date: "2025-04-14", name: "Indonesia Masters 2025",         sport: "Bulutangkis", color: "#E63946", status: "ongoing"   },
  { id: 2,  date: "2025-04-20", name: "Indonesia Masters – Final",      sport: "Bulutangkis", color: "#E63946", status: "ongoing"   },
  { id: 3,  date: "2025-05-10", name: "Thomas & Uber Cup 2025",         sport: "Bulutangkis", color: "#E63946", status: "upcoming"  },
  { id: 4,  date: "2025-05-20", name: "Deadline Registrasi Seleknas",   sport: "Multi-Cabor", color: "#6C63FF", status: "upcoming"  },
  { id: 5,  date: "2025-06-03", name: "Indonesia Open 2025",            sport: "Bulutangkis", color: "#E63946", status: "upcoming"  },
  { id: 6,  date: "2025-06-10", name: "Seleknas SEA Games 2025",        sport: "Multi-Cabor", color: "#6C63FF", status: "upcoming"  },
  { id: 7,  date: "2025-06-28", name: "World Archery Championship",     sport: "Panahan",     color: "#4ade80", status: "upcoming"  },
  { id: 8,  date: "2025-07-15", name: "IWF Grand Prix",                 sport: "Angkat Besi", color: "#F4A228", status: "upcoming"  },
  { id: 9,  date: "2025-08-20", name: "Taekwondo Grand Prix",           sport: "Taekwondo",   color: "#E76F51", status: "upcoming"  },
  { id: 10, date: "2025-09-12", name: "World Athletics Championship",   sport: "Atletik",     color: "#2A9D8F", status: "upcoming"  },
  { id: 11, date: "2025-10-01", name: "PON Preview – Kejurda Nasional", sport: "Multi-Cabor", color: "#6C63FF", status: "upcoming"  },
  { id: 12, date: "2025-12-09", name: "SEA Games 2025 Thailand",        sport: "Multi-Cabor", color: "#6C63FF", status: "upcoming"  },
];

// ─── EVENT SUMMARY ────────────────────────────────────────────────────────────
export const eventSummary = {
  totalEvents:     eventsData.length,
  ongoingEvents:   eventsData.filter(e => e.status === "ongoing").length,
  upcomingEvents:  eventsData.filter(e => e.status === "upcoming").length,
  completedEvents: eventsData.filter(e => e.status === "completed").length,
};
