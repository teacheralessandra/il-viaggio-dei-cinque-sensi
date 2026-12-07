import { ASSETS } from "../../assets.js";
import { createPratoGameFrame } from "./PratoGameKit.js";
import { mountDetectiveTrial } from "./Game1Detective.js";
import { mountSmellSortTrial } from "./Game2SmellSort.js";
import { mountScentSourceTrial } from "./Game3ScentSource.js";
import { mountMemoryTrial } from "./Game4Memory.js";

/**
 * SFIDA FINALE DEL MONDO 3: "IL GRANDE NASO INVESTIGATORE" (5 prove miste)
 * 1) Riconosci un fiore attraverso un indizio (Gelsomino tra 4 opzioni)
 * 2) Associa un frutto al suo profumo (Fragola tra 4 opzioni)
 * 3) Classifica un odore (Calzini sporchi -> Odori Sgradevoli)
 * 4) Individua la fonte del profumo di menta in una scena con 6 elementi
 * 5) Risolvi un mini-memory da 4 coppie (8 carte: Rosa, Limone, Pane caldo, Lavanda)
 */

const FINAL_TRIALS = [
  {
    kind: "detective",
    icon: "🌙",
    prompt: "Sfida 1: È un fiorellino bianco dal profumo dolce che sboccia di sera!",
    trial: {
      target: "gelsomino",
      options: ["gelsomino", "rosa", "margherita", "papavero"],
    },
  },
  {
    kind: "detective",
    icon: "🍓",
    prompt: "Sfida 2: È un frutto rosso piccolo e dolce con tanti semini fuori!",
    trial: {
      target: "fragola",
      options: ["fragola", "arancia", "limone", "pera"],
    },
  },
  {
    kind: "sort",
    icon: "👃",
    prompt: "Sfida 3: Calzini sporchi — profumo piacevole o odore sgradevole?",
    itemId: "calzini_sporchi",
    category: "unpleasant",
  },
  {
    kind: "scene",
    icon: "🌿",
    prompt: "Sfida 4: Sento il profumo fresco delle foglioline di menta! Toccale!",
    trial: {
      scene: "meadow",
      target: "menta",
      items: ["menta", "sasso", "erba", "fungo", "farfalla", "margherita"],
    },
  },
  {
    kind: "memory",
    icon: "🃏",
    prompt: "Sfida 5: Ultima prova! Trova le quattro coppie di profumi uguali!",
    pairs: [
      { pairId: "rosa", a: "rosa", b: "rosa" },
      { pairId: "limone", a: "limone", b: "limone" },
      { pairId: "pane", a: "pane", b: "pane" },
      { pairId: "lavanda", a: "lavanda", b: "lavanda" },
    ],
  },
];

export function mountFinalChallengePrato(container, api) {
  const frame = createPratoGameFrame(container, {
    title: "Sfida Finale dei Profumi",
    totalTrials: FINAL_TRIALS.length,
    api,
  });

  let idx = 0;
  let active = true;
  let trialCleanup = null;

  const showGrandPratoVictory = () => {
    api.completeFinalChallenge();
    frame.hidePromptBar();
    const levelBadge = container.querySelector('[data-role="level-badge"]');
    if (levelBadge) levelBadge.classList.add("hidden");
    api.speechManager.stop();
    api.audioManager.playRandomMiloVoice("passaggio");

    const colors = ["#e879f9", "#fde047", "#4ade80", "#fb7185", "#38bdf8", "#ffffff"];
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
          <h3 class="text-xl sm:text-2xl md:text-3xl font-bold text-purple-900 leading-tight">
            GRANDE NASO INVESTIGATORE!
          </h3>
          <p class="text-sm sm:text-base font-semibold text-amber-900 leading-snug">
            Hai completato Il Prato dei Profumi! Ora sulla Mappa si è sbloccato <strong>L'Orto dei Sapori</strong>!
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
      showGrandPratoVictory();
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

    if (step.kind === "detective") {
      trialCleanup = mountDetectiveTrial(frame.playArea, {
        frame,
        trial: step.trial,
        onTrialComplete: next,
      });
    } else if (step.kind === "sort") {
      trialCleanup = mountSmellSortTrial(frame.playArea, {
        frame,
        itemId: step.itemId,
        category: step.category,
        onTrialComplete: next,
      });
    } else if (step.kind === "scene") {
      trialCleanup = mountScentSourceTrial(frame.playArea, {
        frame,
        trial: step.trial,
        onTrialComplete: next,
      });
    } else if (step.kind === "memory") {
      trialCleanup = mountMemoryTrial(frame.playArea, {
        frame,
        api,
        pairs: step.pairs,
        isAssociation: false,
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
