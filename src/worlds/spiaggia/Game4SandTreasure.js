import { shuffleArray } from "../../core/RandomUtils.js";
import { TEXTURES, getSpiaggiaItem, renderSpiaggiaArt, spawnBeachSparkles } from "./SpiaggiaArt.js";
import { createSpiaggiaGameFrame } from "./SpiaggiaGameKit.js";

/**
 * GIOCO 4: "CACCIA AL TESORO SULLA SABBIA!" (8 prove esatte: L1 [3], L2 [3], L3 [2])
 * - Scena di spiaggia con 4 (L1), 5 (L2) o 6 (L3) montagnette di sabbia cliccabili in posizioni mescolate.
 * - Da ogni montagnetta spunta bene in vista la parte superiore dell'oggetto sepolto (indizio visivo reale!),
 *   così il bambino osserva, deduce che oggetto è nascosto sotto e sceglie quello con la sensazione richiesta!
 * - Al tocco, la sabbia si spazza via con un'animazione di granelli rivelando l'oggetto intero con il suo nome.
 */

const SAND_SPOTS_BY_COUNT = {
  4: [
    { x: 24, y: 47 },
    { x: 74, y: 46 },
    { x: 32, y: 78 },
    { x: 68, y: 78 },
  ],
  5: [
    { x: 20, y: 47 },
    { x: 50, y: 45 },
    { x: 80, y: 47 },
    { x: 34, y: 79 },
    { x: 66, y: 79 },
  ],
  6: [
    { x: 19, y: 47 },
    { x: 50, y: 45 },
    { x: 81, y: 47 },
    { x: 22, y: 79 },
    { x: 50, y: 80 },
    { x: 78, y: 79 },
  ],
};

/**
 * Piccole varianti di colore/granelli per il mucchietto anteriore che copre la metà inferiore dell'oggetto sepolto.
 */
const FRONT_SAND_MOUNDS = [
  `
    <svg viewBox="0 0 140 74" xmlns="http://www.w3.org/2000/svg" class="w-full h-full drop-shadow-[0_6px_8px_rgba(120,53,15,0.34)]">
      <ellipse cx="70" cy="63" rx="60" ry="10" fill="#92400e" opacity="0.28"/>
      <path d="M8 62 C16 26 38 14 70 16 C102 14 124 26 132 62 Z" fill="#fcd34d" stroke="#d97706" stroke-width="3"/>
      <path d="M24 60 C34 34 52 24 70 25 C88 24 106 34 116 60 Z" fill="#fef08a" opacity="0.58"/>
      <path d="M36 18 Q70 28 104 18" fill="none" stroke="#b45309" stroke-width="2.5" stroke-linecap="round" opacity="0.45"/>
      <circle cx="38" cy="44" r="3" fill="#d97706" opacity="0.65"/>
      <circle cx="96" cy="40" r="3.5" fill="#d97706" opacity="0.65"/>
      <circle cx="64" cy="50" r="2.8" fill="#b45309" opacity="0.55"/>
      <circle cx="82" cy="54" r="2.4" fill="#b45309" opacity="0.5"/>
    </svg>
  `,
  `
    <svg viewBox="0 0 140 74" xmlns="http://www.w3.org/2000/svg" class="w-full h-full drop-shadow-[0_6px_8px_rgba(120,53,15,0.34)]">
      <ellipse cx="70" cy="63" rx="60" ry="10" fill="#92400e" opacity="0.28"/>
      <path d="M6 62 C18 24 42 16 70 14 C98 16 122 24 134 62 Z" fill="#fbbf24" stroke="#d97706" stroke-width="3"/>
      <path d="M22 60 C34 34 52 26 70 26 C88 26 106 34 118 60 Z" fill="#fde68a" opacity="0.6"/>
      <path d="M34 18 Q70 27 106 18" fill="none" stroke="#b45309" stroke-width="2.5" stroke-linecap="round" opacity="0.45"/>
      <circle cx="46" cy="48" r="3.2" fill="#b45309" opacity="0.55"/>
      <circle cx="92" cy="46" r="3" fill="#d97706" opacity="0.65"/>
      <circle cx="70" cy="38" r="2.6" fill="#d97706" opacity="0.6"/>
    </svg>
  `,
  `
    <svg viewBox="0 0 140 74" xmlns="http://www.w3.org/2000/svg" class="w-full h-full drop-shadow-[0_6px_8px_rgba(120,53,15,0.34)]">
      <ellipse cx="70" cy="63" rx="60" ry="10" fill="#92400e" opacity="0.28"/>
      <path d="M10 62 C18 28 40 14 70 16 C100 14 122 28 130 62 Z" fill="#fcd34d" stroke="#d97706" stroke-width="3"/>
      <path d="M28 52 Q48 42 70 50 T112 48" stroke="#e0f2fe" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0.8"/>
      <path d="M38 18 Q70 28 102 18" fill="none" stroke="#b45309" stroke-width="2.5" stroke-linecap="round" opacity="0.45"/>
      <circle cx="52" cy="36" r="2.8" fill="#d97706" opacity="0.6"/>
      <circle cx="88" cy="36" r="3.2" fill="#b45309" opacity="0.55"/>
    </svg>
  `,
];

