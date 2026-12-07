/**
 * HomeTitleLogo.js — Logo adesivo 3D vettoriale SVG su sfondo trasparente
 * "IL VIAGGIO / DEI / CINQUE SENSI"
 * - Tre righe impilate e compatte in stile cartoon 3D bombato e lucido (Pixar/toy)
 * - Colori vivaci e armoniosi: arancione, azzurro, verde mela, giallo sole, viola
 * - Unico spesso contorno bianco morbido a forma di adesivo/nuvoletta 3D con ombra esterna
 * - Dettagli 3D dei 5 sensi appoggiati sulle lettere: fiorellino, nota musicale,
 *   fogliolina verde, goccia d'acqua brillante e stellina dorata.
 */

const GRAD_CYCLE = [
  "gradOrange",
  "gradSky",
  "gradGreen",
  "gradYellow",
  "gradPurple",
];

function renderGlossy3DTextRow({ text, y, fontSize, startColorIdx = 0, letterSpacing = 4 }) {
  // Costruisce <tspan> per ogni lettera con il proprio gradiente 3D lucido
  let idx = startColorIdx;
  const spansFill = Array.from(text)
    .map((ch) => {
      if (ch === " ") return `<tspan dx="${Math.round(fontSize * 0.22)}"> </tspan>`;
      const grad = GRAD_CYCLE[idx % GRAD_CYCLE.length];
      idx++;
      return `<tspan fill="url(#${grad})">${ch}</tspan>`;
    })
    .join("");

  const commonAttrs = `x="500" y="${y}" text-anchor="middle" font-family="'Fredoka', 'Nunito', ui-rounded, system-ui, sans-serif" font-weight="700" font-size="${fontSize}" letter-spacing="${letterSpacing}"`;

  return {
    stickerBack: `
      <text ${commonAttrs} fill="#ffffff" stroke="#ffffff" stroke-width="54" stroke-linejoin="round" stroke-linecap="round">${text}</text>
    `,
    extrude3D: `
      <text ${commonAttrs} transform="translate(0, 8)" fill="#3b1c0a" stroke="#3b1c0a" stroke-width="18" stroke-linejoin="round" stroke-linecap="round">${text}</text>
      <text ${commonAttrs} transform="translate(0, 4)" fill="#5c2808" stroke="#5c2808" stroke-width="16" stroke-linejoin="round" stroke-linecap="round">${text}</text>
    `,
    mainBody: `
      <text ${commonAttrs} fill="none" stroke="#3b1c0a" stroke-width="12" stroke-linejoin="round" stroke-linecap="round">${text}</text>
      <text ${commonAttrs} stroke="rgba(255,255,255,0.22)" stroke-width="2" paint-order="fill">${spansFill}</text>
    `,
    glossOverlay: `
      <text ${commonAttrs} transform="translate(0, -2.5)" fill="url(#letterTopGloss)" opacity="0.58">${text}</text>
    `,
  };
}

