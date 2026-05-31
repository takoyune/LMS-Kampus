// ================================================================
// mahasiswa.js — KampusLMS Dashboard Mahasiswa Logic (v2)
// Redesigned: Official Tutor Schedule + E-Learning Integration
// ================================================================

'use strict';

/* ══════════════════════════════════════════════════════════════
   TASK TIMELINE
   ══════════════════════════════════════════════════════════════ */

function getStatusBadge(status, daysLeft) {
  if (status === 'done')   return `<span class="badge badge--success">✅ Selesai</span>`;
  if (status === 'urgent') return `<span class="badge badge--danger">⏰ ${daysLeft} Hari Lagi</span>`;
  if (daysLeft <= 7)       return `<span class="badge badge--primary">📅 ${daysLeft} Hari Lagi</span>`;
  return `<span class="badge badge--neutral">📅 ${daysLeft} Hari Lagi</span>`;
}

function getMarkerClass(status) {
  if (status === 'done')   return 'timeline-marker--success';
  if (status === 'urgent') return 'timeline-marker--danger';
  return 'timeline-marker--primary';
}

function getMarkerContent(status) {
  if (status === 'done')   return '✓';
  if (status === 'urgent') return '!';
  return '';
}

function getProgressColor(progress) {
  if (progress >= 80) return 'success';
  if (progress >= 40) return 'warn';
  return 'danger';
}

function renderTimeline() {
  const container = document.getElementById('taskTimeline');
  if (!container) return;
  container.innerHTML = '';

  MOCK_DATA.myAssignments.forEach((task, index) => {
    const isLast   = index === MOCK_DATA.myAssignments.length - 1;
    const isDone   = task.status === 'done';
    const isUrgent = task.status === 'urgent';
    const progressColor = getProgressColor(task.progress);

    // Peer CTA – link ke jadwal tutor resmi
    let peerCtaHtml = '';
    if (task.hasPeerSession && task.peerSessionId && !isDone) {
      const session = MOCK_DATA.tutorSessions.find(s => s.id === task.peerSessionId);
      if (session) {
        const isLive = session.status === 'live';
        peerCtaHtml = `
          <div class="peer-cta">
            <div class="peer-cta__info">
              <span class="badge badge--teal">${isLive ? '🟢 Tutor Sebaya LIVE' : '📅 Tutor Sebaya Terjadwal'}</span>
              <p class="text-xs" style="color:var(--text-secondary); margin-top:4px">
                ${session.topik} · ${session.hari}, ${session.jamMulai}–${session.jamSelesai}
              </p>
            </div>
            <button
              class="btn-secondary peer-cta__btn"
              onclick="openTutorSessionModal('${session.id}')"
              aria-label="Lihat jadwal tutor untuk ${task.title}"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              ${isLive ? 'Gabung Sekarang' : 'Lihat Jadwal'}
            </button>
          </div>`;
      }
    }

    const progressHtml = !isDone && task.progress > 0 ? `
      <div class="task-progress">
        <div class="task-progress__header">
          <span class="text-xs" style="color:var(--text-secondary)">Progress Pengerjaan</span>
          <span class="text-xs" style="font-weight:600">${task.progress}%</span>
        </div>
        <div class="load-bar" style="height:6px">
          <div class="load-bar__fill load-bar__fill--${progressColor}" style="width:${task.progress}%"
            role="progressbar" aria-valuenow="${task.progress}" aria-valuemin="0" aria-valuemax="100"></div>
        </div>
      </div>` : '';

    const actionsHtml = isDone
      ? `<div class="timeline-item__actions">
           <button class="btn-ghost" style="font-size:0.8125rem">Lihat Detail</button>
         </div>`
      : `<div class="timeline-item__actions">
           <button class="btn-ghost" style="font-size:0.8125rem">Lihat Detail</button>
           <button class="btn-${isUrgent ? 'primary' : 'secondary'}" style="font-size:0.8125rem" onclick="openInELearning('${task.id}')">
             ${isUrgent ? '⬆ Upload Jawaban' : 'Mulai Kerjakan'}
           </button>
         </div>`;

    const dueDate = new Date(task.due);
    const dueFmt  = dueDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

    const article = document.createElement('article');
    article.className = `timeline-item${isUrgent ? ' timeline-item--urgent' : ''}${isDone ? ' timeline-item--done' : ''}`;
    article.dataset.status = task.status;
    article.setAttribute('role', 'listitem');

    article.innerHTML = `
      <div class="timeline-item__marker" aria-hidden="true">
        <div class="timeline-marker ${getMarkerClass(task.status)}">${getMarkerContent(task.status)}</div>
        ${!isLast ? '<div class="timeline-line"></div>' : ''}
      </div>
      <div class="timeline-item__body card">
        <div class="timeline-item__top">
          <div>
            ${getStatusBadge(task.status, task.daysLeft)}
            <h3 class="text-h3" style="margin-top:var(--space-2);${isDone ? 'text-decoration:line-through;color:var(--text-secondary)' : ''}">
              ${task.title}
            </h3>
            <p class="text-sm" style="color:var(--text-secondary);margin-top:2px">
              ${task.class} · ${task.type} · Bobot ${task.weight}%
            </p>
          </div>
          <div style="text-align:right;flex-shrink:0">
            <span class="text-mono" style="color:var(--text-tertiary);font-size:0.75rem;display:block">${task.id}</span>
            <span class="text-xs" style="color:var(--text-tertiary)">Due: ${dueFmt}</span>
          </div>
        </div>
        ${progressHtml}
        ${peerCtaHtml}
        ${actionsHtml}
      </div>`;

    container.appendChild(article);
  });
}

