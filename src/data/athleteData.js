// ─── BADGE DEFINITIONS ────────────────────────────────────────────────────────
export const badgeTypes = {
  olimpiade_emas:     { label: "Emas Olimpiade",       icon: "🥇", color: "#FFD700", tier: "legendary" },
  olimpiade_perak:    { label: "Perak Olimpiade",      icon: "🥈", color: "#C0C0C0", tier: "legendary" },
  olimpiade_perunggu: { label: "Perunggu Olimpiade",   icon: "🥉", color: "#CD7F32", tier: "legendary" },
  asian_games_emas:   { label: "Emas Asian Games",     icon: "🏅", color: "#FFD700", tier: "epic" },
  sea_games_emas:     { label: "Emas SEA Games",       icon: "🌟", color: "#F4A228", tier: "epic" },
  rekor_nasional:     { label: "Rekor Nasional",       icon: "📊", color: "#6C63FF", tier: "rare" },
  rekor_dunia:        { label: "Rekor Dunia",          icon: "🌍", color: "#E63946", tier: "legendary" },
  top_atlet:          { label: "Top 10 Dunia",         icon: "⭐", color: "#2A9D8F", tier: "rare" },
  pelatnas_senior:    { label: "Pelatnas Senior",      icon: "💪", color: "#E76F51", tier: "common" },
  debut_nasional:     { label: "Debut Nasional",       icon: "🎯", color: "#4ade80", tier: "common" },
  veteran:            { label: "Veteran 10 Tahun",     icon: "🏛️", color: "#94a3b8", tier: "rare" },
  mvp:                { label: "MVP Turnamen",          icon: "👑", color: "#FFD700", tier: "epic" },
};

