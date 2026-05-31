// ================================================================
// dosen.js — KampusLMS Dashboard Dosen Logic
// Depends on: data.js (MOCK_DATA), app.js (showToast, getLoadClass, etc.)
// ================================================================

'use strict';

/* ── DOM REFERENCES ── */
const assignClass    = document.getElementById('assignClass');
const assignDueDate  = document.getElementById('assignDueDate');
const submitAssign   = document.getElementById('submitAssign');
const warningBox     = document.getElementById('autoRejectWarning');
const autoRejectDesc = document.getElementById('autoRejectDesc');
const loadRowsEl     = document.getElementById('loadRows');
const weekNavLabel   = document.getElementById('weekNavLabel');
const weekLabelEl    = document.getElementById('weekLabel');

/* ── WEEK STATE ── */
let weekOffset = 0; // 0 = this week, -1 = prev, +1 = next

/**
 * getWeekNumber(date)
 * Mengembalikan ISO week number dari sebuah Date object.
 */
function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

/**
 * getWeekOfDate(date)
 * Kembalikan ISO week dari date + weekOffset global.
 */
function getTargetWeek() {
  const now = new Date();
  now.setDate(now.getDate() + weekOffset * 7);
  return getWeekNumber(now);
}

/**
 * getWeekRange(offset)
 * Kembalikan label "DD Mon – DD Mon YYYY" untuk minggu tertentu.
 */
function getWeekRange(offset) {
  const now = new Date();
  const dayOfWeek = now.getDay() || 7; // Mon=1...Sun=7
  const monday = new Date(now);
  monday.setDate(now.getDate() - dayOfWeek + 1 + offset * 7);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  const opts = { day: 'numeric', month: 'short' };
  const start = monday.toLocaleDateString('id-ID', opts);
  const end   = sunday.toLocaleDateString('id-ID', { ...opts, year: 'numeric' });
  return `${start} – ${end}`;
}

/* ── POPULATE SELECT CLASS ── */
function populateClassSelect() {
  if (!assignClass) return;
  MOCK_DATA.classes.forEach(cls => {
    const opt = document.createElement('option');
    opt.value = cls.id;
    opt.textContent = `${cls.name} (${cls.students} Mhs · ${cls.sks} SKS)`;
    opt.dataset.name = cls.name;
    assignClass.appendChild(opt);
  });

  // Populate filter select too
  const filterSelect = document.getElementById('filterClass');
  if (filterSelect) {
    MOCK_DATA.classes.forEach(cls => {
      const opt = document.createElement('option');
      opt.value = cls.id;
      opt.textContent = cls.name;
      filterSelect.appendChild(opt);
    });
  }
}

/* ── RENDER LOAD ROWS ── */
function renderLoadRows() {
  if (!loadRowsEl) return;
  const targetWeek = getTargetWeek();

  loadRowsEl.innerHTML = '';

  MOCK_DATA.classes.forEach((cls, i) => {
    const loads    = MOCK_DATA.classLoads[cls.id] || {};
    const load     = loads[targetWeek] ?? Math.floor(Math.random() * 50 + 20);
    const loadType = load >= 90 ? 'danger' : load >= 60 ? 'warn' : 'success';
    const isFull   = load >= 90;

    const row = document.createElement('div');
    row.className = `load-row${isFull ? ' load-row--full' : ''}`;
    row.setAttribute('role', 'listitem');
    row.setAttribute('aria-label', `${cls.name}: ${load}% beban`);

    row.innerHTML = `
      <div class="load-row__info">
        <span class="load-row__class text-sm">${cls.name}</span>
        <span class="load-row__count text-xs">${cls.students} Mahasiswa · ${cls.sks} SKS</span>
      </div>
      <div class="load-row__bar-wrap">
        <div class="load-bar">
          <div
            class="load-bar__fill load-bar__fill--${loadType}"
            style="width: ${load}%"
            data-delay="${i * 100}"
            aria-valuenow="${load}"
            aria-valuemin="0"
            aria-valuemax="100"
            role="progressbar"
            aria-label="${cls.name} beban ${load}%"
          ></div>
        </div>
        <span class="load-row__percent text-xs" style="${isFull ? 'color:var(--error-600)' : ''}">${load}%</span>
      </div>
      ${isFull
        ? `<span class="badge badge--danger">🔒 Dikunci</span>`
        : load >= 60
          ? `<span class="badge badge--warning">Hampir Penuh</span>`
          : `<span class="badge badge--success">Aman</span>`
      }
    `;

    loadRowsEl.appendChild(row);
  });

  // Re-trigger load bar animations
  const bars = loadRowsEl.querySelectorAll('.load-bar__fill');
  bars.forEach(bar => {
    const target = bar.style.width;
    bar.dataset.targetWidth = target;
    bar.style.width = '0%';
    const delay = parseInt(bar.dataset.delay || '0');
    setTimeout(() => {
      bar.style.width = target;
    }, 150 + delay);
  });
}

