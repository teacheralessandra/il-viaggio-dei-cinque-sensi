import { ASSETS } from "../../assets.js";
import { createBoscoGameFrame } from "./BoscoGameKit.js";
import { mountExplorerTrial } from "./Game1Explorer.js";
import { mountSingleShadowTrial, mountMultiShadowTrial } from "./Game2Shadows.js";
import { mountIntruderTrial } from "./Game3Intruder.js";
import { mountMysteryTrial, generateDynamicMysteryTrial } from "./Game4Mystery.js";

/**
 * SFIDA FINALE DEL MONDO 1: "IL GRANDE ESPLORATORE DELLA VISTA" (5 prove miste)
 * 1) Trova 2 elementi nascosti nel bosco
 * 2) Abbina 3 sagome agli animali
 * 3) Trova l'intruso tra 6 immagini
 * 4) Scopri chi si è spostato dopo il sipario magico di foglie (cambio netto di posizione)
 * 5) Trova l'ombra esatta tra 4 sagome molto simili
 */

const FINAL_TRIALS = [
  // Prova 1: Trova 2 elementi nascosti
  {
    kind: "explorer",
    prompt: "Sfida 1: Trova la ghianda e la coccinella nel bosco!",
    trial: {
      targets: ["acorn", "ladybug"],
      items: [
        { id: "acorn", x: 24, y: 78, size: 58 },
        { id: "ladybug", x: 78, y: 66, size: 60 },
        { id: "pinecone", x: 48, y: 80, size: 58 },
        { id: "chestnut", x: 64, y: 82, size: 56 },
        { id: "flower_red", x: 16, y: 72, size: 62 },
        { id: "mushroom", x: 86, y: 76, size: 64 },
        { id: "butterfly_orange", x: 40, y: 28, size: 66 },
        { id: "leaf_green", x: 70, y: 44, size: 58 },
      ],
    },
  },

  // Prova 2: Abbina 3 sagome agli animali
  {
    kind: "multi-shadow",
    prompt: "Sfida 2: Abbina tutti e tre gli animali alla loro ombra!",
    pairs: ["fox", "owl", "rabbit"],
  },

  // Prova 3: Trova l'intruso tra 6 immagini
  {
    kind: "intruder",
    prompt: "Sfida 3: Trova l'unico intruso tra queste sei immagini!",
    trial: {
      items: ["apple", "pear", "strawberry", "chestnut", "acorn", "boots"],
      intruder: "boots",
    },
  },

  // Prova 4: Scopri chi si è spostato dopo il sipario magico (posizioni casuali dinamiche + 10s di osservazione!)
  {
    kind: "mystery",
    itemIds: ["butterfly_orange", "owl", "squirrel", "flower_red", "hedgehog"],
    size: 78,
  },

  // Prova 5: Trova l'ombra esatta tra 4 sagome molto simili (4 foglie!)
  {
    kind: "similar-shadows",
    prompt: "Sfida 5: Osserva bene la foglia d'acero e trova la sua ombra esatta!",
    target: "maple_leaf",
    options: ["maple_leaf", "oak_leaf", "birch_leaf", "clover_leaf"],
  },
];

