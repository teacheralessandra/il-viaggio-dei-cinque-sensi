import { ASSETS } from "../../assets.js";
import {
  shuffleArray,
  shuffleOptionsAvoidingRepeat,
  shuffleSequenceCards,
} from "../../core/RandomUtils.js";
import { renderValleArt, getValleItem, getValleSoundUrl, triggerValleItemEffect } from "./ValleArt.js";

export { shuffleArray };

export function waitMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function createValleGameFrame(rootContainer, { title, totalTrials, api }) {
  // Garantisce assenza totale di musica di sottofondo durante il gioco
  api.audioManager.stopMusic();

  rootContainer.innerHTML = `
    <div class="relative w-full h-full min-h-0 flex flex-col items-center gap-2 sm:gap-2.5 px-2 sm:px-5 pb-1 overflow-hidden">
      <!-- Barra superiore del gioco -->
      <div class="w-full max-w-5xl flex-shrink-0 flex flex-wrap items-center justify-between gap-2 z-20">
        <button
          type="button"
          data-role="back-btn"
          class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white text-sky-900 font-bold text-sm sm:text-base border-2 border-sky-400 shadow-md cursor-pointer transition-transform hover:scale-105"
        >
          <span aria-hidden="true">⬅️</span>
          <span>Valle</span>
        </button>

        <div class="flex items-center gap-2 sm:gap-3">
          <span
            data-role="level-badge"
            class="px-3.5 py-1 rounded-full bg-amber-400 text-amber-950 font-bold text-xs sm:text-sm border-2 border-white shadow"
          >
            Livello 1
          </span>
          <span
            data-role="progress-badge"
            class="px-3.5 py-1 rounded-full bg-sky-900/90 text-amber-200 font-bold text-sm sm:text-base border-2 border-sky-300 shadow"
          >
            ⭐ 1/${totalTrials}
          </span>
        </div>

        <div class="hidden sm:block w-24" aria-hidden="true"></div>
      </div>

      <!-- Barra consegna vocale (nascosta a fine missione / vittoria) -->
      <div
        data-role="prompt-wrapper"
        class="w-full max-w-4xl flex-shrink-0 flex items-center justify-center gap-2 sm:gap-3 z-20"
      >
        <div
          data-role="prompt-bar"
          class="inline-flex items-center gap-2.5 sm:gap-3 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-white/95 border-4 border-sky-300 shadow-xl text-slate-800 max-w-full"
        >
          <button
            type="button"
            data-role="speak-btn"
            class="flex-shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-b from-sky-400 to-blue-600 text-white text-lg sm:text-xl flex items-center justify-center border-2 border-white shadow-md cursor-pointer transition-transform hover:scale-110 active:scale-95"
            title="Riascolta la consegna"
            aria-label="Riascolta la consegna"
          >🔊</button>
          <span
            data-role="prompt-text"
            class="font-bold text-sm sm:text-lg md:text-xl text-sky-950 leading-snug"
          ></span>
        </div>
      </div>

      <!-- Area di gioco dinamica -->
      <div
        data-role="play-area"
        class="relative flex-1 w-full max-w-5xl min-h-0 overflow-hidden flex items-center justify-center z-10 py-1"
      ></div>

      <!-- Milo feedback flottante in basso a sinistra (felice / riflette / ascolta) -->
      <div
        data-role="milo-feedback"
        class="hidden pointer-events-none absolute left-3 sm:left-6 bottom-2 sm:bottom-4 z-40 flex flex-col items-center bg-transparent animate-scene-in"
      >
        <div
          data-role="milo-stars"
          class="hidden text-3xl sm:text-4xl drop-shadow-[0_4px_10px_rgba(251,191,36,0.9)] animate-star-pop mb-1 select-none"
          aria-hidden="true"
        >✨⭐✨</div>
        <img
          data-role="milo-img"
          src="${ASSETS.miloImmagini.felice}"
          alt="Milo"
          class="w-24 h-24 sm:w-32 sm:h-32 object-contain bg-transparent drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)] animate-float"
        />
      </div>
    </div>
  `;

  const backBtn = rootContainer.querySelector('[data-role="back-btn"]');
  const levelBadge = rootContainer.querySelector('[data-role="level-badge"]');
  const progressBadge = rootContainer.querySelector('[data-role="progress-badge"]');
  const promptWrapper = rootContainer.querySelector('[data-role="prompt-wrapper"]');
  const promptText = rootContainer.querySelector('[data-role="prompt-text"]');
  const speakBtn = rootContainer.querySelector('[data-role="speak-btn"]');
  const playArea = rootContainer.querySelector('[data-role="play-area"]');
  const miloFeedback = rootContainer.querySelector('[data-role="milo-feedback"]');
  const miloStars = rootContainer.querySelector('[data-role="milo-stars"]');
  const miloImg = rootContainer.querySelector('[data-role="milo-img"]');

  let currentSpokenPrompt = "";
  let feedbackSeq = 0;
  let audioRunId = 0;
  let destroyed = false;

  const stopSoundPlayback = () => {
    audioRunId++;
    api.audioManager.stopSfx();
  };

  backBtn.addEventListener("click", () => {
    stopSoundPlayback();
    api.speechManager.stop();
    api.audioManager.stopTransientAudio();
    api.exitToMissions();
  });

  speakBtn.addEventListener("click", () => {
    if (currentSpokenPrompt) {
      stopSoundPlayback();
      api.speechManager.speak(currentSpokenPrompt);
    }
  });

  const hidePromptBar = () => {
    promptWrapper.classList.add("hidden");
    promptText.textContent = "";
    currentSpokenPrompt = "";
  };

  const setHeader = ({ trialIndex, total = totalTrials, levelLabel, prompt, spokenPrompt = prompt }) => {
    promptWrapper.classList.remove("hidden");
    levelBadge.textContent = levelLabel || "";
    levelBadge.classList.toggle("hidden", !levelLabel);
    progressBadge.textContent = `⭐ ${trialIndex + 1}/${total}`;
    promptText.textContent = prompt;
    currentSpokenPrompt = spokenPrompt;
    if (spokenPrompt && !destroyed) {
      return api.speechManager.speak(spokenPrompt);
    }
    return Promise.resolve();
  };

  const hideMilo = () => {
    feedbackSeq++;
    miloFeedback.classList.add("hidden");
  };

  const setMiloListening = (active) => {
    if (destroyed) return;
    if (active) {
      feedbackSeq++;
      miloImg.src = ASSETS.miloImmagini.ascolta;
      miloStars.classList.add("hidden");
      miloFeedback.classList.remove("hidden");
    } else {
      miloFeedback.classList.add("hidden");
    }
  };

  const showMiloWhilePromise = async (type, audioPromise, { postDelayMs = 400, minVisibleMs = 650 } = {}) => {
    if (destroyed) return;
    const seq = ++feedbackSeq;
    miloImg.src =
      type === "correct" ? ASSETS.miloImmagini.felice : ASSETS.miloImmagini.riflette;
    miloStars.classList.toggle("hidden", type !== "correct");
    miloFeedback.classList.remove("hidden");

    const startedAt = Date.now();
    try {
      await audioPromise;
    } catch {
      // ignore
    }
    if (destroyed) return;

    const elapsed = Date.now() - startedAt;
    const extraWait = Math.max(postDelayMs, minVisibleMs - elapsed);
    await waitMs(extraWait);

    if (!destroyed && seq === feedbackSeq) {
      miloFeedback.classList.add("hidden");
    }
  };

  /**
   * Risposta corretta: ferma eventuali SFX, riproduce un audio completo da miloVoci.corretta
   * e attende onended + 400ms prima di risolvere!
   */
  const celebrateCorrect = () => {
    stopSoundPlayback();
    const voicePromise = api.audioManager.playRandomMiloVoice("corretta");
    return showMiloWhilePromise("correct", voicePromise, {
      postDelayMs: 400,
      minVisibleMs: 700,
    });
  };

  /**
   * Risposta errata: nessuna penalizzazione! Riproduce per intero un audio da miloVoci.errore
   * con Milo che riflette e invita a riascoltare e riprovare.
   */
  const encourageRetry = () => {
    stopSoundPlayback();
    const voicePromise = api.audioManager.playRandomMiloVoice("errore");
    return showMiloWhilePromise("wrong", voicePromise, {
      postDelayMs: 350,
      minVisibleMs: 750,
    });
  };

  /**
   * Riproduce una sequenza di 1 o più suoni MP3 con pausa tra un suono e l'altro,
   * animando Milo che ascolta e segnalando l'indice corrente (per lucine 1, 2, 3...).
   */
  const playSoundSequence = async (
    itemKeys,
    { pauseMs = 500, maxItemDurationMs = 0, onStep = null, onPlayingChange = null } = {}
  ) => {
    if (destroyed) return;
    const runId = ++audioRunId;
    api.speechManager.stop();
    api.audioManager.stopVoice();
    api.audioManager.stopSfx();

    setMiloListening(true);
    if (typeof onPlayingChange === "function") onPlayingChange(true);

    try {
      for (let i = 0; i < itemKeys.length; i++) {
        if (destroyed || runId !== audioRunId) break;
        if (typeof onStep === "function") onStep(i);
        const url = getValleSoundUrl(itemKeys[i]);
        if (url) {
          await api.audioManager.playSfx(url, {
            maxDurationMs: maxItemDurationMs,
            fadeOutMs: 200,
          });
        }
        if (destroyed || runId !== audioRunId) break;
        if (i < itemKeys.length - 1 && pauseMs > 0) {
          await waitMs(pauseMs);
        }
      }
    } finally {
      if (runId === audioRunId) {
        if (typeof onStep === "function") onStep(-1);
        if (typeof onPlayingChange === "function") onPlayingChange(false);
        if (!destroyed) setMiloListening(false);
      }
    }
  };

  const showMissionSuccess = ({ missionTitle, onDone }) => {
    stopSoundPlayback();
    hideMilo();
    hidePromptBar();
    levelBadge.classList.add("hidden");
    api.speechManager.stop();
    api.audioManager.playRandomMiloVoice("missione");

    playArea.innerHTML = `
      <div class="w-full h-full flex items-center justify-center p-2 overflow-hidden">
        <div class="w-full max-w-lg max-h-[85vh] rounded-3xl bg-gradient-to-b from-amber-50 to-yellow-100 border-4 border-amber-400 shadow-2xl px-5 sm:px-7 py-4 sm:py-5 text-center flex flex-col items-center justify-center gap-2 sm:gap-3 animate-scene-in overflow-hidden">
          <div class="text-4xl sm:text-5xl leading-none animate-star-pop flex-shrink-0" aria-hidden="true">⭐</div>
          <img
            src="${ASSETS.miloImmagini.felice}"
            alt="Milo felice"
            class="w-24 h-24 sm:w-32 sm:h-32 max-h-[24vh] object-contain drop-shadow-xl animate-float flex-shrink-0"
          />
          <h3 class="text-xl sm:text-2xl md:text-3xl font-bold text-sky-900 leading-tight">
            MISSIONE COMPLETATA!
          </h3>
          <p class="text-sm sm:text-base font-semibold text-amber-800 leading-snug">
            Hai conquistato la stella di "${missionTitle}"!
          </p>
          <button
            type="button"
            data-role="finish-mission-btn"
            class="btn-3d flex-shrink-0 mt-1 bg-gradient-to-b from-lime-400 to-emerald-600 text-white text-lg sm:text-xl px-7 py-2.5 animate-pulse-glow"
          >
            <span>🌟 TORNA ALLA VALLE</span>
          </button>
        </div>
      </div>
    `;

    playArea
      .querySelector('[data-role="finish-mission-btn"]')
      .addEventListener("click", () => {
        api.audioManager.stopTransientAudio();
        if (typeof onDone === "function") onDone();
      });
  };

  const destroy = () => {
    destroyed = true;
    stopSoundPlayback();
    hideMilo();
    api.speechManager.stop();
  };

  return {
    playArea,
    setHeader,
    hidePromptBar,
    celebrateCorrect,
    encourageRetry,
    playSoundSequence,
    stopSoundPlayback,
    showMissionSuccess,
    destroy,
    _lastTargetIndex: -1,
    _lastSeqFirstMatches: null,
  };
}

