// Cover illustrations, drawn in SVG. Each is 1600 x 1000 and crops gracefully
// (key content sits inside x 300-1300, y 100-900). `u` keeps ids unique per page.

const wrap = (inner, { bg, u, label }) => `<svg class="art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect width="1600" height="1000" fill="${bg}"/>${inner}</svg>`;

/* ---------- LACASA MALL: two phones, light + dark ---------- */
function lacasa(u) {
  const Y = '#FCDB04', C = '#101010', L = '#F5F5F7';
  const product = (x, y, price, tint) => `
    <g transform="translate(${x} ${y})">
      <rect width="132" height="168" rx="16" fill="#fff"/>
      <rect x="10" y="10" width="112" height="84" rx="10" fill="${tint}"/>
      <circle cx="66" cy="52" r="22" fill="#fff" opacity=".55"/>
      <rect x="44" y="108" width="78" height="9" rx="4.5" fill="#d9d9de"/>
      <rect x="70" y="124" width="52" height="8" rx="4" fill="#e6e6ea"/>
      <text x="122" y="156" text-anchor="end" class="t-ar" font-size="17" font-weight="700" fill="${C}">₪ ${price}</text>
      <circle cx="22" cy="150" r="12" fill="${Y}"/><path d="M17 150h10M22 145v10" stroke="${C}" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
  const navItem = (x, label, on) => `
    <g transform="translate(${x} 0)">
      <rect x="-18" y="-24" width="36" height="20" rx="6" fill="${on ? C : 'none'}" stroke="${on ? 'none' : '#9a9aa3'}" stroke-width="2"/>
      <text y="18" text-anchor="middle" class="t-ar" font-size="13" font-weight="${on ? 700 : 400}" fill="${on ? C : '#7b7b84'}">${label}</text>
    </g>`;
  return `
  <defs>
    <radialGradient id="lc-glow-${u}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${Y}" stop-opacity=".42"/><stop offset="1" stop-color="${Y}" stop-opacity="0"/></radialGradient>
    <clipPath id="lc-front-${u}"><rect width="350" height="720" rx="48"/></clipPath>
    <clipPath id="lc-back-${u}"><rect width="330" height="680" rx="46"/></clipPath>
  </defs>
  <circle cx="860" cy="520" r="520" fill="url(#lc-glow-${u})"/>
  <g transform="translate(330 70)"><text class="t-disp" font-size="250" fill="#1d1d1d" letter-spacing="2">LACASA</text></g>
  <!-- back phone: dark theme wallet -->
  <g transform="translate(500 190) rotate(-9)">
    <rect x="-10" y="-10" width="350" height="700" rx="54" fill="#2a2a2a"/>
    <g clip-path="url(#lc-back-${u})">
      <rect width="330" height="680" fill="${C}"/>
      <text x="300" y="86" text-anchor="end" class="t-ar" font-size="26" font-weight="700" fill="#f5f5f7">المحفظة</text>
      <rect x="26" y="112" width="278" height="150" rx="22" fill="${Y}"/>
      <text x="282" y="160" text-anchor="end" class="t-ar" font-size="16" fill="${C}" opacity=".7">الرصيد</text>
      <text x="282" y="222" text-anchor="end" class="t-ar" font-size="40" font-weight="700" fill="${C}">₪ 240.00</text>
      ${[0, 1, 2, 3, 4].map((i) => `<g transform="translate(26 ${300 + i * 66})"><rect width="278" height="54" rx="14" fill="#1c1c1c"/><rect x="200" y="14" width="62" height="9" rx="4.5" fill="#3a3a3a"/><rect x="170" y="31" width="92" height="8" rx="4" fill="#2f2f2f"/><rect x="18" y="20" width="58" height="12" rx="6" fill="${i === 1 ? '#5b2b25' : '#24391f'}"/></g>`).join('')}
    </g>
  </g>
  <!-- front phone: light theme home -->
  <g transform="translate(830 120)">
    <rect x="-12" y="-12" width="374" height="744" rx="60" fill="#0b0b0b"/>
    <g clip-path="url(#lc-front-${u})">
      <rect width="350" height="720" fill="${L}"/>
      <rect width="350" height="150" fill="${Y}"/>
      <text x="322" y="78" text-anchor="end" class="t-disp" font-size="34" fill="${C}" letter-spacing="1">LACASA</text>
      <g transform="translate(38 58)"><path d="M0 4h6l6 22h20l5-16H9" fill="none" stroke="${C}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="14" cy="33" r="3" fill="${C}"/><circle cx="29" cy="33" r="3" fill="${C}"/></g>
      <rect x="22" y="102" width="306" height="36" rx="18" fill="#fff"/>
      <text x="300" y="126" text-anchor="end" class="t-ar" font-size="14" fill="#8a8a93">ابحث عن منتج</text>
      <circle cx="46" cy="120" r="7" fill="none" stroke="#8a8a93" stroke-width="2"/>
      <g transform="translate(0 168)">
        <rect x="262" width="66" height="32" rx="16" fill="${C}"/><text x="295" y="21" text-anchor="middle" class="t-ar" font-size="14" font-weight="700" fill="${Y}">الكل</text>
        <rect x="178" width="74" height="32" rx="16" fill="#fff" stroke="#e2e2e6"/><rect x="194" y="12" width="42" height="8" rx="4" fill="#cfcfd5"/>
        <rect x="94" width="74" height="32" rx="16" fill="#fff" stroke="#e2e2e6"/><rect x="110" y="12" width="42" height="8" rx="4" fill="#cfcfd5"/>
        <rect x="10" width="74" height="32" rx="16" fill="#fff" stroke="#e2e2e6"/><rect x="26" y="12" width="42" height="8" rx="4" fill="#cfcfd5"/>
      </g>
      ${product(196, 220, '12.50', '#f7e7a0')}${product(22, 220, '7.00', '#d9e6f2')}
      ${product(196, 404, '18.00', '#e9dccf')}${product(22, 404, '4.50', '#dfe9d6')}
      <rect y="630" width="350" height="90" fill="#fff"/><rect y="630" width="350" height="1" fill="#e6e6ea"/>
      <g transform="translate(0 672)">${navItem(300, 'الرئيسية', true)}${navItem(214, 'الأقسام')}${navItem(130, 'السلة')}${navItem(50, 'المحفظة')}</g>
    </g>
  </g>`;
}

/* ---------- NETRIX CHRONOS: snapshots on a timeline ---------- */
function chronos(u) {
  const xs = [230, 420, 610, 800, 990, 1180, 1370];
  const nodes = [[540, 230], [800, 135], [1060, 230], [660, 410], [940, 410]];
  const links = [[0, 1], [1, 2], [0, 3], [2, 4], [3, 4], [1, 3]];
  return `
  <defs>
    <radialGradient id="ch-glow-${u}" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#e0823a" stop-opacity=".24"/><stop offset="1" stop-color="#e0823a" stop-opacity="0"/></radialGradient>
    <linearGradient id="ch-fade-${u}" x1="0" x2="1"><stop offset="0" stop-color="#ece8df" stop-opacity="0"/><stop offset=".1" stop-color="#ece8df" stop-opacity=".55"/><stop offset=".9" stop-color="#ece8df" stop-opacity=".55"/><stop offset="1" stop-color="#ece8df" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#ch-glow-${u})"/>
  ${links.map(([a, b], i) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" stroke="${i === 5 ? '#e2543f' : 'rgba(236,232,223,.42)'}" stroke-width="${i === 5 ? 7 : 3.5}" ${i === 5 ? 'class="flow"' : ''}/>`).join('')}
  ${nodes.map(([x, y], i) => `<g transform="translate(${x} ${y})"><rect x="-48" y="-34" width="96" height="68" rx="14" fill="#2b2722" stroke="${i === 1 || i === 3 ? '#e2543f' : 'rgba(236,232,223,.55)'}" stroke-width="3.5"/><rect x="-26" y="-6" width="52" height="12" rx="6" fill="rgba(236,232,223,.6)"/></g>`).join('')}
  <text x="800" y="512" text-anchor="middle" class="t-mono" font-size="30" fill="rgba(236,232,223,.62)">a path that should not exist</text>
  <line x1="120" y1="790" x2="1480" y2="790" stroke="url(#ch-fade-${u})" stroke-width="3"/>
  ${Array.from({ length: 69 }, (_, i) => 140 + i * 20).map((x, i) => `<line x1="${x}" y1="${i % 5 ? 780 : 770}" x2="${x}" y2="790" stroke="rgba(236,232,223,.3)" stroke-width="2"/>`).join('')}
  ${xs.map((x, i) => `<g transform="translate(${x} 790)">
      <line y1="-32" y2="0" stroke="${i === 3 ? '#e2543f' : 'rgba(236,232,223,.5)'}" stroke-width="3"/>
      <g transform="translate(-50 -166)"><rect width="100" height="128" rx="12" fill="${i === 3 ? '#3a1f1a' : '#2b2722'}" stroke="${i === 3 ? '#e2543f' : 'rgba(236,232,223,.4)'}" stroke-width="3"/>${[0, 1, 2, 3].map((k) => `<rect x="18" y="${24 + k * 24}" width="${[64, 44, 56, 34][k]}" height="9" rx="4.5" fill="${i === 3 && k === 2 ? '#e2543f' : 'rgba(236,232,223,.48)'}"/>`).join('')}</g>
      <text y="60" text-anchor="middle" class="t-mono" font-size="30" fill="${i === 3 ? '#e2543f' : 'rgba(236,232,223,.65)'}">v${11 + i}</text>
    </g>`).join('')}
  <g transform="translate(800 560)">
    <rect x="-200" y="-8" width="400" height="70" rx="35" fill="#e2543f"/>
    <text y="40" text-anchor="middle" class="t-disp" font-size="36" fill="#1e1b18" letter-spacing="3">RISK INTRODUCED</text>
  </g>
  <line x1="800" y1="630" x2="800" y2="618" stroke="#e2543f" stroke-width="3"/>
  <g class="anim-pause" style="--scan: 1140px; animation: scan 7s cubic-bezier(.65,0,.35,1) infinite alternate;">
    <g transform="translate(230 0)">
      <line y1="660" y2="900" stroke="#e0823a" stroke-width="4"/>
      <circle cy="790" r="15" fill="#e0823a"/><circle cy="790" r="30" fill="#e0823a" opacity=".2"/>
    </g>
  </g>`;
}

/* ---------- Dual-stack network: schematic of the real topology ---------- */
function dualstack(u) {
  const R = { R1: [690, 320], R2: [910, 320], R3: [690, 680], R4: [910, 680] };
  const S = { SW11: [535, 380], SW12: [535, 620], SW21: [1065, 380], SW22: [1065, 620] };
  const leftAcc = Array.from({ length: 6 }, (_, i) => [290, 205 + i * 118]);
  const rightAcc = Array.from({ length: 6 }, (_, i) => [1310, 205 + i * 118]);
  const zig = (a, b) => { const [x1, y1] = a, [x2, y2] = b; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; const dx = x2 - x1, dy = y2 - y1; const len = Math.hypot(dx, dy); const nx = -dy / len * 12, ny = dx / len * 12; return `M${x1} ${y1} L${mx - dx * 0.04 + nx} ${my - dy * 0.04 + ny} L${mx + dx * 0.04 - nx} ${my + dy * 0.04 - ny} L${x2} ${y2}`; };
  const line = (a, b, attrs) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" ${attrs}/>`;
  const packet = (d, dur, delay, col = '#c3291b') => `<circle class="packet" r="10" fill="${col}"><animateMotion dur="${dur}s" begin="${delay}s" repeatCount="indefinite" path="${d}"/></circle>`;
  let s = `
  <defs><pattern id="ds-grid-${u}" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(28,27,25,.06)" stroke-width="1"/></pattern></defs>
  <rect width="1600" height="1000" fill="url(#ds-grid-${u})"/>
  <rect x="130" y="140" width="320" height="740" rx="30" fill="#c9e6ea"/>
  <rect x="1150" y="140" width="320" height="740" rx="30" fill="#f1e49e"/>
  <text x="290" y="118" text-anchor="middle" class="t-disp" font-size="36" fill="#1c1b19" letter-spacing="2">VLAN 11–16</text>
  <text x="1310" y="118" text-anchor="middle" class="t-disp" font-size="36" fill="#1c1b19" letter-spacing="2">VLAN 21–26</text>`;
  leftAcc.forEach((p) => { s += line(p, S.SW11, 'stroke="rgba(28,27,25,.3)" stroke-width="2" stroke-dasharray="8 7"') + line(p, S.SW12, 'stroke="rgba(28,27,25,.3)" stroke-width="2" stroke-dasharray="8 7"'); });
  rightAcc.forEach((p) => { s += line(p, S.SW21, 'stroke="rgba(28,27,25,.3)" stroke-width="2" stroke-dasharray="8 7"') + line(p, S.SW22, 'stroke="rgba(28,27,25,.3)" stroke-width="2" stroke-dasharray="8 7"'); });
  [['SW11', 'R1'], ['SW11', 'R3'], ['SW12', 'R1'], ['SW12', 'R3'], ['SW21', 'R2'], ['SW21', 'R4'], ['SW22', 'R2'], ['SW22', 'R4']].forEach(([a, b]) => { s += line(S[a], R[b], 'stroke="#1c1b19" stroke-width="3"'); });
  s += line(R.R1, R.R4, 'stroke="#1c1b19" stroke-width="3" stroke-dasharray="12 9"') + line(R.R2, R.R3, 'stroke="#1c1b19" stroke-width="3" stroke-dasharray="12 9"');
  [['R1', 'R2'], ['R1', 'R3'], ['R2', 'R4'], ['R3', 'R4']].forEach(([a, b]) => { s += `<path d="${zig(R[a], R[b])}" fill="none" stroke="#c3291b" stroke-width="4.5" stroke-linejoin="round"/>`; });
  [...leftAcc, ...rightAcc].forEach(([x, y], i) => { s += `<g transform="translate(${x} ${y})"><rect x="-74" y="-30" width="148" height="60" rx="11" fill="#fbfaf6" stroke="#1c1b19" stroke-width="2.6"/>${[0, 1, 2, 3, 4].map((k) => `<rect x="${-54 + k * 22}" y="-6" width="14" height="12" rx="2.5" fill="#1c1b19" opacity=".75"/>`).join('')}<text x="${i < 6 ? -92 : 92}" y="10" text-anchor="${i < 6 ? 'end' : 'start'}" class="t-mono" font-size="26" fill="#1c1b19">${i < 6 ? 11 + i : 21 + i - 6}</text></g>`; });
  Object.entries(S).forEach(([n, [x, y]]) => { s += `<g transform="translate(${x} ${y})"><rect x="-46" y="-46" width="92" height="92" rx="16" fill="#2c6b77"/><path d="M-20 0h40M0-20v40M-14-14l28 28M14-14l-28 28" stroke="#fbfaf6" stroke-width="3.2" stroke-linecap="round"/><text y="${n.endsWith('1') ? -64 : 86}" text-anchor="middle" class="t-disp" font-size="32" fill="#1c1b19">${n}</text></g>`; });
  Object.entries(R).forEach(([n, [x, y]]) => { s += `<g transform="translate(${x} ${y})"><circle r="56" fill="#1c1b19"/><path d="M-26-8h52M-26 8h52" stroke="#fbfaf6" stroke-width="3.6" stroke-linecap="round"/><path d="M16-18l10 10-10 10M-16-2l-10 10 10 10" fill="none" stroke="#fbfaf6" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><text y="${n === 'R1' || n === 'R2' ? -74 : 98}" text-anchor="middle" class="t-disp" font-size="38" fill="#1c1b19">${n}</text></g>`; });
  s += `<rect x="712" y="484" width="176" height="36" rx="8" fill="#eeebe4"/><text x="800" y="510" text-anchor="middle" class="t-mono" font-size="26" fill="#1c1b19" opacity=".75">OSPF area 0</text>`;
  s += packet(`M290 441 L535 380 L690 320 L910 320 L1065 620 L1310 677`, 4.2, 0);
  s += packet(`M1310 323 L1065 380 L910 680 L690 680 L535 620 L290 795`, 4.6, 1.4, '#2c6b77');
  s += packet(`M290 205 L535 620 L690 680 L910 320 L1065 380 L1310 559`, 5, 2.6, '#1c1b19');
  return s;
}

/* ---------- AERION: a departures board ---------- */
function aerion(u) {
  const rows = [['IDENTITY', '—', 'COMPLETE'], ['USER MGMT', '—', 'COMPLETE'], ['AIRLINE', '—', 'COMPLETE'], ['AIRPORT', '—', 'COMPLETE'], ['AIRCRAFT', '—', 'COMPLETE'], ['FLIGHT', '12', 'COMPLETE'], ['CREW', '13', 'COMPLETE'], ['NEXT', '14', 'PLANNED']];
  const amber = '#f2b23a';
  const P = 37;
  const cell = (x, y, n, txt, col, blink) => `<g transform="translate(${x} ${y})">${Array.from({ length: n }, (_, k) => `<rect x="${k * P}" y="-40" width="${P - 4}" height="52" rx="4" fill="#1a1b1d"/><line x1="${k * P}" y1="-14" x2="${k * P + P - 4}" y2="-14" stroke="#0b0b0c" stroke-width="2"/>`).join('')}<text x="7" y="0" class="t-mono${blink ? ' caret' : ''}" font-size="38" fill="${col}" letter-spacing="${(P - 22.8).toFixed(1)}">${txt}</text></g>`;
  return `
  <defs>
    <radialGradient id="ae-sky-${u}" cx="50%" cy="100%" r="80%"><stop offset="0" stop-color="#2a3b52" stop-opacity=".9"/><stop offset="1" stop-color="#0e1116" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#ae-sky-${u})"/>
  <path id="ae-arc-${u}" d="M120 960 Q800 760 1480 960" fill="none" stroke="rgba(242,178,58,.5)" stroke-width="3" stroke-dasharray="12 14"/>
  <g class="packet"><path d="M0 -11 L32 0 L0 11 L6 0 Z M5 -2 L-12 -17 L-5 -17 L15 -2 Z M5 2 L-12 17 L-5 17 L15 2 Z" fill="${amber}"><animateMotion dur="6s" repeatCount="indefinite" rotate="auto"><mpath href="#ae-arc-${u}"/></animateMotion></path></g>
  <g transform="translate(260 120)">
    <rect x="-44" y="-54" width="1168" height="800" rx="30" fill="#0f1012" stroke="rgba(255,255,255,.08)" stroke-width="2"/>
    <text x="0" y="22" class="t-disp" font-size="50" fill="#ece8df" letter-spacing="8">DEPARTURES</text>
    <text x="1080" y="20" text-anchor="end" class="t-mono" font-size="26" fill="rgba(236,232,223,.5)">AERION / MODULES</text>
    <text x="0" y="96" class="t-mono" font-size="22" fill="rgba(236,232,223,.45)" letter-spacing="5">MODULE</text>
    <text x="440" y="96" class="t-mono" font-size="22" fill="rgba(236,232,223,.45)" letter-spacing="5">PHASE</text>
    <text x="640" y="96" class="t-mono" font-size="22" fill="rgba(236,232,223,.45)" letter-spacing="5">STATUS</text>
    ${rows.map(([m, p, st], i) => `${cell(0, 168 + i * 72, 10, m, '#ece8df')}${cell(440, 168 + i * 72, 3, p, '#ece8df')}${cell(640, 168 + i * 72, 11, st, i === 7 ? amber : '#7fd08d', i === 7)}`).join('')}
  </g>`;
}

/* ---------- NETRIX: template -> configs -> policy ---------- */
function netrix(u) {
  const lines = ['hostname {{ name }}', 'interface {{ uplink }}', ' switchport mode trunk', 'ip ssh version 2', 'no ip http server'];
  const dev = (y, ok, i) => `<g transform="translate(880 ${y})">
      <rect width="330" height="176" rx="18" fill="#1f2526" stroke="rgba(236,232,223,.16)" stroke-width="2"/>
      ${[0, 1, 2, 3].map((k) => `<rect x="26" y="${36 + k * 28}" width="${[180, 130, 210, 150][k]}" height="11" rx="5.5" fill="rgba(236,232,223,${k === 2 && !ok ? 0 : .32})"/>`).join('')}
      ${!ok ? `<rect x="26" y="92" width="210" height="11" rx="5.5" fill="#e2543f"/>` : ''}
      <g transform="translate(276 48)"><circle r="28" fill="${ok ? '#2f6b3d' : '#7a2318'}"/>${ok ? '<path d="M-12 0l8 8 15-16" fill="none" stroke="#e8f5e9" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M-9-9l18 18M9-9l-18 18" stroke="#fde8e4" stroke-width="4.4" stroke-linecap="round"/>'}</g>
      <text x="26" y="156" class="t-mono" font-size="24" fill="rgba(236,232,223,.6)">device ${['A', 'B', 'C'][i]}</text>
    </g>`;
  return `
  <defs><radialGradient id="nx-glow-${u}" cx="30%" cy="30%" r="70%"><stop offset="0" stop-color="#3d8c8f" stop-opacity=".28"/><stop offset="1" stop-color="#3d8c8f" stop-opacity="0"/></radialGradient></defs>
  <rect width="1600" height="1000" fill="url(#nx-glow-${u})"/>
  <g transform="translate(200 250)">
    <rect width="580" height="500" rx="26" fill="#232a2b" stroke="rgba(236,232,223,.18)" stroke-width="2"/>
    <text x="36" y="70" class="t-disp" font-size="40" fill="#ece8df" letter-spacing="4">TEMPLATE</text>
    ${lines.map((l, i) => `<text x="36" y="${150 + i * 66}" class="t-mono" font-size="30" fill="rgba(236,232,223,.85)" xml:space="preserve">${l.replace(/{{ (\w+) }}/g, '<tspan fill="#f2b23a">{{ $1 }}</tspan>')}</text>`).join('')}
  </g>
  ${[0, 1, 2].map((i) => `<path d="M790 500 C 830 500 830 ${300 + i * 200} 874 ${300 + i * 200}" fill="none" stroke="rgba(236,232,223,.38)" stroke-width="3" class="flow"/>`).join('')}
  ${dev(212, true, 0)}${dev(412, false, 1)}${dev(612, true, 2)}
  <g transform="translate(1340 470)">
    <path d="M0 -92 L92 -58 V26 C92 92 47 128 0 152 C-47 128 -92 92 -92 26 V-58 Z" fill="#2a3233" stroke="#7fd08d" stroke-width="4"/>
    <path d="M-32 24l21 21 42-48" fill="none" stroke="#7fd08d" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <text y="214" text-anchor="middle" class="t-disp" font-size="36" fill="#ece8df" letter-spacing="4">POLICY</text>
  </g>`;
}

/* ---------- Shelves: a shelf unit with an approval stamp ---------- */
function shelves(u) {
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}" stroke="#1c1b19" stroke-width="2.5"/><rect x="${x + 10}" y="${y + 12}" width="${w * 0.5}" height="8" rx="4" fill="#1c1b19" opacity=".25"/>`;
  const cols = ['#d97a54', '#6d8fb4', '#e6c35a', '#86a86d', '#b48ab0'];
  let bays = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const x = 480 + c * 165, y = 210 + r * 200;
    const n = (r * 4 + c) % 3 + 1;
    for (let k = 0; k < n; k++) bays += box(x + 14 + k * 48, y + 166 - [100, 80, 120][k % 3], 42, [100, 80, 120][k % 3], cols[(r + c + k) % 5]);
  }
  return `
  <defs><pattern id="sh-grain-${u}" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 6h12" stroke="rgba(28,27,25,.05)" stroke-width="1"/></pattern></defs>
  <rect width="1600" height="1000" fill="url(#sh-grain-${u})"/>
  <rect x="460" y="190" width="680" height="640" rx="10" fill="none" stroke="#1c1b19" stroke-width="6"/>
  ${[0, 1, 2].map((r) => `<rect x="460" y="${380 + r * 200}" width="680" height="16" fill="#1c1b19"/>`).join('')}
  ${[1, 2, 3].map((c) => `<rect x="${460 + c * 165}" y="190" width="5" height="640" fill="#1c1b19" opacity=".5"/>`).join('')}
  ${bays}
  <rect x="790" y="400" width="170" height="182" rx="8" fill="none" stroke="#c3291b" stroke-width="4" stroke-dasharray="12 8"/>
  <g transform="translate(985 432)"><rect width="104" height="52" rx="26" fill="#2f6b3d"/><text x="52" y="36" text-anchor="middle" class="t-disp" font-size="30" fill="#fff">+12</text></g>
  <g transform="translate(330 640)"><rect width="96" height="52" rx="26" fill="#a3291c"/><text x="48" y="36" text-anchor="middle" class="t-disp" font-size="30" fill="#fff">−3</text></g>
  <path d="M426 666 C 450 666 460 640 480 640" fill="none" stroke="#a3291c" stroke-width="3"/>
  <g transform="translate(1110 760)"><g class="anim-pause" style="animation: stamp-in 2.6s cubic-bezier(.3,1.45,.5,1) infinite;">
    <rect x="-150" y="-50" width="300" height="100" rx="12" fill="none" stroke="#c3291b" stroke-width="7"/>
    <text y="22" text-anchor="middle" class="t-disp" font-size="58" fill="#c3291b" letter-spacing="5">APPROVED</text>
  </g></g>`;
}

