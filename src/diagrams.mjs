// Explanatory diagrams for case-file pages. Drawn on the light diagram panel.

const INK = '#1c1b19', MUTED = '#57564f', PIN = '#c3291b', PAPER = '#fbfaf6', LINE = 'rgba(28,27,25,.32)';
const svg = (w, h, label, inner) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" class="art">
<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${INK}"/></marker>
<marker id="arr-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${PIN}"/></marker></defs>${inner}</svg>`;
const box = (x, y, w, h, title, sub, opts = {}) => `<g transform="translate(${x} ${y})">
  <rect width="${w}" height="${h}" rx="${opts.r ?? 14}" fill="${opts.fill ?? PAPER}" stroke="${opts.stroke ?? INK}" stroke-width="${opts.sw ?? 2}" ${opts.dash ? `stroke-dasharray="${opts.dash}"` : ''}/>
  <text x="${w / 2}" y="${sub ? h / 2 - 4 : h / 2 + 9}" text-anchor="middle" class="t-disp" font-size="${opts.fs ?? 24}" fill="${opts.color ?? INK}" letter-spacing=".5">${title}</text>
  ${sub ? `<text x="${w / 2}" y="${h / 2 + 22}" text-anchor="middle" font-size="16" fill="${opts.subColor ?? MUTED}" font-style="italic">${sub}</text>` : ''}
