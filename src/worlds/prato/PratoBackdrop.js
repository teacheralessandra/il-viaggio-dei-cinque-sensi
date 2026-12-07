/**
 * PratoBackdrop.js — Sfondo illustrato a pieno schermo in stile cartoon 3D
 * per il Mondo 3 – Il Prato dei Profumi:
 * cielo azzurro soleggiato, nuvole soffici 3D, dolci colline verdi, alberi fioriti,
 * sentiero di pietra, cespugli di lavanda viola, girasoli gialli, rose rosse,
 * margherite bianche, farfalle colorate animate e scintille di polline dorato
 * (copertura 100% schermo pieno, zero bande laterali!).
 */

function renderRose(x, y, scale = 1) {
  return `
    <g transform="translate(${x}, ${y}) scale(${scale})">
      <ellipse cx="0" cy="14" rx="22" ry="9" fill="#052e16" opacity="0.28"/>
      <circle r="24" fill="url(#roseOuter)" stroke="#9f1239" stroke-width="1.5"/>
      <circle cx="-9" cy="-5" r="14" fill="#f43f5e"/>
      <circle cx="9" cy="-4" r="14" fill="#fb7185"/>
      <circle cx="0" cy="8" r="13" fill="#e11d48"/>
      <circle r="12" fill="url(#roseCore)"/>
      <path d="M-6,-2 C-6,-8 6,-8 6,-1 C6,5 -4,6 -5,1 C-5,-2 2,-3 2,0" fill="none" stroke="#ffe4e6" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>
      <ellipse cx="-8" cy="-11" rx="5" ry="2.8" fill="#ffffff" opacity="0.45" transform="rotate(-25 -8 -11)"/>
    </g>
  `;
}

function renderSunflower(x, y, scale = 1, flip = 1) {
  const backPetals = Array.from({ length: 12 }, (_, i) => {
    const angle = i * 30 + 15;
    return `<ellipse cx="0" cy="-44" rx="11" ry="21" fill="#f59e0b" stroke="#d97706" stroke-width="1.5" transform="rotate(${angle})"/>`;
  }).join("");
  const frontPetals = Array.from({ length: 12 }, (_, i) => {
    const angle = i * 30;
    return `<ellipse cx="0" cy="-43" rx="11.5" ry="22" fill="url(#sunflowerPetal)" stroke="#eab308" stroke-width="1.5" transform="rotate(${angle})"/>`;
  }).join("");

  return `
    <g transform="translate(${x}, ${y}) scale(${scale * flip}, ${scale})">
      <!-- Stelo e foglie lucide -->
      <path d="M0 10 Q-10 82 2 165" stroke="#15803d" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M-2 10 Q-12 82 0 165" stroke="#4ade80" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="0.6"/>
      <g transform="translate(-32, 82) rotate(-28)">
        <ellipse cx="0" cy="0" rx="30" ry="13" fill="url(#leafGrad)" stroke="#166534" stroke-width="2"/>
        <path d="M-22 0 Q0 -3 22 0" stroke="#86efac" stroke-width="2" fill="none" opacity="0.7"/>
      </g>
      <g transform="translate(30, 112) rotate(24)">
        <ellipse cx="0" cy="0" rx="28" ry="12" fill="url(#leafGrad)" stroke="#166534" stroke-width="2"/>
        <path d="M-20 0 Q0 -3 20 0" stroke="#86efac" stroke-width="2" fill="none" opacity="0.7"/>
      </g>
      <!-- Corolla doppia 3D -->
      <g>${backPetals}</g>
      <g>${frontPetals}</g>
      <!-- Cuore del girasole -->
      <circle r="28" fill="url(#sunflowerCenter)" stroke="#451a03" stroke-width="3"/>
      <circle cx="-8" cy="-9" r="5" fill="#d97706" opacity="0.7"/>
      <circle cx="9" cy="-6" r="4.5" fill="#b45309" opacity="0.75"/>
      <circle cx="-10" cy="7" r="4" fill="#b45309" opacity="0.75"/>
      <circle cx="6" cy="10" r="4.5" fill="#d97706" opacity="0.7"/>
      <circle cx="0" cy="0" r="4" fill="#f59e0b" opacity="0.55"/>
      <ellipse cx="-10" cy="-12" rx="9" ry="5" fill="#fef3c7" opacity="0.24" transform="rotate(-25 -10 -12)"/>
    </g>
  `;
}