/**
 * Widget HTML riutilizzabile: grande pulsante animato "🔊 ASCOLTA" con onde sonore!
 */
export function renderListenButtonHtml({ label = "🔊 ASCOLTA", count = 1 } = {}) {
  const waves = [26, 40, 22, 36, 28];
  const lightsHtml =
    count > 1
      ? `
        <div data-role="seq-lights" class="flex items-center justify-center gap-2 mt-1.5">
          ${Array.from({ length: count }, (_, i) => `
            <span
              data-seq-light="${i}"
              class="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/80 text-sky-900 font-bold text-sm sm:text-base border-2 border-sky-400 shadow flex items-center justify-center transition-all duration-200"
            >${i + 1}</span>
          `).join("")}
        </div>
      `
      : "";

  return `
    <div class="flex-shrink-0 flex flex-col items-center justify-center">
      <div class="flex items-center justify-center gap-3 sm:gap-4">
        <div data-role="sound-waves-left" class="opacity-0 transition-opacity duration-200 flex items-center gap-1 h-10">
          ${waves
            .map(
              (h, i) =>
                `<span class="sound-wave-bar" style="height:${h}px; animation-delay:${(i * 0.1).toFixed(2)}s;"></span>`
            )
            .join("")}
        </div>

        <button
          type="button"
          data-role="listen-btn"
          class="btn-3d bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-600 text-white text-lg sm:text-2xl px-7 sm:px-10 py-2.5 sm:py-3.5 animate-pulse-glow"
        >
          <span>${label}</span>
        </button>

        <div data-role="sound-waves-right" class="opacity-0 transition-opacity duration-200 flex items-center gap-1 h-10">
          ${waves
            .slice()
            .reverse()
            .map(
              (h, i) =>
                `<span class="sound-wave-bar" style="height:${h}px; animation-delay:${(i * 0.1).toFixed(2)}s;"></span>`
            )
            .join("")}
        </div>
      </div>
      ${lightsHtml}
    </div>
  `;
}