</g>`;
const arrow = (d, { red = false, dash = '', both = false, w = 2 } = {}) => `<path d="${d}" fill="none" stroke="${red ? PIN : INK}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''} marker-end="url(#${red ? 'arr-red' : 'arr'})" ${both ? `marker-start="url(#${red ? 'arr-red' : 'arr'})"` : ''}/>`;
const label = (x, y, t, { anchor = 'middle', color = MUTED, size = 16, italic = true } = {}) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color}" ${italic ? 'font-style="italic"' : ''}>${t}</text>`;
const zone = (x, y, w, h, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="none" stroke="${LINE}" stroke-width="1.5" stroke-dasharray="6 7"/><text x="${x + 20}" y="${y + 32}" class="t-disp" font-size="17" fill="${MUTED}" letter-spacing="2">${t}</text>`;

const DIAGRAMS = {
  'lacasa-arch': () => svg(1200, 470, 'Architecture of LACASA MALL', `
    ${zone(20, 20, 760, 430, 'PLATFORM')}
    ${zone(810, 20, 370, 430, 'ON SITE AT THE MALL')}
    ${box(50, 90, 200, 96, 'CUSTOMER APP', 'Flutter')}
    ${box(50, 250, 200, 96, 'STAFF TOOLS', 'web app')}
    <g transform="translate(330 70)">
      <rect width="400" height="300" rx="18" fill="${INK}"/>
      <text x="200" y="48" text-anchor="middle" class="t-disp" font-size="30" fill="#ece8df" letter-spacing="1">LARAVEL API</text>
      <text x="200" y="74" text-anchor="middle" font-size="16" font-style="italic" fill="#b9b3a8">JWT · roles and permissions</text>
      ${[['LEDGER', 'append-only'], ['PAYMENTS', 'idempotent'], ['ACCOUNT LINK', 'customer ↔ Asil'], ['OUTBOX', 'signed sync']].map(([t, s], i) => `<g transform="translate(${24 + (i % 2) * 182} ${100 + Math.floor(i / 2) * 92})"><rect width="170" height="76" rx="12" fill="#2b2722" stroke="rgba(236,232,223,.2)"/><text x="85" y="34" text-anchor="middle" class="t-disp" font-size="20" fill="#ece8df">${t}</text><text x="85" y="58" text-anchor="middle" font-size="15" font-style="italic" fill="#b9b3a8">${s}</text></g>`).join('')}
    </g>
    <g transform="translate(470 392)"><ellipse cx="60" cy="10" rx="60" ry="12" fill="${PAPER}" stroke="${INK}" stroke-width="2"/><path d="M0 10v36c0 7 27 12 60 12s60-5 60-12V10" fill="${PAPER}" stroke="${INK}" stroke-width="2"/><text x="60" y="44" text-anchor="middle" class="t-disp" font-size="18" fill="${INK}">MYSQL</text></g>
    ${arrow('M252 138 H326')}${arrow('M252 298 H326')}
    ${arrow('M530 372 V388', { w: 2 })}
    ${box(860, 90, 270, 110, 'INTEGRATION', 'local service')}
    ${box(860, 280, 270, 110, 'ASIL', 'the mall’s accounting system', { fill: '#f2d35a' })}
    ${arrow('M734 200 C 790 200 800 150 856 150', { red: true, dash: '8 6', w: 2.4 })}
    ${label(796, 128, 'HMAC-signed', { color: PIN })}
    ${arrow('M995 204 V276', { both: true })}
    ${label(1010, 246, 'source of truth for balances', { anchor: 'start' })}
  `),

  'lacasa-sync': () => svg(1200, 440, 'How a change reaches Asil through the outbox', `
    <rect x="20" y="30" width="1160" height="170" rx="20" fill="none" stroke="${LINE}" stroke-dasharray="6 7"/>
    <text x="44" y="62" class="t-disp" font-size="17" fill="${MUTED}" letter-spacing="2">PLATFORM</text>
    <rect x="20" y="240" width="1160" height="170" rx="20" fill="none" stroke="${LINE}" stroke-dasharray="6 7"/>
    <text x="44" y="272" class="t-disp" font-size="17" fill="${MUTED}" letter-spacing="2">ON SITE</text>
    ${box(50, 86, 200, 92, 'PAYMENT', 'idempotency key')}
    <g transform="translate(300 76)"><rect x="-8" y="-8" width="346" height="128" rx="18" fill="none" stroke="${PIN}" stroke-width="2" stroke-dasharray="5 5"/><rect width="330" height="112" rx="14" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
      <text x="165" y="34" text-anchor="middle" class="t-disp" font-size="20" fill="${INK}">ONE DB TRANSACTION</text>
      <text x="165" y="64" text-anchor="middle" font-size="17" fill="${INK}">ledger entry</text>
      <text x="165" y="90" text-anchor="middle" font-size="17" fill="${INK}">+ outbox message</text></g>
    ${box(690, 86, 200, 92, 'OUTBOX', 'kept until delivered')}
    ${box(940, 86, 210, 92, 'WORKER', 'signs with HMAC')}
    ${arrow('M252 132 H290')}${arrow('M646 132 H684')}${arrow('M892 132 H934')}
    ${box(940, 296, 210, 92, 'VERIFY', 'check the signature')}
    ${box(690, 296, 200, 92, 'ASIL', 'books updated', { fill: '#f2d35a' })}
    ${arrow('M1045 182 V290', { red: true, dash: '8 6', w: 2.4 })}
    ${label(1058, 244, 'signed message', { anchor: 'start', color: PIN })}
    ${arrow('M936 342 H896')}
    ${arrow('M790 292 V186', { dash: '4 5' })}
    ${label(778, 244, 'acknowledged', { anchor: 'end' })}
  `),

  'chronos-timeline': () => {
    const xs = [110, 270, 430, 590, 750, 910];
    return svg(1200, 400, 'Configuration snapshots over time, with the change that introduced a risk', `
      <line x1="60" y1="250" x2="1000" y2="250" stroke="${INK}" stroke-width="2"/>
      ${xs.map((x, i) => `<g transform="translate(${x} 250)">
        <circle r="9" fill="${i >= 3 ? PIN : PAPER}" stroke="${i >= 3 ? PIN : INK}" stroke-width="2"/>
        <g transform="translate(-44 -150)"><rect width="88" height="104" rx="10" fill="${PAPER}" stroke="${i === 3 ? PIN : INK}" stroke-width="${i === 3 ? 3 : 2}"/>${[0, 1, 2, 3].map((k) => `<rect x="14" y="${20 + k * 18}" width="${[58, 40, 50, 32][k]}" height="7" rx="3.5" fill="${i === 3 && k === 2 ? PIN : 'rgba(28,27,25,.35)'}"/>`).join('')}</g>
        <text y="44" text-anchor="middle" font-size="17" fill="${MUTED}">snapshot ${i + 1}</text>
      </g>`).join('')}
      <rect x="510" y="66" width="160" height="34" rx="17" fill="${PIN}"/>
      <text x="590" y="89" text-anchor="middle" class="t-disp" font-size="17" fill="#fff" letter-spacing="1.5">CHANGE INTRODUCED</text>
      ${arrow('M520 316 C 470 350 390 350 350 316', { red: true })}
      ${label(436, 372, 'diff: snapshot 3 → 4', { color: PIN })}
      <line x1="590" y1="300" x2="1000" y2="300" stroke="${PIN}" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      ${label(795, 330, 'exposure exists from here on', { color: PIN })}
      <g transform="translate(1030 100)"><rect width="140" height="104" rx="10" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="7 6"/>
        <text x="70" y="44" text-anchor="middle" class="t-disp" font-size="19" fill="${INK}">PROPOSED</text>
        <text x="70" y="70" text-anchor="middle" font-size="16" font-style="italic" fill="${MUTED}">simulated first</text></g>
      ${arrow('M1010 250 H1080 V210', { dash: '5 5' })}
    `);
  },

  'aerion-map': () => svg(1200, 420, 'AERION modules in the order they were completed', `
    <rect x="20" y="40" width="560" height="340" rx="22" fill="none" stroke="${LINE}" stroke-dasharray="6 7"/>
    <text x="44" y="74" class="t-disp" font-size="17" fill="${MUTED}" letter-spacing="2">COMPLETED FIRST</text>
    ${[['IDENTITY', 50, 100], ['USER MGMT', 310, 100], ['AIRLINE', 50, 196], ['AIRPORT', 310, 196], ['AIRCRAFT', 180, 292]].map(([t, x, y]) => box(x, y, 220, 72, t, '', { fs: 24 })).join('')}
    ${arrow('M584 210 H648')}
    ${box(654, 164, 150, 92, 'FLIGHT', 'phase 12', { fill: INK, color: '#ece8df', subColor: '#b9b3a8' })}
    ${arrow('M808 210 H868')}
    ${box(874, 164, 150, 92, 'CREW', 'phase 13', { fill: INK, color: '#ece8df', subColor: '#b9b3a8' })}
    ${arrow('M1028 210 H1062', { dash: '5 5' })}
    ${box(1066, 164, 116, 92, 'NEXT', 'phase 14', { dash: '7 6', fill: 'none' })}
  `),

  'metras-arch': () => svg(1200, 400, 'Designed services for METRAS', `
    <rect x="200" y="20" width="980" height="360" rx="22" fill="none" stroke="${LINE}" stroke-dasharray="6 7"/>
    <text x="224" y="54" class="t-disp" font-size="17" fill="${MUTED}" letter-spacing="2">DOCKER COMPOSE</text>
    ${box(20, 160, 150, 84, 'ARABIC TEXT', 'messages in', { fill: '#f2d35a' })}
    ${box(250, 160, 190, 84, 'NEXT.JS', 'front end')}
    ${box(520, 150, 220, 104, 'FASTAPI', 'backend API', { fill: INK, color: '#ece8df', subColor: '#b9b3a8' })}
    ${box(830, 80, 300, 96, 'ARABERT NLP', 'dialects, impersonation')}
    ${box(830, 240, 300, 96, 'POSTGRESQL', 'schema and findings')}
    ${arrow('M172 202 H244')}${arrow('M442 202 H514', { both: true })}
    ${arrow('M742 184 C 790 184 790 128 826 128', { both: true })}
    ${arrow('M742 222 C 790 222 790 288 826 288', { both: true })}
  `),
};

export function diagram(id) {
  const fn = DIAGRAMS[id];
  if (!fn) throw new Error(`Unknown diagram ${id}`);
  return fn();
}