/* ---------- METRAS: reading a dialect phishing message ---------- */
function metras(u) {
  return `
  <defs><radialGradient id="mt-glow-${u}" cx="60%" cy="35%" r="60%"><stop offset="0" stop-color="#c3291b" stop-opacity=".25"/><stop offset="1" stop-color="#c3291b" stop-opacity="0"/></radialGradient></defs>
  <rect width="1600" height="1000" fill="url(#mt-glow-${u})"/>
  <g transform="translate(450 190)">
    <rect width="700" height="420" rx="36" fill="#f5f2ea"/>
    <path d="M640 420 l44 50 l-8 -50 z" fill="#f5f2ea"/>
    <text x="650" y="74" text-anchor="end" class="t-ar" font-size="28" font-weight="700" fill="#57564f">خدمة العملاء</text>
    <text x="650" y="168" text-anchor="end" class="t-ar" font-size="50" fill="#1c1b19" direction="rtl">حسابك <tspan fill="#c3291b" font-weight="700">موقوف</tspan>،</text>
    <text x="650" y="250" text-anchor="end" class="t-ar" font-size="50" fill="#1c1b19" direction="rtl">فعّله <tspan fill="#b5651d" font-weight="700">هلأ</tspan></text>
    <text x="650" y="332" text-anchor="end" class="t-ar" font-size="50" fill="#1c1b19" direction="rtl">من خلال <tspan fill="#2f5fb3" font-weight="700">الرابط</tspan></text>
    <text x="650" y="390" text-anchor="end" class="t-mono" font-size="26" fill="#57564f">•••/verify</text>
  </g>
  <g class="t-hand" font-size="38" fill="#ece8df">
    <text x="1190" y="300">urgency</text><path d="M1180 290 C 1150 300 1140 320 1110 330" fill="none" stroke="#f6b0a4" stroke-width="3.5"/>
    <text x="410" y="430" text-anchor="end">dialect</text><path d="M418 420 C 560 430 680 432 780 432" fill="none" stroke="#f2b23a" stroke-width="3.5"/>
    <text x="410" y="540" text-anchor="end">link</text><path d="M418 530 C 560 532 660 522 760 512" fill="none" stroke="#bdd5ea" stroke-width="3.5"/>
  </g>
  <g transform="translate(450 760)">
    <text y="10" class="t-disp" font-size="34" fill="#ece8df" letter-spacing="5">RISK</text>
    <rect x="110" y="-20" width="590" height="32" rx="16" fill="rgba(236,232,223,.12)"/>
    <rect x="110" y="-20" width="490" height="32" rx="16" fill="#c3291b"/>
  </g>`;
}

