// Static site generator for the portfolio. Run from the repo root: node src/build.mjs
// Reads src/content.mjs and writes HTML pages next to the assets folder.

import { mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as C from './content.mjs';
import { coverArt } from './covers.mjs';
import { diagram } from './diagrams.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.env.OUT || ROOT;            // where HTML is written
const EXPLICIT = process.env.EXPLICIT === '1';    // link to .../index.html (for previews outside GitHub Pages)
const { site, projects } = C;

/* ---------- helpers ---------- */
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attr = esc;

function makeCtx(path) {
  const depth = path === '' ? 0 : path.replace(/\/$/, '').split('/').length;
  const prefix = depth ? '../'.repeat(depth) : '';
  const idx = (t) => (EXPLICIT && (t === '' || t.endsWith('/')) ? t + 'index.html' : t);
  const url = (href) => {
    if (!href) return '';
    if (href.startsWith('@')) {
      const target = href.slice(1);
      if (target === '') return EXPLICIT ? prefix + 'index.html' : (prefix || './');
      if (target.startsWith('#')) return path === '' ? target : prefix + idx('') + target;
      return prefix + idx(target);
    }
    if (/^(https?:|mailto:|#)/.test(href)) return href;
    return prefix + href;
  };
  return { path, depth, prefix, url };
}

function md(text, ctx) {
  if (text == null) return '';
  const codes = [];
  let s = String(text).replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  s = esc(s);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, h) => `<a href="${attr(ctx.url(h.replace(/&amp;/g, '&')))}">${t}</a>`);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i])}</code>`);
  return s;
}

const ICON = {
  right: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  left: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M14 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  down: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v11M4 9l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const btn = (href, label, { ghost = false, cls = '', extra = '' } = {}) => `<a class="btn${ghost ? ' btn-ghost' : ''}${cls ? ' ' + cls : ''}" href="${attr(href)}"${extra}><span>${label}</span><span class="btn-arrow">${ICON.right}</span></a>`;
const reveal = (lines, cls = '') => lines.map((l, i) => `<span class="reveal-line${cls}" style="--i:${i}"><span>${l}</span></span>`).join('');

const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const order = C.home.workOrder.flatMap(([, slugs]) => slugs);
const areaLabel = { engineering: 'Engineering', networking: 'Networking', films: 'Films' };

/* ---------- chrome ---------- */
function head(ctx, { title, description, image }) {
  const canonical = site.url + ctx.path;
  const og = site.url + (image || 'assets/img/og.jpg');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>${EXPLICIT && ctx.path === '' ? '\n<meta name="claude:search" content="A preview of a personal portfolio website for a cybersecurity engineering student. Editorial design with a large condensed headline, an arched portrait, project case files with their own pages, and an investigation board with pinned notes and red string.">' : ''}
<meta name="description" content="${attr(description)}">
<link rel="canonical" href="${attr(canonical)}">
<meta name="theme-color" content="#d8d6cf">
<meta name="color-scheme" content="light">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Yahia Bulbul">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${attr(canonical)}">
<meta property="og:image" content="${attr(og)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(title)}">
<meta name="twitter:description" content="${attr(description)}">
<meta name="twitter:image" content="${attr(og)}">
<link rel="icon" href="${ctx.prefix}assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${ctx.prefix}assets/img/apple-touch-icon.png">
<link rel="preload" href="${ctx.prefix}assets/fonts/antonio.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${ctx.prefix}assets/fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${ctx.prefix}assets/css/site.css?v=${VERSION.css}">
<script>document.documentElement.classList.add('js')</script>
<script defer src="${ctx.prefix}assets/js/site.js?v=${VERSION.js}"></script>
</head>`;
}

function header(ctx, { home = false } = {}) {
  return `<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header" data-theme="light">
  <div class="wrap">
    <a class="brand${home ? '' : ' brand-inner'}" href="${ctx.url('@')}" aria-label="Yahia Bulbul, home"><span class="brand-dot" aria-hidden="true"></span><span class="brand-name">Yahia Bulbul</span></a>
    ${home ? '' : `<a class="back-pill" href="${ctx.url('@')}"><span class="back-ico">${ICON.left}</span><span>Back to <span class="back-label-long">the </span>portfolio</span></a>`}
    <span class="header-spacer"></span>
    <p class="header-clock">Gaza <time data-clock>--:--</time></p>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu <span class="menu-icon" aria-hidden="true"></span></button>
  </div>
</header>
${menu(ctx)}`;
}

