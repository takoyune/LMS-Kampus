# MASTER PROMPT — LMS KAMPUS: PROTOTYPE SPESIFIKASI UI/UX & ARSITEKTUR FRONTEND
> **Dokumen ini adalah instruksi teknis definitif untuk AI UI Builder (Bolt.new / Lovable / ChatGPT Canvas).**
> Baca keseluruhan dokumen sebelum menulis satu baris kode. Ikuti setiap ketentuan secara verbatim.
> Target output: **Native HTML5 + CSS3 Murni (Tailwind CDN diizinkan sebagai suplemen) + Vanilla JavaScript**, dipisah menjadi **multi-file architecture**. **DILARANG menggunakan React, Vue, Angular, atau framework JS apapun.**

---

# 1. ARSITEKTUR FILE (REPOSITORY STRUCTURE)

Buat repository dengan struktur folder dan file persis seperti berikut. Jangan menambah atau menghapus file tanpa instruksi eksplisit.

```
lms-kampus/
├── index.html                  # Halaman Login & Landing (entry point)
├── dosen.html                  # Dashboard Dosen
├── mahasiswa.html              # Dashboard Mahasiswa
├── admin.html                  # Dashboard Admin Kampus (opsional, scaffold saja)
│
├── css/
│   ├── style.css               # Global styles: reset, CSS variables, tipografi, layout primitif
│   ├── components.css          # Komponen reusable: card, button, badge, modal, toast, progress bar
│   ├── dosen.css               # Override & layout spesifik halaman dosen
│   └── mahasiswa.css           # Override & layout spesifik halaman mahasiswa
│
├── js/
│   ├── app.js                  # Inisialisasi global, utilitas DOM, event delegation root
│   ├── data.js                 # Mock data statis (JSON-like object): daftar kelas, tugas, beban SKS
│   ├── dosen.js                # Logika JS khusus dashboard dosen (form, auto-reject, kalender)
│   └── mahasiswa.js            # Logika JS khusus dashboard mahasiswa (timeline, peer tutoring)
│
├── assets/
│   ├── icons/                  # SVG icons inline-able (tidak menggunakan icon font eksternal)
│   │   ├── bell.svg
│   │   ├── calendar.svg
│   │   ├── check.svg
│   │   ├── warning.svg
│   │   ├── users.svg
│   │   └── x.svg
│   └── img/
│       ├── avatar-dosen.png    # Placeholder avatar 48x48px
│       └── avatar-mhs.png      # Placeholder avatar 48x48px
│
└── README.md                   # Dokumentasi singkat cara menjalankan prototype
```

### Aturan Penamaan & Konvensi Kode
- **CSS**: BEM-like naming. Blok: `.card`, Elemen: `.card__title`, Modifier: `.card--danger`.
- **JS**: camelCase untuk variabel/fungsi. Konstanta UPPER_SNAKE_CASE. Gunakan `const`/`let`, tidak ada `var`.
- **HTML**: Semantic HTML5. Gunakan `<main>`, `<aside>`, `<header>`, `<nav>`, `<section>`, `<article>`.
- Semua file JS di-load dengan `<script src="..." defer></script>` di bagian `<head>`. Urutan: `data.js` → `app.js` → `[page-specific].js`.
- Semua file CSS di-load sebelum closing `</head>`. Urutan: `style.css` → `components.css` → `[page-specific].css`.

---

# 2. DESIGN SYSTEM & GLOBAL STYLES

## 2.1 — Filosofi Visual

**Gaya: "Calm Bento Minimalism"**
- Antarmuka harus terasa seperti ruang kerja yang tenang dan terorganisir — bukan dashboard korporat yang padat.
- Inspirasi: Linear.app, Craft.do, Raycast. Bukan: Blackboard, Moodle, Google Classroom generik.
- Setiap elemen harus memiliki alasan keberadaannya. Jika tidak ada fungsi, hilangkan.
- Gunakan **white space secara agresif** sebagai elemen desain aktif.

## 2.2 — Color Palette

Deklarasikan semua warna sebagai **CSS Custom Properties** di `:root` dalam `style.css`.

```css
:root {
  /* === BACKGROUNDS === */
  --bg-base:        #F7F7F5;   /* Off-white hangat, bukan pure white — latar halaman */
  --bg-surface:     #FFFFFF;   /* Surface card, modal, sidebar */
  --bg-elevated:    #F0EFF0;   /* Input field, tag, chip background */
  --bg-overlay:     rgba(0, 0, 0, 0.35); /* Backdrop modal */

  /* === PRIMARY — Indigo Tenang (bukan biru cerah) === */
  --primary-600:    #4F46E5;   /* Tombol utama, link aktif, aksen grafik */
  --primary-500:    #6366F1;   /* Hover state tombol primer */
  --primary-100:    #EEF2FF;   /* Background badge primary, highlight ringan */
  --primary-50:     #F5F3FF;   /* Tint sangat ringan */

  /* === SECONDARY — Slate Abu-abu Hangat === */
  --secondary-700:  #374151;   /* Teks judul, label form */
  --secondary-500:  #6B7280;   /* Teks deskripsi, placeholder */
  --secondary-300:  #D1D5DB;   /* Border default, divider */
  --secondary-100:  #F3F4F6;   /* Hover state baris tabel */

  /* === SEMANTIC STATES === */
  /* AUTO-REJECT — Merah: dipakai untuk warning kapasitas penuh */
  --error-600:      #DC2626;
  --error-500:      #EF4444;
  --error-100:      #FEF2F2;
  --error-50:       #FFF5F5;

  /* PERINGATAN — Amber: beban mendekati batas */
  --warning-600:    #D97706;
  --warning-500:    #F59E0B;
  --warning-100:    #FFFBEB;

  /* SUKSES — Hijau: tugas selesai, kapasitas aman */
  --success-600:    #059669;
  --success-500:    #10B981;
  --success-100:    #ECFDF5;

  /* PEER TUTORING — Teal aksen khusus */
  --teal-600:       #0D9488;
  --teal-500:       #14B8A6;
  --teal-100:       #F0FDFA;

  /* === TYPOGRAPHY === */
  --text-primary:   #111827;   /* Body teks utama */
  --text-secondary: #6B7280;   /* Label, caption */
  --text-tertiary:  #9CA3AF;   /* Placeholder, disabled */
  --text-inverse:   #FFFFFF;   /* Teks di atas background gelap */

  /* === SHADOWS (Soft Neomorphism) === */
  --shadow-xs:  0 1px 2px rgba(0,0,0,0.05);
  --shadow-sm:  0 2px 8px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
  --shadow-md:  0 4px 16px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04);
  --shadow-lg:  0 8px 32px rgba(0,0,0,0.10), 0 4px 8px rgba(0,0,0,0.06);
  --shadow-xl:  0 16px 48px rgba(0,0,0,0.12), 0 6px 16px rgba(0,0,0,0.08);

  /* Shadow khusus PRIMARY untuk tombol */
  --shadow-primary: 0 4px 14px rgba(79, 70, 229, 0.30);

  /* === BORDER RADIUS === */
  --radius-sm:   6px;
  --radius-md:   12px;
  --radius-lg:   18px;
  --radius-xl:   24px;
  --radius-full: 9999px;

  /* === SPACING SCALE === */
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-5:  20px;
  --space-6:  24px;
  --space-8:  32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;

  /* === TRANSITIONS === */
  --transition-fast:   all 0.15s ease;
  --transition-base:   all 0.25s ease;
  --transition-slow:   all 0.40s cubic-bezier(0.16, 1, 0.3, 1);
}
```

## 2.3 — Typography

