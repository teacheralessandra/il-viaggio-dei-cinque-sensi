import { ASSETS } from "../../assets.js";
import { createSpiaggiaGameFrame } from "./SpiaggiaGameKit.js";
import { mountTextureGuessTrial } from "./Game1TextureGuess.js";
import { mountBucketSortTrial } from "./Game2BucketSort.js";
import { mountBeachTowelTrial } from "./Game3BeachTowel.js";
import { mountSandTreasureTrial } from "./Game4SandTreasure.js";

/**
 * SFIDA FINALE DEL MONDO 5: "IL GRANDE ESPLORATORE DEL TATTO" (5 prove miste)
 * 1) Riconosci la consistenza della corteccia tra tutte e 4 le sensazioni (Ruvido)
 * 2) Classifica la palla da mare nei 4 secchielli della spiaggia (Liscio)
 * 3) Indovina l'oggetto nascosto sotto il telo da mare (Ananas tra 4 opzioni)
 * 4) Riconosci la consistenza del guscio di noce tra 4 opzioni (Duro)
 * 5) Caccia al Tesoro sulla Sabbia con 6 mucchietti (trova l'oggetto Morbido)
 */

const FINAL_TRIALS = [
  {
    kind: "guess",
    icon: "🪵",
    prompt: "Sfida 1: Come si sente al tatto la corteccia d'albero?",
    itemId: "corteccia",
    targetTexture: "ruvido",
    choices: ["liscio", "ruvido", "morbido", "duro"],
  },
  {
    kind: "sort",
    icon: "🪣",
    prompt: "Sfida 2: Metti la palla da mare nel secchiello giusto!",
    itemId: "palla_mare",
    targetTexture: "liscio",
    buckets: ["liscio", "ruvido", "morbido", "duro"],
  },
  {
    kind: "towel",
    icon: "🏖️",
    prompt: "Sfida 3: Ha la buccia ruvida e spinosa, ma dentro è dolce e giallo! Cosa c'è sotto il telo?",
    target: "ananas",
    options: ["ananas", "mela_liscia", "specchio", "peluche"],
  },
  {
    kind: "guess",
    icon: "🪨",
    prompt: "Sfida 4: Come si sente al tatto il guscio di noce?",
    itemId: "noce",
    targetTexture: "duro",
    choices: ["liscio", "ruvido", "morbido", "duro"],
  },
  {
    kind: "sand",
    icon: "🐚",
    prompt: "Sfida 5: Ultima prova! Scava nella sabbia e trova l'oggetto MORBIDO!",
    targetTexture: "morbido",
    items: ["piuma", "sasso", "specchio", "corteccia", "palla_mare", "noce"],
  },
];

export function mountFinalChallengeSpiaggia(container, api) {
  const frame = createSpiaggiaGameFrame(container, {
    title: "Il Grande Esploratore del Tatto",
    totalTrials: FINAL_TRIALS.length,
    api,
  });

  let idx = 0;
  let active = true;
  let trialCleanup = null;
  let partyRedirectTimer = null;

  const showGrandSpiaggiaVictory = () => {
    api.completeFinalChallenge();
    frame.hidePromptBar();
    const levelBadge = container.querySelector('[data-role="level-badge"]');
    if (levelBadge) levelBadge.classList.add("hidden");
    api.audioManager.stopTransientAudio();
    api.speechManager.stop();

    const colors = ["#fde047", "#38bdf8", "#fb7185", "#4ade80", "#fb923c", "#ffffff"];
    const confettiHtml = Array.from({ length: 40 }, (_, i) => {
      const size = 8 + (i % 4) * 3;
      return `<span class="confetti-piece" style="width:${size}px;height:${Math.round(size * 1.4)}px;left:${(i * 2.5) % 100}%;background:${colors[i % colors.length]};--dur:${(2.6 + (i % 5) * 0.5).toFixed(1)}s;--delay:${(-(i % 7) * 0.4).toFixed(2)}s;--drift:${((i % 2 ? 1 : -1) * (30 + (i % 4) * 22))}px;"></span>`;
    }).join("");

    frame.playArea.innerHTML = `
      <div class="relative w-full h-full flex items-center justify-center p-2 overflow-hidden">
        <div class="absolute inset-0 pointer-events-none overflow-hidden">${confettiHtml}</div>
        <div class="relative z-10 w-full max-w-lg sm:max-w-xl max-h-[85vh] rounded-3xl bg-gradient-to-b from-amber-50 via-yellow-50 to-sky-100 border-4 border-amber-400 shadow-2xl px-5 sm:px-7 py-4 sm:py-5 text-center flex flex-col items-center justify-center gap-2 sm:gap-2.5 animate-scene-in overflow-hidden">
          <div class="text-4xl sm:text-5xl leading-none animate-star-pop flex-shrink-0" aria-hidden="true">🏆⭐🎉</div>
          <img
            src="${ASSETS.miloImmagini.finale}"
            alt="Milo festeggia"
            class="w-24 h-24 sm:w-32 sm:h-32 max-h-[24vh] object-contain drop-shadow-xl animate-float flex-shrink-0"
          />
          <h3 class="text-xl sm:text-2xl md:text-3xl font-bold text-sky-900 leading-tight">
            IL GRANDE ESPLORATORE DEL TATTO!
          </h3>
          <p class="text-sm sm:text-base font-semibold text-amber-900 leading-snug">
            Complimenti! Hai completato tutti i cinque sensi: <strong>adesso festeggiamo!</strong>
          </p>
        </div>
      </div>
    `;

    // Nessun MP3 di Milo: la voce femminile legge esattamente la frase della card e poi avvia La Grande Festa
    const startedAt = Date.now();
    api.speechManager
      .speak("Complimenti! Hai completato tutti i cinque sensi: adesso festeggiamo!")
      .then(() => {
        if (!active) return;
        const elapsed = Date.now() - startedAt;
        const waitBeforeParty = Math.max(400, 2000 - elapsed);
        partyRedirectTimer = setTimeout(() => {
          partyRedirectTimer = null;
          if (active) {
            api.goToFinalParty();
          }
        }, waitBeforeParty);
      });
  };

  const runTrial = () => {
    if (!active) return;
    if (typeof trialCleanup === "function") {
      trialCleanup();
      trialCleanup = null;
    }

    if (idx >= FINAL_TRIALS.length) {
      showGrandSpiaggiaVictory();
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
      trialCleanup = mountTextureGuessTrial(frame.playArea, {
        frame,
        itemId: step.itemId,
        targetTexture: step.targetTexture,
        choices: step.choices,
        onTrialComplete: next,
      });
    } else if (step.kind === "sort") {
      trialCleanup = mountBucketSortTrial(frame.playArea, {
        frame,
        itemId: step.itemId,
        targetTexture: step.targetTexture,
        buckets: step.buckets,
        onTrialComplete: next,
      });
    } else if (step.kind === "towel") {
      trialCleanup = mountBeachTowelTrial(frame.playArea, {
        frame,
        target: step.target,
        options: step.options,
        onTrialComplete: next,
      });
    } else if (step.kind === "sand") {
      trialCleanup = mountSandTreasureTrial(frame.playArea, {
        frame,
        api,
        targetTexture: step.targetTexture,
        items: step.items,
        onTrialComplete: next,
      });
    }
  };

  runTrial();

  return () => {
    active = false;
    if (partyRedirectTimer) {
      clearTimeout(partyRedirectTimer);
      partyRedirectTimer = null;
    }
    if (typeof trialCleanup === "function") trialCleanup();
    frame.destroy();
  };
}
