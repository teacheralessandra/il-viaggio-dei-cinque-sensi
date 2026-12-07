import { ASSETS } from "../../assets.js";
import { renderForestArt, getForestItem } from "./ForestArt.js";
import { createBoscoGameFrame, shuffleArray } from "./BoscoGameKit.js";

/**
 * GIOCO 4: "IL MISTERO DEL BOSCO" (8 prove dinamiche e casuali con 10s di osservazione)
 * - 10 posizioni ben distanziate nello scenario del bosco (nessuna sovrapposizione!).
 * - Ad ogni prova gli elementi vengono posizionati casualmente su punti diversi della griglia.
 * - Tempo di osservazione iniziale: 10 secondi (con barra + countdown e pulsante "SONO PRONTO!").
 * - Dopo il sipario magico di foglie (2s), TUTTI gli stessi elementi restano in scena,
 *   ma UNO SOLO scelto casualmente si sposta in un altro punto libero lontano della scena!
 */

const FOREST_SPOTS = [
  // Fascia alta (chiome / cielo)
  { x: 16, y: 24 },
  { x: 39, y: 22 },
  { x: 61, y: 22 },
  { x: 84, y: 24 },
  // Fascia centrale (radura laterale)
  { x: 24, y: 48 },
  { x: 76, y: 48 },
  // Fascia bassa (erba / sottobosco, ben sopra la barra del timer)
  { x: 16, y: 72 },
  { x: 39, y: 74 },
  { x: 61, y: 74 },
  { x: 84, y: 72 },
];

const GAME4_CONFIGS = [
  // LIVELLO 1 (3 prove, 4 elementi)
  { level: "Livello 1", size: 82, itemIds: ["butterfly_orange", "squirrel", "mushroom", "hedgehog"] },
  { level: "Livello 1", size: 82, itemIds: ["owl", "squirrel", "flower_yellow", "rabbit"] },
  { level: "Livello 1", size: 82, itemIds: ["rabbit", "butterfly_blue", "owl", "mushroom"] },

  // LIVELLO 2 (3 prove, 5 elementi)
  { level: "Livello 2", size: 78, itemIds: ["owl", "butterfly_orange", "fox", "hedgehog", "mushroom"] },
  { level: "Livello 2", size: 78, itemIds: ["hedgehog", "owl", "butterfly_blue", "squirrel", "flower_blue"] },
  { level: "Livello 2", size: 78, itemIds: ["butterfly_blue", "owl", "rabbit", "mushroom", "fox"] },

  // LIVELLO 3 (2 prove, 6 elementi)
  { level: "Livello 3", size: 74, itemIds: ["fox", "owl", "butterfly_orange", "squirrel", "mushroom", "flower_yellow"] },
  { level: "Livello 3", size: 74, itemIds: ["ladybug", "owl", "butterfly_blue", "rabbit", "hedgehog", "mushroom"] },
];

function spotDistance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/**
 * Genera dinamicamente una prova con posizioni casuali su 10 punti ben distanziati
 * e sposta un elemento scelto casualmente in un punto libero lontano della scena!
 */
export function generateDynamicMysteryTrial({ level = "", itemIds, size = 78, avoidMovedId = null }) {
  const shuffledSpots = shuffleArray(FOREST_SPOTS);
  const initialSpots = shuffledSpots.slice(0, itemIds.length);
  const freeSpots = shuffledSpots.slice(itemIds.length);

  // Sceglie casualmente quale elemento si sposterà (evitando, se possibile, di ripetere subito lo stesso)
  const candidateIndices = itemIds
    .map((id, idx) => ({ id, idx }))
    .filter((entry) => entry.id !== avoidMovedId);
  const pool = candidateIndices.length > 0 ? candidateIndices : itemIds.map((id, idx) => ({ id, idx }));
  const chosenMoved = pool[Math.floor(Math.random() * pool.length)];
  const movedIdx = chosenMoved.idx;
  const originSpot = initialSpots[movedIdx];

  // Ordina i punti liberi dal più lontano al più vicino rispetto alla posizione iniziale
  const sortedFree = [...freeSpots].sort(
    (a, b) => spotDistance(b, originSpot) - spotDistance(a, originSpot)
  );
  const farSpots = sortedFree.filter((s) => spotDistance(s, originSpot) >= 42);
  const destPool = farSpots.length > 0 ? farSpots : sortedFree.slice(0, Math.min(2, sortedFree.length));
  const destSpot = destPool[Math.floor(Math.random() * destPool.length)];

  const before = itemIds.map((id, i) => ({
    id,
    x: initialSpots[i].x,
    y: initialSpots[i].y,
    size,
    isChanged: false,
  }));

  const after = itemIds.map((id, i) => ({
    id,
    x: i === movedIdx ? destSpot.x : initialSpots[i].x,
    y: i === movedIdx ? destSpot.y : initialSpots[i].y,
    size,
    isChanged: i === movedIdx,
  }));

  return {
    level,
    movedId: itemIds[movedIdx],
    before,
    after,
  };
}

