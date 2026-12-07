import { shuffleArray, shuffleOptionsAvoidingRepeat } from "../../core/RandomUtils.js";
import { getOrtoItem, renderOrtoArt, spawnTasteSparkles } from "./OrtoArt.js";
import { createOrtoGameFrame } from "./OrtoGameKit.js";

/**
 * GIOCO 3: "TROVA L'INTRUSO NELL'ORTO!" (8 prove esatte: L1 [3], L2 [3], L3 [2])
 * Discriminazione gustativa: il bambino osserva 4 o 5 alimenti in posizione sempre mescolata
 * e tocca l'unico alimento che ha un sapore diverso da tutti gli altri!
 */

const GAME3_LEVELS = [
  // LIVELLO 1 (3 prove con 4 alimenti)
  [
    {
      level: "Livello 1",
      prompt: "Tre alimenti sono dolci e uno ha un sapore diverso: tocca l'intruso!",
      target: "limone",
      items: ["fragola", "banana", "mela", "limone"],
    },
    {
      level: "Livello 1",
      prompt: "Tre alimenti sono salati e uno ha un sapore diverso: trova l'intruso!",
      target: "torta",
      items: ["patatine", "salatini", "olive", "torta"],
    },
    {
      level: "Livello 1",
      prompt: "Tre alimenti sono dolci e uno ha un sapore diverso: scopri l'intruso!",
      target: "formaggio",
      items: ["miele", "biscotti", "gelato", "formaggio"],
    },
  ],
  // LIVELLO 2 (3 prove con 5 alimenti)
  [
    {
      level: "Livello 2",
      prompt: "Quattro alimenti sono aspri e uno ha un sapore diverso: tocca l'intruso!",
      target: "miele",
      items: ["limone", "lime", "pompelmo", "kiwi", "miele"],
    },
    {
      level: "Livello 2",
      prompt: "Quattro alimenti sono salati e uno ha un sapore diverso: trova l'intruso!",
      target: "fragola",
      items: ["salatini", "patatine", "pane_salato", "olive", "fragola"],
    },
    {
      level: "Livello 2",
      prompt: "Quattro alimenti sono dolci e uno ha un sapore diverso: scopri l'intruso!",
      target: "caffe",
      items: ["cioccolatino", "caramella", "torta", "banana", "caffe"],
    },
  ],
  // LIVELLO 3 (2 prove con 5 alimenti)
  [
    {
      level: "Livello 3",
      prompt: "Quattro alimenti sono amari e uno ha un sapore diverso: tocca l'intruso!",
      target: "caramella",
      items: ["caffe", "cacao_amaro", "radicchio", "cicoria", "caramella"],
    },
    {
      level: "Livello 3",
      prompt: "Quattro alimenti sono aspri e uno ha un sapore diverso: trova l'intruso!",
      target: "patatine",
      items: ["limone", "aceto", "ribes", "pompelmo", "patatine"],
    },
  ],
];

/**
 * Monta una prova "Trova l'intruso" con posizioni mescolate (riutilizzata anche nella Sfida Finale!).
 */
export function mountOddOneOutTrial(playArea, { frame, items, target, onTrialComplete }) {
  const { items: shuffled, targetIndex } = shuffleOptionsAvoidingRepeat(
    items,
    target,
    typeof frame?._lastTargetIndex === "number" ? frame._lastTargetIndex : -1
  );
  if (frame) frame._lastTargetIndex = targetIndex;

  let locked = false;
  let active = true;

  const isFive = shuffled.length >= 5;
  const gridCols = isFive ? "grid-cols-5" : "grid-cols-2 sm:grid-cols-4";
  const gridGap = isFive ? "gap-2.5 sm:gap-3.5 md:gap-4" : "gap-3 sm:gap-5";
  const cardSize = isFive
    ? "w-[min(17.5vw,24vh)] h-[min(17.5vw,24vh)] min-w-[88px] min-h-[88px] max-w-[168px] max-h-[168px]"
    : "w-[min(21vw,26vh)] h-[min(21vw,26vh)] min-w-[104px] min-h-[104px] max-w-[184px] max-h-[184px]";

  playArea.innerHTML = `
    <div class="w-full h-full min-h-0 flex flex-col items-center justify-center px-2 py-1 overflow-hidden">
      <div class="grid ${gridCols} ${gridGap} items-center justify-items-center">
        ${shuffled
          .map((id) => {
            const item = getOrtoItem(id);
            return `
              <button
                type="button"
                data-intruder-option="${id}"
                data-is-intruder="${id === target}"
                class="mission-card relative overflow-hidden ${cardSize} p-2.5 sm:p-3 flex flex-col items-center justify-between"
                aria-label="${item.label}"
              >
                <div class="flex-1 w-full flex items-center justify-center min-h-0">
                  ${renderOrtoArt(id, { className: "w-4/5 h-4/5" })}
                </div>
                <span class="mt-1 text-[11px] sm:text-xs md:text-sm font-bold text-slate-800 text-center leading-tight">
                  ${item.label}
                </span>
              </button>
            `;
          })
          .join("")}
      </div>
    </div>
  `;

  playArea.querySelectorAll("[data-intruder-option]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (locked || !active) return;
      const picked = btn.dataset.intruderOption;
      if (picked === target) {
        locked = true;
        btn.classList.add("ring-4", "ring-emerald-400", "bg-emerald-50", "animate-found-hop");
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

export function mountGame3OddOneOut(container, api) {
  const trials = GAME3_LEVELS.flatMap((group) => shuffleArray(group));

  const frame = createOrtoGameFrame(container, {
    title: "Trova l'Intruso nell'Orto!",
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
        missionTitle: "Trova l'Intruso nell'Orto!",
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
      icon: "🔎",
    });

    trialCleanup = mountOddOneOutTrial(frame.playArea, {
      frame,
      items: trial.items,
      target: trial.target,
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