export function mountFinalChallengeBosco(container, api) {
  const frame = createBoscoGameFrame(container, {
    title: "Sfida Finale della Vista",
    totalTrials: FINAL_TRIALS.length,
    api,
  });

  let idx = 0;
  let active = true;
  let trialCleanup = null;

  const showGrandBoscoVictory = () => {
    api.completeFinalChallenge();
    frame.hidePromptBar();
    const levelBadge = container.querySelector('[data-role="level-badge"]');
    if (levelBadge) levelBadge.classList.add("hidden");
    api.speechManager.stop();
    api.audioManager.playRandomMiloVoice("passaggio");

    const colors = ["#fde047", "#4ade80", "#fb923c", "#38bdf8", "#f472b6", "#ffffff"];
    const confettiHtml = Array.from({ length: 36 }, (_, i) => {
      const size = 8 + (i % 4) * 3;
      return `<span class="confetti-piece" style="width:${size}px;height:${Math.round(size * 1.4)}px;left:${(i * 2.8) % 100}%;background:${colors[i % colors.length]};--dur:${(2.6 + (i % 5) * 0.5).toFixed(1)}s;--delay:${(-(i % 7) * 0.4).toFixed(2)}s;--drift:${((i % 2 ? 1 : -1) * (30 + (i % 4) * 22))}px;"></span>`;
    }).join("");

    frame.playArea.innerHTML = `
      <div class="relative w-full h-full flex items-center justify-center p-2 overflow-hidden">
        <div class="absolute inset-0 pointer-events-none overflow-hidden">${confettiHtml}</div>
        <div class="relative z-10 w-full max-w-lg sm:max-w-xl max-h-[85vh] rounded-3xl bg-gradient-to-b from-amber-50 via-yellow-50 to-amber-100 border-4 border-amber-400 shadow-2xl px-5 sm:px-7 py-4 sm:py-5 text-center flex flex-col items-center justify-center gap-2 sm:gap-2.5 animate-scene-in overflow-hidden">
          <div class="text-4xl sm:text-5xl leading-none animate-star-pop flex-shrink-0" aria-hidden="true">🏆⭐🏆</div>
          <img
            src="${ASSETS.miloImmagini.finale}"
            alt="Milo festeggia"
            class="w-24 h-24 sm:w-32 sm:h-32 max-h-[24vh] object-contain drop-shadow-xl animate-float flex-shrink-0"
          />
          <h3 class="text-xl sm:text-2xl md:text-3xl font-bold text-emerald-900 leading-tight">
            GRANDE ESPLORATORE DELLA VISTA!
          </h3>
          <p class="text-sm sm:text-base font-semibold text-amber-900 leading-snug">
            Hai completato Il Bosco della Vista! Ora sulla Mappa si è sbloccata <strong>La Valle dei Suoni</strong>!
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
      showGrandBoscoVictory();
      return;
    }

    const step = FINAL_TRIALS[idx];

    if (step.kind === "explorer") {
      let visualsCache = "";
      mountExplorerTrial(frame.playArea, {
        trial: step.trial,
        onUpdateVisuals: (html) => {
          visualsCache = html;
          const slot = container.querySelector('[data-role="prompt-visuals"]');
          if (slot) slot.innerHTML = html;
        },
        onCorrectItem: () => frame.celebrateCorrect(),
        onWrongItem: () => frame.encourageRetry(),
        onTrialComplete: () => {
          idx++;
          runTrial();
        },
      });
      frame.setHeader({
        trialIndex: idx,
        total: FINAL_TRIALS.length,
        levelLabel: "🏆 Sfida Finale",
        prompt: step.prompt,
        visualsHtml: visualsCache,
      });
    } else if (step.kind === "multi-shadow") {
      frame.setHeader({
        trialIndex: idx,
        total: FINAL_TRIALS.length,
        levelLabel: "🏆 Sfida Finale",
        prompt: step.prompt,
      });
      mountMultiShadowTrial(frame.playArea, {
        pairs: step.pairs,
        onCorrectPair: () => frame.celebrateCorrect(),
        onWrong: () => frame.encourageRetry(),
        onTrialComplete: () => {
          idx++;
          runTrial();
        },
      });
    } else if (step.kind === "intruder") {
      frame.setHeader({
        trialIndex: idx,
        total: FINAL_TRIALS.length,
        levelLabel: "🏆 Sfida Finale",
        prompt: step.prompt,
      });
      mountIntruderTrial(frame.playArea, {
        trial: step.trial,
        onCorrect: () => frame.celebrateCorrect(),
        onWrong: () => frame.encourageRetry(),
        onTrialComplete: () => {
          idx++;
          runTrial();
        },
      });
    } else if (step.kind === "mystery") {
      const dynamicTrial = generateDynamicMysteryTrial({
        level: "🏆 Sfida Finale",
        itemIds: step.itemIds,
        size: step.size || 78,
      });
      trialCleanup = mountMysteryTrial(frame.playArea, {
        trial: dynamicTrial,
        onPhasePrompt: (prompt, spokenPrompt) => {
          frame.setHeader({
            trialIndex: idx,
            total: FINAL_TRIALS.length,
            levelLabel: "🏆 Sfida Finale",
            prompt: `Sfida 4: ${prompt}`,
            spokenPrompt,
          });
        },
        onCorrect: () => frame.celebrateCorrect(),
        onWrong: () => frame.encourageRetry(),
        onTrialComplete: () => {
          idx++;
          runTrial();
        },
      });
    } else if (step.kind === "similar-shadows") {
      frame.setHeader({
        trialIndex: idx,
        total: FINAL_TRIALS.length,
        levelLabel: "🏆 Sfida Finale",
        prompt: step.prompt,
      });
      mountSingleShadowTrial(frame.playArea, {
        target: step.target,
        options: step.options,
        reverseSimilarShadows: true,
        onCorrect: () => frame.celebrateCorrect(),
        onWrong: () => frame.encourageRetry(),
        onTrialComplete: () => {
          idx++;
          runTrial();
        },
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
