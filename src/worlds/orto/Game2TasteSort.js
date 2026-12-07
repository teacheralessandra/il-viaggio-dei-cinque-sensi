import { shuffleArray, shuffleOptionsAvoidingRepeat } from "../../core/RandomUtils.js";
import { enableTouchDrag } from "../../core/TouchDragHelper.js";
import { TASTES, getOrtoItem, renderOrtoArt, spawnTasteSparkles } from "./OrtoArt.js";
import { createOrtoGameFrame } from "./OrtoGameKit.js";

/**
 * GIOCO 2: "LA SPESA DEI QUATTRO SAPORI" (8 prove esatte: L1 [3], L2 [3], L3 [2])
 * - Il bambino trascina l'alimento nel cestino del sapore giusto (oppure clicca alimento + cestino, o direttamente il cestino)
 * - Ordine delle prove dentro ciascun livello e ordine dei cestini sempre mescolati!
 */

const GAME2_LEVELS = [
  // LIVELLO 1 (3 prove, 2 cestini: Dolce e Salato)
  [
    { level: "Livello 1", itemId: "miele", targetTaste: "dolce", baskets: ["dolce", "salato"] },
    { level: "Livello 1", itemId: "formaggio", targetTaste: "salato", baskets: ["dolce", "salato"] },
    { level: "Livello 1", itemId: "banana", targetTaste: "dolce", baskets: ["dolce", "salato"] },
  ],
  // LIVELLO 2 (3 prove, 3 cestini: Dolce, Salato, Aspro)
  [
    { level: "Livello 2", itemId: "arancia_pompelmo", targetTaste: "aspro", baskets: ["dolce", "salato", "aspro"] },
    { level: "Livello 2", itemId: "olive", targetTaste: "salato", baskets: ["dolce", "salato", "aspro"] },
    { level: "Livello 2", itemId: "gelato", targetTaste: "dolce", baskets: ["dolce", "salato", "aspro"] },
  ],
  // LIVELLO 3 (2 prove, tutti e 4 i cestini: Dolce, Salato, Aspro, Amaro)
  [
    { level: "Livello 3", itemId: "radicchio", targetTaste: "amaro", baskets: ["dolce", "salato", "aspro", "amaro"] },
    { level: "Livello 3", itemId: "aceto_lime", targetTaste: "aspro", baskets: ["dolce", "salato", "aspro", "amaro"] },
  ],
];

/**
 * Monta una singola prova di classificazione nei cestini dei sapori (riutilizzata anche nella Sfida Finale!).
 */
