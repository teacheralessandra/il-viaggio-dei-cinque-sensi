/**
 * SpiaggiaArt.js — 30+ illustrazioni SVG in stile cartone animato 3D
 * per tutti gli oggetti e i 4 simboli tattili del Mondo 5 (La Spiaggia delle Sensazioni).
 */

const S = (inner) =>
  `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible drop-shadow-[0_4px_6px_rgba(15,23,42,0.28)]">${inner}</svg>`;

/**
 * LE 4 SENSAZIONI TATTILI FONDAMENTALI con colori e simboli sempre fissi e ben riconoscibili:
 * 1. LISCIO  -> Sasso levigato / Specchio ✨ (Azzurro cielo)
 * 2. RUVIDO  -> Corteccia / Carta vetrata 🪵 (Arancione / Ocra)
 * 3. MORBIDO -> Piuma / Nuvola di cotone 🪶 (Rosa pastello)
 * 4. DURO    -> Roccia / Guscio di noce 🪨 (Grigio pietra / Blu scuro)
 */
export const TEXTURES = {
  liscio: {
    id: "liscio",
    label: "Liscio",
    upper: "LISCIO",
    emoji: "✨",
    spoken: "Liscio",
    artId: "tatto_liscio",
    btnBg: "from-sky-200 via-sky-300 to-cyan-400",
    btnBorder: "border-sky-500",
    btnText: "text-sky-950",
    subText: "text-cyan-950",
    cardBorder: "border-sky-400",
  },
  ruvido: {
    id: "ruvido",
    label: "Ruvido",
    upper: "RUVIDO",
    emoji: "🪵",
    spoken: "Ruvido",
    artId: "tatto_ruvido",
    btnBg: "from-amber-200 via-orange-300 to-amber-500",
    btnBorder: "border-orange-500",
    btnText: "text-amber-950",
    subText: "text-orange-950",
    cardBorder: "border-orange-400",
  },
  morbido: {
    id: "morbido",
    label: "Morbido",
    upper: "MORBIDO",
    emoji: "🪶",
    spoken: "Morbido",
    artId: "tatto_morbido",
    btnBg: "from-pink-100 via-pink-200 to-rose-300",
    btnBorder: "border-pink-400",
    btnText: "text-rose-950",
    subText: "text-pink-900",
    cardBorder: "border-pink-400",
  },
  duro: {
    id: "duro",
    label: "Duro",
    upper: "DURO",
    emoji: "🪨",
    spoken: "Duro",
    artId: "tatto_duro",
    btnBg: "from-slate-600 via-slate-700 to-blue-950",
    btnBorder: "border-slate-900",
    btnText: "text-slate-50",
    subText: "text-sky-200",
    cardBorder: "border-slate-700",
  },
};