Gunakan **Google Fonts** via CDN di `<head>` semua halaman:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
```

**Font Stack:**
- **Display & Body**: `'DM Sans', system-ui, sans-serif` — Modern, hangat, sangat readable.
- **Monospace (untuk kode/ID tugas)**: `'DM Mono', monospace`

**Hierarki Tipografi (definisikan di `style.css`):**

| Class/Tag    | font-size   | font-weight | line-height | Penggunaan                          |
|--------------|-------------|-------------|-------------|-------------------------------------|
| `.text-h1`   | 2rem (32px) | 700         | 1.2         | Page title, hero heading            |
| `.text-h2`   | 1.5rem      | 600         | 1.3         | Section heading, card title besar   |
| `.text-h3`   | 1.125rem    | 600         | 1.4         | Card title, panel heading           |
| `.text-body` | 0.9375rem   | 400         | 1.6         | Body teks default                   |
| `.text-sm`   | 0.8125rem   | 400         | 1.5         | Label, caption, badge               |
| `.text-xs`   | 0.6875rem   | 500         | 1.4         | Timestamp, tag kecil                |
| `.text-mono` | 0.8125rem   | 500         | 1.4         | ID tugas, kode, nilai teknis        |

## 2.4 — UI Element Standards

### Cards (`.card`)
```css
.card {
  background: var(--bg-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  border: 1px solid rgba(0, 0, 0, 0.05);
  padding: var(--space-6);
  transition: var(--transition-base);
}
.card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}
```

### Buttons

**Primary Button (`.btn-primary`)**
```css
.btn-primary {
  background: var(--primary-600);
  color: var(--text-inverse);
  border: none;
  border-radius: var(--radius-md);
  padding: 10px 20px;
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: var(--shadow-primary);
  transition: var(--transition-fast);
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}
.btn-primary:hover {
  background: var(--primary-500);
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(79,70,229,0.40);
}
.btn-primary:active { transform: translateY(0); }
.btn-primary:disabled, .btn-primary[disabled] {
  background: var(--secondary-300);
  color: var(--text-tertiary);
  box-shadow: none;
  cursor: not-allowed;
  transform: none;
  opacity: 0.7;
}
```

**Secondary Button (`.btn-secondary`)**
```css
.btn-secondary {
  background: var(--bg-elevated);
  color: var(--secondary-700);
  border: 1px solid var(--secondary-300);
  border-radius: var(--radius-md);
  padding: 10px 20px;
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition-fast);
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}
.btn-secondary:hover {
  background: var(--bg-surface);
  border-color: var(--secondary-500);
  box-shadow: var(--shadow-xs);
}
```

**Ghost Button (`.btn-ghost`)**
```css
.btn-ghost {
  background: transparent;
  color: var(--primary-600);
  border: none;
  border-radius: var(--radius-md);
  padding: 10px 16px;
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition-fast);
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}
.btn-ghost:hover {
  background: var(--primary-50);
}
```

**Danger Button (`.btn-danger`) — untuk konfirmasi reject/hapus**
```css
.btn-danger {
  background: var(--error-100);
  color: var(--error-600);
  border: 1px solid rgba(220,38,38,0.2);
  border-radius: var(--radius-md);
  padding: 10px 20px;
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition-fast);
}
.btn-danger:hover {
  background: var(--error-600);
  color: white;
}
```

### Badges (`.badge`)
```css
.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}
.badge--primary  { background: var(--primary-100);  color: var(--primary-600); }
.badge--success  { background: var(--success-100);  color: var(--success-600); }
.badge--warning  { background: var(--warning-100);  color: var(--warning-600); }
.badge--danger   { background: var(--error-100);    color: var(--error-600);   }
.badge--teal     { background: var(--teal-100);     color: var(--teal-600);    }
.badge--neutral  { background: var(--secondary-100);color: var(--secondary-500);}
```

### Form Inputs
```css
.form-group { display: flex; flex-direction: column; gap: var(--space-2); }
.form-label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--secondary-700);
  letter-spacing: 0.01em;
}
.form-input, .form-select, .form-textarea {
  background: var(--bg-elevated);
  border: 1.5px solid var(--secondary-300);
  border-radius: var(--radius-md);
  padding: 10px 14px;
  font-family: inherit;
  font-size: 0.9375rem;
  color: var(--text-primary);
  transition: var(--transition-fast);
  outline: none;
  width: 100%;
}
.form-input:focus, .form-select:focus, .form-textarea:focus {
  border-color: var(--primary-600);
  background: var(--bg-surface);
  box-shadow: 0 0 0 3px rgba(79,70,229,0.12);
}
.form-input::placeholder { color: var(--text-tertiary); }
/* State ERROR */
.form-input--error { border-color: var(--error-500); }
.form-input--error:focus { box-shadow: 0 0 0 3px rgba(239,68,68,0.12); }
.form-hint { font-size: 0.75rem; color: var(--text-secondary); margin-top: 2px; }
.form-hint--error { color: var(--error-600); }
```

---

# 3. SPESIFIKASI UI: DASHBOARD DOSEN (`dosen.html`)

## 3.1 — Layout Structure (HTML Skeleton)

```html
<body class="app-body">
  <!-- SIDEBAR -->
  <aside class="sidebar" id="sidebar">...</aside>

  <!-- MAIN WRAPPER -->
  <div class="main-wrapper">
    <!-- TOP HEADER -->
    <header class="top-header">...</header>

    <!-- PAGE CONTENT -->
    <main class="page-content">
      <!-- BENTO GRID TOP ROW: Stats -->
      <section class="bento-grid bento-grid--stats">...</section>

      <!-- BENTO GRID MID ROW: Cognitive Load + Quick Actions -->
      <section class="bento-grid bento-grid--main">
        <div class="bento-cell bento-cell--wide"><!-- Student Load Indicator --></div>
        <div class="bento-cell"><!-- Create Assignment Form --></div>
      </section>

      <!-- ASSIGNMENT LIST TABLE -->
      <section class="assignment-list-section">...</section>
    </main>
  </div>
</body>
```

### CSS Layout Utama (`dosen.css`)
```css
.app-body {
  display: grid;
  grid-template-columns: 240px 1fr;
  min-height: 100vh;
  background: var(--bg-base);
}
.main-wrapper {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.page-content {
  padding: var(--space-8);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  overflow-y: auto;
  flex: 1;
}
.bento-grid {
  display: grid;
  gap: var(--space-4);
}
.bento-grid--stats {
  grid-template-columns: repeat(4, 1fr);
}
.bento-grid--main {
  grid-template-columns: 1.6fr 1fr;
}
```

## 3.2 — Sidebar (`<aside class="sidebar">`)

**HTML Structure:**
```html
<aside class="sidebar">
  <!-- Logo / Brand -->
  <div class="sidebar__brand">
    <div class="sidebar__logo-mark">K</div>
    <span class="sidebar__logo-text">KampusLMS</span>
  </div>

  <!-- Nav Items -->
  <nav class="sidebar__nav">
    <a href="#" class="sidebar__nav-item sidebar__nav-item--active">
      <!-- SVG icon inline -->
      <span>Dashboard</span>
    </a>
    <a href="#" class="sidebar__nav-item">
      <span>Mata Kuliah</span>
    </a>
    <a href="#" class="sidebar__nav-item">
      <span>Kalender Tugas</span>
    </a>
    <a href="#" class="sidebar__nav-item">
      <span>Laporan Beban</span>
    </a>
  </nav>

  <!-- Bottom: Profile -->
  <div class="sidebar__profile">
    <img src="assets/img/avatar-dosen.png" alt="Avatar" class="sidebar__avatar">
    <div>
      <p class="sidebar__name">Dr. Andi Prasetyo</p>
      <p class="sidebar__role">Dosen — Ilmu Komputer</p>
    </div>
  </div>
</aside>
```

**CSS Sidebar:**
```css
.sidebar {
  background: var(--bg-surface);
  border-right: 1px solid var(--secondary-300);
  display: flex;
  flex-direction: column;
  padding: var(--space-6);
  gap: var(--space-6);
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}
.sidebar__brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--secondary-300);
}
.sidebar__logo-mark {
  width: 36px; height: 36px;
  background: var(--primary-600);
  color: white;
  border-radius: var(--radius-md);
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 1rem;
}
.sidebar__nav { display: flex; flex-direction: column; gap: var(--space-1); flex: 1; }
.sidebar__nav-item {
  display: flex; align-items: center; gap: var(--space-3);
  padding: 10px 12px;
  border-radius: var(--radius-md);
  color: var(--secondary-500);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  transition: var(--transition-fast);
}
.sidebar__nav-item:hover { background: var(--bg-elevated); color: var(--text-primary); }
.sidebar__nav-item--active {
  background: var(--primary-50);
  color: var(--primary-600);
  font-weight: 600;
}
.sidebar__profile {
  display: flex; align-items: center; gap: var(--space-3);
  padding-top: var(--space-4);
  border-top: 1px solid var(--secondary-300);
}
.sidebar__avatar { width: 36px; height: 36px; border-radius: var(--radius-full); object-fit: cover; }
.sidebar__name { font-size: 0.8125rem; font-weight: 600; color: var(--text-primary); }
.sidebar__role { font-size: 0.6875rem; color: var(--text-secondary); }
```

## 3.3 — Header (`<header class="top-header">`)

**HTML:**
```html
<header class="top-header">
  <div class="top-header__left">
    <h1 class="text-h2">Dashboard Dosen</h1>
    <p class="text-sm" style="color: var(--text-secondary)">Semester Genap 2024/2025</p>
  </div>
  <div class="top-header__right">
    <!-- Notification Bell -->
    <button class="icon-btn" id="notifBtn" aria-label="Notifikasi">
      <img src="assets/icons/bell.svg" alt="">
      <span class="notif-dot" id="notifDot"></span>
    </button>
  </div>
