import { ASSETS, WORLDS_CONFIG } from "../assets.js";
import { audioManager } from "../core/AudioManager.js";
import { speechManager } from "../core/SpeechManager.js";
import { storageManager } from "../core/StorageManager.js";
import { createMiloVideo } from "../components/MiloVideoPlayer.js";

/**
 * SCENA 2 – LA MAPPA INTERATTIVA
 * - Sfondo MAPPA.png in contenitore 16:9 fisso per mantenere allineati i 5 hotspot percentuali
 * - Video introduttivo di Milo (mappaIntro) in un angolo alla prima visita con pulsante salta/chiudi
 * - 5 hotspot trasparenti con bagliore coordinato, scale-105 e badge stella d'oro se completati
 * - Pulsante dorato "🎉 LA GRANDE FESTA!" quando tutti e 5 i mondi sono completati
 * - Pulsante discreto per l'insegnante per resettare i progressi salvati in localStorage
 */
export function mountMapScene(container, { router, previousRoute }) {
  // Assicura la musica allegra della mappa (non riavvia se già in riproduzione)
  audioManager.playMusic(ASSETS.musiche.happyKids, { volume: 0.25, loop: true });

  const stage = document.createElement("section");
  stage.className = "stage-fullscreen w-screen h-screen overflow-hidden animate-scene-in bg-emerald-950";
  stage.setAttribute("aria-label", "Mappa dei Cinque Sensi");

  stage.innerHTML = `
    <!-- Immagine Mappa 16:9 -->
    <img
      src="${ASSETS.sfondi.mappa}"
      alt="Mappa dei cinque mondi"
      class="absolute inset-0 w-full h-full object-fill select-none pointer-events-none"
      draggable="false"
    />

    <!-- Layer 5 Hotspot cliccabili sovrapposti ai cartelli -->
    <div data-slot="hotspots" class="absolute inset-0 z-10"></div>

    <!-- Video parlante di Milo in basso a sinistra (solo alla prima apertura dalla Home) -->
    <div
      data-slot="milo-corner"
      class="hidden absolute left-[1.5%] bottom-[4.25rem] w-[25%] max-w-[340px] h-[44%] z-30 flex items-end justify-center pointer-events-none"
    ></div>

    <!-- Pulsante dorato LA GRANDE FESTA (appare quando tutti e 5 i mondi sono completi) -->
    <div
      data-slot="party-cta"
      class="hidden absolute inset-x-0 bottom-[4.5%] z-20 flex justify-center pointer-events-none"
    >
      <button
        type="button"
        data-action="open-party"
        class="btn-3d pointer-events-auto bg-gradient-to-b from-yellow-300 via-amber-400 to-orange-500 text-amber-950 text-xl sm:text-3xl px-8 sm:px-11 py-3 sm:py-4 animate-pulse-glow"
      >
        <span aria-hidden="true">🎉</span>
        <span>LA GRANDE FESTA!</span>
      </button>
    </div>
  `;

  container.appendChild(stage);

  const hotspotsLayer = stage.querySelector('[data-slot="hotspots"]');
  const miloCorner = stage.querySelector('[data-slot="milo-corner"]');
  const partyCta = stage.querySelector('[data-slot="party-cta"]');

  let miloIntroPlayer = null;

  const closeMiloIntro = () => {
    storageManager.markMapIntroSeen();
    if (miloIntroPlayer) {
      miloIntroPlayer.destroy();
      miloIntroPlayer = null;
    }
    miloCorner.innerHTML = "";
    miloCorner.classList.add("hidden");
  };

  const showMiloIntro = () => {
    closeMiloIntro();
    miloCorner.classList.remove("hidden");

    const wrapper = document.createElement("div");
    wrapper.className = "relative w-full h-full flex items-end justify-center pointer-events-auto";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className =
      "absolute top-1 right-1 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-800 font-bold shadow-lg border-2 border-amber-400 flex items-center justify-center text-base cursor-pointer transition-transform hover:scale-110";
    closeBtn.title = "Chiudi introduzione di Milo";
    closeBtn.setAttribute("aria-label", "Salta introduzione di Milo");
    closeBtn.textContent = "✕";
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeMiloIntro();
    });

    miloIntroPlayer = createMiloVideo({
      src: ASSETS.miloVideo.mappaIntro,
      fallbackImage: ASSETS.miloImmagini.saluta,
      className: "w-full h-full",
      autoplay: true,
      playOnFirstClick: true,
      mutedLoopFallback: true,
      onEnded: () => {
        closeMiloIntro();
      },
    });

    wrapper.appendChild(miloIntroPlayer.element);
    wrapper.appendChild(closeBtn);
    miloCorner.appendChild(wrapper);
  };

  // Mostra il video introduttivo di Milo la prima volta che si entra nella Mappa dalla Home
  // oppure quando si ricomincia una nuova partita da "RIGIOCA" nella Festa Finale
  if (
    !storageManager.hasSeenMapIntro() &&
    (!previousRoute || previousRoute === "home" || previousRoute === "festa")
  ) {
    storageManager.markMapIntroSeen();
    showMiloIntro();
  }

  const renderHotspotsAndParty = () => {
    hotspotsLayer.innerHTML = "";

    WORLDS_CONFIG.forEach((world) => {
      const isUnlocked = storageManager.isWorldUnlocked(world.id);
      const isCompleted = storageManager.isWorldCompleted(world.id);
      const completedMissions = storageManager.getWorldCompletedCount(world.id);
      const prevWorldId = storageManager.getPreviousWorldId(world.id);
      const prevWorld = prevWorldId
        ? WORLDS_CONFIG.find((w) => w.id === prevWorldId)
        : null;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = isUnlocked
        ? "map-hotspot group"
        : "map-hotspot map-hotspot-locked group";
      btn.style.left = world.hotspot.left;
      btn.style.top = world.hotspot.top;
      btn.style.width = world.hotspot.width;
      btn.style.height = world.hotspot.height;
      btn.style.setProperty("--hotspot-glow", world.glowColor);
      btn.dataset.worldId = world.id;
      btn.dataset.locked = String(!isUnlocked);
      btn.setAttribute(
        "aria-label",
        isUnlocked
          ? world.title
          : `${world.title} (bloccato: completa prima ${prevWorld?.title || "il mondo precedente"})`
      );
      btn.setAttribute("aria-disabled", String(!isUnlocked));
      btn.title = isUnlocked
        ? world.title
        : `Completa prima ${prevWorld?.title || "il mondo precedente"}`;

      if (!isUnlocked) {
        btn.innerHTML = `
          <span
            data-lock-badge
            class="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 border-4 border-white shadow-[0_6px_16px_rgba(180,83,9,0.65)] flex items-center justify-center text-xl sm:text-2xl pointer-events-none"
            title="Bloccato"
            aria-label="Mondo bloccato"
          >🔒</span>
        `;
      } else {
        // Mostra la stella d'oro brillante SOLO quando l'intero mondo (4 giochi + sfida finale) è completato!
        btn.innerHTML = isCompleted
          ? `
            <span
              class="animate-star-pop absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-gradient-to-b from-yellow-200 via-yellow-400 to-amber-500 border-4 border-white shadow-[0_6px_18px_rgba(245,158,11,0.75)] flex items-center justify-center text-2xl sm:text-3xl pointer-events-none"
              title="Mondo completato!"
              aria-label="Completato"
            >⭐</span>
          `
          : "";
      }

      btn.addEventListener("click", () => {
        if (!isUnlocked) {
          const lockBadge = btn.querySelector("[data-lock-badge]");
          if (lockBadge) {
            lockBadge.classList.remove("animate-lock-shake");
            void lockBadge.offsetWidth;
            lockBadge.classList.add("animate-lock-shake");
          }
          if (prevWorld) {
            speechManager.speak(`Completa prima ${prevWorld.voiceLabel}!`);
          }
          return;
        }
        closeMiloIntro();
        speechManager.speak(world.voiceLabel);
        router.navigate(world.id);
      });

      hotspotsLayer.appendChild(btn);
    });

    // Pulsante dorato "LA GRANDE FESTA!" quando tutti e 5 i mondi sono completati
    const allDone = storageManager.areAllWorldsCompleted();
    partyCta.classList.toggle("hidden", !allDone);
  };

  const unsubscribeStorage = storageManager.subscribe(renderHotspotsAndParty);

  stage.querySelector('[data-action="open-party"]').addEventListener("click", () => {
    closeMiloIntro();
    router.navigate("festa");
  });

  return () => {
    unsubscribeStorage();
    closeMiloIntro();
  };
}
