/* Yahia Bulbul — portfolio behaviour. No dependencies. */
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const raf = (fn) => { let q = false; return (...a) => { if (q) return; q = true; requestAnimationFrame(() => { q = false; fn(...a); }); }; };

  /* ---------- ready: one orchestrated entrance ---------- */
  let revealedByTransition = false;
  window.addEventListener('pagereveal', (e) => {
    if (e.viewTransition) { revealedByTransition = true; root.classList.add('no-intro', 'is-ready'); }
  });
  const markReady = () => requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-ready')));
  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1200))]).then(markReady);

  /* ---------- clock (Gaza) ---------- */
  const clock = $('[data-clock]');
  if (clock) {
    let fmt;
    try { fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Gaza', hour: '2-digit', minute: '2-digit' }); } catch (_) { fmt = null; }
    const tick = () => { if (fmt) clock.textContent = fmt.format(new Date()); };
    tick(); setInterval(tick, 15000);
  }

  /* ---------- header: scrolled state + theme over dark sections ---------- */
  const header = $('.site-header');
  const darkZones = $$('[data-header-theme="dark"]');
  const updateHeader = raf(() => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    const probe = header.offsetHeight / 2;
    let dark = false;
    for (const z of darkZones) { const r = z.getBoundingClientRect(); if (r.top <= probe && r.bottom >= probe) { dark = true; break; } }
    header.dataset.theme = dark ? 'dark' : 'light';
  });
  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('resize', updateHeader);
  updateHeader();

  /* ---------- menu overlay ---------- */
  const menu = $('#menu');
  const menuBtn = $('.menu-btn');
  if (menu && menuBtn) {
    const closeBtn = $('.menu-close', menu);
    const focusables = () => $$('a, button', menu).filter((el) => !el.hasAttribute('disabled'));
    const open = () => {
      menu.classList.add('is-open'); menu.removeAttribute('aria-hidden'); menu.inert = false;
      document.body.classList.add('menu-open'); menuBtn.setAttribute('aria-expanded', 'true');
      setTimeout(() => closeBtn && closeBtn.focus(), 60);
    };
    const close = (restore = true) => {
      menu.classList.remove('is-open'); menu.setAttribute('aria-hidden', 'true'); menu.inert = true;
      document.body.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false');
      if (restore) menuBtn.focus();
    };
    menu.inert = true;
    menuBtn.addEventListener('click', open);
    closeBtn && closeBtn.addEventListener('click', () => close());
    menu.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'Tab') {
        const f = focusables(); if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    $$('a', menu).forEach((a) => a.addEventListener('click', () => {
      const href = a.getAttribute('href') || '';
      if (href.startsWith('#')) close(false);
    }));
  }

  /* ---------- scroll reveals (headings, steps) ---------- */
  const revealEls = $$('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-in', 'is-drawn'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        if (en.target.classList.contains('b-steps')) en.target.classList.add('is-drawn');
        io.unobserve(en.target);
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------- counters ---------- */
  const counters = $$('[data-count]');
  if (!reduce) counters.forEach((el) => { el.textContent = '0'; });
  const runCount = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    if (reduce || revealedByTransition) { el.textContent = target; return; }
    const dur = 1300, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * e);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (counters.length) {
    const startCounters = () => counters.forEach((el, i) => setTimeout(() => runCount(el), 650 + i * 80));
    if (root.classList.contains('is-ready')) startCounters();
    else {
      const mo = new MutationObserver(() => { if (root.classList.contains('is-ready')) { mo.disconnect(); startCounters(); } });
      mo.observe(root, { attributes: true, attributeFilter: ['class'] });
    }
  }

  /* ---------- cover cursor label ---------- */
  if (finePointer) {
    $$('.work-card').forEach((card) => {
      const label = $('.cover-cursor', card); const cover = $('.cover', card);
      if (!label || !cover) return;
      cover.addEventListener('pointermove', (e) => {
        const r = cover.getBoundingClientRect();
        label.style.left = `${e.clientX - r.left}px`;
        label.style.top = `${e.clientY - r.top}px`;
      });
    });
  }

  /* ---------- home dock: active section + sliding indicator ---------- */
  const homeDock = $('.home-dock');
  if (homeDock) {
    const inner = $('.dock-inner', homeDock);
    const indicator = $('.dock-indicator', homeDock);
    const links = $$('a[href^="#"]', homeDock);
    const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
    const hero = $('.hero');
    const setActive = (id) => {
      let activeLink = null;
      links.forEach((a) => { const on = a.getAttribute('href') === `#${id}`; a.classList.toggle('is-active', on); if (on) activeLink = a; });
      if (activeLink && indicator) {
        indicator.style.opacity = '1';
        indicator.style.width = `${activeLink.offsetWidth}px`;
        indicator.style.transform = `translateX(${activeLink.offsetLeft}px)`;
        if (inner.scrollWidth > inner.clientWidth) inner.scrollTo({ left: activeLink.offsetLeft - 40, behavior: reduce ? 'auto' : 'smooth' });
      } else if (indicator) indicator.style.opacity = '0';
    };
    const onScroll = raf(() => {
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
      homeDock.classList.toggle('is-hidden', heroBottom > window.innerHeight * 0.35);
      const line = window.innerHeight * 0.42;
      let current = null;
      for (const s of sections) { const r = s.getBoundingClientRect(); if (r.top <= line && r.bottom > line) current = s.id; }
      setActive(current);
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  /* ---------- path timeline progress ---------- */
  const path = $('.path');
  if (path) {
    const bar = $('.path-progress', path);
    const items = $$('.path-item', path);
    const onScroll = raf(() => {
      const r = path.getBoundingClientRect();
      const line = window.innerHeight * 0.62;
      const p = Math.max(0, Math.min(1, (line - r.top) / r.height));
      if (bar) bar.style.setProperty('--p', p.toFixed(4));
      items.forEach((it) => { const ir = it.getBoundingClientRect(); it.classList.toggle('is-passed', ir.top + 12 < line); });
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  /* ---------- reading progress on case pages ---------- */
  const readingBar = $('.reading-bar');
  if (readingBar) {
    const onScroll = raf(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      readingBar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- copy buttons on code blocks ---------- */
  $$('.b-code .copy').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = $('code', btn.closest('.b-code'));
      try { await navigator.clipboard.writeText(code.textContent); btn.textContent = 'Copied'; }
      catch (_) { btn.textContent = 'Select & copy'; }
      setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
    });
  });

  /* ---------- work index filters ---------- */
  const filterBar = $('.filters');
  if (filterBar) {
    const rows = $$('.index-row');
    const buttons = $$('button', filterBar);
    buttons.forEach((btn) => btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let i = 0;
      rows.forEach((row) => {
        const show = f === 'all' || row.dataset.area === f;
        row.hidden = !show;
        row.classList.remove('is-entering');
        if (show && !reduce) { void row.offsetWidth; row.style.setProperty('--i', i++); row.classList.add('is-entering'); }
      });
      const status = $('#filter-status');
      if (status) status.textContent = `${rows.filter((r) => !r.hidden).length} items shown`;
    }));
  }

  /* ---------- evidence board ---------- */
  const board = $('.board');
  if (board) {
    const svg = $('.board-strings', board);
    const notes = $$('.note', board);
    const byId = Object.fromEntries(notes.map((n) => [n.dataset.id, n]));
    let edges = [];
    try { edges = JSON.parse($('#board-edges').textContent); } catch (_) { edges = []; }
    const home = new Map(notes.map((n) => [n, { x: parseFloat(n.dataset.x), y: parseFloat(n.dataset.y) }]));
    const NS = 'http://www.w3.org/2000/svg';
    const paths = edges.map(([a, b], i) => {
      const sh = document.createElementNS(NS, 'path'); sh.setAttribute('class', 'string-shadow');
      const p = document.createElementNS(NS, 'path'); p.setAttribute('class', 'string');
      sh.style.setProperty('--i', i); p.style.setProperty('--i', i);
      svg.appendChild(sh); svg.appendChild(p);
      return { a: byId[a], b: byId[b], p, sh };
    }).filter((e) => e.a && e.b);

    const place = (n, x, y) => { n.style.left = `${x}%`; n.style.top = `${y}%`; n.dataset.cx = x; n.dataset.cy = y; };
    notes.forEach((n) => place(n, parseFloat(n.dataset.x), parseFloat(n.dataset.y)));

    const pin = (n, br) => {
      const r = n.getBoundingClientRect();
      const cx = r.left + r.width / 2 - br.left, cy = r.top + r.height / 2 - br.top;
      const h = n.offsetHeight; const ang = (parseFloat(getComputedStyle(n).getPropertyValue('--r')) || 0) * Math.PI / 180;
      const dy = -h / 2 + 14.5;
      return { x: cx - Math.sin(ang) * dy, y: cy + Math.cos(ang) * dy };
    };
    const draw = () => {
      const br = board.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${br.width} ${br.height}`);
      paths.forEach((e) => {
        const p1 = pin(e.a, br), p2 = pin(e.b, br);
        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        const sag = Math.max(18, Math.min(90, dist * 0.16));
        const cx = (p1.x + p2.x) / 2, cy = (p1.y + p2.y) / 2 + sag;
        const d = `M${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
        e.p.setAttribute('d', d);
        e.sh.setAttribute('d', `M${p1.x.toFixed(1)} ${(p1.y + 4).toFixed(1)} Q${(cx + 2).toFixed(1)} ${(cy + 7).toFixed(1)} ${p2.x.toFixed(1)} ${(p2.y + 4).toFixed(1)}`);
      });
    };
    const redraw = raf(draw);

    let drawn = reduce;
    const drawIn = () => {
      if (drawn) return; drawn = true;
      draw();
      paths.forEach((e) => [e.p, e.sh].forEach((el) => {
        const len = el.getTotalLength();
        el.style.transition = 'none';
        el.style.strokeDasharray = `${len} ${len}`;
        el.style.strokeDashoffset = `${len}`;
      }));
      board.getBoundingClientRect();
      requestAnimationFrame(() => paths.forEach((e) => [e.p, e.sh].forEach((el) => { el.style.transition = ''; el.style.strokeDashoffset = '0'; })));
      setTimeout(() => paths.forEach((e) => [e.p, e.sh].forEach((el) => { el.style.strokeDasharray = ''; el.style.strokeDashoffset = ''; })), 1700 + paths.length * 70);
    };
    const start = () => {
      draw();
      if (reduce || !('IntersectionObserver' in window)) return;
      paths.forEach((e) => [e.p, e.sh].forEach((el) => { const len = el.getTotalLength(); el.style.strokeDasharray = `${len} ${len}`; el.style.strokeDashoffset = `${len}`; }));
      drawn = false;
      const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { drawIn(); io.disconnect(); } }, { threshold: 0.3 });
      io.observe(board);
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
    window.addEventListener('resize', redraw);

    // drag notes (fine pointers only)
    if (finePointer) {
      notes.forEach((n) => {
        let sx, sy, ox, oy, moved = false, active = false;
        n.addEventListener('pointerdown', (e) => {
          if (e.button !== 0) return;
          active = true; moved = false;
          sx = e.clientX; sy = e.clientY;
          ox = parseFloat(n.dataset.cx); oy = parseFloat(n.dataset.cy);
          n.setPointerCapture(e.pointerId);
        });
        n.addEventListener('pointermove', (e) => {
          if (!active) return;
          const dx = e.clientX - sx, dy = e.clientY - sy;
          if (!moved && Math.hypot(dx, dy) < 5) return;
          if (!moved) { moved = true; n.classList.add('is-dragging'); }
          const br = board.getBoundingClientRect();
          const maxX = 100 - (n.offsetWidth / br.width) * 100, maxY = 100 - (n.offsetHeight / br.height) * 100;
          const x = Math.max(0, Math.min(maxX, ox + (dx / br.width) * 100));
          const y = Math.max(0, Math.min(maxY, oy + (dy / br.height) * 100));
          place(n, x, y); redraw();
        });
        const end = () => { if (!active) return; active = false; n.classList.remove('is-dragging'); setTimeout(redraw, 20); setTimeout(redraw, 460); };
        n.addEventListener('pointerup', end);
        n.addEventListener('pointercancel', end);
        n.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
      });
    }
    const reset = $('[data-board-reset]');
    if (reset) reset.addEventListener('click', () => {
      notes.forEach((n) => { n.style.transition = 'left .7s var(--ease), top .7s var(--ease), transform .42s var(--ease)'; const h = home.get(n); place(n, h.x, h.y); });
      const t0 = performance.now();
      const loop = (t) => { draw(); if (t - t0 < 760) requestAnimationFrame(loop); else notes.forEach((n) => { n.style.transition = ''; }); };
      requestAnimationFrame(loop);
    });
  }

  /* ---------- footer year ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
