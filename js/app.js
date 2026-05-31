// ================================================================
// app.js — KampusLMS Global Utilities
// Load order: data.js → app.js → [page-specific].js
// ================================================================

'use strict';

/* ── TOAST NOTIFICATION SYSTEM ──────────────────────────────── */

/**
 * showToast(message, type, duration)
 * @param {string} message  — Pesan yang ditampilkan
 * @param {'success'|'error'|'warning'|'info'} type
 * @param {number} duration — ms sebelum toast hilang (default 3500)
 */
function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const icons = {
    success: '✓',
    error:   '✕',
    warning: '⚠',
    info:    'ℹ',
  };

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.setAttribute('role', 'status');
  toast.innerHTML = `<span class="toast__icon">${icons[type] || icons.info}</span>${message}`;

  container.appendChild(toast);

  // Trigger entrance animation (double rAF untuk force reflow)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('toast--visible'));
  });

  // Auto-dismiss
  const timer = setTimeout(() => dismissToast(toast), duration);

  // Click to dismiss early
  toast.addEventListener('click', () => {
    clearTimeout(timer);
    dismissToast(toast);
  });
}

function dismissToast(toast) {
  toast.classList.remove('toast--visible');
  toast.classList.add('toast--exiting');
  toast.addEventListener('transitionend', () => toast.remove(), { once: true });
}

/* ── MODAL CONTROLLER ────────────────────────────────────────── */

/**
 * openModal(backdropId)
 * Tampilkan modal backdrop. Kunci scroll body.
 */
function openModal(backdropId) {
  const backdrop = document.getElementById(backdropId);
  if (!backdrop) return;
  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';

  // Reset animasi modal child
  const modal = backdrop.querySelector('.modal');
  if (modal) {
    modal.style.animation = 'none';
    void modal.offsetHeight; // reflow
    modal.style.animation = '';
  }
}

/**
 * closeModal(backdropId)
 * Tutup modal dengan fade-out transition.
 */
function closeModal(backdropId) {
  const backdrop = document.getElementById(backdropId);
  if (!backdrop) return;

  backdrop.style.opacity = '0';
  backdrop.style.transition = 'opacity 0.2s ease';

  setTimeout(() => {
    backdrop.classList.remove('is-open');
    backdrop.style.opacity = '';
    backdrop.style.transition = '';
    document.body.style.overflow = '';
  }, 200);
}

/* ── PEER ROOM / TUTOR SESSION MODAL ────────────────────────── */

/**
 * openPeerRoom(taskId)
 * Redirect ke modal tutor resmi jika ada peerSessionId, fallback ke info.
 */
function openPeerRoom(taskId) {
  const task = MOCK_DATA.myAssignments.find(a => a.id === taskId);
  // Jika tugas punya peerSessionId, langsung ke modal tutor resmi
  if (task && task.peerSessionId && typeof openTutorSessionModal === 'function') {
    openTutorSessionModal(task.peerSessionId);
    return;
  }
  // Fallback: tampilkan info umum
  const modalBody  = document.getElementById('modalBody');
  const modalTitle = document.getElementById('modalTitle');
  if (!modalBody) return;
  if (modalTitle) modalTitle.textContent = 'Tutor Sebaya';
  modalBody.innerHTML = `
    <div class="card no-hover" style="background:var(--teal-100);border-color:var(--teal-500)">
      <p class="text-sm" style="font-weight:600;color:var(--teal-600)">📅 Jadwal Tutor Sebaya</p>
      <p class="text-sm" style="color:var(--teal-600);margin-top:var(--space-2)">
        Belum ada sesi terjadwal untuk topik ini. Pantau jadwal resmi dari kampus di panel Tutor Sebaya.
      </p>
    </div>`;
  const confirmBtn = document.getElementById('confirmJoinBtn');
  if (confirmBtn) {
    confirmBtn.textContent = 'Lihat Jadwal';
    confirmBtn.onclick = () => { closeModal('peerRoomBackdrop'); document.getElementById('tutorSection')?.scrollIntoView({ behavior: 'smooth' }); };
  }
  openModal('peerRoomBackdrop');
}

/**
 * joinSession(sessionId) — Menghubungkan ke sesi tutor aktif
 */
function joinSession(sessionId) {
  showToast('Menghubungkan ke sesi tutor...', 'success');
  // Logika join spesifik sesi tutor
}

/**
 * openCreateRoomModal()
 * Form pengajuan sesi tutor sebaya ke pusat akademik.
 * (Karena sesi resmi, mahasiswa hanya bisa request, bukan create langsung)
 */