function renderLavenderBush(x, y, scale = 1, flip = 1) {
  const stalks = [
    { x1: -92, y1: 28, x2: -108, y2: -50, rot: -14, c1: "#a855f7", c2: "#d8b4fe" },
    { x1: -66, y1: 24, x2: -76, y2: -72, rot: -8, c1: "#9333ea", c2: "#c084fc" },
    { x1: -36, y1: 20, x2: -38, y2: -84, rot: -3, c1: "#a855f7", c2: "#e9d5ff" },
    { x1: -6, y1: 18, x2: -2, y2: -90, rot: 2, c1: "#7e22ce", c2: "#c084fc" },
    { x1: 26, y1: 20, x2: 34, y2: -82, rot: 7, c1: "#a855f7", c2: "#e9d5ff" },
    { x1: 58, y1: 24, x2: 72, y2: -68, rot: 12, c1: "#9333ea", c2: "#d8b4fe" },
    { x1: 86, y1: 28, x2: 106, y2: -46, rot: 17, c1: "#a855f7", c2: "#c084fc" },
  ];

  const stemsSvg = stalks
    .map(
      (s) =>
        `<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="#166534" stroke-width="4.5" stroke-linecap="round"/>`
    )
    .join("");

  const spikesSvg = stalks
    .map(
      (s) => `
      <g transform="translate(${s.x2}, ${s.y2}) rotate(${s.rot})">
        <ellipse cx="0" cy="18" rx="11" ry="15" fill="${s.c1}"/>
        <ellipse cx="0" cy="2" rx="11" ry="15" fill="${s.c1}"/>
        <ellipse cx="0" cy="-12" rx="9" ry="13" fill="${s.c2}"/>
        <circle cx="-4" cy="12" r="5" fill="${s.c2}" opacity="0.85"/>
        <circle cx="4" cy="0" r="5" fill="${s.c2}" opacity="0.85"/>
        <circle cx="-3" cy="-12" r="4.5" fill="#f3e8ff" opacity="0.9"/>
      </g>
    `
    )
    .join("");

  return `
    <g transform="translate(${x}, ${y}) scale(${scale * flip}, ${scale})">
      <ellipse cx="0" cy="54" rx="146" ry="38" fill="#052e16" opacity="0.22"/>
      ${stemsSvg}
      ${spikesSvg}
      <!-- Cuscino di foglie verde 3D -->
      <ellipse cx="0" cy="42" rx="138" ry="44" fill="#15803d"/>
      <ellipse cx="-24" cy="30" rx="98" ry="34" fill="#22c55e"/>
      <ellipse cx="34" cy="34" rx="88" ry="30" fill="#16a34a"/>
      <ellipse cx="-18" cy="20" rx="68" ry="18" fill="#4ade80" opacity="0.65"/>
    </g>
  `;
}

function renderDaisy(x, y, s = 1) {
  return `
    <g transform="translate(${x}, ${y}) scale(${s})">
      <ellipse cx="0" cy="12" rx="16" ry="6" fill="#14532d" opacity="0.24"/>
      <ellipse cx="0" cy="-14" rx="6" ry="11.5" fill="#ffffff" stroke="#e2e8f0" stroke-width="0.8"/>
      <ellipse cx="0" cy="14" rx="6" ry="11.5" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.8"/>
      <ellipse cx="-14" cy="0" rx="11.5" ry="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="0.8"/>
      <ellipse cx="14" cy="0" rx="11.5" ry="6" fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.8"/>
      <ellipse cx="-10" cy="-10" rx="6" ry="10.5" fill="#ffffff" transform="rotate(-45 -10 -10)"/>
      <ellipse cx="10" cy="-10" rx="6" ry="10.5" fill="#ffffff" transform="rotate(45 10 -10)"/>
      <ellipse cx="-10" cy="10" rx="6" ry="10.5" fill="#f1f5f9" transform="rotate(45 -10 10)"/>
      <ellipse cx="10" cy="10" rx="6" ry="10.5" fill="#f1f5f9" transform="rotate(-45 10 10)"/>
      <circle r="8.5" fill="url(#daisyCenter)" stroke="#ca8a04" stroke-width="1.4"/>
      <circle cx="-2.5" cy="-2.5" r="2.6" fill="#fef9c3" opacity="0.85"/>
    </g>
  `;
}

