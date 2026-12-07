import { ASSETS } from "../../assets.js";
import { renderForestArt, getForestItem } from "./ForestArt.js";
import { createBoscoGameFrame } from "./BoscoGameKit.js";

/**
 * GIOCO 1: "OCCHI DA ESPLORATORE" (8 prove: Livello 1 [3], Livello 2 [3], Livello 3 [2])
 * Scena interattiva del bosco con elementi cliccabili in posizioni fisse e visibili.
 */

const GAME1_TRIALS = [
  // LIVELLO 1 (3 prove, 1 elemento ben visibile)
  {
    level: "Livello 1",
    prompt: "Trova la farfalla!",
    targets: ["butterfly_orange"],
    items: [
      { id: "butterfly_orange", x: 64, y: 30, size: 84 },
      { id: "flower_yellow", x: 22, y: 74, size: 68 },
      { id: "pinecone", x: 80, y: 76, size: 62 },
      { id: "leaf_green", x: 42, y: 58, size: 60 },
      { id: "stone", x: 16, y: 82, size: 64 },
    ],
  },
  {
    level: "Livello 1",
    prompt: "Trova il fungo rosso!",
    targets: ["mushroom"],
    items: [
      { id: "mushroom", x: 28, y: 74, size: 82 },
      { id: "flower_blue", x: 74, y: 70, size: 66 },
      { id: "leaf_orange", x: 54, y: 40, size: 60 },
      { id: "log", x: 62, y: 80, size: 74 },
      { id: "bee", x: 44, y: 26, size: 62 },
    ],
  },
  {
    level: "Livello 1",
    prompt: "Trova la coccinella!",
    targets: ["ladybug"],
    items: [
      { id: "ladybug", x: 76, y: 66, size: 78 },
      { id: "daisy", x: 24, y: 72, size: 68 },
      { id: "leaf_green", x: 68, y: 72, size: 72 },
      { id: "squirrel", x: 34, y: 46, size: 74 },
      { id: "pinecone", x: 50, y: 80, size: 62 },
    ],
  },

  // LIVELLO 2 (3 prove, 1 elemento più piccolo / mimetizzato tra la vegetazione)
  {
    level: "Livello 2",
    prompt: "Trova la ghianda nascosta!",
    targets: ["acorn"],
    items: [
      { id: "acorn", x: 18, y: 78, size: 54 },
      { id: "pinecone", x: 38, y: 76, size: 62 },
      { id: "chestnut", x: 60, y: 82, size: 56 },
      { id: "leaf_orange", x: 22, y: 74, size: 58 },
      { id: "mushroom", x: 80, y: 72, size: 66 },
      { id: "flower_yellow", x: 48, y: 62, size: 58 },
      { id: "butterfly_orange", x: 70, y: 28, size: 64 },
    ],
  },
  {
    level: "Livello 2",
    prompt: "Trova la piuma nel bosco!",
    targets: ["feather"],
    items: [
      { id: "feather", x: 79, y: 42, size: 56 },
      { id: "leaf_green", x: 20, y: 44, size: 60 },
      { id: "leaf_yellow", x: 83, y: 48, size: 58 },
      { id: "flower_blue", x: 34, y: 76, size: 62 },
      { id: "stone", x: 58, y: 80, size: 64 },
      { id: "ladybug", x: 16, y: 78, size: 54 },
      { id: "owl", x: 46, y: 26, size: 66 },
    ],
  },
  {
    level: "Livello 2",
    prompt: "Trova il piccolo riccio!",
    targets: ["hedgehog"],
    items: [
      { id: "hedgehog", x: 42, y: 78, size: 58 },
      { id: "log", x: 32, y: 82, size: 70 },
      { id: "mushroom", x: 18, y: 72, size: 64 },
      { id: "pinecone", x: 66, y: 78, size: 56 },
      { id: "chestnut", x: 80, y: 80, size: 54 },
      { id: "leaf_red", x: 52, y: 72, size: 54 },
      { id: "rabbit", x: 74, y: 60, size: 66 },
    ],
  },

  // LIVELLO 3 (2 prove, più elementi nella stessa scena!)
  {
    level: "Livello 3",
    prompt: "Trova la farfalla blu e la foglia d'acero!",
    targets: ["butterfly_blue", "maple_leaf"],
    items: [
      { id: "butterfly_blue", x: 76, y: 26, size: 64 },
      { id: "maple_leaf", x: 22, y: 68, size: 64 },
      { id: "butterfly_orange", x: 36, y: 28, size: 66 },
      { id: "leaf_green", x: 52, y: 54, size: 60 },
      { id: "leaf_yellow", x: 72, y: 74, size: 58 },
      { id: "mushroom", x: 86, y: 78, size: 64 },
      { id: "acorn", x: 42, y: 82, size: 54 },
      { id: "flower_red", x: 14, y: 80, size: 58 },
    ],
  },
  {
    level: "Livello 3",
    prompt: "Trova il gufo, la castagna e il fiore giallo!",
    targets: ["owl", "chestnut", "flower_yellow"],
    items: [
      { id: "owl", x: 26, y: 24, size: 68 },
      { id: "chestnut", x: 62, y: 82, size: 56 },
      { id: "flower_yellow", x: 84, y: 72, size: 62 },
      { id: "flower_blue", x: 18, y: 76, size: 60 },
      { id: "flower_red", x: 44, y: 74, size: 60 },
      { id: "acorn", x: 74, y: 84, size: 52 },
      { id: "pinecone", x: 34, y: 82, size: 56 },
      { id: "squirrel", x: 74, y: 44, size: 68 },
      { id: "leaf_orange", x: 50, y: 42, size: 56 },
    ],
  },
];

