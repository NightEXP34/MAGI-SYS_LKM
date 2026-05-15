function renderProgressNodes() {
  const container = document.getElementById('nodes-grid');
  if (!container || typeof SITE_DATA === 'undefined') return;

  const meetings = SITE_DATA.meetings;

  container.innerHTML = meetings.map((m, i) => {
    const isActive  = m.lock === 'active';
    const isPartial = m.lock === 'partial';
    const isLocked  = m.lock === 'locked';

    const lockClass = isActive ? 'active' : isPartial ? 'partial' : 'locked';

    const href = isActive
      ? `pages/${m.slug}.html`
      : isPartial
        ? `pages/${m.slug}.html`
        : '#';

    const badgeHtml = isActive
      ? `<span class="badge badge-active">● ${m.status}</span>`
      : isPartial
        ? `<span class="badge badge-warning">◐ ${m.status}</span>`
        : `<span class="badge badge-locked">○ ${m.status}</span>`;

    // Completion bar: active = actual percent, locked = 0%
    const progressPct = isActive ? m.percent : 0;
    const fillStyle   = `width:${progressPct}%`;

    const lockIcon = isLocked
      ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--text-muted)">
           <rect x="3" y="11" width="18" height="11" rx="2"/>
           <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
         </svg>`
      : isPartial
        ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--col-amber)">
             <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
           </svg>`
        : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--col-green-lit)">
             <polyline points="20 6 9 17 4 12"/>
           </svg>`;

    const pulseHtml = isActive
      ? `<div class="node-pulse"></div>` : '';

    return `
      <a href="${href}"
         class="progress-node ${lockClass} node-animate hud-frame-full"
         style="animation-delay:${0.1 + i * 0.15}s"
         ${isLocked ? 'aria-disabled="true"' : ''}>
        ${pulseHtml}
        <div class="node-inner">
          <div class="node-top">
            <div class="node-percent">${m.percent}<small style="font-size:40%;font-weight:400;opacity:0.7">%</small></div>
            <div class="node-status-col">
              <div class="node-id">MTG-00${m.id}</div>
              ${badgeHtml}
              ${lockIcon}
            </div>
          </div>

          <div class="node-mid">
            <div class="node-title">${m.title}</div>
            <div class="node-date">📅 ${m.dateDisplay}</div>
          </div>

          <div class="node-bottom">
            <div class="node-progress">
              <div class="node-progress-label">
                <span>COMPLETION</span>
                <span>${progressPct}%</span>
              </div>
              <div class="prog-bar">
                <div class="prog-bar-fill" style="${fillStyle}"></div>
              </div>
            </div>
            <div class="node-meta">
              <div class="node-modules">${m.modules} MODULES</div>
              <div class="signal-bars" data-signal="${isActive ? 5 : isPartial ? 3 : 1}">
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
              </div>
            </div>
          </div>
        </div>
      </a>
    `;
  }).join('');

  // Animate signal bars
  setTimeout(() => {
    document.querySelectorAll('.signal-bars').forEach(sb => {
      const bars  = sb.querySelectorAll('.bar');
      const count = parseInt(sb.dataset.signal || '5');
      bars.forEach((b, i) => { if (i < count) b.classList.add('active'); });
    });
  }, 600);
}

// ─── PILOT STATUS RENDERER ────────────────────────────────
function renderPilotStatus() {
  const memberContainer = document.getElementById('member-list');
  if (!memberContainer || typeof SITE_DATA === 'undefined') return;

  const members = SITE_DATA.members;

  memberContainer.innerHTML = members.map(m => {

    // ── Photo placeholder ──────────────────────────────────
    const isUnknown  = m.status === 'UNKNOWN';
    const isOperator = m.status === 'OPERATOR';

    const photoHtml = `
      <div class="member-photo ${isUnknown ? 'member-photo--unknown' : isOperator ? 'member-photo--operator' : ''}">
        ${isUnknown
          ? `<span class="photo-qmark">?</span>`
          : `<span class="photo-qmark">${isOperator ? '◈' : '?'}</span>`}
      </div>`;

    // ── EVA OPERATOR (mentor) row ──────────────────────────
    if (isOperator) {
      return `
        <div class="member-item" style="
          border-color: rgba(0,184,217,0.25);
          background: rgba(0,184,217,0.04);
        ">
          ${photoHtml}
          <div class="member-index" style="
            color: var(--col-cyan);
            border-color: rgba(0,184,217,0.3);
            font-size:0.5rem;
            letter-spacing:0.05em;
          ">${m.index}</div>
          <div class="member-info">
            <div class="member-name" style="color:var(--col-cyan);font-size:0.72rem">${m.name}</div>
            <div class="member-role" style="color:rgba(0,184,217,0.6);letter-spacing:0.15em">◈ ${m.role.toUpperCase()}</div>
          </div>
          <div class="member-sync">
            <div class="sync-val" style="
              color:var(--col-cyan);
              font-size:0.55rem;
              letter-spacing:0.12em;
              opacity:0.75;
            ">—</div>
          </div>
        </div>
      `;
    }

    // ── UNKNOWN entry (Candra Darajat) ────────────────────
    if (isUnknown) {
      return `
        <div class="member-item ghost-entry" style="
          border-color: rgba(232,93,4,0.3);
          background: rgba(232,93,4,0.05);
          position:relative;
          overflow:hidden;
        ">
          ${photoHtml}
          <div class="member-index" style="
            color:rgba(232,93,4,0.55);
            border-color:rgba(232,93,4,0.25);
          ">${m.index}</div>
          <div class="member-info" style="flex:1">
            <div class="member-name ghost-name" style="
              color: var(--col-orange);
              letter-spacing:0.1em;
              font-size:0.72rem;
              position:relative;
            ">${m.name}</div>
            <div class="member-role" style="color:rgba(232,93,4,0.5);letter-spacing:0.12em">
              ⚠ IDENTITY UNKNOWN — PRESENCE DETECTED
            </div>
          </div>
          <div class="member-sync" style="text-align:right">
            <div class="sync-val ghost-sync" style="
              color:var(--col-orange);
              font-size:0.65rem;
              letter-spacing:0.05em;
            ">INVALID</div>
            <div style="
              font-family:var(--font-terminal);
              font-size:0.5rem;
              color:rgba(232,93,4,0.5);
              letter-spacing:0.1em;
              margin-top:2px;
            ">SYNC ERR</div>
          </div>
        </div>
      `;
    }

    // ── Normal pilot row ───────────────────────────────────
    return `
      <div class="member-item">
        ${photoHtml}
        <div class="member-index">${m.index}</div>
        <div class="member-info">
          <div class="member-name">${m.name}</div>
          <div class="member-role">${m.role}</div>
        </div>
        <div class="member-sync">
          <div class="sync-val">${m.sync}</div>
        </div>
      </div>
    `;
  }).join('');

  // Group info
  const g = SITE_DATA.group;
  const groupName = document.getElementById('group-name');
  if (groupName) groupName.textContent = g.name;

  document.querySelectorAll('[data-group-field]').forEach(el => {
    const field = el.dataset.groupField;
    if (g[field]) el.textContent = g[field];
  });
}

// ─── OVERALL PROGRESS BAR ─────────────────────────────────
function renderOverallProgress() {
  const bar = document.getElementById('overall-progress-fill');
  if (!bar) return;

  // Meetings 1 & 2 complete (40%), meetings 3-5 locked
  const pct = 60;
  setTimeout(() => {
    bar.style.width = pct + '%';
    const label = document.getElementById('overall-progress-pct');
    if (label) label.textContent = pct + '%';
  }, 800);
}

document.addEventListener('DOMContentLoaded', () => {
  renderProgressNodes();
  renderPilotStatus();
  renderOverallProgress();
});