/* ---------- Laravel on a phone ---------- */
function android(u) {
  const T = (y, txt, col = '#ece8df') => `<text x="30" y="${y}" class="t-mono" font-size="25" fill="${col}" xml:space="preserve">${txt}</text>`;
  return `
  <defs><clipPath id="an-screen-${u}"><rect width="460" height="840" rx="50"/></clipPath></defs>
  <g transform="translate(940 230) rotate(4)">
    <rect width="400" height="290" rx="22" fill="#fbfaf6" stroke="#1c1b19" stroke-width="3"/>
    <rect width="400" height="60" rx="22" fill="#e6e3db"/><rect y="38" width="400" height="22" fill="#e6e3db"/>
    <circle cx="30" cy="30" r="8" fill="#c3291b"/><circle cx="56" cy="30" r="8" fill="#e6c35a"/><circle cx="82" cy="30" r="8" fill="#86a86d"/>
    <rect x="108" y="13" width="272" height="34" rx="17" fill="#fff"/><text x="126" y="38" class="t-mono" font-size="20" fill="#3a3935">127.0.0.1:8000</text>
    <rect x="36" y="96" width="190" height="24" rx="6" fill="#c3291b" opacity=".85"/>
    <rect x="36" y="142" width="320" height="13" rx="6.5" fill="#d6d3ca"/><rect x="36" y="168" width="270" height="13" rx="6.5" fill="#d6d3ca"/><rect x="36" y="194" width="290" height="13" rx="6.5" fill="#d6d3ca"/>
    <rect x="36" y="228" width="124" height="38" rx="19" fill="#1c1b19"/>
  </g>
  <g transform="translate(380 80)">
    <rect x="-16" y="-16" width="492" height="872" rx="62" fill="#121110"/>
    <g clip-path="url(#an-screen-${u})">
      <rect width="460" height="840" fill="#0f0f0f"/>
      <rect width="460" height="64" fill="#1b1b1b"/><text x="30" y="42" class="t-mono" font-size="24" fill="#9adf9a">Termux</text>
      ${T(126, '~/app $ php artisan serve')}
      ${T(164, '  ✕ permission / lock error', '#f07c6b')}
      ${T(226, '~/app $ php -S 127.0.0.1:8000 \\')}
      ${T(262, '        -t public')}
      ${T(320, 'Development Server', '#9adf9a')}
      ${T(356, '(http://127.0.0.1:8000)', '#9adf9a')}
      ${T(392, 'started', '#9adf9a')}
      ${T(452, '[200] GET /', 'rgba(236,232,223,.6)')}
      ${T(488, '[200] GET /build/app.css', 'rgba(236,232,223,.6)')}
      ${T(550, '~/app $ ')}<rect class="caret" x="152" y="530" width="15" height="27" fill="#ece8df"/>
      <rect y="748" width="460" height="92" fill="#1b1b1b"/>
      ${['ESC', 'CTRL', 'ALT', 'TAB', '-', '/'].map((k, i) => `<text x="${28 + i * 72}" y="802" class="t-mono" font-size="21" fill="rgba(236,232,223,.7)">${k}</text>`).join('')}
    </g>
  </g>`;
}

