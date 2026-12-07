import { shuffleArray, shuffleOptionsAvoidingRepeat } from "../../core/RandomUtils.js";
import { getSpiaggiaItem, renderSpiaggiaArt, spawnBeachSparkles } from "./SpiaggiaArt.js";
import { createSpiaggiaGameFrame } from "./SpiaggiaGameKit.js";

/**
 * GIOCO 3: "CHI SI NASCONDE SOTTO IL TELO?" (8 prove esatte: L1 [3], L2 [3], L3 [2])
 * - Sulla sabbia c'è un grande telo da mare colorato con un rilievo misterioso sotto.
 * - La voce narrante legge un indizio basato su due caratteristiche tattili.
 * - Il bambino sceglie l'oggetto nascosto tra 3 o 4 card grandi sempre mescolate!
 */

const GAME3_LEVELS = [
  // LIVELLO 1 (3 prove, 3 opzioni)
  [
    {
      level: "Livello 1",
      prompt: "Sotto il telo sento qualcosa di morbido e leggero, come le ali di un uccellino!",
      target: "piuma",
      options: ["piuma", "sasso", "pigna"],
    },
    {
      level: "Livello 1",
      prompt: "È duro e pesante, lo trovi tra gli scogli!",
      target: "sasso",
      options: ["sasso", "cotone", "spugna"],
    },
    {
      level: "Livello 1",
      prompt: "È liscio e freddo, ci si può specchiare dentro!",
      target: "specchio",
      options: ["specchio", "corteccia", "peluche"],
    },
  ],
  // LIVELLO 2 (3 prove, 4 opzioni)
  [
    {
      level: "Livello 2",
      prompt: "È ruvido e punge un po', cade dagli alberi di pino!",
      target: "pigna",
      options: ["pigna", "palla_mare", "cuscino", "saponetta"],
    },
    {
      level: "Livello 2",
      prompt: "È morbido e caldo, serve per appoggiare la testa quando dormiamo!",
      target: "cuscino",
      options: ["cuscino", "noce", "vetro", "mattone"],
    },
    {
      level: "Livello 2",
      prompt: "È liscia e rotonda, ci giocano i bambini sulla sabbia!",
      target: "palla_mare",
      options: ["palla_mare", "corteccia", "spugna", "lana"],
    },
  ],
  // LIVELLO 3 (2 prove, 4 opzioni)
  [
    {
      level: "Livello 3",
      prompt: "Fuori è duro e legnoso, ma dentro nasconde un frutto da mangiare!",
      target: "noce",
      options: ["noce", "cotone", "piuma", "saponetta"],
    },
    {
      level: "Livello 3",
      prompt: "Ha la buccia ruvida e spinosa, ma dentro è dolce e giallo!",
      target: "ananas",
      options: ["ananas", "mela_liscia", "specchio", "peluche"],
    },
  ],
];

/**
 * Monta una prova "Sotto il telo da mare" (riutilizzata anche nella Prova 3 della Sfida Finale!).
 */
