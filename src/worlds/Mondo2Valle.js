import { WORLDS_BY_ID } from "../assets.js";
import { mountWorldShell } from "../components/WorldShell.js";
import { mountGame1Animals } from "./valle/Game1Animals.js";
import { mountGame2Nature } from "./valle/Game2Nature.js";
import { mountGame3Noises } from "./valle/Game3Noises.js";
import { mountGame4Sequence } from "./valle/Game4Sequence.js";
import { mountFinalChallengeValle } from "./valle/FinalChallengeValle.js";

/**
 * MONDO 2 – LA VALLE DEI SUONI (37 prove giocabili complete!)
 * - 4 Missioni reali (8 prove ciascuna = 32 prove)
 * - 1 Sfida Finale ("IL GRANDE ESPLORATORE DEI SUONI", 5 prove miste)
 * - Sfondo: ASSETS.sfondi.valle | Intro: ASSETS.miloVideo.valleIntro
 * - Nessuna musica di sottofondo durante i 4 giochi e la sfida finale (focus 100% sui suoni!)
 */
const MISSIONS = [
  {
    id: "valle-m1",
    title: "Riconosci il Verso",
    icon: "🐾",
    game: mountGame1Animals,
  },
  {
    id: "valle-m2",
    title: "I Suoni della Natura",
    icon: "🌧️",
    game: mountGame2Nature,
  },
  {
    id: "valle-m3",
    title: "Indovina il Rumore!",
    icon: "🔔",
    game: mountGame3Noises,
  },
  {
    id: "valle-m4",
    title: "Orecchie da Esploratore",
    icon: "🎵",
    game: mountGame4Sequence,
  },
];

const FINAL_CHALLENGE = {
  id: "valle-final",
  buttonLabel: "🏆 SFIDA FINALE: IL GRANDE ESPLORATORE DEI SUONI",
  game: mountFinalChallengeValle,
};

export function mountMondo2Valle(container, context) {
  return mountWorldShell(container, context, {
    config: WORLDS_BY_ID.valle,
    missions: MISSIONS,
    finalChallenge: FINAL_CHALLENGE,
  });
}
