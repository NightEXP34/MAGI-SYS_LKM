const BOOT_SEQUENCE = {

  // Boot log messages — edit for flavor
  LOG_LINES: [
    { prefix: "[SYS]",  text: "NERV LKM DOCUMENTATION SYSTEM v2.5.1",    cls: "log-system", delay: 0    },
    { prefix: "[INIT]", text: "Initializing core memory banks...",           cls: "log-info",   delay: 180  },
    { prefix: "[OK]",   text: "Memory check PASSED — 16384MB available",    cls: "log-ok",     delay: 360  },
    { prefix: "[INIT]", text: "Loading pilot synchronization protocol...",   cls: "log-info",   delay: 540  },
    { prefix: "[OK]",   text: "Pilot sync module ONLINE",                    cls: "log-ok",     delay: 720  },
    { prefix: "[INIT]", text: "Checking module integrity...",                cls: "log-info",   delay: 900  },
    { prefix: "[OK]",   text: "Module checksum: 3A7F-C291-00E4 — VALID",    cls: "log-ok",     delay: 1080 },
    { prefix: "[INIT]", text: "Loading meeting archive database...",         cls: "log-info",   delay: 1260 },
    { prefix: "[OK]",   text: "Archive records: 3 entries detected",        cls: "log-ok",     delay: 1440 },
    { prefix: "[WARN]", text: "Meeting 3 data: RESTRICTED — access locked", cls: "log-warn",   delay: 1620 },
    { prefix: "[INIT]", text: "Calibrating HUD overlay systems...",          cls: "log-info",   delay: 1800 },
    { prefix: "[OK]",   text: "HUD calibration complete — all panels READY",cls: "log-ok",     delay: 1980 },
    { prefix: "[SYNC]", text: "Synchronizing pilot group status...",         cls: "log-system", delay: 2160 },
    { prefix: "[OK]",   text: "Group UNIT-03 sync rate: 87.4% — NOMINAL",   cls: "log-ok",     delay: 2340 },
    { prefix: "[SYS]",  text: "All systems NOMINAL — launching interface",   cls: "log-system", delay: 2520 },
  ],

  // Progress bars config
  PROGRESS_BARS: [
    { id: "boot-bar-sys",  name: "SYSTEM CORE",      targetPct: 100, color: "",      startDelay: 200 },
    { id: "boot-bar-mem",  name: "MEMORY LOAD",      targetPct: 100, color: "cyan",  startDelay: 600 },
    { id: "boot-bar-arch", name: "ARCHIVE ACCESS",   targetPct: 100, color: "green", startDelay: 1100 },
    { id: "boot-bar-sync", name: "PILOT SYNC",       targetPct: 87,  color: "",      startDelay: 1800 },
  ],

  TOTAL_DURATION: 3400,

  // ─── INIT ─────────────────────────────────────────────────
  init() {
    this.bootScreen = document.getElementById('boot-screen');
    if (!this.bootScreen) return;

    // Check if boot was already shown this session
    if (sessionStorage.getItem('nerv_boot_done') === '1') {
      this.skip();
      return;
    }

    this.buildBootHTML();
    this.runSequence();
  },

  skip() {
    const screen = document.getElementById('boot-screen');
    if (screen) screen.style.display = 'none';
    document.body.style.overflow = '';
  },

  // ─── BUILD BOOT HTML ──────────────────────────────────────
  buildBootHTML() {
    document.body.style.overflow = 'hidden';

    this.bootScreen.innerHTML = `
      <div class="boot-grid"></div>
      <div class="boot-vignette"></div>
      <div class="boot-scanlines"></div>

      <div class="boot-corner tl"></div>
      <div class="boot-corner tr"></div>
      <div class="boot-corner bl"></div>
      <div class="boot-corner br"></div>

      <div class="boot-side-deco left">
        <div class="boot-side-bar"></div>
        <div class="boot-side-bar"></div>
        <div class="boot-side-bar"></div>
        <div class="boot-side-bar"></div>
        <div class="boot-side-bar"></div>
      </div>
      <div class="boot-side-deco right">
        <div class="boot-side-bar"></div>
        <div class="boot-side-bar"></div>
        <div class="boot-side-bar"></div>
        <div class="boot-side-bar"></div>
        <div class="boot-side-bar"></div>
      </div>

      <div class="boot-content">
        <div class="boot-logo-area">
          <div class="boot-org-name">NERV // DOCUMENTATION ARCHIVE</div>
          <div class="boot-emblem" style="margin:0 auto 1rem;">
            <div class="boot-emblem-outer spin-slow">
              <div class="boot-emblem-inner spin-rev">
                <div class="boot-emblem-core"></div>
              </div>
            </div>
          </div>
          <div class="boot-title">LKM <span class="accent">COMMAND</span> SYSTEM</div>
          <div class="boot-subtitle">INFORMATIKA — ANGKATAN 2025</div>
          <div class="boot-version">UNIT-03 // v2.5.1 // BUILD 20250001</div>
        </div>

        <div class="boot-h-line"></div>

        <div class="boot-diagnostics">
          <div class="boot-diag-title">// SYSTEM DIAGNOSTICS OUTPUT</div>
          <div class="boot-log" id="boot-log"></div>
        </div>

        <div class="boot-progress-area" id="boot-progress-area">
          ${this.PROGRESS_BARS.map(bar => `
            <div class="boot-progress-item">
              <div class="boot-progress-label">
                <span class="boot-progress-name">${bar.name}</span>
                <span class="boot-progress-pct" id="${bar.id}-pct">0%</span>
              </div>
              <div class="boot-bar-track">
                <div class="boot-bar-fill ${bar.color}" id="${bar.id}"></div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="boot-status-line">
          <div class="boot-status-text" id="boot-status-msg">INITIALIZING SYSTEM</div>
          <div class="boot-seq-counter" id="boot-counter">SEQ 001</div>
        </div>

        <div class="boot-ready-flash" id="boot-ready">
          <div class="boot-ready-text">■ SYSTEM READY — LAUNCHING ■</div>
        </div>
      </div>
    `;
  },

  // ─── RUN SEQUENCE ─────────────────────────────────────────
  runSequence() {
    // Show log lines
    this.LOG_LINES.forEach((line, i) => {
      setTimeout(() => {
        this.appendLog(line);
        this.updateStatus(line.text.toUpperCase().substring(0, 30));
        document.getElementById('boot-counter').textContent =
          `SEQ ${String(i + 1).padStart(3, '0')}`;
      }, line.delay);
    });

    // Animate progress bars
    this.PROGRESS_BARS.forEach(bar => {
      setTimeout(() => {
        this.animateBar(bar.id, bar.targetPct, 600);
      }, bar.startDelay);
    });

    // Show ready state and exit
    setTimeout(() => {
      this.showReady();
    }, this.TOTAL_DURATION);

    setTimeout(() => {
      this.exit();
    }, this.TOTAL_DURATION + 800);
  },

  appendLog(line) {
    const log = document.getElementById('boot-log');
    if (!log) return;

    const el = document.createElement('div');
    el.className = `boot-log-line`;
    el.innerHTML = `
      <span class="log-prefix">${line.prefix}</span>
      <span class="${line.cls}">${line.text}</span>
    `;
    log.appendChild(el);

    // Trigger animation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => el.classList.add('visible'));
    });

    // Scroll to bottom
    log.scrollTop = log.scrollHeight;
  },

  animateBar(id, target, duration) {
    const bar  = document.getElementById(id);
    const pct  = document.getElementById(`${id}-pct`);
    if (!bar || !pct) return;

    const start     = performance.now();
    const startVal  = 0;

    const tick = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const val      = Math.round(startVal + (target - startVal) * eased);

      bar.style.width = `${val}%`;
      pct.textContent = `${val}%`;

      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  },

  updateStatus(text) {
    const el = document.getElementById('boot-status-msg');
    if (el) el.textContent = text.length > 35 ? text.substring(0, 35) + '...' : text;
  },

  showReady() {
    const ready = document.getElementById('boot-ready');
    if (ready) ready.classList.add('visible');
    const status = document.getElementById('boot-status-msg');
    if (status) {
      status.textContent = 'LAUNCH SEQUENCE COMPLETE';
      status.style.color = 'var(--col-green-lit)';
    }
  },

  exit() {
    if (!this.bootScreen) return;
    sessionStorage.setItem('nerv_boot_done', '1');
    this.bootScreen.classList.add('exiting');

    setTimeout(() => {
      this.bootScreen.style.display = 'none';
      document.body.style.overflow = '';
      document.dispatchEvent(new CustomEvent('boot:complete'));
    }, 800);
  }
};

// Auto-init on DOM ready
document.addEventListener('DOMContentLoaded', () => BOOT_SEQUENCE.init());
