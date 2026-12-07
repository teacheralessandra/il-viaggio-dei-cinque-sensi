import { ASSETS } from "../../assets.js";
import {
  createValleGameFrame,
  mountSingleSoundTrial,
  mountSequenceSoundTrial,
  waitMs,
} from "./ValleGameKit.js";

/**
 * SFIDA FINALE DEL MONDO 2: "IL GRANDE ESPLORATORE DEI SUONI" (5 prove miste)
 * 1) Riconosci un verso animale (animali.elefante tra 4 opzioni)
 * 2) Identifica un suono della natura (natura.cicale tra 4 opzioni)
 * 3) Riconosci un rumore quotidiano (rumori.forbici tra 5 opzioni)
 * 4) Ricostruisci una sequenza di 2 suoni (animali.gufo -> natura.vento)
 * 5) Ricostruisci una sequenza di 3 suoni (rumori.orologio -> rumori.campanello -> animali.cane)
 */

const FINAL_TRIALS = [
  {
    type: "single",
    prompt: "Sfida 1: Ascolta bene il verso! Quale animale è?",
    target: "animali.elefante",
    options: ["animali.elefante", "animali.leone", "animali.cavallo", "animali.mucca"],
    listenLabel: "🔊 ASCOLTA",
  },
  {
    type: "single",
    prompt: "Sfida 2: Ascolta questo suono della natura! Che cos'è?",
    target: "natura.cicale",
    options: ["natura.cicale", "natura.grilli", "natura.api", "natura.vento"],
    listenLabel: "🔊 ASCOLTA",
  },
  {
    type: "single",
    prompt: "Sfida 3: Ascolta il rumore quotidiano e trovalo tra le cinque immagini!",
    target: "rumori.forbici",
    options: [
      "rumori.forbici",
      "rumori.chiavi",
      "rumori.carta",
      "rumori.orologio",
      "rumori.campanello",
    ],
    listenLabel: "🔊 ASCOLTA",
  },
  {
    type: "sequence",
    prompt: "Sfida 4: Ascolta questi due suoni e mettili nell'ordine esatto!",
    sequence: ["animali.gufo", "natura.vento"],
    listenLabel: "🔊 ASCOLTA LA SEQUENZA",
  },
  {
    type: "sequence",
    prompt: "Sfida 5: Ultima prova! Ricostruisci la sequenza di questi tre suoni!",
    sequence: ["rumori.orologio", "rumori.campanello", "animali.cane"],
    listenLabel: "🔊 ASCOLTA LA SEQUENZA",
  },
];

export function mountFinalChallengeValle(container, api) {
  const frame = createValleGameFrame(container, {
    title: "Sfida Finale dei Suoni",
    totalTrials: FINAL_TRIALS.length,
    api,
  });

  let idx = 0;
  let active = true;
  let trialSeq = 0;
  let currentTrialHandle = null;

  const showGrandValleVictory = () => {
    api.completeFinalChallenge();
    frame.stopSoundPlayback();
    frame.hidePromptBar();
    const levelBadge = container.querySelector('[data-role="level-badge"]');
    if (levelBadge) levelBadge.classList.add("hidden");
    api.speechManager.stop();
    api.audioManager.playRandomMiloVoice("passaggio");

    const colors = ["#38bdf8", "#fde047", "#4ade80", "#f472b6", "#fb923c", "#ffffff"];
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
          <h3 class="text-xl sm:text-2xl md:text-3xl font-bold text-sky-900 leading-tight">
            GRANDE ESPLORATORE DEI SUONI!
          </h3>
          <p class="text-sm sm:text-base font-semibold text-amber-900 leading-snug">
            Hai completato La Valle dei Suoni! Ora sulla Mappa si è sbloccato <strong>Il Prato dei Profumi</strong>!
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
    if (currentTrialHandle) {
      currentTrialHandle.cleanup();
      currentTrialHandle = null;
    }

    if (idx >= FINAL_TRIALS.length) {
      showGrandValleVictory();
      return;
    }

    const step = FINAL_TRIALS[idx];
    const mySeq = ++trialSeq;

    const headerPromise = frame.setHeader({
      trialIndex: idx,
      total: FINAL_TRIALS.length,
      levelLabel: "🏆 Sfida Finale",
      prompt: step.prompt,
    });

    if (step.type === "single") {
      currentTrialHandle = mountSingleSoundTrial(frame.playArea, {
        frame,
        targetKey: step.target,
        optionKeys: step.options,
        listenLabel: step.listenLabel,
        onTrialComplete: () => {
          idx++;
          runTrial();
        },
      });
    } else {
      currentTrialHandle = mountSequenceSoundTrial(frame.playArea, {
        frame,
        sequenceKeys: step.sequence,
        optionKeys: step.sequence,
        pauseMs: 500,
        maxItemDurationMs: 2500,
        listenLabel: step.listenLabel,
        onTrialComplete: () => {
          idx++;
          runTrial();
        },
      });
    }

    Promise.resolve(headerPromise)
      .then(() => waitMs(220))
      .then(() => {
        if (active && mySeq === trialSeq && currentTrialHandle) {
          currentTrialHandle.playAuto();
        }
      });
  };

  runTrial();

  return () => {
    active = false;
    trialSeq++;
    if (currentTrialHandle) currentTrialHandle.cleanup();
    frame.destroy();
  };
}
