import { ASSETS } from "../assets.js";
import { audioManager } from "../core/AudioManager.js";
import { createMiloVideo } from "../components/MiloVideoPlayer.js";

/**
 * SCENA 1 – HOME (Accoglienza)
 * - Sfondo a pieno schermo fluido (w-screen h-screen overflow-hidden, zero bande laterali)
 * - Cartello titolo grande in stile cartoon 3D dorato dentro cornice verde scuro bordata d'oro
 * - Video trasparente di Milo (ASSETS.miloVideo.homeIntro) in basso a destra:
 *   * avvio automatico all'apertura della Home; se il browser blocca l'audio automatico,
 *     sblocca e riavvia subito Milo con audio pieno al primo tocco su Milo o ovunque sullo schermo
 * - Solo il grande pulsante arancione "INIZIA L'AVVENTURA" (nessun bottone extra)
 */
export function mountHomeScene(container, { router, previousRoute }) {
  const stage = document.createElement("section");
  stage.className = "stage-fullscreen w-screen h-screen overflow-hidden animate-scene-in bg-emerald-950";
  stage.setAttribute("aria-label", "Schermata iniziale: Il Viaggio dei Cinque Sensi");

  stage.innerHTML = `
    <!-- Sfondo Home a pieno schermo -->
    <img
      src="${ASSETS.sfondi.home}"
      alt="Il Viaggio dei Cinque Sensi"
      class="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
      draggable="false"
    />

    <!-- Logo adesivo 3D PNG trasparente ufficiale del gioco centrato in alto -->
    <div class="absolute inset-x-0 top-2 sm:top-3 z-20 flex justify-center px-6 sm:px-16 bg-transparent pointer-events-none">
      <img
        src="${ASSETS.sfondi.logoHome}"
        alt="Il Viaggio dei Cinque Sensi"
        draggable="false"
        class="w-[56%] sm:w-[48%] max-w-[620px] h-auto bg-transparent object-contain drop-shadow-xl animate-float select-none pointer-events-none"
      />
    </div>

    <!-- Video trasparente di Milo in basso a destra (non copre titolo né pulsante) -->
    <div
      data-slot="milo-home"
      class="absolute right-[2%] bottom-[1%] w-[30%] max-w-[400px] h-[54%] z-20 flex items-end justify-center cursor-pointer"
      title="Ascolta Milo"
    >
      <!-- Fumetto VISIBILE DI DEFAULT sopra le orecchie di Milo finché non parte davvero l'audio -->
      <div
        data-role="milo-unmute-bubble"
        class="block opacity-100 absolute top-0 sm:top-1 left-1/2 -translate-x-1/2 z-40 pointer-events-none select-none animate-bounce"
      >
        <div class="relative inline-flex items-center gap-1.5 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white border-4 border-amber-400 shadow-[0_8px_22px_rgba(15,23,42,0.38)] text-amber-950 font-bold text-sm sm:text-base whitespace-nowrap">
          <span>Cliccami!</span>
          <span aria-hidden="true">🔊</span>
          <!-- Codina del fumetto verso le orecchie di Milo -->
          <span
            class="absolute left-1/2 -translate-x-1/2 -bottom-2.5 w-3.5 h-3.5 bg-white border-r-4 border-b-4 border-amber-400 rotate-45"
            aria-hidden="true"
          ></span>
        </div>
      </div>
    </div>

    <!-- Unico pulsante centrale arancione grande e animato -->
    <div class="absolute inset-x-0 bottom-[8%] z-20 flex justify-center px-4">
      <button
        type="button"
        data-action="start-adventure"
        class="btn-3d bg-gradient-to-b from-amber-300 via-orange-400 to-orange-500 text-white text-xl sm:text-3xl md:text-4xl px-8 sm:px-12 py-3.5 sm:py-5 animate-pulse-glow"
      >
        <span
          class="inline-flex items-center justify-center w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white text-orange-500 shadow-inner text-lg sm:text-2xl pl-1"
          aria-hidden="true"
        >▶</span>
        <span class="drop-shadow-md tracking-wide">INIZIA L'AVVENTURA</span>
      </button>
    </div>
  `;

  container.appendChild(stage);

  // Fumetto "Cliccami! 🔊" visibile di default all'apertura della Home:
  // si nasconde SOLO se dopo 300ms risulta con certezza (!video.paused && !video.muted && video.volume > 0)
  // oppure al primo clic/tocco ovunque sulla pagina Home (escluso il pulsante mute HUD).
  const miloSlot = stage.querySelector('[data-slot="milo-home"]');
  const unmuteBubble = stage.querySelector('[data-role="milo-unmute-bubble"]');
  let firstGestureUnlocked = false;
  let lastManualUnlockTs = 0;

  const hideUnmuteBubble = () => {
    if (!unmuteBubble) return;
    unmuteBubble.classList.remove("block", "opacity-100");
    unmuteBubble.classList.add("hidden");
  };

  if (audioManager.isMuted()) {
    hideUnmuteBubble();
  }

  const miloPlayer = createMiloVideo({
    src: ASSETS.miloVideo.homeIntro,
    fallbackImage: ASSETS.miloImmagini.saluta,
    className: "w-full h-full",
    autoplay: true,
    startDelayMs: 0,
    playOnFirstClick: false,
    mutedLoopFallback: true,
  });
  miloPlayer.video.volume = 1;
  miloSlot.appendChild(miloPlayer.element);

  const startMiloWithSound = () => {
    const v = miloPlayer.video;
    hideUnmuteBubble();
    if (audioManager.isMuted()) return;
    v.loop = false;
    v.muted = false;
    v.volume = 1;
    miloPlayer.play({ restart: true });
  };

  const detachFirstHomeGesture = () => {
    document.removeEventListener("pointerdown", onFirstHomeGesture, true);
    document.removeEventListener("touchstart", onFirstHomeGesture, true);
    document.removeEventListener("click", onFirstHomeGesture, true);
  };

  const onFirstHomeGesture = (e) => {
    if (firstGestureUnlocked) {
      detachFirstHomeGesture();
      return;
    }
    // Esclude il pulsante mute nell'HUD (e la navigazione diretta)
    if (e?.target?.closest?.('[data-hud="audio"]')) {
      return;
    }
    if (e?.target?.closest?.('[data-action="start-adventure"], [data-hud="home"], [data-hud="map"]')) {
      firstGestureUnlocked = true;
      detachFirstHomeGesture();
      hideUnmuteBubble();
      return;
    }
    firstGestureUnlocked = true;
    lastManualUnlockTs = Date.now();
    detachFirstHomeGesture();
    startMiloWithSound();
  };

  document.addEventListener("pointerdown", onFirstHomeGesture, { capture: true, passive: true });
  document.addEventListener("touchstart", onFirstHomeGesture, { capture: true, passive: true });
  document.addEventListener("click", onFirstHomeGesture, { capture: true, passive: true });

  // Verifica reale a 300ms: nasconde il fumetto SOLO se l'audio di Milo è effettivamente partito
  const autoplayCheckTimer = setTimeout(() => {
    const v = miloPlayer.video;
    if (!v.paused && !v.muted && v.volume > 0 && !audioManager.isMuted()) {
      firstGestureUnlocked = true;
      detachFirstHomeGesture();
      hideUnmuteBubble();
    }
  }, 300);

  // Cliccare su Milo in seguito lo fa riparlare da capo con audio pieno
  miloSlot.addEventListener("click", () => {
    if (Date.now() - lastManualUnlockTs < 350) return;
    firstGestureUnlocked = true;
    detachFirstHomeGesture();
    startMiloWithSound();
  });

  const startBtn = stage.querySelector('[data-action="start-adventure"]');
  startBtn.addEventListener("click", () => {
    clearTimeout(autoplayCheckTimer);
    detachFirstHomeGesture();
    hideUnmuteBubble();
    miloPlayer.stop();
    audioManager.playMusic(ASSETS.musiche.happyKids, { volume: 0.25, loop: true });
    router.navigate("map");
  });

  return () => {
    clearTimeout(autoplayCheckTimer);
    detachFirstHomeGesture();
    miloPlayer.destroy();
  };
}
