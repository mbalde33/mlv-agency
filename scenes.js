/**
 * MLV Agency — Illustrations vectorielles (SVG)
 * Scènes dessinées en code pour remplacer les photos en attendant les vraies.
 * Pour utiliser une vraie photo : ajoutez photo: 'img/villa.jpg' au bien dans
 * js/catalog.js, elle s'affichera à la place de l'illustration.
 */
(function () {
  'use strict';
  window.MLV = window.MLV || {};

  /* ---------- Éléments réutilisables ---------- */
  function palm(x, baseY, h, s = 1) {
    const tx = x + 6 * s, ty = baseY - h;
    const trunk = `<path d="M${x} ${baseY} Q${x + 12 * s} ${baseY - h / 2} ${tx} ${ty}" stroke="#7a5532" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`;
    const dirs = [[-36, 8], [-30, -12], [-6, -22], [22, -16], [36, 6], [12, 14]];
    const leaves = dirs.map(([dx, dy]) => {
      const ex = tx + dx * s, ey = ty + dy * s;
      const mx = (tx + ex) / 2, my = (ty + ey) / 2;
      const nx = -(ey - ty) * 0.22, ny = (ex - tx) * 0.22;
      return `<path d="M${tx} ${ty} Q${mx + nx} ${my + ny - 6 * s} ${ex} ${ey} Q${mx - nx} ${my - ny + 2 * s} ${tx} ${ty}Z" fill="#2f8f5b"/>`;
    }).join('');
    return trunk + leaves + `<circle cx="${tx}" cy="${ty + 2 * s}" r="${3 * s}" fill="#6b4a2b"/>`;
  }

  function waves(x0, x1, y, n, gap, color = '#ffffff', op = 0.45) {
    let out = '';
    for (let i = 0; i < n; i++) {
      const yy = y + i * gap;
      const off = (i % 2) * 18;
      for (let x = x0 + off; x < x1; x += 70) {
        out += `<path d="M${x} ${yy} q8 -4 16 0 t16 0" stroke="${color}" stroke-opacity="${op}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
      }
    }
    return out;
  }

  function defs(uid, sky = ['#9fd8f6', '#eaf7ff'], sea = ['#4cc9f0', '#0284c7']) {
    return `<defs>
      <linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
      <linearGradient id="${uid}-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sea[0]}"/><stop offset="1" stop-color="${sea[1]}"/></linearGradient>
    </defs>`;
  }

  function sun(cx, cy, r) {
    return `<circle cx="${cx}" cy="${cy}" r="${r * 1.8}" fill="#fff3c4" opacity="0.45"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe08a"/>`;
  }

  function colonialHouse(x, y, w, h, wall, trim, door = true) {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${wall}"/>`;
    s += `<rect x="${x - 5}" y="${y - 8}" width="${w + 10}" height="9" fill="${trim}"/>`;
    const cols = Math.max(2, Math.floor(w / 46));
    const step = w / cols;
    for (let i = 0; i < cols; i++) {
      const wx = x + step * i + step / 2 - 10;
      s += `<rect x="${wx}" y="${y + 18}" width="20" height="34" rx="2" fill="#2f6f8f"/>`;
      s += `<rect x="${wx + 9}" y="${y + 18}" width="2" height="34" fill="${wall}" opacity="0.6"/>`;
    }
    s += `<rect x="${x + 8}" y="${y + 56}" width="${w - 16}" height="4" fill="#7a4a2a"/>`;
    for (let rx = x + 10; rx < x + w - 8; rx += 6) s += `<rect x="${rx}" y="${y + 60}" width="1.6" height="11" fill="#7a4a2a"/>`;
    if (door) {
      const dx = x + w / 2 - 14, dy = y + h;
      s += `<path d="M${dx} ${dy} V${dy - 34} A14 14 0 0 1 ${dx + 28} ${dy - 34} V${dy}Z" fill="#5b3a24"/>`;
    }
    return s;
  }

  function bougainvillea(points) {
    return points.map(([x, y, r]) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="#e8559a"/><circle cx="${x + r * 0.7}" cy="${y + r * 0.5}" r="${r * 0.55}" fill="#3f8f5a"/>`).join('');
  }

  /* ---------- Scènes des biens (400 × 240) ---------- */
  const SCENES = {
    colonial(uid) {
      return defs(uid, ['#a9defa', '#f1f9ff']) + `<rect width="400" height="240" fill="url(#${uid}-sky)"/>` + sun(340, 46, 18) +
        colonialHouse(18, 78, 150, 132, '#f6c667', '#e3a03c') +
        colonialHouse(176, 100, 116, 110, '#f08a7e', '#d76a5c') +
        colonialHouse(300, 86, 112, 124, '#8fd3c9', '#58b0a3') +
        bougainvillea([[160, 82, 9], [170, 98, 7], [165, 116, 8], [172, 134, 6], [292, 104, 7], [298, 120, 6]]) +
        `<rect x="0" y="210" width="400" height="30" fill="#ead9bd"/><rect x="0" y="210" width="400" height="3" fill="#d9c39f"/>`;
    },

    tower(uid) {
      let floors = '';
      for (let y = 30; y < 186; y += 13) {
        floors += `<rect x="198" y="${y + 3}" width="76" height="7" fill="#7cc3e8" opacity="0.75"/><rect x="190" y="${y}" width="92" height="3" fill="#a9c7da"/>`;
      }
      let floors2 = '';
      for (let y = 82; y < 186; y += 13) floors2 += `<rect x="300" y="${y}" width="62" height="3" fill="#b7d3e3"/>`;
      return defs(uid) + `<rect width="400" height="240" fill="url(#${uid}-sky)"/>` + sun(80, 50, 20) +
        `<rect y="140" width="400" height="100" fill="url(#${uid}-sea)"/>` + waves(0, 400, 158, 3, 12) +
        `<rect x="300" y="78" width="62" height="114" fill="#e6f1f8"/>${floors2}` +
        `<rect x="190" y="22" width="92" height="170" fill="#f6fafd"/><rect x="262" y="22" width="20" height="170" fill="#dbe9f2"/>${floors}` +
        `<path d="M0 204 Q200 186 400 204 V240 H0Z" fill="#f3e3c3"/>` + palm(70, 214, 92, 1.1) + palm(118, 216, 70, 0.85);
    },

    hills(uid) {
      let dots = '';
      [[30, 128], [52, 122], [74, 132], [300, 118], [322, 126], [346, 114], [368, 124], [250, 132]].forEach(([x, y], i) => {
        dots += `<rect x="${x}" y="${y}" width="10" height="7" fill="${i % 2 ? '#e9f1f2' : '#c8735a'}"/>`;
      });
      return defs(uid, ['#b5e2f8', '#f0f9ff']) + `<rect width="400" height="240" fill="url(#${uid}-sky)"/>` +
        `<path d="M0 118 L60 78 L118 104 L190 58 L262 98 L330 66 L400 92 V240 H0Z" fill="#9cc9d9"/>` +
        `<path d="M0 150 Q100 108 200 138 T400 128 V240 H0Z" fill="#5fa88f"/>` + dots +
        `<rect x="104" y="118" width="196" height="9" fill="#e2edf3"/><rect x="116" y="126" width="172" height="54" fill="#ffffff"/>` +
        `<rect x="126" y="136" width="152" height="32" fill="#6fb7da"/><rect x="200" y="136" width="3" height="32" fill="#ffffff"/>` +
        `<rect x="0" y="180" width="400" height="60" fill="#efe6d6"/>` +
        `<rect x="54" y="190" width="292" height="36" rx="3" fill="#22c3e6"/>` + waves(70, 330, 202, 2, 10, '#ffffff', 0.55) +
        `<rect x="20" y="196" width="24" height="5" rx="2" fill="#ffffff"/><rect x="356" y="196" width="24" height="5" rx="2" fill="#ffffff"/>`;
    },

    loft(uid) {
      let houses = '';
      const colors = ['#c8735a', '#e39b6c', '#f2c46d', '#e8e1d5', '#b85c48'];
      for (let row = 0; row < 4; row++) {
        for (let i = 0; i < 12; i++) {
          const x = i * 34 + (row % 2) * 16 - 10;
          const y = 70 + row * 18 + Math.abs(6 - i) * 3;
          houses += `<rect x="${x}" y="${y}" width="22" height="14" fill="${colors[(i + row) % colors.length]}"/>`;
        }
      }
      return defs(uid, ['#a9defa', '#eef8ff']) + `<rect width="400" height="240" fill="url(#${uid}-sky)"/>` + sun(330, 40, 16) +
        `<path d="M0 90 Q120 40 240 70 T400 60 V240 H0Z" fill="#7fbf9e"/>` + houses +
        `<rect x="0" y="172" width="400" height="68" fill="#eef3f6"/>` +
        `<rect x="206" y="92" width="170" height="86" fill="#2f4858"/><rect x="216" y="102" width="70" height="66" fill="#9fd6f0"/><rect x="294" y="102" width="70" height="66" fill="#9fd6f0"/>` +
        `<ellipse cx="108" cy="198" rx="64" ry="17" fill="#2cc6e0" stroke="#ffffff" stroke-width="5"/>` +
        `<rect x="20" y="160" width="16" height="16" fill="#c8735a"/><circle cx="28" cy="152" r="13" fill="#3f8f5a"/>`;
    },

    island(uid) {
      return defs(uid, ['#9fd8f6', '#effaff'], ['#5ee0ec', '#0891b2']) + `<rect width="400" height="240" fill="url(#${uid}-sky)"/>` + sun(330, 46, 20) +
        `<rect y="108" width="400" height="132" fill="url(#${uid}-sea)"/>` +
        `<ellipse cx="220" cy="152" rx="160" ry="34" fill="#8af0f0" opacity="0.6"/>` +
        `<ellipse cx="220" cy="150" rx="122" ry="22" fill="#f5e6c4"/><ellipse cx="232" cy="141" rx="92" ry="14" fill="#4aa874"/>` +
        `<rect x="248" y="118" width="42" height="20" fill="#ffffff"/><path d="M242 120 L269 102 L296 120Z" fill="#b07a45"/>` +
        `<rect x="70" y="150" width="96" height="5" fill="#b07a45"/>` + [78, 98, 118, 138].map(x => `<rect x="${x}" y="155" width="3" height="10" fill="#8a5d33"/>`).join('') +
        palm(176, 142, 62, 0.9) + palm(212, 140, 80, 1) + palm(310, 144, 58, 0.8) +
        `<path d="M40 196 h56 l-10 12 h-36Z" fill="#ffffff"/><path d="M66 196 V160 L90 192Z" fill="#ffffff" opacity="0.95"/>` +
        waves(0, 400, 182, 3, 14);
    },

    sierra(uid) {
      return defs(uid, ['#a6dcf7', '#effaff'], ['#4fd1e6', '#0284c7']) + `<rect width="400" height="240" fill="url(#${uid}-sky)"/>` + sun(330, 44, 18) +
        `<path d="M0 128 L70 70 L120 96 L190 30 L250 92 L300 64 L400 112 V240 H0Z" fill="#7fb7a6"/>` +
        `<path d="M176 44 L190 30 L205 46 L196 44 L190 50 L183 44Z" fill="#ffffff"/>` +
        `<path d="M0 150 Q80 104 170 132 T400 126 V240 H0Z" fill="#3f9a6d"/>` +
        `<path d="M0 168 Q110 140 230 160 T400 154 V240 H0Z" fill="#2f7d55"/>` +
        `<rect y="176" width="400" height="64" fill="url(#${uid}-sea)"/>` + waves(0, 400, 192, 2, 14) +
        `<path d="M0 214 Q140 196 260 214 T400 208 V240 H0Z" fill="#f3e3c3"/>` +
        `<ellipse cx="300" cy="200" rx="22" ry="9" fill="#9aa6ad"/><ellipse cx="322" cy="206" rx="14" ry="6" fill="#86939b"/>` +
        palm(60, 222, 76, 0.95) + palm(104, 224, 56, 0.75);
    },

    lake(uid) {
      return defs(uid, ['#b2e3f8', '#f0faff'], ['#6fd3e8', '#0e7490']) + `<rect width="400" height="240" fill="url(#${uid}-sky)"/>` + sun(80, 46, 16) +
        `<path d="M0 132 Q90 100 170 124 T400 112 V150 H0Z" fill="#a8d5c2"/>` +
        `<rect y="140" width="400" height="100" fill="url(#${uid}-sea)"/>` +
        `<path d="M206 146 C196 96 210 44 248 38 C288 44 298 98 290 146Z" fill="#94a3ad"/>` +
        `<path d="M262 42 C286 52 296 100 290 146 H264Z" fill="#7d8e99"/>` +
        `<polyline points="236,44 244,58 233,72 246,87 234,102 247,117 238,140" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linejoin="round"/>` +
        `<ellipse cx="200" cy="148" rx="70" ry="9" fill="#4f9a6d"/>` +
        `<ellipse cx="70" cy="178" rx="46" ry="9" fill="#5aa57a"/><ellipse cx="340" cy="190" rx="40" ry="8" fill="#5aa57a"/><ellipse cx="150" cy="212" rx="30" ry="6" fill="#5aa57a"/>` +
        [[56, 170], [74, 168], [332, 182], [350, 183]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#2f7d55"/>`).join('') +
        waves(0, 400, 200, 2, 16, '#ffffff', 0.4);
    }
  };

  let counter = 0;

  function scene(kind, label) {
    const fn = SCENES[kind] || SCENES.colonial;
    const uid = 'sc' + (++counter);
    return `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label || 'Illustration'}" xmlns="http://www.w3.org/2000/svg">${fn(uid)}</svg>`;
  }

  /* ---------- Grande scène de l'accueil (Carthagène, 1440 × 360) ---------- */
  function hero() {
    const uid = 'hero';
    const houses = [[420, 40, 52], [462, 34, 64], [498, 46, 44], [546, 38, 58], [720, 44, 56], [766, 36, 48], [804, 48, 62], [904, 40, 50], [946, 34, 60], [982, 46, 46], [1030, 38, 54]]
      .map(([x, w, h]) => `<rect x="${x}" y="${250 - h}" width="${w}" height="${h}" fill="#73acc9"/>`).join('');
    const towers = [[1150, 36, 150], [1194, 30, 118], [1232, 40, 176], [1280, 32, 132], [1320, 38, 160], [1366, 30, 110]]
      .map(([x, w, h]) => `<rect x="${x}" y="${250 - h}" width="${w}" height="${h}" fill="#94c6dd"/>`).join('');
    let crenels = '';
    for (let x = 360; x < 1110; x += 18) crenels += `<rect x="${x}" y="232" width="9" height="7" fill="#5f97b4"/>`;

    return `<svg viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      ${defs(uid, ['#bfe6fb', '#eaf6ff'], ['#3cc4ee', '#0369a1'])}
      ${sun(560, 168, 30)}
      <path d="M0 226 C200 188 380 212 560 200 S900 178 1100 204 S1350 190 1440 198 V262 H0Z" fill="#a7dcec"/>
      ${towers}${houses}
      <rect x="610" y="140" width="26" height="110" fill="#6aa3c1"/><path d="M606 140 L623 112 L640 140Z" fill="#6aa3c1"/>
      <rect x="644" y="176" width="76" height="74" fill="#6aa3c1"/><path d="M652 176 A30 30 0 0 1 712 176Z" fill="#6aa3c1"/><rect x="678" y="134" width="8" height="14" fill="#6aa3c1"/>
      <rect x="850" y="162" width="42" height="88" fill="#6aa3c1"/><rect x="856" y="140" width="30" height="24" fill="#6aa3c1"/><path d="M856 140 A15 15 0 0 1 886 140Z" fill="#6aa3c1"/>
      <circle cx="871" cy="182" r="8" fill="#a7dcec"/>
      <rect x="360" y="238" width="750" height="14" fill="#5f97b4"/>${crenels}
      <rect y="250" width="1440" height="110" fill="url(#${uid}-sea)"/>
      ${waves(0, 1440, 270, 5, 16, '#ffffff', 0.4)}
      <path d="M740 292 h70 l-12 14 h-46Z" fill="#ffffff"/><path d="M772 292 V246 L802 288Z" fill="#ffffff"/><path d="M768 292 V256 L748 288Z" fill="#f3d474"/>
      <path d="M0 306 Q170 282 340 338 V360 H0Z" fill="#f3e3c3"/>
      <path d="M1180 360 Q1320 300 1440 312 V360Z" fill="#f3e3c3"/>
      ${palm(96, 340, 170, 1.9)}${palm(196, 344, 118, 1.35)}${palm(1352, 346, 150, 1.7)}
    </svg>`;
  }

  /* ---------- Logo MLV (palmier, soleil, ville, vagues) ---------- */
  function logo() {
    return `<svg viewBox="0 0 64 48" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 30 A18 18 0 0 1 50 30Z" fill="#ffc72c"/>
      <path d="M18 30 V22 h4 v-4 h3 v4 h3 V14 h3 v-2 h2 v2 h3 v8 h3 v-6 h3 v6 h3 v8Z" fill="#0d2a42"/>
      <path d="M10 31 Q12 18 8 8" stroke="#0d2a42" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M8 8 Q1 6 -1 12 Q4 8 8 8Z M8 8 Q4 1 -2 2 Q4 4 8 8Z M8 8 Q11 0 18 1 Q12 4 8 8Z M8 8 Q16 6 19 12 Q13 8 8 8Z" fill="#0d2a42"/>
      <path d="M2 34 Q17 28 32 34 T62 34" stroke="#0ea5e9" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M8 40 Q22 35 36 40 T62 40" stroke="#7dd3fc" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </svg>`;
  }

  window.MLV.scenes = { scene, hero, logo };
})();

