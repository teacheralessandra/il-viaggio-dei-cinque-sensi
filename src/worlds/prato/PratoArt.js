/**
 * PratoArt.js — 40+ illustrazioni SVG in stile cartone animato 3D
 * per tutti gli elementi del Mondo 3 (Il Prato dei Profumi).
 */

const S = (inner) =>
  `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible drop-shadow-[0_4px_6px_rgba(15,23,42,0.28)]">${inner}</svg>`;

export const PRATO_ITEMS = {
  // ============================ FIORI & PIANTE ============================
  rosa: {
    label: "Rosa",
    spoken: "Rosa",
    svg: S(`
      <path d="M50 56 V92" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="36" cy="74" rx="12" ry="6" fill="#22c55e" transform="rotate(-28 36 74)"/>
      <ellipse cx="64" cy="78" rx="12" ry="6" fill="#16a34a" transform="rotate(28 64 78)"/>
      <circle cx="50" cy="38" r="24" fill="#e11d48"/>
      <circle cx="38" cy="34" r="14" fill="#f43f5e"/>
      <circle cx="62" cy="34" r="14" fill="#f43f5e"/>
      <circle cx="50" cy="24" r="14" fill="#fb7185"/>
      <circle cx="50" cy="40" r="13" fill="#be123c"/>
      <path d="M42 38 C42 30 58 30 58 38 C58 46 44 48 44 40 C44 35 54 35 53 40" stroke="#fda4af" stroke-width="3" fill="none" stroke-linecap="round"/>
    `),
  },
  margherita: {
    label: "Margherita",
    spoken: "Margherita",
    svg: S(`
      <path d="M50 54 V92" stroke="#16a34a" stroke-width="5.5" stroke-linecap="round"/>
      <ellipse cx="37" cy="76" rx="11" ry="5.5" fill="#22c55e" transform="rotate(-25 37 76)"/>
      <ellipse cx="50" cy="18" rx="8" ry="15" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <ellipse cx="50" cy="60" rx="8" ry="15" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <ellipse cx="29" cy="39" rx="15" ry="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <ellipse cx="71" cy="39" rx="15" ry="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <ellipse cx="35" cy="24" rx="8" ry="14" fill="#f8fafc" transform="rotate(-45 35 24)"/>
      <ellipse cx="65" cy="24" rx="8" ry="14" fill="#f8fafc" transform="rotate(45 65 24)"/>
      <ellipse cx="35" cy="54" rx="8" ry="14" fill="#f8fafc" transform="rotate(45 35 54)"/>
      <ellipse cx="65" cy="54" rx="8" ry="14" fill="#f8fafc" transform="rotate(-45 65 54)"/>
      <circle cx="50" cy="39" r="13" fill="#facc15" stroke="#eab308" stroke-width="2"/>
    `),
  },
  girasole: {
    label: "Girasole",
    spoken: "Girasole",
    svg: S(`
      <path d="M50 62 V94" stroke="#15803d" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="34" cy="78" rx="13" ry="6.5" fill="#22c55e" transform="rotate(-25 34 78)"/>
      <circle cx="50" cy="40" r="28" fill="#facc15"/>
      <circle cx="50" cy="14" r="9" fill="#fde047"/><circle cx="50" cy="66" r="9" fill="#fde047"/>
      <circle cx="24" cy="40" r="9" fill="#fde047"/><circle cx="76" cy="40" r="9" fill="#fde047"/>
      <circle cx="31" cy="21" r="9" fill="#f59e0b"/><circle cx="69" cy="21" r="9" fill="#f59e0b"/>
      <circle cx="31" cy="59" r="9" fill="#f59e0b"/><circle cx="69" cy="59" r="9" fill="#f59e0b"/>
      <circle cx="50" cy="40" r="17" fill="#78350f"/>
      <circle cx="44" cy="36" r="2" fill="#b45309"/><circle cx="56" cy="36" r="2" fill="#b45309"/>
      <circle cx="50" cy="45" r="2" fill="#b45309"/><circle cx="43" cy="45" r="2" fill="#b45309"/><circle cx="57" cy="45" r="2" fill="#b45309"/>
    `),
  },
  lavanda: {
    label: "Lavanda",
    spoken: "Lavanda",
    svg: S(`
      <path d="M50 92 L34 42 M50 92 L50 24 M50 92 L66 42" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="50" cy="18" rx="6" ry="8" fill="#a855f7"/>
      <ellipse cx="44" cy="28" rx="6" ry="7" fill="#9333ea"/><ellipse cx="56" cy="28" rx="6" ry="7" fill="#c084fc"/>
      <ellipse cx="43" cy="40" rx="6" ry="7" fill="#a855f7"/><ellipse cx="57" cy="40" rx="6" ry="7" fill="#7e22ce"/>
      <ellipse cx="32" cy="34" rx="5.5" ry="7" fill="#c084fc"/><ellipse cx="28" cy="46" rx="5.5" ry="7" fill="#9333ea"/>
      <ellipse cx="38" cy="50" rx="5.5" ry="7" fill="#a855f7"/>
      <ellipse cx="68" cy="34" rx="5.5" ry="7" fill="#c084fc"/><ellipse cx="72" cy="46" rx="5.5" ry="7" fill="#9333ea"/>
      <ellipse cx="62" cy="50" rx="5.5" ry="7" fill="#a855f7"/>
      <path d="M36 74 H64" stroke="#f472b6" stroke-width="5" stroke-linecap="round"/>
    `),
  },
  tulipano: {
    label: "Tulipano",
    spoken: "Tulipano",
    svg: S(`
      <path d="M50 56 V92" stroke="#16a34a" stroke-width="6" stroke-linecap="round"/>
      <path d="M50 86 Q28 74 26 54 Q40 62 50 78 Z" fill="#22c55e"/>
      <path d="M50 86 Q72 74 74 54 Q60 62 50 78 Z" fill="#16a34a"/>
      <path d="M30 22 C24 44 34 60 50 60 C66 60 76 44 70 22 L58 34 L50 18 L42 34 Z" fill="#f97316" stroke="#ea580c" stroke-width="2"/>
      <path d="M40 58 C34 44 38 28 50 20 C62 28 66 44 60 58 Z" fill="#fb923c"/>
    `),
  },
  dente_di_leone: {
    label: "Dente di leone",
    spoken: "Dente di leone",
    svg: S(`
      <path d="M50 52 V92" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>
      <circle cx="50" cy="38" r="24" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="50" cy="38" r="14" fill="#ffffff"/>
      <circle cx="50" cy="38" r="6" fill="#94a3b8"/>
      <path d="M74 22 L84 16 M78 32 L88 28" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
      <circle cx="85" cy="15" r="3" fill="#ffffff"/><circle cx="89" cy="27" r="2.5" fill="#ffffff"/>
    `),
  },
  gelsomino: {
    label: "Gelsomino",
    spoken: "Gelsomino",
    svg: S(`
      <circle cx="50" cy="50" r="40" fill="#1e293b" opacity="0.12"/>
      <ellipse cx="26" cy="72" rx="14" ry="7" fill="#15803d" transform="rotate(-32 26 72)"/>
      <ellipse cx="74" cy="72" rx="14" ry="7" fill="#16a34a" transform="rotate(32 74 72)"/>
      <ellipse cx="50" cy="24" rx="10" ry="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <ellipse cx="74" cy="42" rx="10" ry="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" transform="rotate(72 74 42)"/>
      <ellipse cx="64" cy="68" rx="10" ry="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" transform="rotate(144 64 68)"/>
      <ellipse cx="36" cy="68" rx="10" ry="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" transform="rotate(-144 36 68)"/>
      <ellipse cx="26" cy="42" rx="10" ry="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" transform="rotate(-72 26 42)"/>
      <circle cx="50" cy="48" r="10" fill="#fde047"/>
      <circle cx="78" cy="20" r="5" fill="#fde047" opacity="0.85"/>
    `),
  },
  papavero: {
    label: "Papavero",
    spoken: "Papavero",
    svg: S(`
      <path d="M50 56 V92" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>
      <circle cx="36" cy="36" r="18" fill="#dc2626"/>
      <circle cx="64" cy="36" r="18" fill="#ef4444"/>
      <circle cx="38" cy="52" r="16" fill="#b91c1c"/>
      <circle cx="62" cy="52" r="16" fill="#dc2626"/>
      <circle cx="50" cy="44" r="11" fill="#1e293b"/>
      <circle cx="50" cy="44" r="4" fill="#475569"/>
    `),
  },
  cactus: {
    label: "Cactus",
    spoken: "Cactus",
    svg: S(`
      <rect x="30" y="70" width="40" height="22" rx="6" fill="#c2410c"/>
      <rect x="26" y="66" width="48" height="8" rx="3" fill="#ea580c"/>
      <rect x="40" y="18" width="20" height="52" rx="10" fill="#16a34a" stroke="#15803d" stroke-width="2"/>
      <path d="M40 46 H26 V32" stroke="#16a34a" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M60 40 H74 V28" stroke="#16a34a" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="46" cy="28" r="1.5" fill="#fef08a"/><circle cx="54" cy="38" r="1.5" fill="#fef08a"/><circle cx="46" cy="52" r="1.5" fill="#fef08a"/>
    `),
  },
  menta: {
    label: "Menta",
    spoken: "Menta",
    svg: S(`
      <path d="M50 86 V44" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>
      <path d="M50 66 C26 68 14 48 22 30 C40 30 52 44 50 66 Z" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>
      <path d="M50 66 C74 68 86 48 78 30 C60 30 48 44 50 66 Z" fill="#16a34a" stroke="#15803d" stroke-width="2.5"/>
      <path d="M50 52 C38 36 38 18 50 10 C62 18 62 36 50 52 Z" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>
      <path d="M50 50 L50 18 M48 62 L28 38 M52 62 L72 38" stroke="#bbf7d0" stroke-width="2" stroke-linecap="round"/>
    `),
  },
  rosmarino: {
    label: "Rosmarino",
    spoken: "Rosmarino",
    svg: S(`
      <path d="M50 90 L50 16" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
      <path d="M50 76 L26 62 M50 76 L74 62 M50 62 L24 46 M50 62 L76 46 M50 48 L26 32 M50 48 L74 32 M50 34 L32 20 M50 34 L68 20" stroke="#15803d" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="38" cy="40" r="3.5" fill="#93c5fd"/><circle cx="62" cy="54" r="3.5" fill="#93c5fd"/>
    `),
  },

  // ============================ FRUTTA ============================
  fragola: {
    label: "Fragola",
    spoken: "Fragola",
    svg: S(`
      <path d="M50 86 C26 76 20 46 30 30 C38 22 62 22 70 30 C80 46 74 76 50 86 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"/>
      <path d="M30 28 L42 18 L50 28 L58 18 L70 28 L58 34 L50 26 L42 34 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
      <circle cx="38" cy="44" r="2.2" fill="#fef08a"/><circle cx="52" cy="42" r="2.2" fill="#fef08a"/><circle cx="64" cy="46" r="2.2" fill="#fef08a"/>
      <circle cx="42" cy="58" r="2.2" fill="#fef08a"/><circle cx="58" cy="60" r="2.2" fill="#fef08a"/><circle cx="50" cy="72" r="2.2" fill="#fef08a"/>
    `),
  },
  limone: {
    label: "Limone",
    spoken: "Limone",
    svg: S(`
      <ellipse cx="50" cy="54" rx="34" ry="25" fill="#fde047" stroke="#eab308" stroke-width="3" transform="rotate(-14 50 54)"/>
      <circle cx="17" cy="62" r="6" fill="#fde047"/><circle cx="83" cy="46" r="6" fill="#fde047"/>
      <ellipse cx="44" cy="44" rx="14" ry="5" fill="#fef9c3" opacity="0.7" transform="rotate(-14 44 44)"/>
      <path d="M54 30 C64 16 78 16 76 28 C66 32 58 34 54 30 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
    `),
  },
  pera: {
    label: "Pera",
    spoken: "Pera",
    svg: S(`
      <path d="M50 18 Q54 10 60 12" stroke="#78350f" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="64" cy="20" rx="10" ry="5" fill="#22c55e" transform="rotate(-20 64 20)"/>
      <path d="M50 20 C62 20 64 38 72 52 C80 68 70 88 50 88 C30 88 20 68 28 52 C36 38 38 20 50 20 Z" fill="#a3e635" stroke="#65a30d" stroke-width="2.5"/>
      <ellipse cx="40" cy="62" rx="6" ry="11" fill="#ecfccb" opacity="0.6" transform="rotate(-12 40 62)"/>
    `),
  },
  banana: {
    label: "Banana",
    spoken: "Banana",
    svg: S(`
      <path d="M22 68 C32 88 74 80 82 32 C84 22 76 16 72 22 C66 56 38 68 24 60 C18 58 18 64 22 68 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>
      <rect x="72" y="14" width="7" height="10" rx="2" fill="#78350f" transform="rotate(14 75 19)"/>
    `),
  },
  arancia: {
    label: "Arancia",
    spoken: "Arancia",
    svg: S(`
      <circle cx="50" cy="56" r="30" fill="#f97316" stroke="#c2410c" stroke-width="2.5"/>
      <ellipse cx="38" cy="44" rx="8" ry="12" fill="#fdba74" opacity="0.55" transform="rotate(-24 38 44)"/>
      <path d="M50 26 V16" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="64" cy="22" rx="13" ry="6.5" fill="#22c55e" stroke="#15803d" stroke-width="2" transform="rotate(-18 64 22)"/>
    `),
  },
  arancia_tagliata: {
    label: "Arancia tagliata",
    spoken: "Arancia tagliata",
    svg: S(`
      <circle cx="50" cy="52" r="35" fill="#f97316" stroke="#c2410c" stroke-width="3"/>
      <circle cx="50" cy="52" r="29" fill="#fff7ed"/>
      <circle cx="50" cy="52" r="25" fill="#fb923c"/>
      <path d="M50 27 V77 M25 52 H75 M32 34 L68 70 M68 34 L32 70" stroke="#fff7ed" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="50" cy="52" r="4.5" fill="#fff7ed"/>
    `),
  },
  mela: {
    label: "Mela",
    spoken: "Mela",
    svg: S(`
      <path d="M50 26 V14" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="62" cy="19" rx="11" ry="5.5" fill="#22c55e" transform="rotate(-22 62 19)"/>
      <path d="M50 30 C32 22 18 36 22 58 C26 78 40 88 50 82 C60 88 74 78 78 58 C82 36 68 22 50 30 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"/>
      <ellipse cx="36" cy="46" rx="6" ry="11" fill="#fecaca" opacity="0.6" transform="rotate(-15 36 46)"/>
    `),
  },
  uva: {
    label: "Uva",
    spoken: "Uva",
    svg: S(`
      <path d="M50 24 V12" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="62" cy="18" rx="11" ry="5.5" fill="#22c55e" transform="rotate(-20 62 18)"/>
      <circle cx="36" cy="36" r="11" fill="#9333ea"/><circle cx="50" cy="34" r="11" fill="#a855f7"/><circle cx="64" cy="36" r="11" fill="#7e22ce"/>
      <circle cx="32" cy="52" r="11" fill="#7e22ce"/><circle cx="46" cy="52" r="11" fill="#9333ea"/><circle cx="60" cy="52" r="11" fill="#a855f7"/>
      <circle cx="40" cy="68" r="11" fill="#a855f7"/><circle cx="54" cy="68" r="11" fill="#7e22ce"/>
      <circle cx="47" cy="82" r="10" fill="#9333ea"/>
    `),
  },
  ciliegia: {
    label: "Ciliegia",
    spoken: "Ciliegia",
    svg: S(`
      <path d="M34 58 Q40 24 58 18 Q56 36 68 60" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="70" cy="22" rx="12" ry="6" fill="#22c55e" transform="rotate(18 70 22)"/>
      <circle cx="32" cy="68" r="16" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
      <circle cx="68" cy="70" r="16" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
      <circle cx="27" cy="63" r="4" fill="#fecaca" opacity="0.75"/>
      <circle cx="63" cy="65" r="4" fill="#fecaca" opacity="0.75"/>
    `),
  },
  pesca: {
    label: "Pesca",
    spoken: "Pesca",
    svg: S(`
      <ellipse cx="62" cy="20" rx="13" ry="6" fill="#22c55e" transform="rotate(-24 62 20)"/>
      <path d="M50 26 C30 24 18 42 24 64 C28 78 42 86 50 86 C58 86 72 78 76 64 C82 42 70 24 50 26 Z" fill="#fb923c" stroke="#ea580c" stroke-width="2.5"/>
      <path d="M50 28 C44 46 46 68 50 85" stroke="#f97316" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="36" cy="52" rx="8" ry="12" fill="#fda4af" opacity="0.55"/>
    `),
  },
  anguria: {
    label: "Anguria",
    spoken: "Anguria",
    svg: S(`
      <path d="M12 46 A38 38 0 0 0 88 46 Z" fill="#16a34a"/>
      <path d="M18 46 A32 32 0 0 0 82 46 Z" fill="#dcfce7"/>
      <path d="M22 46 A28 28 0 0 0 78 46 Z" fill="#f43f5e"/>
      <circle cx="38" cy="56" r="2.8" fill="#1e293b"/><circle cx="50" cy="62" r="2.8" fill="#1e293b"/><circle cx="62" cy="56" r="2.8" fill="#1e293b"/>
      <circle cx="44" cy="70" r="2.5" fill="#1e293b"/><circle cx="56" cy="70" r="2.5" fill="#1e293b"/>
    `),
  },

  // ============================ CASA & CUCINA ============================
  pane: {
    label: "Pane caldo",
    spoken: "Pane appena sfornato",
    svg: S(`
      <path d="M36 22 Q32 14 38 8 M50 20 Q46 12 52 6 M64 22 Q60 14 66 8" stroke="#fde68a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M14 62 C14 38 30 30 50 30 C70 30 86 38 86 62 C86 76 74 82 50 82 C26 82 14 76 14 62 Z" fill="#d97706" stroke="#92400e" stroke-width="3"/>
      <path d="M28 42 L40 54 M46 38 L58 52 M64 42 L74 54" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
    `),
  },
  caffe: {
    label: "Tazzina di caffè",
    spoken: "Tazzina di caffè",
    svg: S(`
      <path d="M38 26 Q34 16 40 10 M52 24 Q48 14 54 8 M64 26 Q60 16 66 10" stroke="#cbd5e1" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M70 44 H78 C86 44 86 62 76 62 H68" stroke="#e2e8f0" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M22 38 H72 L66 72 C64 78 58 80 47 80 C36 80 30 78 28 72 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>
      <ellipse cx="47" cy="40" rx="22" ry="6" fill="#451a03"/>
      <ellipse cx="47" cy="84" rx="34" ry="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
    `),
  },
  sapone: {
    label: "Saponetta",
    spoken: "Saponetta profumata",
    svg: S(`
      <rect x="18" y="38" width="64" height="40" rx="18" fill="#f472b6" stroke="#db2777" stroke-width="3"/>
      <rect x="28" y="46" width="44" height="24" rx="10" fill="#f9a8d4"/>
      <circle cx="26" cy="24" r="8" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="72" cy="22" r="10" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="52" cy="18" r="6" fill="#ffffff" stroke="#7dd3fc" stroke-width="2"/>
    `),
  },
  biscotti: {
    label: "Biscotti caldi",
    spoken: "Biscotti appena sfornati",
    svg: S(`
      <circle cx="38" cy="58" r="24" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>
      <circle cx="64" cy="46" r="22" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>
      <circle cx="30" cy="52" r="3.5" fill="#451a03"/><circle cx="44" cy="64" r="3.5" fill="#451a03"/><circle cx="34" cy="68" r="3" fill="#451a03"/>
      <circle cx="58" cy="38" r="3.5" fill="#451a03"/><circle cx="72" cy="46" r="3.5" fill="#451a03"/><circle cx="62" cy="54" r="3" fill="#451a03"/>
      <path d="M44 18 Q40 12 46 6 M62 16 Q58 10 64 4" stroke="#fde68a" stroke-width="3" fill="none" stroke-linecap="round"/>
    `),
  },

  // ============================ ODORI SGRADEVOLI (GIOCO 2) ============================
  spazzatura: {
    label: "Spazzatura",
    spoken: "Spazzatura",
    svg: S(`
      <path d="M32 22 Q26 12 34 6 M52 18 Q46 10 54 4 M70 22 Q64 12 72 6" stroke="#84cc16" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M24 38 H76 L70 86 H30 Z" fill="#64748b" stroke="#334155" stroke-width="3"/>
      <rect x="20" y="28" width="60" height="10" rx="4" fill="#475569"/>
      <rect x="40" y="20" width="20" height="8" rx="3" fill="#334155"/>
      <path d="M38 48 V78 M50 48 V78 M62 48 V78" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
    `),
  },
  calzini_sporchi: {
    label: "Calzini sporchi",
    spoken: "Calzini sporchi",
    svg: S(`
      <path d="M34 18 Q28 10 36 4 M58 18 Q52 10 60 4" stroke="#84cc16" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M32 24 H54 V56 L74 68 C82 74 76 88 64 84 L34 72 C28 68 28 60 32 54 Z" fill="#a8a29e" stroke="#57534e" stroke-width="3"/>
      <path d="M32 32 H54 M32 40 H54" stroke="#dc2626" stroke-width="3.5"/>
      <circle cx="46" cy="64" r="5" fill="#78716c"/><circle cx="62" cy="74" r="4" fill="#65a30d"/>
    `),
  },
  pesce_avariato: {
    label: "Pesce avariato",
    spoken: "Pesce avariato",
    svg: S(`
      <path d="M38 24 Q34 14 40 8 M58 22 Q54 12 60 6" stroke="#84cc16" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <polygon points="72,54 90,38 90,70" fill="#65a30d"/>
      <ellipse cx="46" cy="54" rx="32" ry="18" fill="#84cc16" stroke="#4d7c0f" stroke-width="3"/>
      <path d="M26 48 L34 56 M34 48 L26 56" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      <path d="M44 42 Q48 54 44 66 M56 44 Q60 54 56 64" stroke="#4d7c0f" stroke-width="2.5" fill="none"/>
    `),
  },
  fumo_scarico: {
    label: "Fumo di scarico",
    spoken: "Fumo di scarico",
    svg: S(`
      <rect x="10" y="54" width="32" height="16" rx="4" fill="#475569" stroke="#1e293b" stroke-width="2.5"/>
      <ellipse cx="42" cy="62" rx="4" ry="8" fill="#1e293b"/>
      <circle cx="56" cy="56" r="12" fill="#64748b"/>
      <circle cx="70" cy="46" r="15" fill="#475569"/>
      <circle cx="78" cy="30" r="14" fill="#334155"/>
      <circle cx="62" cy="30" r="10" fill="#64748b"/>
    `),
  },

  // ============================ DISTRATTORI SCENE (GIOCO 3) ============================
  sasso: {
    label: "Sasso",
    spoken: "Sasso",
    svg: S(`<path d="M18 72 C14 52 28 36 52 38 C72 40 86 52 84 72 C82 82 22 82 18 72 Z" fill="#94a3b8" stroke="#64748b" stroke-width="2.5"/><ellipse cx="42" cy="52" rx="12" ry="6" fill="#cbd5e1" opacity="0.6"/>`),
  },
  erba: {
    label: "Ciuffo d'erba",
    spoken: "Ciuffo d'erba",
    svg: S(`<path d="M24 84 Q20 50 14 36 Q30 50 38 74 Q42 40 50 24 Q58 42 62 74 Q72 48 86 38 Q78 58 76 84 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>`),
  },
  fungo: {
    label: "Fungo",
    spoken: "Fungo",
    svg: S(`<rect x="38" y="50" width="24" height="34" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><path d="M16 54 C16 24 84 24 84 54 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"/><circle cx="34" cy="40" r="6" fill="#fff"/><circle cx="56" cy="34" r="5" fill="#fff"/><circle cx="68" cy="44" r="4.5" fill="#fff"/>`),
  },
  farfalla: {
    label: "Farfalla",
    spoken: "Farfalla",
    svg: S(`<ellipse cx="32" cy="42" rx="18" ry="14" fill="#38bdf8" transform="rotate(-24 32 42)"/><ellipse cx="68" cy="42" rx="18" ry="14" fill="#38bdf8" transform="rotate(24 68 42)"/><ellipse cx="36" cy="62" rx="13" ry="10" fill="#0ea5e9" transform="rotate(18 36 62)"/><ellipse cx="64" cy="62" rx="13" ry="10" fill="#0ea5e9" transform="rotate(-18 64 62)"/><rect x="46" y="34" width="8" height="38" rx="4" fill="#1e293b"/>`),
  },
  tazza_acqua: {
    label: "Bicchiere d'acqua",
    spoken: "Bicchiere d'acqua",
    svg: S(`<path d="M26 22 H74 L66 84 H34 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="3"/><path d="M30 46 H70 L66 82 H34 Z" fill="#7dd3fc"/>`),
  },
  tovagliolo: {
    label: "Tovagliolo",
    spoken: "Tovagliolo",
    svg: S(`<polygon points="50,18 86,78 14,78" fill="#fef9c3" stroke="#eab308" stroke-width="3" stroke-linejoin="round"/><line x1="50" y1="18" x2="50" y2="78" stroke="#fde047" stroke-width="3"/>`),
  },
  cucchiaio: {
    label: "Cucchiaio",
    spoken: "Cucchiaio",
    svg: S(`<ellipse cx="50" cy="28" rx="14" ry="18" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/><rect x="45" y="44" width="10" height="44" rx="5" fill="#94a3b8"/>`),
  },
  libro: {
    label: "Libro",
    spoken: "Libro",
    svg: S(`<rect x="20" y="20" width="60" height="62" rx="6" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/><rect x="28" y="20" width="8" height="62" fill="#1d4ed8"/><rect x="42" y="34" width="28" height="12" rx="3" fill="#fef08a"/>`),
  },
  piatto: {
    label: "Piatto",
    spoken: "Piatto",
    svg: S(`<circle cx="50" cy="52" r="34" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/><circle cx="50" cy="52" r="22" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/>`),
  },

  // ============================ COPPIE FONTE <-> PRODOTTO (GIOCO 4 L3) ============================
  profumo_lavanda: {
    label: "Profumo lavanda",
    spoken: "Boccetta di profumo alla lavanda",
    svg: S(`
      <rect x="40" y="14" width="20" height="12" rx="3" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
      <rect x="44" y="26" width="12" height="8" fill="#e2e8f0"/>
      <rect x="24" y="34" width="52" height="52" rx="16" fill="#e9d5ff" stroke="#9333ea" stroke-width="3"/>
      <rect x="30" y="52" width="40" height="28" rx="10" fill="#a855f7"/>
      <circle cx="50" cy="52" r="9" fill="#ffffff"/><circle cx="50" cy="52" r="5" fill="#7e22ce"/>
    `),
  },
  spicchio_limone: {
    label: "Spicchio limone",
    spoken: "Spicchio di limone",
    svg: S(`
      <path d="M14 44 A36 36 0 0 0 86 44 Z" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
      <path d="M22 44 A28 28 0 0 0 78 44 Z" fill="#fef9c3"/>
      <path d="M26 44 A24 24 0 0 0 74 44 Z" fill="#fde047"/>
      <path d="M50 44 V68 M50 44 L34 62 M50 44 L66 62" stroke="#ffffff" stroke-width="3"/>
    `),
  },
  chicchi_caffe: {
    label: "Chicchi di caffè",
    spoken: "Chicchi di caffè",
    svg: S(`
      <g transform="rotate(-24 38 56)">
        <ellipse cx="38" cy="56" rx="16" ry="22" fill="#78350f" stroke="#451a03" stroke-width="2.5"/>
        <path d="M38 36 Q44 56 36 76" stroke="#451a03" stroke-width="3" fill="none"/>
      </g>
      <g transform="rotate(24 64 46)">
        <ellipse cx="64" cy="46" rx="16" ry="22" fill="#92400e" stroke="#451a03" stroke-width="2.5"/>
        <path d="M64 26 Q58 46 66 66" stroke="#451a03" stroke-width="3" fill="none"/>
      </g>
    `),
  },
  petali_rosa: {
    label: "Petali di rosa",
    spoken: "Petali di rosa",
    svg: S(`
      <path d="M24 44 C18 26 38 18 48 34 C46 50 30 56 24 44 Z" fill="#f43f5e" stroke="#be123c" stroke-width="2"/>
      <path d="M56 36 C64 20 84 26 78 46 C68 58 54 52 56 36 Z" fill="#fb7185" stroke="#be123c" stroke-width="2"/>
      <path d="M36 76 C28 60 52 52 64 68 C62 84 44 88 36 76 Z" fill="#e11d48" stroke="#9f1239" stroke-width="2"/>
    `),
  },
  sapone_rosa: {
    label: "Sapone alla rosa",
    spoken: "Saponetta alla rosa",
    svg: S(`
      <rect x="16" y="34" width="68" height="44" rx="20" fill="#fda4af" stroke="#e11d48" stroke-width="3"/>
      <circle cx="50" cy="56" r="13" fill="#e11d48"/>
      <circle cx="50" cy="56" r="6" fill="#fda4af"/>
      <circle cx="26" cy="22" r="7" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="74" cy="22" r="9" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
    `),
  },
  spiga_grano: {
    label: "Spiga di grano",
    spoken: "Spiga di grano",
    svg: S(`
      <path d="M50 90 V20" stroke="#ca8a04" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="40" cy="28" rx="6" ry="10" fill="#facc15" transform="rotate(-30 40 28)"/>
      <ellipse cx="60" cy="28" rx="6" ry="10" fill="#eab308" transform="rotate(30 60 28)"/>
      <ellipse cx="38" cy="44" rx="6" ry="10" fill="#eab308" transform="rotate(-30 38 44)"/>
      <ellipse cx="62" cy="44" rx="6" ry="10" fill="#facc15" transform="rotate(30 62 44)"/>
      <ellipse cx="38" cy="60" rx="6" ry="10" fill="#facc15" transform="rotate(-30 38 60)"/>
      <ellipse cx="62" cy="60" rx="6" ry="10" fill="#eab308" transform="rotate(30 62 60)"/>
      <ellipse cx="50" cy="16" rx="5.5" ry="9" fill="#fde047"/>
    `),
  },
  caramella_menta: {
    label: "Caramella menta",
    spoken: "Caramella alla menta",
    svg: S(`
      <polygon points="10,36 28,50 10,64" fill="#34d399" stroke="#059669" stroke-width="2.5"/>
      <polygon points="90,36 72,50 90,64" fill="#34d399" stroke="#059669" stroke-width="2.5"/>
      <circle cx="50" cy="50" r="24" fill="#ffffff" stroke="#10b981" stroke-width="3.5"/>
      <path d="M36 36 Q50 50 64 36 M36 64 Q50 50 64 64" stroke="#10b981" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="6" fill="#34d399"/>
    `),
  },
};

export function getPratoItem(id) {
  return (
    PRATO_ITEMS[id] || {
      label: id,
      spoken: id,
      svg: S(`<circle cx="50" cy="50" r="32" fill="#c084fc"/>`),
    }
  );
}

export function renderPratoArt(id, { className = "w-full h-full" } = {}) {
  const item = getPratoItem(id);
  return `<div class="${className} flex items-center justify-center pointer-events-none select-none">${item.svg}</div>`;
}

export function spawnScentSparkles(cardEl) {
  if (!cardEl) return;
  const fx = document.createElement("div");
  fx.className = "absolute inset-0 overflow-hidden pointer-events-none";
  fx.innerHTML = [
    { left: "16%", top: "45%", icon: "✨", d: "0s" },
    { left: "48%", top: "30%", icon: "🌸", d: "0.2s" },
    { left: "74%", top: "45%", icon: "✨", d: "0.4s" },
  ]
    .map(
      (s) =>
        `<span class="fx-scent-sparkle" style="left:${s.left}; top:${s.top}; animation-delay:${s.d};">${s.icon}</span>`
    )
    .join("");
  cardEl.appendChild(fx);
}