/**
 * Piccolo aggiustamento verticale per gli oggetti disegnati più in basso nel viewBox 100x100,
 * affinché la parte superiore spunti sempre in modo chiarissimo dalla sabbia!
 */
const PEEK_OFFSET_CLASS = {
  sasso: "-translate-y-2",
  mattone: "-translate-y-2",
  spugna: "-translate-y-2",
  saponetta: "-translate-y-2",
  roccia: "-translate-y-1",
  tartaruga: "-translate-y-1",
  legno_duro: "-translate-y-1.5",
  cuscino: "-translate-y-1.5",
  perla: "-translate-y-1",
};

const GAME4_LEVELS = [
  // LIVELLO 1 (3 prove, 4 montagnette di sabbia)
  [
    {
      level: "Livello 1",
      targetTexture: "morbido",
      prompt: "Osserva cosa spunta dalla sabbia e trova l'oggetto MORBIDO!",
      items: ["piuma", "sasso", "specchio", "pigna"],
    },
    {
      level: "Livello 1",
      targetTexture: "duro",
      prompt: "Osserva cosa spunta dalla sabbia e trova l'oggetto DURO!",
      items: ["sasso", "cotone", "perla", "corteccia"],
    },
    {
      level: "Livello 1",
      targetTexture: "liscio",
      prompt: "Osserva cosa spunta dalla sabbia e trova l'oggetto LISCIO!",
      items: ["specchio", "cuscino", "mattone", "spugna"],
    },
  ],
  // LIVELLO 2 (3 prove, 5 montagnette di sabbia)
  [
    {
      level: "Livello 2",
      targetTexture: "ruvido",
      prompt: "Guarda bene cosa spunta dalla sabbia e trova l'oggetto RUVIDO!",
      items: ["corteccia", "peluche", "palla_mare", "noce", "saponetta"],
    },
    {
      level: "Livello 2",
      targetTexture: "morbido",
      prompt: "Guarda bene cosa spunta dalla sabbia e trova l'oggetto MORBIDO!",
      items: ["cuscino", "roccia", "pigna", "perla", "ananas"],
    },
    {
      level: "Livello 2",
      targetTexture: "liscio",
      prompt: "Guarda bene cosa spunta dalla sabbia e trova l'oggetto LISCIO!",
      items: ["perla", "lana", "conchiglia", "martello", "corteccia"],
    },
  ],
  // LIVELLO 3 (2 prove, 6 montagnette di sabbia)
  [
    {
      level: "Livello 3",
      targetTexture: "duro",
      prompt: "Caccia al tesoro! Osserva gli indizi nella sabbia e trova l'oggetto DURO!",
      items: ["noce", "piuma", "specchio", "spugna", "cotone", "palla_mare"],
    },
    {
      level: "Livello 3",
      targetTexture: "ruvido",
      prompt: "Ultima caccia al tesoro! Osserva la sabbia e trova l'oggetto RUVIDO!",
      items: ["ananas", "peluche", "mela_liscia", "tartaruga", "vetro", "legno_duro"],
    },
  ],
];

