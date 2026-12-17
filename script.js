/* Team Sudarshan — Shared Engine (Layout Injection, Adaptive Low-Power Mode, Theme Toggle, Live 3D Topographical Background, Fallback Logo) */
function isLowPowerDevice() {
  return Boolean(
    (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
    (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4) ||
    (navigator.deviceMemory > 0 && navigator.deviceMemory <= 4)
  );
}

if (isLowPowerDevice() && document.body) {
  document.body.classList.add('low-power-mode');
}

window.FALLBACK_LOGO = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
    <rect width="200" height="200" rx="100" fill="#0b0b0b"/>
    <circle cx="100" cy="86" r="36" fill="none" stroke="#D4AF37" stroke-width="4"/>
    <circle cx="100" cy="86" r="14" fill="none" stroke="#D4AF37" stroke-width="3"/>
    <line x1="60" y1="46" x2="140" y2="126" stroke="#B8BCC2" stroke-width="4" stroke-linecap="round"/>
    <line x1="140" y1="46" x2="60" y2="126" stroke="#B8BCC2" stroke-width="4" stroke-linecap="round"/>
    <text x="100" y="164" fill="#F3F4F6" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle" letter-spacing="3">TEAM</text>
    <text x="100" y="182" fill="#D4AF37" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle" letter-spacing="2">SUDARSHAN</text>
  </svg>
`);

function makeAvatarSVG(name) {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const bg = isLight ? '#FAF8F5' : '#0b0b0b';
  const fg = isLight ? '#9A7B2C' : '#D4AF37';
  const stroke = isLight ? 'rgba(154,123,44,0.35)' : 'rgba(212,175,55,0.3)';
  const initials = name === 'TBA'
    ? 'TBA'
    : name.replace('Prof. ', '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">
      <rect width="320" height="200" fill="${bg}"/>
      <circle cx="160" cy="100" r="64" fill="none" stroke="${stroke}" stroke-width="2"/>
      <text x="160" y="112" fill="${fg}" font-family="sans-serif" font-size="40" font-weight="700" text-anchor="middle" letter-spacing="3">${initials}</text>
    </svg>
  `);
}

