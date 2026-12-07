import { audioManager } from "../core/AudioManager.js";
import { speechManager } from "../core/SpeechManager.js";
import { storageManager } from "../core/StorageManager.js";
import { createMiloVideo } from "./MiloVideoPlayer.js";

/**
 * WorldShell: contenitore modulare condiviso da tutti e 5 i mondi.
 * Gestisce:
 * 1) Sfondo dedicato a pieno schermo (immagine ufficiale object-cover, senza bande laterali)
 * 2) Introduzione automatica di Milo con pulsante compatto "GIOCA" e "Salta"
 * 3) Pannello con 4 missioni (segnaposto pronti per essere sostituiti dai giochi reali)
 * 4) Integrazione automatica con localStorage, audioManager e speechManager
 */
export function mountWorldShell(container, context, { config, missions, finalChallenge = null }) {
  const { router } = context;

  const playWorldMusic = () => {
    if (config.music) {
      audioManager.playMusic(config.music, {
        volume: typeof config.musicVolume === "number" ? config.musicVolume : 0.25,
        duckedVolume: typeof config.musicDuckedVolume === "number" ? config.musicDuckedVolume : 0.09,
        loop: true,
      });
    } else {
      audioManager.stopMusic();
    }
  };

  playWorldMusic();

  const stage = document.createElement("section");
  stage.className = "stage-fullscreen w-screen h-screen overflow-hidden animate-scene-in bg-slate-900";
  stage.setAttribute("aria-label", config.title);

  // 1. Sfondo a pieno schermo (immagini ufficiali per tutti i 5 mondi, zero bande laterali)
  const bgLayer = document.createElement("div");
  bgLayer.className = "absolute inset-0 w-full h-full overflow-hidden";

  if (config.background.type === "custom" && typeof config.background.render === "function") {
    bgLayer.appendChild(config.background.render());
  } else if (config.background.type === "video") {
    const bgVideo = document.createElement("video");
    bgVideo.src = config.background.src;
    bgVideo.autoplay = true;
    bgVideo.loop = true;
    bgVideo.muted = true;
    bgVideo.playsInline = true;
    bgVideo.setAttribute("muted", "");
    bgVideo.setAttribute("autoplay", "");
    bgVideo.setAttribute("loop", "");
    bgVideo.setAttribute("playsinline", "");
    bgVideo.className = "w-full h-full object-cover";
    bgLayer.appendChild(bgVideo);
    bgVideo.play().catch(() => {});
  } else {
    const bgImg = document.createElement("img");
    bgImg.src = config.background.src;
    bgImg.alt = config.title;
    bgImg.draggable = false;
    bgImg.className = "w-full h-full object-cover select-none pointer-events-none";
    bgLayer.appendChild(bgImg);
  }

  // Leggero velo scuro solo nella vista hub missioni per massima leggibilità
  const backdropTint = document.createElement("div");
  backdropTint.className =
    "absolute inset-0 bg-slate-950/20 transition-opacity duration-300 pointer-events-none";

  stage.appendChild(bgLayer);
  stage.appendChild(backdropTint);

  // Contenitore dinamico per Intro / Hub Missioni / Gioco attivo
  const contentLayer = document.createElement("div");
  contentLayer.setAttribute("data-role", "world-content");
  contentLayer.className = "relative z-10 w-full h-full flex flex-col items-center justify-center p-4 sm:p-6";
  stage.appendChild(contentLayer);

  container.appendChild(stage);

  let activeMiloPlayer = null;
  let activeGameCleanup = null;
  let unsubscribeStorage = null;

  const cleanupCurrentView = () => {
    if (activeMiloPlayer) {
      activeMiloPlayer.destroy();
      activeMiloPlayer = null;
    }
    if (typeof activeGameCleanup === "function") {
      activeGameCleanup();
      activeGameCleanup = null;
    }
    if (typeof unsubscribeStorage === "function") {
      unsubscribeStorage();
      unsubscribeStorage = null;
    }
  };

  /**
   * Fase 1: Introduzione di Milo con pulsante compatto "GIOCA" e "Salta"
   */
  const renderIntro = () => {
    cleanupCurrentView();
    if (config.hubMusicOnly) {
      audioManager.stopMusic();
    } else {
      playWorldMusic();
    }
    backdropTint.classList.remove("bg-slate-950/40", "bg-slate-950/35", "bg-slate-950/20", "bg-slate-950/15", "bg-slate-950/5");
    backdropTint.classList.add("bg-slate-950/15");

    contentLayer.innerHTML = `
      <div data-role="world-intro" class="w-full h-full flex flex-col items-center justify-between pt-20 sm:pt-24 pb-5 px-4">
        <!-- Titolo compatto del mondo (ben staccato dal bordo superiore e dalle icone HUD agli angoli) -->
        <div
          class="inline-flex items-center gap-3 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-gradient-to-r ${config.theme.badgeBg} border-4 border-white/90 shadow-xl"
        >
          <span class="text-2xl sm:text-4xl" aria-hidden="true">${config.senseIcon}</span>
          <h1 class="text-xl sm:text-3xl font-bold tracking-wide text-white drop-shadow">
            ${config.title.toUpperCase()}
          </h1>
        </div>

        <!-- Area centrale per Milo trasparente -->
        <div
          data-slot="milo-intro"
          class="relative flex-1 w-full flex items-end justify-center min-h-0 my-2"
        ></div>

        <!-- Pulsante compatto GIOCA + Salta intro -->
        <div class="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            data-action="play-world"
            class="btn-3d bg-gradient-to-b from-lime-400 to-emerald-600 text-white text-xl sm:text-3xl px-8 sm:px-11 py-3 sm:py-4 animate-pulse-glow"
          >
            <span aria-hidden="true">▶</span>
            <span>GIOCA</span>
          </button>

          <button
            type="button"
            data-action="skip-intro"
            class="hud-btn bg-white/85 text-slate-800"
            title="Salta introduzione"
            aria-label="Salta introduzione"
          >
            <span aria-hidden="true">⏭️</span>
          </button>
        </div>
      </div>
    `;

    const miloSlot = contentLayer.querySelector('[data-slot="milo-intro"]');
    activeMiloPlayer = createMiloVideo({
      src: config.introVideo,
      fallbackImage: config.miloAvatar,
      className: "h-full max-h-[56vh] aspect-square",
      autoplay: true,
      playOnFirstClick: true,
      onEnded: () => {
        // Quando Milo finisce l'intro, passa automaticamente al pannello missioni
        renderMissionHub();
      },
    });
    miloSlot.appendChild(activeMiloPlayer.element);

    const enterHub = () => {
      audioManager.stopTransientAudio();
      renderMissionHub();
    };

    contentLayer.querySelector('[data-action="play-world"]').addEventListener("click", enterHub);
    contentLayer.querySelector('[data-action="skip-intro"]').addEventListener("click", enterHub);
  };

  /**
   * Fase 2: Pannello temporaneo con 4 segnaposto modulari per le missioni
   */
  const renderMissionHub = () => {
    cleanupCurrentView();
    if (config.introMusicOnly || !config.music) {
      audioManager.stopMusic();
    } else {
      playWorldMusic();
    }
    backdropTint.classList.remove("bg-slate-950/40", "bg-slate-950/35", "bg-slate-950/20", "bg-slate-950/15", "bg-slate-950/5");
    backdropTint.classList.add("bg-slate-950/35");

    const drawHub = () => {
      const completedFlags = storageManager.getWorldMissions(config.id);
      const completedCount = completedFlags.filter(Boolean).length;
      const allMissionsDone = storageManager.areAllMissionsCompleted(config.id);
      const worldDone = storageManager.isWorldCompleted(config.id);

      contentLayer.innerHTML = `
        <div data-role="world-hub" class="w-full h-full flex flex-col items-center justify-between pt-20 sm:pt-24 pb-4 px-4 sm:px-8">
          <!-- Intestazione compatta con progresso stelle e pulsante rivedi Milo -->
          <div data-role="hub-header" class="w-full max-w-4xl flex items-center justify-between gap-3">
            <div
              class="inline-flex items-center gap-2.5 sm:gap-3 px-5 py-2 rounded-full bg-gradient-to-r ${config.theme.badgeBg} border-4 border-white/90 shadow-lg"
            >
              <span class="text-2xl sm:text-3xl" aria-hidden="true">${config.senseIcon}</span>
              <h2 class="text-lg sm:text-2xl font-bold text-white drop-shadow">
                ${config.title.toUpperCase()}
              </h2>
            </div>

            <div class="flex items-center gap-2.5">
              <!-- Contatore stelle visivo -->
              <div
                class="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/90 border-4 border-yellow-300 shadow-lg text-amber-600 font-bold text-lg sm:text-xl"
                aria-label="Missioni completate: ${completedCount} su 4"
              >
                <span aria-hidden="true">⭐</span>
                <span>${completedCount}/4</span>
              </div>

              <!-- Rivedi intro di Milo -->
              <button
                type="button"
                data-action="replay-intro"
                class="hud-btn bg-white/95 p-1 overflow-hidden"
                title="Ascolta di nuovo Milo"
                aria-label="Ascolta di nuovo Milo"
              >
                <img
                  src="${config.miloAvatar}"
                  alt="Milo"
                  class="w-full h-full object-contain"
                />
              </button>
            </div>
          </div>

          <!-- Griglia 4 missioni -->
          <div data-role="mission-grid" class="w-full max-w-4xl grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5 my-auto py-3">
            ${missions
              .map((mission, idx) => {
                const isDone = completedFlags[idx];
                return `
                  <button
                    type="button"
                    data-mission-index="${idx}"
                    class="mission-card group flex flex-col items-center justify-between p-4 sm:p-5 text-slate-800 aspect-[4/4.4] ${
                      isDone ? "ring-4 ring-yellow-300 bg-amber-50/95" : ""
                    }"
                    aria-label="Missione ${idx + 1}: ${mission.title}"
                  >
                    <div class="w-full flex items-center justify-between">
                      <span
                        class="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-lg sm:text-xl text-white bg-gradient-to-b ${config.theme.badgeBg} shadow"
                      >
                        ${idx + 1}
                      </span>
                      <span class="text-2xl sm:text-3xl ${isDone ? "animate-star-pop" : "opacity-30 grayscale"}">
                        ⭐
                      </span>
                    </div>

                    <div class="text-5xl sm:text-6xl my-1 transition-transform duration-200 group-hover:scale-110">
                      ${mission.icon}
                    </div>

                    <div class="w-full text-center">
                      <div class="text-sm sm:text-base font-bold text-slate-800 leading-tight">
                        ${mission.title}
                      </div>
                      <div class="mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        isDone
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-200/90 text-slate-600"
                      }">
                        ${isDone ? "✔ FATTA" : mission.game ? "▶ GIOCA" : "🧩 IN ARRIVO"}
                      </div>
                    </div>
                  </button>
                `;
              })
              .join("")}
          </div>

          <!-- Footer: Sfida Finale dorata sbloccata SOLO quando tutte e 4 le missioni sono complete -->
          <div data-role="hub-footer" class="min-h-16 flex flex-wrap items-center justify-center gap-3">
            ${
              finalChallenge && allMissionsDone
                ? `
                  <button
                    type="button"
                    data-action="start-final-challenge"
                    class="btn-3d bg-gradient-to-b from-yellow-300 via-amber-400 to-orange-500 text-amber-950 text-base sm:text-xl md:text-2xl px-6 sm:px-9 py-2.5 sm:py-3 animate-pulse-glow"
                  >
                    <span>${finalChallenge.buttonLabel || "🏆 SFIDA FINALE"}</span>
                  </button>
                  ${
                    worldDone
                      ? `
                        <button
                          type="button"
                          data-action="back-to-map"
                          class="btn-3d bg-gradient-to-b from-emerald-400 to-green-600 text-white text-sm sm:text-lg px-5 py-2.5"
                        >
                          <span>🗺️ MAPPA</span>
                        </button>
                      `
                      : ""
                  }
                `
                : worldDone
                  ? `
                    <button
                      type="button"
                      data-action="back-to-map"
                      class="btn-3d bg-gradient-to-b from-yellow-300 to-amber-500 text-amber-950 text-lg sm:text-2xl px-7 py-2.5 animate-pulse-glow"
                    >
                      <span aria-hidden="true">🌟</span>
                      <span>MONDO COMPLETATO! TORNA ALLA MAPPA</span>
                    </button>
                  `
                  : `
                    <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/55 backdrop-blur-sm border border-white/25 text-white/95 text-xs sm:text-sm font-semibold">
                      <span aria-hidden="true">🔒</span>
                      <span>Completa tutte e 4 le missioni per sbloccare la Sfida Finale!</span>
                    </div>
                  `
            }
          </div>
        </div>
      `;

      contentLayer
        .querySelector('[data-action="replay-intro"]')
        ?.addEventListener("click", renderIntro);

      contentLayer
        .querySelector('[data-action="start-final-challenge"]')
        ?.addEventListener("click", () => {
          if (finalChallenge && typeof finalChallenge.game === "function") {
            mountFinalChallenge();
          }
        });

      contentLayer
        .querySelector('[data-action="back-to-map"]')
        ?.addEventListener("click", () => {
          audioManager.playRandomMiloVoice("passaggio");
          router.navigate("map");
        });

      contentLayer.querySelectorAll("[data-mission-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-mission-index"));
          const mission = missions[idx];
          if (!mission) return;

          // Se nei prossimi step il gioco reale è presente, montalo
          if (typeof mission.game === "function") {
            mountMissionGame(idx, mission);
            return;
          }

          // Comportamento segnaposto temporaneo: feedback vocale + toggle stato completamento
          const nowDone = storageManager.toggleMissionCompleted(config.id, idx);
          if (nowDone) {
            audioManager.playRandomMiloVoice("corretta");
          } else {
            speechManager.speak(`Missione ${idx + 1}: ${mission.title}`);
          }
        });
      });
    };

    unsubscribeStorage = storageManager.subscribe(drawHub);
  };

  /**
   * Hook pronto per i prossimi prompt: monta un mini-gioco reale dentro il mondo.
   */
  const mountMissionGame = (missionIndex, mission) => {
    cleanupCurrentView();
    if (config.silenceMusicDuringGames) {
      audioManager.stopMusic();
    }
    contentLayer.innerHTML = "";

    const gameWrapper = document.createElement("div");
    gameWrapper.setAttribute("data-role", "world-game-wrap");
    gameWrapper.className = "w-full h-full pt-16 sm:pt-20 pb-2 sm:pb-3 px-3 sm:px-4 flex flex-col min-h-0 overflow-hidden";
    contentLayer.appendChild(gameWrapper);

    const api = {
      worldConfig: config,
      missionIndex,
      audioManager,
      speechManager,
      storageManager,
      completeMission: () => {
        storageManager.setMissionCompleted(config.id, missionIndex, true, {
          completeWorldWithoutFinal: !finalChallenge,
        });
      },
      completeFinalChallenge: () => {
        storageManager.setFinalChallengeCompleted(config.id, true);
      },
      exitToMissions: () => renderMissionHub(),
      goToMap: () => router.navigate("map"),
      goToFinalParty: () => router.navigate("festa"),
    };

    activeGameCleanup = mission.game(gameWrapper, api) || null;
  };

  const mountFinalChallenge = () => {
    if (!finalChallenge || typeof finalChallenge.game !== "function") return;
    cleanupCurrentView();
    if (config.silenceMusicDuringGames) {
      audioManager.stopMusic();
    }
    contentLayer.innerHTML = "";

    const gameWrapper = document.createElement("div");
    gameWrapper.setAttribute("data-role", "world-game-wrap");
    gameWrapper.className = "w-full h-full pt-16 sm:pt-20 pb-2 sm:pb-3 px-3 sm:px-4 flex flex-col min-h-0 overflow-hidden";
    contentLayer.appendChild(gameWrapper);

    const api = {
      worldConfig: config,
      missionIndex: -1,
      audioManager,
      speechManager,
      storageManager,
      completeMission: () => {},
      completeFinalChallenge: () => {
        storageManager.setFinalChallengeCompleted(config.id, true);
      },
      exitToMissions: () => renderMissionHub(),
      goToMap: () => router.navigate("map"),
      goToFinalParty: () => router.navigate("festa"),
    };

    activeGameCleanup = finalChallenge.game(gameWrapper, api) || null;
  };

  renderIntro();

  return () => {
    cleanupCurrentView();
  };
}
