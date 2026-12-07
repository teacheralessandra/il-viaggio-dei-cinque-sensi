import { ASSETS } from "../../assets.js";

/**
 * BoscoGameKit.js — Componenti UI, barra di progresso, audio consegna
 * e feedback animato di Milo condivisi da tutti i giochi del Bosco della Vista.
 * - Feedback vocali SEMPRE riprodotti fino alla fine (onended + 400ms) prima di cambiare prova/schermata.
 * - In caso di errore nel Bosco della Vista: voce dedicata alla vista
 *   ("Osserviamo con attenzione e riproviamo!"), MAI "Ascoltiamo con attenzione".
 * - Schermata di vittoria compatta (max-h-[85vh]) con barra consegna nascosta: zero tagli.
 */

export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Restituisce una permutazione senza punti fissi (derangement):
 * nessun elemento finisce mai nella stessa posizione dell'array di riferimento.
 */
export function derangeOrder(referenceArr) {
  const n = referenceArr.length;
  if (n <= 1) return [...referenceArr];
  if (n === 3) {
    // Le uniche 2 permutazioni di 3 elementi con 0 colonne allineate
    return Math.random() < 0.5
      ? [referenceArr[1], referenceArr[2], referenceArr[0]]
      : [referenceArr[2], referenceArr[0], referenceArr[1]];
  }
  let attempt = shuffleArray(referenceArr);
  let guard = 0;
  while (attempt.some((item, idx) => item === referenceArr[idx]) && guard < 30) {
    attempt = shuffleArray(referenceArr);
    guard++;
  }
  if (attempt.some((item, idx) => item === referenceArr[idx])) {
    return [...referenceArr.slice(1), referenceArr[0]];
  }
  return attempt;
}

function waitMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function createBoscoGameFrame(rootContainer, { title, totalTrials, api }) {
  rootContainer.innerHTML = `
    <div class="relative w-full h-full min-h-0 flex flex-col items-center gap-2 sm:gap-2.5 px-2 sm:px-5 pb-1 overflow-hidden">
      <!-- Barra superiore del gioco -->
      <div class="w-full max-w-5xl flex-shrink-0 flex flex-wrap items-center justify-between gap-2 z-20">
        <button
          type="button"
          data-role="back-btn"
          class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white text-emerald-900 font-bold text-sm sm:text-base border-2 border-emerald-400 shadow-md cursor-pointer transition-transform hover:scale-105"
        >
          <span aria-hidden="true">⬅️</span>
          <span>Bosco</span>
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
            class="px-3.5 py-1 rounded-full bg-emerald-800/90 text-amber-200 font-bold text-sm sm:text-base border-2 border-amber-300 shadow"
          >
            ⭐ 1/${totalTrials}
          </span>
        </div>

        <div class="hidden sm:block w-24" aria-hidden="true"></div>
      </div>

      <!-- Barra consegna vocale + pulsante 🔊 + eventuali icone target (nascosta a fine missione) -->
      <div
        data-role="prompt-wrapper"
        class="w-full max-w-4xl flex-shrink-0 flex items-center justify-center gap-2 sm:gap-3 z-20"
      >
        <div
          data-role="prompt-bar"
          class="inline-flex items-center gap-2.5 sm:gap-3 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-white/95 border-4 border-amber-300 shadow-xl text-slate-800 max-w-full"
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
            class="font-bold text-sm sm:text-lg md:text-xl text-emerald-950 leading-snug"
          ></span>
          <div data-role="prompt-visuals" class="flex items-center gap-1.5"></div>
        </div>
      </div>

      <!-- Area di gioco dinamica (sempre ben distanziata dalla barra consegna, zero tagli) -->
      <div
        data-role="play-area"
        class="relative flex-1 w-full max-w-5xl min-h-0 overflow-hidden flex items-center justify-center z-10 py-1"
      ></div>

      <!-- Feedback visivo neutro di Milo: solo immagine animata + stelline (nessun fumetto testuale discordante) -->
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
  const promptVisuals = rootContainer.querySelector('[data-role="prompt-visuals"]');
  const speakBtn = rootContainer.querySelector('[data-role="speak-btn"]');
  const playArea = rootContainer.querySelector('[data-role="play-area"]');
  const miloFeedback = rootContainer.querySelector('[data-role="milo-feedback"]');
  const miloStars = rootContainer.querySelector('[data-role="milo-stars"]');
  const miloImg = rootContainer.querySelector('[data-role="milo-img"]');

  let currentSpokenPrompt = "";
  let feedbackSeq = 0;
  let destroyed = false;

  backBtn.addEventListener("click", () => {
    api.speechManager.stop();
    api.audioManager.stopTransientAudio();
    api.exitToMissions();
  });

  speakBtn.addEventListener("click", () => {
    if (currentSpokenPrompt) {
      api.speechManager.speak(currentSpokenPrompt);
    }
  });

  const hidePromptBar = () => {
    promptWrapper.classList.add("hidden");
    promptText.textContent = "";
    promptVisuals.innerHTML = "";
    currentSpokenPrompt = "";
  };

  const setHeader = ({ trialIndex, total = totalTrials, levelLabel, prompt, spokenPrompt = prompt, visualsHtml = "" }) => {
    promptWrapper.classList.remove("hidden");
    levelBadge.textContent = levelLabel || "";
    levelBadge.classList.toggle("hidden", !levelLabel);
    progressBadge.textContent = `⭐ ${trialIndex + 1}/${total}`;
    promptText.textContent = prompt;
    promptVisuals.innerHTML = visualsHtml;
    currentSpokenPrompt = spokenPrompt;
    if (spokenPrompt && !destroyed) {
      api.speechManager.speak(spokenPrompt);
    }
  };

  const hideMilo = () => {
    feedbackSeq++;
    miloFeedback.classList.add("hidden");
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
   * Riproduce una voce casuale positiva di Milo e risolve SOLO dopo onended + 400ms,
   * così l'audio di Milo non viene mai tagliato a metà al cambio prova o vittoria!
   */
  const celebrateCorrect = () => {
    const voicePromise = api.audioManager.playRandomMiloVoice("corretta");
    return showMiloWhilePromise("correct", voicePromise, {
      postDelayMs: 400,
      minVisibleMs: 700,
    });
  };

  /**
   * Errore gentile nel Bosco della Vista: Milo riflette + frase dedicata alla vista
   * ("Osserviamo con attenzione e riproviamo!"), evitando qualsiasi audio con "Ascoltiamo...".
   */
  const encourageRetry = () => {
    const speechPromise = api.speechManager.speak("Osserviamo con attenzione e riproviamo!");
    return showMiloWhilePromise("wrong", speechPromise, {
      postDelayMs: 300,
      minVisibleMs: 900,
    });
  };

  const showMissionSuccess = ({ missionTitle, onDone }) => {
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
          <h3 class="text-xl sm:text-2xl md:text-3xl font-bold text-emerald-900 leading-tight">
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
            <span>🌟 TORNA AL BOSCO</span>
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
    hideMilo();
    api.speechManager.stop();
  };

  return {
    playArea,
    setHeader,
    hidePromptBar,
    celebrateCorrect,
    encourageRetry,
    showMissionSuccess,
    destroy,
  };
}
