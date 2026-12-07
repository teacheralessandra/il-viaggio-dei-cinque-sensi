import { Router } from "./core/Router.js";
import { Hud } from "./components/Hud.js";

import { mountHomeScene } from "./scenes/HomeScene.js";
import { mountMapScene } from "./scenes/MapScene.js";
import { mountFinalPartyScene } from "./scenes/FinalPartyScene.js";

import { mountMondo1Bosco } from "./worlds/Mondo1Bosco.js";
import { mountMondo2Valle } from "./worlds/Mondo2Valle.js";
import { mountMondo3Prato } from "./worlds/Mondo3Prato.js";
import { mountMondo4Orto } from "./worlds/Mondo4Orto.js";
import { mountMondo5Spiaggia } from "./worlds/Mondo5Spiaggia.js";

/**
 * Bootstrap dell'applicazione "IL VIAGGIO DEI CINQUE SENSI"
 */
function initApp() {
  const sceneRoot = document.getElementById("scene-root");
  const hudRoot = document.getElementById("hud-root");

  const router = new Router(sceneRoot);
  const hud = new Hud(hudRoot, router);

  // Registrazione scene principali
  router.register("home", mountHomeScene);
  router.register("map", mountMapScene);
  router.register("festa", mountFinalPartyScene);

  // Registrazione dei 5 mondi modulari
  router.register("bosco", mountMondo1Bosco);
  router.register("valle", mountMondo2Valle);
  router.register("prato", mountMondo3Prato);
  router.register("orto", mountMondo4Orto);
  router.register("spiaggia", mountMondo5Spiaggia);

  // Sincronizza la visibilità dell'HUD (nascosto in Home, visibile altrove)
  router.onRouteChange((routeName) => {
    hud.setRoute(routeName);
  });

  // Avvio dalla Scena 1 – Home
  router.navigate("home");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
