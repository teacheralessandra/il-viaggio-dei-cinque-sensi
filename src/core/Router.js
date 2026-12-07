import { audioManager } from "./AudioManager.js";
import { speechManager } from "./SpeechManager.js";

/**
 * Router leggero per gestire la navigazione tra scene e mondi.
 */
export class Router {
  constructor(rootElement) {
    this.rootElement = rootElement;
    this.scenes = new Map();
    this.currentRoute = null;
    this.previousRoute = null;
    this.currentCleanup = null;
    this.routeListeners = new Set();
  }

  register(routeName, sceneFactory) {
    this.scenes.set(routeName, sceneFactory);
  }

  onRouteChange(listener) {
    this.routeListeners.add(listener);
    return () => this.routeListeners.delete(listener);
  }

  getCurrentRoute() {
    return this.currentRoute;
  }

  getPreviousRoute() {
    return this.previousRoute;
  }

  navigate(routeName, params = {}) {
    const factory = this.scenes.get(routeName);
    if (!factory) {
      console.warn(`[Router] Scena non trovata: "${routeName}"`);
      return;
    }

    // Ferma audio temporanei / voci prima di cambiare schermata
    speechManager.stop();
    audioManager.stopTransientAudio();

    if (typeof this.currentCleanup === "function") {
      try {
        this.currentCleanup();
      } catch (err) {
        console.error("[Router] Errore durante unmount:", err);
      }
      this.currentCleanup = null;
    }

    const previousRoute = this.currentRoute;
    this.previousRoute = previousRoute;
    this.rootElement.innerHTML = "";
    this.currentRoute = routeName;

    const cleanup = factory(this.rootElement, {
      router: this,
      route: routeName,
      previousRoute,
      params,
    });

    if (typeof cleanup === "function") {
      this.currentCleanup = cleanup;
    }

    this.routeListeners.forEach((fn) => fn(routeName, params));
  }
}