/**
 * Monta una singola prova del Mistero del Bosco (riutilizzata anche nella Sfida Finale).
 * Osservazione iniziale: 10 secondi (con pulsante "SONO PRONTO!" per procedere prima).
 */
export function mountMysteryTrial(playArea, { trial, onPhasePrompt, onCorrect, onWrong, onTrialComplete }) {
  let active = true;
  let observeInterval = null;
  let curtainTimer = null;
  let locked = false;

  const cleanup = () => {
    active = false;
    if (observeInterval) clearInterval(observeInterval);
    if (curtainTimer) clearTimeout(curtainTimer);
  };

  playArea.innerHTML = `
    <div class="relative w-full h-full rounded-3xl overflow-hidden border-4 border-white/90 shadow-2xl bg-emerald-950">
      <img
        src="${ASSETS.sfondi.bosco}"
        alt="Scena del mistero nel bosco"
        class="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        draggable="false"
      />
      <div class="absolute inset-0 bg-emerald-950/12 pointer-events-none"></div>

      <!-- Layer oggetti della scenetta -->
      <div data-slot="diorama" class="relative w-full h-full z-10"></div>

      <!-- Barra timer fase Osserva bene (10s) + pulsante SONO PRONTO -->
      <div
        data-slot="observe-hud"
        class="absolute bottom-3 inset-x-0 z-20 flex items-center justify-center gap-2.5 sm:gap-3 px-4"
      >
        <span
          data-slot="timer-seconds"
          class="min-w-[3.2rem] text-center px-2.5 py-1 rounded-full bg-slate-900/75 text-amber-200 font-bold text-sm sm:text-base border-2 border-white/80 shadow"
        >
          10s
        </span>
        <div class="w-36 sm:w-52 h-4 rounded-full bg-slate-900/60 border-2 border-white overflow-hidden shadow">
          <div data-slot="timer-bar" class="h-full bg-gradient-to-r from-amber-300 to-lime-400 transition-all duration-100" style="width:100%"></div>
        </div>
        <button
          type="button"
          data-action="ready-now"
          class="btn-3d bg-gradient-to-b from-lime-400 to-emerald-600 text-white text-sm sm:text-lg px-5 py-1.5"
        >
          SONO PRONTO! ✓
        </button>
      </div>

      <!-- Sipario magico di foglie (2 secondi) -->
      <div
        data-slot="leaf-curtain"
        class="hidden magic-leaf-curtain absolute inset-0 z-30 flex flex-col items-center justify-center overflow-hidden"
      >
        <div class="text-5xl sm:text-6xl mb-3 animate-bounce" aria-hidden="true">✨🍂✨</div>
        <div class="text-2xl sm:text-4xl font-bold text-amber-200 drop-shadow-lg tracking-wide">
          MAGIA DEL BOSCO...
        </div>
        ${["🍂", "🍁", "🍃", "🌿", "🍂", "🍁", "🍃", "🌿", "✨", "🍁"]
          .map(
            (leaf, i) => `
          <span class="curtain-leaf" style="left:${6 + i * 9.5}%; animation-delay:${(i * 0.18).toFixed(2)}s;">${leaf}</span>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  const diorama = playArea.querySelector('[data-slot="diorama"]');
  const observeHud = playArea.querySelector('[data-slot="observe-hud"]');
  const timerSeconds = playArea.querySelector('[data-slot="timer-seconds"]');
  const timerBar = playArea.querySelector('[data-slot="timer-bar"]');
  const readyBtn = playArea.querySelector('[data-action="ready-now"]');
  const curtain = playArea.querySelector('[data-slot="leaf-curtain"]');

  const renderSceneItems = (items, interactive) => {
    diorama.innerHTML = "";
    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.changed = String(Boolean(item.isChanged));
      btn.dataset.itemId = item.id;
      btn.style.left = `${item.x}%`;
      btn.style.top = `${item.y}%`;
      btn.style.width = `clamp(${Math.round(item.size * 0.72)}px, ${(item.size / 10).toFixed(1)}vw, ${Math.round(item.size * 1.15)}px)`;
      btn.style.height = btn.style.width;
      btn.className = `absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center ${
        interactive ? "cursor-pointer transition-transform hover:scale-110 active:scale-95" : "pointer-events-none"
      }`;

      btn.setAttribute("aria-label", getForestItem(item.id).label);
      btn.innerHTML = renderForestArt(item.id, { className: "w-full h-full" });

      if (interactive) {
        btn.addEventListener("click", () => {
          if (locked || !active) return;
          if (item.isChanged) {
            locked = true;
            btn.classList.add("animate-found-hop");
            const feedbackPromise = onCorrect ? onCorrect() : null;
            Promise.resolve(feedbackPromise).then(() => {
              if (active && onTrialComplete) onTrialComplete();
            });
          } else {
            btn.classList.remove("animate-wrong-wiggle");
            void btn.offsetWidth;
            btn.classList.add("animate-wrong-wiggle");
            if (onWrong) onWrong();
          }
        });
      }

      diorama.appendChild(btn);
    });
  };

  // Fase 1: Osserva bene tutte le posizioni (10 secondi)
  renderSceneItems(trial.before, false);
  if (onPhasePrompt) {
    onPhasePrompt(
      "Osserva bene dove si trovano tutti gli elementi!",
      "Osserva bene dove si trovano tutti gli elementi nel bosco!"
    );
  }

  const startMagicCurtain = () => {
    if (!active) return;
    if (observeInterval) {
      clearInterval(observeInterval);
      observeInterval = null;
    }
    observeHud.classList.add("hidden");
    curtain.classList.remove("hidden");

    // Fase 2 -> 3 dopo 2 secondi di sipario di foglie
    curtainTimer = setTimeout(() => {
      if (!active) return;
      curtain.classList.add("hidden");
      renderSceneItems(trial.after, true);
      if (onPhasePrompt) {
        onPhasePrompt(
          "Chi si è spostato? Toccalo nella nuova posizione!",
          "Chi ha cambiato posizione nel bosco? Toccalo nella sua nuova posizione!"
        );
      }
    }, 2000);
  };

  readyBtn.addEventListener("click", startMagicCurtain);

  const TOTAL_MS = 10000;
  const startedAt = Date.now();
  observeInterval = setInterval(() => {
    if (!active) return;
    const elapsed = Date.now() - startedAt;
    const remainingMs = Math.max(0, TOTAL_MS - elapsed);
    const pct = (remainingMs / TOTAL_MS) * 100;
    timerBar.style.width = `${pct.toFixed(1)}%`;
    if (timerSeconds) {
      timerSeconds.textContent = `${Math.ceil(remainingMs / 1000)}s`;
    }
    if (elapsed >= TOTAL_MS) {
      startMagicCurtain();
    }
  }, 80);

  return cleanup;
}