/* ══════════════════════════════════════════════════════════════
   JADWAL TUTOR SEBAYA RESMI KAMPUS
   ══════════════════════════════════════════════════════════════ */

/**
 * renderTutorSchedule()
 * Tampilkan jadwal tutor resmi kampus yang dikelompokkan per hari.
 */
function renderTutorSchedule() {
  const container = document.getElementById('tutorScheduleList');
  if (!container) return;

  const sessions = MOCK_DATA.tutorSessions;

  // Update badge count
  const badge = document.getElementById('tutorSessionCount');
  if (badge) {
    const upcoming = sessions.filter(s => s.status === 'upcoming' || s.status === 'live').length;
    badge.textContent = `${upcoming} Sesi Minggu Ini`;
  }

  // Group by tanggal
  const grouped = {};
  sessions.forEach(s => {
    if (!grouped[s.tanggal]) grouped[s.tanggal] = [];
    grouped[s.tanggal].push(s);
  });

  container.innerHTML = '';

  const today     = '2025-01-27'; // mock "today"
  const tomorrow  = '2025-01-28';

  Object.keys(grouped).sort().forEach(tanggal => {
    const dayLabel = tanggal === today    ? '🟢 Hari Ini'
                   : tanggal === tomorrow ? '🔵 Besok'
                   : tanggal < today      ? '— Sudah Lewat'
                   : `📅 ${grouped[tanggal][0].hari}, ${formatTanggal(tanggal)}`;

    const isCompleted = tanggal < today;

    // Day header
    const header = document.createElement('div');
    header.className = 'tutor-day-header';
    header.innerHTML = `<span class="tutor-day-label ${isCompleted ? 'tutor-day-label--past' : ''}">${dayLabel}</span>`;
    container.appendChild(header);

    grouped[tanggal].forEach(session => {
      const card = createTutorCard(session);
      container.appendChild(card);
    });
  });
}

