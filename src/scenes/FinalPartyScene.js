import { ASSETS } from "../assets.js";
import { audioManager } from "../core/AudioManager.js";
import { storageManager } from "../core/StorageManager.js";
import { createMiloVideo } from "../components/MiloVideoPlayer.js";

const CONFETTI_COLORS = [
  "#fde047",
  "#fb7185",
  "#38bdf8",
  "#4ade80",
  "#c084fc",
  "#fb923c",
  "#ffffff",
];

/**
 * SCENA FINALE – LA GRANDE FESTA
 * - Sfondo ufficiale a pieno schermo ASSETS.sfondi.festa (object-cover, senza bande laterali)
 * - Titolo 3D ad alto contrasto in pillola festosa (senza i 5 simboli tondi sotto)
 * - Coriandoli colorati animati CSS/JS
 * - Musica festosa ASSETS.musiche.festaFinale morbida (0.16) mentre Milo parla,
 *   con salita dolce fino a 0.55 al termine del video (onEnded)
 * - Video celebrativo ASSETS.miloVideo.festaFinale al centro sul prato verde
 * - Pulsanti RIGIOCA / HOME / RIASCOLTA MILO
 */
export function mountFinalPartyScene(container, { router }) {
  // Avvia la musica festosa morbida (0.16) mentre Milo parla
  audioManager.playMusic(ASSETS.musiche.festaFinale, {
    volume: 0.16,
    duckedVolume: 0.16,
    loop: true,
  });

  let volumeFadeInterval = null;
  const clearVolumeFade = () => {
    if (volumeFadeInterval) {
      clearInterval(volumeFadeInterval);
      volumeFadeInterval = null;
    }
  };

  const setLowSpeechVolume = () => {
    clearVolumeFade();
    audioManager.bgmBaseVolume = 0.16;
    audioManager.bgmDuckedVolume = 0.16;
    audioManager._updateBgmVolume();
  };

  const swellPartyMusic = (targetVolume = 0.55, durationMs = 1200) => {
    clearVolumeFade();
    const startVolume = 0.16;
    const steps = 24;
    const stepMs = Math.max(20, Math.round(durationMs / steps));
    let currentStep = 0;

    volumeFadeInterval = setInterval(() => {
      currentStep++;
      const progress = Math.min(1, currentStep / steps);
      const nextVol = startVolume + (targetVolume - startVolume) * progress;
      audioManager.bgmBaseVolume = nextVol;
      audioManager._updateBgmVolume();
      if (progress >= 1) {
        clearVolumeFade();
      }
    }, stepMs);
  };

  const stage = document.createElement("section");
  stage.className = "stage-fullscreen w-screen h-screen overflow-hidden bg-sky-300 animate-scene-in";
  stage.setAttribute("aria-label", "La Grande Festa Finale");

  stage.innerHTML = `
    <!-- Sfondo ufficiale a pieno schermo (zero bande laterali) -->
    <img
      src="${ASSETS.sfondi.festa}"
      alt="La Grande Festa dei Cinque Sensi"
      draggable="false"
      class="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
    />

    <!-- Leggera sfumatura superiore/inferiore per la leggibilità -->
    <div class="absolute inset-0 bg-gradient-to-b from-slate-950/15 via-transparent to-slate-950/25 pointer-events-none"></div>

    <!-- Layer coriandoli animati -->
    <div data-slot="confetti" class="absolute inset-0 overflow-hidden pointer-events-none z-10"></div>

    <!-- Contenuto principale -->
    <div class="relative z-20 w-full h-full flex flex-col items-center justify-between pt-16 sm:pt-20 pb-4 sm:pb-5 px-4">
      <!-- Titolo celebrativo in elegante badge/pillola 3D ad alto contrasto -->
      <div
        class="inline-flex items-center justify-center px-7 sm:px-11 py-2.5 sm:py-3.5 rounded-full bg-gradient-to-r from-orange-500 via-pink-500 to-fuchsia-600 border-4 border-amber-300 shadow-[0_8px_0_rgba(124,45,18,0.45),0_16px_30px_rgba(0,0,0,0.38)]"
      >
        <h1 class="text-2xl sm:text-4xl md:text-5xl font-bold text-white drop-shadow-[0_3px_0_rgba(124,45,18,0.8)] tracking-wide text-center leading-tight">
          🎉 LA GRANDE FESTA! 🎉
        </h1>
      </div>

      <!-- Video celebrativo di Milo posizionato al centro sul prato verde -->
      <div
        data-slot="milo-party"
        class="relative flex-1 w-full flex items-end justify-center min-h-0 pb-1 sm:pb-2"
      ></div>

      <!-- Pulsanti RIGIOCA (Mappa / Home) + Riascolta Milo (appare al termine del video) -->
      <div class="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
        <button
          type="button"
          data-action="replay-milo"
          class="hidden btn-3d bg-gradient-to-b from-fuchsia-400 to-purple-600 text-white text-base sm:text-xl px-5 sm:px-7 py-3 sm:py-3.5"
          title="Riascolta Milo"
        >
          <span aria-hidden="true">🔁</span>
          <span>RIASCOLTA MILO</span>
        </button>

        <button
          type="button"
          data-action="replay-map"
          class="btn-3d bg-gradient-to-b from-yellow-300 to-amber-500 text-amber-950 text-xl sm:text-3xl px-8 sm:px-10 py-3 sm:py-3.5 animate-pulse-glow"
        >
          <span aria-hidden="true">🗺️</span>
          <span>RIGIOCA</span>
        </button>

        <button
          type="button"
          data-action="go-home"
          class="btn-3d bg-gradient-to-b from-sky-400 to-blue-600 text-white text-lg sm:text-2xl px-6 sm:px-8 py-3 sm:py-3.5"
        >
          <span aria-hidden="true">🏠</span>
          <span>HOME</span>
        </button>
      </div>
    </div>
  `;

  container.appendChild(stage);

  // Genera 48 coriandoli colorati animati
  const confettiLayer = stage.querySelector('[data-slot="confetti"]');
  for (let i = 0; i < 48; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    const size = 8 + Math.random() * 10;
    piece.style.width = `${size}px`;
    piece.style.height = `${size * (Math.random() > 0.5 ? 1.5 : 0.9)}px`;
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    piece.style.setProperty("--dur", `${3.2 + Math.random() * 3.2}s`);
    piece.style.setProperty("--delay", `${-Math.random() * 5}s`);
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 140}px`);
    confettiLayer.appendChild(piece);
  }

  // Video celebrativo di Milo al centro: riprodotto per intero fino all'evento ended (nessun timer)
  const miloSlot = stage.querySelector('[data-slot="milo-party"]');
  const replayMiloBtn = stage.querySelector('[data-action="replay-milo"]');
  const miloPlayer = createMiloVideo({
    src: ASSETS.miloVideo.festaFinale,
    fallbackImage: ASSETS.miloImmagini.finale,
    className: "h-full max-h-[56vh] aspect-square",
    autoplay: true,
    loop: false,
    playOnFirstClick: true,
    onEnded: () => {
      replayMiloBtn?.classList.remove("hidden");
      // Alza dolcemente il volume della musica festosa fino a 0.55
      swellPartyMusic(0.55, 1200);
    },
  });
  miloSlot.appendChild(miloPlayer.element);

  replayMiloBtn?.addEventListener("click", () => {
    replayMiloBtn.classList.add("hidden");
    setLowSpeechVolume();
    miloPlayer.replay();
  });

  stage.querySelector('[data-action="replay-map"]').addEventListener("click", () => {
    storageManager.resetProgress();
    router.navigate("map");
  });

  stage.querySelector('[data-action="go-home"]').addEventListener("click", () => {
    router.navigate("home");
  });

  return () => {
    clearVolumeFade();
    miloPlayer.destroy();
  };
}
