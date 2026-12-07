/**
 * OrtoArt.js — 35+ illustrazioni SVG in stile cartone animato 3D
 * per tutti gli alimenti e i 4 simboli dei sapori del Mondo 4 (L'Orto dei Sapori).
 */

const S = (inner) =>
  `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible drop-shadow-[0_4px_6px_rgba(15,23,42,0.28)]">${inner}</svg>`;

/**
 * I 4 SAPORI FONDAMENTALI con colori e simboli sempre fissi e ben riconoscibili:
 * 1. DOLCE  -> Miele 🍯 (Rosa / Ambra dorata)
 * 2. SALATO -> Saliera 🧂 (Azzurro)
 * 3. ASPRO  -> Limone 🍋 (Giallo brillante)
 * 4. AMARO  -> Caffè / Cacao amaro ☕ (Marrone caldo)
 */
export const TASTES = {
  dolce: {
    id: "dolce",
    label: "Dolce",
    upper: "DOLCE",
    emoji: "🍯",
    spoken: "Dolce",
    artId: "sapore_dolce",
    btnBg: "from-pink-200 via-rose-200 to-amber-300",
    btnBorder: "border-pink-400",
    btnText: "text-amber-950",
    subText: "text-rose-900",
    cardBorder: "border-pink-400",
    badgeBg: "bg-pink-100 text-rose-900 border-pink-300",
  },
  salato: {
    id: "salato",
    label: "Salato",
    upper: "SALATO",
    emoji: "🧂",
    spoken: "Salato",
    artId: "sapore_salato",
    btnBg: "from-sky-200 via-sky-300 to-blue-400",
    btnBorder: "border-sky-500",
    btnText: "text-sky-950",
    subText: "text-blue-950",
    cardBorder: "border-sky-400",
    badgeBg: "bg-sky-100 text-sky-900 border-sky-300",
  },
  aspro: {
    id: "aspro",
    label: "Aspro",
    upper: "ASPRO",
    emoji: "🍋",
    spoken: "Aspro",
    artId: "sapore_aspro",
    btnBg: "from-yellow-200 via-yellow-300 to-amber-300",
    btnBorder: "border-yellow-500",
    btnText: "text-amber-950",
    subText: "text-amber-900",
    cardBorder: "border-yellow-400",
    badgeBg: "bg-yellow-100 text-amber-900 border-yellow-400",
  },
  amaro: {
    id: "amaro",
    label: "Amaro",
    upper: "AMARO",
    emoji: "☕",
    spoken: "Amaro",
    artId: "sapore_amaro",
    btnBg: "from-amber-700 via-amber-800 to-stone-800",
    btnBorder: "border-amber-950",
    btnText: "text-amber-50",
    subText: "text-amber-200",
    cardBorder: "border-amber-700",
    badgeBg: "bg-amber-900 text-amber-100 border-amber-700",
  },
};

export const TASTE_ORDER = ["dolce", "salato", "aspro", "amaro"];

