import {
  createValleGameFrame,
  mountSingleSoundTrial,
  waitMs,
} from "./ValleGameKit.js";

/**
 * GIOCO 2: "I SUONI DELLA NATURA" (8 prove esatte con MP3 in ASSETS.suoniGiochi.natura)
 * - Livello 1 (3 prove, 3 immagini): ruscello, pioggia, vento
 * - Livello 2 (3 prove, 4 immagini): onde, tuono, foglie
 * - Livello 3 (2 prove, 4 immagini — "Piccoli detective dei suoni"): api, grilli
 * Ogni risposta esatta attiva l'animazione dedicata (gocce, onde, foglioline, lampo, ape, note)!
 */

const GAME2_TRIALS = [
  // LIVELLO 1 (3 prove, 3 immagini)
  {
    level: "Livello 1",
    prompt: "Ascolta questo suono della natura! Cos'è?",
    target: "natura.ruscello",
    options: ["natura.ruscello", "natura.pioggia", "natura.vento"],
  },
  {
    level: "Livello 1",
    prompt: "Chiudi gli occhi e ascolta! Quale suono senti?",
    target: "natura.pioggia",
    options: ["natura.pioggia", "natura.tuono", "natura.onde"],
  },
  {
    level: "Livello 1",
    prompt: "Ascolta bene la natura! Che cosa produce questo suono?",
    target: "natura.vento",
    options: ["natura.vento", "natura.cinguettio", "natura.ruscello"],
  },

  // LIVELLO 2 (3 prove, 4 immagini)
  {
    level: "Livello 2",
    prompt: "Ascolta questo suono! Da dove arriva?",
    target: "natura.onde",
    options: ["natura.onde", "natura.pioggia", "natura.foglie", "natura.tuono"],
  },
  {
    level: "Livello 2",
    prompt: "Che rumore potente! Quale fenomeno della natura è?",
    target: "natura.tuono",
    options: ["natura.tuono", "natura.vento", "natura.ruscello", "natura.cinguettio"],
  },
  {
    level: "Livello 2",
    prompt: "Ascolta questo fruscio! Che cos'è?",
    target: "natura.foglie",
    options: ["natura.foglie", "natura.onde", "natura.pioggia", "natura.api"],
  },

  // LIVELLO 3 (2 prove, 4 immagini — Piccoli detective dei suoni)
  {
    level: "Livello 3",
    prompt: "Piccoli detective dei suoni! Chi fa questo ronzio?",
    target: "natura.api",
    options: ["natura.api", "natura.grilli", "natura.cinguettio", "natura.vento"],
  },
  {
    level: "Livello 3",
    prompt: "Ascolta con molta attenzione! Quale suono della natura è?",
    target: "natura.grilli",
    options: ["natura.grilli", "natura.cicale", "natura.ruscello", "natura.foglie"],
  },
];

export function mountGame2Nature(container, api) {
  const frame = createValleGameFrame(container, {
    title: "I Suoni della Natura",
    totalTrials: GAME2_TRIALS.length,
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

    if (idx >= GAME2_TRIALS.length) {
      api.completeMission();
      frame.showMissionSuccess({
        missionTitle: "I Suoni della Natura",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = GAME2_TRIALS[idx];
    const mySeq = ++trialSeq;

    const headerPromise = frame.setHeader({
      trialIndex: idx,
      total: GAME2_TRIALS.length,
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