// ─── ATHLETES DATA ────────────────────────────────────────────────────────────
export const athletesData = [
  {
    id: 1,
    // Basic info
    name: "Kevin Sanjaya Sukamuljo",
    nickname: "The Minion",
    dob: "1995-08-02",
    age: 29,
    gender: "Laki-laki",
    height: 168,
    weight: 62,
    bloodType: "O",
    religion: "Kristen",
    nationality: "Indonesia",
    province: "Kalimantan Utara",
    phone: "+62 812-xxxx-xxxx",
    email: "kevin.s@koni.or.id",
    address: "Jl. Pelatnas BWF No. 1, Jakarta",
    photo: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80",
    photoFull: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=800&q=80",

    // Sport
    sport: "Bulutangkis",
    sportIcon: "🏸",
    discipline: "Ganda Putra",
    coach: "Herry Iman Pierngadi",
    club: "Djarum Super",
    pelatnas: true,
    status: "aktif",
    verified: true,

    // Rankings
    worldRank: 1,
    nationalRank: 1,
    rankHistory: [
      { month: "Nov 2024", rank: 2 },
      { month: "Des 2024", rank: 1 },
      { month: "Jan 2025", rank: 1 },
      { month: "Feb 2025", rank: 1 },
      { month: "Mar 2025", rank: 1 },
      { month: "Apr 2025", rank: 1 },
    ],

    // Achievements
    achievements: [
      { year: 2021, event: "Olimpiade Tokyo", result: "Emas", location: "Tokyo, Jepang" },
      { year: 2018, event: "Asian Games",     result: "Emas", location: "Jakarta, Indonesia" },
      { year: 2019, event: "BWF World Championships", result: "Emas", location: "Basel, Swiss" },
      { year: 2023, event: "SEA Games",       result: "Emas", location: "Kamboja" },
      { year: 2024, event: "All England",     result: "Emas", location: "Birmingham, UK" },
    ],

    // Match history
    matchHistory: [
      { id: 1, date: "2025-04-14", event: "Thailand Open 2025",        opponent: "Fajar/Rian",           result: "Menang", score: "21-18, 21-15", round: "Final" },
      { id: 2, date: "2025-03-28", event: "All England 2025",          opponent: "Chen Bo Yang/Liu Yi",  result: "Menang", score: "21-19, 19-21, 21-18", round: "Final" },
      { id: 3, date: "2025-02-16", event: "Indonesia Masters 2025",    opponent: "Ahsan/Hendra",         result: "Kalah",  score: "21-18, 18-21, 19-21", round: "Semifinal" },
      { id: 4, date: "2025-01-30", event: "Malaysia Open 2025",        opponent: "Liang Wei Keng/Wang",  result: "Menang", score: "21-17, 21-16", round: "Final" },
      { id: 5, date: "2024-12-10", event: "BWF World Tour Finals 2024",opponent: "Liu Yu Chen/Ou Xuan",  result: "Menang", score: "21-14, 21-18", round: "Final" },
    ],

    // Performance stats
    stats: {
      totalMatches: 342,
      wins: 298,
      losses: 44,
      winRate: 87.1,
      titlesWon: 48,
      pointsEarned: 124500,
      avgMatchDuration: "42 mnt",
      smashSpeed: "N/A",
      consecutiveWins: 18,
    },

    // Performance chart (monthly win rate %)
    performanceChart: [
      { month: "Nov", value: 82 },
      { month: "Des", value: 90 },
      { month: "Jan", value: 88 },
      { month: "Feb", value: 75 },
      { month: "Mar", value: 92 },
      { month: "Apr", value: 95 },
    ],

    // Injury history
    injuries: [
      { id: 1, date: "2023-08-10", type: "Cedera Lutut Kanan", severity: "sedang", recovery: "6 minggu", status: "sembuh", notes: "MRI menunjukkan robekan ligamen ringan. Fisioterapi 3x seminggu." },
      { id: 2, date: "2022-03-15", type: "Keseleo Pergelangan Kaki", severity: "ringan", recovery: "2 minggu", status: "sembuh", notes: "Insiden saat latihan. RICE treatment." },
    ],

    // Training schedule
    trainingSchedule: [
      { day: "Senin",  time: "07:00–10:00", type: "Teknik",     location: "Istora Pelatnas",   intensity: "tinggi" },
      { day: "Senin",  time: "15:00–17:00", type: "Fisik",      location: "Gym Pelatnas",      intensity: "sedang" },
      { day: "Selasa", time: "07:00–10:00", type: "Taktik",     location: "Istora Pelatnas",   intensity: "sedang" },
      { day: "Rabu",   time: "07:00–09:00", type: "Recovery",   location: "Kolam Renang",      intensity: "ringan" },
      { day: "Kamis",  time: "07:00–10:00", type: "Sparring",   location: "Istora Pelatnas",   intensity: "tinggi" },
      { day: "Jumat",  time: "07:00–10:00", type: "Teknik",     location: "Istora Pelatnas",   intensity: "tinggi" },
      { day: "Sabtu",  time: "08:00–11:00", type: "Simulasi",   location: "Istora Pelatnas",   intensity: "tinggi" },
    ],

    // Documents
    documents: [
      { id: 1, name: "KTP",                     type: "identitas",  status: "verified", date: "2024-01-15" },
      { id: 2, name: "Akta Kelahiran",           type: "identitas",  status: "verified", date: "2024-01-15" },
      { id: 3, name: "Sertifikat Medis 2025",    type: "medis",      status: "verified", date: "2025-01-10" },
      { id: 4, name: "Kontrak Pelatnas 2025",    type: "kontrak",    status: "verified", date: "2025-01-01" },
      { id: 5, name: "Paspor",                   type: "identitas",  status: "verified", date: "2023-06-20" },
    ],

    // Badges
    badges: ["olimpiade_emas", "asian_games_emas", "sea_games_emas", "rekor_nasional", "top_atlet", "pelatnas_senior", "mvp", "veteran"],

    joinedYear: 2013,
    bio: "Kevin Sanjaya Sukamuljo adalah salah satu pemain bulu tangkis ganda putra terbaik di dunia. Dikenal dengan julukan 'The Minion' karena posturnya yang kecil namun memiliki smash yang mematikan dan refleks yang luar biasa.",
  },

  {
    id: 2,
    name: "Windy Cantika Aisah",
    nickname: "Si Cantik Perak",
    dob: "2003-09-24",
    age: 21,
    gender: "Perempuan",
    height: 158,
    weight: 49,
    bloodType: "A",
    religion: "Islam",
    nationality: "Indonesia",
    province: "Jawa Barat",
    phone: "+62 813-xxxx-xxxx",
    email: "windy.c@koni.or.id",
    address: "Jl. Pelatnas Angkat Besi, Jakarta",
    photo: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80",
    photoFull: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800&q=80",

    sport: "Angkat Besi",
    sportIcon: "🏋️",
    discipline: "49 kg Putri",
    coach: "Dirdja Wihardja",
    club: "Pelatnas KONI",
    pelatnas: true,
    status: "aktif",
    verified: true,

    worldRank: 2,
    nationalRank: 1,
    rankHistory: [
      { month: "Nov 2024", rank: 3 },
      { month: "Des 2024", rank: 3 },
      { month: "Jan 2025", rank: 2 },
      { month: "Feb 2025", rank: 2 },
      { month: "Mar 2025", rank: 2 },
      { month: "Apr 2025", rank: 2 },
    ],

    achievements: [
      { year: 2021, event: "Olimpiade Tokyo",         result: "Perak",    location: "Tokyo, Jepang" },
      { year: 2022, event: "World Championships",     result: "Emas",     location: "Bogota, Kolombia" },
      { year: 2023, event: "Asian Championships",     result: "Emas",     location: "Jinju, Korea Selatan" },
      { year: 2023, event: "SEA Games",               result: "Emas",     location: "Kamboja" },
      { year: 2024, event: "World Championships",     result: "Perak",    location: "Thailand" },
    ],

    matchHistory: [
      { id: 1, date: "2025-04-05", event: "World Weightlifting Champ 2025", opponent: "Luo Shifang (CHN)",   result: "Perak",  score: "SN:95 | CJ:116 | Total:211", round: "Final" },
      { id: 2, date: "2025-02-20", event: "Asian Championships 2025",       opponent: "Kuo Hsing-Chun (TPE)", result: "Emas",   score: "SN:92 | CJ:115 | Total:207", round: "Final" },
      { id: 3, date: "2024-11-10", event: "World Tour Finals 2024",         opponent: "Deng Wei (CHN)",       result: "Emas",   score: "SN:93 | CJ:113 | Total:206", round: "Final" },
    ],

    stats: {
      totalMatches: 87,
      wins: 71,
      losses: 16,
      winRate: 81.6,
      titlesWon: 12,
      pointsEarned: 45200,
      avgMatchDuration: "25 mnt",
      snatchRecord: "95 kg",
      cleanJerkRecord: "116 kg",
      totalRecord: "211 kg",
    },

    performanceChart: [
      { month: "Nov", value: 78 },
      { month: "Des", value: 80 },
      { month: "Jan", value: 85 },
      { month: "Feb", value: 88 },
      { month: "Mar", value: 82 },
      { month: "Apr", value: 90 },
    ],

    injuries: [
      { id: 1, date: "2024-06-01", type: "Nyeri Punggung Bawah", severity: "sedang", recovery: "4 minggu", status: "sembuh", notes: "Disebabkan teknik angkatan yang salah. Perlu koreksi biomekanik." },
    ],

    trainingSchedule: [
      { day: "Senin",  time: "06:00–09:00", type: "Angkatan Teknis",  location: "Gym Pelatnas", intensity: "tinggi" },
      { day: "Selasa", time: "06:00–09:00", type: "Kekuatan",         location: "Gym Pelatnas", intensity: "tinggi" },
      { day: "Rabu",   time: "07:00–09:00", type: "Recovery & Renang",location: "Kolam Renang", intensity: "ringan" },
      { day: "Kamis",  time: "06:00–09:00", type: "Simulasi Kompetisi",location: "Gym Pelatnas", intensity: "tinggi" },
      { day: "Jumat",  time: "06:00–09:00", type: "Power Training",   location: "Gym Pelatnas", intensity: "sedang" },
      { day: "Sabtu",  time: "07:00–10:00", type: "Latihan Penuh",    location: "Gym Pelatnas", intensity: "tinggi" },
    ],

    documents: [
      { id: 1, name: "KTP / KK",              type: "identitas", status: "verified", date: "2024-02-10" },
      { id: 2, name: "Sertifikat Medis 2025", type: "medis",     status: "verified", date: "2025-01-08" },
      { id: 3, name: "Kontrak Pelatnas 2025", type: "kontrak",   status: "verified", date: "2025-01-01" },
      { id: 4, name: "Ijazah Pendidikan",     type: "pendidikan",status: "pending",  date: "2024-08-20" },
    ],

    badges: ["olimpiade_perak", "sea_games_emas", "rekor_nasional", "top_atlet", "pelatnas_senior"],
    joinedYear: 2018,
    bio: "Windy Cantika Aisah adalah lifter angkat besi berbakat Indonesia yang meraih medali perak di Olimpiade Tokyo 2021 pada usia 17 tahun, menjadikannya salah satu peraih medali olimpiade termuda Indonesia.",
  },

  {
    id: 3,
    name: "Lalu Muhammad Zohri",
    nickname: "Kilat dari Lombok",
    dob: "1999-01-01",
    age: 26,
    gender: "Laki-laki",
    height: 176,
    weight: 68,
    bloodType: "B",
    religion: "Islam",
    nationality: "Indonesia",
    province: "Nusa Tenggara Barat",
    phone: "+62 817-xxxx-xxxx",
    email: "lalu.z@koni.or.id",
    address: "Asrama Pelatnas Atletik, Jakarta",
    photo: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80",
    photoFull: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80",

    sport: "Atletik",
    sportIcon: "🏃",
    discipline: "Lari 100m & 200m",
    coach: "Michael Thompson (USA)",
    club: "Pelatnas KONI",
    pelatnas: true,
    status: "aktif",
    verified: true,

    worldRank: 28,
    nationalRank: 1,
    rankHistory: [
      { month: "Nov 2024", rank: 35 },
      { month: "Des 2024", rank: 33 },
      { month: "Jan 2025", rank: 31 },
      { month: "Feb 2025", rank: 30 },
      { month: "Mar 2025", rank: 29 },
      { month: "Apr 2025", rank: 28 },
    ],

    achievements: [
      { year: 2018, event: "World U-20 Championships", result: "Emas",    location: "Tampere, Finlandia" },
      { year: 2019, event: "SEA Games",                result: "Emas",    location: "Manila, Filipina" },
      { year: 2021, event: "SEA Games",                result: "Emas",    location: "Hanoi, Vietnam" },
      { year: 2023, event: "Asian Athletics Champ",    result: "Perak",   location: "Bangkok, Thailand" },
      { year: 2024, event: "PON XXI",                  result: "Emas",    location: "Aceh-Sumut" },
    ],

    matchHistory: [
      { id: 1, date: "2025-03-15", event: "Asian Athletics Championship 2025", opponent: "Su Bingtian (CHN)",  result: "Perak",  score: "9.98 dtk",  round: "Final 100m" },
      { id: 2, date: "2025-02-08", event: "Kejurnas Atletik 2025",             opponent: "Rekor Nasional",    result: "Emas",   score: "9.94 dtk",  round: "Final 100m" },
      { id: 3, date: "2024-12-01", event: "SEA Athletics Championship",        opponent: "Eric Cray (PHI)",   result: "Emas",   score: "10.01 dtk", round: "Final 100m" },
    ],

    stats: {
      totalMatches: 156,
      wins: 98,
      losses: 58,
      winRate: 62.8,
      titlesWon: 22,
      pointsEarned: 32800,
      personalBest100m: "9.94 dtk",
      personalBest200m: "20.52 dtk",
      reactionTime: "0.128 dtk",
    },

    performanceChart: [
      { month: "Nov", value: 60 },
      { month: "Des", value: 65 },
      { month: "Jan", value: 68 },
      { month: "Feb", value: 72 },
      { month: "Mar", value: 70 },
      { month: "Apr", value: 75 },
    ],

    injuries: [
      { id: 1, date: "2024-04-20", type: "Ketegangan Hamstring", severity: "ringan", recovery: "3 minggu", status: "sembuh", notes: "Overtraining sebelum kompetisi. Istirahat aktif." },
      { id: 2, date: "2023-07-12", type: "Plantar Fasciitis",    severity: "sedang", recovery: "8 minggu", status: "sembuh", notes: "Membutuhkan ortotik khusus untuk alas kaki." },
    ],

    trainingSchedule: [
      { day: "Senin",  time: "06:00–08:30", type: "Sprint Teknis",     location: "Stadion GBK",    intensity: "tinggi" },
      { day: "Selasa", time: "06:00–08:30", type: "Kecepatan Reaksi",  location: "Stadion GBK",    intensity: "tinggi" },
      { day: "Rabu",   time: "07:00–09:00", type: "Aerobik & Core",    location: "Gym Pelatnas",   intensity: "sedang" },
      { day: "Kamis",  time: "06:00–08:30", type: "Interval Training", location: "Stadion GBK",    intensity: "tinggi" },
      { day: "Jumat",  time: "06:00–08:30", type: "Start & Akselerasi",location: "Stadion GBK",    intensity: "tinggi" },
      { day: "Sabtu",  time: "08:00–10:00", type: "Time Trial",        location: "Stadion GBK",    intensity: "tinggi" },
    ],

    documents: [
      { id: 1, name: "KTP",                   type: "identitas", status: "verified", date: "2024-01-20" },
      { id: 2, name: "Sertifikat Medis 2025", type: "medis",     status: "verified", date: "2025-01-05" },
      { id: 3, name: "Kontrak Pelatnas 2025", type: "kontrak",   status: "verified", date: "2025-01-01" },
    ],

    badges: ["sea_games_emas", "rekor_nasional", "debut_nasional", "pelatnas_senior"],
    joinedYear: 2016,
    bio: "Lalu Muhammad Zohri adalah sprinter nasional Indonesia yang mengejutkan dunia dengan meraih emas di Kejuaraan Dunia U-20 2018. Berasal dari keluarga sederhana di Lombok, perjalanan hidupnya menjadi inspirasi jutaan orang Indonesia.",
  },

  {
    id: 4,
    name: "Defia Rosmaniar",
    nickname: "Singa Betina Taekwondo",
    dob: "1996-12-03",
    age: 28,
    gender: "Perempuan",
    height: 165,
    weight: 49,
    bloodType: "AB",
    religion: "Islam",
    nationality: "Indonesia",
    province: "DKI Jakarta",
    phone: "+62 815-xxxx-xxxx",
    email: "defia.r@koni.or.id",
    address: "Jl. Pelatnas Taekwondo, Jakarta",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    photoFull: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80",

    sport: "Taekwondo",
    sportIcon: "🦵",
    discipline: "Poomsae Putri",
    coach: "Lee Sang Yong (KOR)",
    club: "Pelatnas KONI",
    pelatnas: true,
    status: "aktif",
    verified: true,

    worldRank: 1,
    nationalRank: 1,
    rankHistory: [
      { month: "Nov 2024", rank: 1 },
      { month: "Des 2024", rank: 1 },
      { month: "Jan 2025", rank: 1 },
      { month: "Feb 2025", rank: 1 },
      { month: "Mar 2025", rank: 1 },
      { month: "Apr 2025", rank: 1 },
    ],

    achievements: [
      { year: 2018, event: "Asian Games",        result: "Emas",  location: "Jakarta, Indonesia" },
      { year: 2019, event: "World Championships",result: "Emas",  location: "Manchester, UK" },
      { year: 2021, event: "SEA Games",          result: "Emas",  location: "Hanoi, Vietnam" },
      { year: 2023, event: "World Championships",result: "Emas",  location: "Baku, Azerbaijan" },
      { year: 2024, event: "Asian Games",        result: "Emas",  location: "Hangzhou, China" },
    ],

    matchHistory: [
      { id: 1, date: "2025-04-02", event: "World Taekwondo Poomsae 2025", opponent: "Zhao Yanbing (CHN)", result: "Emas",  score: "9.23 / 9.18",  round: "Final" },
      { id: 2, date: "2025-02-14", event: "Asian Poomsae Championship",   opponent: "Lee Ah-Reum (KOR)", result: "Perak", score: "9.15 / 9.20",  round: "Final" },
      { id: 3, date: "2024-11-20", event: "Grand Prix Final 2024",        opponent: "Wu Jing (CHN)",     result: "Emas",  score: "9.28 / 9.14",  round: "Final" },
    ],

    stats: {
      totalMatches: 203,
      wins: 185,
      losses: 18,
      winRate: 91.1,
      titlesWon: 34,
      pointsEarned: 78900,
      avgScore: 9.21,
      highestScore: 9.35,
    },

    performanceChart: [
      { month: "Nov", value: 90 },
      { month: "Des", value: 91 },
      { month: "Jan", value: 89 },
      { month: "Feb", value: 88 },
      { month: "Mar", value: 92 },
      { month: "Apr", value: 94 },
    ],

    injuries: [],

    trainingSchedule: [
      { day: "Senin",    time: "07:00–10:00", type: "Poomsae Teknis",   location: "Dojang Pelatnas", intensity: "tinggi" },
      { day: "Selasa",   time: "07:00–10:00", type: "Kelenturan & Core",location: "Gym Pelatnas",    intensity: "sedang" },
      { day: "Rabu",     time: "07:00–09:00", type: "Yoga & Meditasi",  location: "Studio Yoga",     intensity: "ringan" },
      { day: "Kamis",    time: "07:00–10:00", type: "Simulasi Juri",    location: "Dojang Pelatnas", intensity: "tinggi" },
      { day: "Jumat",    time: "07:00–10:00", type: "Poomsae Penuh",    location: "Dojang Pelatnas", intensity: "tinggi" },
      { day: "Sabtu",    time: "08:00–11:00", type: "Video Analysis",   location: "Ruang Meeting",   intensity: "sedang" },
    ],

    documents: [
      { id: 1, name: "KTP",                   type: "identitas", status: "verified", date: "2024-01-15" },
      { id: 2, name: "Sertifikat Medis 2025", type: "medis",     status: "verified", date: "2025-01-12" },
      { id: 3, name: "Kontrak Pelatnas 2025", type: "kontrak",   status: "verified", date: "2025-01-01" },
      { id: 4, name: "Sertifikat Pelatih Dan", type: "sertifikasi", status: "verified", date: "2023-05-10" },
    ],

    badges: ["asian_games_emas", "sea_games_emas", "rekor_dunia", "top_atlet", "pelatnas_senior", "mvp", "veteran"],
    joinedYear: 2012,
    bio: "Defia Rosmaniar adalah raja poomsae taekwondo dunia. Dengan 5 gelar dunia dan medali emas Asian Games, ia menjadi simbol dominasi Indonesia di cabang olahraga taekwondo poomsae internasional.",
  },
];

