import { ASSETS } from "../../assets.js";
import { createOrtoGameFrame } from "./OrtoGameKit.js";
import { mountTasteGuessTrial } from "./Game1TasteGuess.js";
import { mountTasteSortTrial } from "./Game2TasteSort.js";
import { mountOddOneOutTrial } from "./Game3OddOneOut.js";
import { mountTasteMemoryTrial } from "./Game4TasteMemory.js";

/**
 * SFIDA FINALE DEL MONDO 4: "IL GRANDE CHEF DEI SAPORI" (5 prove miste)
 * 1) Riconosci il sapore del radicchio tra tutti e 4 i sapori (Amaro)
 * 2) Classifica un alimento nei 4 cestini dei sapori (Olive -> Salato)
 * 3) Trova l'intruso tra 5 alimenti (4 dolci + 1 aspro: Limone)
 * 4) Riconosci il sapore del miele tra tutti e 4 i sapori (Dolce)
 * 5) Risolvi un mini-memory dei sapori da 8 carte (4 coppie)
 */

const FINAL_TRIALS = [
  {
    kind: "guess",
    icon: "🥗",
    prompt: "Sfida 1: Che sapore ha il radicchio rosso?",
    itemId: "radicchio",
    targetTaste: "amaro",
    choices: ["dolce", "salato", "aspro", "amaro"],
  },
  {
    kind: "sort",
    icon: "🫒",
    prompt: "Sfida 2: Metti le olive nel cestino del sapore giusto!",
    itemId: "olive",
    targetTaste: "salato",
    baskets: ["dolce", "salato", "aspro", "amaro"],
  },
  {
    kind: "intruder",
    icon: "🔎",
    prompt: "Sfida 3: Quattro alimenti sono dolci e uno è aspro: tocca l'intruso!",
    target: "limone",
    items: ["fragola", "banana", "miele", "torta", "limone"],
  },
  {
    kind: "guess",
    icon: "🍯",
    prompt: "Sfida 4: Che sapore ha il miele?",
    itemId: "miele",
    targetTaste: "dolce",
    choices: ["dolce", "salato", "aspro", "amaro"],
  },
  {
    kind: "memory",
    icon: "🃏",
    prompt: "Sfida 5: Ultima prova! Abbina i quattro alimenti ai loro sapori!",
    pairs: [
      { food: "fragola", taste: "dolce" },
      { food: "formaggio", taste: "salato" },
      { food: "limone", taste: "aspro" },
      { food: "radicchio", taste: "amaro" },
    ],
  },
];

export function mountFinalChallengeOrto(container, api) {
  const frame = createOrtoGameFrame(container, {
    title: "Il Grande Chef dei Sapori",
    totalTrials: FINAL_TRIALS.length,
    api,
  });

  let idx = 0;
  let active = true;
  let trialCleanup = null;

  const showGrandOrtoVictory = () => {
    api.completeFinalChallenge();
    frame.hidePromptBar();
    const levelBadge = container.querySelector('[data-role="level-badge"]');
    if (levelBadge) levelBadge.classList.add("hidden");
    api.speechManager.stop();
    api.audioManager.playRandomMiloVoice("passaggio");

    const colors = ["#4ade80", "#fde047", "#fb7185", "#38bdf8", "#f97316", "#ffffff"];
    const confettiHtml = Array.from({ length: 36 }, (_, i) => {
      const size = 8 + (i % 4) * 3;
      return `<span class="confetti-piece" style="width:${size}px;height:${Math.round(size * 1.4)}px;left:${(i * 2.8) % 100}%;background:${colors[i % colors.length]};--dur:${(2.6 + (i % 5) * 0.5).toFixed(1)}s;--delay:${(-(i % 7) * 0.4).toFixed(2)}s;--drift:${((i % 2 ? 1 : -1) * (30 + (i % 4) * 22))}px;"></span>`;
    }).join("");

    frame.playArea.innerHTML = `
      <div class="relative w-full h-full flex items-center justify-center p-2 overflow-hidden">
        <div class="absolute inset-0 pointer-events-none overflow-hidden">${confettiHtml}</div>
        <div class="relative z-10 w-full max-w-lg sm:max-w-xl max-h-[85vh] rounded-3xl bg-gradient-to-b from-amber-50 via-yellow-50 to-lime-100 border-4 border-amber-400 shadow-2xl px-5 sm:px-7 py-4 sm:py-5 text-center flex flex-col items-center justify-center gap-2 sm:gap-2.5 animate-scene-in overflow-hidden">
          <div class="text-4xl sm:text-5xl leading-none animate-star-pop flex-shrink-0" aria-hidden="true">🏆⭐👨‍🍳</div>
          <img
            src="${ASSETS.miloImmagini.finale}"
            alt="Milo festeggia"
            class="w-24 h-24 sm:w-32 sm:h-32 max-h-[24vh] object-contain drop-shadow-xl animate-float flex-shrink-0"
          />
          <h3 class="text-xl sm:text-2xl md:text-3xl font-bold text-emerald-900 leading-tight">
            IL GRANDE CHEF DEI SAPORI!
          </h3>
          <p class="text-sm sm:text-base font-semibold text-amber-900 leading-snug">
            Hai completato L'Orto dei Sapori! Ora sulla Mappa si è sbloccata <strong>La Spiaggia delle Sensazioni</strong>!
          </p>
          <button
            type="button"
            data-action="victory-to-map"
            class="btn-3d flex-shrink-0 mt-1 bg-gradient-to-b from-yellow-300 via-amber-400 to-orange-500 text-amber-950 text-lg sm:text-xl px-7 py-2.5 animate-pulse-glow"
          >
            <span>🗺️ VAI ALLA MAPPA!</span>
          </button>
        </div>
      </div>
    `;

    frame.playArea
      .querySelector('[data-action="victory-to-map"]')
      .addEventListener("click", () => {
        api.audioManager.stopTransientAudio();
        api.goToMap();
      });
  };

  const runTrial = () => {
    if (!active) return;
    if (typeof trialCleanup === "function") {
      trialCleanup();
      trialCleanup = null;
    }

    if (idx >= FINAL_TRIALS.length) {
      showGrandOrtoVictory();
      return;
    }

    const step = FINAL_TRIALS[idx];
    frame.setHeader({
      trialIndex: idx,
      total: FINAL_TRIALS.length,
      levelLabel: "🏆 Sfida Finale",
      prompt: step.prompt,
      icon: step.icon,
    });

    const next = () => {
      idx++;
      runTrial();
    };

    if (step.kind === "guess") {
      trialCleanup = mountTasteGuessTrial(frame.playArea, {
        frame,
        itemId: step.itemId,
        targetTaste: step.targetTaste,
        choices: step.choices,
        onTrialComplete: next,
      });
    } else if (step.kind === "sort") {
      trialCleanup = mountTasteSortTrial(frame.playArea, {
        frame,
        itemId: step.itemId,
        targetTaste: step.targetTaste,
        baskets: step.baskets,
        onTrialComplete: next,
      });
    } else if (step.kind === "intruder") {
      trialCleanup = mountOddOneOutTrial(frame.playArea, {
        frame,
        items: step.items,
        target: step.target,
        onTrialComplete: next,
      });
    } else if (step.kind === "memory") {
      trialCleanup = mountTasteMemoryTrial(frame.playArea, {
        frame,
        api,
        pairs: step.pairs,
        onTrialComplete: next,
      });
    }
  };

  runTrial();

  return () => {
    active = false;
    if (typeof trialCleanup === "function") trialCleanup();
    frame.destroy();
  };
}
