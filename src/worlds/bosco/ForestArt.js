/**
 * ForestArt.js — Catalogo illustrato SVG Cartoon 3D per "IL BOSCO DELLA VISTA"
 * Tutti gli elementi sono vettoriali (zero immagini rotte!) e supportano
 * automaticamente la modalità sagoma nera (silhouette: true) per il Gioco 2 e la Sfida Finale.
 */

const SVG_ITEMS = {
  // ---- ANIMALI DEL BOSCO ----
  butterfly_orange: {
    label: "Farfalla",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M58,58 C34,20 4,24 10,54 C14,72 38,72 56,64 Z" fill="#ff7a00" stroke="#7c2d12" stroke-width="3.5"/>
      <path d="M62,58 C86,20 116,24 110,54 C106,72 82,72 64,64 Z" fill="#ff7a00" stroke="#7c2d12" stroke-width="3.5"/>
      <path d="M57,66 C34,68 18,92 32,104 C44,112 56,96 58,76 Z" fill="#ffb703" stroke="#7c2d12" stroke-width="3.5"/>
      <path d="M63,66 C86,68 102,92 88,104 C76,112 64,96 62,76 Z" fill="#ffb703" stroke="#7c2d12" stroke-width="3.5"/>
      <circle cx="30" cy="48" r="9" fill="#fde047"/>
      <circle cx="90" cy="48" r="9" fill="#fde047"/>
      <circle cx="38" cy="88" r="6" fill="#fff7ed"/>
      <circle cx="82" cy="88" r="6" fill="#fff7ed"/>
      <ellipse cx="60" cy="64" rx="7" ry="26" fill="#431407"/>
      <circle cx="60" cy="36" r="8" fill="#431407"/>
      <path d="M56,30 Q46,12 36,16 M64,30 Q74,12 84,16" fill="none" stroke="#431407" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },

  butterfly_blue: {
    label: "Farfalla blu",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M58,58 C34,20 4,24 10,54 C14,72 38,72 56,64 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="3.5"/>
      <path d="M62,58 C86,20 116,24 110,54 C106,72 82,72 64,64 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="3.5"/>
      <path d="M57,66 C34,68 18,92 32,104 C44,112 56,96 58,76 Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="3.5"/>
      <path d="M63,66 C86,68 102,92 88,104 C76,112 64,96 62,76 Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="3.5"/>
      <circle cx="30" cy="48" r="9" fill="#bae6fd"/>
      <circle cx="90" cy="48" r="9" fill="#bae6fd"/>
      <circle cx="38" cy="88" r="6" fill="#e0f2fe"/>
      <circle cx="82" cy="88" r="6" fill="#e0f2fe"/>
      <ellipse cx="60" cy="64" rx="7" ry="26" fill="#0f172a"/>
      <circle cx="60" cy="36" r="8" fill="#0f172a"/>
      <path d="M56,30 Q46,12 36,16 M64,30 Q74,12 84,16" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },

  ladybug: {
    label: "Coccinella",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M26,48 L12,40 M24,68 L8,68 M28,88 L14,96 M94,48 L108,40 M96,68 L112,68 M92,88 L106,96" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
      <circle cx="60" cy="34" r="19" fill="#1e293b"/>
      <path d="M52,18 Q44,6 36,10 M68,18 Q76,6 84,10" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      <circle cx="52" cy="31" r="4" fill="#ffffff"/><circle cx="68" cy="31" r="4" fill="#ffffff"/>
      <circle cx="52" cy="31" r="2" fill="#0f172a"/><circle cx="68" cy="31" r="2" fill="#0f172a"/>
      <ellipse cx="60" cy="72" rx="36" ry="38" fill="#ef4444" stroke="#7f1d1d" stroke-width="4"/>
      <line x1="60" y1="35" x2="60" y2="110" stroke="#1e293b" stroke-width="4"/>
      <circle cx="42" cy="58" r="7" fill="#1e293b"/><circle cx="78" cy="58" r="7" fill="#1e293b"/>
      <circle cx="38" cy="82" r="8" fill="#1e293b"/><circle cx="82" cy="82" r="8" fill="#1e293b"/>
      <circle cx="48" cy="96" r="5.5" fill="#1e293b"/><circle cx="72" cy="96" r="5.5" fill="#1e293b"/>
      <ellipse cx="45" cy="48" rx="8" ry="4" transform="rotate(-24 45 48)" fill="rgba(255,255,255,0.4)"/>
    </svg>`,
  },

  hedgehog: {
    label: "Riccio",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M18,76 L10,60 L24,52 L20,34 L38,36 L44,20 L60,30 L74,20 L80,36 L98,36 L94,54 L106,66 L94,82 Z" fill="#6b3e26" stroke="#3e2112" stroke-width="3.5" stroke-linejoin="round"/>
      <ellipse cx="60" cy="78" rx="38" ry="26" fill="#d4a373" stroke="#5c3317" stroke-width="3.5"/>
      <ellipse cx="86" cy="78" rx="22" ry="18" fill="#f3d5b5" stroke="#5c3317" stroke-width="3"/>
      <circle cx="106" cy="76" r="6" fill="#1e293b"/>
      <circle cx="86" cy="71" r="4.5" fill="#1e293b"/><circle cx="84.5" cy="69.5" r="1.5" fill="#ffffff"/>
      <path d="M84,84 Q92,90 98,84" fill="none" stroke="#5c3317" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="78" cy="62" rx="7" ry="6" fill="#d4a373" stroke="#5c3317" stroke-width="2.5"/>
      <ellipse cx="42" cy="100" rx="10" ry="6" fill="#7c4a2d"/><ellipse cx="74" cy="100" rx="10" ry="6" fill="#7c4a2d"/>
    </svg>`,
  },

  owl: {
    label: "Gufo",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M36,24 L26,10 L48,20 Z M84,24 L94,10 L72,20 Z" fill="#78350f" stroke="#451a03" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="60" cy="66" rx="36" ry="42" fill="#92400e" stroke="#451a03" stroke-width="4"/>
      <ellipse cx="26" cy="70" rx="12" ry="24" transform="rotate(14 26 70)" fill="#78350f" stroke="#451a03" stroke-width="3.5"/>
      <ellipse cx="94" cy="70" rx="12" ry="24" transform="rotate(-14 94 70)" fill="#78350f" stroke="#451a03" stroke-width="3.5"/>
      <ellipse cx="60" cy="78" rx="22" ry="24" fill="#fde68a"/>
      <path d="M48,74 Q54,80 60,74 Q66,80 72,74 M50,86 Q55,91 60,86 Q65,91 70,86" fill="none" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>
      <circle cx="46" cy="48" r="14" fill="#ffffff" stroke="#451a03" stroke-width="3"/>
      <circle cx="74" cy="48" r="14" fill="#ffffff" stroke="#451a03" stroke-width="3"/>
      <circle cx="46" cy="48" r="7" fill="#0f172a"/><circle cx="44" cy="45" r="2.5" fill="#ffffff"/>
      <circle cx="74" cy="48" r="7" fill="#0f172a"/><circle cx="72" cy="45" r="2.5" fill="#ffffff"/>
      <polygon points="60,52 53,63 67,63" fill="#f59e0b" stroke="#92400e" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M46,106 L40,114 M46,106 L46,115 M46,106 L52,114 M74,106 L68,114 M74,106 L74,115 M74,106 L80,114" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  },

  owl_snow: {
    label: "Gufo azzurro",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M36,24 L26,10 L48,20 Z M84,24 L94,10 L72,20 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="60" cy="66" rx="36" ry="42" fill="#38bdf8" stroke="#0c4a6e" stroke-width="4"/>
      <ellipse cx="26" cy="70" rx="12" ry="24" transform="rotate(14 26 70)" fill="#0284c7" stroke="#0c4a6e" stroke-width="3.5"/>
      <ellipse cx="94" cy="70" rx="12" ry="24" transform="rotate(-14 94 70)" fill="#0284c7" stroke="#0c4a6e" stroke-width="3.5"/>
      <ellipse cx="60" cy="78" rx="22" ry="24" fill="#f0f9ff"/>
      <path d="M48,74 Q54,80 60,74 Q66,80 72,74 M50,86 Q55,91 60,86 Q65,91 70,86" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
      <circle cx="46" cy="48" r="14" fill="#ffffff" stroke="#0c4a6e" stroke-width="3"/>
      <circle cx="74" cy="48" r="14" fill="#ffffff" stroke="#0c4a6e" stroke-width="3"/>
      <circle cx="46" cy="48" r="7" fill="#0f172a"/><circle cx="44" cy="45" r="2.5" fill="#ffffff"/>
      <circle cx="74" cy="48" r="7" fill="#0f172a"/><circle cx="72" cy="45" r="2.5" fill="#ffffff"/>
      <polygon points="60,52 53,63 67,63" fill="#facc15" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M46,106 L40,114 M46,106 L46,115 M46,106 L52,114 M74,106 L68,114 M74,106 L74,115 M74,106 L80,114" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  },

  squirrel: {
    label: "Scoiattolo",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M44,94 C10,96 4,56 18,30 C28,12 52,16 50,38 C48,54 34,58 46,74 Z" fill="#ea580c" stroke="#7c2d12" stroke-width="4"/>
      <ellipse cx="66" cy="78" rx="22" ry="26" fill="#f97316" stroke="#7c2d12" stroke-width="3.5"/>
      <ellipse cx="74" cy="80" rx="12" ry="17" fill="#ffedd5"/>
      <circle cx="72" cy="42" r="20" fill="#f97316" stroke="#7c2d12" stroke-width="3.5"/>
      <path d="M58,28 L52,12 L68,22 Z M80,26 L88,12 L90,28 Z" fill="#ea580c" stroke="#7c2d12" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="79" cy="40" r="4.5" fill="#1e293b"/><circle cx="77.5" cy="38.5" r="1.5" fill="#ffffff"/>
      <circle cx="92" cy="46" r="4" fill="#431407"/>
      <ellipse cx="86" cy="70" rx="10" ry="6" fill="#ea580c" stroke="#7c2d12" stroke-width="2.5"/>
      <ellipse cx="64" cy="102" rx="14" ry="7" fill="#ea580c" stroke="#7c2d12" stroke-width="3"/>
    </svg>`,
  },

  fox: {
    label: "Volpe",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M36,96 C8,96 8,66 26,56 C38,50 48,66 44,84 Z" fill="#ea580c" stroke="#7c2d12" stroke-width="3.5"/>
      <path d="M16,66 C12,60 18,54 26,56 C24,64 20,68 16,66 Z" fill="#ffffff"/>
      <ellipse cx="62" cy="82" rx="26" ry="22" fill="#f97316" stroke="#7c2d12" stroke-width="3.5"/>
      <ellipse cx="68" cy="84" rx="13" ry="15" fill="#fff7ed"/>
      <polygon points="36,36 46,10 60,30" fill="#ea580c" stroke="#7c2d12" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="94,36 84,10 70,30" fill="#ea580c" stroke="#7c2d12" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M34,46 Q65,24 96,46 Q92,72 65,76 Q38,72 34,46 Z" fill="#f97316" stroke="#7c2d12" stroke-width="3.5"/>
      <path d="M36,52 Q50,56 65,74 Q80,56 94,52 Q88,72 65,76 Q42,72 36,52 Z" fill="#ffffff"/>
      <circle cx="52" cy="50" r="4.5" fill="#1e293b"/><circle cx="78" cy="50" r="4.5" fill="#1e293b"/>
      <circle cx="65" cy="70" r="5.5" fill="#1e293b"/>
      <ellipse cx="52" cy="103" rx="9" ry="5.5" fill="#431407"/><ellipse cx="76" cy="103" rx="9" ry="5.5" fill="#431407"/>
    </svg>`,
  },

  rabbit: {
    label: "Coniglio",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="46" cy="26" rx="10" ry="22" transform="rotate(-12 46 26)" fill="#f8fafc" stroke="#64748b" stroke-width="3.5"/>
      <ellipse cx="46" cy="28" rx="5" ry="14" transform="rotate(-12 46 28)" fill="#fda4af"/>
      <ellipse cx="74" cy="26" rx="10" ry="22" transform="rotate(12 74 26)" fill="#f8fafc" stroke="#64748b" stroke-width="3.5"/>
      <ellipse cx="74" cy="28" rx="5" ry="14" transform="rotate(12 74 28)" fill="#fda4af"/>
      <circle cx="28" cy="86" r="11" fill="#ffffff" stroke="#64748b" stroke-width="3"/>
      <ellipse cx="60" cy="82" rx="26" ry="24" fill="#ffffff" stroke="#64748b" stroke-width="3.5"/>
      <circle cx="60" cy="54" r="22" fill="#ffffff" stroke="#64748b" stroke-width="3.5"/>
      <circle cx="51" cy="51" r="4" fill="#1e293b"/><circle cx="69" cy="51" r="4" fill="#1e293b"/>
      <ellipse cx="60" cy="58" rx="4.5" ry="3.2" fill="#fb7185"/>
      <path d="M54,64 Q60,69 66,64" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="48" cy="104" rx="11" ry="6" fill="#f1f5f9" stroke="#64748b" stroke-width="3"/>
      <ellipse cx="72" cy="104" rx="11" ry="6" fill="#f1f5f9" stroke="#64748b" stroke-width="3"/>
    </svg>`,
  },

  bee: {
    label: "Ape",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="46" cy="36" rx="18" ry="12" transform="rotate(-24 46 36)" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
      <ellipse cx="72" cy="36" rx="18" ry="12" transform="rotate(24 72 36)" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
      <ellipse cx="60" cy="68" rx="34" ry="24" fill="#facc15" stroke="#713f12" stroke-width="4"/>
      <path d="M46,46 L46,90 M62,44 L62,92 M78,48 L78,88" stroke="#1e293b" stroke-width="8"/>
      <polygon points="26,68 12,68 26,61 26,75" fill="#1e293b"/>
      <circle cx="88" cy="62" r="4.5" fill="#1e293b"/>
      <path d="M84,74 Q90,78 94,73" fill="none" stroke="#713f12" stroke-width="3" stroke-linecap="round"/>
      <path d="M88,46 Q94,30 102,32" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },

  dragonfly: {
    label: "Libellula",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="40" rx="24" ry="9" transform="rotate(-14 32 40)" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
      <ellipse cx="88" cy="40" rx="24" ry="9" transform="rotate(14 88 40)" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
      <ellipse cx="34" cy="58" rx="22" ry="8" transform="rotate(12 34 58)" fill="#a5f3fc" stroke="#0891b2" stroke-width="3"/>
      <ellipse cx="86" cy="58" rx="22" ry="8" transform="rotate(-12 86 58)" fill="#a5f3fc" stroke="#0891b2" stroke-width="3"/>
      <rect x="54" y="34" width="12" height="74" rx="6" fill="#06b6d4" stroke="#164e63" stroke-width="3.5"/>
      <circle cx="60" cy="28" r="12" fill="#0891b2" stroke="#164e63" stroke-width="3.5"/>
      <circle cx="54" cy="25" r="4.5" fill="#ffffff"/><circle cx="66" cy="25" r="4.5" fill="#ffffff"/>
      <circle cx="54" cy="25" r="2" fill="#0f172a"/><circle cx="66" cy="25" r="2" fill="#0f172a"/>
    </svg>`,
  },

  snail: {
    label: "Lumaca",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="48" cy="64" r="30" fill="#d97706" stroke="#78350f" stroke-width="4"/>
      <path d="M48,64 m-18,0 a18,18 0 1,1 32,10 a12,12 0 1,1 -20,-6 a6,6 0 1,1 8,4" fill="none" stroke="#fef3c7" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M18,96 Q62,82 104,88 Q112,92 104,100 Q58,104 18,96 Z" fill="#a3e635" stroke="#3f6212" stroke-width="3.5"/>
      <circle cx="96" cy="82" r="12" fill="#a3e635" stroke="#3f6212" stroke-width="3.5"/>
      <path d="M92,70 L88,54 M102,70 L108,54" stroke="#3f6212" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="88" cy="52" r="4.5" fill="#1e293b"/><circle cx="108" cy="52" r="4.5" fill="#1e293b"/>
    </svg>`,
  },

  eagle: {
    label: "Aquila",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,56 C38,24 10,24 8,48 C22,52 34,62 52,66 Z" fill="#78350f" stroke="#451a03" stroke-width="3.5"/>
      <path d="M60,56 C82,24 110,24 112,48 C98,52 86,62 68,66 Z" fill="#78350f" stroke="#451a03" stroke-width="3.5"/>
      <ellipse cx="60" cy="72" rx="22" ry="26" fill="#92400e" stroke="#451a03" stroke-width="3.5"/>
      <circle cx="60" cy="42" r="16" fill="#ffffff" stroke="#451a03" stroke-width="3.5"/>
      <circle cx="53" cy="40" r="3.5" fill="#0f172a"/><circle cx="67" cy="40" r="3.5" fill="#0f172a"/>
      <path d="M54,47 Q60,58 66,47 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>
      <path d="M48,96 L60,110 L72,96 Z" fill="#ffffff" stroke="#451a03" stroke-width="3"/>
    </svg>`,
  },

  bat: {
    label: "Pipistrello",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M52,58 C34,30 12,32 8,54 C18,52 24,62 24,72 C34,64 42,68 48,76 Z" fill="#4c1d95" stroke="#2e1065" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M68,58 C86,30 108,32 112,54 C102,52 96,62 96,72 C86,64 78,68 72,76 Z" fill="#4c1d95" stroke="#2e1065" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="48,38 42,20 56,34" fill="#6d28d9" stroke="#2e1065" stroke-width="3"/>
      <polygon points="72,38 78,20 64,34" fill="#6d28d9" stroke="#2e1065" stroke-width="3"/>
      <ellipse cx="60" cy="60" rx="18" ry="22" fill="#6d28d9" stroke="#2e1065" stroke-width="3.5"/>
      <circle cx="53" cy="54" r="4" fill="#fde047"/><circle cx="67" cy="54" r="4" fill="#fde047"/>
      <path d="M53,66 Q60,72 67,66" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },

  bear: {
    label: "Orso",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="34" cy="30" r="13" fill="#78350f" stroke="#451a03" stroke-width="3.5"/>
      <circle cx="86" cy="30" r="13" fill="#78350f" stroke="#451a03" stroke-width="3.5"/>
      <ellipse cx="60" cy="84" rx="32" ry="26" fill="#92400e" stroke="#451a03" stroke-width="3.5"/>
      <ellipse cx="60" cy="86" rx="18" ry="16" fill="#d97706"/>
      <circle cx="60" cy="48" r="28" fill="#92400e" stroke="#451a03" stroke-width="3.5"/>
      <ellipse cx="60" cy="56" rx="14" ry="10" fill="#fde68a"/>
      <ellipse cx="60" cy="52" rx="6" ry="4.5" fill="#1e293b"/>
      <circle cx="48" cy="43" r="4" fill="#1e293b"/><circle cx="72" cy="43" r="4" fill="#1e293b"/>
      <path d="M54,60 Q60,65 66,60" fill="none" stroke="#451a03" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  },

  // ---- ELEMENTI DEL BOSCO, FUNGHI, FOGLIE, FRUTTI E OGGETTI ----
  mushroom: {
    label: "Fungo rosso",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M44,64 L40,104 Q60,112 80,104 L76,64 Z" fill="#fef3c7" stroke="#92400e" stroke-width="4"/>
      <path d="M16,66 C16,26 42,16 60,16 C78,16 104,26 104,66 Q60,76 16,66 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="4"/>
      <circle cx="40" cy="40" r="9" fill="#ffffff"/>
      <circle cx="72" cy="34" r="10" fill="#ffffff"/>
      <circle cx="84" cy="54" r="7" fill="#ffffff"/>
      <circle cx="32" cy="56" r="6" fill="#ffffff"/>
      <circle cx="58" cy="54" r="7.5" fill="#ffffff"/>
    </svg>`,
  },

  acorn: {
    label: "Ghianda",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,10 Q66,22 62,30" fill="none" stroke="#5c3317" stroke-width="7" stroke-linecap="round"/>
      <path d="M30,52 C28,84 44,104 60,108 C76,104 92,84 90,52 Z" fill="#d97706" stroke="#78350f" stroke-width="4"/>
      <ellipse cx="46" cy="72" rx="6" ry="14" fill="rgba(255,255,255,0.28)"/>
      <path d="M22,50 C24,28 42,24 60,24 C78,24 96,28 98,50 Q60,60 22,50 Z" fill="#78350f" stroke="#451a03" stroke-width="4"/>
      <path d="M34,34 L46,48 M52,28 L68,48 M72,30 L84,46 M82,34 L68,48 M64,28 L48,48" stroke="#92400e" stroke-width="2.5"/>
    </svg>`,
  },

  feather: {
    label: "Piuma",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M22,102 C34,64 56,28 96,16 C100,48 76,80 38,94 Z" fill="#38bdf8" stroke="#0c4a6e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M56,42 C72,26 86,20 96,16 C92,34 80,50 66,62 Z" fill="#facc15"/>
      <path d="M20,106 Q56,64 92,22" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M48,60 L34,54 M62,48 L48,40 M58,74 L74,76" stroke="#0c4a6e" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },

  maple_leaf: {
    label: "Foglia d'acero",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,12 L70,38 L94,28 L82,54 L108,64 L80,76 L88,92 L64,86 L64,108 L56,108 L56,86 L32,92 L40,76 L12,64 L38,54 L26,28 L50,38 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="4" stroke-linejoin="round"/>
      <path d="M60,30 L60,92 M60,66 L36,60 M60,66 L84,60" stroke="#fecaca" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },

  oak_leaf: {
    label: "Foglia di quercia",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,12 C72,12 76,24 72,30 C86,26 94,40 84,50 C98,54 96,74 80,74 C86,84 74,94 64,88 L64,108 L56,108 L56,88 C46,94 34,84 40,74 C24,74 22,54 36,50 C26,40 34,26 48,30 C44,24 48,12 60,12 Z" fill="#16a34a" stroke="#14532d" stroke-width="4" stroke-linejoin="round"/>
      <path d="M60,24 L60,94" stroke="#bbf7d0" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },

  birch_leaf: {
    label: "Foglia ovale",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,12 C86,32 96,64 78,86 C70,94 64,94 64,94 L64,110 L56,110 L56,94 C56,94 50,94 42,86 C24,64 34,32 60,12 Z" fill="#65a30d" stroke="#365314" stroke-width="4" stroke-linejoin="round"/>
      <path d="M60,26 L60,94 M60,54 L44,44 M60,54 L76,44 M60,72 L42,64 M60,72 L78,64" stroke="#ecfccb" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },

  clover_leaf: {
    label: "Trifoglio",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,58 C42,36 42,14 60,14 C78,14 78,36 60,58 Z" fill="#22c55e" stroke="#14532d" stroke-width="4"/>
      <path d="M60,58 C34,42 14,50 18,70 C22,88 46,80 60,58 Z" fill="#22c55e" stroke="#14532d" stroke-width="4"/>
      <path d="M60,58 C86,42 106,50 102,70 C98,88 74,80 60,58 Z" fill="#22c55e" stroke="#14532d" stroke-width="4"/>
      <path d="M60,58 Q58,88 50,108" fill="none" stroke="#14532d" stroke-width="6" stroke-linecap="round"/>
    </svg>`,
  },

  leaf_green: {
    label: "Foglia verde",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,14 C90,34 94,74 60,96 C26,74 30,34 60,14 Z" fill="#22c55e" stroke="#14532d" stroke-width="4"/>
      <path d="M60,28 L60,108 M60,54 L44,44 M60,54 L76,44 M60,72 L44,64 M60,72 L76,64" stroke="#14532d" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },

  leaf_yellow: {
    label: "Foglia gialla",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,14 C90,34 94,74 60,96 C26,74 30,34 60,14 Z" fill="#facc15" stroke="#854d0e" stroke-width="4"/>
      <path d="M60,28 L60,108 M60,54 L44,44 M60,54 L76,44 M60,72 L44,64 M60,72 L76,64" stroke="#854d0e" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },

  leaf_red: {
    label: "Foglia rossa",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,14 C90,34 94,74 60,96 C26,74 30,34 60,14 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="4"/>
      <path d="M60,28 L60,108 M60,54 L44,44 M60,54 L76,44 M60,72 L44,64 M60,72 L76,64" stroke="#7f1d1d" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },

  leaf_orange: {
    label: "Foglia arancione",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,14 C90,34 94,74 60,96 C26,74 30,34 60,14 Z" fill="#f97316" stroke="#7c2d12" stroke-width="4"/>
      <path d="M60,28 L60,108 M60,54 L44,44 M60,54 L76,44 M60,72 L44,64 M60,72 L76,64" stroke="#7c2d12" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },

  chestnut: {
    label: "Castagna",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,16 C74,30 100,48 98,76 C96,98 78,106 60,106 C42,106 24,98 22,76 C20,48 46,30 60,16 Z" fill="#7c2d12" stroke="#431407" stroke-width="4"/>
      <ellipse cx="60" cy="94" rx="22" ry="10" fill="#fde68a"/>
      <ellipse cx="44" cy="58" rx="7" ry="16" transform="rotate(14 44 58)" fill="rgba(255,255,255,0.28)"/>
    </svg>`,
  },

  walnut: {
    label: "Noce",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="62" rx="34" ry="42" fill="#b45309" stroke="#78350f" stroke-width="4"/>
      <line x1="60" y1="20" x2="60" y2="104" stroke="#78350f" stroke-width="4"/>
      <path d="M40,44 Q48,50 40,58 M42,70 Q50,76 42,84 M80,44 Q72,50 80,58 M78,70 Q70,76 78,84" fill="none" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },

  pinecone: {
    label: "Pigna",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="64" rx="30" ry="42" fill="#78350f" stroke="#451a03" stroke-width="4"/>
      <path d="M40,42 Q60,54 80,42 M34,60 Q60,74 86,60 M36,78 Q60,92 84,78 M46,28 Q60,38 74,28" fill="none" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
      <line x1="60" y1="14" x2="60" y2="24" stroke="#451a03" stroke-width="6" stroke-linecap="round"/>
    </svg>`,
  },

  flower_yellow: {
    label: "Fiore giallo",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,64 L60,112" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="44" cy="94" rx="14" ry="7" transform="rotate(-24 44 94)" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
      <circle cx="60" cy="30" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
      <circle cx="82" cy="46" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
      <circle cx="74" cy="70" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
      <circle cx="46" cy="70" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
      <circle cx="38" cy="46" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
      <circle cx="60" cy="52" r="13" fill="#f97316" stroke="#9a3412" stroke-width="3"/>
    </svg>`,
  },

  flower_red: {
    label: "Fiore rosso",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,64 L60,112" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="44" cy="94" rx="14" ry="7" transform="rotate(-24 44 94)" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
      <circle cx="60" cy="30" r="14" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>
      <circle cx="82" cy="46" r="14" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>
      <circle cx="74" cy="70" r="14" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>
      <circle cx="46" cy="70" r="14" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>
      <circle cx="38" cy="46" r="14" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>
      <circle cx="60" cy="52" r="13" fill="#fde047" stroke="#a16207" stroke-width="3"/>
    </svg>`,
  },

  flower_blue: {
    label: "Fiore blu",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,64 L60,112" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="44" cy="94" rx="14" ry="7" transform="rotate(-24 44 94)" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
      <circle cx="60" cy="30" r="14" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3"/>
      <circle cx="82" cy="46" r="14" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3"/>
      <circle cx="74" cy="70" r="14" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3"/>
      <circle cx="46" cy="70" r="14" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3"/>
      <circle cx="38" cy="46" r="14" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3"/>
      <circle cx="60" cy="52" r="13" fill="#fde047" stroke="#a16207" stroke-width="3"/>
    </svg>`,
  },

  rose: {
    label: "Rosa",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,62 L60,112" stroke="#15803d" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="76" cy="92" rx="14" ry="7" transform="rotate(24 76 92)" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
      <circle cx="60" cy="44" r="26" fill="#e11d48" stroke="#881337" stroke-width="4"/>
      <path d="M60,44 m-14,0 a14,14 0 1,1 26,8 a8,8 0 1,1 -16,-4" fill="none" stroke="#fda4af" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  },

  daisy: {
    label: "Margherita",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,64 L60,112" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="60" cy="24" rx="9" ry="16" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>
      <ellipse cx="60" cy="74" rx="9" ry="16" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>
      <ellipse cx="34" cy="49" rx="16" ry="9" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>
      <ellipse cx="86" cy="49" rx="16" ry="9" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>
      <ellipse cx="42" cy="31" rx="14" ry="9" transform="rotate(45 42 31)" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>
      <ellipse cx="78" cy="67" rx="14" ry="9" transform="rotate(45 78 67)" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>
      <ellipse cx="78" cy="31" rx="14" ry="9" transform="rotate(-45 78 31)" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>
      <ellipse cx="42" cy="67" rx="14" ry="9" transform="rotate(-45 42 67)" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>
      <circle cx="60" cy="49" r="14" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
    </svg>`,
  },

  tulip: {
    label: "Tulipano",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,66 L60,112" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
      <path d="M60,104 Q32,88 34,68 Q50,76 60,96 Z" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
      <path d="M32,46 C32,20 46,20 52,36 L60,18 L68,36 C74,20 88,20 88,46 C88,68 74,74 60,74 C46,74 32,68 32,46 Z" fill="#ec4899" stroke="#9d174d" stroke-width="4" stroke-linejoin="round"/>
    </svg>`,
  },

  apple: {
    label: "Mela",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,32 Q62,16 70,14" fill="none" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="76" cy="24" rx="12" ry="6" transform="rotate(-22 76 24)" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
      <path d="M60,36 C42,26 20,40 24,72 C28,98 46,108 60,100 C74,108 92,98 96,72 C100,40 78,26 60,36 Z" fill="#ef4444" stroke="#991b1b" stroke-width="4"/>
      <ellipse cx="42" cy="56" rx="7" ry="14" transform="rotate(14 42 56)" fill="rgba(255,255,255,0.38)"/>
    </svg>`,
  },

  pear: {
    label: "Pera",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,26 L64,12" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="74" cy="20" rx="10" ry="5" transform="rotate(-20 74 20)" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
      <path d="M60,24 C74,24 78,44 86,58 C96,76 90,106 60,106 C30,106 24,76 34,58 C42,44 46,24 60,24 Z" fill="#a3e635" stroke="#4d7c0f" stroke-width="4"/>
      <ellipse cx="46" cy="74" rx="6" ry="12" fill="rgba(255,255,255,0.34)"/>
    </svg>`,
  },

  strawberry: {
    label: "Fragola",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M28,46 C28,28 92,28 92,46 C92,76 72,106 60,106 C48,106 28,76 28,46 Z" fill="#e11d48" stroke="#881337" stroke-width="4"/>
      <path d="M36,34 L48,22 L60,30 L72,22 L84,34 L68,40 L60,36 L52,40 Z" fill="#22c55e" stroke="#14532d" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="46" cy="54" r="3" fill="#fde047"/><circle cx="62" cy="58" r="3" fill="#fde047"/><circle cx="76" cy="52" r="3" fill="#fde047"/>
      <circle cx="52" cy="76" r="3" fill="#fde047"/><circle cx="68" cy="76" r="3" fill="#fde047"/><circle cx="60" cy="92" r="3" fill="#fde047"/>
    </svg>`,
  },

  carrot: {
    label: "Carota",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M84,34 L96,12 M84,34 L106,24 M84,34 L78,12" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
      <path d="M72,26 C86,34 94,46 86,56 L26,104 C20,108 14,102 18,96 L64,34 C66,28 68,26 72,26 Z" fill="#f97316" stroke="#9a3412" stroke-width="4"/>
      <path d="M58,48 L68,56 M46,64 L54,72 M34,80 L40,86" stroke="#fed7aa" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },

  boots: {
    label: "Stivaletti",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M22,26 L52,26 L52,78 L72,82 Q82,84 82,96 L22,96 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M54,34 L82,34 L82,84 L100,88 Q108,90 108,102 L54,102 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round"/>
      <rect x="22" y="92" width="60" height="8" rx="3" fill="#facc15"/>
      <rect x="54" y="98" width="54" height="8" rx="3" fill="#facc15"/>
    </svg>`,
  },

  stone: {
    label: "Sasso",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M18,86 C14,58 34,36 62,36 C90,36 106,56 104,84 C102,98 24,102 18,86 Z" fill="#94a3b8" stroke="#475569" stroke-width="4"/>
      <ellipse cx="48" cy="56" rx="18" ry="8" transform="rotate(-14 48 56)" fill="#cbd5e1"/>
    </svg>`,
  },

  log: {
    label: "Tronco",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="42" width="76" height="44" rx="18" fill="#78350f" stroke="#451a03" stroke-width="4"/>
      <ellipse cx="90" cy="64" rx="14" ry="22" fill="#fde68a" stroke="#451a03" stroke-width="4"/>
      <ellipse cx="90" cy="64" rx="7" ry="12" fill="none" stroke="#b45309" stroke-width="3"/>
      <path d="M28,54 L66,54 M34,72 L70,72" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  },

  watering_can: {
    label: "Annaffiatoio",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M36,52 C14,50 14,88 38,86" fill="none" stroke="#0284c7" stroke-width="8" stroke-linecap="round"/>
      <path d="M78,72 L104,44 L110,50 L82,84 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="3.5" stroke-linejoin="round"/>
      <ellipse cx="107" cy="47" rx="5" ry="11" transform="rotate(-40 107 47)" fill="#facc15" stroke="#854d0e" stroke-width="2.5"/>
      <rect x="34" y="44" width="48" height="50" rx="10" fill="#38bdf8" stroke="#0c4a6e" stroke-width="4"/>
      <path d="M38,44 Q58,24 78,44" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>
    </svg>`,
  },

  tree_apples_2: {
    label: "Albero con 2 mele",
    svg: `<svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
      <rect x="56" y="78" width="28" height="52" rx="8" fill="#78350f" stroke="#451a03" stroke-width="4"/>
      <circle cx="70" cy="54" r="42" fill="#22c55e" stroke="#14532d" stroke-width="4"/>
      <circle cx="44" cy="64" r="24" fill="#16a34a" stroke="#14532d" stroke-width="3.5"/>
      <circle cx="96" cy="64" r="24" fill="#16a34a" stroke="#14532d" stroke-width="3.5"/>
      <circle cx="52" cy="46" r="10" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>
      <circle cx="88" cy="58" r="10" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>
    </svg>`,
  },

  tree_apples_3: {
    label: "Albero con 3 mele",
    svg: `<svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
      <rect x="56" y="78" width="28" height="52" rx="8" fill="#78350f" stroke="#451a03" stroke-width="4"/>
      <circle cx="70" cy="54" r="42" fill="#22c55e" stroke="#14532d" stroke-width="4"/>
      <circle cx="44" cy="64" r="24" fill="#16a34a" stroke="#14532d" stroke-width="3.5"/>
      <circle cx="96" cy="64" r="24" fill="#16a34a" stroke="#14532d" stroke-width="3.5"/>
      <circle cx="52" cy="46" r="10" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>
      <circle cx="88" cy="58" r="10" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>
      <circle cx="68" cy="74" r="11" fill="#ef4444" stroke="#fef08a" stroke-width="3"/>
    </svg>`,
  },
};

export function getForestItem(id) {
  return SVG_ITEMS[id] || { label: id, svg: "" };
}

export function renderForestArt(id, { className = "w-full h-full", silhouette = false } = {}) {
  const item = getForestItem(id);
  const silClass = silhouette ? "forest-silhouette" : "drop-shadow-[0_6px_8px_rgba(15,23,42,0.32)]";
  return `<div class="inline-flex items-center justify-center ${className} ${silClass} pointer-events-none">${item.svg}</div>`;
}