function openCreateRoomModal() {
  const modalBody  = document.getElementById('modalBody');
  const modalTitle = document.getElementById('modalTitle');
  if (!modalBody) return;

  if (modalTitle) modalTitle.textContent = 'Ajukan Sesi Tutor Sebaya';

  modalBody.innerHTML = `
    <div class="card no-hover" style="background:var(--primary-50);border-color:var(--primary-100);margin-bottom:var(--space-4)">
      <p class="text-xs" style="font-weight:700;color:var(--primary-600);margin-bottom:4px">ℹ️ Info Pengajuan</p>
      <p class="text-xs" style="color:var(--primary-600);line-height:1.6">
        Sesi tutor sebaya dijadwalkan oleh <strong>Pusat Pengembangan Akademik</strong>.
        Pengajuan kamu akan ditinjau dalam 1–2 hari kerja.
      </p>
    </div>
    <div class="form-group">
      <label class="form-label" for="reqRoomTopic">Topik yang Dibutuhkan</label>
      <input type="text" id="reqRoomTopic" class="form-input" placeholder="Misal: Implementasi Binary Tree">
    </div>
    <div class="form-group" style="margin-top:var(--space-4)">
      <label class="form-label" for="reqRoomClass">Mata Kuliah</label>
      <select id="reqRoomClass" class="form-select">
        <option value="">— Pilih Mata Kuliah —</option>
        <option>Algoritma &amp; Pemrograman</option>
        <option>Basis Data Lanjut</option>
        <option>Pemrograman Berbasis Objek</option>
      </select>
    </div>
    <div class="form-group" style="margin-top:var(--space-4)">
      <label class="form-label" for="reqRoomPrefer">Preferensi Hari/Waktu</label>
      <input type="text" id="reqRoomPrefer" class="form-input" placeholder="Misal: Senin sore atau Rabu pagi">
    </div>
    <div class="form-group" style="margin-top:var(--space-4)">
      <label class="form-label" for="reqRoomNote">Catatan Tambahan</label>
      <textarea id="reqRoomNote" class="form-textarea" rows="2" placeholder="Jelaskan materi yang sulit dipahami..."></textarea>
    </div>
  `;

  const confirmBtn = document.getElementById('confirmJoinBtn');
  if (confirmBtn) {
    confirmBtn.textContent = '📩 Kirim Pengajuan';
    confirmBtn.onclick = () => {
      const topic = document.getElementById('reqRoomTopic')?.value.trim();
      const cls   = document.getElementById('reqRoomClass')?.value;
      if (!topic || !cls) {
        showToast('Isi topik dan mata kuliah terlebih dahulu.', 'error');
        return;
      }
      closeModal('peerRoomBackdrop');
      showToast('✅ Pengajuan sesi tutor dikirim! Tim akademik akan menghubungimu.', 'success', 5000);
      if (confirmBtn) confirmBtn.textContent = 'Daftar Hadir';
      if (modalTitle) modalTitle.textContent = 'Detail Sesi Tutor Sebaya';
    };
  }

  openModal('peerRoomBackdrop');
}

/* ── LOAD BAR ENTRANCE ANIMATION (IntersectionObserver) ──────── */

document.addEventListener('DOMContentLoaded', () => {

  const bars = document.querySelectorAll('.load-bar__fill');

  // Simpan target width, reset ke 0 dulu untuk animasi masuk
  bars.forEach(bar => {
    const targetWidth = bar.style.width;
    bar.dataset.targetWidth = targetWidth || '0%';
    bar.style.width = '0%';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const delay = parseInt(bar.dataset.delay || '0');
        setTimeout(() => {
          bar.style.width = bar.dataset.targetWidth;
        }, 100 + delay);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.2 });

  bars.forEach((bar, i) => {
    bar.dataset.delay = i * 80; // stagger 80ms per bar
    observer.observe(bar);
  });

  /* ── GLOBAL MODAL BACKDROP CLICK & ESCAPE ── */
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', function(e) {
      if (e.target === this) {
        closeModal(this.id);
      }
    });
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const openBackdrop = document.querySelector('.modal-backdrop.is-open');
      if (openBackdrop) closeModal(openBackdrop.id);
    }
  });

  /* ── MOBILE SIDEBAR TOGGLE ── */
  const hamburger = document.getElementById('hamburgerBtn');
  const sidebar   = document.querySelector('.sidebar');
  const overlay   = document.getElementById('sidebarOverlay');

  if (hamburger && sidebar && overlay) {
    hamburger.addEventListener('click', () => {
      sidebar.classList.toggle('sidebar--open');
      overlay.classList.toggle('is-visible');
    });

    overlay.addEventListener('click', () => {
      sidebar.classList.remove('sidebar--open');
      overlay.classList.remove('is-visible');
    });
  }

});

/* ── MOCK AUTH (untuk index.html) ────────────────────────────── */

const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const idInput   = document.getElementById('loginId');
    const passInput = document.getElementById('loginPass');
    const id        = idInput?.value.trim() ?? '';
    const pass      = passInput?.value ?? '';

    // Reset error state
    idInput?.classList.remove('form-input--error');
    passInput?.classList.remove('form-input--error');

    if (!id || !pass) {
      showToast('Harap isi NIM/NIDN dan password.', 'error');
      if (!id)   idInput?.classList.add('form-input--error');
      if (!pass) passInput?.classList.add('form-input--error');
      return;
    }

    // Simulasi loading
    const submitBtn = loginForm.querySelector('[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Memverifikasi...';
    }

    setTimeout(() => {
      const upper = id.toUpperCase();
      if (upper.startsWith('D')) {
        window.location.href = 'dosen.html';
      } else if (upper.startsWith('M')) {
        window.location.href = 'mahasiswa.html';
      } else if (upper.startsWith('A')) {
        window.location.href = 'admin.html';
      } else {
        showToast('ID tidak dikenali. Coba: D001, M001, atau A001.', 'error');
        idInput?.classList.add('form-input--error');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Masuk';
        }
      }
    }, 800);
  });
}

/* ── UTILITY FUNCTIONS ───────────────────────────────────────── */

/**
 * formatDate(dateStr)
 * Format tanggal ISO ke string Indonesia.
 */
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * getLoadClass(percent)
 * Kembalikan CSS class modifier berdasarkan persentase beban.
 */
function getLoadClass(percent) {
  if (percent >= 90) return 'danger';
  if (percent >= 60) return 'warn';
  return 'success';
}

/**
 * getLoadBadge(percent)
 * Kembalikan badge HTML berdasarkan persentase beban.
 */
function getLoadBadge(percent) {
  if (percent >= 90) return `<span class="badge badge--danger">🔒 Dikunci</span>`;
  if (percent >= 60) return `<span class="badge badge--warning">Hampir Penuh</span>`;
  return `<span class="badge badge--success">Aman</span>`;
}
