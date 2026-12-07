import { renderForestArt, getForestItem } from "./ForestArt.js";
import { createBoscoGameFrame, shuffleArray } from "./BoscoGameKit.js";

/**
 * GIOCO 3: "OCCHIO ALL'INTRUSO!" (8 prove esatte)
 * - Livello 1 (3 prove da 4 immagini)
 * - Livello 2 (3 prove da 5 immagini)
 * - Livello 3 (2 prove da 6 immagini)
 */

const GAME3_TRIALS = [
  // LIVELLO 1 (4 immagini)
  {
    level: "Livello 1",
    prompt: "Quale immagine NON appartiene al gruppo? Tocca l'intruso!",
    items: ["squirrel", "rabbit", "fox", "mushroom"],
    intruder: "mushroom",
    reason: "Il fungo non è un animale!",
  },
  {
    level: "Livello 1",
    prompt: "Osserva bene: qual è l'intruso tra questi?",
    items: ["rose", "daisy", "tulip", "hedgehog"],
    intruder: "hedgehog",
    reason: "Il riccio non è un fiore!",
  },
  {
    level: "Livello 1",
    prompt: "Trova l'unico intruso che non si mangia!",
    items: ["apple", "pear", "strawberry", "boots"],
    intruder: "boots",
    reason: "Gli stivaletti non sono frutti!",
  },

  // LIVELLO 2 (5 immagini)
  {
    level: "Livello 2",
    prompt: "Quale non è un frutto secco del bosco? Tocca l'intruso!",
    items: ["chestnut", "walnut", "acorn", "pinecone", "carrot"],
    intruder: "carrot",
    reason: "La carota cresce nell'orto!",
  },
  {
    level: "Livello 2",
    prompt: "Uno di questi piccoli amici non vola! Trova l'intruso!",
    items: ["butterfly_orange", "bee", "ladybug", "dragonfly", "snail"],
    intruder: "snail",
    reason: "La lumaca non ha le ali!",
  },
  {
    level: "Livello 2",
    prompt: "Guarda bene tutte le foglie: qual è l'intruso?",
    items: ["leaf_green", "leaf_yellow", "leaf_red", "leaf_orange", "flower_blue"],
    intruder: "flower_blue",
    reason: "Il fiore blu non è una foglia!",
  },

  // LIVELLO 3 (6 immagini)
  {
    level: "Livello 3",
    prompt: "Solo uno di questi animali non sa volare! Qual è l'intruso?",
    items: ["owl", "eagle", "butterfly_orange", "bee", "bat", "bear"],
    intruder: "bear",
    reason: "L'orso non ha le ali!",
  },
  {
    level: "Livello 3",
    prompt: "Quale oggetto non è nato nella natura del bosco? Trova l'intruso!",
    items: ["stone", "log", "mushroom", "pinecone", "leaf_green", "watering_can"],
    intruder: "watering_can",
    reason: "L'annaffiatoio è un oggetto costruito dall'uomo!",
  },
];

export function mountIntruderTrial(playArea, { trial, onCorrect, onWrong, onTrialComplete }) {
  const shuffled = shuffleArray(trial.items);
  let locked = false;

  const gridCols =
    shuffled.length === 4
      ? "grid-cols-2 sm:grid-cols-4"
      : shuffled.length === 5
        ? "grid-cols-3 sm:grid-cols-5"
        : "grid-cols-3 sm:grid-cols-3";

  const cardSizeClass =
    shuffled.length === 6
      ? "w-[22vh] h-[22vh] min-w-[100px] min-h-[100px] max-w-[164px] max-h-[164px]"
      : "w-[24vh] h-[24vh] min-w-[104px] min-h-[104px] max-w-[176px] max-h-[176px]";

  playArea.innerHTML = `
    <div class="w-full h-full min-h-0 flex flex-col items-center justify-center px-2 py-1 overflow-hidden">
      <div class="w-full max-w-4xl grid ${gridCols} gap-3 sm:gap-4 items-center justify-items-center">
        ${shuffled
          .map(
            (id) => `
          <button
            type="button"
            data-intruder-card="${id}"
            class="mission-card ${cardSizeClass} p-2.5 sm:p-3.5 flex flex-col items-center justify-between"
            aria-label="${getForestItem(id).label}"
          >
            <div class="flex-1 w-full flex items-center justify-center min-h-0">
              ${renderForestArt(id, { className: "w-4/5 h-4/5" })}
            </div>
            <span class="mt-1 text-xs sm:text-sm font-bold text-slate-700 text-center leading-tight">
              ${getForestItem(id).label}
            </span>
          </button>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  playArea.querySelectorAll("[data-intruder-card]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (locked) return;
      const picked = btn.dataset.intruderCard;
      if (picked === trial.intruder) {
        locked = true;
        btn.classList.add("ring-4", "ring-emerald-400", "bg-emerald-50", "animate-found-hop");
        const feedbackPromise = onCorrect ? onCorrect(trial.reason) : null;
        Promise.resolve(feedbackPromise).then(() => {
          if (onTrialComplete) onTrialComplete();
        });
      } else {
        btn.classList.remove("animate-wrong-wiggle");
        void btn.offsetWidth;
        btn.classList.add("animate-wrong-wiggle");
        if (onWrong) onWrong();
      }
    });
  });
}

export function mountGame3Intruder(container, api) {
  const frame = createBoscoGameFrame(container, {
    title: "Occhio all'Intruso!",
    totalTrials: GAME3_TRIALS.length,
    api,
  });

  let idx = 0;
  let active = true;

  const runTrial = () => {
    if (!active) return;
    if (idx >= GAME3_TRIALS.length) {
      api.completeMission();
      frame.showMissionSuccess({
        missionTitle: "Occhio all'Intruso!",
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
    });

    mountIntruderTrial(frame.playArea, {
      trial,
      onCorrect: () => frame.celebrateCorrect(),
      onWrong: () => frame.encourageRetry(),
      onTrialComplete: () => {
        idx++;
        runTrial();
      },
    });
  };

  runTrial();

  return () => {
    active = false;
    frame.destroy();
  };
}
