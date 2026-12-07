import { shuffleArray, shuffleOptionsAvoidingRepeat } from "../../core/RandomUtils.js";
import { TASTES, getOrtoItem, renderOrtoArt, spawnTasteSparkles } from "./OrtoArt.js";
import { createOrtoGameFrame } from "./OrtoGameKit.js";

/**
 * GIOCO 1: "INDOVINA IL SAPORE!" (8 prove esatte: L1 [3], L2 [3], L3 [2])
 * - Al centro compare un alimento illustrato (ordine mescolato dentro ciascun livello a ogni partita)
 * - Sotto compaiono i pulsanti grandi con simbolo + nome dei sapori in posizione mescolata!
 */

const GAME1_LEVELS = [
  // LIVELLO 1 (3 prove, scelte tra 2 sapori molto contrastanti)
  [
    {
      level: "Livello 1",
      itemId: "fragola",
      targetTaste: "dolce",
      choices: ["dolce", "salato"],
      prompt: "Che sapore ha la fragola matura?",
    },
    {
      level: "Livello 1",
      itemId: "patatine",
      targetTaste: "salato",
      choices: ["dolce", "salato"],
      prompt: "Che sapore hanno le patatine fritte?",
    },
    {
      level: "Livello 1",
      itemId: "limone",
      targetTaste: "aspro",
      choices: ["dolce", "aspro"],
      prompt: "Che sapore ha il limone?",
    },
  ],
  // LIVELLO 2 (3 prove, scelte tra 3 sapori: Dolce, Salato, Aspro)
  [
    {
      level: "Livello 2",
      itemId: "torta",
      targetTaste: "dolce",
      choices: ["dolce", "salato", "aspro"],
      prompt: "Che sapore ha la torta al cioccolato?",
    },
    {
      level: "Livello 2",
      itemId: "salatini",
      targetTaste: "salato",
      choices: ["dolce", "salato", "aspro"],
      prompt: "Che sapore ha il pretzel?",
    },
    {
      level: "Livello 2",
      itemId: "kiwi",
      targetTaste: "aspro",
      choices: ["dolce", "salato", "aspro"],
      prompt: "Che sapore ha il kiwi verde?",
    },
  ],
  // LIVELLO 3 (2 prove, scelte tra tutti e 4 i sapori: Dolce, Salato, Aspro, Amaro)
  [
    {
      level: "Livello 3",
      itemId: "caffe",
      targetTaste: "amaro",
      choices: ["dolce", "salato", "aspro", "amaro"],
      prompt: "Che sapore ha il caffè espresso?",
    },
    {
      level: "Livello 3",
      itemId: "cacao_amaro",
      targetTaste: "amaro",
      choices: ["dolce", "salato", "aspro", "amaro"],
      prompt: "Che sapore ha il cacao puro?",
    },
  ],
];

/**
 * Monta una prova di riconoscimento del sapore (riutilizzata anche nella Sfida Finale!).
 */
export function mountTasteGuessTrial(playArea, { frame, itemId, targetTaste, choices, onTrialComplete }) {
  const { items: shuffledChoices, targetIndex } = shuffleOptionsAvoidingRepeat(
    choices,
    targetTaste,
    typeof frame?._lastTargetIndex === "number" ? frame._lastTargetIndex : -1
  );
  if (frame) frame._lastTargetIndex = targetIndex;

  const item = getOrtoItem(itemId);
  let locked = false;
  let active = true;

  const gridCols =
    shuffledChoices.length === 2
      ? "grid-cols-2 max-w-2xl"
      : shuffledChoices.length === 3
        ? "grid-cols-3 max-w-3xl"
        : "grid-cols-2 sm:grid-cols-4 max-w-4xl";

  playArea.innerHTML = `
    <div class="w-full h-full min-h-0 flex flex-col items-center justify-evenly gap-3 sm:gap-4 px-2 py-1 overflow-hidden">
      <!-- Card alimento centrale -->
      <div
        data-role="food-showcase"
        class="relative flex-shrink-0 w-[25vh] h-[25vh] min-w-[120px] min-h-[120px] max-w-[196px] max-h-[196px] rounded-3xl bg-white/95 border-4 border-lime-400 shadow-2xl p-3 flex flex-col items-center justify-between"
        aria-label="${item.label}"
      >
        <div class="flex-1 w-full flex items-center justify-center min-h-0">
          ${renderOrtoArt(itemId, { className: "w-4/5 h-4/5" })}
        </div>
        <span class="mt-1 text-xs sm:text-sm font-bold text-slate-800 text-center leading-tight">
          ${item.label}
        </span>
      </div>

      <!-- Pulsanti grandi dei sapori -->
      <div class="w-full ${gridCols} flex-shrink-0 grid gap-3 sm:gap-4">
        ${shuffledChoices
          .map((tasteId) => {
            const t = TASTES[tasteId];
            return `
              <button
                type="button"
                data-taste-choice="${tasteId}"
                class="group relative rounded-3xl bg-gradient-to-b ${t.btnBg} border-4 ${t.btnBorder} shadow-2xl px-3 sm:px-5 py-3 sm:py-4 flex flex-col items-center justify-center gap-1 cursor-pointer transition-transform hover:scale-105 active:scale-95"
                aria-label="${t.label}"
              >
                <span class="text-3xl sm:text-4xl select-none group-hover:scale-110 transition-transform" aria-hidden="true">${t.emoji}</span>
                <span class="text-base sm:text-xl font-bold ${t.btnText} uppercase tracking-wide leading-tight">
                  ${t.upper}
                </span>
              </button>
            `;
          })
          .join("")}
      </div>
    </div>
  `;

  const foodCard = playArea.querySelector('[data-role="food-showcase"]');

  playArea.querySelectorAll("[data-taste-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (locked || !active) return;
      const picked = btn.dataset.tasteChoice;
      if (picked === targetTaste) {
        locked = true;
        btn.classList.add("ring-4", "ring-emerald-400", "scale-105");
        foodCard.classList.add("ring-4", "ring-emerald-400", "animate-found-hop");
        spawnTasteSparkles(btn);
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
  });

  return () => {
    active = false;
  };
}

export function mountGame1TasteGuess(container, api) {
  const trials = GAME1_LEVELS.flatMap((group) => shuffleArray(group));

  const frame = createOrtoGameFrame(container, {
    title: "Indovina il Sapore!",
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
        missionTitle: "Indovina il Sapore!",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = trials[idx];
    frame.setHeader({
      trialIndex: idx,
      total: trials.length,
      levelLabel: trial.level,
      prompt: trial.prompt,
      icon: "👅",
    });

    trialCleanup = mountTasteGuessTrial(frame.playArea, {
      frame,
      itemId: trial.itemId,
      targetTaste: trial.targetTaste,
      choices: trial.choices,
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