function renderButterfly({ x, y, rotate = 0, scale = 1, topColor, topStroke, botColor, botStroke, delay = "0s" }) {
  // Outer <g> gestisce posizione/rotazione SVG, inner <g> applica l'animazione CSS senza mai sovrascrivere translate()!
  return `
    <g transform="translate(${x}, ${y}) rotate(${rotate}) scale(${scale})">
      <g class="prato-butterfly-bob" style="animation-delay: ${delay}">
        <g class="prato-butterfly-wings" style="animation-delay: ${delay}">
          <ellipse cx="-20" cy="-9" rx="22" ry="15" fill="${topColor}" stroke="${topStroke}" stroke-width="2" transform="rotate(-22 -20 -9)"/>
          <ellipse cx="20" cy="-9" rx="22" ry="15" fill="${topColor}" stroke="${topStroke}" stroke-width="2" transform="rotate(22 20 -9)"/>
          <circle cx="-22" cy="-11" r="6" fill="#ffffff" opacity="0.45"/>
          <circle cx="22" cy="-11" r="6" fill="#ffffff" opacity="0.45"/>
          <ellipse cx="-15" cy="12" rx="15" ry="11" fill="${botColor}" stroke="${botStroke}" stroke-width="2" transform="rotate(18 -15 12)"/>
          <ellipse cx="15" cy="12" rx="15" ry="11" fill="${botColor}" stroke="${botStroke}" stroke-width="2" transform="rotate(-18 15 12)"/>
          <circle cx="-15" cy="12" r="4" fill="#ffffff" opacity="0.4"/>
          <circle cx="15" cy="12" r="4" fill="#ffffff" opacity="0.4"/>
        </g>
        <!-- Antenne e corpicino -->
        <path d="M-2 -14 Q-9 -26 -14 -24" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M2 -14 Q9 -26 14 -24" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="-14" cy="-24" r="2.4" fill="#1e293b"/>
        <circle cx="14" cy="-24" r="2.4" fill="#1e293b"/>
        <rect x="-4.2" y="-16" width="8.4" height="36" rx="4.2" fill="#1e293b"/>
        <ellipse cx="-1.2" cy="-6" rx="1.6" ry="7" fill="#64748b" opacity="0.65"/>
      </g>
    </g>
  `;
}

