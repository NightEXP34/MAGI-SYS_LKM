// ─── LIVE CLOCK ───────────────────────────────────────────
function startClock() {
  const el = document.getElementById('header-clock');
  if (!el) return;

  const update = () => {
    const now  = new Date();
    const h    = String(now.getHours()).padStart(2, '0');
    const m    = String(now.getMinutes()).padStart(2, '0');
    const s    = String(now.getSeconds()).padStart(2, '0');
    el.textContent = `${h}:${m}:${s}`;
  };

  update();
  setInterval(update, 1000);
}

// ─── HEADER BUILD ─────────────────────────────────────────
function buildHeader(pageTitle) {
  const header = document.querySelector('.site-header');
  if (!header) return;

  header.innerHTML = `
    <div class="header-inner">
      <div class="header-logo">
        <svg class="logo-emblem" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="21,2 40,11.5 40,30.5 21,40 2,30.5 2,11.5"
            fill="none" stroke="var(--col-orange)" stroke-width="1.5" opacity="0.8"/>
          <polygon points="21,8 34,15 34,27 21,34 8,27 8,15"
            fill="none" stroke="var(--col-orange-dim)" stroke-width="1" opacity="0.5"/>
          <polygon points="21,14 28,18 28,24 21,28 14,24 14,18"
            fill="var(--col-orange)" opacity="0.2"/>
          <circle cx="21" cy="21" r="3" fill="var(--col-orange)" opacity="0.9"/>
        </svg>
        <div>
          <div class="logo-text">NERV // LKM SYS</div>
          <div class="logo-sub">UNIT-03 — INFORMATIKA 2025</div>
        </div>
      </div>

      <div class="header-status">
        <div class="status-item">
          <div class="status-dot"></div>
          SYSTEM ONLINE
        </div>
        <div class="status-item">
          <div class="status-dot" style="background:var(--col-cyan);animation-delay:0.5s"></div>
          SYNC ACTIVE
        </div>
        <div class="header-clock" id="header-clock">--:--:--</div>
      </div>
    </div>
  `;

  startClock();
}

// ─── FOOTER BUILD ─────────────────────────────────────────
function buildFooter() {
  const footer = document.querySelector('.site-footer');
  if (!footer) return;

  const year = new Date().getFullYear();
  footer.innerHTML = `
    <div class="footer-inner">
      <div class="footer-text">NERV // LKM DOCUMENTATION SYSTEM v2.5.1 — UNIT-03</div>
      <div class="footer-text">INFORMATIKA ${year} // ALL RIGHTS RESERVED // CLASSIFIED</div>
    </div>
  `;
}

// ─── TELEMETRY BAR ────────────────────────────────────────
function buildTelemetry(container) {
  if (!container) return;

  const items = [
    { label: "SYS_TEMP",   val: "38.2°C" },
    { label: "SYNC_RATE",  val: "87.4%" },
    { label: "DATA_FLUX",  val: "1.2 GB/s" },
    { label: "UPTIME",     val: "99.8%" },
    { label: "MODULES",    val: "3 ACTIVE" },
    { label: "PILOT_CNT",  val: "07" },
    { label: "ARCHIVE",    val: "3 ENTRIES" },
    { label: "NET_STATUS", val: "NOMINAL" },
  ];

  const html = items.map(i =>
    `<div class="telemetry-item">${i.label}: <span>${i.val}</span></div>`
  ).join('');

  container.innerHTML = `<div class="data-ticker"><div class="data-ticker-inner">${html}${html}</div></div>`;
}

// ─── PROGRESS BAR ANIMATE ─────────────────────────────────
function animateProgressBars() {
  const bars = document.querySelectorAll('.prog-bar[data-fill]');
  bars.forEach(bar => {
    const fill = bar.querySelector('.prog-bar-fill');
    if (!fill) return;
    const target = bar.dataset.fill;
    setTimeout(() => {
      fill.style.width = target;
    }, 200);
  });
}

// ─── SIGNAL BARS ANIMATE ──────────────────────────────────
function animateSignalBars() {
  document.querySelectorAll('.signal-bars').forEach(sb => {
    const bars   = sb.querySelectorAll('.bar');
    const count  = parseInt(sb.dataset.signal || '4');
    bars.forEach((b, i) => {
      if (i < count) b.classList.add('active');
    });
  });
}

// ─── INTERSECTION OBSERVER FOR REVEALS ────────────────────
function initRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
}

// ─── LOCKED NODE CLICK HANDLER ────────────────────────────
function initLockedNodes() {
  document.querySelectorAll('.progress-node.locked').forEach(node => {
    node.addEventListener('click', (e) => {
      e.preventDefault();
      flashWarning('ACCESS RESTRICTED — MODULE NOT YET AVAILABLE');
    });
  });
}

// ─── FLASH WARNING MESSAGE ────────────────────────────────
function flashWarning(message) {
  let flash = document.getElementById('sys-flash');
  if (!flash) {
    flash = document.createElement('div');
    flash.id = 'sys-flash';
    flash.style.cssText = `
      position: fixed;
      top: 80px;
      left: 50%;
      transform: translateX(-50%);
      background: var(--bg-deep);
      border: 1px solid var(--col-orange);
      color: var(--col-orange);
      font-family: var(--font-terminal);
      font-size: 0.7rem;
      letter-spacing: 0.15em;
      padding: 0.75rem 1.5rem;
      z-index: 9000;
      clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
      box-shadow: 0 0 20px rgba(232,93,4,0.3);
      transition: opacity 0.3s;
      pointer-events: none;
      text-transform: uppercase;
    `;
    document.body.appendChild(flash);
  }

  flash.textContent = '⚠ ' + message;
  flash.style.opacity = '1';

  clearTimeout(flash._timeout);
  flash._timeout = setTimeout(() => {
    flash.style.opacity = '0';
  }, 2500);
}

// ─── PAGE ENTER ANIMATION ─────────────────────────────────
function initPageEnter() {
  const main = document.querySelector('.content-layer');
  if (main) main.classList.add('page-enter');
}

// ─── FORMAT DATE ──────────────────────────────────────────
function formatDate(dateStr) {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', {
      day: '2-digit', month: 'long', year: 'numeric'
    }).toUpperCase();
  } catch { return dateStr; }
}

// ─── GLOBAL INIT ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildHeader();
  buildFooter();
  buildTelemetry(document.getElementById('telemetry-bar'));
  animateProgressBars();
  animateSignalBars();
  initRevealObserver();
  initLockedNodes();

  // Page enter after boot (or immediately if no boot)
  if (sessionStorage.getItem('nerv_boot_done') === '1') {
    initPageEnter();
  } else {
    document.addEventListener('boot:complete', initPageEnter);
  }
});