</header>
```

**CSS:**
```css
.top-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: var(--space-5) var(--space-8);
  background: var(--bg-surface);
  border-bottom: 1px solid var(--secondary-300);
  position: sticky; top: 0; z-index: 10;
}
.icon-btn {
  position: relative; width: 40px; height: 40px;
  border-radius: var(--radius-md);
  border: 1px solid var(--secondary-300);
  background: var(--bg-elevated);
  cursor: pointer;
  display: grid; place-items: center;
  transition: var(--transition-fast);
}
.icon-btn:hover { background: var(--bg-surface); box-shadow: var(--shadow-sm); }
.notif-dot {
  position: absolute; top: 8px; right: 8px;
  width: 8px; height: 8px;
  background: var(--error-500);
  border-radius: var(--radius-full);
  border: 2px solid var(--bg-surface);
  display: none; /* JS akan menambah class .visible untuk menampilkan */
}
.notif-dot.visible { display: block; }
```

## 3.4 — Stat Cards (Bento Row Atas)

**4 stat cards dalam `bento-grid--stats`:**

Setiap card memiliki struktur:
```html
<div class="card stat-card">
  <div class="stat-card__header">
    <span class="stat-card__label text-sm">Total Mahasiswa</span>
    <div class="stat-card__icon stat-card__icon--primary"><!-- SVG --></div>
  </div>
  <p class="stat-card__value">142</p>
  <p class="stat-card__delta text-xs">↑ 3 dari semester lalu</p>
</div>
```

4 Stat Cards:
1. **Total Mahasiswa** — value: "142", delta: positif (hijau)
2. **Tugas Aktif** — value: "7", delta: netral
3. **Beban Rata-rata Kelas** — value: "68%", delta: warning amber (jika > 70%)
4. **Sesi Tutor Sebaya** — value: "12", delta: positif teal

```css
.stat-card__value { font-size: 2rem; font-weight: 700; color: var(--text-primary); margin: var(--space-2) 0; }
.stat-card__delta { color: var(--text-secondary); }
.stat-card__delta--up { color: var(--success-600); }
.stat-card__delta--warn { color: var(--warning-600); }
.stat-card__icon {
  width: 36px; height: 36px; border-radius: var(--radius-md);
  display: grid; place-items: center;
}
.stat-card__icon--primary { background: var(--primary-100); }
.stat-card__icon--success  { background: var(--success-100); }
.stat-card__icon--warning  { background: var(--warning-100); }
.stat-card__icon--teal     { background: var(--teal-100); }
```

## 3.5 — Student Cognitive Load Indicator (`.load-indicator-card`)

**Fungsi**: Menampilkan beban kognitif tiap kelas yang diampu dosen ini dalam seminggu. Card ini menempati `bento-cell--wide` (kolom kiri, lebih besar).

**HTML Structure:**
```html
<div class="card load-indicator-card">
  <div class="load-indicator-card__header">
    <div>
      <h3 class="text-h3">Beban Kognitif Mahasiswa</h3>
      <p class="text-sm" style="color:var(--text-secondary)">Minggu 20–26 Jan 2025</p>
    </div>
    <!-- Week navigator -->
    <div class="week-nav">
      <button class="btn-ghost btn-ghost--icon" id="prevWeek">&#8592;</button>
      <span class="text-sm" style="font-weight:600">Minggu Ini</span>
      <button class="btn-ghost btn-ghost--icon" id="nextWeek">&#8594;</button>
    </div>
  </div>

  <!-- Class Load Rows -->
  <div class="load-rows" id="loadRows">

    <!-- Contoh 1 baris (render dinamis dari data.js) -->
    <div class="load-row">
      <div class="load-row__info">
        <span class="load-row__class text-sm" style="font-weight:600">Algoritma & Pemrograman</span>
        <span class="load-row__count text-xs" style="color:var(--text-secondary)">38 Mahasiswa · 3 SKS</span>
      </div>
      <div class="load-row__bar-wrap">
        <div class="load-bar">
          <div class="load-bar__fill load-bar__fill--warn" style="width: 75%"></div>
        </div>
        <span class="load-row__percent text-xs">75%</span>
      </div>
      <span class="badge badge--warning">Hampir Penuh</span>
    </div>

    <!-- Contoh baris PENUH (auto-reject aktif) -->
    <div class="load-row load-row--full">
      <div class="load-row__info">
        <span class="load-row__class text-sm" style="font-weight:600">Basis Data Lanjut</span>
        <span class="load-row__count text-xs">32 Mahasiswa · 4 SKS</span>
      </div>
      <div class="load-row__bar-wrap">
        <div class="load-bar">
          <div class="load-bar__fill load-bar__fill--danger" style="width: 100%"></div>
        </div>
        <span class="load-row__percent text-xs" style="color:var(--error-600)">100%</span>
      </div>
      <span class="badge badge--danger">🔒 Dikunci</span>
    </div>

  </div>

  <!-- Legenda -->
  <div class="load-legend">
    <span class="load-legend__item"><span class="dot dot--success"></span> Aman (&lt;60%)</span>
    <span class="load-legend__item"><span class="dot dot--warning"></span> Perhatian (60–89%)</span>
    <span class="load-legend__item"><span class="dot dot--danger"></span> Penuh (≥90%)</span>
  </div>