/* ---------- Films: four frames ---------- */
function films(u) {
  const frames = [['LOG4SHELL', '#e0823a'], ['ETERNALBLUE', '#4678c8'], ['HEARTBLEED', '#c3291b'], ['CRYPTO AG', '#c8aa5a']];
  const perf = (y) => Array.from({ length: 40 }, (_, i) => `<rect x="${10 + i * 40}" y="${y}" width="22" height="14" rx="3" fill="#2a2522"/>`).join('');
  return `
  <defs>${frames.map(([, c], i) => `<radialGradient id="fm-g${i}-${u}" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs>
  ${perf(24)}${perf(962)}
  ${frames.map(([t], i) => {
    const x = 250 + i * 150, y = 170 + i * 120;
    return `<g transform="translate(${x} ${y})"><g class="fan fan-${i}">
      <rect width="720" height="405" rx="14" fill="#0b0a09" stroke="rgba(236,232,223,.16)" stroke-width="2"/>
      <rect width="720" height="405" rx="14" fill="url(#fm-g${i}-${u})"/>
      <rect width="720" height="40" fill="#000"/><rect y="365" width="720" height="40" fill="#000"/>
      <text x="36" y="108" class="t-disp" font-size="58" fill="#ece8df" letter-spacing="3">${t}</text>
      <rect x="200" y="300" width="320" height="10" rx="5" fill="rgba(236,232,223,.85)"/>
      <rect x="250" y="322" width="220" height="10" rx="5" fill="rgba(236,232,223,.5)"/>
    </g></g>`;
  }).join('')}`;
}

/* ---------- SQL injection: pixel art ---------- */
function sqli(u) {
  const P = 20;
  const sprite = (rows, ox, oy, pal) => rows.map((r, y) => [...r].map((ch, x) => (ch === '.' ? '' : `<rect x="${ox + x * P}" y="${oy + y * P}" width="${P}" height="${P}" fill="${pal[ch]}"/>`)).join('')).join('');
  const db = ['..aaaaaa..', '.abbbbbba.', 'abbbbbbbba', 'aabbbbbbaa', 'acaaaaaaca', 'accccccccA', 'aaccccccaa', 'acaaaaaaca', 'accccccccA', 'aaccccccaa', '.aaaaaaaa.'];
  const lock = ['..aaaa....', '.a....a...', '.a....a...', '.a.......', 'bbbbbbbb..', 'bccccccb..', 'bcc..ccb..', 'bccc.ccb..', 'bccccccb..', 'bbbbbbbb..'];
  const pal = { a: '#3b2f5c', b: '#8f7bd6', c: '#5b4b99', A: '#3b2f5c' };
  const lpal = { a: '#f2d35a', b: '#1c1b19', c: '#f2d35a' };
  return `
  <rect x="560" y="60" width="480" height="880" rx="34" fill="#15122a"/>
  <rect x="560" y="60" width="480" height="880" rx="34" fill="none" stroke="#3b2f5c" stroke-width="6"/>
  ${Array.from({ length: 22 }, (_, i) => `<rect x="${600 + (i * 73) % 400}" y="${100 + (i * 131) % 780}" width="${P / 2}" height="${P / 2}" fill="#3b2f5c"/>`).join('')}
  <g shape-rendering="crispEdges">
    <rect x="620" y="160" width="360" height="300" fill="#ece8df"/>
    <rect x="620" y="160" width="360" height="40" fill="#8f7bd6"/>
    <rect x="650" y="240" width="300" height="50" fill="#fff" stroke="#1c1b19" stroke-width="4"/>
    <text x="664" y="274" class="t-mono" font-size="25" font-weight="700" fill="#c3291b">' OR '1'='1</text>
    <rect x="650" y="320" width="300" height="50" fill="#fff" stroke="#1c1b19" stroke-width="4"/>
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${666 + i * 26}" y="337" width="16" height="16" fill="#1c1b19"/>`).join('')}
    <rect x="740" y="396" width="120" height="44" fill="#1c1b19"/><rect x="756" y="410" width="88" height="16" fill="#f2d35a"/>
    ${sprite(db, 700, 560, pal)}
    ${sprite(lock, 870, 600, lpal)}
    <rect x="620" y="840" width="360" height="40" fill="#c3291b"/>
    <text x="800" y="870" text-anchor="middle" class="t-mono" font-size="24" font-weight="700" fill="#fff">SQL INJECTION</text>
  </g>`;
}

const ART = { lacasa: [lacasa, '#101010', 'Illustration: the LACASA MALL app in light and dark themes, right-to-left Arabic interface'],
  chronos: [chronos, '#1c1a17', 'Illustration: configuration snapshots on a timeline, with the change that introduced a risk highlighted'],
  dualstack: [dualstack, '#eeebe4', 'Schematic of the dual-stack network: four core routers in a full mesh, two pairs of distribution switches and twelve access VLANs'],
  aerion: [aerion, '#0e1116', 'Illustration: a departures board listing AERION modules and their status'],
  netrix: [netrix, '#151a1b', 'Illustration: a configuration template generating device configs that are checked against policy'],
  shelves: [shelves, '#e7e1d3', 'Illustration: a shelf unit with stock changes and an approval stamp'],
  metras: [metras, '#191714', 'Illustration: an Arabic dialect phishing message with its suspicious parts highlighted'],
  android: [android, '#d3cfc6', 'Illustration: a phone running Termux with PHP’s built-in server serving a Laravel app'],
  films: [films, '#0d0b0a', 'Illustration: four film frames titled Log4Shell, EternalBlue, Heartbleed and Crypto AG'],
  sqli: [sqli, '#241f3d', 'Illustration: a pixel-art login form with a SQL injection payload in the username field'] };

let counter = 0;
export function coverArt(id) {
  const [fn, bg, label] = ART[id];
  const u = (counter++).toString(36);
  return wrap(fn(u), { bg, u, label });
}
export const coverBg = (id) => ART[id][1];
