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
      <!-- Piccolo fumetto visibile SOLO se il browser blocca l'autoplay sonoro -->
      <div
        data-role="milo-unmute-bubble"
        class="hidden absolute top-1 sm:top-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none select-none animate-float"
      >
        <div class="relative inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/95 border-4 border-amber-400 shadow-xl text-amber-950 font-bold text-xs sm:text-sm whitespace-nowrap">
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

  // Avvio immediato con audio pieno (muted = false, volume = 1.0);
  // SOLO se il browser blocca play() con audio (NotAllowedError), avvia in loop silenzioso
  // e mostra il piccolo fumetto "Cliccami! 🔊" sopra le orecchie di Milo.
  // Al primo clic/tocco ovunque sulla schermata Home (o su Milo), riavvia da capo con voce piena e nasconde il fumetto.
  const miloSlot = stage.querySelector('[data-slot="milo-home"]');
  const unmuteBubble = stage.querySelector('[data-role="milo-unmute-bubble"]');
  let lastAudioStartTs = 0;

  const hideUnmuteBubble = () => {
    unmuteBubble?.classList.add("hidden");
  };

  const showUnmuteBubble = () => {
    if (!audioManager.isMuted()) {
      unmuteBubble?.classList.remove("hidden");
    }
  };

  const miloPlayer = createMiloVideo({
    src: ASSETS.miloVideo.homeIntro,
    fallbackImage: ASSETS.miloImmagini.saluta,
    className: "w-full h-full",
    autoplay: true,
    startDelayMs: 0,
    playOnFirstClick: true,
    mutedLoopFallback: true,
    onAutoplayBlocked: () => {
      showUnmuteBubble();
    },
    onAudioStarted: () => {
      lastAudioStartTs = Date.now();
      hideUnmuteBubble();
    },
  });
  miloPlayer.video.volume = 1;
  miloSlot.appendChild(miloPlayer.element);

  // Cliccare su Milo lo fa riparlare/ripartire con audio pieno (evitando doppio riavvio sul primo clic sbloccante)
  miloSlot.addEventListener("click", () => {
    if (Date.now() - lastAudioStartTs < 350) return;
    hideUnmuteBubble();
    miloPlayer.video.muted = audioManager.isMuted();
    miloPlayer.video.volume = 1;
    miloPlayer.replay();
  });

  const startBtn = stage.querySelector('[data-action="start-adventure"]');
  startBtn.addEventListener("click", () => {
    hideUnmuteBubble();
    miloPlayer.stop();
    audioManager.playMusic(ASSETS.musiche.happyKids, { volume: 0.25, loop: true });
    router.navigate("map");
  });

  return () => {
    miloPlayer.destroy();
  };
}
