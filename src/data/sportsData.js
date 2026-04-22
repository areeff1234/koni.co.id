// ─── SPORTS DATA ──────────────────────────────────────────────────────────────
// Sinkron dengan athleteData.js (sport field) dan mockData.js (sportsCategories)

export const sportsData = [
  {
    id: 1,
    slug: "bulutangkis",
    name: "Bulutangkis",
    icon: "🏸",
    color: "#E63946",
    colorSecondary: "#ff6b78",
    coverImage: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1200&q=80",
    thumbImage: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&q=80",
    federation: "PBSI (Persatuan Bulutangkis Seluruh Indonesia)",
    federationLogo: "🏸",
    internationalFederation: "BWF (Badminton World Federation)",
    established: 1951,
    headquarter: "Jakarta Pusat, DKI Jakarta",
    website: "pbsi.id",
    status: "aktif",

    description: "Bulutangkis adalah salah satu cabang olahraga andalan Indonesia yang telah menorehkan prestasi terbaik di kancah internasional. Sejak meraih emas pertama di Olimpiade 1992, Indonesia terus menjadi kekuatan dominan dunia. Dengan ratusan klub di seluruh penjuru negeri dan sistem pembinaan yang terstruktur, cabang ini melahirkan atlet-atlet kelas dunia secara berkelanjutan.",

    disciplines: ["Tunggal Putra", "Tunggal Putri", "Ganda Putra", "Ganda Putri", "Ganda Campuran"],

    stats: {
      totalAthletes: 4200,
      activeAthletes: 3800,
      pelaatnasAthletes: 48,
      totalClubs: 842,
      medalsOlimpiade: 22,
      medalsAsianGames: 38,
      medalsSEAGames: 95,
      worldChampionsTitles: 45,
      worldRankTop10: 8,
      annualBudget: "Rp 45 Miliar",
    },

    performanceHistory: [
      { year: 2019, medals: 12, rank: 1 },
      { year: 2020, medals: 8,  rank: 1 },
      { year: 2021, medals: 15, rank: 1 },
      { year: 2022, medals: 11, rank: 2 },
      { year: 2023, medals: 18, rank: 1 },
      { year: 2024, medals: 14, rank: 1 },
    ],

    monthlyPerformance: [
      { month: "Nov", win: 18, lose: 4 },
      { month: "Des", win: 22, lose: 3 },
      { month: "Jan", win: 15, lose: 5 },
      { month: "Feb", win: 20, lose: 2 },
      { month: "Mar", win: 25, lose: 1 },
      { month: "Apr", win: 19, lose: 3 },
    ],

    recentEvents: [
      { id: 1, name: "Indonesia Masters 2025",     date: "2025-04-14", location: "Istora Senayan, Jakarta", status: "selesai",   medalsWon: 3 },
      { id: 2, name: "All England 2025",           date: "2025-03-12", location: "Birmingham, UK",          status: "selesai",   medalsWon: 2 },
      { id: 3, name: "Thomas & Uber Cup 2025",     date: "2025-05-10", location: "Chengdu, China",          status: "upcoming",  medalsWon: null },
      { id: 4, name: "Indonesia Open 2025",        date: "2025-06-03", location: "Istora Senayan, Jakarta", status: "upcoming",  medalsWon: null },
    ],

    topAthletes: [1, 2],  // reference to athleteData IDs
    athleteIds: [1],

    orgStructure: {
      ketua:    { name: "Agung Firman Sampurna",   title: "Ketua Umum PBSI",         photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" },
      sekjen:   { name: "Ricky Soebagdja",          title: "Sekretaris Jenderal",       photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
      bendahara:{ name: "Susi Susanti",             title: "Bendahara Umum",            photo: "https://images.unsplash.com/photo-1494790108755-2616b332c305?w=100&q=80" },
      bidang: [
        { name: "Rexy Mainaky",         title: "Kabit Pembinaan & Prestasi" },
        { name: "Christian Hadinata",   title: "Kabit Pendidikan & Pelatihan" },
        { name: "Markis Kido",          title: "Kabit Hubungan Luar Negeri" },
        { name: "Taufik Hidayat",       title: "Kabit Atlet & Kompetisi" },
      ],
      pelatih: [
        { name: "Herry Iman Pierngadi", title: "Pelatih Kepala Ganda Putra",   discipline: "Ganda Putra" },
        { name: "Rionny Mainaky",       title: "Pelatih Kepala Ganda Putri",   discipline: "Ganda Putri" },
        { name: "Hendry Saputra",       title: "Pelatih Kepala Tunggal Putra", discipline: "Tunggal Putra" },
        { name: "Irwansyah",            title: "Pelatih Kepala Tunggal Putri", discipline: "Tunggal Putri" },
        { name: "Richard Mainaky",      title: "Pelatih Kepala Ganda Campuran",discipline: "Ganda Campuran" },
      ],
    },

    achievements: [
      { year: 2024, event: "Olimpiade Paris",         result: "2 Emas, 1 Perak" },
      { year: 2023, event: "BWF World Championships", result: "Juara Umum" },
      { year: 2023, event: "SEA Games Kamboja",       result: "5 Emas" },
      { year: 2022, event: "Thomas Cup",              result: "Juara" },
      { year: 2021, event: "Olimpiade Tokyo",         result: "2 Emas, 1 Perak, 1 Perunggu" },
    ],

    trainingCenters: [
      { name: "Pelatnas Cipayung",      city: "Jakarta Timur", capacity: 60,  type: "Senior" },
      { name: "Djarum Kudus",           city: "Kudus",         capacity: 120, type: "Junior/Senior" },
      { name: "PB Jaya Raya",           city: "Jakarta",       capacity: 80,  type: "Junior" },
      { name: "PB Exist",               city: "Jakarta",       capacity: 50,  type: "Junior/Senior" },
    ],
  },

  {
    id: 2,
    slug: "angkat-besi",
    name: "Angkat Besi",
    icon: "🏋️",
    color: "#F4A228",
    colorSecondary: "#f9c56a",
    coverImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80",
    thumbImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
    federation: "PABBSI (Persatuan Angkat Besi, Binaraga & Angkat Berat Indonesia)",
    federationLogo: "🏋️",
    internationalFederation: "IWF (International Weightlifting Federation)",
    established: 1953,
    headquarter: "Jakarta Selatan, DKI Jakarta",
    website: "pabbsi.or.id",
    status: "aktif",

    description: "Angkat besi merupakan cabang olahraga yang telah menjadi sumber medali konsisten bagi Indonesia di kejuaraan internasional. Dengan teknik yang presisi dan kekuatan fisik yang luar biasa, atlet-atlet Indonesia mampu bersaing dengan lifter terbaik dunia. Program pembinaan usia dini yang sistematis menjadi kunci keberhasilan Indonesia di cabang olahraga ini.",

    disciplines: ["Snatch", "Clean & Jerk", "Total", "49kg", "55kg", "61kg", "67kg", "73kg", "81kg", "89kg", "96kg", "102kg", "+109kg"],

    stats: {
      totalAthletes: 1850,
      activeAthletes: 1200,
      pelaatnasAthletes: 28,
      totalClubs: 245,
      medalsOlimpiade: 14,
      medalsAsianGames: 26,
      medalsSEAGames: 58,
      worldChampionsTitles: 18,
      worldRankTop10: 5,
      annualBudget: "Rp 22 Miliar",
    },

    performanceHistory: [
      { year: 2019, medals: 7,  rank: 3 },
      { year: 2020, medals: 5,  rank: 4 },
      { year: 2021, medals: 10, rank: 2 },
      { year: 2022, medals: 8,  rank: 3 },
      { year: 2023, medals: 12, rank: 2 },
      { year: 2024, medals: 9,  rank: 2 },
    ],

    monthlyPerformance: [
      { month: "Nov", win: 8,  lose: 3 },
      { month: "Des", win: 10, lose: 2 },
      { month: "Jan", win: 7,  lose: 4 },
      { month: "Feb", win: 11, lose: 1 },
      { month: "Mar", win: 9,  lose: 3 },
      { month: "Apr", win: 12, lose: 2 },
    ],

    recentEvents: [
      { id: 1, name: "World Weightlifting Championship 2025", date: "2025-04-05", location: "Phuket, Thailand",    status: "selesai",  medalsWon: 3 },
      { id: 2, name: "Asian Championships 2025",             date: "2025-02-20", location: "Jinju, Korea Selatan",status: "selesai",  medalsWon: 2 },
      { id: 3, name: "IWF Grand Prix 2025",                  date: "2025-07-15", location: "Almaty, Kazakhstan",  status: "upcoming", medalsWon: null },
    ],

    athleteIds: [2],

    orgStructure: {
      ketua:    { name: "Bambang Siswanto",    title: "Ketua Umum PABBSI",         photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" },
      sekjen:   { name: "Hendra Gunawan",       title: "Sekretaris Jenderal",        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
      bendahara:{ name: "Sri Wahyuni",          title: "Bendahara Umum",             photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" },
      bidang: [
        { name: "Eko Yuli Irawan",    title: "Kabit Pembinaan & Prestasi" },
        { name: "Dirdja Wihardja",    title: "Kabit Pendidikan & Pelatihan" },
        { name: "Nurul Akmal",        title: "Kabit Atlet & Kompetisi" },
      ],
      pelatih: [
        { name: "Dirdja Wihardja",  title: "Pelatih Kepala Putri",  discipline: "49kg–64kg Putri" },
        { name: "Triyatno",         title: "Pelatih Kepala Putra",  discipline: "61kg–73kg Putra" },
        { name: "Imam Safii",       title: "Pelatih Kelas Berat",   discipline: "81kg–109kg Putra" },
      ],
    },

    achievements: [
      { year: 2024, event: "World Championships",  result: "3 Emas, 2 Perak" },
      { year: 2023, event: "Asian Championships",  result: "Juara Umum" },
      { year: 2021, event: "Olimpiade Tokyo",      result: "1 Perak, 2 Perunggu" },
      { year: 2022, event: "Asian Games",          result: "2 Emas, 3 Perak" },
    ],

    trainingCenters: [
      { name: "Pelatnas Cibubur",       city: "Jakarta Timur", capacity: 40,  type: "Senior" },
      { name: "Pemusatan Latihan Jawa Tengah", city: "Semarang", capacity: 60, type: "Junior/Senior" },
    ],
  },

  {
    id: 3,
    slug: "atletik",
    name: "Atletik",
    icon: "🏃",
    color: "#2A9D8F",
    colorSecondary: "#3abcad",
    coverImage: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1200&q=80",
    thumbImage: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&q=80",
    federation: "PASI (Persatuan Atletik Seluruh Indonesia)",
    federationLogo: "🏃",
    internationalFederation: "World Athletics",
    established: 1950,
    headquarter: "Jakarta Pusat, DKI Jakarta",
    website: "pasi.or.id",
    status: "aktif",

    description: "Atletik adalah cabang olahraga yang mencakup berbagai nomor mulai dari lari, lempar, hingga lompat. Sebagai 'induk dari segala olahraga', atletik memiliki basis atlet terbesar di Indonesia. Lalu Muhammad Zohri yang meraih emas Kejuaraan Dunia U-20 membawa gelombang baru semangat atletik di Indonesia. Program pembibitan nasional terus berjalan di seluruh pelosok nusantara.",

    disciplines: ["Lari 100m", "Lari 200m", "Lari 400m", "Lari 800m", "Lari 1500m", "Lari 5000m", "Lari 10000m", "Maraton", "Lari Gawang", "Estafet", "Lompat Jauh", "Lompat Tinggi", "Lompat Galah", "Lempar Lembing", "Tolak Peluru", "Lempar Cakram"],

    stats: {
      totalAthletes: 8200,
      activeAthletes: 6500,
      pelaatnasAthletes: 42,
      totalClubs: 1240,
      medalsOlimpiade: 3,
      medalsAsianGames: 18,
      medalsSEAGames: 72,
      worldChampionsTitles: 2,
      worldRankTop10: 1,
      annualBudget: "Rp 18 Miliar",
    },

    performanceHistory: [
      { year: 2019, medals: 8,  rank: 5 },
      { year: 2020, medals: 4,  rank: 6 },
      { year: 2021, medals: 11, rank: 4 },
      { year: 2022, medals: 9,  rank: 4 },
      { year: 2023, medals: 14, rank: 3 },
      { year: 2024, medals: 12, rank: 3 },
    ],

    monthlyPerformance: [
      { month: "Nov", win: 12, lose: 8 },
      { month: "Des", win: 15, lose: 6 },
      { month: "Jan", win: 10, lose: 9 },
      { month: "Feb", win: 18, lose: 4 },
      { month: "Mar", win: 14, lose: 7 },
      { month: "Apr", win: 20, lose: 3 },
    ],

    recentEvents: [
      { id: 1, name: "Asian Athletics Championship 2025", date: "2025-03-15", location: "Bangkok, Thailand", status: "selesai",  medalsWon: 2 },
      { id: 2, name: "Kejurnas Atletik 2025",            date: "2025-02-08", location: "Jakarta",           status: "selesai",  medalsWon: 8 },
      { id: 3, name: "World Athletics Championship 2025",date: "2025-09-12", location: "Tokyo, Jepang",     status: "upcoming", medalsWon: null },
    ],

    athleteIds: [3],

    orgStructure: {
      ketua:    { name: "Bob Hippy",         title: "Ketua Umum PASI",            photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" },
      sekjen:   { name: "Tigor M. Tanjung",  title: "Sekretaris Jenderal",         photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
      bendahara:{ name: "Mohamad Sajoto",    title: "Bendahara Umum",              photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" },
      bidang: [
        { name: "Michael Thompson (USA)", title: "Direktur Teknik Lari Pendek" },
        { name: "Suryo Agung Wibowo",     title: "Kabit Pembinaan Sprint" },
        { name: "Triyaningsih",           title: "Kabit Pembinaan Jarak Jauh" },
        { name: "Lalu M. Zohri",          title: "Duta Atletik Indonesia" },
      ],
      pelatih: [
        { name: "Michael Thompson",   title: "Pelatih Sprint Nasional",    discipline: "100m/200m" },
        { name: "Purnomo",            title: "Pelatih Lari Gawang",        discipline: "Gawang 110m/400m" },
        { name: "Agus Prayogo",       title: "Pelatih Jarak Menengah",     discipline: "800m–1500m" },
        { name: "Sri Andono",         title: "Pelatih Lapangan (Field)",   discipline: "Lempar & Lompat" },
      ],
    },

    achievements: [
      { year: 2024, event: "Asian Athletics",        result: "2 Emas, 4 Perak" },
      { year: 2023, event: "SEA Games",              result: "5 Emas" },
      { year: 2018, event: "World U-20 Championships", result: "1 Emas (Lalu Zohri 100m)" },
      { year: 2022, event: "Asian Games",            result: "1 Perak, 3 Perunggu" },
    ],

    trainingCenters: [
      { name: "Stadion GBK Jakarta",     city: "Jakarta Selatan", capacity: 100, type: "Senior" },
      { name: "Pusdiklat Ragunan",       city: "Jakarta Selatan", capacity: 80,  type: "Junior" },
      { name: "Stadion Mandala Krida",   city: "Yogyakarta",      capacity: 60,  type: "Daerah" },
    ],
  },

  {
    id: 4,
    slug: "renang",
    name: "Renang",
    icon: "🏊",
    color: "#6C63FF",
    colorSecondary: "#8b84ff",
    coverImage: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=1200&q=80",
    thumbImage: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=80",
    federation: "PRSI (Persatuan Renang Seluruh Indonesia)",
    federationLogo: "🏊",
    internationalFederation: "World Aquatics (FINA)",
    established: 1951,
    headquarter: "Jakarta Pusat, DKI Jakarta",
    website: "prsi.or.id",
    status: "aktif",

    description: "Renang merupakan salah satu cabang olahraga akuatik terpopuler di Indonesia. Dengan potensi geografis Indonesia sebagai negara kepulauan, renang memiliki basis yang luas. Beberapa atlet renang Indonesia telah mampu menembus standar waktu internasional dan bersaing di level Asia. Program pengembangan bakat usia dini terus berjalan aktif di seluruh provinsi.",

    disciplines: ["Gaya Bebas", "Gaya Punggung", "Gaya Dada", "Gaya Kupu-kupu", "Gaya Ganti Perorangan", "Estafet"],

    stats: {
      totalAthletes: 3200,
      activeAthletes: 2400,
      pelaatnasAthletes: 32,
      totalClubs: 420,
      medalsOlimpiade: 2,
      medalsAsianGames: 12,
      medalsSEAGames: 45,
      worldChampionsTitles: 0,
      worldRankTop10: 2,
      annualBudget: "Rp 16 Miliar",
    },

    performanceHistory: [
      { year: 2019, medals: 5,  rank: 6 },
      { year: 2020, medals: 3,  rank: 7 },
      { year: 2021, medals: 8,  rank: 5 },
      { year: 2022, medals: 7,  rank: 5 },
      { year: 2023, medals: 10, rank: 4 },
      { year: 2024, medals: 9,  rank: 4 },
    ],

    monthlyPerformance: [
      { month: "Nov", win: 9,  lose: 6 },
      { month: "Des", win: 11, lose: 4 },
      { month: "Jan", win: 8,  lose: 7 },
      { month: "Feb", win: 13, lose: 3 },
      { month: "Mar", win: 10, lose: 5 },
      { month: "Apr", win: 14, lose: 4 },
    ],

    recentEvents: [
      { id: 1, name: "World Aquatics Championship 2025", date: "2025-07-14", location: "Singapore",       status: "upcoming", medalsWon: null },
      { id: 2, name: "Asian Swimming Championship 2025", date: "2025-03-22", location: "Kuala Lumpur",    status: "selesai",  medalsWon: 3 },
      { id: 3, name: "Kejurnas Renang 2025",             date: "2025-04-13", location: "Jakarta",         status: "selesai",  medalsWon: 12 },
    ],

    athleteIds: [],

    orgStructure: {
      ketua:    { name: "Anindya Bakrie",     title: "Ketua Umum PRSI",            photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" },
      sekjen:   { name: "Rendy Meidiant",     title: "Sekretaris Jenderal",         photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
      bendahara:{ name: "Rachma Handayani",   title: "Bendahara Umum",              photo: "https://images.unsplash.com/photo-1494790108755-2616b332c305?w=100&q=80" },
      bidang: [
        { name: "I Gede Siman Sudartawa", title: "Kabit Pembinaan & Prestasi" },
        { name: "Hartono Kusuma",          title: "Kabit Pendidikan & Pelatihan" },
        { name: "Nurul Fajar Hidayat",     title: "Duta Renang Nasional" },
      ],
      pelatih: [
        { name: "Hartono Kusuma",    title: "Pelatih Kepala Gaya Bebas",      discipline: "Gaya Bebas" },
        { name: "Arif Pribadi",      title: "Pelatih Kepala Gaya Kupu-kupu",  discipline: "Gaya Kupu-kupu" },
        { name: "Wiwi Wartini",      title: "Pelatih Kepala Gaya Punggung",   discipline: "Gaya Punggung" },
        { name: "Jimmy Sutanto",     title: "Pelatih Kepala Estafet",         discipline: "Estafet" },
      ],
    },

    achievements: [
      { year: 2024, event: "Asian Games",             result: "1 Emas, 2 Perak" },
      { year: 2023, event: "SEA Games",               result: "3 Emas, 5 Perak" },
      { year: 2022, event: "Asian Swimming Champ",    result: "2 Emas" },
      { year: 2021, event: "Olimpiade Tokyo",         result: "Finalis 8 besar" },
    ],

    trainingCenters: [
      { name: "Aquatic Center GBK",          city: "Jakarta Selatan", capacity: 60,  type: "Senior" },
      { name: "Kolam Renang Senayan",        city: "Jakarta Pusat",   capacity: 80,  type: "Junior/Senior" },
      { name: "Pusdiklat Aquatik Surabaya",  city: "Surabaya",        capacity: 50,  type: "Daerah" },
    ],
  },

  {
    id: 5,
    slug: "taekwondo",
    name: "Taekwondo",
    icon: "🦵",
    color: "#E76F51",
    colorSecondary: "#f49070",
    coverImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80",
    thumbImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    federation: "TI (Taekwondo Indonesia)",
    federationLogo: "🦵",
    internationalFederation: "WT (World Taekwondo)",
    established: 1975,
    headquarter: "Jakarta Selatan, DKI Jakarta",
    website: "taekwondoindonesia.org",
    status: "aktif",

    description: "Taekwondo Indonesia telah menjelma menjadi kekuatan besar di kancah taekwondo dunia, khususnya nomor poomsae. Defia Rosmaniar yang menjadi juara dunia berulang kali membuktikan bahwa Indonesia sangat kompetitif di cabang ini. Program pembinaan yang komprehensif dari tingkat daerah hingga nasional terus menghasilkan atlet-atlet berkualitas.",

    disciplines: ["Kyorugi (Bertanding)", "Poomsae (Jurus)", "Kyuk Pa (Pemukulan)"],

    stats: {
      totalAthletes: 2800,
      activeAthletes: 2200,
      pelaatnasAthletes: 24,
      totalClubs: 380,
      medalsOlimpiade: 2,
      medalsAsianGames: 8,
      medalsSEAGames: 32,
      worldChampionsTitles: 8,
      worldRankTop10: 3,
      annualBudget: "Rp 14 Miliar",
    },

    performanceHistory: [
      { year: 2019, medals: 6,  rank: 4 },
      { year: 2020, medals: 4,  rank: 5 },
      { year: 2021, medals: 9,  rank: 3 },
      { year: 2022, medals: 8,  rank: 3 },
      { year: 2023, medals: 13, rank: 2 },
      { year: 2024, medals: 11, rank: 2 },
    ],

    monthlyPerformance: [
      { month: "Nov", win: 10, lose: 3 },
      { month: "Des", win: 12, lose: 2 },
      { month: "Jan", win: 9,  lose: 4 },
      { month: "Feb", win: 14, lose: 1 },
      { month: "Mar", win: 11, lose: 3 },
      { month: "Apr", win: 15, lose: 2 },
    ],

    recentEvents: [
      { id: 1, name: "World Taekwondo Poomsae 2025", date: "2025-04-02", location: "Baku, Azerbaijan",  status: "selesai",  medalsWon: 2 },
      { id: 2, name: "Asian Poomsae Championship",   date: "2025-02-14", location: "Seoul, Korea",      status: "selesai",  medalsWon: 3 },
      { id: 3, name: "Grand Prix Seri 2025",         date: "2025-08-20", location: "Moskow, Rusia",     status: "upcoming", medalsWon: null },
    ],

    athleteIds: [4],

    orgStructure: {
      ketua:    { name: "Hendro Kartiko",    title: "Ketua Umum Taekwondo Indonesia", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" },
      sekjen:   { name: "Erwin Tobing",     title: "Sekretaris Jenderal",            photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
      bendahara:{ name: "Yenny Wahid",      title: "Bendahara Umum",                 photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" },
      bidang: [
        { name: "Defia Rosmaniar",     title: "Kabit Poomsae" },
        { name: "Lee Sang Yong (KOR)", title: "Direktur Teknik Asing" },
        { name: "Bagas Prayogo",       title: "Kabit Kyorugi" },
      ],
      pelatih: [
        { name: "Lee Sang Yong",   title: "Pelatih Kepala Poomsae",  discipline: "Poomsae" },
        { name: "Kim Young Ho",    title: "Pelatih Kepala Kyorugi",  discipline: "Kyorugi" },
        { name: "Rudi Gunawan",    title: "Pelatih Fisik",           discipline: "Kondisioning" },
      ],
    },

    achievements: [
      { year: 2024, event: "Asian Games",           result: "2 Emas, 1 Perak" },
      { year: 2023, event: "World Poomsae Champ",   result: "Juara Umum Poomsae" },
      { year: 2022, event: "Asian Championships",   result: "3 Emas" },
      { year: 2021, event: "SEA Games",             result: "4 Emas" },
    ],

    trainingCenters: [
      { name: "Dojang Pelatnas KONI",  city: "Jakarta Selatan", capacity: 40, type: "Senior" },
      { name: "Dojang Ragunan",        city: "Jakarta Selatan", capacity: 60, type: "Junior" },
      { name: "TI Jawa Timur",         city: "Surabaya",        capacity: 50, type: "Daerah" },
    ],
  },

  {
    id: 6,
    slug: "panahan",
    name: "Panahan",
    icon: "🏹",
    color: "#4ade80",
    colorSecondary: "#7eeaa4",
    coverImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80",
    thumbImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    federation: "Perpani (Persatuan Panahan Indonesia)",
    federationLogo: "🏹",
    internationalFederation: "World Archery",
    established: 1956,
    headquarter: "Jakarta Timur, DKI Jakarta",
    website: "perpani.or.id",
    status: "aktif",

    description: "Panahan Indonesia selalu menjadi kekuatan yang diperhitungkan di Asia, terutama di nomor recurve. Dengan tradisi olahraga panahan yang kuat dan sistem pembibitan yang baik, Indonesia rutin meraih podium di SEA Games dan Asian Games. Atlet muda berbakat terus bermunculan dari seluruh penjuru Indonesia.",

    disciplines: ["Recurve Individu", "Recurve Beregu", "Compound Individu", "Compound Beregu", "Barebow"],

    stats: {
      totalAthletes: 1600,
      activeAthletes: 1200,
      pelaatnasAthletes: 18,
      totalClubs: 210,
      medalsOlimpiade: 0,
      medalsAsianGames: 14,
      medalsSEAGames: 48,
      worldChampionsTitles: 3,
      worldRankTop10: 2,
      annualBudget: "Rp 11 Miliar",
    },

    performanceHistory: [
      { year: 2019, medals: 4,  rank: 7 },
      { year: 2020, medals: 2,  rank: 8 },
      { year: 2021, medals: 7,  rank: 5 },
      { year: 2022, medals: 6,  rank: 6 },
      { year: 2023, medals: 9,  rank: 4 },
      { year: 2024, medals: 8,  rank: 5 },
    ],

    monthlyPerformance: [
      { month: "Nov", win: 7,  lose: 4 },
      { month: "Des", win: 9,  lose: 3 },
      { month: "Jan", win: 6,  lose: 5 },
      { month: "Feb", win: 10, lose: 2 },
      { month: "Mar", win: 8,  lose: 4 },
      { month: "Apr", win: 11, lose: 3 },
    ],

    recentEvents: [
      { id: 1, name: "Asian Archery Championship 2025", date: "2025-04-09", location: "Dhaka, Bangladesh", status: "selesai",  medalsWon: 3 },
      { id: 2, name: "World Archery Championship 2025", date: "2025-06-28", location: "Paris, Prancis",    status: "upcoming", medalsWon: null },
    ],

    athleteIds: [],

    orgStructure: {
      ketua:    { name: "Puji Muljono",      title: "Ketua Umum Perpani",         photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" },
      sekjen:   { name: "Denny Rahmasari",   title: "Sekretaris Jenderal",         photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
      bendahara:{ name: "Hendra Wijaya",     title: "Bendahara Umum",              photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80" },
      bidang: [
        { name: "Riau Ega Agatha",   title: "Kabit Pembinaan Recurve" },
        { name: "Dellie Threesya",   title: "Kabit Pembinaan Putri" },
        { name: "Erwina Safitri",    title: "Kabit Pendidikan & Pelatihan" },
      ],
      pelatih: [
        { name: "Rudi Hartono",    title: "Pelatih Kepala Recurve",   discipline: "Recurve" },
        { name: "Kim Woo Jin (KOR)",title: "Pelatih Asing Recurve",   discipline: "Recurve Teknis" },
        { name: "Wahyu Anggoro",   title: "Pelatih Compound",        discipline: "Compound" },
      ],
    },

    achievements: [
      { year: 2025, event: "Asian Archery Championship", result: "3 Emas, 2 Perak" },
      { year: 2023, event: "SEA Games",                  result: "4 Emas" },
      { year: 2022, event: "Asian Games",                result: "1 Emas, 2 Perak" },
      { year: 2019, event: "SEA Games",                  result: "3 Emas" },
    ],

    trainingCenters: [
      { name: "Lapangan Panahan GBK", city: "Jakarta Selatan", capacity: 40, type: "Senior" },
      { name: "Pelatnas Perpani",     city: "Jakarta Timur",   capacity: 30, type: "Junior/Senior" },
    ],
  },
];

// ─── SUMMARY STATS ────────────────────────────────────────────────────────────
export const sportsSummary = {
  totalCabor:    72,
  activeCabor:   68,
  internationalAffiliations: 65,
  totalCoaches: 1240,
};

// Sport slugs for cross-ref with athleteData.js sport field
export const sportSlugMap = {
  "Bulutangkis": "bulutangkis",
  "Angkat Besi": "angkat-besi",
  "Atletik":     "atletik",
  "Renang":      "renang",
  "Taekwondo":   "taekwondo",
  "Panahan":     "panahan",
};
