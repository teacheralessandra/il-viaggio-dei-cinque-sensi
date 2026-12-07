import { audioManager } from "../core/AudioManager.js";

/**
 * HUD Superiore diviso agli angoli dello schermo (centro completamente libero):
 * - In alto a SINISTRA: 🏠 Home | 🗺️ Mappa (nascosto nella schermata Home)
 * - In alto a DESTRA:   🔊/🔇 Audio | ⛶ Full Screen (sempre visibile, anche in Home)
 */
export class Hud {
  constructor(rootElement, router) {
    this.rootElement = rootElement;
    this.router = router;
    this.leftGroup = null;
    this.rightGroup = null;
    this.audioBtn = null;
    this.fullscreenBtn = null;
    this.mapBtn = null;

    this._onFullscreenChange = this._onFullscreenChange.bind(this);
    this._render();
    this._bindEvents();
  }

  _render() {
    this.rootElement.innerHTML = `
      <!-- Angolo in alto a SINISTRA: Home + Mappa -->
      <nav
        data-hud-group="left"
        class="hud-pill pointer-events-auto flex items-center gap-2 sm:gap-3 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full transition-opacity duration-200"
        aria-label="Navigazione Home e Mappa"
      >
        <button
          type="button"
          data-hud="home"
          class="hud-btn bg-gradient-to-b from-amber-300 to-orange-500 text-white"
          title="Home"
          aria-label="Torna alla Home"
        >
          <span aria-hidden="true">🏠</span>
        </button>

        <button
          type="button"
          data-hud="map"
          class="hud-btn bg-gradient-to-b from-emerald-300 to-green-600 text-white"
          title="Mappa"
          aria-label="Torna alla Mappa dei 5 mondi"
        >
          <span aria-hidden="true">🗺️</span>
        </button>
      </nav>

      <!-- Angolo in alto a DESTRA: Audio + Full Screen -->
      <div
        data-hud-group="right"
        class="hud-pill ml-auto pointer-events-auto flex items-center gap-2 sm:gap-3 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full"
        aria-label="Controlli Audio e Schermo intero"
      >
        <button
          type="button"
          data-hud="audio"
          class="hud-btn bg-gradient-to-b from-sky-300 to-blue-600 text-white"
          title="Attiva o disattiva audio"
          aria-label="Attiva o disattiva audio"
        >
          <span aria-hidden="true">🔊</span>
        </button>

        <button
          type="button"
          data-hud="fullscreen"
          class="hud-btn bg-gradient-to-b from-fuchsia-400 to-purple-600 text-white"
          title="Schermo intero"
          aria-label="Attiva o disattiva schermo intero"
        >
          <span aria-hidden="true">⛶</span>
        </button>
      </div>
    `;

    this.leftGroup = this.rootElement.querySelector('[data-hud-group="left"]');
    this.rightGroup = this.rootElement.querySelector('[data-hud-group="right"]');
    this.homeBtn = this.rootElement.querySelector('[data-hud="home"]');
    this.mapBtn = this.rootElement.querySelector('[data-hud="map"]');
    this.audioBtn = this.rootElement.querySelector('[data-hud="audio"]');
    this.fullscreenBtn = this.rootElement.querySelector('[data-hud="fullscreen"]');
  }

  _bindEvents() {
    this.homeBtn.addEventListener("click", () => {
      this.router.navigate("home");
    });

    this.mapBtn.addEventListener("click", () => {
      if (this.router.getCurrentRoute() !== "map") {
        this.router.navigate("map");
      }
    });

    this.audioBtn.addEventListener("click", () => {
      audioManager.toggleMute();
    });

    this.fullscreenBtn.addEventListener("click", () => {
      this._toggleFullscreen();
    });

    audioManager.subscribe(({ muted }) => {
      this._syncAudioIcon(muted);
    });

    document.addEventListener("fullscreenchange", this._onFullscreenChange);
    document.addEventListener("webkitfullscreenchange", this._onFullscreenChange);
  }

  setRoute(routeName) {
    const isHome = routeName === "home";
    // Nella Home mostra solo Audio + Full Screen in alto a destra; altrove mostra entrambi gli angoli
    this.rootElement.classList.remove("hidden");
    if (this.leftGroup) {
      this.leftGroup.classList.toggle("hidden", isHome);
    }

    if (this.mapBtn) {
      const isMap = routeName === "map";
      this.mapBtn.classList.toggle("ring-4", isMap);
      this.mapBtn.classList.toggle("ring-yellow-300", isMap);
    }
  }

  _syncAudioIcon(muted) {
    if (!this.audioBtn) return;
    const icon = this.audioBtn.querySelector("span");
    icon.textContent = muted ? "🔇" : "🔊";
    this.audioBtn.classList.toggle("from-rose-400", muted);
    this.audioBtn.classList.toggle("to-red-600", muted);
    this.audioBtn.classList.toggle("from-sky-300", !muted);
    this.audioBtn.classList.toggle("to-blue-600", !muted);
    this.audioBtn.setAttribute("aria-pressed", String(muted));
  }

  _isFullscreen() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  async _toggleFullscreen() {
    try {
      if (!this._isFullscreen()) {
        const target = document.documentElement;
        if (target.requestFullscreen) {
          await target.requestFullscreen();
        } else if (target.webkitRequestFullscreen) {
          await target.webkitRequestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          await document.webkitExitFullscreen();
        }
      }
    } catch {
      // Alcuni tablet iOS non supportano la Fullscreen API nativa
    }
  }

  _onFullscreenChange() {
    if (!this.fullscreenBtn) return;
    const active = this._isFullscreen();
    const icon = this.fullscreenBtn.querySelector("span");
    icon.textContent = active ? "🗗" : "⛶";
    this.fullscreenBtn.setAttribute("aria-pressed", String(active));
  }
}