/**
 * Monta una prova a scelta singola (1 suono -> scegli tra 3, 4 o 5 card illustrate).
 * Riutilizzata in Gioco 1 (L1/L2), Gioco 2, Gioco 3 e Sfida Finale!
 */
export function mountSingleSoundTrial(
  playArea,
  { frame, targetKey, optionKeys, listenLabel = "🔊 ASCOLTA", onTrialComplete }
) {
  const { items: shuffled, targetIndex } = shuffleOptionsAvoidingRepeat(
    optionKeys,
    targetKey,
    typeof frame?._lastTargetIndex === "number" ? frame._lastTargetIndex : -1
  );
  if (frame) frame._lastTargetIndex = targetIndex;
  let locked = false;
  let active = true;

  const gridCols =
    shuffled.length === 3
      ? "grid-cols-3"
      : shuffled.length === 4
        ? "grid-cols-2 sm:grid-cols-4"
        : "grid-cols-3 sm:grid-cols-5";

  const cardSize =
    shuffled.length === 5
      ? "w-[22vh] h-[22vh] min-w-[96px] min-h-[96px] max-w-[152px] max-h-[152px]"
      : "w-[24vh] h-[24vh] min-w-[104px] min-h-[104px] max-w-[172px] max-h-[172px]";

  playArea.innerHTML = `
    <div class="w-full h-full min-h-0 flex flex-col items-center justify-evenly gap-3 sm:gap-4 px-2 py-1 overflow-hidden">
      ${renderListenButtonHtml({ label: listenLabel, count: 1 })}

      <div class="w-full max-w-4xl flex-shrink-0 grid ${gridCols} gap-3 sm:gap-4 items-center justify-items-center">
        ${shuffled
          .map(
            (key) => `
          <button
            type="button"
            data-sound-option="${key}"
            class="mission-card relative overflow-hidden ${cardSize} p-2.5 sm:p-3 flex flex-col items-center justify-between"
            aria-label="${getValleItem(key).label}"
          >
            <div data-art-wrap class="flex-1 w-full flex items-center justify-center min-h-0">
              ${renderValleArt(key, { className: "w-4/5 h-4/5" })}
            </div>
            <span class="mt-1 text-xs sm:text-sm font-bold text-slate-800 text-center leading-tight">
              ${getValleItem(key).label}
            </span>
          </button>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  const listenBtn = playArea.querySelector('[data-role="listen-btn"]');
  const wavesL = playArea.querySelector('[data-role="sound-waves-left"]');
  const wavesR = playArea.querySelector('[data-role="sound-waves-right"]');

  const setWaves = (playing) => {
    wavesL?.classList.toggle("opacity-100", playing);
    wavesL?.classList.toggle("opacity-0", !playing);
    wavesR?.classList.toggle("opacity-100", playing);
    wavesR?.classList.toggle("opacity-0", !playing);
  };

  const triggerPlay = () => {
    if (!active || locked) return;
    frame.playSoundSequence([targetKey], { onPlayingChange: setWaves });
  };

  listenBtn.addEventListener("click", triggerPlay);

  playArea.querySelectorAll("[data-sound-option]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (locked || !active) return;
      const picked = btn.dataset.soundOption;
      if (picked === targetKey) {
        locked = true;
        setWaves(false);
        triggerValleItemEffect(btn, targetKey);
        frame.celebrateCorrect().then(() => {
          if (active && onTrialComplete) onTrialComplete();
        });
      } else {
        setWaves(false);
        btn.classList.remove("animate-wrong-wiggle");
        void btn.offsetWidth;
        btn.classList.add("animate-wrong-wiggle");
        frame.encourageRetry();
      }
    });
  });

  return {
    playAuto: triggerPlay,
    cleanup: () => {
      active = false;
      frame.stopSoundPlayback();
    },
  };
}

