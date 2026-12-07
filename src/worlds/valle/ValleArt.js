import { ASSETS } from "../../assets.js";

/**
 * ValleArt.js — 31 illustrazioni SVG in stile cartone animato 3D per tutti i suoni
 * del Mondo 2 (La Valle dei Suoni): 13 animali, 10 fenomeni della natura, 8 rumori quotidiani.
 * Include animazioni visive dedicate quando il bambino indovina!
 */

const S = (inner) =>
  `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible drop-shadow-[0_4px_6px_rgba(15,23,42,0.28)]">${inner}</svg>`;

export const VALLE_ITEMS = {
  // ============================ ANIMALI (13) ============================
  "animali.cane": {
    category: "animali",
    soundKey: "cane",
    label: "Cane",
    effect: "animal",
    svg: S(`
      <ellipse cx="22" cy="48" rx="11" ry="20" fill="#92400e" transform="rotate(14 22 48)"/>
      <ellipse cx="78" cy="48" rx="11" ry="20" fill="#92400e" transform="rotate(-14 78 48)"/>
      <circle cx="50" cy="52" r="30" fill="#d97706"/>
      <ellipse cx="50" cy="63" rx="18" ry="14" fill="#fef3c7"/>
      <circle cx="38" cy="46" r="5" fill="#1e293b"/><circle cx="36.5" cy="44.5" r="1.8" fill="#fff"/>
      <circle cx="62" cy="46" r="5" fill="#1e293b"/><circle cx="60.5" cy="44.5" r="1.8" fill="#fff"/>
      <ellipse cx="50" cy="58" rx="7" ry="5" fill="#1e293b"/>
      <path d="M43 66 Q50 73 57 66" stroke="#78350f" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="50" cy="72" rx="5" ry="6" fill="#fb7185"/>
    `),
  },
  "animali.gatto": {
    category: "animali",
    soundKey: "gatto",
    label: "Gatto",
    effect: "animal",
    svg: S(`
      <polygon points="22,42 28,14 46,32" fill="#f97316"/>
      <polygon points="26,38 30,20 42,32" fill="#fda4af"/>
      <polygon points="78,42 72,14 54,32" fill="#f97316"/>
      <polygon points="74,38 70,20 58,32" fill="#fda4af"/>
      <circle cx="50" cy="56" r="29" fill="#fb923c"/>
      <ellipse cx="50" cy="64" rx="16" ry="12" fill="#ffedd5"/>
      <circle cx="38" cy="50" r="5.2" fill="#15803d"/><circle cx="38" cy="50" r="2.5" fill="#0f172a"/><circle cx="36.5" cy="48.5" r="1.4" fill="#fff"/>
      <circle cx="62" cy="50" r="5.2" fill="#15803d"/><circle cx="62" cy="50" r="2.5" fill="#0f172a"/><circle cx="60.5" cy="48.5" r="1.4" fill="#fff"/>
      <polygon points="46,59 54,59 50,64" fill="#f43f5e"/>
      <path d="M44 68 Q50 72 56 68" stroke="#9a3412" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M16 56 L32 58 M16 64 L32 63 M84 56 L68 58 M84 64 L68 63" stroke="#7c2d12" stroke-width="2.2" stroke-linecap="round"/>
    `),
  },
  "animali.mucca": {
    category: "animali",
    soundKey: "mucca",
    label: "Mucca",
    effect: "animal",
    svg: S(`
      <path d="M30 24 Q24 12 34 14" stroke="#fcd34d" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M70 24 Q76 12 66 14" stroke="#fcd34d" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="20" cy="36" rx="12" ry="7" fill="#1e293b" transform="rotate(-18 20 36)"/>
      <ellipse cx="80" cy="36" rx="12" ry="7" fill="#1e293b" transform="rotate(18 80 36)"/>
      <rect x="23" y="24" width="54" height="54" rx="24" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <ellipse cx="36" cy="36" rx="10" ry="8" fill="#1e293b"/>
      <ellipse cx="66" cy="42" rx="8" ry="10" fill="#1e293b"/>
      <circle cx="38" cy="46" r="4.5" fill="#0f172a"/><circle cx="36.8" cy="44.8" r="1.5" fill="#fff"/>
      <circle cx="62" cy="46" r="4.5" fill="#0f172a"/><circle cx="60.8" cy="44.8" r="1.5" fill="#fff"/>
      <ellipse cx="50" cy="67" rx="24" ry="15" fill="#fbcfe8"/>
      <circle cx="40" cy="65" r="3.5" fill="#be185d"/><circle cx="60" cy="65" r="3.5" fill="#be185d"/>
      <path d="M43 74 Q50 79 57 74" stroke="#be185d" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `),
  },
  "animali.pecora": {
    category: "animali",
    soundKey: "pecora",
    label: "Pecora",
    effect: "animal",
    svg: S(`
      <circle cx="32" cy="32" r="16" fill="#f8fafc"/>
      <circle cx="50" cy="24" r="17" fill="#ffffff"/>
      <circle cx="68" cy="32" r="16" fill="#f8fafc"/>
      <circle cx="24" cy="52" r="15" fill="#f1f5f9"/>
      <circle cx="76" cy="52" r="15" fill="#f1f5f9"/>
      <circle cx="36" cy="70" r="15" fill="#f8fafc"/>
      <circle cx="64" cy="70" r="15" fill="#f8fafc"/>
      <ellipse cx="22" cy="48" rx="9" ry="5" fill="#334155" transform="rotate(-22 22 48)"/>
      <ellipse cx="78" cy="48" rx="9" ry="5" fill="#334155" transform="rotate(22 78 48)"/>
      <ellipse cx="50" cy="56" rx="22" ry="23" fill="#475569"/>
      <circle cx="42" cy="51" r="4" fill="#fff"/><circle cx="42" cy="51" r="2" fill="#0f172a"/>
      <circle cx="58" cy="51" r="4" fill="#fff"/><circle cx="58" cy="51" r="2" fill="#0f172a"/>
      <circle cx="50" cy="35" r="10" fill="#ffffff"/>
      <circle cx="42" cy="37" r="7" fill="#ffffff"/>
      <circle cx="58" cy="37" r="7" fill="#ffffff"/>
      <path d="M45 65 Q50 70 55 65" stroke="#f8fafc" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `),
  },
  "animali.anatra": {
    category: "animali",
    soundKey: "anatra",
    label: "Anatra",
    effect: "animal",
    svg: S(`
      <ellipse cx="50" cy="68" rx="30" ry="20" fill="#facc15"/>
      <ellipse cx="56" cy="68" rx="16" ry="11" fill="#eab308"/>
      <circle cx="44" cy="38" r="20" fill="#fde047"/>
      <ellipse cx="68" cy="43" rx="15" ry="7.5" fill="#f97316"/>
      <circle cx="49" cy="34" r="4.5" fill="#0f172a"/><circle cx="47.8" cy="32.8" r="1.5" fill="#fff"/>
      <path d="M22 64 Q14 54 24 58" fill="#facc15"/>
      <path d="M38 86 L34 94 M56 86 L60 94" stroke="#f97316" stroke-width="5" stroke-linecap="round"/>
    `),
  },
  "animali.cavallo": {
    category: "animali",
    soundKey: "cavallo",
    label: "Cavallo",
    effect: "animal",
    svg: S(`
      <polygon points="28,34 32,12 44,28" fill="#78350f"/>
      <polygon points="72,34 68,12 56,28" fill="#78350f"/>
      <path d="M40 20 Q50 8 62 22 Q56 32 42 32 Z" fill="#451a03"/>
      <rect x="26" y="24" width="48" height="60" rx="22" fill="#92400e"/>
      <path d="M46 26 L54 26 L52 54 L48 54 Z" fill="#fef3c7" opacity="0.9"/>
      <circle cx="38" cy="44" r="4.5" fill="#0f172a"/><circle cx="36.8" cy="42.8" r="1.5" fill="#fff"/>
      <circle cx="62" cy="44" r="4.5" fill="#0f172a"/><circle cx="60.8" cy="42.8" r="1.5" fill="#fff"/>
      <ellipse cx="50" cy="69" rx="20" ry="15" fill="#b45309"/>
      <circle cx="41" cy="68" r="3" fill="#451a03"/><circle cx="59" cy="68" r="3" fill="#451a03"/>
      <path d="M43 77 Q50 82 57 77" stroke="#451a03" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `),
  },
  "animali.maiale": {
    category: "animali",
    soundKey: "maiale",
    label: "Maiale",
    effect: "animal",
    svg: S(`
      <polygon points="20,40 24,16 44,28" fill="#f472b6"/>
      <polygon points="80,40 76,16 56,28" fill="#f472b6"/>
      <circle cx="50" cy="54" r="31" fill="#f9a8d4"/>
      <circle cx="38" cy="45" r="4.8" fill="#1e293b"/><circle cx="36.8" cy="43.8" r="1.5" fill="#fff"/>
      <circle cx="62" cy="45" r="4.8" fill="#1e293b"/><circle cx="60.8" cy="43.8" r="1.5" fill="#fff"/>
      <ellipse cx="50" cy="60" rx="16" ry="11" fill="#f472b6" stroke="#ec4899" stroke-width="2"/>
      <ellipse cx="44" cy="60" rx="3.2" ry="4.5" fill="#9d174d"/>
      <ellipse cx="56" cy="60" rx="3.2" ry="4.5" fill="#9d174d"/>
      <path d="M42 75 Q50 81 58 75" stroke="#be185d" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `),
  },
  "animali.gufo": {
    category: "animali",
    soundKey: "gufo",
    label: "Gufo",
    effect: "animal",
    svg: S(`
      <ellipse cx="50" cy="58" rx="28" ry="30" fill="#7c2d12"/>
      <polygon points="24,34 30,14 42,28" fill="#7c2d12"/>
      <polygon points="76,34 70,14 58,28" fill="#7c2d12"/>
      <ellipse cx="50" cy="67" rx="18" ry="18" fill="#fed7aa"/>
      <circle cx="38" cy="44" r="12" fill="#fef3c7" stroke="#9a3412" stroke-width="2.5"/>
      <circle cx="62" cy="44" r="12" fill="#fef3c7" stroke="#9a3412" stroke-width="2.5"/>
      <circle cx="38" cy="44" r="6" fill="#0f172a"/><circle cx="36" cy="42" r="2" fill="#fff"/>
      <circle cx="62" cy="44" r="6" fill="#0f172a"/><circle cx="60" cy="42" r="2" fill="#fff"/>
      <polygon points="45,51 55,51 50,60" fill="#f59e0b"/>
      <path d="M38 87 L34 94 M42 87 L42 94 M58 87 L58 94 M62 87 L66 94" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
    `),
  },
  "animali.gallina": {
    category: "animali",
    soundKey: "gallina",
    label: "Gallina",
    effect: "animal",
    svg: S(`
      <path d="M40 20 C40 12 48 12 48 19 C50 11 58 13 56 21 C61 16 66 22 60 27 L40 27 Z" fill="#ef4444"/>
      <ellipse cx="50" cy="64" rx="29" ry="22" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <circle cx="50" cy="40" r="18" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
      <ellipse cx="58" cy="64" rx="14" ry="10" fill="#fde68a"/>
      <circle cx="43" cy="37" r="3.8" fill="#0f172a"/><circle cx="42" cy="36" r="1.2" fill="#fff"/>
      <circle cx="57" cy="37" r="3.8" fill="#0f172a"/><circle cx="56" cy="36" r="1.2" fill="#fff"/>
      <polygon points="45,43 55,43 50,51" fill="#f59e0b"/>
      <ellipse cx="50" cy="54" rx="4.5" ry="5" fill="#ef4444"/>
      <path d="M40 85 L38 93 M60 85 L62 93" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
    `),
  },
  "animali.rana": {
    category: "animali",
    soundKey: "rana",
    label: "Rana",
    effect: "animal",
    svg: S(`
      <circle cx="32" cy="30" r="14" fill="#22c55e"/>
      <circle cx="68" cy="30" r="14" fill="#22c55e"/>
      <circle cx="32" cy="30" r="8.5" fill="#ffffff"/><circle cx="32" cy="30" r="4.5" fill="#0f172a"/><circle cx="30.5" cy="28.5" r="1.5" fill="#fff"/>
      <circle cx="68" cy="30" r="8.5" fill="#ffffff"/><circle cx="68" cy="30" r="4.5" fill="#0f172a"/><circle cx="66.5" cy="28.5" r="1.5" fill="#fff"/>
      <ellipse cx="50" cy="58" rx="34" ry="26" fill="#22c55e"/>
      <ellipse cx="50" cy="68" rx="22" ry="13" fill="#bbf7d0"/>
      <circle cx="28" cy="56" r="5" fill="#fb7185" opacity="0.65"/>
      <circle cx="72" cy="56" r="5" fill="#fb7185" opacity="0.65"/>
      <path d="M32 58 Q50 74 68 58" stroke="#14532d" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    `),
  },
  "animali.gallo": {
    category: "animali",
    soundKey: "gallo",
    label: "Gallo",
    effect: "animal",
    svg: S(`
      <path d="M14 58 Q8 34 26 42 Q18 26 34 44" stroke="#0d9488" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M38 22 C36 10 47 9 48 18 C51 8 62 11 58 21 C65 14 71 22 62 28 L38 28 Z" fill="#dc2626"/>
      <ellipse cx="48" cy="64" rx="26" ry="21" fill="#ea580c"/>
      <ellipse cx="54" cy="65" rx="14" ry="10" fill="#14b8a6"/>
      <circle cx="52" cy="39" r="16" fill="#f97316"/>
      <circle cx="57" cy="36" r="3.8" fill="#0f172a"/><circle cx="56" cy="35" r="1.2" fill="#fff"/>
      <polygon points="66,37 80,42 66,47" fill="#facc15"/>
      <ellipse cx="63" cy="50" rx="5" ry="7" fill="#dc2626"/>
      <path d="M40 84 L38 94 M56 84 L58 94" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
    `),
  },
  "animali.elefante": {
    category: "animali",
    soundKey: "elefante",
    label: "Elefante",
    effect: "animal",
    svg: S(`
      <ellipse cx="18" cy="48" rx="16" ry="22" fill="#94a3b8"/>
      <ellipse cx="18" cy="50" rx="10" ry="15" fill="#fbcfe8"/>
      <ellipse cx="82" cy="48" rx="16" ry="22" fill="#94a3b8"/>
      <ellipse cx="82" cy="50" rx="10" ry="15" fill="#fbcfe8"/>
      <circle cx="50" cy="48" r="28" fill="#94a3b8"/>
      <circle cx="39" cy="44" r="4.5" fill="#0f172a"/><circle cx="37.8" cy="42.8" r="1.5" fill="#fff"/>
      <circle cx="61" cy="44" r="4.5" fill="#0f172a"/><circle cx="59.8" cy="42.8" r="1.5" fill="#fff"/>
      <path d="M36 60 Q32 72 40 70" fill="#ffffff"/>
      <path d="M64 60 Q68 72 60 70" fill="#ffffff"/>
      <path d="M44 54 Q45 84 62 84 Q70 84 66 76 Q56 76 56 54 Z" fill="#64748b"/>
    `),
  },
  "animali.leone": {
    category: "animali",
    soundKey: "leone",
    label: "Leone",
    effect: "animal",
    svg: S(`
      <circle cx="50" cy="50" r="38" fill="#b45309"/>
      <circle cx="24" cy="28" r="12" fill="#b45309"/><circle cx="76" cy="28" r="12" fill="#b45309"/>
      <circle cx="16" cy="52" r="12" fill="#b45309"/><circle cx="84" cy="52" r="12" fill="#b45309"/>
      <circle cx="26" cy="76" r="12" fill="#b45309"/><circle cx="74" cy="76" r="12" fill="#b45309"/>
      <circle cx="50" cy="18" r="12" fill="#b45309"/><circle cx="50" cy="82" r="12" fill="#b45309"/>
      <circle cx="50" cy="52" r="25" fill="#fbbf24"/>
      <circle cx="34" cy="34" r="7" fill="#f59e0b"/><circle cx="66" cy="34" r="7" fill="#f59e0b"/>
      <circle cx="40" cy="48" r="4.5" fill="#0f172a"/><circle cx="38.8" cy="46.8" r="1.5" fill="#fff"/>
      <circle cx="60" cy="48" r="4.5" fill="#0f172a"/><circle cx="58.8" cy="46.8" r="1.5" fill="#fff"/>
      <ellipse cx="50" cy="62" rx="14" ry="10" fill="#fef3c7"/>
      <polygon points="44,56 56,56 50,63" fill="#78350f"/>
      <path d="M43 68 Q50 73 57 68" stroke="#78350f" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `),
  },

  // ============================ NATURA (10) ============================
  "natura.ruscello": {
    category: "natura",
    soundKey: "ruscello",
    label: "Ruscello",
    effect: "wave",
    svg: S(`
      <rect x="8" y="12" width="84" height="76" rx="20" fill="#bbf7d0"/>
      <path d="M36 12 Q62 32 42 52 Q24 72 56 88 L78 88 Q48 70 64 50 Q80 30 56 12 Z" fill="#38bdf8"/>
      <path d="M44 22 Q56 32 48 44 M42 62 Q54 72 62 82" stroke="#e0f2fe" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="24" cy="68" rx="9" ry="6" fill="#64748b"/>
      <ellipse cx="78" cy="32" rx="8" ry="5" fill="#64748b"/>
      <circle cx="24" cy="34" r="7" fill="#22c55e"/><circle cx="76" cy="68" r="8" fill="#16a34a"/>
    `),
  },
  "natura.pioggia": {
    category: "natura",
    soundKey: "pioggia",
    label: "Pioggia",
    effect: "rain",
    svg: S(`
      <path d="M26 52 H74 A14 14 0 0 0 74 24 A18 18 0 0 0 40 20 A15 15 0 0 0 26 52 Z" fill="#94a3b8" stroke="#64748b" stroke-width="2"/>
      <path d="M32 60 Q28 70 32 74 Q36 70 32 60 Z" fill="#0ea5e9"/>
      <path d="M50 64 Q46 74 50 78 Q54 74 50 64 Z" fill="#38bdf8"/>
      <path d="M68 60 Q64 70 68 74 Q72 70 68 60 Z" fill="#0ea5e9"/>
      <path d="M40 76 Q36 86 40 90 Q44 86 40 76 Z" fill="#0284c7"/>
      <path d="M60 76 Q56 86 60 90 Q64 86 60 76 Z" fill="#0284c7"/>
    `),
  },
  "natura.vento": {
    category: "natura",
    soundKey: "vento",
    label: "Vento",
    effect: "wind",
    svg: S(`
      <path d="M12 38 H66 C76 38 78 24 68 24 C60 24 60 32 64 34" stroke="#38bdf8" stroke-width="6.5" fill="none" stroke-linecap="round"/>
      <path d="M16 56 H78 C88 56 88 70 78 70 C70 70 70 62 74 60" stroke="#0284c7" stroke-width="6.5" fill="none" stroke-linecap="round"/>
      <path d="M22 74 H54 C62 74 62 84 54 84" stroke="#7dd3fc" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="78" cy="36" rx="9" ry="5" fill="#22c55e" transform="rotate(-24 78 36)"/>
      <ellipse cx="30" cy="24" rx="8" ry="4.5" fill="#4ade80" transform="rotate(18 30 24)"/>
    `),
  },
  "natura.onde": {
    category: "natura",
    soundKey: "onde",
    label: "Onde del mare",
    effect: "wave",
    svg: S(`
      <rect x="8" y="14" width="84" height="72" rx="20" fill="#bae6fd"/>
      <circle cx="74" cy="28" r="10" fill="#fde047"/>
      <path d="M8 58 Q22 40 38 56 Q54 70 70 50 Q82 38 92 52 L92 86 L8 86 Z" fill="#0284c7"/>
      <path d="M8 70 Q26 56 44 68 Q62 80 80 64 Q88 58 92 64 L92 86 L8 86 Z" fill="#0369a1"/>
      <path d="M16 54 Q26 46 36 54 M58 54 Q70 44 82 52" stroke="#ffffff" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    `),
  },
  "natura.tuono": {
    category: "natura",
    soundKey: "tuono",
    label: "Tuono",
    effect: "thunder",
    svg: S(`
      <path d="M24 50 H76 A14 14 0 0 0 76 22 A18 18 0 0 0 40 18 A15 15 0 0 0 24 50 Z" fill="#475569" stroke="#334155" stroke-width="2"/>
      <polygon points="52,44 36,68 49,68 42,92 68,60 54,60 62,44" fill="#facc15" stroke="#ca8a04" stroke-width="2" stroke-linejoin="round"/>
    `),
  },
  "natura.foglie": {
    category: "natura",
    soundKey: "foglie",
    label: "Foglie secche",
    effect: "wind",
    svg: S(`
      <path d="M22 72 C14 48 28 24 50 18 C60 36 52 62 22 72 Z" fill="#ea580c" stroke="#9a3412" stroke-width="2"/>
      <path d="M22 72 L46 28" stroke="#fed7aa" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M44 80 C44 56 62 34 84 32 C86 54 72 78 44 80 Z" fill="#d97706" stroke="#92400e" stroke-width="2"/>
      <path d="M44 80 L76 42" stroke="#fef3c7" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M28 84 C38 68 58 64 76 74 C64 88 44 92 28 84 Z" fill="#b45309" stroke="#78350f" stroke-width="2"/>
    `),
  },
  "natura.cinguettio": {
    category: "natura",
    soundKey: "cinguettio",
    label: "Cinguettio",
    effect: "music",
    svg: S(`
      <ellipse cx="48" cy="58" rx="24" ry="18" fill="#38bdf8"/>
      <circle cx="62" cy="42" r="14" fill="#0ea5e9"/>
      <ellipse cx="44" cy="58" rx="13" ry="9" fill="#0284c7"/>
      <polygon points="74,40 86,44 74,48" fill="#f59e0b"/>
      <circle cx="65" cy="39" r="3.2" fill="#0f172a"/><circle cx="64.2" cy="38" r="1" fill="#fff"/>
      <polygon points="24,56 12,48 16,64" fill="#0284c7"/>
      <text x="18" y="30" font-size="20" fill="#f59e0b">♪</text>
      <text x="34" y="22" font-size="16" fill="#ec4899">♫</text>
    `),
  },
  "natura.api": {
    category: "natura",
    soundKey: "api",
    label: "Api",
    effect: "bee",
    svg: S(`
      <ellipse cx="40" cy="32" rx="13" ry="18" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2" transform="rotate(-24 40 32)"/>
      <ellipse cx="62" cy="32" rx="13" ry="18" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2" transform="rotate(24 62 32)"/>
      <ellipse cx="50" cy="58" rx="26" ry="19" fill="#facc15" stroke="#a16207" stroke-width="2"/>
      <path d="M40 40 L40 76 M52 39 L52 77 M64 42 L64 74" stroke="#1e293b" stroke-width="5.5"/>
      <circle cx="28" cy="55" r="3.5" fill="#0f172a"/>
      <path d="M22 42 Q16 32 22 30 M30 40 Q28 30 34 30" stroke="#1e293b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <polygon points="76,58 86,58 76,63" fill="#1e293b"/>
    `),
  },
  "natura.grilli": {
    category: "natura",
    soundKey: "grilli",
    label: "Grilli",
    effect: "music",
    svg: S(`
      <path d="M36 46 Q20 20 12 24 M42 44 Q32 16 24 18" stroke="#15803d" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M56 64 L74 44 L84 78" stroke="#166534" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="52" cy="62" rx="24" ry="13" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
      <circle cx="30" cy="56" r="11" fill="#4ade80" stroke="#15803d" stroke-width="2"/>
      <circle cx="26" cy="53" r="3.2" fill="#0f172a"/><circle cx="25.2" cy="52" r="1" fill="#fff"/>
      <text x="64" y="30" font-size="20" fill="#facc15">♫</text>
    `),
  },
  "natura.cicale": {
    category: "natura",
    soundKey: "cicale",
    label: "Cicale",
    effect: "music",
    svg: S(`
      <circle cx="78" cy="22" r="11" fill="#fde047"/>
      <ellipse cx="42" cy="58" rx="14" ry="24" fill="#d97706" transform="rotate(-18 42 58)"/>
      <ellipse cx="58" cy="58" rx="14" ry="24" fill="#bae6fd" opacity="0.85" stroke="#0284c7" stroke-width="2" transform="rotate(18 58 58)"/>
      <ellipse cx="42" cy="58" rx="12" ry="22" fill="#bae6fd" opacity="0.75" stroke="#0284c7" stroke-width="2" transform="rotate(-18 42 58)"/>
      <ellipse cx="50" cy="56" rx="12" ry="22" fill="#92400e"/>
      <circle cx="42" cy="36" r="4.5" fill="#dc2626"/>
      <circle cx="58" cy="36" r="4.5" fill="#dc2626"/>
      <text x="16" y="32" font-size="19" fill="#f97316">♪</text>
    `),
  },

  // ============================ RUMORI QUOTIDIANI (8) ============================
  "rumori.campanello": {
    category: "rumori",
    soundKey: "campanello",
    label: "Campanello",
    effect: "bell",
    svg: S(`
      <path d="M50 18 C32 18 24 32 24 52 L16 68 H84 L76 52 C76 32 68 18 50 18 Z" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
      <circle cx="50" cy="16" r="6" fill="#ca8a04"/>
      <circle cx="50" cy="74" r="9" fill="#b45309"/>
      <path d="M12 36 Q6 44 12 52 M88 36 Q94 44 88 52" stroke="#f59e0b" stroke-width="4" fill="none" stroke-linecap="round"/>
    `),
  },
  "rumori.telefono": {
    category: "rumori",
    soundKey: "telefono",
    label: "Telefono",
    effect: "bell",
    svg: S(`
      <rect x="20" y="42" width="60" height="40" rx="14" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
      <path d="M16 38 C22 18 78 18 84 38 C86 44 74 48 70 42 C66 36 34 36 30 42 C26 48 14 44 16 38 Z" fill="#dc2626" stroke="#991b1b" stroke-width="3"/>
      <circle cx="50" cy="62" r="13" fill="#fef3c7" stroke="#b91c1c" stroke-width="2.5"/>
      <circle cx="50" cy="62" r="5" fill="#ef4444"/>
      <path d="M12 24 Q6 30 10 38 M88 24 Q94 30 90 38" stroke="#facc15" stroke-width="4" fill="none" stroke-linecap="round"/>
    `),
  },
  "rumori.orologio": {
    category: "rumori",
    soundKey: "orologio",
    label: "Orologio",
    effect: "clock",
    svg: S(`
      <circle cx="26" cy="24" r="11" fill="#f97316" stroke="#c2410c" stroke-width="2.5"/>
      <circle cx="74" cy="24" r="11" fill="#f97316" stroke="#c2410c" stroke-width="2.5"/>
      <circle cx="50" cy="52" r="32" fill="#38bdf8" stroke="#0369a1" stroke-width="4"/>
      <circle cx="50" cy="52" r="24" fill="#ffffff"/>
      <line x1="50" y1="52" x2="50" y2="36" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
      <line class="clock-minute-hand" x1="50" y1="52" x2="66" y2="52" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="50" cy="52" r="4" fill="#0f172a"/>
      <line x1="30" y1="80" x2="24" y2="90" stroke="#0369a1" stroke-width="5" stroke-linecap="round"/>
      <line x1="70" y1="80" x2="76" y2="90" stroke="#0369a1" stroke-width="5" stroke-linecap="round"/>
    `),
  },
  "rumori.passi": {
    category: "rumori",
    soundKey: "passi",
    label: "Passi",
    effect: "steps",
    svg: S(`
      <path d="M14 54 C14 38 30 34 38 42 L46 48 C52 52 50 64 42 64 H16 C12 64 12 58 14 54 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
      <rect x="14" y="61" width="35" height="6" rx="3" fill="#ffffff"/>
      <path d="M48 70 C48 54 64 50 72 58 L80 64 C86 68 84 80 76 80 H50 C46 80 46 74 48 70 Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.5"/>
      <rect x="48" y="77" width="35" height="6" rx="3" fill="#ffffff"/>
      <circle cx="28" cy="24" r="4" fill="#94a3b8"/><circle cx="38" cy="20" r="3" fill="#94a3b8"/>
    `),
  },
  "rumori.chiavi": {
    category: "rumori",
    soundKey: "chiavi",
    label: "Chiavi",
    effect: "keys",
    svg: S(`
      <circle cx="50" cy="22" r="11" fill="none" stroke="#94a3b8" stroke-width="5"/>
      <g transform="rotate(-18 50 26)">
        <circle cx="44" cy="40" r="10" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>
        <circle cx="44" cy="40" r="4" fill="#fef9c3"/>
        <rect x="41" y="49" width="6" height="32" rx="2" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
        <rect x="47" y="64" width="8" height="5" fill="#eab308"/>
        <rect x="47" y="73" width="10" height="5" fill="#eab308"/>
      </g>
      <g transform="rotate(20 50 26)">
        <circle cx="58" cy="40" r="10" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>
        <circle cx="58" cy="40" r="4" fill="#f8fafc"/>
        <rect x="55" y="49" width="6" height="30" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
        <rect x="61" y="65" width="8" height="5" fill="#94a3b8"/>
      </g>
    `),
  },
  "rumori.carta": {
    category: "rumori",
    soundKey: "carta",
    label: "Carta",
    effect: "paper",
    svg: S(`
      <path d="M24 16 H62 L78 32 V84 H24 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="62,16 62,32 78,32" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
      <path d="M34 44 L44 38 L54 46 L66 40 M34 58 L48 52 L58 62 L68 56 M34 72 L46 68 L62 74" stroke="#64748b" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    `),
  },
  "rumori.aspirapolvere": {
    category: "rumori",
    soundKey: "aspirapolvere",
    label: "Aspirapolvere",
    effect: "vacuum",
    svg: S(`
      <ellipse cx="38" cy="64" rx="24" ry="18" fill="#8b5cf6" stroke="#5b21b6" stroke-width="3"/>
      <circle cx="24" cy="76" r="9" fill="#1e293b"/><circle cx="24" cy="76" r="3.5" fill="#94a3b8"/>
      <circle cx="52" cy="78" r="7" fill="#1e293b"/>
      <path d="M54 54 C68 42 74 22 82 26 C88 30 82 60 80 76" stroke="#475569" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="68" y="74" width="24" height="9" rx="4" fill="#334155"/>
    `),
  },
  "rumori.forbici": {
    category: "rumori",
    soundKey: "forbici",
    label: "Forbici",
    effect: "scissors",
    svg: S(`
      <line x1="36" y1="62" x2="78" y2="20" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
      <line x1="64" y1="62" x2="22" y2="20" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
      <circle cx="50" cy="48" r="5" fill="#475569"/>
      <circle cx="30" cy="74" r="14" fill="none" stroke="#ec4899" stroke-width="7"/>
      <circle cx="70" cy="74" r="14" fill="none" stroke="#ec4899" stroke-width="7"/>
    `),
  },
};