</div>
```

**CSS untuk Load Indicator:**
```css
.load-indicator-card__header {
  display: flex; justify-content: space-between; align-items: flex-start;
  margin-bottom: var(--space-6);
}
.load-rows { display: flex; flex-direction: column; gap: var(--space-4); }
.load-row {
  display: grid;
  grid-template-columns: 1.5fr 2fr auto;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  transition: var(--transition-fast);
}
.load-row:hover { background: var(--bg-elevated); }
.load-row--full { background: var(--error-50); }
.load-bar {
  height: 8px; background: var(--secondary-100);
  border-radius: var(--radius-full);
  overflow: hidden;
  flex: 1;
}
.load-bar__fill {
  height: 100%; border-radius: var(--radius-full);
  transition: width 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.load-bar__fill--success { background: var(--success-500); }
.load-bar__fill--warn    { background: var(--warning-500); }
.load-bar__fill--danger  { background: var(--error-500); }
.load-row__bar-wrap { display: flex; align-items: center; gap: var(--space-3); }
.load-legend { display: flex; gap: var(--space-5); margin-top: var(--space-5); padding-top: var(--space-4); border-top: 1px solid var(--secondary-300); }
.load-legend__item { display: flex; align-items: center; gap: var(--space-2); font-size: 0.75rem; color: var(--text-secondary); }
.dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
.dot--success { background: var(--success-500); }
.dot--warning { background: var(--warning-500); }
.dot--danger  { background: var(--error-500);   }
```

## 3.6 — Form "Create Assignment" (`.create-assignment-card`)

Card ini menempati kolom kanan `bento-grid--main`.

**HTML:**
```html
<div class="card create-assignment-card" id="createAssignmentCard">
  <h3 class="text-h3" style="margin-bottom: var(--space-5)">Buat Tugas Baru</h3>

  <form id="assignmentForm" novalidate>
    <div class="form-group">
      <label class="form-label" for="assignTitle">Judul Tugas</label>
      <input type="text" id="assignTitle" class="form-input" placeholder="Misal: UTS Perancangan Sistem">
    </div>

    <div class="form-group">
      <label class="form-label" for="assignClass">Kelas / Mata Kuliah</label>
      <select id="assignClass" class="form-select">
        <option value="">— Pilih Kelas —</option>
        <!-- Di-populate dari data.js: forEach classList -->
        <option value="algo" data-load="75">Algoritma & Pemrograman (75%)</option>
        <option value="bd" data-load="100">Basis Data Lanjut (100%)</option>
        <option value="pbo" data-load="40">Pemrograman Berbasis Objek (40%)</option>
      </select>
    </div>

    <div class="form-group">
      <label class="form-label" for="assignType">Jenis Tugas</label>
      <select id="assignType" class="form-select">
        <option value="individu">Individu</option>
        <option value="kelompok">Kelompok</option>
        <option value="kuis">Kuis</option>
        <option value="proyek">Proyek Akhir</option>
      </select>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label class="form-label" for="assignDueDate">Batas Waktu</label>
        <input type="datetime-local" id="assignDueDate" class="form-input">
      </div>
      <div class="form-group">
        <label class="form-label" for="assignWeight">Bobot Nilai (%)</label>
        <input type="number" id="assignWeight" class="form-input" min="1" max="100" placeholder="20">
      </div>
    </div>

    <div class="form-group">
      <label class="form-label" for="assignDesc">Deskripsi</label>
      <textarea id="assignDesc" class="form-textarea" rows="3" placeholder="Instruksi detail untuk mahasiswa..."></textarea>
    </div>

    <!-- INLINE WARNING ZONE — Tersembunyi default, muncul via JS -->
    <div class="auto-reject-warning" id="autoRejectWarning" role="alert" aria-live="polite">
      <div class="auto-reject-warning__icon">⚠️</div>
      <div class="auto-reject-warning__body">
        <p class="auto-reject-warning__title">Kapasitas Minggu Ini Penuh</p>
        <p class="auto-reject-warning__desc" id="autoRejectDesc">
          Kelas <strong id="rejectedClassName"></strong> sudah memiliki beban maksimum tugas minggu ini.
          Pengiriman tugas baru ke minggu ini tidak diizinkan sistem untuk menjaga kesehatan mental mahasiswa.
        </p>
      </div>
    </div>

    <!-- SUBMIT BUTTON -->
    <button type="submit" class="btn-primary" id="submitAssign" style="width:100%; justify-content:center; margin-top:var(--space-2)">
      <!-- SVG icon check -->
      Berikan Tugas
    </button>
    <p class="text-xs" style="color:var(--text-tertiary); text-align:center; margin-top:var(--space-2)">
      Sistem akan memverifikasi beban kelas sebelum menyimpan.
    </p>
  </form>
</div>
```

**CSS Form Row & Auto-Reject Warning:**
```css
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }

/* AUTO-REJECT WARNING — Default hidden */
.auto-reject-warning {
  display: flex;
  gap: var(--space-3);
  align-items: flex-start;
  background: var(--error-50);
  border: 1.5px solid var(--error-500);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  margin-bottom: var(--space-4);

  /* Hidden state */
  opacity: 0;
  max-height: 0;
  overflow: hidden;
  padding-top: 0; padding-bottom: 0;
  border-width: 0;
  transition:
    opacity 0.3s ease,
    max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    padding 0.3s ease,
    border-width 0.3s ease;
}
/* Visible state — JS menambahkan class .visible */
.auto-reject-warning.visible {
  opacity: 1;
  max-height: 200px;
  padding: var(--space-4);
  border-width: 1.5px;
}
.auto-reject-warning__icon { font-size: 1.25rem; flex-shrink: 0; }
.auto-reject-warning__title { font-size: 0.875rem; font-weight: 700; color: var(--error-600); margin-bottom: 4px; }
.auto-reject-warning__desc { font-size: 0.8125rem; color: var(--error-600); line-height: 1.5; }
```

## 3.7 — Logika Vanilla JS: Auto-Reject (`dosen.js`)

**Skenario**: Saat dosen mengisi `#assignDueDate`, sistem memeriksa apakah minggu yang dipilih untuk kelas yang dipilih di `#assignClass` sudah memiliki beban ≥ 90%.

```javascript
// ===== FILE: js/dosen.js =====

// Referensi ke elemen DOM
const assignClass    = document.getElementById('assignClass');
const assignDueDate  = document.getElementById('assignDueDate');
const submitAssign   = document.getElementById('submitAssign');
const warningBox     = document.getElementById('autoRejectWarning');
const rejectedName   = document.getElementById('rejectedClassName');
const autoRejectDesc = document.getElementById('autoRejectDesc');

/**
 * getWeekNumber(date)
 * Mengembalikan nomor ISO week dari sebuah Date object.
 * Digunakan untuk memetakan due date ke data beban mingguan.
 */
function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

/**
 * checkAutoReject()
 * Dipanggil setiap kali #assignClass atau #assignDueDate berubah.
 * Membandingkan minggu due date dengan data beban kelas dari MOCK_DATA (data.js).
 */
function checkAutoReject() {
  const classValue  = assignClass.value;
  const dueDateVal  = assignDueDate.value;

  // Reset state dulu
  hideWarning();
  submitAssign.disabled = false;
  submitAssign.removeAttribute('disabled');

  // Validasi: kedua field harus terisi
  if (!classValue || !dueDateVal) return;

  const selectedDate = new Date(dueDateVal);
  const targetWeek   = getWeekNumber(selectedDate);

  // MOCK_DATA.classLoads[classValue] adalah object { [weekNumber]: loadPercentage }
  // Contoh: { 3: 100, 4: 75, 5: 40 }
  const classLoads = MOCK_DATA.classLoads[classValue];
  if (!classLoads) return;

  const loadThisWeek = classLoads[targetWeek] ?? 0; // default 0 jika minggu tidak ada data

  if (loadThisWeek >= 90) {
    // === TRIGGER AUTO-REJECT ===
    const className = assignClass.options[assignClass.selectedIndex].text;
    showWarning(className, loadThisWeek);
    submitAssign.setAttribute('disabled', 'true');
    submitAssign.disabled = true;

    // Tambahkan kelas animasi ke card form sebagai feedback visual
    document.getElementById('createAssignmentCard').classList.add('card--shake');
    setTimeout(() => {
      document.getElementById('createAssignmentCard').classList.remove('card--shake');
    }, 600);
  }
}

function showWarning(className, loadPercent) {
  rejectedName.textContent = className;
  warningBox.classList.add('visible');
  // Update teks dinamis
  document.getElementById('autoRejectDesc').innerHTML =
    `Kelas <strong>${className}</strong> sudah mencapai beban <strong>${loadPercent}%</strong> minggu ini. Sistem secara otomatis memblokir penambahan tugas baru untuk melindungi kesehatan mental mahasiswa.`;
}

function hideWarning() {
  warningBox.classList.remove('visible');
}

// Event Listeners
assignClass.addEventListener('change', checkAutoReject);
assignDueDate.addEventListener('change', checkAutoReject);

// Form submission
document.getElementById('assignmentForm').addEventListener('submit', function(e) {
  e.preventDefault();
  if (submitAssign.disabled) return; // double-guard
  // TODO: tambahkan logika simpan ke mock data dan render ke daftar tugas
  showToast('Tugas berhasil dibuat dan dikirim ke mahasiswa.', 'success');
  this.reset();
  hideWarning();
});

// === ANIMASI SHAKE saat auto-reject ===
// Tambahkan di components.css:
// @keyframes shake {
//   0%,100% { transform: translateX(0); }
//   20%,60%  { transform: translateX(-6px); }
//   40%,80%  { transform: translateX(6px); }
// }
// .card--shake { animation: shake 0.5s ease; }
```