export const SPIAGGIA_ITEMS = {
  // ============================ SIMBOLI DELLE 4 SENSAZIONI ============================
  tatto_liscio: {
    label: "Liscio",
    spoken: "Sensazione liscio",
    texture: "liscio",
    svg: S(`
      <circle cx="50" cy="50" r="44" fill="#e0f2fe" stroke="#38bdf8" stroke-width="4"/>
      <ellipse cx="50" cy="56" rx="28" ry="22" fill="#38bdf8" stroke="#0284c7" stroke-width="3"/>
      <ellipse cx="42" cy="48" rx="12" ry="6" fill="#ffffff" opacity="0.75" transform="rotate(-20 42 48)"/>
      <path d="M72 22 L75 30 L83 33 L75 36 L72 44 L69 36 L61 33 L69 30 Z" fill="#fde047" stroke="#eab308" stroke-width="1.5"/>
    `),
  },
  tatto_ruvido: {
    label: "Ruvido",
    spoken: "Sensazione ruvido",
    texture: "ruvido",
    svg: S(`
      <circle cx="50" cy="50" r="44" fill="#ffedd5" stroke="#f97316" stroke-width="4"/>
      <rect x="22" y="26" width="56" height="48" rx="8" fill="#b45309" stroke="#78350f" stroke-width="3"/>
      <path d="M26 38 Q38 32 50 38 T74 38 M26 52 Q38 46 50 52 T74 52 M26 64 Q38 58 50 64 T74 64" stroke="#fde68a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="34" cy="45" r="2.2" fill="#451a03"/><circle cx="60" cy="58" r="2.2" fill="#451a03"/><circle cx="48" cy="32" r="2.2" fill="#451a03"/>
    `),
  },
  tatto_morbido: {
    label: "Morbido",
    spoken: "Sensazione morbido",
    texture: "morbido",
    svg: S(`
      <circle cx="50" cy="50" r="44" fill="#fce7f3" stroke="#f472b6" stroke-width="4"/>
      <circle cx="36" cy="56" r="15" fill="#ffffff"/>
      <circle cx="52" cy="46" r="18" fill="#ffffff"/>
      <circle cx="66" cy="56" r="14" fill="#ffffff"/>
      <rect x="34" y="54" width="34" height="17" rx="8" fill="#ffffff"/>
      <path d="M30 74 C36 46 58 26 76 22 C74 44 56 64 30 74 Z" fill="#f472b6" stroke="#db2777" stroke-width="2.5" opacity="0.9"/>
      <path d="M26 78 L70 28" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    `),
  },
  tatto_duro: {
    label: "Duro",
    spoken: "Sensazione duro",
    texture: "duro",
    svg: S(`
      <circle cx="50" cy="50" r="44" fill="#cbd5e1" stroke="#334155" stroke-width="4"/>
      <path d="M18 70 L28 36 L52 24 L76 38 L82 68 L62 78 H30 Z" fill="#475569" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="28,36 52,24 58,52 24,58" fill="#64748b"/>
      <polygon points="52,24 76,38 58,52" fill="#94a3b8"/>
    `),
  },

  // ============================ OGGETTI MORBIDI ============================
  piuma: {
    label: "Piuma",
    spoken: "Piuma",
    texture: "morbido",
    svg: S(`
      <path d="M22 80 C28 42 54 18 82 14 C78 46 56 72 22 80 Z" fill="#f9a8d4" stroke="#db2777" stroke-width="2.5"/>
      <path d="M36 60 L28 52 M48 48 L38 38 M62 36 L52 26 M52 62 L62 56 M64 48 L74 42" stroke="#fce7f3" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M16 86 L76 20" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
    `),
  },
  cotone: {
    label: "Batuffolo di cotone",
    spoken: "Batuffolo di cotone",
    texture: "morbido",
    svg: S(`
      <ellipse cx="50" cy="76" rx="30" ry="8" fill="#94a3b8" opacity="0.25"/>
      <circle cx="34" cy="54" r="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
      <circle cx="66" cy="54" r="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
      <circle cx="50" cy="40" r="22" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
      <circle cx="48" cy="58" r="20" fill="#f8fafc"/>
      <circle cx="44" cy="34" r="8" fill="#fce7f3" opacity="0.65"/>
    `),
  },
  nuvola_cotone: {
    label: "Nuvola di cotone",
    spoken: "Nuvola di cotone",
    texture: "morbido",
    svg: S(`
      <circle cx="30" cy="56" r="16" fill="#fce7f3" stroke="#f9a8d4" stroke-width="2"/>
      <circle cx="70" cy="56" r="16" fill="#fce7f3" stroke="#f9a8d4" stroke-width="2"/>
      <circle cx="44" cy="42" r="20" fill="#ffffff" stroke="#f9a8d4" stroke-width="2"/>
      <circle cx="60" cy="44" r="18" fill="#ffffff" stroke="#f9a8d4" stroke-width="2"/>
      <rect x="28" y="48" width="44" height="24" rx="12" fill="#ffffff"/>
    `),
  },
  peluche: {
    label: "Orsacchiotto",
    spoken: "Orsacchiotto di peluche",
    texture: "morbido",
    svg: S(`
      <circle cx="28" cy="28" r="12" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>
      <circle cx="72" cy="28" r="12" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>
      <circle cx="28" cy="28" r="6" fill="#fde68a"/><circle cx="72" cy="28" r="6" fill="#fde68a"/>
      <ellipse cx="50" cy="70" rx="22" ry="20" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>
      <ellipse cx="50" cy="72" rx="13" ry="12" fill="#fde68a"/>
      <circle cx="50" cy="42" r="22" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
      <ellipse cx="50" cy="48" rx="10" ry="8" fill="#fef3c7"/>
      <circle cx="42" cy="38" r="3" fill="#1e293b"/><circle cx="58" cy="38" r="3" fill="#1e293b"/>
      <ellipse cx="50" cy="45" rx="4" ry="3" fill="#451a03"/>
      <path d="M46 51 Q50 55 54 51" stroke="#451a03" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    `),
  },
  cuscino: {
    label: "Cuscino",
    spoken: "Cuscino",
    texture: "morbido",
    svg: S(`
      <path d="M18 30 Q50 20 82 30 Q90 52 82 74 Q50 84 18 74 Q10 52 18 30 Z" fill="#f472b6" stroke="#db2777" stroke-width="3"/>
      <path d="M26 38 Q50 30 74 38 Q78 52 74 66 Q50 74 26 66 Q22 52 26 38 Z" fill="#fbcfe8" opacity="0.7"/>
      <circle cx="18" cy="30" r="5" fill="#fde047"/><circle cx="82" cy="30" r="5" fill="#fde047"/>
      <circle cx="18" cy="74" r="5" fill="#fde047"/><circle cx="82" cy="74" r="5" fill="#fde047"/>
    `),
  },
  lana: {
    label: "Gomitolo di lana",
    spoken: "Gomitolo di lana",
    texture: "morbido",
    svg: S(`
      <path d="M72 74 Q88 78 84 88" stroke="#ec4899" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="32" fill="#f472b6" stroke="#db2777" stroke-width="3"/>
      <path d="M24 38 Q50 24 76 38 M20 52 Q50 38 80 52 M26 66 Q50 54 74 66" stroke="#fbcfe8" stroke-width="3" fill="none"/>
      <path d="M36 22 Q54 50 36 78 M54 20 Q72 50 54 80" stroke="#be185d" stroke-width="2.5" fill="none" opacity="0.5"/>
    `),
  },

  // ============================ OGGETTI DURI ============================
  sasso: {
    label: "Sasso",
    spoken: "Sasso",
    texture: "duro",
    svg: S(`
      <path d="M16 70 C14 48 28 30 52 30 C74 30 86 46 84 68 C82 80 20 82 16 70 Z" fill="#64748b" stroke="#334155" stroke-width="3"/>
      <path d="M24 52 C34 38 56 34 72 44" stroke="#94a3b8" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="38" cy="64" r="3" fill="#475569"/><circle cx="62" cy="60" r="4" fill="#475569"/>
    `),
  },
  roccia: {
    label: "Roccia",
    spoken: "Roccia",
    texture: "duro",
    svg: S(`
      <polygon points="12,78 26,34 52,20 76,36 88,78" fill="#475569" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="26,34 52,20 58,54 20,62" fill="#64748b"/>
      <polygon points="52,20 76,36 58,54" fill="#94a3b8"/>
    `),
  },
  noce: {
    label: "Guscio di noce",
    spoken: "Guscio di noce",
    texture: "duro",
    svg: S(`
      <ellipse cx="50" cy="52" rx="30" ry="34" fill="#92400e" stroke="#451a03" stroke-width="3"/>
      <path d="M50 18 V86" stroke="#451a03" stroke-width="3.5"/>
      <path d="M32 34 Q42 40 34 48 M30 56 Q42 62 34 70 M68 34 Q58 40 66 48 M70 56 Q58 62 66 70" stroke="#78350f" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="38" cy="32" rx="6" ry="10" fill="#d97706" opacity="0.4" transform="rotate(-18 38 32)"/>
    `),
  },
  mattone: {
    label: "Mattone",
    spoken: "Mattone",
    texture: "duro",
    svg: S(`
      <polygon points="14,48 48,26 86,42 52,64" fill="#ef4444" stroke="#991b1b" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="14,48 52,64 52,82 14,66" fill="#dc2626" stroke="#991b1b" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="52,64 86,42 86,60 52,82" fill="#b91c1c" stroke="#991b1b" stroke-width="2.5" stroke-linejoin="round"/>
      <ellipse cx="40" cy="44" rx="6" ry="3.5" fill="#991b1b"/>
      <ellipse cx="56" cy="50" rx="6" ry="3.5" fill="#991b1b"/>
    `),
  },
  martello: {
    label: "Martello di legno",
    spoken: "Martello di legno",
    texture: "duro",
    svg: S(`
      <rect x="44" y="42" width="12" height="48" rx="5" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
      <rect x="20" y="18" width="60" height="28" rx="8" fill="#92400e" stroke="#451a03" stroke-width="3"/>
      <rect x="24" y="22" width="52" height="8" rx="4" fill="#b45309" opacity="0.6"/>
    `),
  },
  castagna: {
    label: "Castagna",
    spoken: "Castagna",
    texture: "duro",
    svg: S(`
      <path d="M50 18 C72 28 84 48 80 68 C76 80 64 84 50 84 C36 84 24 80 20 68 C16 48 28 28 50 18 Z" fill="#7c2d12" stroke="#431407" stroke-width="3"/>
      <ellipse cx="50" cy="76" rx="22" ry="8" fill="#fde68a"/>
      <ellipse cx="38" cy="44" rx="7" ry="12" fill="#c2410c" opacity="0.55" transform="rotate(-18 38 44)"/>
    `),
  },
  tartaruga: {
    label: "Guscio di tartaruga",
    spoken: "Guscio di tartaruga",
    texture: "duro",
    svg: S(`
      <ellipse cx="50" cy="72" rx="38" ry="10" fill="#ca8a04" stroke="#713f12" stroke-width="2.5"/>
      <path d="M14 70 C14 34 32 22 50 22 C68 22 86 34 86 70 Z" fill="#15803d" stroke="#14532d" stroke-width="3"/>
      <polygon points="50,30 62,42 58,58 42,58 38,42" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
      <path d="M38 42 L20 52 M62 42 L80 52 M42 58 L32 70 M58 58 L68 70" stroke="#14532d" stroke-width="2.5"/>
    `),
  },
  legno_duro: {
    label: "Tronco di legno",
    spoken: "Tronco di legno",
    texture: "duro",
    svg: S(`
      <rect x="20" y="32" width="60" height="48" rx="8" fill="#78350f" stroke="#451a03" stroke-width="3"/>
      <ellipse cx="50" cy="32" rx="30" ry="12" fill="#fde68a" stroke="#78350f" stroke-width="3"/>
      <ellipse cx="50" cy="32" rx="20" ry="7.5" fill="none" stroke="#d97706" stroke-width="2"/>
      <ellipse cx="50" cy="32" rx="10" ry="3.5" fill="none" stroke="#b45309" stroke-width="2"/>
    `),
  },

  // ============================ OGGETTI LISCI ============================
  specchio: {
    label: "Specchio",
    spoken: "Specchio",
    texture: "liscio",
    svg: S(`
      <rect x="44" y="64" width="12" height="28" rx="6" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>
      <ellipse cx="50" cy="40" rx="28" ry="30" fill="#fbbf24" stroke="#b45309" stroke-width="3"/>
      <ellipse cx="50" cy="40" rx="21" ry="23" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
      <path d="M36 32 L54 18 M38 48 L64 28" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.85"/>
    `),
  },
  vetro: {
    label: "Vetro",
    spoken: "Bicchiere di vetro",
    texture: "liscio",
    svg: S(`
      <path d="M26 20 H74 L66 84 H34 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
      <ellipse cx="50" cy="20" rx="24" ry="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
      <path d="M36 32 L39 74" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>
    `),
  },
  saponetta: {
    label: "Saponetta",
    spoken: "Saponetta",
    texture: "liscio",
    svg: S(`
      <rect x="16" y="38" width="68" height="42" rx="20" fill="#38bdf8" stroke="#0284c7" stroke-width="3"/>
      <rect x="26" y="46" width="48" height="24" rx="12" fill="#7dd3fc"/>
      <path d="M32 52 H52" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
      <circle cx="28" cy="24" r="7" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="72" cy="22" r="9" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
    `),
  },
  palla_mare: {
    label: "Palla da mare",
    spoken: "Palla da mare",
    texture: "liscio",
    svg: S(`
      <circle cx="50" cy="50" r="35" fill="#ffffff" stroke="#0284c7" stroke-width="3"/>
      <path d="M50 15 A35 35 0 0 1 85 50 Q66 56 50 50 Q44 34 50 15 Z" fill="#ef4444"/>
      <path d="M85 50 A35 35 0 0 1 50 85 Q56 66 50 50 Q66 56 85 50 Z" fill="#facc15"/>
      <path d="M50 85 A35 35 0 0 1 15 50 Q34 44 50 50 Q56 66 50 85 Z" fill="#0ea5e9"/>
      <path d="M15 50 A35 35 0 0 1 50 15 Q44 34 50 50 Q34 44 15 50 Z" fill="#22c55e"/>
      <circle cx="50" cy="50" r="10" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
      <ellipse cx="36" cy="32" rx="10" ry="5.5" fill="#ffffff" opacity="0.72" transform="rotate(-30 36 32)"/>
    `),
  },
  perla: {
    label: "Perla",
    spoken: "Perla",
    texture: "liscio",
    svg: S(`
      <path d="M14 68 C22 86 78 86 86 68 L74 52 H26 Z" fill="#f9a8d4" stroke="#db2777" stroke-width="2.5"/>
      <circle cx="50" cy="48" r="24" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
      <circle cx="46" cy="44" r="16" fill="#ffffff"/>
      <ellipse cx="40" cy="36" rx="7" ry="4.5" fill="#e0f2fe" transform="rotate(-25 40 36)"/>
    `),
  },
  mela_liscia: {
    label: "Mela",
    spoken: "Mela",
    texture: "liscio",
    svg: S(`
      <path d="M50 26 V14" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="63" cy="19" rx="11" ry="5.5" fill="#22c55e" transform="rotate(-22 63 19)"/>
      <path d="M50 30 C32 22 18 36 22 58 C26 78 40 88 50 82 C60 88 74 78 78 58 C82 36 68 22 50 30 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"/>
      <ellipse cx="36" cy="46" rx="6" ry="13" fill="#ffffff" opacity="0.6" transform="rotate(-15 36 46)"/>
    `),
  },

  // ============================ OGGETTI RUVIDI ============================
  corteccia: {
    label: "Corteccia",
    spoken: "Corteccia d'albero",
    texture: "ruvido",
    svg: S(`
      <rect x="22" y="16" width="56" height="68" rx="8" fill="#78350f" stroke="#451a03" stroke-width="3"/>
      <path d="M34 20 Q30 38 36 52 Q30 68 34 82 M50 18 Q56 36 48 54 Q54 70 50 82 M66 20 Q62 40 68 58 Q62 72 66 82" stroke="#451a03" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M40 28 V42 M58 46 V64 M28 54 V70" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>
    `),
  },
  spugna: {
    label: "Spugna",
    spoken: "Spugna",
    texture: "ruvido",
    svg: S(`
      <rect x="14" y="42" width="72" height="36" rx="10" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
      <rect x="14" y="28" width="72" height="18" rx="8" fill="#15803d" stroke="#14532d" stroke-width="3"/>
      <circle cx="30" cy="56" r="4" fill="#ca8a04"/><circle cx="50" cy="64" r="5" fill="#ca8a04"/>
      <circle cx="70" cy="56" r="4" fill="#ca8a04"/><circle cx="42" cy="52" r="3" fill="#ca8a04"/>
      <circle cx="28" cy="36" r="2" fill="#4ade80"/><circle cx="44" cy="38" r="2" fill="#4ade80"/><circle cx="62" cy="36" r="2" fill="#4ade80"/><circle cx="74" cy="38" r="2" fill="#4ade80"/>
    `),
  },
  ananas: {
    label: "Ananas",
    spoken: "Ananas",
    texture: "ruvido",
    svg: S(`
      <path d="M50 38 L32 14 L46 28 L50 8 L54 28 L68 14 L50 38 Z" fill="#16a34a" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="50" cy="62" rx="26" ry="28" fill="#f59e0b" stroke="#b45309" stroke-width="3"/>
      <path d="M30 48 L66 78 M36 40 L72 68 M28 62 L54 86 M70 48 L34 78 M64 40 L28 68 M72 62 L46 86" stroke="#b45309" stroke-width="2.5"/>
    `),
  },
  pigna: {
    label: "Pigna del bosco",
    spoken: "Pigna del bosco",
    texture: "ruvido",
    svg: S(`
      <ellipse cx="50" cy="54" rx="26" ry="34" fill="#78350f" stroke="#451a03" stroke-width="3"/>
      <path d="M32 36 Q50 48 68 36 M26 52 Q50 64 74 52 M30 68 Q50 80 70 68" stroke="#d97706" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M38 26 L50 36 L62 26 M32 42 L50 54 L68 42 M34 58 L50 70 L66 58" stroke="#451a03" stroke-width="2.5" fill="none"/>
    `),
  },
  conchiglia: {
    label: "Conchiglia",
    spoken: "Conchiglia",
    texture: "ruvido",
    svg: S(`
      <path d="M50 82 L16 54 C14 28 34 18 50 18 C66 18 86 28 84 54 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="3" stroke-linejoin="round"/>
      <path d="M50 80 V20 M50 80 L32 24 M50 80 L68 24 M50 80 L20 42 M50 80 L80 42" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>
    `),
  },
  carta_vetrata: {
    label: "Carta vetrata",
    spoken: "Carta vetrata",
    texture: "ruvido",
    svg: S(`
      <rect x="18" y="20" width="64" height="60" rx="6" fill="#d97706" stroke="#78350f" stroke-width="3"/>
      <circle cx="30" cy="32" r="2.2" fill="#451a03"/><circle cx="46" cy="30" r="2.2" fill="#fef3c7"/><circle cx="64" cy="34" r="2.2" fill="#451a03"/>
      <circle cx="36" cy="48" r="2.2" fill="#fef3c7"/><circle cx="54" cy="46" r="2.2" fill="#451a03"/><circle cx="70" cy="50" r="2.2" fill="#fef3c7"/>
      <circle cx="28" cy="64" r="2.2" fill="#451a03"/><circle cx="48" cy="66" r="2.2" fill="#fef3c7"/><circle cx="66" cy="64" r="2.2" fill="#451a03"/>
      <circle cx="40" cy="58" r="2" fill="#451a03"/><circle cx="58" cy="38" r="2" fill="#451a03"/>
    `),
  },
};

export function getSpiaggiaItem(id) {
  return (
    SPIAGGIA_ITEMS[id] || {
      label: id,
      spoken: id,
      texture: "liscio",
      svg: S(`<circle cx="50" cy="50" r="32" fill="#38bdf8"/>`),
    }
  );
}

export function renderSpiaggiaArt(id, { className = "w-full h-full" } = {}) {
  const item = getSpiaggiaItem(id);
  return `<div class="${className} flex items-center justify-center pointer-events-none select-none">${item.svg}</div>`;
}

export function spawnBeachSparkles(cardEl) {
  if (!cardEl) return;
  const fx = document.createElement("div");
  fx.className = "absolute inset-0 overflow-hidden pointer-events-none";
  fx.innerHTML = [
    { left: "16%", top: "45%", icon: "✨", d: "0s" },
    { left: "48%", top: "30%", icon: "🐚", d: "0.2s" },
    { left: "74%", top: "45%", icon: "✨", d: "0.4s" },
  ]
    .map(
      (s) =>
        `<span class="fx-scent-sparkle" style="left:${s.left}; top:${s.top}; animation-delay:${s.d};">${s.icon}</span>`
    )
    .join("");
  cardEl.appendChild(fx);
}