export function getValleItem(key) {
  return (
    VALLE_ITEMS[key] || {
      category: "animali",
      soundKey: "cane",
      label: key,
      effect: "animal",
      svg: S(`<circle cx="50" cy="50" r="34" fill="#38bdf8"/>`),
    }
  );
}

export function getValleSoundUrl(key) {
  const item = getValleItem(key);
  return ASSETS.suoniGiochi?.[item.category]?.[item.soundKey] || "";
}

export function renderValleArt(key, { className = "w-full h-full" } = {}) {
  const item = getValleItem(key);
  return `<div class="${className} flex items-center justify-center pointer-events-none select-none">${item.svg}</div>`;
}

/**
 * Attiva l'animazione celebrativa specifica sull'elemento indovinato (gocce pioggia,
 * lampo tuono, foglioline al vento, campanello che vibra, lancette orologio, forbici, ecc.).
 */
export function triggerValleItemEffect(cardEl, key) {
  if (!cardEl) return;
  const item = getValleItem(key);
  const artWrap = cardEl.querySelector("[data-art-wrap]") || cardEl;

  cardEl.classList.add("ring-4", "ring-emerald-400", "bg-emerald-50");

  switch (item.effect) {
    case "animal":
      artWrap.classList.add("animate-animal-hop");
      break;
    case "rain": {
      artWrap.classList.add("animate-wave-rock");
      const fx = document.createElement("div");
      fx.className = "absolute inset-0 overflow-hidden pointer-events-none";
      fx.innerHTML = [16, 36, 56, 76]
        .map(
          (left, i) =>
            `<span class="fx-rain-drop" style="left:${left}%; animation-delay:${(i * 0.18).toFixed(2)}s;">💧</span>`
        )
        .join("");
      cardEl.appendChild(fx);
      break;
    }
    case "wave":
      artWrap.classList.add("animate-wave-rock");
      break;
    case "wind": {
      artWrap.classList.add("animate-wave-rock");
      const fx = document.createElement("div");
      fx.className = "absolute inset-0 overflow-hidden pointer-events-none";
      fx.innerHTML = [
        { top: "20%", icon: "🍃", d: "0s" },
        { top: "48%", icon: "🍂", d: "0.28s" },
        { top: "70%", icon: "🍁", d: "0.55s" },
      ]
        .map(
          (l) =>
            `<span class="fx-wind-leaf" style="top:${l.top}; left:10%; animation-delay:${l.d};">${l.icon}</span>`
        )
        .join("");
      cardEl.appendChild(fx);
      break;
    }
    case "thunder":
      cardEl.classList.add("animate-thunder-flash");
      artWrap.classList.add("animate-found-hop");
      break;
    case "bee":
      artWrap.classList.add("animate-bee-orbit");
      break;
    case "music": {
      artWrap.classList.add("animate-animal-hop");
      const fx = document.createElement("div");
      fx.className = "absolute inset-0 overflow-hidden pointer-events-none";
      fx.innerHTML = [
        { left: "18%", top: "36%", icon: "🎵", d: "0s" },
        { left: "70%", top: "30%", icon: "🎶", d: "0.3s" },
      ]
        .map(
          (n) =>
            `<span class="fx-music-note" style="left:${n.left}; top:${n.top}; animation-delay:${n.d};">${n.icon}</span>`
        )
        .join("");
      cardEl.appendChild(fx);
      break;
    }
    case "bell":
      artWrap.classList.add("animate-bell-ring");
      break;
    case "clock":
      artWrap.classList.add("animate-clock-tick");
      break;
    case "scissors":
      artWrap.classList.add("animate-scissors-snip");
      break;
    case "steps": {
      artWrap.classList.add("animate-animal-hop");
      const fx = document.createElement("div");
      fx.className = "absolute inset-0 overflow-hidden pointer-events-none";
      fx.innerHTML = `
        <span class="fx-footstep" style="left:16%; top:14%;">👣</span>
        <span class="fx-footstep" style="right:16%; top:24%; animation-delay:0.25s;">👣</span>
      `;
      cardEl.appendChild(fx);
      break;
    }
    case "keys":
      artWrap.classList.add("animate-keys-jingle");
      break;
    case "paper":
      artWrap.classList.add("animate-paper-crinkle");
      break;
    case "vacuum":
      artWrap.classList.add("animate-vacuum-hum");
      break;
    default:
      artWrap.classList.add("animate-found-hop");
      break;
  }
}
