# KampusLMS — Prototype

> **Learning Management System Kampus** dengan monitoring beban kognitif mahasiswa dan sistem peer tutoring terintegrasi.
> 
> 🌐 **Live Demo:** [https://takoyune.github.io/LMS-Kampus/](https://takoyune.github.io/LMS-Kampus/)

---

## 🚀 Cara Menjalankan

Tidak memerlukan build tool atau server khusus. Cukup:

1. **Buka `index.html`** langsung di browser modern (Chrome, Firefox, Edge)
2. Gunakan akun demo berikut:

| Peran | ID Login | Password |
|---|---|---|
| Dosen | `D001` | *(apa saja)* |
| Mahasiswa | `M001` | *(apa saja)* |
| Admin | `A001` | *(apa saja)* |

> Atau klik tombol **Demo Cepat** yang tersedia di halaman login.

---

## 📁 Struktur File

```
lms-kampus/
├── index.html          ← Halaman Login (entry point)
├── dosen.html          ← Dashboard Dosen
├── mahasiswa.html      ← Dashboard Mahasiswa
├── admin.html          ← Dashboard Admin (scaffold)
│
├── css/
│   ├── style.css       ← Design system: tokens, reset, tipografi, layout
│   ├── components.css  ← Komponen reusable: card, button, badge, modal, toast
│   ├── login.css       ← Styles spesifik halaman login
│   ├── dosen.css       ← Styles spesifik dashboard dosen
│   └── mahasiswa.css   ← Styles spesifik dashboard mahasiswa
│
├── js/
│   ├── data.js         ← Mock data statis (MOCK_DATA)
│   ├── app.js          ← Utilitas global: toast, modal, auth, IntersectionObserver
│   ├── dosen.js        ← Logika dosen: auto-reject, form, week navigator, table
│   └── mahasiswa.js    ← Logika mahasiswa: timeline, filter, peer rooms
│
├── assets/
│   └── icons/          ← SVG icons: bell, calendar, check, warning, users, x
│
└── README.md           ← Dokumentasi ini
```

---

## ✨ Fitur Utama

### 🎓 Dashboard Dosen
- **Stat Cards** — Total mahasiswa, tugas aktif, beban rata-rata, sesi tutor
- **Cognitive Load Indicator** — Progress bar beban per kelas dengan week navigator (prev/next)
- **Sistem Auto-Reject** — Blokir otomatis form tugas baru jika beban kelas ≥ 90% di minggu yang dipilih
- **Animasi Shake** — Feedback visual saat auto-reject aktif
- **Daftar Tugas** — Tabel interaktif dengan filter per kelas

### 👨‍💻 Dashboard Mahasiswa
- **Cognitive Load Chip** — Indikator beban minggu ini di header dengan animasi pulse
- **Timeline Tugas** — Urutan kronologis dengan status Mendesak/Normal/Selesai
- **Filter Timeline** — Toggle smooth antara Semua / Mendesak / Selesai
- **Peer CTA Embedded** — Tombol gabung diskusi muncul di tugas yang memiliki sesi aktif
- **Peer Tutoring Panel** — Daftar sesi LIVE dan terjadwal dengan status real-time
- **Modal Join Room** — Popup aturan diskusi sebelum masuk

### 🌐 Global
- **Toast Notifications** — Sistem notifikasi animasi masuk/keluar
- **IntersectionObserver** — Progress bar beranimasi saat masuk viewport
- **Responsive Design** — Sidebar collapse di tablet (≤ 1024px), hidden di mobile (≤ 640px)
- **Aksesibilitas** — ARIA labels, roles, focus-visible, kontras WCAG AA

---

## 🎨 Design System

| Token | Nilai |
|---|---|
| **Filosofi** | Calm Bento Minimalism |
| **Font** | DM Sans + DM Mono (Google Fonts) |
| **Primary** | `#4F46E5` (Indigo) |
| **Background** | `#F7F7F5` (Off-white hangat) |
| **Shadow** | Soft neomorphism multi-layer |
| **Radius** | 6px / 12px / 18px / 24px |

---

## 🧪 Testing Manual

### Login
```
1. Buka index.html
2. Klik "Dosen" → isi form → klik Masuk → redirect ke dosen.html
3. Klik "Mahasiswa" → redirect ke mahasiswa.html
4. Ketik ID acak (misal "xyz") → muncul toast error merah
```

### Auto-Reject (dosen.html)
```
1. Pilih kelas "Basis Data Lanjut"
2. Set due date di minggu ke-3 atau ke-5 tahun 2025 (beban = 100%)
3. Warning merah muncul, tombol "Berikan Tugas" disabled, card shake
4. Ganti kelas ke "PBO" → warning hilang, tombol aktif kembali
```

### Timeline Filter (mahasiswa.html)
```
1. Klik filter "Mendesak" → hanya tugas urgent tampil
2. Klik "Selesai" → hanya tugas done tampil
3. Klik "Semua" → semua tampil kembali
```

### Peer Room Modal
```
1. Klik tombol "Gabung Diskusi" di task Timeline
2. Modal muncul dengan animasi slide-up
3. Klik backdrop atau tekan Escape → modal tutup
```

---

## 🔧 Teknologi

- **HTML5** — Semantic markup (`<main>`, `<aside>`, `<article>`, `<nav>`)
- **CSS3** — Custom Properties, Grid, Flexbox, animasi keyframe
- **Vanilla JavaScript** — DOM API murni, tidak ada framework
- **Google Fonts** — DM Sans + DM Mono via CDN

---

*Prototype ini dibuat sesuai spesifikasi `LMS_KAMPUS_MASTER_PROMPT.md` v1.0*