**Mock Data (`data.js`) yang dibutuhkan:**
```javascript
// ===== FILE: js/data.js =====
const MOCK_DATA = {
  // key: value dari <option> di select kelas
  // value: object { [ISO_week_number]: load_percentage }
  classLoads: {
    "algo": { 3: 75, 4: 55, 5: 90 },   // Minggu 5 hampir penuh
    "bd":   { 3: 100, 4: 80, 5: 100 },  // Minggu 3 & 5 penuh → auto-reject
    "pbo":  { 3: 40,  4: 35, 5: 60  },  // Semua aman
  },
  classes: [
    { id: "algo", name: "Algoritma & Pemrograman", students: 38, sks: 3 },
    { id: "bd",   name: "Basis Data Lanjut",       students: 32, sks: 4 },
    { id: "pbo",  name: "Pemrograman Berbasis Objek", students: 35, sks: 3 },
  ],
  assignments: [
    { id: "TS001", title: "Tugas 1: Sorting Algorithm", class: "algo", due: "2025-01-22", type: "individu", weight: 15, status: "active" },
    { id: "TS002", title: "Project DB Normalisasi",      class: "bd",   due: "2025-01-28", type: "proyek",   weight: 30, status: "active" },
    { id: "TS003", title: "Kuis OOP Minggu 3",           class: "pbo",  due: "2025-01-20", type: "kuis",     weight: 10, status: "closed" },
  ]
};
```

---

# 4. SPESIFIKASI UI: DASHBOARD MAHASISWA (`mahasiswa.html`)

## 4.1 — Layout Structure

Sama dengan struktur dosen tetapi sidebar berbeda konten nav-nya:

```html
<body class="app-body">
  <aside class="sidebar" id="sidebarMhs">
    <!-- Nav: Dashboard, Tugas Saya, Kalender, Tutor Sebaya, Profil -->
  </aside>

  <div class="main-wrapper">
    <header class="top-header">
      <!-- Greeting personal + notification bell + cognitive load chip -->
    </header>

    <main class="page-content">
      <!-- ROW 1: Summary Cards -->
      <section class="bento-grid bento-grid--stats">...</section>

      <!-- ROW 2: Timeline + Peer Tutoring Panel -->
      <section class="bento-grid bento-grid--mhs-main">
        <div class="bento-cell bento-cell--timeline"><!-- Task Notification Timeline --></div>
        <div class="bento-cell bento-cell--peer"><!-- Peer Tutoring Panel --></div>
      </section>
    </main>
  </div>
</body>
```

**CSS Grid Row 2:**
```css
.bento-grid--mhs-main {
  display: grid;
  grid-template-columns: 1.8fr 1fr;
  gap: var(--space-4);
  align-items: start;
}
```

## 4.2 — Header Mahasiswa (Dengan Cognitive Load Chip)

```html
<header class="top-header">
  <div class="top-header__left">
    <p class="text-sm" style="color:var(--text-secondary)">Selamat datang kembali 👋</p>
    <h1 class="text-h2">Reza Maulana</h1>
  </div>
  <div class="top-header__right" style="display:flex; align-items:center; gap:var(--space-3)">
    <!-- Beban Minggu Ini Chip -->
    <div class="load-chip load-chip--warning" id="myLoadChip">
      <span class="load-chip__dot"></span>
      <span>Beban Minggu Ini: <strong>72%</strong></span>
    </div>
    <button class="icon-btn" aria-label="Notifikasi">
      <img src="assets/icons/bell.svg" alt="">
      <span class="notif-dot visible"></span>
    </button>
  </div>
</header>
```

**CSS Chip:**
```css
.load-chip {
  display: inline-flex; align-items: center; gap: var(--space-2);
  padding: 6px 14px; border-radius: var(--radius-full);
  font-size: 0.8125rem; font-weight: 500;
}
.load-chip--safe    { background: var(--success-100); color: var(--success-600); }
.load-chip--warning { background: var(--warning-100); color: var(--warning-600); }
.load-chip--danger  { background: var(--error-100);   color: var(--error-600);   }
.load-chip__dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: currentColor;
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.5; transform: scale(0.85); }
}
```

## 4.3 — Task Notification Timeline (`.timeline-card`)

**Fungsi**: Menampilkan semua tugas aktif mahasiswa dalam urutan kronologis, dari yang paling dekat deadline. Menggunakan desain timeline vertikal dengan koneksi garis vertikal antar item.

**HTML:**
```html
<div class="card timeline-card">
  <div class="timeline-card__header">
    <h3 class="text-h3">Timeline Tugas</h3>
    <div class="timeline-filter" id="timelineFilter">
      <button class="filter-btn filter-btn--active" data-filter="all">Semua</button>
      <button class="filter-btn" data-filter="urgent">Mendesak</button>
      <button class="filter-btn" data-filter="done">Selesai</button>
    </div>
  </div>

  <!-- Timeline List -->
  <div class="timeline" id="taskTimeline">

    <!-- ITEM: Tugas Urgent (deadline < 3 hari) -->
    <article class="timeline-item timeline-item--urgent" data-status="urgent">
      <div class="timeline-item__marker">
        <div class="timeline-marker timeline-marker--danger">!</div>
        <div class="timeline-line"></div>
      </div>
      <div class="timeline-item__body card">
        <div class="timeline-item__top">
          <div>
            <span class="badge badge--danger" style="margin-bottom:var(--space-2)">⏰ 2 Hari Lagi</span>
            <h4 class="text-h3">Project DB Normalisasi</h4>
            <p class="text-sm" style="color:var(--text-secondary)">Basis Data Lanjut · Proyek · Bobot 30%</p>
          </div>
          <div class="text-xs text-mono" style="color:var(--text-tertiary); white-space:nowrap">TS002</div>
        </div>

        <!-- PROGRESS PENGERJAAN -->
        <div class="task-progress">
          <div class="task-progress__header">
            <span class="text-xs" style="color:var(--text-secondary)">Progress Pengerjaan</span>
            <span class="text-xs" style="font-weight:600">45%</span>
          </div>
          <div class="load-bar" style="height:6px">
            <div class="load-bar__fill load-bar__fill--warn" style="width:45%"></div>
          </div>
        </div>

        <!-- PEER TUTORING EMBEDDED CTA -->
        <div class="peer-cta">
          <div class="peer-cta__info">
            <span class="badge badge--teal">Tutor Sebaya Tersedia</span>
            <p class="text-xs" style="color:var(--text-secondary); margin-top:4px">3 sesi diskusi aktif untuk topik ini</p>
          </div>
          <button class="btn-secondary peer-cta__btn" data-task="TS002" onclick="openPeerRoom('TS002')">
            <!-- SVG users icon -->
            Gabung Diskusi
          </button>
        </div>

        <!-- TASK ACTIONS -->
        <div class="timeline-item__actions">
          <button class="btn-ghost" style="font-size:0.8125rem">Lihat Detail</button>
          <button class="btn-primary" style="font-size:0.8125rem">Upload Jawaban</button>
        </div>
      </div>
    </article>

    <!-- ITEM: Tugas Normal -->
    <article class="timeline-item" data-status="normal">
      <div class="timeline-item__marker">
        <div class="timeline-marker timeline-marker--primary"></div>
        <div class="timeline-line"></div>
      </div>
      <div class="timeline-item__body card">
        <div class="timeline-item__top">
          <div>
            <span class="badge badge--primary" style="margin-bottom:var(--space-2)">📅 7 Hari Lagi</span>
            <h4 class="text-h3">Tugas 1: Sorting Algorithm</h4>
            <p class="text-sm" style="color:var(--text-secondary)">Algoritma & Pemrograman · Individu · Bobot 15%</p>
          </div>
          <div class="text-xs text-mono" style="color:var(--text-tertiary)">TS001</div>
        </div>
        <!-- Tanpa peer tutoring CTA jika tidak ada sesi -->
        <div class="timeline-item__actions">
          <button class="btn-ghost" style="font-size:0.8125rem">Lihat Detail</button>
          <button class="btn-secondary" style="font-size:0.8125rem">Mulai Kerjakan</button>
        </div>
      </div>
    </article>

    <!-- ITEM: Selesai -->
    <article class="timeline-item timeline-item--done" data-status="done">
      <div class="timeline-item__marker">
        <div class="timeline-marker timeline-marker--success">✓</div>
        <!-- Tidak ada .timeline-line di item terakhir -->
      </div>
      <div class="timeline-item__body card" style="opacity:0.65">
        <div class="timeline-item__top">
          <div>
            <span class="badge badge--success" style="margin-bottom:var(--space-2)">✅ Selesai</span>
            <h4 class="text-h3" style="text-decoration:line-through; color:var(--text-secondary)">Kuis OOP Minggu 3</h4>
            <p class="text-sm" style="color:var(--text-tertiary)">Pemrograman Berbasis Objek · Kuis · Bobot 10%</p>
          </div>
          <div class="text-xs text-mono" style="color:var(--text-tertiary)">TS003</div>
        </div>
      </div>
    </article>

  </div>
</div>
```