/* ── UPDATE WEEK LABEL ── */
function updateWeekLabel() {
  const range = getWeekRange(weekOffset);
  if (weekNavLabel) {
    weekNavLabel.textContent = weekOffset === 0
      ? 'Minggu Ini'
      : weekOffset < 0
        ? `${Math.abs(weekOffset)} Minggu Lalu`
        : `${weekOffset} Minggu Lagi`;
  }
  if (weekLabelEl) {
    weekLabelEl.textContent = range;
  }
}

/* ── AUTO-REJECT LOGIC ── */

/**
 * checkAutoReject()
 * Dipanggil saat #assignClass atau #assignDueDate berubah.
 * Jika beban kelas di minggu due-date >= 90%, reject.
 */
function checkAutoReject() {
  const classValue = assignClass?.value;
  const dueDateVal = assignDueDate?.value;

  // Reset
  hideWarning();
  if (submitAssign) {
    submitAssign.disabled = false;
    submitAssign.removeAttribute('disabled');
  }

  if (!classValue || !dueDateVal) return;

  const selectedDate = new Date(dueDateVal);
  if (isNaN(selectedDate.getTime())) return;

  const targetWeek  = getWeekNumber(selectedDate);
  const classLoads  = MOCK_DATA.classLoads[classValue];
  if (!classLoads) return;

  const loadThisWeek = classLoads[targetWeek] ?? 0;

  if (loadThisWeek >= 90) {
    const selectedOption = assignClass.options[assignClass.selectedIndex];
    const className = selectedOption.dataset.name || selectedOption.text;
    showWarning(className, loadThisWeek);

    if (submitAssign) {
      submitAssign.setAttribute('disabled', 'true');
      submitAssign.disabled = true;
    }

    // Shake animation
    const card = document.getElementById('createAssignmentCard');
    if (card) {
      card.classList.add('card--shake');
      setTimeout(() => card.classList.remove('card--shake'), 600);
    }
  }
}

function showWarning(className, loadPercent) {
  if (warningBox) warningBox.classList.add('visible');
  if (autoRejectDesc) {
    autoRejectDesc.innerHTML = `Kelas <strong>${className}</strong> sudah mencapai beban <strong>${loadPercent}%</strong> pada minggu tersebut. Sistem secara otomatis memblokir penambahan tugas baru untuk melindungi kesehatan mental mahasiswa.`;
  }
}

function hideWarning() {
  if (warningBox) warningBox.classList.remove('visible');
}