export function mountTasteSortTrial(playArea, { frame, itemId, targetTaste, baskets, onTrialComplete }) {
  const { items: shuffledBaskets, targetIndex } = shuffleOptionsAvoidingRepeat(
    baskets,
    targetTaste,
    typeof frame?._lastTargetIndex === "number" ? frame._lastTargetIndex : -1
  );
  if (frame) frame._lastTargetIndex = targetIndex;

  let locked = false;
  let active = true;
  let foodSelected = false;
  const item = getOrtoItem(itemId);

  const gridCols =
    shuffledBaskets.length === 2
      ? "grid-cols-2 max-w-2xl"
      : shuffledBaskets.length === 3
        ? "grid-cols-3 max-w-3xl"
        : "grid-cols-2 sm:grid-cols-4 max-w-4xl";

  playArea.innerHTML = `
    <div class="w-full h-full min-h-0 flex flex-col items-center justify-evenly gap-3 sm:gap-4 px-2 py-1 overflow-hidden">
      <!-- Card centrale trascinabile o cliccabile -->
      <button
        type="button"
        data-role="food-card"
        draggable="true"
        class="relative flex-shrink-0 w-[23vh] h-[23vh] min-w-[112px] min-h-[112px] max-w-[180px] max-h-[180px] rounded-3xl bg-white/95 border-4 border-amber-300 shadow-2xl p-3 flex flex-col items-center justify-between cursor-grab active:cursor-grabbing transition-transform hover:scale-105"
        aria-label="${item.label}"
      >
        <div class="flex-1 w-full flex items-center justify-center min-h-0">
          ${renderOrtoArt(itemId, { className: "w-4/5 h-4/5" })}
        </div>
        <span class="mt-1 text-xs sm:text-sm font-bold text-slate-800 text-center leading-tight">
          ${item.label}
        </span>
      </button>

      <!-- Cestini illustrati dei sapori -->
      <div class="w-full ${gridCols} flex-shrink-0 grid gap-3 sm:gap-5">
        ${shuffledBaskets
          .map((tasteId) => {
            const t = TASTES[tasteId];
            return `
              <button
                type="button"
                data-basket="${tasteId}"
                class="group relative rounded-3xl bg-gradient-to-b ${t.btnBg} border-4 ${t.btnBorder} shadow-2xl px-3 sm:px-4 py-3 sm:py-4 flex flex-col items-center justify-center gap-1 cursor-pointer transition-all hover:scale-105 active:scale-95"
                aria-label="Cestino ${t.label}"
              >
                <div class="flex items-center gap-1.5 text-3xl sm:text-4xl select-none group-hover:scale-110 transition-transform" aria-hidden="true">
                  <span>🧺</span>
                  <span>${t.emoji}</span>
                </div>
                <div class="text-base sm:text-xl font-bold ${t.btnText} uppercase tracking-wide leading-tight">
                  ${t.upper}
                </div>
                <div class="text-[11px] sm:text-xs font-semibold ${t.subText}">
                  Tocca o trascina qui
                </div>
              </button>
            `;
          })
          .join("")}
      </div>
    </div>
  `;

  const foodCard = playArea.querySelector('[data-role="food-card"]');
  const basketEls = Array.from(playArea.querySelectorAll("[data-basket]"));

  foodCard.addEventListener("click", () => {
    if (locked || !active) return;
    foodSelected = !foodSelected;
    foodCard.classList.toggle("ring-4", foodSelected);
    foodCard.classList.toggle("ring-yellow-300", foodSelected);
    foodCard.classList.toggle("scale-105", foodSelected);
  });

  const handleChoose = (pickedTaste, basketEl) => {
    if (locked || !active) return;
    if (pickedTaste === targetTaste) {
      locked = true;
      basketEl.classList.add("ring-4", "ring-emerald-400", "scale-105");
      foodCard.classList.remove("ring-yellow-300");
      foodCard.classList.add("ring-4", "ring-emerald-400", "animate-found-hop");
      spawnTasteSparkles(basketEl);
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

  foodCard.addEventListener("dragstart", (e) => {
    e.dataTransfer?.setData("text/plain", itemId);
  });

  basketEls.forEach((basket) => {
    const taste = basket.dataset.basket;
    basket.addEventListener("click", () => handleChoose(taste, basket));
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
      handleChoose(taste, basket);
    });
  });

  const cleanupTouchDrag = enableTouchDrag({
    sourceEl: foodCard,
    getTargets: () => basketEls,
    canDrag: () => !locked && active,
    onDropTarget: (basketEl) => handleChoose(basketEl.dataset.basket, basketEl),
  });

  return () => {
    active = false;
    cleanupTouchDrag();
  };
}

export function mountGame2TasteSort(container, api) {
  const trials = GAME2_LEVELS.flatMap((group) => shuffleArray(group));

  const frame = createOrtoGameFrame(container, {
    title: "La Spesa dei Quattro Sapori",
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
        missionTitle: "La Spesa dei Quattro Sapori",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = trials[idx];
    const item = getOrtoItem(trial.itemId);
    frame.setHeader({
      trialIndex: idx,
      total: trials.length,
      levelLabel: trial.level,
      prompt: `Metti nel cestino giusto: ${item.label}!`,
      icon: "🧺",
    });

    trialCleanup = mountTasteSortTrial(frame.playArea, {
      frame,
      itemId: trial.itemId,
      targetTaste: trial.targetTaste,
      baskets: trial.baskets,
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