export function renderHomeTitleLogo({ className = "w-full h-auto" } = {}) {
  const row1 = renderGlossy3DTextRow({
    text: "IL VIAGGIO",
    y: 108,
    fontSize: 82,
    startColorIdx: 0,
    letterSpacing: 3,
  });

  const row2 = renderGlossy3DTextRow({
    text: "DEI",
    y: 170,
    fontSize: 60,
    startColorIdx: 3,
    letterSpacing: 5,
  });

  const row3 = renderGlossy3DTextRow({
    text: "CINQUE SENSI",
    y: 256,
    fontSize: 94,
    startColorIdx: 1,
    letterSpacing: 3,
  });

  // 5 piccoli dettagli 3D dei 5 sensi posizionati sulle/attorno alle lettere (dentro lo sticker bianco!)
  const senseOrnamentsBack = `
    <!-- Base bianca fusa nello sticker per i 5 dettagli -->
    <g fill="#ffffff" stroke="#ffffff" stroke-width="28" stroke-linejoin="round" stroke-linecap="round">
      <!-- Fiorellino a sinistra in alto -->
      <circle cx="192" cy="70" r="24"/>
      <!-- Fogliolina verde sopra la V/I -->
      <ellipse cx="328" cy="40" rx="22" ry="12" transform="rotate(-18 328 40)"/>
      <!-- Stellina dorata in alto a destra -->
      <circle cx="808" cy="64" r="24"/>
      <!-- Nota musicale a sinistra di DEI -->
      <circle cx="356" cy="150" r="22"/>
      <!-- Goccia d'acqua brillante a destra di DEI -->
      <circle cx="644" cy="148" r="22"/>
      <!-- Stellina/fiorellino sugli estremi di CINQUE SENSI -->
      <circle cx="96" cy="218" r="20"/>
      <circle cx="904" cy="214" r="20"/>
    </g>
  `;

  const senseOrnamentsFront = `
    <!-- 1. FIORELLINO 3D COLORATO (Olfatto) a sinistra di IL VIAGGIO -->
    <g transform="translate(188, 68) rotate(-14)" filter="url(#ornamentShadow)">
      <ellipse cx="0" cy="-16" rx="10" ry="14" fill="url(#flowerPink)" stroke="#be185d" stroke-width="2"/>
      <ellipse cx="15" cy="-5" rx="10" ry="14" fill="url(#flowerPink)" stroke="#be185d" stroke-width="2" transform="rotate(72 15 -5)"/>
      <ellipse cx="10" cy="13" rx="10" ry="14" fill="url(#flowerPink)" stroke="#be185d" stroke-width="2" transform="rotate(144 10 13)"/>
      <ellipse cx="-10" cy="13" rx="10" ry="14" fill="url(#flowerPink)" stroke="#be185d" stroke-width="2" transform="rotate(-144 -10 13)"/>
      <ellipse cx="-15" cy="-5" rx="10" ry="14" fill="url(#flowerPink)" stroke="#be185d" stroke-width="2" transform="rotate(-72 -15 -5)"/>
      <circle r="11" fill="url(#gradYellow)" stroke="#b45309" stroke-width="2"/>
      <ellipse cx="-3.5" cy="-4" rx="4" ry="2.5" fill="#ffffff" opacity="0.8"/>
    </g>

    <!-- 2. FOGLIOLINA VERDE 3D LUCIDA (Gusto / Natura) appoggiata in alto -->
    <g transform="translate(332, 39) rotate(-14)" filter="url(#ornamentShadow)">
      <path d="M-24 8 C-16 -14 14 -16 26 -2 C14 16 -12 18 -24 8 Z" fill="url(#gradGreen)" stroke="#14532d" stroke-width="2.5"/>
      <path d="M-20 6 Q2 -2 20 -2" fill="none" stroke="#dcfce7" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="-4" cy="-5" rx="7" ry="3" fill="#ffffff" opacity="0.5" transform="rotate(-10 -4 -5)"/>
    </g>

    <!-- 3. STELLINA DORATA 3D BOMBATA (Vista) in alto a destra -->
    <g transform="translate(808, 62) rotate(12)" filter="url(#ornamentShadow)">
      <polygon
        points="0,-24 7,-8 24,-6 11,5 15,22 0,13 -15,22 -11,5 -24,-6 -7,-8"
        fill="url(#gradYellow)"
        stroke="#b45309"
        stroke-width="2.6"
        stroke-linejoin="round"
      />
      <ellipse cx="-5" cy="-7" rx="5.5" ry="3" fill="#ffffff" opacity="0.78" transform="rotate(-25 -5 -7)"/>
    </g>

    <!-- 4. NOTA MUSICALE 3D LUCIDA (Udito) a sinistra di DEI -->
    <g transform="translate(356, 148) rotate(-12)" filter="url(#ornamentShadow)">
      <path d="M-6 14 V-16 L18 -22 V8" fill="none" stroke="#3b1c0a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-6 14 V-16 L18 -22 V8" fill="none" stroke="url(#gradPurple)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="-12" cy="14" rx="10" ry="7.5" fill="url(#gradPurple)" stroke="#3b1c0a" stroke-width="2.5" transform="rotate(-18 -12 14)"/>
      <ellipse cx="12" cy="8" rx="10" ry="7.5" fill="url(#gradSky)" stroke="#3b1c0a" stroke-width="2.5" transform="rotate(-18 12 8)"/>
      <ellipse cx="-14" cy="12" rx="3.5" ry="2" fill="#ffffff" opacity="0.75"/>
      <ellipse cx="10" cy="6" rx="3.5" ry="2" fill="#ffffff" opacity="0.75"/>
    </g>

    <!-- 5. GOCCIA D'ACQUA BRILLANTE 3D (Tatto) a destra di DEI -->
    <g transform="translate(644, 148) rotate(12)" filter="url(#ornamentShadow)">
      <path
        d="M0 -22 C12 -6 19 4 19 12 C19 22 10 28 0 28 C-10 28 -19 22 -19 12 C-19 4 -12 -6 0 -22 Z"
        fill="url(#gradSky)"
        stroke="#0369a1"
        stroke-width="2.6"
      />
      <ellipse cx="-6" cy="8" rx="4.5" ry="8.5" fill="#ffffff" opacity="0.75" transform="rotate(-18 -6 8)"/>
      <circle cx="5" cy="18" r="2.8" fill="#e0f2fe" opacity="0.8"/>
    </g>

    <!-- Piccoli accenti scintillanti ai lati di CINQUE SENSI -->
    <g transform="translate(96, 218) rotate(-18)" filter="url(#ornamentShadow)">
      <path d="M-16 6 C-10 -10 10 -12 18 -2 C10 12 -8 14 -16 6 Z" fill="url(#gradGreen)" stroke="#14532d" stroke-width="2.2"/>
      <path d="M-12 4 Q2 -2 14 -1" fill="none" stroke="#dcfce7" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g transform="translate(904, 212) rotate(14)" filter="url(#ornamentShadow)">
      <polygon
        points="0,-16 4.5,-5 16,-4 7,3.5 10,15 0,9 -10,15 -7,3.5 -16,-4 -4.5,-5"
        fill="url(#gradYellow)"
        stroke="#b45309"
        stroke-width="2.2"
        stroke-linejoin="round"
      />
      <circle cx="-3" cy="-4" r="2.5" fill="#ffffff" opacity="0.8"/>
    </g>
  `;

  return `
    <svg
      viewBox="0 0 1000 306"
      xmlns="http://www.w3.org/2000/svg"
      class="${className} overflow-visible select-none"
      role="img"
      aria-label="Il Viaggio dei Cinque Sensi"
    >
      <defs>
        <!-- Gradienti 3D lucidi toy-style per i 5 colori vivaci -->
        <linearGradient id="gradOrange" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fed7aa"/>
          <stop offset="28%" stop-color="#fb923c"/>
          <stop offset="72%" stop-color="#f97316"/>
          <stop offset="100%" stop-color="#c2410c"/>
        </linearGradient>

        <linearGradient id="gradSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#bae6fd"/>
          <stop offset="28%" stop-color="#38bdf8"/>
          <stop offset="72%" stop-color="#0ea5e9"/>
          <stop offset="100%" stop-color="#0369a1"/>
        </linearGradient>

        <linearGradient id="gradGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d9f99d"/>
          <stop offset="28%" stop-color="#4ade80"/>
          <stop offset="72%" stop-color="#22c55e"/>
          <stop offset="100%" stop-color="#15803d"/>
        </linearGradient>

        <linearGradient id="gradYellow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="30%" stop-color="#fde047"/>
          <stop offset="74%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#ca8a04"/>
        </linearGradient>

        <linearGradient id="gradPurple" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f3e8ff"/>
          <stop offset="28%" stop-color="#c084fc"/>
          <stop offset="72%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#7e22ce"/>
        </linearGradient>

        <linearGradient id="flowerPink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fbcfe8"/>
          <stop offset="50%" stop-color="#f472b6"/>
          <stop offset="100%" stop-color="#db2777"/>
        </linearGradient>

        <!-- Riflesso lucido superiore (effetto caramella / giocattolo 3D) -->
        <linearGradient id="letterTopGloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.92"/>
          <stop offset="44%" stop-color="#ffffff" stop-opacity="0.18"/>
          <stop offset="48%" stop-color="#ffffff" stop-opacity="0"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>

        <!-- Ombra morbida esterna dello sticker 3D -->
        <filter id="stickerDropShadow" x="-12%" y="-14%" width="124%" height="134%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#0f172a" flood-opacity="0.34"/>
          <feDropShadow dx="0" dy="3" stdDeviation="2" flood-color="#78350f" flood-opacity="0.22"/>
        </filter>

        <!-- Ombra morbida sui piccoli dettagli 3D -->
        <filter id="ornamentShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="3" stdDeviation="2" flood-color="#0f172a" flood-opacity="0.28"/>
        </filter>
      </defs>

      <!-- LAYER 1: UNICO SPESSO CONTORNO ADESIVO BIANCO MORBIDO A NUVOLETTA 3D -->
      <g filter="url(#stickerDropShadow)">
        <!-- Corpo nuvoletta soffice e continuo che fonde tutte e 3 le righe e copre perfettamente lo sfondo -->
        <rect x="200" y="32" width="600" height="108" rx="54" fill="#ffffff"/>
        <rect x="170" y="94" width="660" height="108" rx="54" fill="#ffffff"/>
        <rect x="92" y="158" width="816" height="124" rx="62" fill="#ffffff"/>
        <circle cx="242" cy="146" r="46" fill="#ffffff"/>
        <circle cx="758" cy="146" r="46" fill="#ffffff"/>
        ${row1.stickerBack}
        ${row2.stickerBack}
        ${row3.stickerBack}
        ${senseOrnamentsBack}
      </g>

      <!-- LAYER 2: ESTRUSIONE 3D PROFONDA SOTTO LE LETTERE -->
      <g>
        ${row1.extrude3D}
        ${row2.extrude3D}
        ${row3.extrude3D}
      </g>

      <!-- LAYER 3: LETTERE BOMBATE COLORATE 3D -->
      <g>
        ${row1.mainBody}
        ${row2.mainBody}
        ${row3.mainBody}
      </g>

      <!-- LAYER 4: RIFLESSO LUCIDO SUPERIORE STILE PIXAR/TOY -->
      <g pointer-events="none">
        ${row1.glossOverlay}
        ${row2.glossOverlay}
        ${row3.glossOverlay}
      </g>

      <!-- LAYER 5: PICCOLI DETTAGLI 3D DEI 5 SENSI APPOGGIATI SULLE LETTERE -->
      <g>
        ${senseOrnamentsFront}
      </g>
    </svg>
  `;
}