**CSS Timeline:**
```css
.timeline-card__header {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: var(--space-6);
}
.timeline-filter { display: flex; gap: var(--space-2); }
.filter-btn {
  padding: 5px 14px; border-radius: var(--radius-full);
  border: 1.5px solid var(--secondary-300);
  background: transparent; font-family: inherit;
  font-size: 0.75rem; font-weight: 500;
  color: var(--text-secondary); cursor: pointer;
  transition: var(--transition-fast);
}
.filter-btn:hover { border-color: var(--primary-600); color: var(--primary-600); }
.filter-btn--active {
  background: var(--primary-100); border-color: var(--primary-600);
  color: var(--primary-600); font-weight: 600;
}
.timeline { display: flex; flex-direction: column; }
.timeline-item {
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: var(--space-4);
}
.timeline-item__marker {
  display: flex; flex-direction: column; align-items: center;
}
.timeline-marker {
  width: 32px; height: 32px; border-radius: 50%;
  display: grid; place-items: center;
  font-size: 0.75rem; font-weight: 700;
  flex-shrink: 0; z-index: 1;
}
.timeline-marker--danger  { background: var(--error-100);   color: var(--error-600); border: 2px solid var(--error-500); }
.timeline-marker--primary { background: var(--primary-100); border: 2px solid var(--primary-600); }
.timeline-marker--success { background: var(--success-100); color: var(--success-600); border: 2px solid var(--success-500); }
.timeline-line {
  width: 2px; background: var(--secondary-300);
  flex: 1; margin-top: var(--space-2); margin-bottom: 0;
  min-height: 24px;
}
.timeline-item__body { margin-bottom: var(--space-4); }
.timeline-item__top { display: flex; justify-content: space-between; gap: var(--space-4); margin-bottom: var(--space-4); }
.task-progress { margin-bottom: var(--space-4); }
.task-progress__header { display: flex; justify-content: space-between; margin-bottom: var(--space-2); }
.peer-cta {
  display: flex; align-items: center; justify-content: space-between;
  background: var(--teal-100); border-radius: var(--radius-md);
  padding: var(--space-3) var(--space-4);
  margin-bottom: var(--space-4);
}
.timeline-item__actions { display: flex; gap: var(--space-3); justify-content: flex-end; }
.timeline-item--done .card { border: 1px dashed var(--secondary-300); box-shadow: none; }
```

## 4.4 — Peer Tutoring Panel (`.peer-panel`)

Panel samping kanan menampilkan daftar sesi diskusi tutor sebaya yang tersedia, tidak hanya embedded di tugas.

**HTML:**
```html
<div class="card peer-panel">
  <div class="peer-panel__header">
    <h3 class="text-h3">Tutor Sebaya</h3>
    <span class="badge badge--teal">3 Sesi Aktif</span>
  </div>
  <p class="text-sm" style="color:var(--text-secondary); margin-bottom:var(--space-5)">
    Ruang diskusi peer-to-peer untuk bantu satu sama lain.
  </p>

  <!-- Daftar sesi -->
  <div class="peer-rooms" id="peerRooms">

    <div class="peer-room-card" data-room="room-db-01">
      <div class="peer-room-card__header">
        <div class="peer-room-card__dot peer-room-card__dot--live"></div>
        <span class="text-xs" style="font-weight:600; color:var(--teal-600)">LIVE</span>
      </div>
      <h4 class="text-sm" style="font-weight:600; margin: var(--space-2) 0 var(--space-1)">
        Normalisasi 3NF & BCNF
      </h4>
      <p class="text-xs" style="color:var(--text-secondary); margin-bottom:var(--space-3)">
        Basis Data Lanjut · Dibuka oleh: Sari Dewi
      </p>
      <div class="peer-room-card__footer">
        <div class="peer-avatars">
          <!-- 3 avatar tumpuk, representasikan peserta aktif -->
          <span class="peer-avatar-stack">👤 8 peserta</span>
        </div>
        <button class="btn-secondary" style="font-size:0.75rem; padding:6px 12px" onclick="joinRoom('room-db-01')">
          Gabung
        </button>
      </div>
    </div>

    <div class="peer-room-card" data-room="room-algo-01">
      <div class="peer-room-card__header">
        <div class="peer-room-card__dot peer-room-card__dot--scheduled"></div>
        <span class="text-xs" style="font-weight:600; color:var(--secondary-500)">HARI INI 19:00</span>
      </div>
      <h4 class="text-sm" style="font-weight:600; margin: var(--space-2) 0 var(--space-1)">
        Kompleksitas Waktu Big-O
      </h4>
      <p class="text-xs" style="color:var(--text-secondary); margin-bottom:var(--space-3)">
        Algoritma & Pemrograman · Dibuka oleh: Budi Santoso
      </p>
      <div class="peer-room-card__footer">
        <span class="peer-avatar-stack text-xs" style="color:var(--text-secondary)">5 mendaftar</span>
        <button class="btn-ghost" style="font-size:0.75rem; padding:6px 12px">Ingatkan Saya</button>
      </div>
    </div>

    <!-- Tombol buat sesi baru -->
    <button class="btn-secondary" style="width:100%; justify-content:center; margin-top:var(--space-2)" onclick="openCreateRoomModal()">
      + Buka Sesi Diskusi Baru
    </button>
  </div>
</div>
```

**CSS Peer Panel:**
```css
.peer-panel__header { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-2); }
.peer-rooms { display: flex; flex-direction: column; gap: var(--space-3); }
.peer-room-card {
  background: var(--bg-elevated);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  border: 1.5px solid transparent;
  cursor: pointer;
  transition: var(--transition-fast);
}
.peer-room-card:hover {
  border-color: var(--teal-500);
  background: var(--teal-100);
}
.peer-room-card__header { display: flex; align-items: center; gap: var(--space-2); }
.peer-room-card__dot {
  width: 8px; height: 8px; border-radius: 50%;
}
.peer-room-card__dot--live {
  background: var(--teal-500);
  animation: pulse 1.5s infinite;
}
.peer-room-card__dot--scheduled { background: var(--secondary-300); }
.peer-room-card__footer { display: flex; justify-content: space-between; align-items: center; }
```

---

# 5. STATE & MICRO-INTERACTIONS

## 5.1 — Global Toast Notification System (`app.js`)

**HTML Placeholder** — tambahkan tepat setelah `<body>` di semua halaman:
```html
<div id="toastContainer" class="toast-container" aria-live="polite" aria-atomic="true"></div>
```

**CSS Toast:**
```css
.toast-container {
  position: fixed; bottom: var(--space-6); right: var(--space-6);
  display: flex; flex-direction: column; gap: var(--space-3);
  z-index: 9999; pointer-events: none;
}
.toast {
  display: flex; align-items: center; gap: var(--space-3);
  padding: var(--space-3) var(--space-5);
  border-radius: var(--radius-lg);
  background: var(--secondary-700);
  color: white;
  font-size: 0.875rem; font-weight: 500;
  box-shadow: var(--shadow-xl);
  pointer-events: all;
  transform: translateY(20px); opacity: 0;
  transition: transform 0.35s cubic-bezier(0.16,1,0.3,1), opacity 0.35s ease;
}
.toast.toast--visible { transform: translateY(0); opacity: 1; }
.toast.toast--exiting { transform: translateY(20px); opacity: 0; }
.toast--success { background: var(--success-600); }
.toast--error   { background: var(--error-600);   }
.toast--warning { background: var(--warning-600); color: var(--text-primary); }
```

