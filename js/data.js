// ================================================================
// data.js — KampusLMS Mock Data (v3 — Teknik Kimia & Tutor Crowdsourcing)
// ================================================================

const MOCK_DATA = {

  // ── DOSEN ──
  dosen: {
    id: "D001",
    name: "Dr. Budi Setiawan, M.T.",
    shortName: "Dr. Budi Setiawan",
    department: "Teknik Kimia",
    role: "Dosen",
    avatar: null,
  },

  // ── MAHASISWA ──
  mahasiswa: {
    id: "M001",
    name: "Reza Maulana",
    nim: "20230114",
    department: "Teknik Kimia",
    semester: 4,
    currentLoad: 72,
    avatar: null,
  },

  // ── KELAS YANG DIAMPU DOSEN (Teknik Kimia) ──
  classes: [
    { id: "termo", name: "Termodinamika Kimia", code: "TK201", students: 38, sks: 3, currentLoad: 75 },
    { id: "otk",   name: "Operasi Teknik Kimia",code: "TK302", students: 32, sks: 4, currentLoad: 100 },
    { id: "matek", name: "Matematika Teknik",   code: "TK203", students: 35, sks: 3, currentLoad: 40 },
  ],

  // ── BEBAN KELAS PER MINGGU (ISO week number) ──
  classLoads: {
    "termo": { 3: 75, 4: 55,  5: 90,  6: 45, 7: 60 },
    "otk":   { 3: 100, 4: 80, 5: 100, 6: 70, 7: 55 },
    "matek": { 3: 40,  4: 35, 5: 60,  6: 30, 7: 25 },
  },

  // ── DAFTAR TUGAS ──
  assignments: [
    { id: "TS001", title: "Tugas 1: Hukum Termodinamika I", class: "termo", className: "Termodinamika Kimia", due: "2025-01-22T23:59", type: "individu", weight: 15, status: "active", submissions: 24 },
    { id: "TS002", title: "Project Desain Distilasi",       class: "otk",   className: "Operasi Teknik Kimia",due: "2025-01-28T23:59", type: "proyek",   weight: 30, status: "active", submissions: 18 },
    { id: "TS003", title: "Kuis PDB & Transformasi Laplace",class: "matek", className: "Matematika Teknik",   due: "2025-01-20T12:00", type: "kuis",     weight: 10, status: "closed", submissions: 35 },
    { id: "TS004", title: "Latihan Siklus Carnot",          class: "termo", className: "Termodinamika Kimia", due: "2025-02-03T23:59", type: "individu", weight: 10, status: "active", submissions: 5  },
    { id: "TS005", title: "Simulasi Kolom Absorpsi",        class: "otk",   className: "Operasi Teknik Kimia",due: "2025-02-10T23:59", type: "kelompok", weight: 20, status: "active", submissions: 0  },
  ],

  // ── TUGAS MAHASISWA (timeline view) ──
  myAssignments: [
    { id: "TS002", title: "Project Desain Distilasi",       class: "Operasi Teknik Kimia", type: "Proyek",  weight: 30, due: "2025-01-28T23:59", daysLeft: 2,  progress: 45,  status: "urgent" },
    { id: "TS001", title: "Tugas 1: Hukum Termodinamika I", class: "Termodinamika Kimia",  type: "Individu",weight: 15, due: "2025-01-29T23:59", daysLeft: 7,  progress: 0,   status: "normal" },
    { id: "TS004", title: "Latihan Siklus Carnot",          class: "Termodinamika Kimia",  type: "Individu",weight: 10, due: "2025-02-03T23:59", daysLeft: 12, progress: 0,   status: "normal" },
    { id: "TS003", title: "Kuis PDB & Transformasi Laplace",class: "Matematika Teknik",    type: "Kuis",    weight: 10, due: "2025-01-20T12:00", daysLeft: 0,  progress: 100, status: "done" },
  ],

  // ════════════════════════════════════════════════════════════════
  // JADWAL KELAS TUTOR SEBAYA (Berdasarkan Mata Kuliah, Les Rutin)
  // ════════════════════════════════════════════════════════════════
  tutorSessions: [
    {
      id: "TS-OTK",
      mataKuliah: "Operasi Teknik Kimia",
      kodeKuliah: "TK302",
      topik: "Bimbingan Rutin OTK (Setiap Selasa & Kamis)",
      tutor: {
        name: "Sari Dewi Anggraini",
        nim: "20210045",
        semester: 7,
        avatar: "SDA",
      },
      pembimbing: "Dr. Budi Setiawan, M.T.",
      hari: "Kamis",
      tanggal: "2025-01-30",
      jamMulai: "15:30",
      jamSelesai: "17:00",
      lokasi: "Lab Proses Kimia A-302",
      modeOnline: false,
      zoomLink: null,
      zoomId: null,
      status: "upcoming", // live | upcoming | completed | cancelled
      kuota: 25,
      terdaftar: 20,
      materi: "https://elearning.universitaspertamina.ac.id/course/view.php?id=101",
      catatan: "Bawa kalkulator saintifik dan milimeter blok.",
    },
    {
      id: "TS-TERMO",
      mataKuliah: "Termodinamika Kimia",
      kodeKuliah: "TK201",
      topik: "Review Materi Termo I (Setiap Rabu)",
      tutor: {
        name: "Budi Prasetyo Santoso",
        nim: "20210032",
        semester: 7,
        avatar: "BPS",
      },
      pembimbing: "Dr. Budi Setiawan, M.T.",
      hari: "Rabu",
      tanggal: "2025-01-29",
      jamMulai: "19:00",
      jamSelesai: "20:30",
      lokasi: "Ruang Kelas 2.14",
      modeOnline: true,
      zoomLink: "https://us06web.zoom.us/j/84512345679",
      zoomId: "845 1234 5679",
      status: "live",
      kuota: 30,
      terdaftar: 18,
      materi: "https://elearning.universitaspertamina.ac.id/course/view.php?id=102",
      catatan: "Sesi difokuskan pada pemahaman siklus dan properti termodinamika.",
    }
  ],

  // ════════════════════════════════════════════════════════════════
  // USULAN PENGADAAN TUTOR (CROWDSOURCING)
  // Target: 10 mahasiswa
  // ════════════════════════════════════════════════════════════════
  tutorRequests: [
    {
      id: "REQ-01",
      mataKuliah: "Matematika Teknik",
      kodeKuliah: "TK203",
      votes: 8,
      target: 10,
      voters: ["20230114", "20230115", "20230116"], // NIM yang sudah vote
      status: "voting", // voting | fulfilled
    },
    {
      id: "REQ-02",
      mataKuliah: "Fisika Dasar II",
      kodeKuliah: "TK102",
      votes: 10,
      target: 10,
      voters: [],
      status: "pending_dosen", // Sudah capai target, menunggu dosen menunjuk tutor
    }
  ],

  // ════════════════════════════════════════════════════════════════
  // E-LEARNING INTEGRATION
  // ════════════════════════════════════════════════════════════════
  eLearning: {
    platformName: "E-Learning Universitas Pertamina",
    baseUrl: "https://elearning.universitaspertamina.ac.id",
    loginUrl: "https://elearning.universitaspertamina.ac.id/login/index.php",
    lastSync: "5 menit lalu",
    syncStatus: "synced",

    courses: [
      { id: "elearn-101", name: "Operasi Teknik Kimia", code: "TK302", url: "#", dosen: "Dr. Budi Setiawan, M.T.", newMaterials: 2, newForums: 1, newAssignments: 1, progress: 68 },
      { id: "elearn-102", name: "Termodinamika Kimia",  code: "TK201", url: "#", dosen: "Dr. Budi Setiawan, M.T.", newMaterials: 1, newForums: 0, newAssignments: 2, progress: 55 },
      { id: "elearn-103", name: "Matematika Teknik",    code: "TK203", url: "#", dosen: "Ir. Siti Nurhaliza, M.Sc.", newMaterials: 0, newForums: 2, newAssignments: 0, progress: 80 },
    ],

    notifications: [
      { type: "material", course: "Operasi Teknik Kimia", text: "Modul 7: Kesetimbangan Fase diunggah", time: "2 jam lalu", url: "#" },
      { type: "forum",    course: "Operasi Teknik Kimia", text: "Diskusi baru: McCabe-Thiele Method", time: "4 jam lalu", url: "#" },
      { type: "assign",   course: "Termodinamika Kimia",  text: "Tugas 2: Entropi dan Eksergi dirilis", time: "1 hari lalu", url: "#" },
    ],
  },

  dosenStats: {
    totalStudents:     { value: 105,   delta: "Konstan dari tahun lalu",  trend: "neutral" },
    activeAssignments: { value: 7,     delta: "3 deadline minggu ini",    trend: "neutral" },
    avgLoad:           { value: "68%", delta: "Mendekati batas aman",     trend: "warn" },
    peerSessions:      { value: 2,     delta: "1 usulan tutor baru",      trend: "up-teal" },
  },
  mahasiswaStats: {
    activeTasks:  { value: 3,  delta: "dari 4 total tugas",        trend: "neutral" },
    urgentTasks:  { value: 2,  delta: "Perlu segera dikerjakan",   trend: "danger" },
    peerJoined:   { value: 2,  delta: "sesi rutin diikuti",        trend: "teal" },
    avgGrade:     { value: 78, delta: "dari kuis pertama",         trend: "up" },
  },

  semester: "Semester Genap 2024/2025",
  currentWeekLabel: "Minggu 20–26 Jan 2025",
};