export function renderPratoBackdrop() {
  const wrapper = document.createElement("div");
  wrapper.className = "prato-backdrop";
  wrapper.setAttribute("aria-hidden", "true");

  const daisies = [
    { x: 525, y: 780, s: 1.05 },
    { x: 586, y: 834, s: 0.9 },
    { x: 458, y: 848, s: 0.96 },
    { x: 1038, y: 774, s: 1.05 },
    { x: 1110, y: 830, s: 0.92 },
    { x: 958, y: 844, s: 0.86 },
    { x: 642, y: 652, s: 0.68 },
    { x: 966, y: 656, s: 0.72 },
    { x: 505, y: 625, s: 0.6 },
    { x: 1085, y: 620, s: 0.62 },
    { x: 88, y: 856, s: 1.0 },
    { x: 1512, y: 858, s: 1.0 },
  ];

  const grassTufts = [
    { x: 425, y: 740, s: 1.0 },
    { x: 622, y: 735, s: 0.85 },
    { x: 985, y: 722, s: 0.9 },
    { x: 1152, y: 750, s: 1.05 },
    { x: 660, y: 870, s: 1.1 },
    { x: 930, y: 876, s: 1.05 },
    { x: 315, y: 605, s: 0.75 },
    { x: 1245, y: 600, s: 0.75 },
  ];

  const pollenDots = [
    { left: "14%", top: "64%", size: 8, dur: "5.2s", delay: "0s" },
    { left: "28%", top: "56%", size: 10, dur: "6.1s", delay: "-1.4s" },
    { left: "44%", top: "68%", size: 7, dur: "4.8s", delay: "-2.3s" },
    { left: "63%", top: "60%", size: 9, dur: "5.8s", delay: "-0.8s" },
    { left: "78%", top: "58%", size: 11, dur: "6.4s", delay: "-3.1s" },
    { left: "89%", top: "66%", size: 8, dur: "5.0s", delay: "-2.0s" },
  ];

  wrapper.innerHTML = `
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      class="prato-backdrop-svg"
    >
      <defs>
        <!-- Cielo azzurro soleggiato -->
        <linearGradient id="pratoSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0284c7"/>
          <stop offset="32%" stop-color="#38bdf8"/>
          <stop offset="68%" stop-color="#bae6fd"/>
          <stop offset="92%" stop-color="#fef9c3"/>
          <stop offset="100%" stop-color="#fde68a"/>
        </linearGradient>

        <!-- Bagliore del sole -->
        <radialGradient id="pratoSunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
          <stop offset="30%" stop-color="#fef08a" stop-opacity="0.92"/>
          <stop offset="62%" stop-color="#facc15" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#facc15" stop-opacity="0"/>
        </radialGradient>

        <!-- Colline lontane -->
        <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#86efac"/>
          <stop offset="45%" stop-color="#34d399"/>
          <stop offset="100%" stop-color="#10b981"/>
        </linearGradient>

        <!-- Colline intermedie -->
        <linearGradient id="hillMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#bef264"/>
          <stop offset="30%" stop-color="#4ade80"/>
          <stop offset="100%" stop-color="#16a34a"/>
        </linearGradient>

        <!-- Prato principale luminoso -->
        <linearGradient id="meadowFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a3e635"/>
          <stop offset="28%" stop-color="#4ade80"/>
          <stop offset="72%" stop-color="#22c55e"/>
          <stop offset="100%" stop-color="#15803d"/>
        </linearGradient>

        <!-- Sentiero caldo di pietra -->
        <linearGradient id="stonePath" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="48%" stop-color="#fde68a"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>

        <!-- Pietre 3D -->
        <linearGradient id="cobbleStone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="55%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>

        <!-- Petali e centro girasole -->
        <linearGradient id="sunflowerPetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="55%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#eab308"/>
        </linearGradient>
        <radialGradient id="sunflowerCenter" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#92400e"/>
          <stop offset="60%" stop-color="#78350f"/>
          <stop offset="100%" stop-color="#451a03"/>
        </radialGradient>

        <!-- Foglie lucide 3D -->
        <linearGradient id="leafGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4ade80"/>
          <stop offset="100%" stop-color="#15803d"/>
        </linearGradient>

        <!-- Rose rosse 3D -->
        <radialGradient id="roseOuter" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#fb7185"/>
          <stop offset="55%" stop-color="#e11d48"/>
          <stop offset="100%" stop-color="#9f1239"/>
        </radialGradient>
        <radialGradient id="roseCore" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#f43f5e"/>
          <stop offset="100%" stop-color="#be123c"/>
        </radialGradient>

        <!-- Centro margherita -->
        <radialGradient id="daisyCenter" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="65%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#d97706"/>
        </radialGradient>

        <!-- Ombra morbida cartoon 3D -->
        <filter id="pratoSoftShadow" x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow dx="0" dy="6" stdDeviation="4.5" flood-color="#052e16" flood-opacity="0.24"/>
        </filter>
      </defs>

      <!-- 1. CIELO AZZURRO SOLEGGIATO -->
      <rect width="1600" height="900" fill="url(#pratoSky)"/>

      <!-- 2. SOLE 3D CON RAGGI ROTANTI -->
      <g transform="translate(1335, 145)">
        <circle r="215" fill="url(#pratoSunGlow)"/>
        <g class="prato-sun-rays" opacity="0.26" fill="#fef08a">
          <polygon points="0,-180 20,-82 -20,-82"/>
          <polygon points="0,180 20,82 -20,82"/>
          <polygon points="-180,0 -82,20 -82,-20"/>
          <polygon points="180,0 82,20 82,-20"/>
          <polygon points="-128,-128 -48,-72 -72,-48"/>
          <polygon points="128,-128 72,-48 48,-72"/>
          <polygon points="-128,128 -72,48 -48,72"/>
          <polygon points="128,128 48,72 72,48"/>
        </g>
        <circle r="68" fill="#fef08a" stroke="#facc15" stroke-width="6"/>
        <circle r="54" fill="#fef9c3" opacity="0.65"/>
        <ellipse cx="-18" cy="-18" rx="20" ry="13" fill="#ffffff" opacity="0.7" transform="rotate(-28 -18 -18)"/>
      </g>

      <!-- 3. NUVOLE SOFFICI 3D (traslazione esterna + animazione interna) -->
      <g opacity="0.95">
        <g transform="translate(215, 132)">
          <g class="prato-cloud-slow">
            <ellipse cx="0" cy="24" rx="92" ry="28" fill="#bae6fd"/>
            <circle cx="-46" cy="4" r="36" fill="#ffffff"/>
            <circle cx="-2" cy="-14" r="48" fill="#ffffff"/>
            <circle cx="48" cy="6" r="34" fill="#ffffff"/>
            <rect x="-62" y="6" width="124" height="32" rx="16" fill="#ffffff"/>
            <ellipse cx="-12" cy="-24" rx="22" ry="9" fill="#ffffff"/>
          </g>
        </g>
        <g transform="translate(680, 102) scale(0.86)">
          <g class="prato-cloud-mid">
            <ellipse cx="0" cy="24" rx="98" ry="28" fill="#bae6fd"/>
            <circle cx="-50" cy="4" r="36" fill="#ffffff"/>
            <circle cx="-4" cy="-14" r="50" fill="#ffffff"/>
            <circle cx="50" cy="6" r="34" fill="#ffffff"/>
            <rect x="-64" y="6" width="128" height="32" rx="16" fill="#ffffff"/>
          </g>
        </g>
        <g transform="translate(1055, 168) scale(0.72)">
          <g class="prato-cloud-slow" style="animation-delay: -6s">
            <ellipse cx="0" cy="20" rx="82" ry="25" fill="#bae6fd"/>
            <circle cx="-40" cy="4" r="32" fill="#ffffff"/>
            <circle cx="2" cy="-12" r="42" fill="#ffffff"/>
            <circle cx="42" cy="6" r="30" fill="#ffffff"/>
            <rect x="-54" y="4" width="108" height="28" rx="14" fill="#ffffff"/>
          </g>
        </g>
      </g>

      <!-- 4. COLLINE VERDI LONTANE -->
      <path d="M0 462 Q290 322 640 416 T1265 382 Q1465 344 1600 426 L1600 900 L0 900 Z" fill="url(#hillFar)"/>
      <!-- Profilo soleggiato morbido sulla collina lontana -->
      <path d="M0 462 Q290 322 640 416 T1265 382 Q1465 344 1600 426" fill="none" stroke="#d9f99d" stroke-width="5" opacity="0.5"/>

      <!-- 5. COLLINE INTERMEDIE CON ALBERI FIORITI 3D -->
      <path d="M0 518 Q365 385 770 486 T1600 460 L1600 900 L0 900 Z" fill="url(#hillMid)"/>
      <path d="M0 518 Q365 385 770 486 T1600 460" fill="none" stroke="#ecfccb" stroke-width="5" opacity="0.55"/>

      <!-- Alberelli di ciliegio rosa e alberi verdi 3D sulle colline -->
      <g filter="url(#pratoSoftShadow)">
        <!-- Albero rosa fiorito sinistra -->
        <g transform="translate(265, 405)">
          <ellipse cx="0" cy="104" rx="52" ry="14" fill="#15803d" opacity="0.35"/>
          <rect x="-12" y="28" width="24" height="78" rx="9" fill="#78350f"/>
          <rect x="-6" y="34" width="6" height="66" rx="3" fill="#b45309" opacity="0.55"/>
          <circle cx="-36" cy="14" r="44" fill="#ec4899"/>
          <circle cx="34" cy="16" r="42" fill="#db2777"/>
          <circle cx="0" cy="-18" r="50" fill="#f9a8d4"/>
          <circle cx="-16" cy="-30" r="22" fill="#fce7f3" opacity="0.72"/>
          <circle cx="24" cy="-6" r="14" fill="#fbcfe8" opacity="0.65"/>
        </g>

        <!-- Albero verde centrale lontano -->
        <g transform="translate(558, 398) scale(0.76)">
          <ellipse cx="0" cy="94" rx="46" ry="12" fill="#15803d" opacity="0.32"/>
          <rect x="-10" y="24" width="20" height="70" rx="7" fill="#78350f"/>
          <circle cx="-30" cy="12" r="38" fill="#16a34a"/>
          <circle cx="30" cy="14" r="36" fill="#15803d"/>
          <circle cx="0" cy="-18" r="44" fill="#4ade80"/>
          <circle cx="-12" cy="-28" r="18" fill="#bbf7d0" opacity="0.6"/>
        </g>

        <!-- Alberello verde medio-destra lontano -->
        <g transform="translate(1045, 420) scale(0.68)">
          <ellipse cx="0" cy="90" rx="44" ry="11" fill="#15803d" opacity="0.3"/>
          <rect x="-10" y="24" width="20" height="66" rx="7" fill="#78350f"/>
          <circle cx="-28" cy="12" r="36" fill="#22c55e"/>
          <circle cx="28" cy="14" r="34" fill="#16a34a"/>
          <circle cx="0" cy="-16" r="42" fill="#86efac"/>
        </g>

        <!-- Albero rosa fiorito destra -->
        <g transform="translate(1295, 398) scale(1.1)">
          <ellipse cx="0" cy="106" rx="54" ry="14" fill="#15803d" opacity="0.35"/>
          <rect x="-12" y="28" width="24" height="80" rx="9" fill="#78350f"/>
          <rect x="-5" y="34" width="6" height="68" rx="3" fill="#b45309" opacity="0.55"/>
          <circle cx="-38" cy="16" r="46" fill="#f472b6"/>
          <circle cx="36" cy="16" r="44" fill="#db2777"/>
          <circle cx="0" cy="-20" r="52" fill="#fbcfe8"/>
          <circle cx="14" cy="-32" r="22" fill="#ffffff" opacity="0.52"/>
        </g>
      </g>

      <!-- 6. PRATO PRINCIPALE IN PRIMO PIANO -->
      <path d="M0 568 Q410 492 835 552 T1600 530 L1600 900 L0 900 Z" fill="url(#meadowFront)"/>
      <path d="M0 568 Q410 492 835 552 T1600 530" fill="none" stroke="#d9f99d" stroke-width="5" opacity="0.6"/>

      <!-- Ciuffetti d'erba stilizzati 3D -->
      <g fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round" opacity="0.55">
        ${grassTufts
          .map(
            (g) => `
          <g transform="translate(${g.x}, ${g.y}) scale(${g.s})">
            <path d="M-12 0 Q-16 -14 -22 -22"/>
            <path d="M0 0 Q0 -18 2 -28"/>
            <path d="M12 0 Q16 -14 22 -20"/>
          </g>
        `
          )
          .join("")}
      </g>

      <!-- 7. SENTIERO DI PIETRA SERPEGGIANTE -->
      <path
        d="M784 522 C735 568 688 618 744 678 C812 748 654 824 585 900 L990 900 C962 812 892 738 850 672 C818 622 832 566 838 522 Z"
        fill="#a16207"
        opacity="0.28"
      />
      <path
        d="M788 520 C742 565 696 615 750 675 C818 745 666 820 604 900 L972 900 C946 810 882 735 844 670 C815 620 829 565 834 520 Z"
        fill="url(#stonePath)"
        opacity="0.95"
      />
      <!-- Lastre di pietra 3D arrotondate lungo il sentiero -->
      <g>
        ${[
          { cx: 806, cy: 548, rx: 22, ry: 8 },
          { cx: 778, cy: 586, rx: 29, ry: 10 },
          { cx: 786, cy: 632, rx: 36, ry: 12 },
          { cx: 814, cy: 686, rx: 45, ry: 15 },
          { cx: 780, cy: 748, rx: 54, ry: 18 },
          { cx: 734, cy: 816, rx: 64, ry: 21 },
          { cx: 856, cy: 860, rx: 58, ry: 19 },
          { cx: 684, cy: 878, rx: 48, ry: 16 },
        ]
          .map(
            (st) => `
          <ellipse cx="${st.cx}" cy="${st.cy + 5}" rx="${st.rx}" ry="${st.ry}" fill="#92400e" opacity="0.24"/>
          <ellipse cx="${st.cx}" cy="${st.cy}" rx="${st.rx}" ry="${st.ry}" fill="url(#cobbleStone)" stroke="#cbd5e1" stroke-width="2.5"/>
          <ellipse cx="${st.cx - st.rx * 0.18}" cy="${st.cy - st.ry * 0.28}" rx="${st.rx * 0.52}" ry="${st.ry * 0.34}" fill="#ffffff" opacity="0.65"/>
        `
          )
          .join("")}
      </g>

      <!-- Piccoli cespugli di lavanda in secondo piano lungo il pendio -->
      <g opacity="0.92">
        ${renderLavenderBush(520, 560, 0.42, 1)}
        ${renderLavenderBush(1090, 552, 0.45, -1)}
      </g>

      <!-- 8. CESPUGLI DI LAVANDA VIOLA IN PRIMO PIANO (Sinistra e Destra) -->
      <g filter="url(#pratoSoftShadow)">
        ${renderLavenderBush(148, 692, 1.04, 1)}
        ${renderLavenderBush(1445, 682, 1.06, -1)}
      </g>

      <!-- 9. GIRASOLI GIALLI 3D -->
      <g filter="url(#pratoSoftShadow)">
        ${renderSunflower(358, 646, 1.0, 1)}
        ${renderSunflower(438, 682, 0.72, -1)}
        ${renderSunflower(1205, 628, 0.96, -1)}
        ${renderSunflower(1124, 676, 0.7, 1)}
      </g>

      <!-- 10. CESPUGLI DI ROSE ROSSE IN PRIMO PIANO -->
      <g filter="url(#pratoSoftShadow)">
        <!-- Aiuola rose sinistra -->
        <g transform="translate(262, 816)">
          <ellipse cx="0" cy="40" rx="176" ry="50" fill="#052e16" opacity="0.26"/>
          <ellipse cx="0" cy="30" rx="170" ry="52" fill="#14532d"/>
          <ellipse cx="-14" cy="20" rx="148" ry="42" fill="#16a34a"/>
          <ellipse cx="-32" cy="8" rx="92" ry="22" fill="#4ade80" opacity="0.45"/>
          ${renderRose(-92, 6, 1.02)}
          ${renderRose(-18, -16, 1.15)}
          ${renderRose(56, 2, 0.96)}
          ${renderRose(114, 24, 0.85)}
        </g>

        <!-- Aiuola rose destra -->
        <g transform="translate(1338, 822)">
          <ellipse cx="0" cy="40" rx="184" ry="50" fill="#052e16" opacity="0.26"/>
          <ellipse cx="0" cy="30" rx="178" ry="52" fill="#14532d"/>
          <ellipse cx="12" cy="20" rx="154" ry="42" fill="#16a34a"/>
          <ellipse cx="26" cy="8" rx="96" ry="22" fill="#4ade80" opacity="0.45"/>
          ${renderRose(-94, 14, 0.96)}
          ${renderRose(-16, -12, 1.16)}
          ${renderRose(66, 8, 1.02)}
          ${renderRose(-138, 30, 0.8)}
        </g>
      </g>

      <!-- 11. MARGHERITE BIANCHE SPARSE SUL PRATO -->
      <g>
        ${daisies.map((d) => renderDaisy(d.x, d.y, d.s)).join("")}
      </g>

      <!-- 12. FARFALLE COLORATE ANIMATE NEL CIELO DEL PRATO -->
      <g filter="url(#pratoSoftShadow)">
        ${renderButterfly({
          x: 225,
          y: 315,
          rotate: -14,
          scale: 1.02,
          topColor: "#fb923c",
          topStroke: "#ea580c",
          botColor: "#facc15",
          botStroke: "#ca8a04",
          delay: "0s",
        })}
        ${renderButterfly({
          x: 1365,
          y: 308,
          rotate: 12,
          scale: 0.98,
          topColor: "#38bdf8",
          topStroke: "#0284c7",
          botColor: "#c084fc",
          botStroke: "#9333ea",
          delay: "-1.3s",
        })}
        ${renderButterfly({
          x: 985,
          y: 252,
          rotate: -8,
          scale: 0.78,
          topColor: "#f472b6",
          topStroke: "#db2777",
          botColor: "#fde047",
          botStroke: "#eab308",
          delay: "-2.4s",
        })}
        ${renderButterfly({
          x: 565,
          y: 278,
          rotate: 16,
          scale: 0.74,
          topColor: "#a78bfa",
          topStroke: "#7c3aed",
          botColor: "#5eead4",
          botStroke: "#0d9488",
          delay: "-0.7s",
        })}
      </g>
    </svg>

    <!-- Scintille leggere di polline dorato nell'aria -->
    ${pollenDots
      .map(
        (p) =>
          `<span class="prato-pollen" style="left:${p.left};top:${p.top};width:${p.size}px;height:${p.size}px;--dur:${p.dur};--delay:${p.delay};"></span>`
      )
      .join("")}
  `;

  return wrapper;
}
