import {
  createValleGameFrame,
  mountSingleSoundTrial,
  mountSequenceSoundTrial,
  waitMs,
} from "./ValleGameKit.js";

/**
 * GIOCO 1: "RICONOSCI IL VERSO" (8 prove esatte con MP3 in ASSETS.suoniGiochi.animali)
 * - Livello 1 (3 prove, 3 card): cane, gatto, mucca
 * - Livello 2 (3 prove, 4 card): gufo, rana, cavallo
 * - Livello 3 (2 prove, "Il concerto degli animali", sequenza di 2 versi con 0.6s di pausa tra 4 opzioni):
 *   7) elefante -> leone
 *   8) gallo -> pecora
 */

const GAME1_TRIALS = [
  // LIVELLO 1 (3 prove, 3 card)
  {
    type: "single",
    level: "Livello 1",
    prompt: "Ascolta bene il verso! Di quale animale è?",
    target: "animali.cane",
    options: ["animali.cane", "animali.gatto", "animali.mucca"],
  },
  {
    type: "single",
    level: "Livello 1",
    prompt: "Di quale animale è questo verso? Tocca l'animale giusto!",
    target: "animali.gatto",
    options: ["animali.gatto", "animali.pecora", "animali.anatra"],
  },
  {
    type: "single",
    level: "Livello 1",
    prompt: "Ascolta con attenzione e tocca l'animale giusto!",
    target: "animali.mucca",
    options: ["animali.mucca", "animali.cavallo", "animali.maiale"],
  },

  // LIVELLO 2 (3 prove, 4 card)
  {
    type: "single",
    level: "Livello 2",
    prompt: "Ascolta il verso nella valle! Di quale animale è?",
    target: "animali.gufo",
    options: ["animali.gufo", "animali.gallina", "animali.rana", "animali.gallo"],
  },
  {
    type: "single",
    level: "Livello 2",
    prompt: "Ascolta con attenzione! Di quale animale è questo verso?",
    target: "animali.rana",
    options: ["animali.rana", "animali.anatra", "animali.pecora", "animali.cane"],
  },
  {
    type: "single",
    level: "Livello 2",
    prompt: "Ascolta questo verso e tocca l'animale giusto!",
    target: "animali.cavallo",
    options: ["animali.cavallo", "animali.mucca", "animali.maiale", "animali.gatto"],
  },

  // LIVELLO 3 (2 prove: Il concerto degli animali — 2 versi in sequenza con 0.6s di pausa!)
  {
    type: "sequence",
    level: "Livello 3",
    prompt: "Il concerto degli animali! Tocca i due animali nell'ordine dei versi che ascolti!",
    sequence: ["animali.elefante", "animali.leone"],
    options: ["animali.elefante", "animali.leone", "animali.gufo", "animali.cavallo"],
  },
  {
    type: "sequence",
    level: "Livello 3",
    prompt: "Ascolta i due versi uno dopo l'altro e tocca i due animali nell'ordine giusto!",
    sequence: ["animali.gallo", "animali.pecora"],
    options: ["animali.gallo", "animali.pecora", "animali.anatra", "animali.rana"],
  },
];

export function mountGame1Animals(container, api) {
  const frame = createValleGameFrame(container, {
    title: "Riconosci il Verso",
    totalTrials: GAME1_TRIALS.length,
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

    if (idx >= GAME1_TRIALS.length) {
      api.completeMission();
      frame.showMissionSuccess({
        missionTitle: "Riconosci il Verso",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = GAME1_TRIALS[idx];
    const mySeq = ++trialSeq;

    const headerPromise = frame.setHeader({
      trialIndex: idx,
      total: GAME1_TRIALS.length,
      levelLabel: trial.level,
      prompt: trial.prompt,
    });

    if (trial.type === "single") {
      currentTrialHandle = mountSingleSoundTrial(frame.playArea, {
        frame,
        targetKey: trial.target,
        optionKeys: trial.options,
        listenLabel: "🔊 ASCOLTA",
        onTrialComplete: () => {
          idx++;
          runTrial();
        },
      });
    } else {
      currentTrialHandle = mountSequenceSoundTrial(frame.playArea, {
        frame,
        sequenceKeys: trial.sequence,
        optionKeys: trial.options,
        pauseMs: 600,
        listenLabel: "🔊 ASCOLTA IL CONCERTO",
        onTrialComplete: () => {
          idx++;
          runTrial();
        },
      });
    }

    // Riproduce automaticamente il suono una prima volta al termine della consegna vocale
    Promise.resolve(headerPromise)
      .then(() => waitMs(220))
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
