import { audioManager } from "../core/AudioManager.js";

/**
 * Crea un player video trasparente per Milo sincronizzato con AudioManager
 * (rispetta il mute globale e gestisce il ducking automatico della musica).
 */
export function createMiloVideo({
  src,
  fallbackImage = "",
  className = "",
  loop = false,
  autoplay = true,
  startDelayMs = 0,
  playOnFirstClick = false,
  mutedLoopFallback = false,
  onAutoplayBlocked = null,
  onAudioStarted = null,
  onEnded = null,
}) {
  const wrapper = document.createElement("div");
  wrapper.className = `relative flex items-end justify-center ${className}`;

  const video = document.createElement("video");
  video.src = src;
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
  video.preload = "auto";
  video.loop = loop;
  video.className = "milo-video w-full h-full object-contain";

  let fallbackEl = null;
  if (fallbackImage) {
    fallbackEl = document.createElement("img");
    fallbackEl.src = fallbackImage;
    fallbackEl.alt = "Milo";
    fallbackEl.className =
      "milo-video w-full h-full object-contain hidden animate-float pointer-events-none";
    wrapper.appendChild(fallbackEl);
  }

  wrapper.appendChild(video);

  const unregisterVideo = audioManager.registerSpeakingVideo(video);
  let destroyed = false;
  let firstClickHandler = null;
  let startTimer = null;
  let runningMutedFallback = false;

  const showFallback = () => {
    if (!fallbackEl) return;
    video.classList.add("hidden");
    fallbackEl.classList.remove("hidden");
  };

  const showVideo = () => {
    video.classList.remove("hidden");
    if (fallbackEl) fallbackEl.classList.add("hidden");
  };

  const clearStartTimer = () => {
    if (startTimer) {
      clearTimeout(startTimer);
      startTimer = null;
    }
  };

  const detachFirstClick = () => {
    if (!firstClickHandler) return;
    window.removeEventListener("pointerdown", firstClickHandler, true);
    window.removeEventListener("touchstart", firstClickHandler, true);
    window.removeEventListener("click", firstClickHandler, true);
    window.removeEventListener("keydown", firstClickHandler, true);
    firstClickHandler = null;
  };

  const tryPlay = async ({ restart = false } = {}) => {
    if (destroyed) return false;
    clearStartTimer();
    runningMutedFallback = false;
    video.loop = loop;
    video.muted = audioManager.isMuted();
    if (restart) {
      try {
        video.currentTime = 0;
      } catch {
        // ignore
      }
    }
    try {
      showVideo();
      await video.play();
      detachFirstClick();
      if (typeof onAudioStarted === "function") {
        onAudioStarted();
      }
      return true;
    } catch {
      // Autoplay con audio bloccato dal browser prima del primo gesto
      return false;
    }
  };

  const startMutedLoop = async () => {
    if (destroyed) return false;
    runningMutedFallback = true;
    video.muted = true;
    video.loop = true;
    try {
      showVideo();
      await video.play();
      return true;
    } catch {
      runningMutedFallback = false;
      if (fallbackEl) showFallback();
      return false;
    }
  };

  const attachFirstClickStart = () => {
    if (firstClickHandler || destroyed) return;
    firstClickHandler = (e) => {
      if (destroyed) return;
      // Non far ripartire Milo solo se il clic cambia scena o disattiva l'audio
      // (cliccare Full Screen o qualsiasi punto dello schermo invece avvia subito Milo con audio!)
      if (
        e?.target?.closest?.(
          '[data-action="start-adventure"], [data-hud="home"], [data-hud="map"], [data-hud="audio"]'
        )
      ) {
        detachFirstClick();
        return;
      }
      const wasMutedFallback = runningMutedFallback;
      tryPlay({ restart: true }).then((ok) => {
        if (ok) {
          detachFirstClick();
        } else if (wasMutedFallback && !destroyed) {
          startMutedLoop();
        }
      });
    };
    window.addEventListener("pointerdown", firstClickHandler, { capture: true, passive: true });
    window.addEventListener("touchstart", firstClickHandler, { capture: true, passive: true });
    window.addEventListener("click", firstClickHandler, { capture: true, passive: true });
    window.addEventListener("keydown", firstClickHandler, { capture: true, passive: true });
  };

  video.addEventListener("ended", () => {
    if (!loop && !runningMutedFallback) {
      if (typeof onEnded === "function") {
        onEnded();
      }
    }
  });

  video.addEventListener("error", () => {
    showFallback();
  });

  const kickOffAutoplay = () => {
    if (destroyed) return;
    tryPlay().then((started) => {
      if (!started && !destroyed) {
        if (typeof onAutoplayBlocked === "function") {
          onAutoplayBlocked();
        }
        if (mutedLoopFallback) {
          // Chrome ha bloccato l'audio: mostra Milo animato in loop silenzioso e attiva subito l'audio al primo tocco/clic/fullscreen!
          startMutedLoop();
          if (playOnFirstClick) attachFirstClickStart();
        } else if (playOnFirstClick) {
          if (fallbackEl) showFallback();
          attachFirstClickStart();
        }
      }
    });
  };

  if (autoplay) {
    if (startDelayMs > 0) {
      // Mostra Milo sorridente per 1s, poi avvia l'animazione video
      if (fallbackEl) showFallback();
      startTimer = setTimeout(kickOffAutoplay, startDelayMs);
    } else {
      kickOffAutoplay();
    }
  } else if (playOnFirstClick) {
    if (fallbackEl) showFallback();
    attachFirstClickStart();
  }

  const stop = () => {
    clearStartTimer();
    detachFirstClick();
    try {
      video.pause();
      video.currentTime = 0;
    } catch {
      // ignore
    }
  };

  const replay = () => {
    clearStartTimer();
    detachFirstClick();
    try {
      video.currentTime = 0;
      tryPlay();
    } catch {
      // ignore
    }
  };

  const destroy = () => {
    destroyed = true;
    clearStartTimer();
    detachFirstClick();
    stop();
    unregisterVideo();
    video.removeAttribute("src");
    video.load();
  };

  return {
    element: wrapper,
    video,
    play: tryPlay,
    replay,
    stop,
    destroy,
  };
}
