import { shuffleArray, shuffleOptionsAvoidingRepeat } from "../../core/RandomUtils.js";
import { TEXTURES, getSpiaggiaItem, renderSpiaggiaArt, spawnBeachSparkles } from "./SpiaggiaArt.js";
import { createSpiaggiaGameFrame } from "./SpiaggiaGameKit.js";

/**
 * GIOCO 1: "COME SARÀ AL TATTO?" (8 prove esatte: L1 [3], L2 [3], L3 [2])
 * - Al centro compare un oggetto o materiale illustrato (ordine mescolato dentro ciascun livello)
 * - Sotto compaiono i pulsanti grandi delle sensazioni tattili in posizione sempre mescolata!
 */

const GAME1_LEVELS = [
  // LIVELLO 1 (3 prove, scelte tra 2 sensazioni molto contrastanti)
  [
    {
      level: "Livello 1",
      itemId: "piuma",
      targetTexture: "morbido",
      choices: ["morbido", "duro"],
      prompt: "Come sarà al tatto questa piuma?",
    },
    {
      level: "Livello 1",
      itemId: "sasso",
      targetTexture: "duro",
      choices: ["morbido", "duro"],
      prompt: "Come sarà al tatto questo sasso?",
    },
    {
      level: "Livello 1",
      itemId: "specchio",
      targetTexture: "liscio",
      choices: ["liscio", "ruvido"],
      prompt: "Come sarà al tatto lo specchio?",
    },
  ],
  // LIVELLO 2 (3 prove, scelte tra 3 sensazioni: Liscio, Ruvido, Morbido)
  [
    {
      level: "Livello 2",
      itemId: "corteccia",
      targetTexture: "ruvido",
      choices: ["liscio", "ruvido", "morbido"],
      prompt: "Come sarà al tatto la corteccia d'albero?",
    },
    {
      level: "Livello 2",
      itemId: "cotone",
      targetTexture: "morbido",
      choices: ["liscio", "ruvido", "morbido"],
      prompt: "Come sarà al tatto il batuffolo di cotone?",
    },
    {
      level: "Livello 2",
      itemId: "saponetta",
      targetTexture: "liscio",
      choices: ["liscio", "ruvido", "morbido"],
      prompt: "Come sarà al tatto la saponetta?",
    },
  ],
  // LIVELLO 3 (2 prove, scelte tra tutte e 4 le sensazioni: Liscio, Ruvido, Morbido, Duro)
  [
    {
      level: "Livello 3",
      itemId: "noce",
      targetTexture: "duro",
      choices: ["liscio", "ruvido", "morbido", "duro"],
      prompt: "Come sarà al tatto il guscio di noce?",
    },
    {
      level: "Livello 3",
      itemId: "spugna",
      targetTexture: "ruvido",
      choices: ["liscio", "ruvido", "morbido", "duro"],
      prompt: "Come sarà al tatto questa spugna?",
    },
  ],
];

/**
 * Monta una prova di riconoscimento tattile (riutilizzata anche nella Sfida Finale!).
 */
export function mountTextureGuessTrial(playArea, { frame, itemId, targetTexture, choices, onTrialComplete }) {
  const { items: shuffledChoices, targetIndex } = shuffleOptionsAvoidingRepeat(
    choices,
    targetTexture,
    typeof frame?._lastTargetIndex === "number" ? frame._lastTargetIndex : -1
  );
  if (frame) frame._lastTargetIndex = targetIndex;

  const item = getSpiaggiaItem(itemId);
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
      <!-- Card oggetto centrale -->
      <div
        data-role="object-showcase"
        class="relative flex-shrink-0 w-[25vh] h-[25vh] min-w-[120px] min-h-[120px] max-w-[196px] max-h-[196px] rounded-3xl bg-white/95 border-4 border-amber-400 shadow-2xl p-3 flex flex-col items-center justify-between"
        aria-label="${item.label}"
      >
        <div class="flex-1 w-full flex items-center justify-center min-h-0">
          ${renderSpiaggiaArt(itemId, { className: "w-4/5 h-4/5" })}
        </div>
        <span class="mt-1 text-xs sm:text-sm font-bold text-slate-800 text-center leading-tight">
          ${item.label}
        </span>
      </div>

      <!-- Pulsanti grandi delle sensazioni tattili -->
      <div class="w-full ${gridCols} flex-shrink-0 grid gap-3 sm:gap-4">
        ${shuffledChoices
          .map((texId) => {
            const t = TEXTURES[texId];
            return `
              <button
                type="button"
                data-texture-choice="${texId}"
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

  const objectCard = playArea.querySelector('[data-role="object-showcase"]');

  playArea.querySelectorAll("[data-texture-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (locked || !active) return;
      const picked = btn.dataset.textureChoice;
      if (picked === targetTexture) {
        locked = true;
        btn.classList.add("ring-4", "ring-emerald-400", "scale-105");
        objectCard.classList.add("ring-4", "ring-emerald-400", "animate-found-hop");
        spawnBeachSparkles(btn);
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

export function mountGame1TextureGuess(container, api) {
  const trials = GAME1_LEVELS.flatMap((group) => shuffleArray(group));

  const frame = createSpiaggiaGameFrame(container, {
    title: "Come Sarà al Tatto?",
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
        missionTitle: "Come Sarà al Tatto?",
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
      icon: "✋",
    });

    trialCleanup = mountTextureGuessTrial(frame.playArea, {
      frame,
      itemId: trial.itemId,
      targetTexture: trial.targetTexture,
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