**JS Toast Function (app.js):**
```javascript
// ===== FILE: js/app.js =====

/**
 * showToast(message, type, duration)
 * @param {string} message - Pesan yang ditampilkan
 * @param {'success'|'error'|'warning'|'info'} type
 * @param {number} duration - ms sebelum toast hilang (default 3500)
 */
function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  // Trigger entrance animation
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('toast--visible'));
  });

  // Auto-dismiss
  setTimeout(() => {
    toast.classList.remove('toast--visible');
    toast.classList.add('toast--exiting');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, duration);
}
```

## 5.2 — Hover & Transition Inventory

Dokumentasikan semua micro-interaction yang WAJIB diimplementasikan:

| Elemen                         | Event          | Efek CSS                                                                               |
|-------------------------------|----------------|----------------------------------------------------------------------------------------|
| `.card`                       | `:hover`       | `translateY(-1px)` + shadow upgrade dari `--shadow-sm` ke `--shadow-md`               |
| `.btn-primary`                | `:hover`       | `translateY(-1px)` + shadow primary lebih dalam                                        |
| `.btn-primary`                | `:active`      | `translateY(0)` — kembali ke posisi semula (haptic feel)                               |
| `.sidebar__nav-item`         | `:hover`       | background `var(--bg-elevated)`, color menjadi `var(--text-primary)`                  |
| `.peer-room-card`             | `:hover`       | border-color teal + background tint                                                    |
| `.filter-btn`                 | `:hover`       | border-color primary + teks primary                                                    |
| `.timeline-item__body.card`  | `:hover`       | normal card hover (shadow + translateY)                                                |
| `.form-input`                 | `:focus`       | border primary + box-shadow ring 3px                                                   |
| `.load-bar__fill`             | mount/animasi  | `width` dianimasikan dari 0% via `transition: width 0.6s cubic-bezier`                |
| `.notif-dot.visible`          | JS class add   | display block dengan fade-in via opacity transition                                    |
| `.auto-reject-warning.visible`| JS class add   | `max-height` expand + `opacity` 1 + padding restore — animasi reveal smooth           |
| `.card--shake`                | JS class + setTimeout | `@keyframes shake` selama 0.5s lalu class dihapus                               |
| `.toast`                      | JS + rAF       | `translateY(20px→0)` + `opacity(0→1)` — enter; reversed on dismiss                   |

## 5.3 — Modal: Ruang Diskusi (`#peerRoomModal`)

**HTML Modal:**
```html
<!-- Tambahkan di akhir <body>, sebelum </body> -->
<div class="modal-backdrop" id="peerRoomBackdrop" style="display:none">
  <div class="modal" id="peerRoomModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <div class="modal__header">
      <h3 class="text-h3" id="modalTitle">Gabung Ruang Diskusi</h3>
      <button class="icon-btn" onclick="closeModal('peerRoomBackdrop')" aria-label="Tutup">
        <img src="assets/icons/x.svg" alt="Tutup">
      </button>
    </div>
    <div class="modal__body" id="modalBody">
      <!-- Di-populate JS saat openPeerRoom() dipanggil -->
    </div>
    <div class="modal__footer">
      <button class="btn-secondary" onclick="closeModal('peerRoomBackdrop')">Batal</button>
      <button class="btn-primary" id="confirmJoinBtn">Masuk Sekarang</button>
    </div>
  </div>
</div>
```

**CSS Modal:**
```css
.modal-backdrop {
  position: fixed; inset: 0;
  background: var(--bg-overlay);
  display: grid; place-items: center;
  z-index: 1000;
  /* Animasi */
  opacity: 0;
  animation: fadeInBackdrop 0.25s ease forwards;
}
@keyframes fadeInBackdrop { to { opacity: 1; } }

.modal {
  background: var(--bg-surface);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  width: 100%; max-width: 480px;
  padding: var(--space-8);
  transform: translateY(16px) scale(0.97);
  animation: slideUpModal 0.35s cubic-bezier(0.16,1,0.3,1) forwards;
}
@keyframes slideUpModal { to { transform: translateY(0) scale(1); } }

.modal__header {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: var(--space-6);
}
.modal__footer {
  display: flex; justify-content: flex-end; gap: var(--space-3);
  margin-top: var(--space-6);
  padding-top: var(--space-5);
  border-top: 1px solid var(--secondary-300);
}
```

**JS Modal (app.js):**
```javascript
function openModal(backdropId) {
  const backdrop = document.getElementById(backdropId);
  backdrop.style.display = 'grid';
  document.body.style.overflow = 'hidden';
}
function closeModal(backdropId) {
  const backdrop = document.getElementById(backdropId);
  // Fade out sebelum display:none
  backdrop.style.opacity = '0';
  backdrop.style.transition = 'opacity 0.2s ease';
  setTimeout(() => {
    backdrop.style.display = 'none';
    backdrop.style.opacity = '';
    backdrop.style.transition = '';
    document.body.style.overflow = '';
  }, 200);
}
// Tutup modal saat klik backdrop
document.getElementById('peerRoomBackdrop')?.addEventListener('click', function(e) {
  if (e.target === this) closeModal('peerRoomBackdrop');
});
// Tutup dengan Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal('peerRoomBackdrop');
});

function openPeerRoom(taskId) {
  document.getElementById('modalBody').innerHTML = `
    <p class="text-sm" style="color:var(--text-secondary); margin-bottom:var(--space-4)">
      Kamu akan bergabung ke ruang diskusi untuk tugas <strong class="text-mono">${taskId}</strong>.
    </p>
    <div class="card" style="background:var(--teal-100); border-color:var(--teal-500)">
      <p class="text-sm" style="font-weight:600; color:var(--teal-600)">📌 Peraturan Diskusi</p>
      <ul style="margin-top:var(--space-3); padding-left:var(--space-5); color:var(--text-secondary); font-size:0.8125rem; line-height:1.7">
        <li>Hormati sesama peserta.</li>
        <li>Dilarang berbagi jawaban langsung — fokus pada pemahaman konsep.</li>
        <li>Sesi dimoderasi oleh Tutor Senior.</li>
      </ul>
    </div>
  `;
  openModal('peerRoomBackdrop');
}
```

## 5.4 — Timeline Filter (JS: `mahasiswa.js`)

```javascript
// Filter timeline berdasarkan data-status pada setiap .timeline-item
document.getElementById('timelineFilter')?.addEventListener('click', function(e) {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;

  // Update active button
  this.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('filter-btn--active'));
  btn.classList.add('filter-btn--active');

  const filter = btn.dataset.filter;
  const items  = document.querySelectorAll('.timeline-item');

  items.forEach(item => {
    const match = filter === 'all' || item.dataset.status === filter;
    // Smooth hide/show dengan opacity + height
    if (match) {
      item.style.display = 'grid';
      requestAnimationFrame(() => { item.style.opacity = '1'; item.style.transform = 'none'; });
    } else {
      item.style.opacity = '0';
      item.style.transform = 'translateX(-8px)';
      setTimeout(() => { item.style.display = 'none'; }, 250);
    }
    item.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
  });
});
```

## 5.5 — Load Bar Entrance Animation (app.js)

Gunakan Intersection Observer agar progress bar beranimasi saat pertama kali masuk viewport:

```javascript
// Jalankan setelah DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const bars = document.querySelectorAll('.load-bar__fill');

  // Simpan target width, set ke 0 dulu
  bars.forEach(bar => {
    bar.dataset.targetWidth = bar.style.width;
    bar.style.width = '0%';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        // Delay kecil untuk stagger
        setTimeout(() => {
          bar.style.width = bar.dataset.targetWidth;
        }, 100);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.2 });

  bars.forEach(bar => observer.observe(bar));
});
```

---

# 6. HALAMAN LOGIN (`index.html`)

## 6.1 — Layout

Halaman login menggunakan **split layout**: kolom kiri berisi ilustrasi/branding (60% lebar), kolom kanan berisi form (40% lebar).

