import { shuffleArray } from "../../core/RandomUtils.js";
import { renderPratoArt, getPratoItem, spawnScentSparkles } from "./PratoArt.js";
import { createPratoGameFrame } from "./PratoGameKit.js";

/**
 * GIOCO 3: "DOVE SI NASCONDE IL PROFUMO?" (8 prove esatte con posizioni casuali!)
 * - Livello 1 – Nel prato fiorito (3 prove, 4-5 elementi): Rosa, Lavanda, Menta
 * - Livello 2 – Nel cestino della merenda (3 prove, 5-6 elementi): Fragola, Limone, Biscotti
 * - Livello 3 – Giardino e tavola (2 prove, 6-7 elementi): Tazzina di caffè, Saponetta
 */

const SCENE_SPOTS = [
  { x: 16, y: 26 },
  { x: 39, y: 24 },
  { x: 61, y: 24 },
  { x: 84, y: 26 },
  { x: 24, y: 52 },
  { x: 50, y: 50 },
  { x: 76, y: 52 },
  { x: 18, y: 76 },
  { x: 46, y: 76 },
  { x: 80, y: 76 },
];

const SCENE_THEMES = {
  meadow: {
    bg: "linear-gradient(180deg, #bae6fd 0%, #e0f2fe 36%, #86efac 37%, #4ade80 72%, #22c55e 100%)",
    badge: "🌼 Nel prato fiorito",
    decor: `
      <div class="absolute top-3 right-8 text-4xl opacity-85 pointer-events-none select-none" aria-hidden="true">☀️</div>
      <div class="absolute top-4 left-8 text-3xl opacity-75 pointer-events-none select-none" aria-hidden="true">☁️</div>
    `,
  },
  picnic: {
    bg: "repeating-conic-gradient(#fef3c7 0% 25%, #fde68a 0% 50%) 50% / 56px 56px",
    badge: "🧺 Nel cestino della merenda",
    decor: `<div class="absolute inset-0 bg-amber-900/10 pointer-events-none"></div>`,
  },
  garden_table: {
    bg: "linear-gradient(180deg, #bbf7d0 0%, #86efac 44%, #fde68a 45%, #f59e0b 100%)",
    badge: "🏡 Giardino e tavola",
    decor: `<div class="absolute inset-x-0 top-[44%] h-2 bg-amber-700/45 pointer-events-none"></div>`,
  },
};

const GAME3_TRIALS = [
  // LIVELLO 1 – Nel prato fiorito (4-5 elementi)
  {
    level: "Livello 1",
    scene: "meadow",
    prompt: "Sento un profumo dolce di rosa! Dov'è?",
    target: "rosa",
    items: ["rosa", "sasso", "erba", "fungo", "farfalla"],
  },
  {
    level: "Livello 1",
    scene: "meadow",
    prompt: "Che buon profumo di lavanda viola! Toccala!",
    target: "lavanda",
    items: ["lavanda", "sasso", "erba", "fungo", "farfalla"],
  },
  {
    level: "Livello 1",
    scene: "meadow",
    prompt: "Sento il profumo fresco delle foglioline di menta!",
    target: "menta",
    items: ["menta", "sasso", "erba", "fungo", "farfalla"],
  },

  // LIVELLO 2 – Nel cestino della merenda (5-6 elementi)
  {
    level: "Livello 2",
    scene: "picnic",
    prompt: "Che buon profumo di fragole dolci!",
    target: "fragola",
    items: ["fragola", "tazza_acqua", "tovagliolo", "cucchiaio", "piatto", "pera"],
  },
  {
    level: "Livello 2",
    scene: "picnic",
    prompt: "Sento il profumo fresco del limone giallo!",
    target: "limone",
    items: ["limone", "tazza_acqua", "tovagliolo", "cucchiaio", "piatto", "banana"],
  },
  {
    level: "Livello 2",
    scene: "picnic",
    prompt: "Sento un buon profumo di biscotti caldi!",
    target: "biscotti",
    items: ["biscotti", "tazza_acqua", "tovagliolo", "cucchiaio", "piatto", "mela"],
  },

  // LIVELLO 3 – Giardino e tavola (6-7 elementi)
  {
    level: "Livello 3",
    scene: "garden_table",
    prompt: "Sento il profumo intenso della tazzina di caffè!",
    target: "caffe",
    items: ["caffe", "libro", "piatto", "tazza_acqua", "sasso", "erba", "tovagliolo"],
  },
  {
    level: "Livello 3",
    scene: "garden_table",
    prompt: "C'è un profumo di pulito: è la saponetta profumata!",
    target: "sapone",
    items: ["sapone", "libro", "piatto", "tazza_acqua", "sasso", "cucchiaio", "fungo"],
  },
];