/* ── RENDER ASSIGNMENT TABLE ── */
function renderAssignmentTable(filterClassId = '') {
  const tbody = document.getElementById('assignmentTableBody');
  if (!tbody) return;

  const typeLabels = {
    individu: 'Individu',
    kelompok: 'Kelompok',
    kuis:     'Kuis',
    proyek:   'Proyek',
  };

  const data = filterClassId
    ? MOCK_DATA.assignments.filter(a => a.class === filterClassId)
    : MOCK_DATA.assignments;

  if (data.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center; padding:var(--space-10); color:var(--text-tertiary)">
          <div class="empty-state">
            <div class="empty-state__icon">📋</div>
            <p>Belum ada tugas untuk kelas ini.</p>
          </div>
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = data.map(a => {
    const dueDate = new Date(a.due);
    const dueFmt  = dueDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    const dueTime = dueDate.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const statusBadge = a.status === 'active'
      ? `<span class="badge badge--primary">Aktif</span>`
      : `<span class="badge badge--neutral">Ditutup</span>`;

    return `
      <tr>
        <td class="col-id">${a.id}</td>
        <td class="col-title" title="${a.title}">${a.title}</td>
        <td class="col-class">${a.className}</td>
        <td class="col-due">${dueFmt} <span style="color:var(--text-tertiary)">${dueTime}</span></td>
        <td><span class="badge badge--neutral" style="text-transform:capitalize">${typeLabels[a.type] || a.type}</span></td>
        <td class="col-weight">${a.weight}%</td>
        <td>${statusBadge}</td>
      </tr>
    `;
  }).join('');
}

/* ── FORM SUBMIT ── */
function setupFormSubmit() {
  const form = document.getElementById('assignmentForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Double guard
    if (submitAssign?.disabled) return;

    // Validate
    const title  = document.getElementById('assignTitle')?.value.trim();
    const cls    = assignClass?.value;
    const due    = assignDueDate?.value;
    const weight = document.getElementById('assignWeight')?.value;

    if (!title || !cls || !due) {
      showToast('Harap isi semua field yang wajib.', 'error');
      if (!title) document.getElementById('assignTitle')?.classList.add('form-input--error');
      if (!cls)   assignClass?.classList.add('form-input--error');
      if (!due)   assignDueDate?.classList.add('form-input--error');
      return;
    }

    // Simulate save
    const newAssignment = {
      id: `TS00${MOCK_DATA.assignments.length + 1}`,
      title: title,
      class: cls,
      className: assignClass.options[assignClass.selectedIndex].dataset.name,
      due: due,
      type: document.getElementById('assignType')?.value || 'individu',
      weight: parseInt(weight) || 10,
      status: 'active',
      submissions: 0,
    };
    MOCK_DATA.assignments.unshift(newAssignment);

    showToast('✓ Tugas berhasil dibuat dan dikirim ke mahasiswa.', 'success');
    form.reset();
    hideWarning();

    // Clear errors
    form.querySelectorAll('.form-input--error').forEach(el => el.classList.remove('form-input--error'));

    // Re-render table
    renderAssignmentTable(document.getElementById('filterClass')?.value || '');
  });
}

/* ── WEEK NAVIGATION ── */
function setupWeekNav() {
  const prevBtn = document.getElementById('prevWeek');
  const nextBtn = document.getElementById('nextWeek');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      weekOffset--;
      updateWeekLabel();
      renderLoadRows();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      weekOffset++;
      updateWeekLabel();
      renderLoadRows();
    });
  }
}

/* ── FILTER TABLE ── */
function setupFilterTable() {
  const filterSelect = document.getElementById('filterClass');
  if (filterSelect) {
    filterSelect.addEventListener('change', () => {
      renderAssignmentTable(filterSelect.value);
    });
  }

  // Quick add button
  const newAssignBtn = document.getElementById('newAssignBtn');
  if (newAssignBtn) {
    newAssignBtn.addEventListener('click', () => {
      const formCard = document.getElementById('createAssignmentCard');
      if (formCard) {
        formCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        document.getElementById('assignTitle')?.focus();
      }
    });
  }
}

/* ── AUTO-REJECT EVENT LISTENERS ── */
function setupAutoReject() {
  if (assignClass)   assignClass.addEventListener('change', checkAutoReject);
  if (assignDueDate) assignDueDate.addEventListener('change', checkAutoReject);

  // Clear error state on re-input
  document.getElementById('assignTitle')?.addEventListener('input', function() {
    this.classList.remove('form-input--error');
  });
}

