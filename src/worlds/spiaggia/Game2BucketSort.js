import { shuffleArray, shuffleOptionsAvoidingRepeat } from "../../core/RandomUtils.js";
import { enableTouchDrag } from "../../core/TouchDragHelper.js";
import { TEXTURES, getSpiaggiaItem, renderSpiaggiaArt, spawnBeachSparkles } from "./SpiaggiaArt.js";
import { createSpiaggiaGameFrame } from "./SpiaggiaGameKit.js";

/**
 * GIOCO 2: "DOVE LO METTO?" (8 prove esatte: L1 [3], L2 [3], L3 [2])
 * - Il bambino trascina l'oggetto nel secchiello tattile giusto (oppure clicca oggetto + secchiello, o direttamente il secchiello)
 * - Ordine prove dentro ciascun livello e ordine secchielli sempre mescolati!
 */

const GAME2_LEVELS = [
  // LIVELLO 1 (3 prove, 2 secchielli: Morbido e Duro)
  [
    { level: "Livello 1", itemId: "peluche", targetTexture: "morbido", buckets: ["morbido", "duro"] },
    { level: "Livello 1", itemId: "mattone", targetTexture: "duro", buckets: ["morbido", "duro"] },
    { level: "Livello 1", itemId: "cuscino", targetTexture: "morbido", buckets: ["morbido", "duro"] },
  ],
  // LIVELLO 2 (3 prove, 3 secchielli: Liscio, Ruvido, Morbido)
  [
    { level: "Livello 2", itemId: "perla", targetTexture: "liscio", buckets: ["liscio", "ruvido", "morbido"] },
    { level: "Livello 2", itemId: "pigna", targetTexture: "ruvido", buckets: ["liscio", "ruvido", "morbido"] },
    { level: "Livello 2", itemId: "lana", targetTexture: "morbido", buckets: ["liscio", "ruvido", "morbido"] },
  ],
  // LIVELLO 3 (2 prove, tutti e 4 i secchielli: Liscio, Ruvido, Morbido, Duro)
  [
    { level: "Livello 3", itemId: "conchiglia", targetTexture: "ruvido", buckets: ["liscio", "ruvido", "morbido", "duro"] },
    { level: "Livello 3", itemId: "tartaruga", targetTexture: "duro", buckets: ["liscio", "ruvido", "morbido", "duro"] },
  ],
];

/**
 * Monta una prova di classificazione nei secchielli della spiaggia (riutilizzata anche nella Sfida Finale!).
 */