export const ORTO_ITEMS = {
  // ============================ SIMBOLI DEI 4 SAPORI ============================
  sapore_dolce: {
    label: "Dolce",
    spoken: "Sapore dolce",
    taste: "dolce",
    svg: S(`
      <circle cx="50" cy="50" r="44" fill="#fce7f3" stroke="#f472b6" stroke-width="4"/>
      <ellipse cx="50" cy="78" rx="22" ry="6" fill="#d97706" opacity="0.25"/>
      <rect x="28" y="34" width="44" height="44" rx="16" fill="#f59e0b" stroke="#b45309" stroke-width="3"/>
      <path d="M32 34 H68 C68 44 62 46 60 40 C58 34 52 48 48 44 C44 40 38 48 34 40 Z" fill="#fde047"/>
      <rect x="31" y="22" width="38" height="12" rx="5" fill="#ec4899" stroke="#be185d" stroke-width="2.5"/>
      <ellipse cx="42" cy="58" rx="7" ry="12" fill="#fef3c7" opacity="0.55" transform="rotate(-10 42 58)"/>
    `),
  },
  sapore_salato: {
    label: "Salato",
    spoken: "Sapore salato",
    taste: "salato",
    svg: S(`
      <circle cx="50" cy="50" r="44" fill="#e0f2fe" stroke="#38bdf8" stroke-width="4"/>
      <path d="M34 36 H66 L72 78 C72 82 68 84 62 84 H38 C32 84 28 82 28 78 Z" fill="#f8fafc" stroke="#0284c7" stroke-width="3"/>
      <path d="M32 54 H68 L71 78 C71 81 67 83 62 83 H38 C33 83 29 81 29 78 Z" fill="#ffffff"/>
      <path d="M35 36 C35 22 65 22 65 36 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>
      <circle cx="44" cy="28" r="2" fill="#1e293b"/><circle cx="50" cy="26" r="2" fill="#1e293b"/><circle cx="56" cy="28" r="2" fill="#1e293b"/>
      <circle cx="42" cy="18" r="2.2" fill="#ffffff"/><circle cx="50" cy="14" r="2.2" fill="#ffffff"/><circle cx="58" cy="18" r="2.2" fill="#ffffff"/>
    `),
  },
  sapore_aspro: {
    label: "Aspro",
    spoken: "Sapore aspro",
    taste: "aspro",
    svg: S(`
      <circle cx="50" cy="50" r="44" fill="#fef9c3" stroke="#eab308" stroke-width="4"/>
      <ellipse cx="50" cy="54" rx="30" ry="22" fill="#fde047" stroke="#ca8a04" stroke-width="3" transform="rotate(-14 50 54)"/>
      <circle cx="21" cy="61" r="5" fill="#fde047"/><circle cx="79" cy="47" r="5" fill="#fde047"/>
      <ellipse cx="44" cy="46" rx="12" ry="4.5" fill="#ffffff" opacity="0.7" transform="rotate(-14 44 46)"/>
      <path d="M54 32 C64 20 76 20 74 30 C65 34 58 36 54 32 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
    `),
  },
  sapore_amaro: {
    label: "Amaro",
    spoken: "Sapore amaro",
    taste: "amaro",
    svg: S(`
      <circle cx="50" cy="50" r="44" fill="#fef3c7" stroke="#78350f" stroke-width="4"/>
      <g transform="rotate(-24 38 56)">
        <ellipse cx="38" cy="56" rx="14" ry="20" fill="#78350f" stroke="#451a03" stroke-width="2.5"/>
        <path d="M38 38 Q44 56 36 74" stroke="#451a03" stroke-width="3" fill="none"/>
      </g>
      <g transform="rotate(24 63 46)">
        <ellipse cx="63" cy="46" rx="14" ry="20" fill="#92400e" stroke="#451a03" stroke-width="2.5"/>
        <path d="M63 28 Q57 46 65 64" stroke="#451a03" stroke-width="3" fill="none"/>
      </g>
      <path d="M38 22 Q34 14 40 10 M54 20 Q50 12 56 8" stroke="#92400e" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.6"/>
    `),
  },

  // ============================ ALIMENTI DOLCI ============================
  fragola: {
    label: "Fragola matura",
    spoken: "Fragola matura",
    taste: "dolce",
    svg: S(`
      <path d="M50 88 C24 78 18 46 30 30 C38 22 62 22 70 30 C82 46 76 78 50 88 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"/>
      <path d="M28 28 L42 16 L50 28 L58 16 L72 28 L58 35 L50 26 L42 35 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
      <circle cx="38" cy="44" r="2.4" fill="#fef08a"/><circle cx="52" cy="42" r="2.4" fill="#fef08a"/><circle cx="64" cy="46" r="2.4" fill="#fef08a"/>
      <circle cx="42" cy="58" r="2.4" fill="#fef08a"/><circle cx="58" cy="60" r="2.4" fill="#fef08a"/><circle cx="50" cy="73" r="2.4" fill="#fef08a"/>
    `),
  },
  torta: {
    label: "Torta al cioccolato",
    spoken: "Torta al cioccolato",
    taste: "dolce",
    svg: S(`
      <ellipse cx="50" cy="84" rx="38" ry="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
      <rect x="20" y="42" width="60" height="38" rx="8" fill="#78350f" stroke="#451a03" stroke-width="2.5"/>
      <rect x="20" y="58" width="60" height="8" fill="#fde68a"/>
      <path d="M18 44 C18 32 82 32 82 44 C82 52 72 54 68 48 C64 42 58 56 52 50 C46 44 38 56 32 48 C26 42 18 52 18 44 Z" fill="#451a03"/>
      <circle cx="50" cy="26" r="9" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
      <path d="M50 17 Q56 10 62 12" stroke="#15803d" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="47" cy="23" r="2.5" fill="#fecaca"/>
    `),
  },
  miele: {
    label: "Miele",
    spoken: "Miele",
    taste: "dolce",
    svg: S(`
      <rect x="24" y="34" width="52" height="50" rx="18" fill="#f59e0b" stroke="#b45309" stroke-width="3"/>
      <path d="M26 36 H74 C74 48 66 52 63 44 C60 36 53 54 48 48 C43 42 36 52 32 44 Z" fill="#fde047"/>
      <rect x="28" y="20" width="44" height="14" rx="6" fill="#ec4899" stroke="#be185d" stroke-width="2.5"/>
      <polygon points="50,50 60,56 60,68 50,74 40,68 40,56" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <ellipse cx="36" cy="60" rx="5" ry="12" fill="#fef9c3" opacity="0.5"/>
    `),
  },
  banana: {
    label: "Banana",
    spoken: "Banana",
    taste: "dolce",
    svg: S(`
      <path d="M20 68 C32 90 76 82 84 30 C86 20 77 14 73 22 C66 56 38 68 23 59 C17 56 16 63 20 68 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>
      <path d="M28 69 C44 77 68 68 77 32" stroke="#fef9c3" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.7"/>
      <rect x="73" y="13" width="7" height="10" rx="2" fill="#78350f" transform="rotate(14 76 18)"/>
    `),
  },
  gelato: {
    label: "Gelato",
    spoken: "Gelato",
    taste: "dolce",
    svg: S(`
      <polygon points="34,54 66,54 50,92" fill="#f59e0b" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M39 62 L58 72 M43 74 L55 80 M61 62 L44 74" stroke="#b45309" stroke-width="2" opacity="0.45"/>
      <circle cx="38" cy="44" r="16" fill="#f472b6" stroke="#db2777" stroke-width="2"/>
      <circle cx="62" cy="44" r="16" fill="#fef08a" stroke="#eab308" stroke-width="2"/>
      <circle cx="50" cy="30" r="17" fill="#a855f7" stroke="#7e22ce" stroke-width="2"/>
      <circle cx="44" cy="24" r="4" fill="#ffffff" opacity="0.55"/>
      <circle cx="50" cy="14" r="5" fill="#ef4444"/>
    `),
  },
  mela: {
    label: "Mela rossa",
    spoken: "Mela rossa",
    taste: "dolce",
    svg: S(`
      <path d="M50 26 V14" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="63" cy="19" rx="12" ry="6" fill="#22c55e" stroke="#15803d" stroke-width="1.5" transform="rotate(-22 63 19)"/>
      <path d="M50 30 C32 22 18 36 22 58 C26 78 40 88 50 82 C60 88 74 78 78 58 C82 36 68 22 50 30 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"/>
      <ellipse cx="36" cy="46" rx="6" ry="12" fill="#fecaca" opacity="0.65" transform="rotate(-15 36 46)"/>
    `),
  },
  biscotti: {
    label: "Biscotti",
    spoken: "Biscotti",
    taste: "dolce",
    svg: S(`
      <circle cx="38" cy="58" r="24" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>
      <circle cx="64" cy="46" r="22" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>
      <circle cx="30" cy="52" r="3.5" fill="#451a03"/><circle cx="44" cy="64" r="3.5" fill="#451a03"/><circle cx="34" cy="68" r="3" fill="#451a03"/>
      <circle cx="58" cy="38" r="3.5" fill="#451a03"/><circle cx="72" cy="46" r="3.5" fill="#451a03"/><circle cx="62" cy="54" r="3" fill="#451a03"/>
    `),
  },
  cioccolatino: {
    label: "Cioccolatino",
    spoken: "Cioccolatino al latte",
    taste: "dolce",
    svg: S(`
      <polygon points="10,36 28,48 10,64" fill="#ec4899" stroke="#be185d" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="90,36 72,48 90,64" fill="#ec4899" stroke="#be185d" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="24" y="28" width="52" height="44" rx="14" fill="#92400e" stroke="#451a03" stroke-width="3"/>
      <path d="M32 42 Q50 32 68 42 M32 56 Q50 46 68 56" stroke="#fde68a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    `),
  },
  caramella: {
    label: "Caramella",
    spoken: "Caramella",
    taste: "dolce",
    svg: S(`
      <polygon points="8,32 28,50 8,68" fill="#f472b6" stroke="#db2777" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="92,32 72,50 92,68" fill="#f472b6" stroke="#db2777" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="50" cy="50" r="24" fill="#fce7f3" stroke="#ec4899" stroke-width="3.5"/>
      <path d="M36 36 Q50 50 64 36 M36 64 Q50 50 64 64" stroke="#ec4899" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="6" fill="#fde047"/>
    `),
  },
  pesca: {
    label: "Pesca",
    spoken: "Pesca",
    taste: "dolce",
    svg: S(`
      <ellipse cx="62" cy="20" rx="13" ry="6" fill="#22c55e" stroke="#15803d" stroke-width="1.5" transform="rotate(-24 62 20)"/>
      <path d="M50 26 C30 24 18 42 24 64 C28 78 42 86 50 86 C58 86 72 78 76 64 C82 42 70 24 50 26 Z" fill="#fb923c" stroke="#ea580c" stroke-width="2.5"/>
      <path d="M50 28 C44 46 46 68 50 85" stroke="#f97316" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="36" cy="52" rx="8" ry="12" fill="#fda4af" opacity="0.6"/>
    `),
  },
  pera: {
    label: "Pera",
    spoken: "Pera",
    taste: "dolce",
    svg: S(`
      <path d="M50 18 Q54 10 60 12" stroke="#78350f" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="64" cy="20" rx="10" ry="5" fill="#22c55e" transform="rotate(-20 64 20)"/>
      <path d="M50 20 C62 20 64 38 72 52 C80 68 70 88 50 88 C30 88 20 68 28 52 C36 38 38 20 50 20 Z" fill="#a3e635" stroke="#65a30d" stroke-width="2.5"/>
      <ellipse cx="40" cy="62" rx="6" ry="11" fill="#ecfccb" opacity="0.65" transform="rotate(-12 40 62)"/>
    `),
  },

  // ============================ ALIMENTI SALATI ============================
  patatine: {
    label: "Patatine fritte",
    spoken: "Patatine fritte",
    taste: "salato",
    svg: S(`
      <rect x="26" y="18" width="9" height="44" rx="3" fill="#facc15" stroke="#ca8a04" stroke-width="2" transform="rotate(-8 30 40)"/>
      <rect x="38" y="14" width="9" height="48" rx="3" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
      <rect x="50" y="12" width="9" height="50" rx="3" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
      <rect x="62" y="16" width="9" height="46" rx="3" fill="#fde047" stroke="#ca8a04" stroke-width="2" transform="rotate(8 66 39)"/>
      <path d="M22 46 H78 L70 88 H30 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="50" cy="67" r="10" fill="#fef08a"/>
      <circle cx="35" cy="28" r="1.8" fill="#ffffff"/><circle cx="55" cy="22" r="1.8" fill="#ffffff"/><circle cx="67" cy="30" r="1.8" fill="#ffffff"/>
    `),
  },
  salatini: {
    label: "Pretzel",
    spoken: "Pretzel",
    taste: "salato",
    svg: S(`
      <path d="M32 76 C14 68 14 34 34 26 C46 20 56 34 50 48 C44 34 54 20 66 26 C86 34 86 68 68 76 C56 80 48 68 50 56 C52 68 44 80 32 76 Z" fill="none" stroke="#b45309" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M32 76 C14 68 14 34 34 26 C46 20 56 34 50 48 C44 34 54 20 66 26 C86 34 86 68 68 76 C56 80 48 68 50 56 C52 68 44 80 32 76 Z" fill="none" stroke="#d97706" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="28" cy="36" r="2.6" fill="#ffffff"/><circle cx="72" cy="36" r="2.6" fill="#ffffff"/>
      <circle cx="24" cy="60" r="2.6" fill="#ffffff"/><circle cx="76" cy="60" r="2.6" fill="#ffffff"/>
      <circle cx="50" cy="54" r="2.8" fill="#ffffff"/>
    `),
  },
  formaggio: {
    label: "Formaggio",
    spoken: "Formaggio stagionato",
    taste: "salato",
    svg: S(`
      <polygon points="16,66 56,22 86,44 86,74 16,74" fill="#facc15" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="16,66 86,44 86,74 16,74" fill="#eab308" stroke="#ca8a04" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="42" cy="60" r="6" fill="#a16207"/><circle cx="64" cy="58" r="5" fill="#a16207"/>
      <circle cx="74" cy="66" r="4" fill="#a16207"/><circle cx="52" cy="40" r="4.5" fill="#ca8a04"/>
    `),
  },
  olive: {
    label: "Olive",
    spoken: "Olive",
    taste: "salato",
    svg: S(`
      <ellipse cx="38" cy="58" rx="18" ry="24" fill="#65a30d" stroke="#3f6212" stroke-width="3" transform="rotate(-24 38 58)"/>
      <circle cx="32" cy="40" r="5.5" fill="#ef4444"/>
      <ellipse cx="64" cy="46" rx="18" ry="24" fill="#84cc16" stroke="#3f6212" stroke-width="3" transform="rotate(20 64 46)"/>
      <circle cx="70" cy="28" r="5.5" fill="#ef4444"/>
      <ellipse cx="60" cy="48" rx="5" ry="10" fill="#ecfccb" opacity="0.55" transform="rotate(20 60 48)"/>
    `),
  },
  pane_salato: {
    label: "Focaccia",
    spoken: "Focaccia",
    taste: "salato",
    svg: S(`
      <rect x="16" y="34" width="68" height="44" rx="16" fill="#f59e0b" stroke="#b45309" stroke-width="3"/>
      <rect x="22" y="40" width="56" height="32" rx="12" fill="#fde68a"/>
      <circle cx="34" cy="52" r="4" fill="#d97706" opacity="0.6"/><circle cx="50" cy="58" r="4.5" fill="#d97706" opacity="0.6"/>
      <circle cx="66" cy="50" r="4" fill="#d97706" opacity="0.6"/>
      <circle cx="34" cy="52" r="2.2" fill="#ffffff"/><circle cx="50" cy="58" r="2.4" fill="#ffffff"/><circle cx="66" cy="50" r="2.2" fill="#ffffff"/>
      <circle cx="42" cy="45" r="2" fill="#ffffff"/><circle cx="58" cy="65" r="2" fill="#ffffff"/>
    `),
  },
  cracker: {
    label: "Cracker",
    spoken: "Cracker",
    taste: "salato",
    svg: S(`
      <rect x="20" y="20" width="60" height="60" rx="8" fill="#fbbf24" stroke="#b45309" stroke-width="3.5" stroke-dasharray="7 3"/>
      <circle cx="36" cy="36" r="3" fill="#92400e"/><circle cx="50" cy="36" r="3" fill="#92400e"/><circle cx="64" cy="36" r="3" fill="#92400e"/>
      <circle cx="36" cy="50" r="3" fill="#92400e"/><circle cx="50" cy="50" r="3" fill="#92400e"/><circle cx="64" cy="50" r="3" fill="#92400e"/>
      <circle cx="36" cy="64" r="3" fill="#92400e"/><circle cx="50" cy="64" r="3" fill="#92400e"/><circle cx="64" cy="64" r="3" fill="#92400e"/>
      <circle cx="43" cy="43" r="2.2" fill="#ffffff"/><circle cx="57" cy="57" r="2.2" fill="#ffffff"/>
    `),
  },

  // ============================ ALIMENTI ASPRI ============================
  limone: {
    label: "Limone",
    spoken: "Limone",
    taste: "aspro",
    svg: S(`
      <ellipse cx="50" cy="54" rx="34" ry="25" fill="#fde047" stroke="#eab308" stroke-width="3" transform="rotate(-14 50 54)"/>
      <circle cx="17" cy="62" r="6" fill="#fde047"/><circle cx="83" cy="46" r="6" fill="#fde047"/>
      <ellipse cx="44" cy="44" rx="14" ry="5" fill="#fef9c3" opacity="0.75" transform="rotate(-14 44 44)"/>
      <path d="M54 30 C64 16 78 16 76 28 C66 32 58 34 54 30 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
    `),
  },
  kiwi: {
    label: "Kiwi verde",
    spoken: "Kiwi verde",
    taste: "aspro",
    svg: S(`
      <circle cx="50" cy="52" r="35" fill="#92400e" stroke="#78350f" stroke-width="3"/>
      <circle cx="50" cy="52" r="29" fill="#84cc16"/>
      <ellipse cx="50" cy="52" rx="11" ry="13" fill="#ecfccb"/>
      <circle cx="50" cy="32" r="2.3" fill="#1e293b"/><circle cx="50" cy="72" r="2.3" fill="#1e293b"/>
      <circle cx="31" cy="52" r="2.3" fill="#1e293b"/><circle cx="69" cy="52" r="2.3" fill="#1e293b"/>
      <circle cx="37" cy="38" r="2.3" fill="#1e293b"/><circle cx="63" cy="38" r="2.3" fill="#1e293b"/>
      <circle cx="37" cy="66" r="2.3" fill="#1e293b"/><circle cx="63" cy="66" r="2.3" fill="#1e293b"/>
    `),
  },
  arancia_pompelmo: {
    label: "Pompelmo",
    spoken: "Pompelmo",
    taste: "aspro",
    svg: S(`
      <circle cx="50" cy="52" r="35" fill="#fb923c" stroke="#ea580c" stroke-width="3"/>
      <circle cx="50" cy="52" r="29" fill="#fef3c7"/>
      <circle cx="50" cy="52" r="25" fill="#fb7185"/>
      <path d="M50 27 V77 M25 52 H75 M32 34 L68 70 M68 34 L32 70" stroke="#fef3c7" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="50" cy="52" r="4.5" fill="#fef3c7"/>
    `),
  },
  pompelmo: {
    label: "Pompelmo",
    spoken: "Pompelmo",
    taste: "aspro",
    svg: S(`
      <circle cx="50" cy="52" r="35" fill="#fb923c" stroke="#ea580c" stroke-width="3"/>
      <circle cx="50" cy="52" r="29" fill="#fef3c7"/>
      <circle cx="50" cy="52" r="25" fill="#fb7185"/>
      <path d="M50 27 V77 M25 52 H75 M32 34 L68 70 M68 34 L32 70" stroke="#fef3c7" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="50" cy="52" r="4.5" fill="#fef3c7"/>
    `),
  },
  lime: {
    label: "Lime",
    spoken: "Lime",
    taste: "aspro",
    svg: S(`
      <ellipse cx="50" cy="54" rx="33" ry="24" fill="#4ade80" stroke="#16a34a" stroke-width="3" transform="rotate(-14 50 54)"/>
      <circle cx="18" cy="61" r="5.5" fill="#4ade80"/><circle cx="82" cy="47" r="5.5" fill="#4ade80"/>
      <ellipse cx="44" cy="45" rx="13" ry="4.5" fill="#dcfce7" opacity="0.75" transform="rotate(-14 44 45)"/>
      <path d="M54 30 C64 16 78 16 76 28 C66 32 58 34 54 30 Z" fill="#15803d"/>
    `),
  },
  aceto_lime: {
    label: "Aceto e Lime",
    spoken: "Aceto di limone e lime",
    taste: "aspro",
    svg: S(`
      <rect x="28" y="14" width="16" height="10" rx="3" fill="#ca8a04"/>
      <path d="M30 24 H42 L50 42 V82 C50 86 46 88 36 88 C26 88 22 86 22 82 V42 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
      <rect x="24" y="52" width="24" height="18" rx="4" fill="#ffffff"/>
      <circle cx="36" cy="61" r="5" fill="#facc15"/>
      <circle cx="70" cy="68" r="19" fill="#4ade80" stroke="#16a34a" stroke-width="2.5"/>
      <circle cx="70" cy="68" r="14" fill="#dcfce7"/>
      <circle cx="70" cy="68" r="11" fill="#86efac"/>
      <path d="M70 57 V79 M59 68 H81" stroke="#ffffff" stroke-width="2.5"/>
    `),
  },
  aceto: {
    label: "Aceto",
    spoken: "Aceto",
    taste: "aspro",
    svg: S(`
      <rect x="41" y="12" width="18" height="11" rx="3" fill="#92400e"/>
      <path d="M43 23 H57 L68 46 V82 C68 87 62 90 50 90 C38 90 32 87 32 82 V46 Z" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
      <rect x="35" y="52" width="30" height="20" rx="5" fill="#ffffff" stroke="#eab308" stroke-width="2"/>
      <ellipse cx="50" cy="62" rx="9" ry="6" fill="#facc15"/>
    `),
  },
  ribes: {
    label: "Ribes",
    spoken: "Ribes",
    taste: "aspro",
    svg: S(`
      <path d="M50 18 V76 M50 32 L34 40 M50 44 L66 52 M50 56 L34 64" stroke="#15803d" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="62" cy="22" rx="12" ry="6" fill="#22c55e" transform="rotate(-18 62 22)"/>
      <circle cx="32" cy="42" r="10" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
      <circle cx="68" cy="52" r="10" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
      <circle cx="32" cy="66" r="10" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
      <circle cx="50" cy="76" r="10" fill="#f43f5e" stroke="#be123c" stroke-width="2"/>
      <circle cx="29" cy="39" r="2.8" fill="#fecaca"/><circle cx="65" cy="49" r="2.8" fill="#fecaca"/>
    `),
  },

  // ============================ ALIMENTI AMARI ============================
  caffe: {
    label: "Caffè espresso",
    spoken: "Caffè espresso",
    taste: "amaro",
    svg: S(`
      <path d="M38 26 Q34 16 40 10 M52 24 Q48 14 54 8 M64 26 Q60 16 66 10" stroke="#cbd5e1" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M70 44 H78 C86 44 86 62 76 62 H68" stroke="#e2e8f0" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M22 38 H72 L66 72 C64 78 58 80 47 80 C36 80 30 78 28 72 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>
      <ellipse cx="47" cy="40" rx="22" ry="6" fill="#451a03"/>
      <ellipse cx="47" cy="84" rx="34" ry="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
    `),
  },
  cacao_amaro: {
    label: "Cacao puro",
    spoken: "Cacao puro",
    taste: "amaro",
    svg: S(`
      <rect x="20" y="18" width="60" height="66" rx="8" fill="#451a03" stroke="#292524" stroke-width="3"/>
      <rect x="26" y="24" width="21" height="16" rx="3" fill="#78350f"/>
      <rect x="53" y="24" width="21" height="16" rx="3" fill="#78350f"/>
      <rect x="26" y="44" width="21" height="16" rx="3" fill="#78350f"/>
      <rect x="53" y="44" width="21" height="16" rx="3" fill="#78350f"/>
      <rect x="26" y="64" width="21" height="14" rx="3" fill="#78350f"/>
      <rect x="53" y="64" width="21" height="14" rx="3" fill="#78350f"/>
      <path d="M20 66 H80 V80 C80 83 77 84 74 84 H26 C23 84 20 83 20 80 Z" fill="#92400e"/>
      <text x="50" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#fef3c7">99%</text>
    `),
  },
  radicchio: {
    label: "Radicchio rosso",
    spoken: "Radicchio rosso",
    taste: "amaro",
    svg: S(`
      <circle cx="50" cy="54" r="32" fill="#881337" stroke="#4c0519" stroke-width="3"/>
      <path d="M50 84 C30 74 24 46 38 26 C46 34 48 56 50 84 Z" fill="#be123c"/>
      <path d="M50 84 C70 74 76 46 62 26 C54 34 52 56 50 84 Z" fill="#9f1239"/>
      <path d="M50 84 V30 M50 68 L32 48 M50 68 L68 48 M50 52 L38 36 M50 52 L62 36" stroke="#fff1f2" stroke-width="4" stroke-linecap="round"/>
    `),
  },
  cicoria: {
    label: "Cicoria",
    spoken: "Cicoria",
    taste: "amaro",
    svg: S(`
      <path d="M50 88 C30 72 18 46 28 20 C38 30 46 52 50 88 Z" fill="#15803d" stroke="#14532d" stroke-width="2.5"/>
      <path d="M50 88 C70 72 82 46 72 20 C62 30 54 52 50 88 Z" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>
      <path d="M50 88 C40 60 40 32 50 12 C60 32 60 60 50 88 Z" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
      <path d="M50 86 V24 M50 76 L32 34 M50 76 L68 34" stroke="#dcfce7" stroke-width="3" stroke-linecap="round"/>
    `),
  },
  carciofo: {
    label: "Carciofo",
    spoken: "Carciofo",
    taste: "amaro",
    svg: S(`
      <rect x="44" y="72" width="12" height="20" rx="5" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
      <ellipse cx="34" cy="54" rx="16" ry="22" fill="#15803d" stroke="#14532d" stroke-width="2" transform="rotate(-18 34 54)"/>
      <ellipse cx="66" cy="54" rx="16" ry="22" fill="#15803d" stroke="#14532d" stroke-width="2" transform="rotate(18 66 54)"/>
      <ellipse cx="50" cy="48" rx="18" ry="26" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
      <path d="M36 42 L50 22 L64 42 Z" fill="#7e22ce" opacity="0.65"/>
      <path d="M32 58 L50 38 L68 58 Z" fill="#4ade80" stroke="#15803d" stroke-width="2"/>
    `),
  },
};

export function getOrtoItem(id) {
  return (
    ORTO_ITEMS[id] || {
      label: id,
      spoken: id,
      taste: "dolce",
      svg: S(`<circle cx="50" cy="50" r="32" fill="#4ade80"/>`),
    }
  );
}

export function renderOrtoArt(id, { className = "w-full h-full" } = {}) {
  const item = getOrtoItem(id);
  return `<div class="${className} flex items-center justify-center pointer-events-none select-none">${item.svg}</div>`;
}

export function spawnTasteSparkles(cardEl) {
  if (!cardEl) return;
  const fx = document.createElement("div");
  fx.className = "absolute inset-0 overflow-hidden pointer-events-none";
  fx.innerHTML = [
    { left: "16%", top: "45%", icon: "✨", d: "0s" },
    { left: "48%", top: "30%", icon: "⭐", d: "0.2s" },
    { left: "74%", top: "45%", icon: "✨", d: "0.4s" },
  ]
    .map(
      (s) =>
        `<span class="fx-scent-sparkle" style="left:${s.left}; top:${s.top}; animation-delay:${s.d};">${s.icon}</span>`
    )
    .join("");
  cardEl.appendChild(fx);
}
