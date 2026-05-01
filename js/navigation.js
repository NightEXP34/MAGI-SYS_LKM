// ─── DETECT CURRENT MEETING PAGE ──────────────────────────
function getCurrentMeetingId() {
  const path = window.location.pathname;
  if (path.includes('meeting1')) return 1;
  if (path.includes('meeting2')) return 2;
  if (path.includes('meeting3')) return 3;
  return null;
}

// ─── RENDER MEETING PAGE ──────────────────────────────────
function renderMeetingPage() {
  const meetingId = getCurrentMeetingId();
  if (!meetingId || typeof SITE_DATA === 'undefined') return;

  const meeting = getMeetingById(meetingId);
  if (!meeting) return;

  // ── PAGE TITLE ──────────────────────────────────────────
  document.title = `MTG-00${meeting.id} // ${meeting.title} — NERV LKM DOCUMENTATION SYSTEM`;

  // ── MEETING HEADER ──────────────────────────────────────
  const headerEl = document.getElementById('meeting-header-content');
  if (headerEl) {
    const statusBadge = meeting.lock === 'active'
      ? `<span class="badge badge-active">● ${meeting.status}</span>`
      : meeting.lock === 'partial'
        ? `<span class="badge badge-warning">◐ ${meeting.status}</span>`
        : `<span class="badge badge-locked">○ ${meeting.status}</span>`;

    headerEl.innerHTML = `
      <div class="meeting-nav">
        <a href="../index.html" class="btn-back">BACK TO COMMAND CENTER</a>
        ${statusBadge}
      </div>

      <div class="meeting-number">0${meeting.id}</div>

      <div class="section-label">MEETING ARCHIVE — RECORD ${String(meetingId).padStart(3, '0')}</div>
      <div class="section-title glitch-title" data-text="${meeting.title}">${meeting.title}</div>
      <div style="font-family:var(--font-terminal);font-size:0.72rem;color:var(--text-secondary);letter-spacing:0.15em;margin-top:0.5rem;">
        ${meeting.subtitle}
      </div>

      <div class="meeting-meta">
        <div class="meta-chip">
          <div class="meta-chip-icon" style="background:var(--col-orange)"></div>
          ${meeting.dateDisplay}
        </div>
        <div class="meta-chip">
          <div class="meta-chip-icon" style="background:var(--col-cyan)"></div>
          ${meeting.time}
        </div>
        <div class="meta-chip">
          <div class="meta-chip-icon" style="background:var(--col-green-lit)"></div>
          ${meeting.location}
        </div>
        <div class="meta-chip">
          <div class="meta-chip-icon" style="background:var(--col-amber)"></div>
          ${meeting.facilitator}
        </div>
      </div>
    `;
  }

  // ── MATERIALS ───────────────────────────────────────────
  const materialsEl = document.getElementById('materials-grid');
  if (materialsEl) {
    materialsEl.innerHTML = meeting.materials.map(mat => `
      <div class="material-module hud-frame">
        <div class="mat-header">
          <div class="mat-index">${mat.index}</div>
          <div class="mat-title-group">
            <div class="mat-code">${mat.code} // MODULE</div>
            <div class="mat-title">${mat.title}</div>
            ${mat.speaker ? `<div style="font-family:var(--font-terminal);font-size:0.5rem;color:var(--col-cyan);letter-spacing:0.1em;margin-top:0.2rem">${mat.speaker}</div>` : ''}
          </div>
        </div>
        <div class="mat-body">
          <div class="mat-description">${mat.description}</div>
          <div class="mat-topics">
            ${mat.topics.map(t => `<div class="mat-topic-item">${t}</div>`).join('')}
          </div>
        </div>
        <div class="mat-footer">
          <div class="mat-status-text">▣ ${mat.status}</div>
          <div class="signal-bars" data-signal="4">
            <div class="bar"></div><div class="bar"></div>
            <div class="bar"></div><div class="bar"></div>
            <div class="bar"></div>
          </div>
        </div>
      </div>
    `).join('');

    // Animate signal bars
    setTimeout(() => {
      document.querySelectorAll('.signal-bars').forEach(sb => {
        const bars  = sb.querySelectorAll('.bar');
        const count = parseInt(sb.dataset.signal || '4');
        bars.forEach((b, i) => { if (i < count) b.classList.add('active'); });
      });
    }, 500);
  }

  // ── NOTES ───────────────────────────────────────────────
  const notesEl = document.getElementById('meeting-notes');
  if (notesEl && meeting.notes) {
    notesEl.innerHTML = meeting.notes
      .map(n => `<p>${n}</p>`)
      .join('');
  }

  // ── MEETING NAV PREV/NEXT ────────────────────────────────
  const prevBtn = document.getElementById('btn-prev-meeting');
  const nextBtn = document.getElementById('btn-next-meeting');

  if (prevBtn) {
    if (meetingId > 1) {
      prevBtn.href = `meeting${meetingId - 1}.html`;
      prevBtn.textContent = `◂ MTG-00${meetingId - 1}`;
    } else {
      prevBtn.style.visibility = 'hidden';
    }
  }

  if (nextBtn) {
    const nextMeeting = getMeetingById(meetingId + 1);
    if (nextMeeting && nextMeeting.lock !== 'locked') {
      nextBtn.href = `meeting${meetingId + 1}.html`;
      nextBtn.textContent = `MTG-00${meetingId + 1} ▸`;
    } else {
      nextBtn.style.visibility = 'hidden';
    }
  }

  // ── MEETING LOCKED WARNING ───────────────────────────────
  const lockedWarning = document.getElementById('locked-warning');
  if (lockedWarning) {
    if (meeting.lock === 'locked') {
      lockedWarning.style.display = 'flex';
    } else {
      lockedWarning.style.display = 'none';
    }
  }
}

document.addEventListener('DOMContentLoaded', renderMeetingPage);