function formatTanggal(isoDate) {
  return new Date(isoDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function createTutorCard(session) {
  const isLive      = session.status === 'live';
  const isCompleted = session.status === 'completed';
  const isCancelled = session.status === 'cancelled';
  const isUpcoming  = session.status === 'upcoming';

  const statusConfig = {
    live:      { badge: `<span class="badge badge--teal">🔴 LIVE</span>`,      cls: 'tutor-card--live' },
    upcoming:  { badge: `<span class="badge badge--primary">Akan Datang</span>`, cls: '' },
    completed: { badge: `<span class="badge badge--success">Selesai</span>`,   cls: 'tutor-card--done' },
    cancelled: { badge: `<span class="badge badge--danger">Dibatalkan</span>`, cls: 'tutor-card--done' },
  };
  const cfg = statusConfig[session.status] || statusConfig.upcoming;

  const kuotaLeft = session.kuota - session.terdaftar;
  const kuotaPct  = Math.round((session.terdaftar / session.kuota) * 100);

  const modeHtml = session.modeOnline
    ? `<span class="tutor-mode-badge tutor-mode-badge--online">
         <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
         Online & Offline
       </span>`
    : `<span class="tutor-mode-badge tutor-mode-badge--offline">
         <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
         Offline
       </span>`;

  const div = document.createElement('div');
  div.className = `tutor-card ${cfg.cls}`;
  div.dataset.sessionId = session.id;

  div.innerHTML = `
    <div class="tutor-card__left">
      <!-- Avatar Tutor -->
      <div class="tutor-avatar ${isLive ? 'tutor-avatar--live' : ''}" aria-hidden="true">
        ${session.tutor.avatar}
        ${isLive ? '<span class="tutor-avatar__pulse"></span>' : ''}
      </div>
    </div>

    <div class="tutor-card__body">
      <!-- Top row: status badge + mata kuliah -->
      <div class="tutor-card__top">
        <div class="tutor-card__badges">
          ${cfg.badge}
          ${modeHtml}
        </div>
        <span class="text-mono" style="color:var(--text-tertiary);font-size:0.7rem">${session.kodeKuliah}</span>
      </div>

      <!-- Topik -->
      <h4 class="tutor-card__topic">${session.topik}</h4>

      <!-- Mata kuliah & tutor -->
      <p class="tutor-card__meta">
        ${session.mataKuliah}
        <span class="meta-sep">·</span>
        Tutor: <strong>${session.tutor.name}</strong>
        <span class="text-xs" style="color:var(--text-tertiary)">(Sem. ${session.tutor.semester})</span>
      </p>

      <!-- Info: waktu & lokasi -->
      <div class="tutor-card__info-row">
        <span class="tutor-info-chip">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${session.jamMulai}–${session.jamSelesai} WIB
        </span>
        <span class="tutor-info-chip">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${session.lokasi}
        </span>
        <span class="tutor-info-chip tutor-info-chip--supervisor">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          Pembimbing: ${session.pembimbing}
        </span>
      </div>

      <!-- Kuota bar -->
      ${!isCompleted && !isCancelled ? `
        <div class="tutor-kuota">
          <div class="tutor-kuota__bar">
            <div class="tutor-kuota__fill ${kuotaPct >= 90 ? 'tutor-kuota__fill--full' : ''}"
                 style="width:${kuotaPct}%"></div>
          </div>
          <span class="text-xs" style="color:${kuotaPct >= 90 ? 'var(--error-600)' : 'var(--text-secondary)'}">
            ${session.terdaftar}/${session.kuota} terdaftar
            ${kuotaLeft <= 3 && kuotaLeft > 0 ? `<span style="color:var(--error-600);font-weight:600"> · ${kuotaLeft} sisa!</span>` : ''}
            ${kuotaLeft === 0 ? '<span style="color:var(--error-600);font-weight:600"> · PENUH</span>' : ''}
          </span>
        </div>
      ` : ''}

      <!-- Catatan -->
      ${session.catatan ? `
        <p class="tutor-card__note">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          ${session.catatan}
        </p>
      ` : ''}
    </div>

    <!-- Action buttons -->
    <div class="tutor-card__actions">
      ${isLive && session.zoomLink ? `
        <a href="${session.zoomLink}" target="_blank" rel="noopener noreferrer"
           class="btn-primary tutor-join-btn" style="font-size:0.75rem;padding:7px 14px"
           aria-label="Gabung Zoom ${session.topik}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
          Gabung Zoom
        </a>
      ` : isUpcoming ? `
        <button class="btn-primary tutor-join-btn" style="font-size:0.75rem;padding:7px 14px"
                onclick="daftarTutor('${session.id}')"
                aria-label="Daftar sesi ${session.topik}">
          ${kuotaLeft > 0 ? '+ Daftar Hadir' : '🔒 Penuh'}
        </button>
      ` : isCompleted ? `
        <button class="btn-secondary" style="font-size:0.75rem;padding:7px 14px"
                onclick="lihatMateri('${session.id}')">
          📄 Lihat Materi
        </button>
      ` : ''}

      ${session.materi ? `
        <a href="${session.materi}" target="_blank" rel="noopener noreferrer"
           class="btn-ghost" style="font-size:0.75rem;padding:7px 12px"
           aria-label="Buka materi di E-Learning">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          E-Learning
        </a>
      ` : ''}
    </div>
  `;

  return div;
}

/* ── Tutor Actions ── */
function daftarTutor(sessionId) {
  const session = MOCK_DATA.tutorSessions.find(s => s.id === sessionId);
  if (!session) return;
  if (session.terdaftar >= session.kuota) {
    showToast('Kuota sesi ini sudah penuh.', 'error'); return;
  }
  session.terdaftar++;
  showToast(`✅ Berhasil mendaftar sesi "${session.topik}"! Cek email untuk konfirmasi.`, 'success');
  renderTutorSchedule();
}

function lihatMateri(sessionId) {
  const session = MOCK_DATA.tutorSessions.find(s => s.id === sessionId);
  if (session?.materi) window.open(session.materi, '_blank', 'noopener,noreferrer');
}

/* ══════════════════════════════════════════════════════════════
   USULAN PENGADAAN TUTOR (CROWDSOURCING)
   ══════════════════════════════════════════════════════════════ */
function renderTutorRequests() {
  const container = document.getElementById('tutorRequestsList');
  if (!container) return;

  const requests = MOCK_DATA.tutorRequests;
  if (requests.length === 0) {
    container.innerHTML = `<p class="text-xs" style="color:var(--text-tertiary)">Belum ada usulan kelas tutor.</p>`;
    return;
  }

  container.innerHTML = requests.map(req => {
    const isVoted = req.voters.includes(MOCK_DATA.mahasiswa.nim);
    const pct = Math.min(100, Math.round((req.votes / req.target) * 100));
    const isPending = req.status === 'pending_dosen';
    
    let btnHtml = '';
    if (isPending) {
      btnHtml = `<span class="badge badge--success">Target Tercapai (Menunggu Dosen)</span>`;
    } else if (isVoted) {
      btnHtml = `<button class="btn-ghost" style="font-size:0.6875rem; padding:4px 8px; cursor:default" disabled>✓ Sudah Vote</button>`;
    } else {
      btnHtml = `<button class="btn-secondary" style="font-size:0.6875rem; padding:4px 8px" onclick="voteTutor('${req.id}')">Dukung (${req.votes}/${req.target})</button>`;
    }

    return `
      <div class="card" style="padding:var(--space-3); margin-bottom:var(--space-2); border-color:var(--secondary-300)">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--space-2)">
          <div>
            <h4 class="text-sm" style="font-weight:700">${req.mataKuliah}</h4>
            <p class="text-xs" style="color:var(--text-secondary)">${req.kodeKuliah}</p>
          </div>
          ${btnHtml}
        </div>
        <div class="tutor-kuota__bar" style="background:var(--secondary-100)">
          <div class="tutor-kuota__fill ${isPending ? 'tutor-kuota__fill--full' : ''}" style="width:${pct}%; ${isPending ? 'background:var(--success-500)' : 'background:var(--teal-500)'}"></div>
        </div>
      </div>
    `;
  }).join('');
}

function voteTutor(reqId) {
  const req = MOCK_DATA.tutorRequests.find(r => r.id === reqId);
  if (req && !req.voters.includes(MOCK_DATA.mahasiswa.nim)) {
    req.votes++;
    req.voters.push(MOCK_DATA.mahasiswa.nim);
    if (req.votes >= req.target) req.status = 'pending_dosen';
    showToast(`✅ Berhasil mendukung pengadaan kelas ${req.mataKuliah}.`, 'success');
    renderTutorRequests();
  }
}

function openVoteTutorModal() {
  const modalBody  = document.getElementById('modalBody');
  const modalTitle = document.getElementById('modalTitle');
  if (!modalBody) return;
  if (modalTitle) modalTitle.textContent = 'Usulkan Pengadaan Tutor';
  
  modalBody.innerHTML = `
    <div class="form-group">
      <label class="form-label" for="newReqMatkul">Mata Kuliah</label>
      <input type="text" id="newReqMatkul" class="form-input" placeholder="Misal: Termodinamika Kimia Lanjut">
    </div>
    <div class="form-group" style="margin-top:var(--space-3)">
      <label class="form-label" for="newReqReason">Alasan Membutuhkan Tutor</label>
      <textarea id="newReqReason" class="form-textarea" rows="2" placeholder="Banyak mahasiswa yang kesulitan memahami materi ini..."></textarea>
    </div>
  `;
  
  const confirmBtn = document.getElementById('confirmJoinBtn');
  if (confirmBtn) {
    confirmBtn.textContent = 'Kirim Usulan';
    confirmBtn.onclick = () => {
      const matkul = document.getElementById('newReqMatkul')?.value.trim();
      if (!matkul) { showToast('Isi mata kuliah terlebih dahulu.', 'error'); return; }
      
      MOCK_DATA.tutorRequests.push({
        id: "REQ-" + Math.floor(Math.random()*1000),
        mataKuliah: matkul,
        kodeKuliah: "TK-NEW",
        votes: 1,
        target: 10,
        voters: [MOCK_DATA.mahasiswa.nim],
        status: "voting"
      });
      
      closeModal('peerRoomBackdrop');
      showToast('Usulan berhasil dikirim!', 'success');
      renderTutorRequests();
    };
  }
  openModal('peerRoomBackdrop');
}

/**
 * openTutorSessionModal(sessionId)
 * Tampilkan detail lengkap sesi tutor dalam modal.
 */
function openTutorSessionModal(sessionId) {
  const session = MOCK_DATA.tutorSessions.find(s => s.id === sessionId);
  if (!session) return;

  const modalTitle = document.getElementById('modalTitle');
  const modalBody  = document.getElementById('modalBody');
  const confirmBtn = document.getElementById('confirmJoinBtn');
  if (!modalBody) return;

  if (modalTitle) modalTitle.textContent = 'Detail Sesi Tutor Sebaya';

  const isLive    = session.status === 'live';
  const isUpcoming = session.status === 'upcoming';

  modalBody.innerHTML = `
    <div style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-4)">
      <div class="tutor-avatar tutor-avatar--lg ${isLive ? 'tutor-avatar--live' : ''}" aria-hidden="true">
        ${session.tutor.avatar}
      </div>
      <div>
        <p class="text-sm" style="font-weight:700;color:var(--text-primary)">${session.tutor.name}</p>
        <p class="text-xs" style="color:var(--text-secondary)">NIM ${session.tutor.nim} · Semester ${session.tutor.semester}</p>
        <p class="text-xs" style="color:var(--text-tertiary)">Dibimbing: ${session.pembimbing}</p>
      </div>
    </div>

    <div class="card no-hover" style="background:var(--teal-100);border-color:var(--teal-500);margin-bottom:var(--space-4)">
      <h4 class="text-sm" style="font-weight:700;color:var(--teal-600);margin-bottom:var(--space-2)">${session.topik}</h4>
      <p class="text-xs" style="color:var(--teal-600)">${session.mataKuliah} · ${session.kodeKuliah}</p>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-3);margin-bottom:var(--space-4)">
      <div class="tutor-modal-info-item">
        <span class="text-xs" style="color:var(--text-tertiary);display:block;margin-bottom:2px">Waktu</span>
        <span class="text-sm" style="font-weight:600">${session.hari}, ${formatTanggal(session.tanggal)}</span>
        <span class="text-xs" style="color:var(--text-secondary);display:block">${session.jamMulai} – ${session.jamSelesai} WIB</span>
      </div>
      <div class="tutor-modal-info-item">
        <span class="text-xs" style="color:var(--text-tertiary);display:block;margin-bottom:2px">Lokasi</span>
        <span class="text-sm" style="font-weight:600">${session.lokasi}</span>
        ${session.modeOnline ? '<span class="text-xs" style="color:var(--teal-600);display:block">+ Online (Zoom)</span>' : '<span class="text-xs" style="color:var(--text-tertiary);display:block">Offline Only</span>'}
      </div>
      <div class="tutor-modal-info-item">
        <span class="text-xs" style="color:var(--text-tertiary);display:block;margin-bottom:2px">Kuota</span>
        <span class="text-sm" style="font-weight:600">${session.terdaftar} / ${session.kuota} Peserta</span>
      </div>
      ${session.zoomId ? `<div class="tutor-modal-info-item">
        <span class="text-xs" style="color:var(--text-tertiary);display:block;margin-bottom:2px">Zoom ID</span>
        <span class="text-mono" style="font-size:0.8125rem">${session.zoomId}</span>
      </div>` : ''}
    </div>

    ${session.catatan ? `
      <div style="background:var(--warning-100);border-radius:var(--radius-md);padding:var(--space-3) var(--space-4);border:1px solid var(--warning-500)">
        <p class="text-xs" style="font-weight:700;color:var(--warning-600);margin-bottom:4px">📌 Catatan Penting</p>
        <p class="text-xs" style="color:var(--warning-600)">${session.catatan}</p>
      </div>
    ` : ''}
  `;

  if (confirmBtn) {
    if (isLive && session.zoomLink) {
      confirmBtn.textContent = '🔗 Buka Zoom';
      confirmBtn.onclick = () => {
        window.open(session.zoomLink, '_blank', 'noopener,noreferrer');
        closeModal('peerRoomBackdrop');
      };
    } else if (isUpcoming) {
      confirmBtn.textContent = '+ Daftar Hadir';
      confirmBtn.onclick = () => {
        daftarTutor(session.id);
        closeModal('peerRoomBackdrop');
      };
    } else {
      confirmBtn.textContent = '📄 Lihat Materi';
      confirmBtn.onclick = () => { lihatMateri(session.id); closeModal('peerRoomBackdrop'); };
    }
  }

  openModal('peerRoomBackdrop');
}

/* ══════════════════════════════════════════════════════════════
   E-LEARNING INTEGRATION
   ══════════════════════════════════════════════════════════════ */

function renderELearning() {
  renderELearningCourses();
  renderELearningNotifications();
  updateSyncStatus();
}

function renderELearningCourses() {
  const container = document.getElementById('eLearningCourses');
  if (!container) return;

  const el = MOCK_DATA.eLearning;
  container.innerHTML = el.courses.map(c => {
    const totalNew = c.newMaterials + c.newForums + c.newAssignments;
    return `
      <a href="${c.url}" target="_blank" rel="noopener noreferrer"
         class="elearn-course-item" aria-label="Buka ${c.name} di E-Learning">
        <div class="elearn-course-item__left">
          <div class="elearn-course-icon" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
          </div>
          <div>
            <p class="text-sm" style="font-weight:600;color:var(--text-primary)">${c.name}</p>
            <p class="text-xs" style="color:var(--text-secondary)">${c.code}</p>
          </div>
        </div>
        <div class="elearn-course-item__right">
          ${totalNew > 0 ? `<span class="elearn-new-badge">${totalNew} baru</span>` : ''}
          <div class="elearn-course-progress">
            <div class="elearn-course-progress__bar">
              <div class="elearn-course-progress__fill" style="width:${c.progress}%"></div>
            </div>
            <span class="text-xs" style="color:var(--text-tertiary);white-space:nowrap">${c.progress}%</span>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="color:var(--text-tertiary);flex-shrink:0" aria-hidden="true">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </div>
      </a>
    `;
  }).join('');
}

function renderELearningNotifications() {
  const container = document.getElementById('eLearningNotifs');
  if (!container) return;

  const icons = {
    material: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    forum:    `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    assign:   `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  };
  const colors = { material: 'primary', forum: 'teal', assign: 'warning' };

  container.innerHTML = MOCK_DATA.eLearning.notifications.map(n => `
    <a href="${n.url}" target="_blank" rel="noopener noreferrer" class="elearn-notif-item">
      <div class="elearn-notif-icon elearn-notif-icon--${colors[n.type] || 'neutral'}" aria-hidden="true">
        ${icons[n.type] || ''}
      </div>
      <div class="elearn-notif-body">
        <p class="text-xs" style="color:var(--text-primary);font-weight:500;line-height:1.4">${n.text}</p>
        <p class="text-xs" style="color:var(--text-tertiary);margin-top:2px">${n.course} · ${n.time}</p>
      </div>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="color:var(--text-tertiary);flex-shrink:0" aria-hidden="true">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
        <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
      </svg>
    </a>
  `).join('');
}

function updateSyncStatus() {
  const el = MOCK_DATA.eLearning;
  const dot = document.getElementById('syncStatusDot');
  const txt = document.getElementById('syncStatusText');
  if (dot) {
    dot.className = `sync-dot sync-dot--${el.syncStatus}`;
  }
  if (txt) {
    txt.textContent = el.syncStatus === 'synced'
      ? `Tersinkron · ${el.lastSync}`
      : 'Sinkronisasi gagal';
  }
}

function triggerSync() {
  const btn = document.getElementById('syncBtn');
  if (btn) { btn.disabled = true; btn.textContent = 'Menyinkronkan...'; }
  showToast('Menyinkronkan data dari E-Learning...', 'info', 2000);
  setTimeout(() => {
    MOCK_DATA.eLearning.syncStatus = 'synced';
    MOCK_DATA.eLearning.lastSync = 'baru saja';
    updateSyncStatus();
    if (btn) { btn.disabled = false; btn.textContent = '↻ Sinkronkan'; }
    showToast('✅ Data berhasil disinkronkan dari E-Learning.', 'success');
  }, 2500);
}

function openInELearning(taskId) {
  const course = MOCK_DATA.eLearning.courses.find(c =>
    MOCK_DATA.myAssignments.find(a => a.id === taskId && a.class.includes(c.name.split(' ')[0]))
  );
  const url = course ? course.url : MOCK_DATA.eLearning.baseUrl;
  window.open(url, '_blank', 'noopener,noreferrer');
  showToast('Membuka E-Learning kampus...', 'info', 2000);
}

/* ══════════════════════════════════════════════════════════════
   TIMELINE FILTER
   ══════════════════════════════════════════════════════════════ */

function setupTimelineFilter() {
  const filterEl = document.getElementById('timelineFilter');
  if (!filterEl) return;

  filterEl.addEventListener('click', function(e) {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    this.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.remove('filter-btn--active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('filter-btn--active');
    btn.setAttribute('aria-pressed', 'true');

    const filter = btn.dataset.filter;
    const items  = document.querySelectorAll('.timeline-item');

    items.forEach(item => {
      const match = filter === 'all' || item.dataset.status === filter;
      item.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      if (match) {
        item.style.display = 'grid';
        requestAnimationFrame(() => { item.style.opacity = '1'; item.style.transform = 'none'; });
      } else {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-8px)';
        setTimeout(() => { item.style.display = 'none'; }, 250);
      }
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   LOAD CHIP
   ══════════════════════════════════════════════════════════════ */

function updateLoadChip() {
  const load = MOCK_DATA.mahasiswa.currentLoad;
  const chipEl  = document.getElementById('myLoadChip');
  const chipVal = document.getElementById('loadChipValue');
  if (chipVal) chipVal.textContent = `${load}%`;
  if (chipEl) {
    chipEl.classList.remove('load-chip--safe', 'load-chip--warning', 'load-chip--danger');
    chipEl.classList.add(load >= 90 ? 'load-chip--danger' : load >= 60 ? 'load-chip--warning' : 'load-chip--safe');
  }
}

/* ══════════════════════════════════════════════════════════════
   INIT
   ══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  renderTimeline();
  renderTutorSchedule();
  renderTutorRequests();
  renderELearning();
  setupTimelineFilter();
  updateLoadChip();
});