function menu(ctx) {
  const current = ctx.path;
  const isCurrent = (href) => {
    const t = href.slice(1);
    if (t.startsWith('#')) return false;
    return t === current;
  };
  return `<div class="menu" id="menu" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Site menu">
  <div class="menu-top"><div class="wrap">
    <a class="brand" href="${ctx.url('@')}"><span class="brand-dot" aria-hidden="true"></span>Yahia Bulbul</a>
    <button class="menu-close" type="button">Close</button>
  </div></div>
  <div class="menu-body"><div class="wrap">
    <nav aria-label="Main"><ul class="menu-primary">
      ${C.nav.map((n) => `<li><a href="${attr(ctx.url(n.href))}"${isCurrent(n.href) ? ' aria-current="page"' : ''}><span>${esc(n.label)}</span></a></li>`).join('')}
    </ul></nav>
    <div class="menu-cases">
      <h2>Case files</h2>
      <ul>${order.map((slug, i) => { const p = projectBySlug[slug]; return `<li style="--i:${i}"><a href="${ctx.url(`@work/${slug}/`)}"><span>${esc(titleCase(p.title))}</span><span>${esc(p.type)}</span></a></li>`; }).join('')}</ul>
    </div>
  </div></div>
  <div class="menu-foot"><div class="wrap">
    <span>${esc(site.location)}</span>
    <span><a class="link" href="mailto:${site.email}">${site.email}</a></span>
    <span><a class="link" href="${site.linkedin}">LinkedIn</a> &nbsp; <a class="link" href="${site.github}">GitHub</a></span>
  </div></div>
</div>`;
}

const titleCase = (t) => (projects.find((p) => p.title === t) || {}).name || t;

