import {
  createValleGameFrame,
  mountSingleSoundTrial,
  waitMs,
} from "./ValleGameKit.js";

/**
 * GIOCO 3: "INDOVINA IL RUMORE!" (8 prove esatte con MP3 in ASSETS.suoniGiochi.rumori)
 * - Livello 1 (3 prove, 3 immagini): campanello, telefono, orologio
 * - Livello 2 (3 prove, 4 immagini): passi, chiavi, carta
 * - Livello 3 (2 prove, 5 immagini): aspirapolvere, forbici
 * Ogni risposta esatta anima l'oggetto indovinato (campanello che vibra, lancette, forbici, passi, ecc.)!
 */

const GAME3_TRIALS = [
  // LIVELLO 1 (3 prove, 3 immagini)
  {
    level: "Livello 1",
    prompt: "Ascolta questo rumore di tutti i giorni! Che cos'è?",
    target: "rumori.campanello",
    options: ["rumori.campanello", "rumori.orologio", "rumori.telefono"],
  },
  {
    level: "Livello 1",
    prompt: "Ascolta bene e tocca l'oggetto giusto!",
    target: "rumori.telefono",
    options: ["rumori.telefono", "rumori.campanello", "rumori.chiavi"],
  },
  {
    level: "Livello 1",
    prompt: "Ascolta con attenzione! Quale oggetto fa questo rumore?",
    target: "rumori.orologio",
    options: ["rumori.orologio", "rumori.forbici", "rumori.passi"],
  },

  // LIVELLO 2 (3 prove, 4 immagini)
  {
    level: "Livello 2",
    prompt: "Ascolta con attenzione! Quale oggetto fa questo rumore?",
    target: "rumori.passi",
    options: ["rumori.passi", "rumori.chiavi", "rumori.carta", "rumori.campanello"],
  },
  {
    level: "Livello 2",
    prompt: "Ascolta questo rumore! Indovina quale oggetto è!",
    target: "rumori.chiavi",
    options: ["rumori.chiavi", "rumori.forbici", "rumori.orologio", "rumori.telefono"],
  },
  {
    level: "Livello 2",
    prompt: "Ascolta bene questo rumore! Quale oggetto è?",
    target: "rumori.carta",
    options: ["rumori.carta", "rumori.passi", "rumori.aspirapolvere", "rumori.chiavi"],
  },

  // LIVELLO 3 (2 prove, 5 immagini)
  {
    level: "Livello 3",
    prompt: "Ascolta questo rumore in casa! Trovalo tra le cinque immagini!",
    target: "rumori.aspirapolvere",
    options: [
      "rumori.aspirapolvere",
      "rumori.orologio",
      "rumori.telefono",
      "rumori.campanello",
      "rumori.carta",
    ],
  },
  {
    level: "Livello 3",
    prompt: "Ascolta bene e tocca l'oggetto giusto tra questi cinque!",
    target: "rumori.forbici",
    options: [
      "rumori.forbici",
      "rumori.chiavi",
      "rumori.passi",
      "rumori.carta",
      "rumori.campanello",
    ],
  },
];

export function mountGame3Noises(container, api) {
  const frame = createValleGameFrame(container, {
    title: "Indovina il Rumore!",
    totalTrials: GAME3_TRIALS.length,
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

    if (idx >= GAME3_TRIALS.length) {
      api.completeMission();
      frame.showMissionSuccess({
        missionTitle: "Indovina il Rumore!",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = GAME3_TRIALS[idx];
    const mySeq = ++trialSeq;

    const headerPromise = frame.setHeader({
      trialIndex: idx,
      total: GAME3_TRIALS.length,
      levelLabel: trial.level,
      prompt: trial.prompt,
    });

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