function spawnSandGrainBurst(targetEl) {
  if (!targetEl) return;
  const burst = document.createElement("div");
  burst.className = "absolute inset-0 pointer-events-none overflow-visible z-30";
  const grainColors = ["#fde68a", "#fcd34d", "#f59e0b", "#d97706", "#fffbeb"];
  const count = 12;
  burst.innerHTML = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
    const dist = 38 + Math.random() * 34;
    const sx = Math.round(Math.cos(angle) * dist);
    const sy = Math.round(Math.sin(angle) * dist - 14);
    const size = 6 + (i % 3) * 3;
    const color = grainColors[i % grainColors.length];
    return `<span class="fx-sand-grain" style="width:${size}px;height:${size}px;background:${color};--sx:${sx}px;--sy:${sy}px;"></span>`;
  }).join("");
  targetEl.appendChild(burst);
  setTimeout(() => burst.remove(), 650);
}

/**
 * Monta una prova "Caccia al Tesoro sulla Sabbia" (riutilizzata anche nella Prova 5 della Sfida Finale!).
 */
export function mountSandTreasureTrial(playArea, { frame, api, targetTexture, items, onTrialComplete }) {
  const spots = shuffleArray(SAND_SPOTS_BY_COUNT[items.length] || SAND_SPOTS_BY_COUNT[6]);
  const shuffledItems = shuffleArray(items);
  const targetTex = TEXTURES[targetTexture];

  let locked = false;
  let active = true;

  playArea.innerHTML = `
    <div
      class="relative w-full h-full rounded-3xl overflow-hidden border-4 border-white/90 shadow-2xl"
      style="background: linear-gradient(180deg, #0ea5e9 0%, #38bdf8 17%, #e0f2fe 23%, #fef3c7 26%, #fde68a 58%, #f59e0b 100%);"
    >
      <!-- Onde morbide in alto sulla riva -->
      <svg viewBox="0 0 1200 110" preserveAspectRatio="none" class="absolute top-[15%] inset-x-0 w-full h-[14%] pointer-events-none select-none opacity-85" aria-hidden="true">
        <path d="M0 35 Q150 10 300 35 T600 35 T900 35 T1200 35 L1200 110 L0 110 Z" fill="#fef3c7"/>
        <path d="M0 32 Q150 6 300 32 T600 32 T900 32 T1200 32" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
      </svg>

      <!-- Decorazione sole -->
      <div class="absolute top-2.5 right-4 text-3xl sm:text-4xl opacity-85 pointer-events-none select-none" aria-hidden="true">☀️</div>

      <!-- Badge visivo della sensazione da cercare -->
      <div
        class="absolute top-2.5 left-3.5 z-20 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r ${targetTex.btnBg} border-3 ${targetTex.btnBorder} shadow-lg ${targetTex.btnText} text-xs sm:text-sm font-bold"
      >
        <span aria-hidden="true">🔎</span>
        <span>Cerca: ${targetTex.emoji} ${targetTex.upper}</span>
      </div>

      <!-- Area interattiva con le montagnette di sabbia e gli indizi che spuntano -->
      <div data-slot="sand-field" class="relative w-full h-full z-10"></div>
    </div>
  `;

  const sandField = playArea.querySelector('[data-slot="sand-field"]');

  shuffledItems.forEach((id, i) => {
    const spot = spots[i];
    const item = getSpiaggiaItem(id);
    const isTarget = item.texture === targetTexture;
    const frontSandSvg = FRONT_SAND_MOUNDS[i % FRONT_SAND_MOUNDS.length];
    const peekOffset = PEEK_OFFSET_CLASS[id] || "";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.sandItem = id;
    btn.dataset.sandTarget = String(isTarget);
    btn.dataset.dug = "false";
    btn.style.left = `${spot.x}%`;
    btn.style.top = `${spot.y}%`;
    btn.className =
      "group absolute -translate-x-1/2 -translate-y-1/2 w-[19vh] h-[17vh] min-w-[104px] min-h-[96px] max-w-[160px] max-h-[142px] flex items-center justify-center cursor-pointer focus:outline-none";
    btn.setAttribute("aria-label", "Montagnetta di sabbia con oggetto sepolto");

    btn.innerHTML = `
      <!-- Montagnetta di sabbia con la parte superiore dell'oggetto che spunta fuori -->
      <div
        data-role="mound-cover"
        class="relative w-full h-full transition-all duration-400 group-hover:scale-110 group-active:scale-95"
      >
        <!-- Bordo sabbioso posteriore del piccolo cratere -->
        <div class="absolute inset-x-[14%] bottom-[32%] h-[22%] rounded-full bg-amber-600/35 blur-[1px]"></div>

        <!-- Indizio visivo: parte superiore reale dell'oggetto sepolto che emerge dalla sabbia! -->
        <div
          data-role="peek-clue"
          class="absolute inset-x-[15%] top-[2%] h-[62%] overflow-hidden flex items-start justify-center pointer-events-none"
        >
          <div class="w-full aspect-square ${peekOffset} drop-shadow-[0_4px_5px_rgba(120,53,15,0.28)]">
            ${renderSpiaggiaArt(id, { className: "w-full h-full" })}
          </div>
        </div>

        <!-- Mucchietto di sabbia anteriore che copre la metà inferiore dell'oggetto -->
        <div class="absolute inset-x-0 bottom-0 h-[56%] z-10 pointer-events-none">
          ${frontSandSvg}
        </div>
      </div>

      <!-- Oggetto intero rivelato dopo aver spazzato via la sabbia -->
      <div
        data-role="mound-reveal"
        class="hidden absolute inset-0 rounded-2xl bg-white/95 border-4 border-amber-300 shadow-xl p-1.5 flex flex-col items-center justify-between"
      >
        <div class="flex-1 w-full flex items-center justify-center min-h-0">
          ${renderSpiaggiaArt(id, { className: "w-4/5 h-4/5" })}
        </div>
        <span class="text-[11px] sm:text-xs font-bold text-slate-800 text-center leading-tight">
          ${item.label}
        </span>
      </div>
    `;

    btn.addEventListener("click", () => {
      if (locked || !active || btn.dataset.dug === "true") return;
      btn.dataset.dug = "true";
      btn.classList.remove("cursor-pointer");
      btn.classList.add("cursor-default");
      btn.setAttribute("aria-label", item.label);

      const cover = btn.querySelector('[data-role="mound-cover"]');
      const reveal = btn.querySelector('[data-role="mound-reveal"]');

      spawnSandGrainBurst(btn);
      cover.classList.add("opacity-0", "scale-125", "translate-y-3", "pointer-events-none");
      reveal.classList.remove("hidden");

      if (isTarget) {
        locked = true;
        reveal.classList.remove("border-amber-300");
        reveal.classList.add("border-emerald-400", "ring-4", "ring-emerald-400", "bg-emerald-50", "animate-found-hop");
        spawnBeachSparkles(btn);
        api.speechManager.stop();
        frame.celebrateCorrect().then(() => {
          if (active && onTrialComplete) onTrialComplete();
        });
      } else {
        reveal.classList.add("opacity-85", "animate-wrong-wiggle");
        // Legge solo il nome semplice dell'oggetto scoperto, poi Milo invita a scavare altrove!
        api.speechManager.speak(item.spoken).then(() => {
          if (active && !locked) {
            frame.encourageRetry();
          }
        });
      }
    });

    sandField.appendChild(btn);
  });

  return () => {
    active = false;
  };
}