/**
 * Monta una scena di ricerca olfattiva con posizioni casuali (riutilizzata anche nella Sfida Finale!).
 */
export function mountScentSourceTrial(playArea, { frame, trial, onTrialComplete }) {
  const theme = SCENE_THEMES[trial.scene] || SCENE_THEMES.meadow;
  const spots = shuffleArray(SCENE_SPOTS).slice(0, trial.items.length);
  const shuffledItems = shuffleArray(trial.items);
  let locked = false;
  let active = true;

  playArea.innerHTML = `
    <div
      class="relative w-full h-full rounded-3xl overflow-hidden border-4 border-white/90 shadow-2xl"
      style="background: ${theme.bg};"
    >
      ${theme.decor}
      <div class="absolute top-2.5 left-3.5 z-10 px-3 py-1 rounded-full bg-white/85 text-slate-800 text-xs sm:text-sm font-bold shadow">
        ${theme.badge}
      </div>
      <div data-slot="scent-scene" class="relative w-full h-full z-10"></div>
    </div>
  `;

  const sceneSlot = playArea.querySelector('[data-slot="scent-scene"]');

  shuffledItems.forEach((id, i) => {
    const spot = spots[i];
    const item = getPratoItem(id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.sceneItem = id;
    btn.dataset.target = String(id === trial.target);
    btn.style.left = `${spot.x}%`;
    btn.style.top = `${spot.y}%`;
    btn.className =
      "absolute -translate-x-1/2 -translate-y-1/2 w-[14vh] h-[14vh] min-w-[68px] min-h-[68px] max-w-[106px] max-h-[106px] rounded-2xl bg-white/80 hover:bg-white border-3 border-white/95 shadow-lg p-1.5 flex items-center justify-center cursor-pointer transition-transform hover:scale-110 active:scale-95";
    btn.setAttribute("aria-label", item.label);
    btn.innerHTML = renderPratoArt(id, { className: "w-full h-full" });

    btn.addEventListener("click", () => {
      if (locked || !active) return;
      if (id === trial.target) {
        locked = true;
        btn.classList.add("ring-4", "ring-emerald-400", "bg-emerald-50", "animate-found-hop");
        spawnScentSparkles(btn);
        frame.celebrateCorrect().then(() => {
          if (active && onTrialComplete) onTrialComplete();
        });
      } else {
        btn.classList.remove("animate-wrong-wiggle");
        void btn.offsetWidth;
        btn.classList.add("animate-wrong-wiggle");
        frame.encourageRetry();
      }
    });

    sceneSlot.appendChild(btn);
  });

  return () => {
    active = false;
  };
}

export function mountGame3ScentSource(container, api) {
  const frame = createPratoGameFrame(container, {
    title: "Dove si Nasconde il Profumo?",
    totalTrials: GAME3_TRIALS.length,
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

    if (idx >= GAME3_TRIALS.length) {
      api.completeMission();
      frame.showMissionSuccess({
        missionTitle: "Dove si Nasconde il Profumo?",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = GAME3_TRIALS[idx];
    frame.setHeader({
      trialIndex: idx,
      total: GAME3_TRIALS.length,
      levelLabel: trial.level,
      prompt: trial.prompt,
      icon: "🌸",
    });

    trialCleanup = mountScentSourceTrial(frame.playArea, {
      frame,
      trial,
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