/**
 * Monta una singola prova di ricerca visiva (riutilizzata anche nella Sfida Finale!).
 */
export function mountExplorerTrial(playArea, { trial, onUpdateVisuals, onCorrectItem, onWrongItem, onTrialComplete }) {
  const foundSet = new Set();
  let locked = false;

  const renderTargetPills = () =>
    trial.targets
      .map((id) => {
        const done = foundSet.has(id);
        return `
          <span
            class="relative inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl border-2 ${
              done
                ? "bg-emerald-100 border-emerald-500 ring-2 ring-emerald-300"
                : "bg-amber-50 border-amber-400"
            } p-1 shadow-sm"
            title="${getForestItem(id).label}"
          >
            ${renderForestArt(id, { className: "w-full h-full" })}
            ${
              done
                ? '<span class="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-emerald-500 text-white text-xs font-bold flex items-center justify-center">✓</span>'
                : ""
            }
          </span>
        `;
      })
      .join("");

  if (onUpdateVisuals) onUpdateVisuals(renderTargetPills());

  playArea.innerHTML = `
    <div class="relative w-full h-full rounded-3xl overflow-hidden border-4 border-white/90 shadow-2xl bg-emerald-950">
      <img
        src="${ASSETS.sfondi.bosco}"
        alt="Scena del Bosco della Vista"
        class="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        draggable="false"
      />
      <div class="absolute inset-0 bg-emerald-950/10 pointer-events-none"></div>
      <div data-slot="scene-items" class="relative w-full h-full z-10"></div>
    </div>
  `;

  const sceneItems = playArea.querySelector('[data-slot="scene-items"]');

  trial.items.forEach((item) => {
    const isTarget = trial.targets.includes(item.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.itemId = item.id;
    btn.dataset.target = String(isTarget);
    btn.className =
      "absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-115 active:scale-95 focus:outline-none";
    btn.style.left = `${item.x}%`;
    btn.style.top = `${item.y}%`;
    btn.style.width = `clamp(${Math.round(item.size * 0.72)}px, ${(item.size / 10).toFixed(1)}vw, ${Math.round(item.size * 1.15)}px)`;
    btn.style.height = btn.style.width;
    btn.style.zIndex = isTarget ? "15" : "10";
    btn.setAttribute("aria-label", getForestItem(item.id).label);
    btn.innerHTML = renderForestArt(item.id, { className: "w-full h-full" });

    btn.addEventListener("click", () => {
      if (locked || foundSet.has(item.id)) return;

      if (isTarget) {
        foundSet.add(item.id);
        btn.classList.add("animate-found-hop");
        btn.style.pointerEvents = "none";
        if (onUpdateVisuals) onUpdateVisuals(renderTargetPills());

        const allFound = trial.targets.every((tid) => foundSet.has(tid));
        const feedbackPromise = onCorrectItem ? onCorrectItem(allFound) : null;

        if (allFound) {
          locked = true;
          Promise.resolve(feedbackPromise).then(() => {
            if (onTrialComplete) onTrialComplete();
          });
        }
      } else {
        btn.classList.remove("animate-wrong-wiggle");
        void btn.offsetWidth;
        btn.classList.add("animate-wrong-wiggle");
        if (onWrongItem) onWrongItem();
      }
    });

    sceneItems.appendChild(btn);
  });
}

export function mountGame1Explorer(container, api) {
  const frame = createBoscoGameFrame(container, {
    title: "Occhi da Esploratore",
    totalTrials: GAME1_TRIALS.length,
    api,
  });

  let idx = 0;
  let active = true;

  const runTrial = () => {
    if (!active) return;
    if (idx >= GAME1_TRIALS.length) {
      api.completeMission();
      frame.showMissionSuccess({
        missionTitle: "Occhi da Esploratore",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = GAME1_TRIALS[idx];
    let visualsCache = "";

    mountExplorerTrial(frame.playArea, {
      trial,
      onUpdateVisuals: (html) => {
        visualsCache = html;
        const slot = container.querySelector('[data-role="prompt-visuals"]');
        if (slot) slot.innerHTML = html;
      },
      onCorrectItem: () => frame.celebrateCorrect(),
      onWrongItem: () => frame.encourageRetry(),
      onTrialComplete: () => {
        idx++;
        runTrial();
      },
    });

    frame.setHeader({
      trialIndex: idx,
      total: GAME1_TRIALS.length,
      levelLabel: trial.level,
      prompt: trial.prompt,
      visualsHtml: visualsCache,
    });
  };

  runTrial();

  return () => {
    active = false;
    frame.destroy();
  };
}
