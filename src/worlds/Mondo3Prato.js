import { WORLDS_BY_ID } from "../assets.js";
import { mountWorldShell } from "../components/WorldShell.js";
import { mountGame1Detective } from "./prato/Game1Detective.js";
import { mountGame2SmellSort } from "./prato/Game2SmellSort.js";
import { mountGame3ScentSource } from "./prato/Game3ScentSource.js";
import { mountGame4Memory } from "./prato/Game4Memory.js";
import { mountFinalChallengePrato } from "./prato/FinalChallengePrato.js";

/**
 * MONDO 3 – IL PRATO DEI PROFUMI (37 prove giocabili complete!)
 * - 4 Missioni reali (8 prove ciascuna = 32 prove)
 * - 1 Sfida Finale ("IL GRANDE NASO INVESTIGATORE", 5 prove miste)
 * - Sfondo: ASSETS.sfondi.prato (immagine ufficiale a pieno schermo)
 * - Intro: ASSETS.miloVideo.pratoIntro (solo nella presentazione iniziale)
 * - Musica: ASSETS.musiche.suoniGiardino (15%) solo nella schermata missioni, in pausa durante le prove
 */
const MISSIONS = [
  {
    id: "prato-m1",
    title: "Il Nasino Investigatore",
    icon: "🔍",
    game: mountGame1Detective,
  },
  {
    id: "prato-m2",
    title: "Il Mondo degli Odori",
    icon: "👃",
    game: mountGame2SmellSort,
  },
  {
    id: "prato-m3",
    title: "Dove si Nasconde il Profumo?",
    icon: "🌸",
    game: mountGame3ScentSource,
  },
  {
    id: "prato-m4",
    title: "Il Memory dei Profumi",
    icon: "🃏",
    game: mountGame4Memory,
  },
];

const FINAL_CHALLENGE = {
  id: "prato-final",
  buttonLabel: "🏆 SFIDA FINALE: IL GRANDE NASO INVESTIGATORE",
  game: mountFinalChallengePrato,
};

export function mountMondo3Prato(container, context) {
  return mountWorldShell(container, context, {
    config: WORLDS_BY_ID.prato,
    missions: MISSIONS,
    finalChallenge: FINAL_CHALLENGE,
  });
}
