import { WORLDS_BY_ID } from "../assets.js";
import { mountWorldShell } from "../components/WorldShell.js";
import { mountGame1TasteGuess } from "./orto/Game1TasteGuess.js";
import { mountGame2TasteSort } from "./orto/Game2TasteSort.js";
import { mountGame3OddOneOut } from "./orto/Game3OddOneOut.js";
import { mountGame4TasteMemory } from "./orto/Game4TasteMemory.js";
import { mountFinalChallengeOrto } from "./orto/FinalChallengeOrto.js";

/**
 * MONDO 4 – L'ORTO DEI SAPORI (37 prove giocabili complete!)
 * - 4 Missioni reali (8 prove ciascuna = 32 prove)
 * - 1 Sfida Finale ("IL GRANDE CHEF DEI SAPORI", 5 prove miste)
 * - Sfondo: ASSETS.sfondi.orto (immagine ufficiale a pieno schermo)
 * - Intro: ASSETS.miloVideo.ortoIntro (fino all'evento ended, con pulsanti GIOCA / Salta)
 * - Musica: ASSETS.musiche.suoniGiardino (15%) solo nella schermata missioni, in pausa durante le prove
 */
const MISSIONS = [
  {
    id: "orto-m1",
    title: "Indovina il Sapore!",
    icon: "👅",
    game: mountGame1TasteGuess,
  },
  {
    id: "orto-m2",
    title: "La Spesa dei Quattro Sapori",
    icon: "🧺",
    game: mountGame2TasteSort,
  },
  {
    id: "orto-m3",
    title: "Trova l'Intruso nell'Orto!",
    icon: "🔎",
    game: mountGame3OddOneOut,
  },
  {
    id: "orto-m4",
    title: "Il Memory dei Sapori",
    icon: "🃏",
    game: mountGame4TasteMemory,
  },
];

const FINAL_CHALLENGE = {
  id: "orto-final",
  buttonLabel: "🏆 SFIDA FINALE: IL GRANDE CHEF DEI SAPORI",
  game: mountFinalChallengeOrto,
};

export function mountMondo4Orto(container, context) {
  return mountWorldShell(container, context, {
    config: WORLDS_BY_ID.orto,
    missions: MISSIONS,
    finalChallenge: FINAL_CHALLENGE,
  });
}