/**
 * Monta una prova di sequenza uditiva (2, 3 o 4 suoni uno dopo l'altro con lucine 1, 2, 3...
 * + slot numerati + card in ordine mescolato da toccare nell'ordine esatto!).
 * Riutilizzata in Gioco 1 (Livello 3), Gioco 4 (tutti i 3 livelli) e Sfida Finale (Prove 4 & 5)!
 */
export function mountSequenceSoundTrial(
  playArea,
  {
    frame,
    sequenceKeys,
    optionKeys = sequenceKeys,
    pauseMs = 500,
    maxItemDurationMs = 2500,
    listenLabel = "🔊 ASCOLTA LA SEQUENZA",
    onTrialComplete,
  }
) {
  const shuffledOptions = shuffleSequenceCards(
    optionKeys,
    sequenceKeys,
    frame ? frame._lastSeqFirstMatches : null
  );
  if (frame) {
    frame._lastSeqFirstMatches = shuffledOptions[0] === sequenceKeys[0];
  }

  const chosen = [];
  let locked = false;
  let active = true;

  const slotSize =
    sequenceKeys.length >= 4
      ? "w-[14vh] h-[14vh] min-w-[72px] min-h-[72px] max-w-[106px] max-h-[106px]"
      : "w-[15vh] h-[15vh] min-w-[78px] min-h-[78px] max-w-[116px] max-h-[116px]";

  const cardSize =
    shuffledOptions.length >= 4
      ? "w-[17vh] h-[17vh] min-w-[84px] min-h-[84px] max-w-[132px] max-h-[132px]"
      : "w-[18vh] h-[18vh] min-w-[90px] min-h-[90px] max-w-[142px] max-h-[142px]";

  playArea.innerHTML = `
    <div class="w-full h-full min-h-0 flex flex-col items-center justify-evenly gap-2 sm:gap-2.5 px-2 py-1 overflow-hidden">
      ${renderListenButtonHtml({ label: listenLabel, count: sequenceKeys.length })}

      <!-- Slot numerati (1, 2, 3...) -->
      <div class="flex-shrink-0 flex items-center justify-center gap-2.5 sm:gap-4">
        ${sequenceKeys
          .map(
            (_, i) => `
          <div
            data-seq-slot="${i}"
            class="relative ${slotSize} rounded-2xl bg-white/75 border-4 border-dashed border-sky-400 shadow-lg flex flex-col items-center justify-center p-1.5 transition-all"
          >
            <span class="absolute -top-2.5 -left-2.5 w-7 h-7 rounded-full bg-gradient-to-b from-amber-300 to-orange-500 text-white font-bold text-sm border-2 border-white shadow flex items-center justify-center">${i + 1}</span>
            <span data-slot-content class="text-2xl font-bold text-sky-400/70 select-none">?</span>
          </div>
        `
          )
          .join("")}
      </div>

      <!-- Card mescolate da toccare nell'ordine ascoltato -->
      <div class="flex-shrink-0 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 max-w-4xl">
        ${shuffledOptions
          .map(
            (key) => `
          <button
            type="button"
            data-seq-card="${key}"
            class="mission-card relative overflow-hidden ${cardSize} p-2 sm:p-2.5 flex flex-col items-center justify-between"
            aria-label="${getValleItem(key).label}"
          >
            <div data-art-wrap class="flex-1 w-full flex items-center justify-center min-h-0">
              ${renderValleArt(key, { className: "w-4/5 h-4/5" })}
            </div>
            <span class="mt-0.5 text-[11px] sm:text-xs font-bold text-slate-800 text-center leading-tight">
              ${getValleItem(key).label}
            </span>
          </button>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  const listenBtn = playArea.querySelector('[data-role="listen-btn"]');
  const wavesL = playArea.querySelector('[data-role="sound-waves-left"]');
  const wavesR = playArea.querySelector('[data-role="sound-waves-right"]');
  const lights = Array.from(playArea.querySelectorAll("[data-seq-light]"));
  const slots = Array.from(playArea.querySelectorAll("[data-seq-slot]"));

  const setWaves = (playing) => {
    wavesL?.classList.toggle("opacity-100", playing);
    wavesL?.classList.toggle("opacity-0", !playing);
    wavesR?.classList.toggle("opacity-100", playing);
    wavesR?.classList.toggle("opacity-0", !playing);
  };

  const highlightLight = (stepIdx) => {
    lights.forEach((el, i) => {
      const isActive = i === stepIdx;
      el.classList.toggle("bg-amber-400", isActive);
      el.classList.toggle("text-amber-950", isActive);
      el.classList.toggle("scale-125", isActive);
      el.classList.toggle("ring-4", isActive);
      el.classList.toggle("ring-yellow-200", isActive);
      el.classList.toggle("bg-white/80", !isActive);
      el.classList.toggle("text-sky-900", !isActive);
    });
  };

  const triggerPlay = () => {
    if (!active || locked) return;
    frame.playSoundSequence(sequenceKeys, {
      pauseMs,
      maxItemDurationMs,
      onStep: highlightLight,
      onPlayingChange: setWaves,
    });
  };

  listenBtn.addEventListener("click", triggerPlay);

  playArea.querySelectorAll("[data-seq-card]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (locked || !active) return;
      const key = btn.dataset.seqCard;
      if (chosen.includes(key)) return;

      const expectedIdx = chosen.length;
      const expectedKey = sequenceKeys[expectedIdx];

      if (key === expectedKey) {
        chosen.push(key);
        const slotEl = slots[expectedIdx];
        if (slotEl) {
          slotEl.classList.remove("border-dashed", "border-sky-400", "bg-white/75");
          slotEl.classList.add("border-emerald-500", "bg-emerald-50", "ring-4", "ring-emerald-300");
          const content = slotEl.querySelector("[data-slot-content]");
          if (content) {
            content.outerHTML = `<div class="w-4/5 h-4/5 animate-star-pop">${renderValleArt(key)}</div>`;
          }
        }
        btn.classList.add("opacity-35", "pointer-events-none", "scale-90");

        const allDone = chosen.length === sequenceKeys.length;
        if (allDone) {
          locked = true;
          setWaves(false);
          highlightLight(-1);
          frame.celebrateCorrect().then(() => {
            if (active && onTrialComplete) onTrialComplete();
          });
        }
      } else {
        setWaves(false);
        highlightLight(-1);
        btn.classList.remove("animate-wrong-wiggle");
        void btn.offsetWidth;
        btn.classList.add("animate-wrong-wiggle");
        frame.encourageRetry();
      }
    });
  });

  return {
    playAuto: triggerPlay,
    cleanup: () => {
      active = false;
      frame.stopSoundPlayback();
    },
  };
}