// ─── SCOUTING DATA ────────────────────────────────────────────────────────────
export const scoutingData = [
  {
    id: 1,
    name: "Ahmad Fauzi",
    dob: "2008-03-15",
    age: 16,
    province: "Jawa Tengah",
    sport: "Bulutangkis",
    sportIcon: "🏸",
    discipline: "Tunggal Putra",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    currentClub: "PB Djarum Kudus",
    scoutedBy: "Herry Iman Pierngadi",
    scoutDate: "2025-03-20",
    rating: 4.5,
    potential: "Sangat Tinggi",
    status: "review",
    notes: "Refleks luar biasa untuk usianya. Teknik dasar sudah sangat baik. Layak masuk program Junior Pelatnas.",
    achievements: ["Juara Nasional Junior U-17", "Juara Kejurda Jateng"],
    skills: { teknik: 88, fisik: 82, mental: 79, taktik: 75 },
  },
  {
    id: 2,
    name: "Siti Nurhaliza Putri",
    dob: "2007-07-22",
    age: 17,
    province: "Sumatera Barat",
    sport: "Renang",
    sportIcon: "🏊",
    discipline: "100m Gaya Kupu-kupu",
    photo: "https://images.unsplash.com/photo-1494790108755-2616b332c305?w=400&q=80",
    currentClub: "Klub Renang Minang",
    scoutedBy: "Hartono Kusuma",
    scoutDate: "2025-04-01",
    rating: 4.2,
    potential: "Tinggi",
    status: "approved",
    notes: "Waktu terbaik 59.8 detik pada usia 17 tahun sangat menjanjikan. Teknik gaya kupu-kupu hampir sempurna.",
    achievements: ["Rekor PON Junior", "Juara POPNAS 2024"],
    skills: { teknik: 85, fisik: 88, mental: 80, taktik: 72 },
  },
  {
    id: 3,
    name: "Bagas Pratama",
    dob: "2006-11-08",
    age: 18,
    province: "DKI Jakarta",
    sport: "Taekwondo",
    sportIcon: "🦵",
    discipline: "Kyorugi -58kg",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    currentClub: "Dojang Harapan Jakarta",
    scoutedBy: "Lee Sang Yong",
    scoutDate: "2025-04-10",
    rating: 3.8,
    potential: "Sedang-Tinggi",
    status: "pending",
    notes: "Kecepatan tendangan di atas rata-rata. Perlu peningkatan stamina dan strategi bertanding.",
    achievements: ["Juara Kejurnas Junior 2024"],
    skills: { teknik: 80, fisik: 76, mental: 70, taktik: 68 },
  },
  {
    id: 4,
    name: "Rini Wulandari",
    dob: "2009-02-14",
    age: 15,
    province: "Jawa Timur",
    sport: "Panahan",
    sportIcon: "🏹",
    discipline: "Recurve Putri",
    photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&q=80",
    currentClub: "Klub Panahan Surabaya",
    scoutedBy: "Riau Ega Agatha",
    scoutDate: "2025-03-28",
    rating: 4.7,
    potential: "Sangat Tinggi",
    status: "approved",
    notes: "Akurasi 94% pada jarak 70m sangat tidak lazim untuk usia 15 tahun. Kandidat kuat untuk Olimpiade 2028.",
    achievements: ["Rekor Nasional Junior", "Juara Kejurnas U-17 3x"],
    skills: { teknik: 92, fisik: 80, mental: 88, taktik: 85 },
  },
];

// ─── ATHLETE STATS SUMMARY ────────────────────────────────────────────────────
export const athleteSummary = {
  total: 45320,
  active: 38210,
  pelatnas: 842,
  newThisYear: 2840,
  byGender: { male: 28450, female: 16870 },
  bySport: [
    { sport: "Bulutangkis", count: 4200 },
    { sport: "Atletik",     count: 3800 },
    { sport: "Renang",      count: 2900 },
    { sport: "Sepak Bola",  count: 8200 },
    { sport: "Taekwondo",   count: 2100 },
    { sport: "Lainnya",     count: 24120 },
  ],
};