export function mountGame4SandTreasure(container, api) {
  const trials = GAME4_LEVELS.flatMap((group) => shuffleArray(group));

  const frame = createSpiaggiaGameFrame(container, {
    title: "Caccia al Tesoro sulla Sabbia!",
    totalTrials: trials.length,
    api,
  });

  let idx = 0;
  let active = true;
  let trialCleanup = null;

  const runTrial = () => {
    if (!active) return;
    if (typeof trialCleanup === "function") {
      trialCleanup();
      trialCleanup = null;
    }

    if (idx >= trials.length) {
      api.completeMission();
      frame.showMissionSuccess({
        missionTitle: "Caccia al Tesoro sulla Sabbia!",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = trials[idx];
    const tex = TEXTURES[trial.targetTexture];
    frame.setHeader({
      trialIndex: idx,
      total: trials.length,
      levelLabel: trial.level,
      prompt: trial.prompt,
      icon: tex.emoji,
    });

    trialCleanup = mountSandTreasureTrial(frame.playArea, {
      frame,
      api,
      targetTexture: trial.targetTexture,
      items: trial.items,
      onTrialComplete: () => {
        idx++;
        runTrial();
      },
    });
  };

  runTrial();

  return () => {
    active = false;
    if (typeof trialCleanup === "function") trialCleanup();
    frame.destroy();
  };
}
