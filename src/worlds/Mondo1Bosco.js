import { WORLDS_BY_ID } from "../assets.js";
import { mountWorldShell } from "../components/WorldShell.js";
import { mountGame1Explorer } from "./bosco/Game1Explorer.js";
import { mountGame2Shadows } from "./bosco/Game2Shadows.js";
import { mountGame3Intruder } from "./bosco/Game3Intruder.js";
import { mountGame4Mystery } from "./bosco/Game4Mystery.js";
import { mountFinalChallengeBosco } from "./bosco/FinalChallengeBosco.js";

/**
 * MONDO 1 – IL BOSCO DELLA VISTA (37 prove giocabili complete!)
 * - 4 Missioni reali (8 prove ciascuna = 32 prove)
 * - 1 Sfida Finale ("IL GRANDE ESPLORATORE DELLA VISTA", 5 prove miste)
 * - Nessun cinguettio o suono ambientale: solo voce di Milo e consegne TTS (focus esclusivo sulla VISTA)
 */
const MISSIONS = [
  {
    id: "bosco-m1",
    title: "Occhi da Esploratore",
    icon: "🔍",
    game: mountGame1Explorer,
  },
  {
    id: "bosco-m2",
    title: "Chi si Nasconde nell'Ombra?",
    icon: "🦉",
    game: mountGame2Shadows,
  },
  {
    id: "bosco-m3",
    title: "Occhio all'Intruso!",
    icon: "🍄",
    game: mountGame3Intruder,
  },
  {
    id: "bosco-m4",
    title: "Il Mistero del Bosco",
    icon: "✨",
    game: mountGame4Mystery,
  },
];

const FINAL_CHALLENGE = {
  id: "bosco-final",
  buttonLabel: "🏆 SFIDA FINALE: IL GRANDE ESPLORATORE DELLA VISTA",
  game: mountFinalChallengeBosco,
};

export function mountMondo1Bosco(container, context) {
  return mountWorldShell(container, context, {
    config: WORLDS_BY_ID.bosco,
    missions: MISSIONS,
    finalChallenge: FINAL_CHALLENGE,
  });
}
