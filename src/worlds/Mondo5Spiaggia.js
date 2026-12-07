import { WORLDS_BY_ID } from "../assets.js";
import { mountWorldShell } from "../components/WorldShell.js";
import { mountGame1TextureGuess } from "./spiaggia/Game1TextureGuess.js";
import { mountGame2BucketSort } from "./spiaggia/Game2BucketSort.js";
import { mountGame3BeachTowel } from "./spiaggia/Game3BeachTowel.js";
import { mountGame4SandTreasure } from "./spiaggia/Game4SandTreasure.js";
import { mountFinalChallengeSpiaggia } from "./spiaggia/FinalChallengeSpiaggia.js";

/**
 * MONDO 5 – LA SPIAGGIA DELLE SENSAZIONI (37 prove giocabili complete!)
 * - 4 Missioni reali (8 prove ciascuna = 32 prove)
 * - 1 Sfida Finale ("IL GRANDE ESPLORATORE DEL TATTO", 5 prove miste)
 * - Sfondo: ASSETS.sfondi.spiaggia (immagine ufficiale a pieno schermo)
 * - Intro: ASSETS.miloVideo.spiaggiaIntro (fino all'evento ended, con pulsanti GIOCA / Salta)
 * - Musica: ASSETS.musiche.ondeMare (15%) solo nella schermata missioni, in pausa durante le prove
 */
const MISSIONS = [
  {
    id: "spiaggia-m1",
    title: "Come Sarà al Tatto?",
    icon: "✋",
    game: mountGame1TextureGuess,
  },
  {
    id: "spiaggia-m2",
    title: "Dove lo Metto?",
    icon: "🪣",
    game: mountGame2BucketSort,
  },
  {
    id: "spiaggia-m3",
    title: "Chi si Nasconde Sotto il Telo?",
    icon: "🏖️",
    game: mountGame3BeachTowel,
  },
  {
    id: "spiaggia-m4",
    title: "Caccia al Tesoro sulla Sabbia!",
    icon: "🐚",
    game: mountGame4SandTreasure,
  },
];

const FINAL_CHALLENGE = {
  id: "spiaggia-final",
  buttonLabel: "🏆 SFIDA FINALE: IL GRANDE ESPLORATORE DEL TATTO",
  game: mountFinalChallengeSpiaggia,
};

export function mountMondo5Spiaggia(container, context) {
  return mountWorldShell(container, context, {
    config: WORLDS_BY_ID.spiaggia,
    missions: MISSIONS,
    finalChallenge: FINAL_CHALLENGE,
  });
}