function footer(ctx) {
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="foot-grid">
      <p class="foot-about">Cybersecurity Engineering student at UCAS in Gaza, on the DevSecOps track. Every project here has a case file — what it is, what I did, and where it stands.</p>
      <nav aria-label="Footer"><h2>Site</h2><ul>
        <li><a href="${ctx.url('@')}">Home</a></li>
        <li><a href="${ctx.url('@work/')}">Work</a></li>
        <li><a href="${ctx.url('@about/')}">About</a></li>
        <li><a href="${ctx.url('@academics/')}">Academics</a></li>
        <li><a href="${ctx.url('@lab/')}">Lab notebook</a></li>
        <li><a href="${ctx.url('@colophon/')}">Colophon</a></li>
      </ul></nav>
      <div><h2>Elsewhere</h2><ul>
        <li><a href="mailto:${site.email}">Email</a></li>
        <li><a href="${site.linkedin}">LinkedIn</a></li>
        <li><a href="${site.github}">GitHub</a></li>
        ${site.youtube ? `<li><a href="${site.youtube}">YouTube</a></li>` : ''}
        ${site.devpost ? `<li><a href="${site.devpost}">Devpost</a></li>` : ''}
      </ul></div>
      <a class="to-top" href="#main">Back to top <span>${ICON.right}</span></a>
    </div>
  </div>
  <div class="wrap"><p class="foot-mark display" aria-hidden="true">Yahia Bulbul</p></div>
  <div class="wrap"><div class="foot-base"><span>© <span data-year>2026</span> Yahia Bulbul. Gaza, Palestine.</span><span><a href="${ctx.url('@colophon/')}">How this site is made</a></span></div></div>
</footer>`;
}

function page(ctx, { title, description, kind, body, home = false, extraEnd = '' }) {
  return `${head(ctx, { title, description })}
<body class="page-${kind}">
${header(ctx, { home })}
<main id="main">
${body}
</main>
${footer(ctx)}
${extraEnd}
</body>
</html>
`;
}

/* ---------- covers & cards ---------- */
function cover(slug, { vt = true, cursor = false, cls = '' } = {}) {
  const p = projectBySlug[slug];
  return `<div class="cover${cls ? ' ' + cls : ''}"${vt ? ` style="view-transition-name: cover-${slug}"` : ''}>${coverArt(p.cover)}${cursor ? '<span class="cover-cursor" aria-hidden="true">Open case file</span>' : ''}</div>`;
}

function workCard(ctx, slug, size) {
  const p = projectBySlug[slug];
  return `<a class="work-card" href="${ctx.url(`@work/${slug}/`)}">
    ${cover(slug, { cursor: true })}
    <div class="work-meta">
      <h3>${esc(p.title)}</h3>
      <p class="sum">${md(p.card, ctx)}</p>
      <div class="tags"><span class="year">${p.year}</span><span class="tag-pill">${esc(p.type)}</span></div>
    </div>
  </a>`;
}

function filmCard(f, href = null) {
  const inner = `<div class="film-frame" style="--g:${f.glow}"><span class="glow"></span><span class="bars"></span><span class="ft">${esc(f.frame)}</span><span class="subs" aria-hidden="true"><i></i><i></i></span></div>
    <h3>${esc(f.title)}</h3><p>${esc(f.text)}</p>`;
  return href ? `<a class="film-card" href="${attr(href)}">${inner}</a>` : `<div class="film-card">${inner}</div>`;
}

/* ---------- blocks ---------- */
function block(b, ctx) {
  switch (b.t) {
    case 'p': return `<p class="b-p">${md(b.text, ctx)}</p>`;
    case 'lead': return `<p class="b-lead">${md(b.text, ctx)}</p>`;
    case 'h': return `<h3 class="b-h">${md(b.text, ctx)}</h3>`;
    case 'quote': return `<blockquote class="b-quote">${md(b.text, ctx)}</blockquote>`;
    case 'list': return `<ul class="b-list">${b.items.map((i) => `<li>${md(i, ctx)}</li>`).join('')}</ul>`;
    case 'defs': return `<dl class="b-defs">${b.items.map(([k, v]) => `<div><dt>${md(k, ctx)}</dt><dd>${md(v, ctx)}</dd></div>`).join('')}</dl>`;
    case 'facts': return `<dl class="b-facts">${b.items.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${md(v, ctx)}</dd></div>`).join('')}</dl>`;
    case 'steps': return `<ol class="b-steps" data-reveal>${b.items.map(([t, x], i) => `<li style="--i:${i}"><span class="s-title">${md(t, ctx)}</span><span class="s-text">${md(x, ctx)}</span></li>`).join('')}</ol>`;
    case 'table': return `<div class="b-table-wrap"><table class="b-table"><thead><tr>${b.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${md(c, ctx)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case 'code': return `<div class="b-code"><div class="code-bar"><span>${esc(b.label || 'Shell')}</span><button class="copy" type="button">Copy</button></div><pre><code>${esc(b.code)}</code></pre></div>`;
    case 'figure': return `<figure class="b-figure"><img src="${ctx.url(b.src)}" alt="${attr(b.alt)}" width="${b.w}" height="${b.h}" loading="lazy" decoding="async"><figcaption>${md(b.caption, ctx)}</figcaption></figure>`;
    case 'diagram': return `<figure class="b-diagram">${diagram(b.id)}${b.caption ? `<figcaption>${md(b.caption, ctx)}</figcaption>` : ''}</figure>`;
    case 'cover': return `<figure class="b-figure b-cover"><div class="cover inline-cover">${coverArt(b.id)}</div>${b.caption ? `<figcaption>${md(b.caption, ctx)}</figcaption>` : ''}</figure>`;
    case 'swatches': return `<div class="b-swatches">${b.items.map(([n, hex, note]) => `<div class="swatch"><div class="chip" style="background:${hex}"></div><div class="info"><strong>${esc(n)}</strong><span>${hex}</span>${note ? `<em class="t-small muted">${esc(note)}</em>` : ''}</div></div>`).join('')}</div>`;
    case 'callout': return `<aside class="b-callout${b.tone === 'blue' ? ' is-blue' : ''}">${b.title ? `<strong>${esc(b.title)}</strong>` : ''}${md(b.text, ctx)}</aside>`;
    case 'modules': return `<div class="b-modules">${b.items.map((m) => `<div class="module${m.status === 'planned' ? ' is-planned' : ''}${m.status === 'active' ? ' is-active' : ''}"><h4>${esc(m.name)}</h4><span class="chip">${esc(m.chip)}</span></div>`).join('')}</div>`;
    case 'related': return `<div class="b-related">${b.items.map((r) => `<a href="${attr(ctx.url(r.href))}"><span><span class="r-title">${esc(r.title)}</span><span class="r-text">${md(r.text, ctx)}</span></span>${ICON.right}</a>`).join('')}</div>`;
    case 'links': return `<div class="lab-actions">${b.items.map((l, i) => btn(ctx.url(l.href), esc(l.label), { ghost: i > 0 })).join('')}</div>`;
    case 'download': return `<div class="b-download">${btn(ctx.url(b.href), esc(b.label), { extra: ' download' })}<span class="t-small">${esc(b.note)}</span></div>`;
    case 'films': return `<div class="b-films">${C.films.map((f) => filmCard(f)).join('')}</div>`;
    case 'specimen': return `<div class="b-specimen"><p class="sp-ar" dir="rtl" lang="ar"><span class="sp-big">الأقسام</span><span>السلة، المحفظة، طلباتي</span></p><p class="sp-latin">IBM Plex Sans Arabic <span>Aa 0123 ₪</span></p></div>`;
    default: throw new Error(`Unknown block type ${b.t}`);
  }
}

function sections(list, ctx) {
  return list.map((s) => `<section class="case-sec${s.wide ? ' is-wide' : ''}">
    <h2 class="case-sec-title display" data-reveal><span class="reveal-line"><span>${esc(s.title)}</span></span></h2>
    <div class="case-sec-body prose">${s.blocks.map((b) => block(b, ctx)).join('\n')}</div>
  </section>`).join('\n');
}

/* ---------- home ---------- */
function homePage() {
  const ctx = makeCtx('');
  const h = C.home;
  const stats = h.stats.map((s) => ({ ...s, n: s.n === 'cases' ? projects.length : s.n }));
  const body = `
<section class="hero" id="top">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="hero-hello">${esc(h.hello)}</p>
      <h1 class="hero-title display">${h.titleLines.map((l) => `<span class="reveal-line"><span${l.italic ? ' class="serif-italic"' : ''}>${esc(l.text)}</span></span>`).join('')}</h1>
      <p class="hero-intro">${md(h.intro, ctx)}</p>
      <div class="hero-ctas">${btn('#contact', 'Get in touch')}<a class="link" href="#work">Browse the case files</a></div>
    </div>
    <div class="hero-figure">
      <div class="hero-arch"><picture><source srcset="assets/img/portrait.webp" type="image/webp"><img src="assets/img/portrait.jpg" alt="Portrait of Yahia Bulbul" width="840" height="1075" fetchpriority="high"></picture></div>
      <div class="hero-badge"><span class="badge-kicker"><span class="live-dot" aria-hidden="true"></span>Currently building</span>${site.now.map((n) => `<a href="${ctx.url(n.href)}">${esc(n.label)}</a>`).join('')}</div>
    </div>
    <dl class="hero-stats">${stats.map((s) => `<div><dt class="visually-hidden">${esc(s.label)}</dt><dd><span class="stat-n" data-count="${s.n}">${s.n}</span><span class="stat-l">${esc(s.label)}</span></dd></div>`).join('')}</dl>
  </div>
  <div class="focus"><div class="wrap focus-grid">
    ${h.focus.map(([t, x]) => `<div class="focus-item"><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('')}
  </div></div>
</section>

<section class="section-tight" id="stack" aria-labelledby="stack-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="stack-h" class="display" data-reveal>${reveal(['What I work with'])}</h2><p class="sec-note">Tools from coursework, labs and the projects below. Hover one to see where it shows up.</p></div>
    <ul class="stack-grid">${h.stack.map(([n, u]) => `<li class="stack-cell" tabindex="0"><span class="name">${esc(n)}</span><span class="used">${esc(u)}</span></li>`).join('')}</ul>
  </div>
</section>

<section class="section" id="about" aria-labelledby="about-h">
  <div class="wrap statement">
    <h2 id="about-h" class="display" data-reveal>${reveal(h.statement.lines)}</h2>
    <div>
      <p class="lead">${md(h.statement.lead, ctx)}</p>
      <div class="body">${h.statement.body.map((p) => `<p>${md(p, ctx)}</p>`).join('')}</div>
      ${btn(ctx.url('@about/'), 'Read the full story', { ghost: true })}
    </div>
  </div>
</section>

<section class="section-tight" id="work" aria-labelledby="work-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="work-h" class="display" data-reveal>${reveal(['Selected work'])}</h2><p class="sec-note">Each project has its own case file — what it is, what I did, how it’s built and where it stands today. <a class="link" href="${ctx.url('@work/')}">See the full index</a>.</p></div>
    <div class="work-list">
      ${h.workOrder.map(([size, slugs]) => `<div class="work-row ${size}">${slugs.map((s) => workCard(ctx, s, size)).join('')}</div>`).join('\n')}
    </div>
  </div>
</section>

${boardSection(ctx)}

<section class="section" id="toolkit" aria-labelledby="toolkit-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="toolkit-h" class="display" data-reveal>${reveal(['The toolkit'])}</h2><p class="sec-note">What I’ve studied and where I’ve used it. No percentage bars — the case files are the evidence.</p></div>
    <div class="spec">${h.toolkit.map((g) => `<div class="spec-row"><h3>${esc(g.title)}</h3><p class="items">${esc(g.items)}</p><p class="seen">Seen in ${g.seen.map(([t, u]) => `<a href="${ctx.url(u)}">${esc(t)}</a>`).join(', ')}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section-tight" id="path" aria-labelledby="path-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="path-h" class="display" data-reveal>${reveal(['The path so far'])}</h2><p class="sec-note">From network fundamentals to DevSecOps, in the order it happened.</p></div>
    <ol class="path"><span class="path-progress" aria-hidden="true"></span>${h.path.map((p) => `<li class="path-item"><span class="when">${esc(p.when)}</span><div><h3>${esc(p.title)}</h3><p>${md(p.text, ctx)}</p></div></li>`).join('')}</ol>
  </div>
</section>

<section class="section films-band on-dark" id="films" aria-labelledby="films-h" data-header-theme="dark">
  <div class="wrap">
    <div class="sec-head"><h2 id="films-h" class="display" data-reveal>${reveal(['Cyber-history films'])}</h2><p class="sec-note">A documentary series on the breaches that changed security — tense narration, Arabic and English subtitles burned into the picture.</p></div>
    <div class="film-strip">${C.films.map((f) => filmCard(f, ctx.url('@work/cyber-history-films/'))).join('')}</div>
    <div class="films-foot"><p class="muted">Plus two short explainers on SQL injection — one drawn in pixel art with Python.</p>${btn(ctx.url('@work/cyber-history-films/'), 'Open the series')}</div>
  </div>
</section>

<section class="section" id="academics" aria-labelledby="acad-h">
  <div class="wrap acad">
    <div>
      <h2 id="acad-h" class="display" data-reveal>${reveal(['At UCAS'])}</h2>
      <p class="lead">Cybersecurity Engineering at University College of Applied Sciences (UCAS) in Gaza, in Engineering &amp; Smart Systems since the 2025–2026 academic year. Coursework so far spans physics, calculus, computing, Java, digital design, databases and web development with Laravel.</p>
      ${btn(ctx.url('@academics/'), 'Coursework and labs', { ghost: true })}
    </div>
    <ul class="course-list">${C.academics.courses.filter(([c]) => C.academics.teaserCodes.includes(c)).map(([c, n]) => `<li><span class="code">${esc(c)}</span><span>${esc(n)}</span></li>`).join('')}<li><span class="code">LARAVEL</span><span>Web Application Development with Laravel</span></li></ul>
  </div>
</section>

<section class="section-tight" id="contact" aria-labelledby="contact-h">
  <div class="wrap">${ctaBand(ctx)}</div>
</section>`;

  const dock = `<nav class="dock home-dock is-hidden" aria-label="Sections"><div class="dock-inner"><span class="dock-indicator" aria-hidden="true"></span>
    ${[['#about', 'About'], ['#work', 'Work'], ['#board', 'Board'], ['#toolkit', 'Toolkit'], ['#path', 'Path'], ['#films', 'Films'], ['#contact', 'Contact']].map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}
  </div></nav>`;

  const ld = { '@context': 'https://schema.org', '@type': 'Person', name: 'Yahia Bulbul', url: site.url, email: `mailto:${site.email}`, jobTitle: 'Cybersecurity Engineering student', affiliation: { '@type': 'CollegeOrUniversity', name: 'University College of Applied Sciences (UCAS)' }, address: { '@type': 'PostalAddress', addressLocality: 'Gaza', addressCountry: 'PS' }, sameAs: [site.github, site.linkedin].filter(Boolean), knowsAbout: ['Cybersecurity', 'DevSecOps', 'Networking', 'Linux', 'Laravel', 'Java'] };
  return page(ctx, {
    title: 'Yahia Bulbul — Cybersecurity Engineering student',
    description: site.description,
    kind: 'home',
    home: true,
    body,
    extraEnd: `${dock}\n<script type="application/ld+json">${JSON.stringify(ld)}</script>`,
  });
}

function boardSection(ctx) {
  const B = C.board;
  const notes = B.notes.map((n) => {
    const kindCls = n.kind === 'case' ? 'is-case' : n.kind === 'yellow' ? 'is-yellow' : n.kind === 'blue' ? 'is-blue' : '';
    const style = `--r:${n.r}deg;--w:${n.w}px;left:${n.x}%;top:${n.y}%`;
    if (n.kind === 'case') {
      const p = projectBySlug[n.slug];
      return `<div class="note ${kindCls}" data-id="${n.id}" data-x="${n.x}" data-y="${n.y}" style="${style}"><span class="n-kicker">Case file</span><a href="${ctx.url(`@work/${n.slug}/`)}"><span class="n-title">${esc(n.title)}</span></a><span class="n-open">${esc(p.type)}</span></div>`;
    }
    return `<div class="note ${kindCls}" data-id="${n.id}" data-x="${n.x}" data-y="${n.y}" style="${style}"><span class="n-title">${esc(n.title)}</span><span class="n-text">${esc(n.text)}</span></div>`;
  }).join('');
  const byId = Object.fromEntries(B.notes.map((n) => [n.id, n]));
  const threads = B.edges.map(([a, b]) => `${byId[a].title} → ${byId[b].title}`);
  return `<section class="section board-section on-dark" id="board" aria-labelledby="board-h" data-header-theme="dark">
  <div class="wrap">
    <div class="board-intro"><h2 id="board-h" class="display" data-reveal>${reveal(['Everything', 'connects'])}</h2><p class="hand">every project traces back to something I learned — follow the red string</p></div>
    <div class="board-viewport">
      <div class="board" aria-describedby="board-desc">
        <p class="board-title display" aria-hidden="true">Learned<br>it<span class="dot"></span>built<br>it</p>
        <svg class="board-strings" aria-hidden="true"></svg>
        ${notes}
      </div>
    </div>
    <div class="board-tools"><span><span class="hint-mouse">Drag the notes — the string follows.</span><span class="hint-touch">Swipe across the board to follow every thread.</span></span><button type="button" data-board-reset>Tidy the board</button></div>
    <p class="visually-hidden" id="board-desc">An evidence board linking what I learned to what I built: ${esc(threads.join('; '))}.</p>
    <script type="application/json" id="board-edges">${JSON.stringify(B.edges)}</script>
  </div>
</section>`;
}

function ctaBand(ctx) {
  return `<div class="cta-band on-dark">
    <div><h2 id="contact-h" class="display" data-reveal>${reveal(['Have a problem', 'worth solving?'])}</h2></div>
    <div>
      <p>Networks, secure systems or a good breach story — I’m happy to talk.</p>
      <div class="cta-actions">${btn(`mailto:${site.email}`, 'Email me')}${btn(site.linkedin, 'LinkedIn', { ghost: true })}${btn(site.github, 'GitHub', { ghost: true })}</div>
      <p class="cta-mail"><a class="link" href="mailto:${site.email}">${site.email}</a></p>
    </div>
  </div>`;
}

/* ---------- case files ---------- */
function casePage(p, sub, idx) {
  const path = `work/${p.slug}/${sub.slug ? sub.slug + '/' : ''}`;
  const ctx = makeCtx(path);
  const isOverview = !sub.slug;
  const multi = p.pages.length > 1;
  const crumbs = `<nav class="crumbs js-fade" aria-label="Breadcrumb"><a href="${ctx.url('@')}">Portfolio</a><span class="sep">/</span><a href="${ctx.url('@work/')}">Work</a>${isOverview ? '' : `<span class="sep">/</span><a href="${ctx.url(`@work/${p.slug}/`)}">${esc(titleCase(p.title))}</a>`}</nav>`;
  const longTitle = (isOverview ? p.title : sub.title).length > 14;
  const heroTop = isOverview
    ? `<div class="case-top"><div><h1 class="case-title display${longTitle ? ' is-long' : ''}">${reveal([esc(p.title)])}</h1>${p.fullTitle ? `<p class="case-sub js-fade" style="--i:1">${esc(p.fullTitle)}</p>` : ''}</div><div><span class="stamp" aria-label="Status: ${attr(p.stamp)}">${esc(p.stamp)}</span></div></div>
       <p class="case-summary js-fade" style="--i:2">${md(p.summary, ctx)}</p>
       <dl class="case-meta js-fade" style="--i:3">${p.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${md(v, ctx)}</dd></div>`).join('')}</dl>`
    : `<div class="case-top"><div><p class="case-sub js-fade"><a class="link" href="${ctx.url(`@work/${p.slug}/`)}">${esc(titleCase(p.title))}</a></p><h1 class="case-title display${longTitle ? ' is-long' : ''}">${reveal([esc(sub.title)])}</h1></div><div><span class="stamp" aria-label="Status: ${attr(p.stamp)}">${esc(p.stamp)}</span></div></div>
       ${sub.intro ? `<p class="case-summary js-fade" style="--i:2">${md(sub.intro, ctx)}</p>` : ''}`;
  const heroCover = isOverview ? `<div class="case-cover">${cover(p.slug)}</div>` : '';

  // next link
  let next;
  if (multi && idx < p.pages.length - 1) {
    const n = p.pages[idx + 1];
    next = { k: `Next in ${titleCase(p.title)}`, t: n.title || n.nav, href: ctx.url(`@work/${p.slug}/${n.slug}/`) };
  } else {
    const pi = order.indexOf(p.slug);
    const np = projectBySlug[order[(pi + 1) % order.length]];
    next = { k: 'Next case file', t: np.title, href: ctx.url(`@work/${np.slug}/`) };
  }

  const body = `<div class="reading-bar" aria-hidden="true"></div>
<header class="case-hero ${isOverview ? 'has-cover' : 'no-cover'}" data-header-theme="dark">
  <div class="wrap">
    ${crumbs}
    ${heroTop}
    ${heroCover}
  </div>
</header>
<div class="case-body"><div class="wrap">
${sections(sub.sections, ctx)}
</div></div>
<section class="case-next" aria-label="Keep reading"><div class="wrap case-next-grid">
  <a class="next-link" href="${next.href}"><span class="k">${esc(next.k)}</span><span class="t display"><span>${esc(next.t)}</span>${ICON.right}</span></a>
  ${btn(ctx.url('@'), 'Back to portfolio', { ghost: true })}
</div></section>`;

  const dockLinks = multi
    ? p.pages.map((pg, i) => `<a href="${ctx.url(`@work/${p.slug}/${pg.slug ? pg.slug + '/' : ''}`)}"${i === idx ? ' aria-current="page"' : ''}>${esc(pg.nav)}</a>`).join('')
    : `<a href="${ctx.url(`@work/${p.slug}/`)}" aria-current="page">${esc(titleCase(p.title))}</a><a href="${ctx.url('@work/')}">All work</a>`;
  const dock = `<nav class="dock" aria-label="${multi ? `${attr(titleCase(p.title))} pages` : 'Case file'}"><div class="dock-inner"><a class="dock-home" href="${ctx.url('@')}">${ICON.left}<span>Portfolio</span></a><span class="dock-sep" aria-hidden="true"></span>${dockLinks}</div></nav>`;

  const titleText = isOverview ? `${titleCase(p.title)} — case file — Yahia Bulbul` : `${sub.title} — ${titleCase(p.title)} — Yahia Bulbul`;
  const desc = isOverview ? p.summary : (sub.intro || p.summary);
  return { path, html: page(ctx, { title: titleText, description: stripMd(desc), kind: 'case', body, extraEnd: dock }) };
}

const stripMd = (s) => String(s).replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

/* ---------- inner pages ---------- */
function innerHero(ctx, { title, intro, crumbsLabel, aside = '' }) {
  return `<header class="page-hero"><div class="wrap ${aside ? 'page-hero-split' : ''}">
    <div>
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${ctx.url('@')}">Portfolio</a><span class="sep">/</span><span>${esc(crumbsLabel)}</span></nav>
      <h1 class="display" data-reveal>${reveal([esc(title)])}</h1>
      ${intro ? `<p class="intro">${md(intro, ctx)}</p>` : ''}
    </div>
    ${aside}
  </div></header>`;
}

function aboutPage() {
  const ctx = makeCtx('about/');
  const A = C.about;
  const aside = `<div class="about-portrait"><picture><source srcset="${ctx.url('assets/img/portrait.webp')}" type="image/webp"><img src="${ctx.url('assets/img/portrait.jpg')}" alt="Portrait of Yahia Bulbul" width="840" height="1075"></picture></div>`;
  const body = `${innerHero(ctx, { title: 'About', intro: A.intro, crumbsLabel: 'About', aside })}
<div class="case-body"><div class="wrap">
  <section class="case-sec"><h2 class="case-sec-title display" data-reveal><span class="reveal-line"><span>Snapshot</span></span></h2><div class="case-sec-body">${block({ t: 'facts', items: A.facts }, ctx)}</div></section>
  ${sections(A.sections, ctx)}
</div></div>
<section class="section-tight" id="contact"><div class="wrap">${ctaBand(ctx)}</div></section>`;
  return page(ctx, { title: 'About — Yahia Bulbul', description: 'Who Yahia Bulbul is, how he got into cybersecurity, what he builds and how he works.', kind: 'inner', body });
}

function academicsPage() {
  const ctx = makeCtx('academics/');
  const A = C.academics;
  const secs = [
    { title: 'Program', blocks: [{ t: 'facts', items: A.facts }] },
    { title: 'Coursework', wide: true, blocks: [{ t: 'table', head: ['Code', 'Course', 'Focus'], rows: A.courses.map(([c, n, f]) => [c, n, f === 'Course project: NETRIX CHRONOS' ? 'Course project: [NETRIX CHRONOS](@work/netrix-chronos/)' : f]) }] },
    { title: 'Topics studied', blocks: [{ t: 'list', items: A.topics }] },
    { title: 'Coursework projects & labs', blocks: [{ t: 'defs', items: A.work.map((w) => [w.href ? `[${w.title}](${w.href})` : w.title, w.text]) }] },
    { title: 'Beyond the syllabus', blocks: [{ t: 'defs', items: A.beyond }, { t: 'p', text: 'More of the side work lives in the [lab notebook](@lab/).' }] },
  ];
  const body = `${innerHero(ctx, { title: 'Academics', intro: A.intro, crumbsLabel: 'Academics' })}
<div class="case-body"><div class="wrap">${sections(secs, ctx)}</div></div>`;
  return page(ctx, { title: 'Academics — Yahia Bulbul', description: 'Cybersecurity Engineering at University College of Applied Sciences (UCAS), Gaza: coursework, topics, labs and projects.', kind: 'inner', body });
}

function workIndexPage() {
  const ctx = makeCtx('work/');
  const rows = order.map((slug) => {
    const p = projectBySlug[slug];
    return `<a class="index-row" href="${ctx.url(`@work/${slug}/`)}" data-area="${p.area}">
      ${cover(slug, { cls: 'thumb' })}
      <h3>${esc(p.title)}</h3>
      <p class="sum">${md(p.card, ctx)}</p>
      <span class="meta"><span>${esc(p.type)}</span><span>${p.year}</span></span>
    </a>`;
  }).join('');
  const counts = Object.fromEntries(Object.keys(areaLabel).map((a) => [a, projects.filter((p) => p.area === a).length]));
  const body = `${innerHero(ctx, { title: 'Work', intro: 'Every case file in one place: engineering projects, network builds and films. Smaller experiments live in the [lab notebook](@lab/).', crumbsLabel: 'Work' })}
<section class="section-tight" style="padding-top:0"><div class="wrap">
  <div class="filters" role="group" aria-label="Filter case files">
    <button type="button" data-filter="all" aria-pressed="true">All (${projects.length})</button>
    ${Object.entries(areaLabel).map(([a, l]) => `<button type="button" data-filter="${a}" aria-pressed="false">${l} (${counts[a]})</button>`).join('')}
  </div>
  <p class="visually-hidden" id="filter-status" aria-live="polite"></p>
  <div class="index-list">${rows}</div>
</div></section>`;
  return page(ctx, { title: 'Work — Yahia Bulbul', description: 'All case files: LACASA MALL, NETRIX CHRONOS, a dual-stack enterprise network, AERION, NETRIX and more.', kind: 'inner', body });
}

function labPage() {
  const ctx = makeCtx('lab/');
  const L = C.lab;
  const body = `${innerHero(ctx, { title: 'Lab notebook', intro: L.intro, crumbsLabel: 'Lab notebook' })}
<section class="section-tight" style="padding-top:0"><div class="wrap">
  <div class="lab-list">${L.entries.map((e) => `<article class="lab-entry"><p class="ctx">${esc(e.ctx)}</p><h2>${esc(e.title)}</h2>${e.body.map((b) => `<p>${md(b, ctx)}</p>`).join('')}<p class="stack">${esc(e.stack)}</p>${e.shots ? `<div class="lab-shots">${e.shots.map((sh) => `<figure><a href="${attr(ctx.url('@' + sh.src))}"><img src="${attr(ctx.url('@' + sh.src))}" width="${sh.w}" height="${sh.h}" loading="lazy" alt="${attr(sh.caption)}"></a><figcaption>${esc(sh.caption)}</figcaption></figure>`).join('')}</div>` : ''}${e.links ? `<div class="lab-actions">${e.links.map((l, i) => btn(ctx.url(l.href), esc(l.label), { ghost: i > 0 })).join('')}</div>` : ''}</article>`).join('')}</div>
</div></section>`;
  return page(ctx, { title: 'Lab notebook — Yahia Bulbul', description: 'Smaller builds, studies and exercises: sockets, authentication analysis, data processing, Oracle labs and security tooling.', kind: 'inner', body });
}

function colophonPage() {
  const ctx = makeCtx('colophon/');
  const body = `${innerHero(ctx, { title: 'Colophon', intro: C.colophon.intro, crumbsLabel: 'Colophon' })}
<div class="case-body"><div class="wrap">${sections(C.colophon.sections, ctx)}</div></div>`;
  return page(ctx, { title: 'Colophon — Yahia Bulbul', description: 'How this portfolio is designed and built.', kind: 'inner', body });
}

function notFoundPage() {
  // 404 is served from any depth, so links are absolute to the site root.
  const base = new URL(site.url).pathname; // e.g. /portofolio/
  const ctx = { path: '404.html', depth: 0, prefix: base, url: (h) => (h.startsWith('@') ? base + h.slice(1) : h) };
  const body = `<section class="lost"><div class="wrap">
  <h1 class="display">Not found</h1>
  <p>This page isn’t in the case files. It may have moved when the site was rebuilt.</p>
  ${btn(base, 'Back to portfolio')}
</div></section>`;
  return page(ctx, { title: 'Not found — Yahia Bulbul', description: 'Page not found.', kind: 'inner', body });
}

function redirect(to) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title><meta http-equiv="refresh" content="0; url=${to}"><link rel="canonical" href="${site.url}${to}"><meta name="robots" content="noindex"></head><body><p>This page moved: <a href="${to}">continue</a>.</p></body></html>`;
}

/* ---------- write everything ---------- */
const VERSION = {};
async function hashFile(rel) { return createHash('sha1').update(await readFile(join(ROOT, rel))).digest('hex').slice(0, 8); }

async function out(rel, html) {
  const file = rel.endsWith('.html') || rel.endsWith('.xml') || rel.endsWith('.txt') ? join(OUT, rel) : join(OUT, rel, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  return rel;
}

async function main() {
  VERSION.css = await hashFile('assets/css/site.css');
  VERSION.js = await hashFile('assets/js/site.js');
  for (const dir of ['work', 'about', 'academics', 'lab', 'colophon']) await rm(join(OUT, dir), { recursive: true, force: true });

  const written = [];
  written.push(await out('', homePage()));
  written.push(await out('about/', aboutPage()));
  written.push(await out('academics/', academicsPage()));
  written.push(await out('work/', workIndexPage()));
  written.push(await out('lab/', labPage()));
  written.push(await out('colophon/', colophonPage()));
  for (const p of projects) {
    for (let i = 0; i < p.pages.length; i++) {
      const { path, html } = casePage(p, p.pages[i], i);
      written.push(await out(path, html));
    }
  }
  await out('404.html', notFoundPage());
  await out('project-01.html', redirect('work/dual-stack-network/'));
  await out('project-02.html', redirect('work/'));
  const today = new Date().toISOString().slice(0, 10);
  await out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${written.map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
  await out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}sitemap.xml\n`);
  console.log(`Built ${written.length} pages.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