export function mountGame4Mystery(container, api) {
  const frame = createBoscoGameFrame(container, {
    title: "Il Mistero del Bosco",
    totalTrials: GAME4_CONFIGS.length,
    api,
  });

  let idx = 0;
  let active = true;
  let lastMovedId = null;
  let activeTrialCleanup = null;

  const runTrial = () => {
    if (!active) return;
    if (typeof activeTrialCleanup === "function") {
      activeTrialCleanup();
      activeTrialCleanup = null;
    }
    if (idx >= GAME4_CONFIGS.length) {
      api.completeMission();
      frame.showMissionSuccess({
        missionTitle: "Il Mistero del Bosco",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const cfg = GAME4_CONFIGS[idx];
    const trial = generateDynamicMysteryTrial({
      level: cfg.level,
      itemIds: cfg.itemIds,
      size: cfg.size,
      avoidMovedId: lastMovedId,
    });
    lastMovedId = trial.movedId;

    activeTrialCleanup = mountMysteryTrial(frame.playArea, {
      trial,
      onPhasePrompt: (prompt, spokenPrompt) => {
        frame.setHeader({
          trialIndex: idx,
          total: GAME4_CONFIGS.length,
          levelLabel: trial.level,
          prompt,
          spokenPrompt,
        });
      },
      onCorrect: () => frame.celebrateCorrect(),
      onWrong: () => frame.encourageRetry(),
      onTrialComplete: () => {
        idx++;
        runTrial();
      },
    });
  };

  runTrial();

  return () => {
    active = false;
    if (typeof activeTrialCleanup === "function") activeTrialCleanup();
    frame.destroy();
  };
}