/* ── INITIALIZATION ── */
document.addEventListener('DOMContentLoaded', () => {
  populateClassSelect();
  updateWeekLabel();
  renderLoadRows();
  renderAssignmentTable();
  setupFormSubmit();
  setupWeekNav();
  setupFilterTable();
  setupAutoReject();

  // Show notification dot after delay (simulate incoming notif)
  setTimeout(() => {
    const dot = document.getElementById('notifDot');
    if (dot) dot.classList.add('visible');
  }, 2000);

  // Render tutor requests
  renderDosenTutorRequests();
});

/* ══════════════════════════════════════════════════════════════
   USULAN TUTOR DARI MAHASISWA (DOSEN VIEW)
   ══════════════════════════════════════════════════════════════ */
function renderDosenTutorRequests() {
  const container = document.getElementById('dosenTutorReqList');
  const badge = document.getElementById('dosenTutorReqBadge');
  if (!container) return;

  const requests = MOCK_DATA.tutorRequests;
  if (badge) badge.textContent = `${requests.length} Usulan`;

  if (requests.length === 0) {
    container.innerHTML = `<p class="text-sm" style="color:var(--text-tertiary)">Belum ada usulan dari mahasiswa.</p>`;
    return;
  }

  container.innerHTML = requests.map(req => {
    const isReady = req.status === 'pending_dosen';
    const pct = Math.min(100, Math.round((req.votes / req.target) * 100));

    let actionHtml = '';
    if (isReady) {
      actionHtml = `<button class="btn-primary" style="font-size:0.75rem; padding:6px 12px" onclick="approveTutorRequest('${req.id}')">Pilih Tutor Tingkat Atas</button>`;
    } else if (req.status === 'fulfilled') {
      actionHtml = `<span class="badge badge--success">Telah Disetujui</span>`;
    } else {
      actionHtml = `<span class="text-xs" style="color:var(--text-secondary)">Voting: ${req.votes}/${req.target}</span>`;
    }

    return `
      <div class="card" style="padding:var(--space-3) var(--space-4); margin-bottom:var(--space-3); border:1px solid ${isReady ? 'var(--teal-500)' : 'var(--secondary-300)'}; background:${isReady ? 'var(--teal-50)' : 'var(--bg-surface)'}">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <h4 class="text-sm" style="font-weight:700; color:${isReady ? 'var(--teal-700)' : 'var(--text-primary)'}">${req.mataKuliah}</h4>
            <p class="text-xs" style="color:var(--text-secondary); margin-top:2px">Kode: ${req.kodeKuliah}</p>
          </div>
          <div>${actionHtml}</div>
        </div>
        ${!isReady && req.status !== 'fulfilled' ? `
          <div class="tutor-kuota__bar" style="background:var(--secondary-100); margin-top:var(--space-3); height:6px; border-radius:3px; overflow:hidden;">
            <div class="tutor-kuota__fill" style="width:${pct}%; background:var(--teal-500); height:100%;"></div>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

function approveTutorRequest(reqId) {
  const req = MOCK_DATA.tutorRequests.find(r => r.id === reqId);
  if (!req) return;
  
  // Simulasi dosen memilih tutor dari mahasiswa tingkat atas
  req.status = 'fulfilled';
  showToast(`Berhasil! Sesi bimbingan rutin ${req.mataKuliah} disetujui. Pemberitahuan dikirim ke HMJ.`, 'success', 5000);
  
  // Tambahkan ke jadwal resmi MOCK_DATA.tutorSessions
  MOCK_DATA.tutorSessions.push({
    id: "TS-NEW-" + Math.floor(Math.random()*100),
    mataKuliah: req.mataKuliah,
    kodeKuliah: req.kodeKuliah,
    topik: "Bimbingan Rutin (Jadwal Menyusul)",
    tutor: { name: "Menunggu Penunjukan HMJ", nim: "-", semester: "-", avatar: "?" },
    pembimbing: MOCK_DATA.dosen.name,
    hari: "TBA",
    tanggal: "-",
    jamMulai: "-",
    jamSelesai: "-",
    lokasi: "TBA",
    modeOnline: true,
    status: "upcoming",
    kuota: 30,
    terdaftar: req.votes,
  });
  
  renderDosenTutorRequests();
}
