import { shuffleOptionsAvoidingRepeat } from "../../core/RandomUtils.js";
import { renderPratoArt, getPratoItem, spawnScentSparkles } from "./PratoArt.js";
import { createPratoGameFrame } from "./PratoGameKit.js";

/**
 * GIOCO 1: "IL NASINO INVESTIGATORE" (8 prove esatte: L1 Fiori [3], L2 Frutta [3], L3 Casa/Natura [2])
 * La voce narrante legge l'indizio sull'odore e il bambino sceglie tra 3 o 4 card mescolate casualmente.
 */

const GAME1_TRIALS = [
  // LIVELLO 1 – Profumi dei fiori (3 prove, 3 opzioni)
  {
    level: "Livello 1",
    icon: "🌹",
    prompt: "È un fiore rosso con i petali vellutati e un profumo dolce e intenso.",
    target: "rosa",
    options: ["rosa", "margherita", "girasole"],
  },
  {
    level: "Livello 1",
    icon: "💜",
    prompt: "Ha piccoli fiori viola e profuma di pulito e di campagna.",
    target: "lavanda",
    options: ["lavanda", "tulipano", "dente_di_leone"],
  },
  {
    level: "Livello 1",
    icon: "🌙",
    prompt: "È un fiorellino bianco dal profumo dolce che sboccia di sera.",
    target: "gelsomino",
    options: ["gelsomino", "papavero", "cactus"],
  },

  // LIVELLO 2 – Profumi della frutta (3 prove, 4 opzioni)
  {
    level: "Livello 2",
    icon: "🍓",
    prompt: "È un frutto rosso piccolo e dolce con tanti semini fuori.",
    target: "fragola",
    options: ["fragola", "limone", "pera", "banana"],
  },
  {
    level: "Livello 2",
    icon: "🍊",
    prompt: "È un agrume rotondo e arancione dal profumo fresco e succoso.",
    target: "arancia",
    options: ["arancia", "mela", "uva", "ciliegia"],
  },
  {
    level: "Livello 2",
    icon: "🍋",
    prompt: "È un frutto giallo dal profumo molto fresco e aspro.",
    target: "limone",
    options: ["limone", "pesca", "fragola", "anguria"],
  },

  // LIVELLO 3 – Profumi di casa e natura (2 prove, 4 opzioni)
  {
    level: "Livello 3",
    icon: "🌿",
    prompt: "Ha foglioline verdi dal profumo freschissimo che si usa anche nelle caramelle.",
    target: "menta",
    options: ["menta", "caffe", "pane", "rosmarino"],
  },
  {
    level: "Livello 3",
    icon: "🥖",
    prompt: "Esce caldo dal forno del panettiere e ha un profumo buonissimo.",
    target: "pane",
    options: ["pane", "sapone", "limone", "rosa"],
  },
];

/**
 * Monta una prova di indizio olfattivo (riutilizzata anche nella Sfida Finale!).
 */
export function mountDetectiveTrial(playArea, { frame, trial, onTrialComplete }) {
  const { items: shuffled, targetIndex } = shuffleOptionsAvoidingRepeat(
    trial.options,
    trial.target,
    typeof frame?._lastTargetIndex === "number" ? frame._lastTargetIndex : -1
  );
  if (frame) frame._lastTargetIndex = targetIndex;

  let locked = false;
  let active = true;

  const gridCols = shuffled.length === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4";
  const cardSize =
    shuffled.length === 3
      ? "w-[26vh] h-[26vh] min-w-[112px] min-h-[112px] max-w-[186px] max-h-[186px]"
      : "w-[24vh] h-[24vh] min-w-[104px] min-h-[104px] max-w-[172px] max-h-[172px]";

  playArea.innerHTML = `
    <div class="w-full h-full min-h-0 flex flex-col items-center justify-center px-2 py-1 overflow-hidden">
      <div class="w-full max-w-4xl grid ${gridCols} gap-3 sm:gap-5 items-center justify-items-center">
        ${shuffled
          .map(
            (id) => `
          <button
            type="button"
            data-scent-option="${id}"
            class="mission-card relative overflow-hidden ${cardSize} p-3 flex flex-col items-center justify-between"
            aria-label="${getPratoItem(id).label}"
          >
            <div data-art-wrap class="flex-1 w-full flex items-center justify-center min-h-0">
              ${renderPratoArt(id, { className: "w-4/5 h-4/5" })}
            </div>
            <span class="mt-1 text-xs sm:text-sm font-bold text-slate-800 text-center leading-tight">
              ${getPratoItem(id).label}
            </span>
          </button>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  playArea.querySelectorAll("[data-scent-option]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (locked || !active) return;
      const picked = btn.dataset.scentOption;
      if (picked === trial.target) {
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
  });

  return () => {
    active = false;
  };
}

export function mountGame1Detective(container, api) {
  const frame = createPratoGameFrame(container, {
    title: "Il Nasino Investigatore",
    totalTrials: GAME1_TRIALS.length,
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

    if (idx >= GAME1_TRIALS.length) {
      api.completeMission();
      frame.showMissionSuccess({
        missionTitle: "Il Nasino Investigatore",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = GAME1_TRIALS[idx];
    frame.setHeader({
      trialIndex: idx,
      total: GAME1_TRIALS.length,
      levelLabel: trial.level,
      prompt: trial.prompt,
      icon: trial.icon,
    });

    trialCleanup = mountDetectiveTrial(frame.playArea, {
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