```html
<body class="login-body">
  <div class="login-split">
    <!-- KIRI: Branding -->
    <div class="login-brand">
      <div class="login-brand__logo">
        <div class="sidebar__logo-mark" style="width:56px;height:56px;font-size:1.5rem">K</div>
        <span class="text-h2">KampusLMS</span>
      </div>
      <div class="login-brand__copy">
        <h1 class="text-h1" style="max-width:400px; line-height:1.2">
          Belajar lebih sehat,<br>lebih teratur.
        </h1>
        <p class="text-body" style="color:var(--text-secondary); max-width:360px; margin-top:var(--space-4)">
          Sistem manajemen tugas yang cerdas — melindungi kesehatan mental mahasiswa dari penumpukan beban.
        </p>
      </div>
      <!-- Dekorasi: gradient blob background via CSS pseudo-element -->
    </div>

    <!-- KANAN: Form -->
    <div class="login-form-panel">
      <div class="login-form-wrap">
        <h2 class="text-h2" style="margin-bottom:var(--space-2)">Masuk ke Akun</h2>
        <p class="text-sm" style="color:var(--text-secondary); margin-bottom:var(--space-8)">Gunakan akreditasi kampus Anda.</p>

        <form id="loginForm" novalidate>
          <div class="form-group">
            <label class="form-label" for="loginId">NIM / NIDN / NIP</label>
            <input type="text" id="loginId" class="form-input" placeholder="Misal: 20230001">
          </div>
          <div class="form-group" style="margin-top:var(--space-5)">
            <label class="form-label" for="loginPass">Password</label>
            <input type="password" id="loginPass" class="form-input" placeholder="••••••••">
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin: var(--space-5) 0">
            <label style="display:flex; align-items:center; gap:var(--space-2); font-size:0.8125rem; color:var(--text-secondary); cursor:pointer">
              <input type="checkbox" style="accent-color:var(--primary-600)"> Ingat saya
            </label>
            <a href="#" class="btn-ghost" style="font-size:0.8125rem; padding:0">Lupa password?</a>
          </div>
          <button type="submit" class="btn-primary" style="width:100%; justify-content:center">
            Masuk
          </button>
        </form>
      </div>
    </div>
  </div>
</body>
```

**CSS Login:**
```css
.login-body { margin: 0; min-height: 100vh; background: var(--bg-base); }
.login-split {
  display: grid; grid-template-columns: 1.4fr 1fr;
  min-height: 100vh;
}
.login-brand {
  background: var(--primary-600);
  padding: var(--space-12);
  display: flex; flex-direction: column; justify-content: space-between;
  position: relative; overflow: hidden;
}
/* Dekorasi blob */
.login-brand::before {
  content: '';
  position: absolute; width: 400px; height: 400px;
  background: rgba(255,255,255,0.08);
  border-radius: 50%;
  top: -100px; right: -100px;
}
.login-brand::after {
  content: '';
  position: absolute; width: 300px; height: 300px;
  background: rgba(255,255,255,0.06);
  border-radius: 50%;
  bottom: -80px; left: -60px;
}
.login-brand__logo { display: flex; align-items: center; gap: var(--space-3); }
.login-brand__logo .sidebar__logo-mark { background: white; color: var(--primary-600); }
.login-brand__logo .text-h2 { color: white; }
.login-brand__copy .text-h1 { color: white; }
.login-brand__copy .text-body { color: rgba(255,255,255,0.75) !important; }
.login-form-panel {
  display: grid; place-items: center;
  background: var(--bg-surface);
  padding: var(--space-8);
}
.login-form-wrap { width: 100%; max-width: 380px; }
```

**JS Login (`app.js`):**
```javascript
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const id   = document.getElementById('loginId').value.trim();
  const pass = document.getElementById('loginPass').value;

  // MOCK AUTH: prefix 'D' = dosen, 'M' = mahasiswa, 'A' = admin
  if (!id || !pass) {
    showToast('Harap isi semua field.', 'error');
    return;
  }
  if (id.startsWith('D')) {
    window.location.href = 'dosen.html';
  } else if (id.startsWith('M')) {
    window.location.href = 'mahasiswa.html';
  } else if (id.startsWith('A')) {
    window.location.href = 'admin.html';
  } else {
    showToast('ID tidak dikenali. Coba D001, M001, atau A001.', 'error');
    document.getElementById('loginId').classList.add('form-input--error');
  }
});
```

---

# 7. RESPONSIVITAS & AKSESIBILITAS

## 7.1 — Breakpoints

Tambahkan di `style.css`:

```css
/* Tablet (≤ 1024px): Sidebar collapse menjadi icon-only */
@media (max-width: 1024px) {
  .app-body { grid-template-columns: 72px 1fr; }
  .sidebar__logo-text, .sidebar__nav-item span, .sidebar__name, .sidebar__role { display: none; }
  .sidebar__nav-item { justify-content: center; padding: 12px; }
  .bento-grid--stats { grid-template-columns: repeat(2, 1fr); }
  .bento-grid--main, .bento-grid--mhs-main { grid-template-columns: 1fr; }
}

/* Mobile (≤ 640px): Sidebar tersembunyi, muncul via hamburger */
@media (max-width: 640px) {
  .app-body { grid-template-columns: 1fr; }
  .sidebar { display: none; position: fixed; left: 0; top: 0; height: 100vh; z-index: 100; width: 240px; }
  .sidebar.sidebar--open { display: flex; box-shadow: var(--shadow-xl); }
  .bento-grid--stats { grid-template-columns: 1fr 1fr; }
  .login-split { grid-template-columns: 1fr; }
  .login-brand { display: none; }
  .form-row { grid-template-columns: 1fr; }
  .page-content { padding: var(--space-4); }
}
```

## 7.2 — Aksesibilitas Wajib

- Semua `<img>` harus memiliki atribut `alt` yang deskriptif.
- Semua tombol interaktif harus memiliki `aria-label` jika tidak memiliki teks terlihat.
- Modal harus memiliki `role="dialog"`, `aria-modal="true"`, dan `aria-labelledby`.
- Form elements harus terhubung lewat `id`/`for`.
- Warning auto-reject `div` harus memiliki `role="alert"` dan `aria-live="polite"`.
- Warna teks pada semua state harus memiliki kontras ≥ 4.5:1 (WCAG AA).
- Fokus keyboard harus terlihat: tambahkan `outline: 2px solid var(--primary-600); outline-offset: 2px;` pada `:focus-visible`.

```css
*:focus-visible {
  outline: 2px solid var(--primary-600);
  outline-offset: 2px;
  border-radius: 4px;
}
```

---

# 8. INSTRUKSI FINAL UNTUK AI CODE GENERATOR

Baca semua seksi di atas secara keseluruhan sebelum menulis kode. Berikut prioritas dan urutan implementasi:

1. **Buat `css/style.css`** terlebih dahulu. Definisikan seluruh CSS custom properties (`:root`), reset, dan tipografi.
2. **Buat `css/components.css`** dengan semua komponen reusable: `.card`, `.btn-*`, `.badge`, `.form-*`, `.modal-*`, `.toast-*`, `.load-bar`, `.load-chip`.
3. **Buat `js/data.js`** dengan `MOCK_DATA` sesuai struktur di Seksi 3.7.
4. **Buat `js/app.js`** dengan fungsi `showToast()`, `openModal()`, `closeModal()`, animasi load bar via IntersectionObserver, dan mock auth di `index.html`.
5. **Buat `index.html`** menggunakan split layout login.
6. **Buat `css/dosen.css`** + **`dosen.html`** + **`js/dosen.js`** mengikuti Seksi 3 secara keseluruhan.
7. **Buat `css/mahasiswa.css`** + **`mahasiswa.html`** + **`js/mahasiswa.js`** mengikuti Seksi 4 secara keseluruhan.
8. **Jangan gunakan `localStorage`**. Semua state ada di memori (variabel JS) dan `MOCK_DATA`.
9. **Jangan menggunakan framework JS apapun**. Hanya DOM API native.
10. **Load Tailwind CDN** sebagai suplemen jika dibutuhkan untuk utility class tambahan (optional), namun desain inti ada di `style.css` dan `components.css`.

```html
<!-- Contoh load Tailwind CDN (suplemen, bukan basis utama): -->
<script src="https://cdn.tailwindcss.com"></script>
```

Setiap file HTML harus memiliki:
```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>KampusLMS — [Nama Halaman]</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/[page-specific].css">
  <script src="js/data.js" defer></script>
  <script src="js/app.js" defer></script>
  <script src="js/[page-specific].js" defer></script>
</head>
```