export function mountBucketSortTrial(playArea, { frame, itemId, targetTexture, buckets, onTrialComplete }) {
  const { items: shuffledBuckets, targetIndex } = shuffleOptionsAvoidingRepeat(
    buckets,
    targetTexture,
    typeof frame?._lastTargetIndex === "number" ? frame._lastTargetIndex : -1
  );
  if (frame) frame._lastTargetIndex = targetIndex;

  let locked = false;
  let active = true;
  let cardSelected = false;
  const item = getSpiaggiaItem(itemId);

  const gridCols =
    shuffledBuckets.length === 2
      ? "grid-cols-2 max-w-2xl"
      : shuffledBuckets.length === 3
        ? "grid-cols-3 max-w-3xl"
        : "grid-cols-2 sm:grid-cols-4 max-w-4xl";

  playArea.innerHTML = `
    <div class="w-full h-full min-h-0 flex flex-col items-center justify-evenly gap-3 sm:gap-4 px-2 py-1 overflow-hidden">
      <!-- Card oggetto trascinabile o cliccabile -->
      <button
        type="button"
        data-role="beach-item-card"
        draggable="true"
        class="relative flex-shrink-0 w-[23vh] h-[23vh] min-w-[112px] min-h-[112px] max-w-[180px] max-h-[180px] rounded-3xl bg-white/95 border-4 border-yellow-300 shadow-2xl p-3 flex flex-col items-center justify-between cursor-grab active:cursor-grabbing transition-transform hover:scale-105"
        aria-label="${item.label}"
      >
        <div class="flex-1 w-full flex items-center justify-center min-h-0">
          ${renderSpiaggiaArt(itemId, { className: "w-4/5 h-4/5" })}
        </div>
        <span class="mt-1 text-xs sm:text-sm font-bold text-slate-800 text-center leading-tight">
          ${item.label}
        </span>
      </button>

      <!-- Secchielli tattili della spiaggia -->
      <div class="w-full ${gridCols} flex-shrink-0 grid gap-3 sm:gap-5">
        ${shuffledBuckets
          .map((texId) => {
            const t = TEXTURES[texId];
            return `
              <button
                type="button"
                data-bucket="${texId}"
                class="group relative rounded-3xl bg-gradient-to-b ${t.btnBg} border-4 ${t.btnBorder} shadow-2xl px-3 sm:px-4 py-3 sm:py-4 flex flex-col items-center justify-center gap-1 cursor-pointer transition-all hover:scale-105 active:scale-95"
                aria-label="Secchiello ${t.label}"
              >
                <div class="flex items-center gap-1.5 text-3xl sm:text-4xl select-none group-hover:scale-110 transition-transform" aria-hidden="true">
                  <span>🪣</span>
                  <span>${t.emoji}</span>
                </div>
                <div class="text-base sm:text-xl font-bold ${t.btnText} uppercase tracking-wide leading-tight">
                  ${t.upper}
                </div>
                <div class="text-[11px] sm:text-xs font-semibold ${t.subText}">
                  Tocca o trascina qui
                </div>
              </button>
            `;
          })
          .join("")}
      </div>
    </div>
  `;

  const itemCard = playArea.querySelector('[data-role="beach-item-card"]');
  const bucketEls = Array.from(playArea.querySelectorAll("[data-bucket]"));

  itemCard.addEventListener("click", () => {
    if (locked || !active) return;
    cardSelected = !cardSelected;
    itemCard.classList.toggle("ring-4", cardSelected);
    itemCard.classList.toggle("ring-yellow-300", cardSelected);
    itemCard.classList.toggle("scale-105", cardSelected);
  });

  const handleChoose = (pickedTexture, bucketEl) => {
    if (locked || !active) return;
    if (pickedTexture === targetTexture) {
      locked = true;
      bucketEl.classList.add("ring-4", "ring-emerald-400", "scale-105");
      itemCard.classList.remove("ring-yellow-300");
      itemCard.classList.add("ring-4", "ring-emerald-400", "animate-found-hop");
      spawnBeachSparkles(bucketEl);
      frame.celebrateCorrect().then(() => {
        if (active && onTrialComplete) onTrialComplete();
      });
    } else {
      bucketEl.classList.remove("animate-wrong-wiggle");
      void bucketEl.offsetWidth;
      bucketEl.classList.add("animate-wrong-wiggle");
      frame.encourageRetry();
    }
  };

  itemCard.addEventListener("dragstart", (e) => {
    e.dataTransfer?.setData("text/plain", itemId);
  });

  bucketEls.forEach((bucket) => {
    const tex = bucket.dataset.bucket;
    bucket.addEventListener("click", () => handleChoose(tex, bucket));
    bucket.addEventListener("dragover", (e) => {
      e.preventDefault();
      bucket.classList.add("ring-4", "ring-yellow-300");
    });
    bucket.addEventListener("dragleave", () => {
      bucket.classList.remove("ring-4", "ring-yellow-300");
    });
    bucket.addEventListener("drop", (e) => {
      e.preventDefault();
      bucket.classList.remove("ring-4", "ring-yellow-300");
      handleChoose(tex, bucket);
    });
  });

  const cleanupTouchDrag = enableTouchDrag({
    sourceEl: itemCard,
    getTargets: () => bucketEls,
    canDrag: () => !locked && active,
    onDropTarget: (bucketEl) => handleChoose(bucketEl.dataset.bucket, bucketEl),
  });

  return () => {
    active = false;
    cleanupTouchDrag();
  };
}

export function mountGame2BucketSort(container, api) {
  const trials = GAME2_LEVELS.flatMap((group) => shuffleArray(group));

  const frame = createSpiaggiaGameFrame(container, {
    title: "Dove lo Metto?",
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
        missionTitle: "Dove lo Metto?",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = trials[idx];
    const item = getSpiaggiaItem(trial.itemId);
    frame.setHeader({
      trialIndex: idx,
      total: trials.length,
      levelLabel: trial.level,
      prompt: `Metti nel secchiello giusto: ${item.label}!`,
      icon: "🪣",
    });

    trialCleanup = mountBucketSortTrial(frame.playArea, {
      frame,
      itemId: trial.itemId,
      targetTexture: trial.targetTexture,
      buckets: trial.buckets,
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