export function mountBeachTowelTrial(playArea, { frame, target, options, onTrialComplete }) {
  const { items: shuffled, targetIndex } = shuffleOptionsAvoidingRepeat(
    options,
    target,
    typeof frame?._lastTargetIndex === "number" ? frame._lastTargetIndex : -1
  );
  if (frame) frame._lastTargetIndex = targetIndex;

  let locked = false;
  let active = true;

  const gridCols = shuffled.length === 3 ? "grid-cols-3 max-w-2xl" : "grid-cols-2 sm:grid-cols-4 max-w-4xl";
  const cardSize =
    shuffled.length === 3
      ? "w-[min(25vw,21vh)] h-[min(25vw,21vh)] min-w-[96px] min-h-[96px] max-w-[162px] max-h-[162px]"
      : "w-[min(20vw,20vh)] h-[min(20vw,20vh)] min-w-[90px] min-h-[90px] max-w-[154px] max-h-[154px]";

  playArea.innerHTML = `
    <div class="w-full h-full min-h-0 flex flex-col items-center justify-evenly gap-2.5 sm:gap-3 px-2 py-1 overflow-hidden">
      <!-- Grande telo da mare colorato sulla sabbia con rilievo misterioso -->
      <div
        data-role="beach-towel-stage"
        class="relative flex-shrink-0 w-full max-w-md h-[22vh] min-h-[118px] max-h-[178px] rounded-3xl border-4 border-white/90 shadow-2xl overflow-hidden flex items-center justify-center"
        style="background: linear-gradient(180deg, #fde68a 0%, #fcd34d 60%, #f59e0b 100%);"
      >
        <!-- Telo da mare a righe colorate con rigonfiamento misterioso -->
        <div
          data-role="towel-cover"
          class="relative w-[84%] h-[78%] rounded-2xl border-4 border-white shadow-xl flex items-center justify-center transition-all duration-500"
          style="background: repeating-linear-gradient(90deg, #0ea5e9 0 22px, #ffffff 22px 34px, #f43f5e 34px 56px, #facc15 56px 68px);"
        >
          <!-- Effetto rilievo misterioso al centro del telo -->
          <div class="w-24 h-20 sm:w-28 sm:h-24 rounded-full bg-white/85 border-4 border-amber-300 shadow-[0_10px_24px_rgba(15,23,42,0.35)] flex flex-col items-center justify-center animate-float">
            <span class="text-3xl sm:text-4xl font-bold text-amber-600 drop-shadow" aria-hidden="true">?</span>
            <span class="text-[10px] sm:text-xs font-bold text-slate-700 uppercase tracking-wide">Sotto il telo</span>
          </div>
        </div>

        <!-- Oggetto svelato quando si indovina -->
        <div
          data-role="towel-reveal"
          class="hidden absolute inset-0 flex items-center justify-center bg-amber-100/90 p-2"
        >
          <div class="w-28 h-28 sm:w-32 sm:h-32 animate-found-hop">
            ${renderSpiaggiaArt(target, { className: "w-full h-full" })}
          </div>
        </div>
      </div>

      <!-- Opzioni tra cui scegliere -->
      <div class="w-full ${gridCols} flex-shrink-0 grid gap-2.5 sm:gap-4 items-center justify-items-center">
        ${shuffled
          .map((id) => {
            const item = getSpiaggiaItem(id);
            return `
              <button
                type="button"
                data-towel-option="${id}"
                data-is-hidden-target="${id === target}"
                class="mission-card relative overflow-hidden ${cardSize} p-2 sm:p-2.5 flex flex-col items-center justify-between"
                aria-label="${item.label}"
              >
                <div class="flex-1 w-full flex items-center justify-center min-h-0">
                  ${renderSpiaggiaArt(id, { className: "w-4/5 h-4/5" })}
                </div>
                <span class="mt-0.5 text-[11px] sm:text-xs font-bold text-slate-800 text-center leading-tight">
                  ${item.label}
                </span>
              </button>
            `;
          })
          .join("")}
      </div>
    </div>
  `;

  const towelStage = playArea.querySelector('[data-role="beach-towel-stage"]');
  const towelCover = playArea.querySelector('[data-role="towel-cover"]');
  const towelReveal = playArea.querySelector('[data-role="towel-reveal"]');

  playArea.querySelectorAll("[data-towel-option]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (locked || !active) return;
      const picked = btn.dataset.towelOption;
      if (picked === target) {
        locked = true;
        btn.classList.add("ring-4", "ring-emerald-400", "bg-emerald-50", "animate-found-hop");
        towelCover.classList.add("opacity-0", "scale-90");
        towelReveal.classList.remove("hidden");
        spawnBeachSparkles(towelStage);
        spawnBeachSparkles(btn);
        frame.celebrateCorrect().then(() => {
          if (active && onTrialComplete) onTrialComplete();
        });
      } else {
        btn.classList.remove("animate-wrong-wiggle");
        void btn.offsetWidth;
        btn.classList.add("animate-wrong-wiggle");
        frame.encourageRetry();
      }
    });
  });

  return () => {
    active = false;
  };
}

export function mountGame3BeachTowel(container, api) {
  const trials = GAME3_LEVELS.flatMap((group) => shuffleArray(group));

  const frame = createSpiaggiaGameFrame(container, {
    title: "Chi si Nasconde Sotto il Telo?",
    totalTrials: trials.length,
    api,
  });

  let idx = 0;
  let active = true;
  let trialCleanup = null;

  const runTrial = () => {
    if (!active) return;
    if (typeof trialCleanup === "function") {
      trialCleanup();
      trialCleanup = null;
    }

    if (idx >= trials.length) {
      api.completeMission();
      frame.showMissionSuccess({
        missionTitle: "Chi si Nasconde Sotto il Telo?",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = trials[idx];
    frame.setHeader({
      trialIndex: idx,
      total: trials.length,
      levelLabel: trial.level,
      prompt: trial.prompt,
      icon: "🏖️",
    });

    trialCleanup = mountBeachTowelTrial(frame.playArea, {
      frame,
      target: trial.target,
      options: trial.options,
      onTrialComplete: () => {
        idx++;
        runTrial();
      },
    });
  };

  runTrial();

  return () => {
    active = false;
    if (typeof trialCleanup === "function") trialCleanup();
    frame.destroy();
  };
}
