import {
  createValleGameFrame,
  mountSequenceSoundTrial,
  waitMs,
} from "./ValleGameKit.js";

/**
 * GIOCO 4: "ORECCHIE DA ESPLORATORE" (8 prove esatte di memoria sequenziale uditiva)
 * Pausa di 0.7s tra i suoni con lucine numerate (1, 2, 3, 4) + card mescolate sotto!
 * - Livello 1 (3 prove da 2 suoni):
 *   1) campanello -> passi
 *   2) cane -> gatto
 *   3) pioggia -> tuono
 * - Livello 2 (3 prove da 3 suoni):
 *   4) cinguettio -> ruscello -> vento
 *   5) telefono -> chiavi -> orologio
 *   6) mucca -> gallina -> cavallo
 * - Livello 3 (2 prove da 4 suoni):
 *   7) campanello -> passi -> chiavi -> telefono
 *   8) grilli -> vento -> pioggia -> tuono
 */

const GAME4_TRIALS = [
  // LIVELLO 1 (2 suoni)
  {
    level: "Livello 1",
    prompt: "Ascolta i due suoni e tocca le immagini nell'ordine esatto!",
    sequence: ["rumori.campanello", "rumori.passi"],
  },
  {
    level: "Livello 1",
    prompt: "Chi si sente per primo e chi per secondo? Ricostruisci la sequenza!",
    sequence: ["animali.cane", "animali.gatto"],
  },
  {
    level: "Livello 1",
    prompt: "Ascolta la sequenza della natura e tocca le immagini in ordine!",
    sequence: ["natura.pioggia", "natura.tuono"],
  },

  // LIVELLO 2 (3 suoni)
  {
    level: "Livello 2",
    prompt: "Ora i suoni sono tre! Ascolta con attenzione e mettili in ordine!",
    sequence: ["natura.cinguettio", "natura.ruscello", "natura.vento"],
  },
  {
    level: "Livello 2",
    prompt: "Ascolta i tre rumori e tocca gli oggetti nell'ordine giusto!",
    sequence: ["rumori.telefono", "rumori.chiavi", "rumori.orologio"],
  },
  {
    level: "Livello 2",
    prompt: "Tre animali nella valle! Toccali nell'ordine in cui li ascolti!",
    sequence: ["animali.mucca", "animali.gallina", "animali.cavallo"],
  },

  // LIVELLO 3 (4 suoni)
  {
    level: "Livello 3",
    prompt: "Super memoria uditiva! Ricostruisci questa sequenza di quattro suoni!",
    sequence: ["rumori.campanello", "rumori.passi", "rumori.chiavi", "rumori.telefono"],
  },
  {
    level: "Livello 3",
    prompt: "Ultima sequenza! Ascolta tutti e quattro i suoni della natura in ordine!",
    sequence: ["natura.grilli", "natura.vento", "natura.pioggia", "natura.tuono"],
  },
];

export function mountGame4Sequence(container, api) {
  const frame = createValleGameFrame(container, {
    title: "Orecchie da Esploratore",
    totalTrials: GAME4_TRIALS.length,
    api,
  });

  let idx = 0;
  let active = true;
  let trialSeq = 0;
  let currentTrialHandle = null;

  const runTrial = () => {
    if (!active) return;
    if (currentTrialHandle) {
      currentTrialHandle.cleanup();
      currentTrialHandle = null;
    }

    if (idx >= GAME4_TRIALS.length) {
      api.completeMission();
      frame.showMissionSuccess({
        missionTitle: "Orecchie da Esploratore",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = GAME4_TRIALS[idx];
    const mySeq = ++trialSeq;

    const headerPromise = frame.setHeader({
      trialIndex: idx,
      total: GAME4_TRIALS.length,
      levelLabel: trial.level,
      prompt: trial.prompt,
    });

    currentTrialHandle = mountSequenceSoundTrial(frame.playArea, {
      frame,
      sequenceKeys: trial.sequence,
      optionKeys: trial.sequence,
      pauseMs: 500,
      maxItemDurationMs: 2500,
      listenLabel: "🔊 ASCOLTA LA SEQUENZA",
      onTrialComplete: () => {
        idx++;
        runTrial();
      },
    });

    Promise.resolve(headerPromise)
      .then(() => waitMs(250))
      .then(() => {
        if (active && mySeq === trialSeq && currentTrialHandle) {
          currentTrialHandle.playAuto();
        }
      });
  };

  runTrial();

  return () => {
    active = false;
    trialSeq++;
    if (currentTrialHandle) currentTrialHandle.cleanup();
    frame.destroy();
  };
}
