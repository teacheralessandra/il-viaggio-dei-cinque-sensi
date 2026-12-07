import { shuffleArray } from "../../core/RandomUtils.js";
import { enableTouchDrag } from "../../core/TouchDragHelper.js";
import { renderPratoArt, getPratoItem, spawnScentSparkles } from "./PratoArt.js";
import { createPratoGameFrame } from "./PratoGameKit.js";

/**
 * GIOCO 2: "IL MONDO DEGLI ODORI" (8 prove esatte: Profumi Piacevoli vs Odori Sgradevoli)
 * - Due grandi cestini illustrati: Sinistra PROFUMI PIACEVOLI, Destra ODORI SGRADEVOLI
 * - Card centrale grande (ordine mescolato dentro ciascun livello a ogni partita!)
 * - Supporta sia il tocco/clic sul cestino sia il trascinamento (drag & drop)!
 */

const GAME2_LEVELS = [
  // LIVELLO 1 (3 prove)
  [
    { level: "Livello 1", itemId: "rosa", category: "pleasant" },
    { level: "Livello 1", itemId: "spazzatura", category: "unpleasant" },
    { level: "Livello 1", itemId: "sapone", category: "pleasant" },
  ],
  // LIVELLO 2 (3 prove)
  [
    { level: "Livello 2", itemId: "calzini_sporchi", category: "unpleasant" },
    { level: "Livello 2", itemId: "biscotti", category: "pleasant" },
    { level: "Livello 2", itemId: "pesce_avariato", category: "unpleasant" },
  ],
  // LIVELLO 3 (2 prove)
  [
    { level: "Livello 3", itemId: "arancia_tagliata", category: "pleasant" },
    { level: "Livello 3", itemId: "fumo_scarico", category: "unpleasant" },
  ],
];

/**
 * Monta una singola prova di classificazione olfattiva (riutilizzata anche nella Sfida Finale!).
 */
export function mountSmellSortTrial(playArea, { frame, itemId, category, onTrialComplete }) {
  let locked = false;
  let active = true;
  const item = getPratoItem(itemId);

  playArea.innerHTML = `
    <div class="w-full h-full min-h-0 flex flex-col items-center justify-evenly gap-3 sm:gap-4 px-2 py-1 overflow-hidden">
      <!-- Card centrale trascinabile -->
      <div
        data-role="odor-card"
        draggable="true"
        class="relative flex-shrink-0 w-[23vh] h-[23vh] min-w-[112px] min-h-[112px] max-w-[178px] max-h-[178px] rounded-3xl bg-white/95 border-4 border-amber-300 shadow-2xl p-3 flex flex-col items-center justify-between cursor-grab active:cursor-grabbing transition-transform hover:scale-105"
        aria-label="${item.label}"
      >
        <div class="flex-1 w-full flex items-center justify-center min-h-0">
          ${renderPratoArt(itemId, { className: "w-4/5 h-4/5" })}
        </div>
        <span class="mt-1 text-xs sm:text-sm font-bold text-slate-800 text-center leading-tight">
          ${item.label}
        </span>
      </div>

      <!-- Due grandi cestini illustrati -->
      <div class="w-full max-w-3xl flex-shrink-0 grid grid-cols-2 gap-4 sm:gap-8">
        <!-- Sinistra: PROFUMI PIACEVOLI -->
        <button
          type="button"
          data-basket="pleasant"
          class="group relative rounded-3xl bg-gradient-to-b from-emerald-200 via-pink-100 to-rose-200 border-4 border-emerald-400 shadow-2xl px-4 py-3 sm:py-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all hover:scale-105 active:scale-95"
          aria-label="Profumi piacevoli"
        >
          <div class="text-4xl sm:text-5xl select-none group-hover:scale-110 transition-transform" aria-hidden="true">😊🌸</div>
          <div class="text-base sm:text-xl font-bold text-emerald-950 uppercase tracking-wide leading-tight">
            PROFUMI PIACEVOLI
          </div>
          <div class="text-xs font-semibold text-emerald-800">Tocca o trascina qui</div>
        </button>

        <!-- Destra: ODORI SGRADEVOLI -->
        <button
          type="button"
          data-basket="unpleasant"
          class="group relative rounded-3xl bg-gradient-to-b from-orange-200 via-purple-200 to-violet-300 border-4 border-purple-500 shadow-2xl px-4 py-3 sm:py-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all hover:scale-105 active:scale-95"
          aria-label="Odori sgradevoli"
        >
          <div class="text-4xl sm:text-5xl select-none group-hover:scale-110 transition-transform" aria-hidden="true">🤢💨</div>
          <div class="text-base sm:text-xl font-bold text-purple-950 uppercase tracking-wide leading-tight">
            ODORI SGRADEVOLI
          </div>
          <div class="text-xs font-semibold text-purple-800">Tocca o trascina qui</div>
        </button>
      </div>
    </div>
  `;

  const odorCard = playArea.querySelector('[data-role="odor-card"]');
  const baskets = Array.from(playArea.querySelectorAll("[data-basket]"));

  const handleChoose = (pickedCategory, basketEl) => {
    if (locked || !active) return;
    if (pickedCategory === category) {
      locked = true;
      basketEl.classList.add("ring-4", "ring-amber-300", "scale-105");
      odorCard.classList.add("ring-4", "ring-emerald-400", "animate-found-hop");
      spawnScentSparkles(basketEl);
      frame.celebrateCorrect().then(() => {
        if (active && onTrialComplete) onTrialComplete();
      });
    } else {
      basketEl.classList.remove("animate-wrong-wiggle");
      void basketEl.offsetWidth;
      basketEl.classList.add("animate-wrong-wiggle");
      frame.encourageRetry();
    }
  };

  odorCard.addEventListener("dragstart", (e) => {
    e.dataTransfer?.setData("text/plain", itemId);
  });

  baskets.forEach((basket) => {
    const cat = basket.dataset.basket;
    basket.addEventListener("click", () => handleChoose(cat, basket));
    basket.addEventListener("dragover", (e) => {
      e.preventDefault();
      basket.classList.add("ring-4", "ring-yellow-300");
    });
    basket.addEventListener("dragleave", () => {
      basket.classList.remove("ring-4", "ring-yellow-300");
    });
    basket.addEventListener("drop", (e) => {
      e.preventDefault();
      basket.classList.remove("ring-4", "ring-yellow-300");
      handleChoose(cat, basket);
    });
  });

  const cleanupTouchDrag = enableTouchDrag({
    sourceEl: odorCard,
    getTargets: () => baskets,
    canDrag: () => !locked && active,
    onDropTarget: (basketEl) => handleChoose(basketEl.dataset.basket, basketEl),
  });

  return () => {
    active = false;
    cleanupTouchDrag();
  };
}

export function mountGame2SmellSort(container, api) {
  const trials = GAME2_LEVELS.flatMap((group) => shuffleArray(group));

  const frame = createPratoGameFrame(container, {
    title: "Il Mondo degli Odori",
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
        missionTitle: "Il Mondo degli Odori",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = trials[idx];
    const item = getPratoItem(trial.itemId);
    frame.setHeader({
      trialIndex: idx,
      total: trials.length,
      levelLabel: trial.level,
      prompt: `${item.label}: è un profumo piacevole o un odore sgradevole?`,
      icon: "👃",
    });

    trialCleanup = mountSmellSortTrial(frame.playArea, {
      frame,
      itemId: trial.itemId,
      category: trial.category,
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
