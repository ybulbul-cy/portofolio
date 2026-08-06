/* ==========================================================================
   main.js — single consolidated script for the portfolio.
   Sections: particle field (Three.js) · custom cursor + magnetic buttons ·
   scroll reveal (with stagger) · matrix-rain accent · hero parallax ·
   mouse spotlight + card tilt · music toggle + visualizer · marquee ·
   core UI orchestration (nav, active section, scroll progress, contact form).

   IMPORTANT: Three.js loads via a dynamic import() inside
   initParticleField(), not a static top-level import. A static import
   failure (CDN blocked, offline, ad-blocker) would previously abort this
   entire module — silently killing the cursor, spotlight, tilt, and
   marquee along with the particle field. Dynamic import + try/catch
   isolates any such failure to the particle field alone.
   ========================================================================== */

/* ==========================================================================
   1. Particle field (hero background)
   ========================================================================== */
const PARTICLE_COUNT = 750;
const FIELD_RADIUS = 6;

async function initParticleField() {
  const canvas = document.querySelector('[data-particle-canvas]');
  if (!canvas) return;

  let THREE;
  try {
    THREE = await import('https://unpkg.com/three@0.160.0/build/three.module.js');
  } catch (err) {
    console.warn('Three.js failed to load — hero particle field disabled, rest of the site is unaffected.', err);
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 5;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const positions = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * FIELD_RADIUS * 2;
    positions[i3 + 1] = (Math.random() - 0.5) * FIELD_RADIUS * 2;
    positions[i3 + 2] = (Math.random() - 0.5) * FIELD_RADIUS;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    size: 0.028,
    color: new THREE.Color(0x39ff6a), // bright phosphor-green, matches the CRT-terminal palette
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true,
  });

  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  const pointer = { x: 0, y: 0 };
  function onPointerMove(event) {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
  }
  if (!prefersReducedMotion) {
    window.addEventListener('pointermove', onPointerMove, { passive: true });
  }

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener('resize', onResize);

  let isVisible = true;
  document.addEventListener('visibilitychange', () => {
    isVisible = document.visibilityState === 'visible';
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;
    const elapsed = clock.getElapsedTime();
    if (prefersReducedMotion) {
      particles.rotation.y = elapsed * 0.02;
    } else {
      particles.rotation.y = elapsed * 0.03;
      particles.rotation.x += (pointer.y * 0.15 - particles.rotation.x) * 0.02;
      particles.rotation.y += (pointer.x * 0.15) * 0.01;
    }
    renderer.render(scene, camera);
  }
  animate();
}

/* ==========================================================================
   2. Custom cursor + magnetic buttons
   ========================================================================== */
function pointerShouldSkip() {
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return coarsePointer || reducedMotion;
}

function initCustomCursor() {
  if (pointerShouldSkip()) return;

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  dot.setAttribute('aria-hidden', 'true');

  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  ring.setAttribute('aria-hidden', 'true');

  document.body.append(dot, ring);
  document.body.classList.add('has-custom-cursor');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  }, { passive: true });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, [data-cursor-hover]').forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('cursor-ring--hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('cursor-ring--hover'));
  });
}

function initMagneticButtons() {
  if (pointerShouldSkip()) return;
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${relX * 0.25}px, ${relY * 0.25}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

/* ==========================================================================
   3. Scroll reveal (with stagger)
   ========================================================================== */
function initScrollReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-stagger]').forEach((group) => {
    Array.from(group.children).forEach((child, i) => {
      if (child.hasAttribute('data-reveal')) {
        child.style.setProperty('--reveal-delay', `${Math.min(i * 90, 360)}ms`);
      }
    });
  });

  if (prefersReducedMotion) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

  targets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   4. Matrix digital-rain accent (Tools section)
   ========================================================================== */
const RAIN_CHARS = '01アイウエオカキクケコサシスセソタチツテト';