function makeDroneSVG(title, subtitle) {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const bg = isLight ? '#F2EFE9' : '#0b0b0b';
  const accent = isLight ? '#9A7B2C' : '#D4AF37';
  const sub = isLight ? '#1A2B4C' : '#B8BCC2';
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340">
      <rect width="600" height="340" fill="${bg}"/>
      <circle cx="300" cy="145" r="68" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.35"/>
      <circle cx="300" cy="145" r="22" fill="none" stroke="${accent}" stroke-width="2"/>
      <line x1="215" y1="90" x2="385" y2="200" stroke="${sub}" stroke-width="3" stroke-opacity="0.45" stroke-linecap="round"/>
      <line x1="385" y1="90" x2="215" y2="200" stroke="${sub}" stroke-width="3" stroke-opacity="0.45" stroke-linecap="round"/>
      <text x="300" y="262" fill="${accent}" font-family="sans-serif" font-size="24" font-weight="700" text-anchor="middle" letter-spacing="4">${title}</text>
      <text x="300" y="290" fill="${sub}" font-family="sans-serif" font-size="13" text-anchor="middle" letter-spacing="3">${subtitle}</text>
    </svg>
  `);
}

// Shared Header & Footer Injection
function injectLayout() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navItems = [
    { href: 'index.html', label: 'HOME' },
    { href: 'about.html', label: 'ABOUT' },
    { href: 'team.html', label: 'TEAM' },
    { href: 'competitions.html', label: 'COMPETITIONS' },
    { href: 'learn.html', label: 'LEARN' },
    { href: 'join.html', label: 'JOIN' },
    { href: 'gallary.html', label: 'GALLERY' },
    { href: 'sponsors.html', label: 'SPONSORS', cta: true }
  ];

  const headerEl = document.getElementById('site-header');
  if (headerEl) {
    headerEl.innerHTML = `
      <nav class="nav-pill" aria-label="Primary Navigation">
        <a href="index.html" class="brand-lockup">
          <img src="Team Sudarshan logo.svg" alt="Team Sudarshan Logo" class="brand-logo" onerror="this.onerror=null;this.src=window.FALLBACK_LOGO;" />
          <span class="brand-divider"></span>
          <span class="brand-title">Team Sudarshan</span>
        </a>
        <div class="nav-right">
          <div class="nav-links">
            ${navItems.map(item => `<a href="${item.href}" class="nav-link${item.cta ? ' nav-cta-sponsors' : ''}${item.href === currentPage ? ' active' : ''}">${item.label}</a>`).join('')}
          </div>
          <button class="theme-toggle" id="theme-toggle" type="button" aria-label="Toggle light and dark theme" title="Switch theme">
            <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="4"></circle>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
            </svg>
            <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          </button>
        </div>
      </nav>
    `;
  }

  const footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.innerHTML = `
      <div class="footer-inner">
        <div class="footer-brand">
          <div class="footer-logo-row">
            <img src="Team Sudarshan logo.svg" alt="Team Sudarshan Emblem" onerror="this.onerror=null;this.src=window.FALLBACK_LOGO;" />
            <h3>TEAM <span>SUDARSHAN</span></h3>
          </div>
          <p class="footer-tagline">
            Empowering the next generation of uncrewed aerial systems, autonomous robotics, and AI-driven perception at SVKM's NMIMS MPSTME, Mumbai.
          </p>
          <div class="footer-actions">
            <a href="sponsors.html" class="btn-outline footer-sponsor-link">Sponsor Us &rarr;</a>
          </div>
        </div>

        <div class="footer-contact">
          <div class="contact-item">
            <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <div>
              <div class="contact-label">EMAIL</div>
              <div class="contact-value"><a href="mailto:teamsudarshan.mpstme@gmail.com" class="footer-email-link">teamsudarshan.mpstme@gmail.com</a></div>
            </div>
          </div>

          <div class="contact-item">
            <svg class="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <div>
              <div class="contact-label">LOCATION</div>
              <div class="contact-value">
                SVKM's NMIMS Mukesh Patel School of Technology Management &amp; Engineering (MPSTME), Bhakti Vedant Swami Marg, Near Cooper Hospital, JVPD Scheme, Vile Parle (West), Mumbai, Maharashtra 400056, India
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        &copy; 2026 TEAM SUDARSHAN. ALL RIGHTS RESERVED.
      </div>
    `;
  }
}

injectLayout();

// Global Modal Focus Manager & Single Keyboard Listener (Escape + Tab Trap)
window.ModalManager = (function () {
  const OVERLAY_IDS = ['profile-overlay', 'drone-overlay', 'lightbox'];
  const FOCUSABLE_SEL = 'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  let activeOverlay = null;
  let lastTrigger = null;

  function getOpenOverlay() {
    if (activeOverlay && activeOverlay.classList.contains('open')) return activeOverlay;
    for (const id of OVERLAY_IDS) {
      const el = document.getElementById(id);
      if (el && el.classList.contains('open')) return el;
    }
    return null;
  }

  function getFocusables(container) {
    return Array.from(container.querySelectorAll(FOCUSABLE_SEL)).filter(
      el => el.offsetParent !== null || el.getClientRects().length > 0
    );
  }

  function open(overlayEl, triggerEl) {
    if (!overlayEl) return;
    lastTrigger = triggerEl || document.activeElement;
    activeOverlay = overlayEl;
    overlayEl.classList.add('open');
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => {
      const focusables = getFocusables(overlayEl);
      if (focusables.length) focusables[0].focus();
    });
  }

  function close(overlayEl, skipRestore) {
    const target = overlayEl || getOpenOverlay();
    if (target) target.classList.remove('open');
    document.body.classList.remove('modal-open');
    const trigger = lastTrigger;
    activeOverlay = null;
    lastTrigger = null;
    if (!skipRestore && trigger && document.contains(trigger) && typeof trigger.focus === 'function') {
      trigger.focus();
    }
  }

  document.addEventListener('keydown', (e) => {
    const openEl = getOpenOverlay();
    if (!openEl) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      close(openEl);
      return;
    }

    if (e.key === 'Tab') {
      const focusables = getFocusables(openEl);
      if (!focusables.length) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !openEl.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last || !openEl.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });

  return { open, close, getOpenOverlay };
})();

// Theme toggle with View Transitions radial circular wipe
(function () {
  const themeToggle = document.getElementById('theme-toggle');
  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('ts-theme') || 'dark'; } catch (e) {}
  document.documentElement.setAttribute('data-theme', savedTheme);

  if (!themeToggle) return;
  themeToggle.addEventListener('click', (event) => {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    const applyTheme = () => {
      html.setAttribute('data-theme', next);
      try { localStorage.setItem('ts-theme', next); } catch (e) {}
    };
    if (isLowPowerDevice() || !document.startViewTransition) { applyTheme(); return; }

    html.classList.add('theme-switching');
    const rect = themeToggle.getBoundingClientRect();
    const x = event.clientX || (rect.left + rect.width / 2);
    const y = event.clientY || (rect.top + rect.height / 2);
    const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(() => applyTheme());
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
        { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    });
    transition.finished.finally(() => {
      html.classList.remove('theme-switching');
    });
  });
})();

// 3D Simplex Noise Marching-Squares Live Topographical Contour Background
(function () {
  const canvas = document.getElementById('topo-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const F3 = 1.0 / 3.0, G3 = 1.0 / 6.0;
  const grad3 = [[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]];
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  let seed = 1337;
  for (let i = 255; i > 0; i--) { seed = (seed * 16807) % 2147483647; const j = seed % (i + 1); const tmp = p[i]; p[i] = p[j]; p[j] = tmp; }
  const perm = new Uint8Array(512), permMod12 = new Uint8Array(512);
  for (let i = 0; i < 512; i++) { perm[i] = p[i & 255]; permMod12[i] = perm[i] % 12; }
  function noise3D(xin, yin, zin) {
    let n0, n1, n2, n3;
    const s = (xin + yin + zin) * F3;
    const i = Math.floor(xin + s), j = Math.floor(yin + s), k = Math.floor(zin + s);
    const t = (i + j + k) * G3;
    const x0 = xin - (i - t), y0 = yin - (j - t), z0 = zin - (k - t);
    let i1, j1, k1, i2, j2, k2;
    if (x0 >= y0) {
      if (y0 >= z0) { i1=1; j1=0; k1=0; i2=1; j2=1; k2=0; }
      else if (x0 >= z0) { i1=1; j1=0; k1=0; i2=1; j2=0; k2=1; }
      else { i1=0; j1=0; k1=1; i2=1; j2=0; k2=1; }
    } else {
      if (y0 < z0) { i1=0; j1=0; k1=1; i2=0; j2=1; k2=1; }
      else if (x0 < z0) { i1=0; j1=1; k1=0; i2=0; j2=1; k2=1; }
      else { i1=0; j1=1; k1=0; i2=1; j2=1; k2=0; }
    }
    const x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3;
    const x2 = x0 - i2 + 2.0*G3, y2 = y0 - j2 + 2.0*G3, z2 = z0 - k2 + 2.0*G3;
    const x3 = x0 - 1.0 + 3.0*G3, y3 = y0 - 1.0 + 3.0*G3, z3 = z0 - 1.0 + 3.0*G3;
    const ii = i & 255, jj = j & 255, kk = k & 255;
    let t0 = 0.6 - x0*x0 - y0*y0 - z0*z0;
    if (t0 < 0) n0 = 0.0; else { t0 *= t0; const g = grad3[permMod12[ii + perm[jj + perm[kk]]]]; n0 = t0 * t0 * (g[0]*x0 + g[1]*y0 + g[2]*z0); }
    let t1 = 0.6 - x1*x1 - y1*y1 - z1*z1;
    if (t1 < 0) n1 = 0.0; else { t1 *= t1; const g = grad3[permMod12[ii+i1 + perm[jj+j1 + perm[kk+k1]]]]; n1 = t1 * t1 * (g[0]*x1 + g[1]*y1 + g[2]*z1); }
    let t2 = 0.6 - x2*x2 - y2*y2 - z2*z2;
    if (t2 < 0) n2 = 0.0; else { t2 *= t2; const g = grad3[permMod12[ii+i2 + perm[jj+j2 + perm[kk+k2]]]]; n2 = t2 * t2 * (g[0]*x2 + g[1]*y2 + g[2]*z2); }
    let t3 = 0.6 - x3*x3 - y3*y3 - z3*z3;
    if (t3 < 0) n3 = 0.0; else { t3 *= t3; const g = grad3[permMod12[ii+1 + perm[jj+1 + perm[kk+1]]]]; n3 = t3 * t3 * (g[0]*x3 + g[1]*y3 + g[2]*z3); }
    return 32.0 * (n0 + n1 + n2 + n3);
  }
  function fbm(x, y, z) { return 0.65 * noise3D(x, y, z) + 0.25 * noise3D(x * 2.1, y * 2.1, z * 1.4) + 0.10 * noise3D(x * 4.2, y * 4.2, z * 1.8); }
  let w, h, cols, rows, field;
  const lowPower = isLowPowerDevice();
  const cellSize = lowPower ? 32 : 18;
  const levels = [];
  for (let v = -0.75; v <= 0.75; v += 0.095) levels.push(v);
  function resize() {
    const dpr = lowPower ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / cellSize) + 2;
    rows = Math.ceil(h / cellSize) + 2;
    field = new Float32Array(cols * rows);
  }
  window.addEventListener('resize', resize); resize();
  function interp(a, b, valA, valB, iso) { const d = valB - valA; if (Math.abs(d) < 1e-6) return a; return a + ((iso - valA) / d) * (b - a); }
  let time = 0;
  let lastFrame = 0;
  let rafId = null;
  function render(now) {
    if (document.hidden) {
      rafId = null;
      return;
    }
    if (lowPower && lastFrame && now - lastFrame < 33) {
      rafId = requestAnimationFrame(render);
      return;
    }
    lastFrame = now;
    time += 0.0016; ctx.clearRect(0, 0, w, h);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const majorColor = isLight ? 'rgba(26, 43, 76, 0.11)' : 'rgba(184, 188, 194, 0.16)';
    const minorColor = isLight ? 'rgba(26, 43, 76, 0.05)' : 'rgba(184, 188, 194, 0.075)';
    const scale = 0.0034, driftX = time * 0.42, driftY = time * 0.26;
    for (let r = 0; r < rows; r++) {
      const ny = r * cellSize * scale + driftY, rowOff = r * cols;
      for (let c = 0; c < cols; c++) field[rowOff + c] = fbm(c * cellSize * scale + driftX, ny, time * 0.35);
    }
    for (let li = 0; li < levels.length; li++) {
      const iso = levels[li], isMajor = li % 3 === 0;
      ctx.beginPath(); ctx.strokeStyle = isMajor ? majorColor : minorColor; ctx.lineWidth = isMajor ? 1.15 : 0.7;
      for (let r = 0; r < rows - 1; r++) {
        const y0 = r * cellSize, y1 = y0 + cellSize, r0 = r * cols, r1 = (r + 1) * cols;
        for (let c = 0; c < cols - 1; c++) {
          const v0 = field[r0 + c], v1 = field[r0 + c + 1], v2 = field[r1 + c + 1], v3 = field[r1 + c];
          let state = 0;
          if (v0 > iso) state |= 1; if (v1 > iso) state |= 2; if (v2 > iso) state |= 4; if (v3 > iso) state |= 8;
          if (state === 0 || state === 15) continue;
          const x0 = c * cellSize, x1 = x0 + cellSize;
          const topX = interp(x0, x1, v0, v1, iso), rightY = interp(y0, y1, v1, v2, iso), botX = interp(x0, x1, v3, v2, iso), leftY = interp(y0, y1, v0, v3, iso);
          switch (state) {
            case 1: case 14: ctx.moveTo(x0, leftY); ctx.lineTo(topX, y0); break;
            case 2: case 13: ctx.moveTo(topX, y0); ctx.lineTo(x1, rightY); break;
            case 3: case 12: ctx.moveTo(x0, leftY); ctx.lineTo(x1, rightY); break;
            case 4: case 11: ctx.moveTo(x1, rightY); ctx.lineTo(botX, y1); break;
            case 5: ctx.moveTo(x0, leftY); ctx.lineTo(topX, y0); ctx.moveTo(x1, rightY); ctx.lineTo(botX, y1); break;
            case 6: case 9: ctx.moveTo(topX, y0); ctx.lineTo(botX, y1); break;
            case 7: case 8: ctx.moveTo(x0, leftY); ctx.lineTo(botX, y1); break;
            case 10: ctx.moveTo(topX, y0); ctx.lineTo(x1, rightY); ctx.moveTo(x0, leftY); ctx.lineTo(botX, y1); break;
          }
        }
      }
      ctx.stroke();
    }
    rafId = requestAnimationFrame(render);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (rafId === null) {
      lastFrame = 0;
      rafId = requestAnimationFrame(render);
    }
  });
  if (!document.hidden) {
    rafId = requestAnimationFrame(render);
  }
})();

// Smooth client-side page swap for Firefox/browsers without cross-document View Transitions
(function () {
  if (!window.location.protocol.startsWith('http')) return;
  document.addEventListener('click', async (e) => {
    const link = e.target.closest('a.nav-link, a.brand-lockup, a.btn-primary, a.btn-outline, a.comp-card-link, a.back-link, a.resource-item, a.footer-sponsor-link');
    if (!link || link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = link.getAttribute('href');
    if (!href) return;
    let url;
    try { url = new URL(href, window.location.href); } catch (_) { return; }
    if (url.origin !== window.location.origin || !url.pathname.endsWith('.html')) return;

    e.preventDefault();
    try {
      const res = await fetch(url.href);
      if (!res.ok) { window.location.href = href; return; }
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const nextMain = doc.querySelector('main');
      const curMain = document.querySelector('main');
      if (!nextMain || !curMain) { window.location.href = href; return; }

      if (window.ModalManager) window.ModalManager.close(null, true);
      if (typeof window.__pageCleanup === 'function') {
        try { window.__pageCleanup(); } catch (_) {}
        window.__pageCleanup = null;
      }

      curMain.innerHTML = nextMain.innerHTML;
      document.title = doc.title;
      history.pushState({}, '', href);

      const nextPage = window.location.pathname.split('/').pop() || 'index.html';
      document.querySelectorAll('.nav-link').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === nextPage);
      });

      // Re-run inline page render scripts inside the fetched document
      doc.querySelectorAll('script:not([src])').forEach(oldScript => {
        const s = document.createElement('script');
        s.textContent = oldScript.textContent;
        document.body.appendChild(s);
        s.remove();
      });

      window.scrollTo({ top: 0, behavior: isLowPowerDevice() ? 'auto' : 'smooth' });
    } catch (_) {
      window.location.href = href;
    }
  });

  window.addEventListener('popstate', () => {
    window.location.reload();
  });
})();