function initMatrixRain() {
  const canvas = document.querySelector('[data-matrix-rain]');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const fontSize = 16;
  let columns = 0;
  let drops = [];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    columns = Math.floor(canvas.width / fontSize);
    drops = new Array(columns).fill(0).map(() => Math.random() * -50);
  }

  function drawFrame() {
    ctx.fillStyle = 'rgba(6, 8, 7, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${fontSize}px monospace`;
    ctx.fillStyle = '#39FF6A';

    drops.forEach((y, i) => {
      const char = RAIN_CHARS[Math.floor(Math.random() * RAIN_CHARS.length)];
      const x = i * fontSize;
      ctx.fillText(char, x, y * fontSize);
      if (y * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      } else {
        drops[i] += 1;
      }
    });
  }

  function drawStaticFrame() {
    ctx.fillStyle = '#050705';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${fontSize}px monospace`;
    ctx.fillStyle = 'rgba(57, 255, 106, 0.4)';
    for (let i = 0; i < columns; i++) {
      const char = RAIN_CHARS[Math.floor(Math.random() * RAIN_CHARS.length)];
      ctx.fillText(char, i * fontSize, Math.random() * canvas.height);
    }
  }

  resize();
  window.addEventListener('resize', resize);

  if (prefersReducedMotion) {
    drawStaticFrame();
    return;
  }

  let isVisible = true;
  document.addEventListener('visibilitychange', () => {
    isVisible = document.visibilityState === 'visible';
  });

  function loop() {
    if (isVisible) drawFrame();
    requestAnimationFrame(loop);
  }
  loop();
}

/* ==========================================================================
   5. Hero parallax
   ========================================================================== */
function initHeroParallax() {
  const el = document.querySelector('[data-parallax]');
  if (!el) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function update() {
    const scrollY = window.scrollY;
    const fade = Math.max(1 - scrollY / 600, 0);
    el.style.transform = `translateY(${scrollY * 0.25}px)`;
    el.style.opacity = String(fade);
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ==========================================================================
   6. Mouse spotlight + 3D card tilt
   ========================================================================== */
function initSpotlight() {
  if (pointerShouldSkip()) return;

  const spotlight = document.createElement('div');
  spotlight.className = 'mouse-spotlight';
  spotlight.setAttribute('aria-hidden', 'true');
  document.body.appendChild(spotlight);

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  window.addEventListener('pointermove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  }, { passive: true });

  function loop() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    spotlight.style.transform = `translate(${currentX}px, ${currentY}px)`;
    requestAnimationFrame(loop);
  }
  loop();
}

function initTilt() {
  if (pointerShouldSkip()) return;

  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform =
        `translateY(-8px) scale(1.02) perspective(700px) rotateX(${relY * -7}deg) rotateY(${relX * 7}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ==========================================================================
   7. Music toggle + live visualizer
   ========================================================================== */
function initMusicToggle() {
  const btn = document.querySelector('[data-music-toggle]');
  const audio = document.querySelector('[data-bg-audio]');
  const icon = document.querySelector('[data-music-icon]');
  const vizCanvas = document.querySelector('[data-music-viz]');
  if (!btn || !audio) return;

  let audioCtx;
  let analyser;
  let dataArray;
  const vizCtx = vizCanvas ? vizCanvas.getContext('2d') : null;
  let rafId = null;

  function setupAnalyser() {
    if (audioCtx) return true;
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioCtx.createMediaElementSource(audio);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 32;
      dataArray = new Uint8Array(analyser.frequencyBinCount);
      source.connect(analyser);
      analyser.connect(audioCtx.destination);
      return true;
    } catch {
      return false;
    }
  }

  function drawViz() {
    if (!analyser || !vizCtx) return;
    analyser.getByteFrequencyData(dataArray);
    vizCtx.clearRect(0, 0, vizCanvas.width, vizCanvas.height);
    const barWidth = vizCanvas.width / dataArray.length;
    dataArray.forEach((value, i) => {
      const barHeight = (value / 255) * vizCanvas.height;
      vizCtx.fillStyle = '#39FF6A';
      vizCtx.fillRect(i * barWidth, vizCanvas.height - barHeight, barWidth - 1, barHeight);
    });
    rafId = requestAnimationFrame(drawViz);
  }

  btn.addEventListener('click', () => {
    const playing = btn.getAttribute('aria-pressed') === 'true';
    if (playing) {
      audio.pause();
      btn.setAttribute('aria-pressed', 'false');
      if (icon) icon.textContent = '♪';
      if (rafId) cancelAnimationFrame(rafId);
    } else {
      audio.play().catch(() => {});
      btn.setAttribute('aria-pressed', 'true');
      if (icon) icon.textContent = '❚❚';
      if (setupAnalyser()) drawViz();
    }
  });
}

/* ==========================================================================
   8. Tools marquee (seamless loop)
   ========================================================================== */
function initMarquee() {
  const track = document.querySelector('[data-marquee]');
  if (!track) return;
  // Duplicated twice (4x total content) so even ultra-wide/4K screens
  // never show a gap before the loop point repeats.
  track.innerHTML += track.innerHTML;
  track.innerHTML += track.innerHTML;
}

/* ==========================================================================
   9. Core UI: footer year, nav, active section, scroll progress,
      load sequence, contact form validation
   ========================================================================== */
function initFooterYear() {
  const el = document.querySelector('[data-current-year]');
  if (el) el.textContent = new Date().getFullYear();
}

function initNavToggle() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const menu = document.querySelector('[data-nav-menu]');
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('nav__menu--open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', (e) => {
    if (e.target.closest('[data-nav-link]')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

function initHeaderScrollState() {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  const update = () => header.classList.toggle('site-header--scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initActiveSectionTracking() {
  const links = document.querySelectorAll('[data-nav-link]');
  if (!links.length) return;

  const linkByHref = new Map(Array.from(links).map((link) => [link.getAttribute('href'), link]));
  const sections = Array.from(linkByHref.keys()).map((href) => document.querySelector(href)).filter(Boolean);
  if (!sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const href = `#${entry.target.id}`;
      const link = linkByHref.get(href);
      if (!link) return;
      if (entry.isIntersecting) {
        links.forEach((l) => l.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'true');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

  sections.forEach((section) => observer.observe(section));
}

function initScrollProgress() {
  const bar = document.querySelector('[data-scroll-progress]');
  if (!bar) return;
  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
}

function initLoadSequence() {
  window.addEventListener('load', () => document.body.classList.add('is-loaded'));
}

/* ==========================================================================
   Init
   ========================================================================== */
function init() {
  initFooterYear();
  initNavToggle();
  initHeaderScrollState();
  initActiveSectionTracking();
  initParticleField();
  initCustomCursor();
  initMagneticButtons();
  initScrollReveal();
  initScrollProgress();
  initLoadSequence();
  initMusicToggle();
  initMarquee();
  initMatrixRain();
  initHeroParallax();
  initSpotlight();
  initTilt();
}

document.addEventListener('DOMContentLoaded', init);
