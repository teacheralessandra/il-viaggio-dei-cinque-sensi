import { enableTouchDrag } from "../../core/TouchDragHelper.js";
import { renderForestArt, getForestItem } from "./ForestArt.js";
import { createBoscoGameFrame, shuffleArray, derangeOrder } from "./BoscoGameKit.js";

/**
 * GIOCO 2: "CHI SI NASCONDE NELL'OMBRA?" (8 prove)
 * - Livello 1 (3 prove): 1 sagoma grande + 3 opzioni colorate
 * - Livello 2 (3 prove): 1 sagoma con dettagli fini + 4 opzioni colorate
 * - Livello 3 (2 prove): 3 sagome affiancate + 3 immagini colorate (clic o trascinamento!)
 */

const GAME2_TRIALS = [
  // LIVELLO 1 (1 sagoma vs 3 opzioni)
  { type: "single", level: "Livello 1", prompt: "Chi si nasconde in questa ombra?", target: "squirrel", options: ["squirrel", "butterfly_orange", "mushroom"] },
  { type: "single", level: "Livello 1", prompt: "Indovina l'ombra misteriosa!", target: "butterfly_orange", options: ["butterfly_orange", "hedgehog", "acorn"] },
  { type: "single", level: "Livello 1", prompt: "Quale elemento corrisponde all'ombra?", target: "mushroom", options: ["mushroom", "owl", "fox"] },

  // LIVELLO 2 (1 sagoma dettagliata vs 4 opzioni)
  { type: "single", level: "Livello 2", prompt: "Osserva bene i dettagli dell'ombra!", target: "fox", options: ["fox", "squirrel", "rabbit", "hedgehog"] },
  { type: "single", level: "Livello 2", prompt: "Chi ha questa sagoma pungente?", target: "hedgehog", options: ["hedgehog", "owl", "fox", "snail"] },
  { type: "single", level: "Livello 2", prompt: "Quale animale del bosco è questo?", target: "owl", options: ["owl", "rabbit", "eagle", "squirrel"] },

  // LIVELLO 3 (3 sagome affiancate da abbinare a 3 immagini!)
  { type: "multi", level: "Livello 3", prompt: "Abbina ogni animale alla sua ombra!", pairs: ["squirrel", "rabbit", "fox"] },
  { type: "multi", level: "Livello 3", prompt: "Abbina tutte e tre le ombre!", pairs: ["owl", "hedgehog", "butterfly_orange"] },
];

/**
 * Singola sagoma -> scegli tra 3 o 4 opzioni (oppure modalità inversa: 1 colorato -> scegli tra 4 sagome simili!).
 */
export function mountSingleShadowTrial(
  playArea,
  { target, options, reverseSimilarShadows = false, onCorrect, onWrong, onTrialComplete }
) {
  const shuffled = shuffleArray(options);
  let locked = false;

  playArea.innerHTML = `
    <div class="w-full h-full min-h-0 flex flex-col items-center justify-evenly gap-3 sm:gap-4 px-2 py-1 overflow-hidden">
      <!-- Box principale sagoma / riferimento (dimensione responsiva, mai sovrapposta) -->
      <div
        data-role="shadow-box"
        class="relative flex-shrink-0 w-[25vh] h-[25vh] min-w-[128px] min-h-[128px] max-w-[196px] max-h-[196px] rounded-3xl bg-gradient-to-b from-amber-100/95 to-yellow-200/95 border-4 border-amber-400 shadow-2xl flex items-center justify-center p-4"
      >
        ${renderForestArt(target, {
          className: "w-full h-full",
          silhouette: !reverseSimilarShadows,
        })}
      </div>

      <!-- Opzioni cliccabili (tutte interamente visibili, zero tagli in basso) -->
      <div
        data-role="shadow-options"
        class="w-full max-w-3xl flex-shrink-0 grid ${
          shuffled.length === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4"
        } gap-3 sm:gap-4 items-center justify-items-center"
      >
        ${shuffled
          .map(
            (id) => `
          <button
            type="button"
            data-option-id="${id}"
            class="mission-card flex flex-col items-center justify-center p-2.5 sm:p-3.5 w-[20vh] h-[20vh] min-w-[100px] min-h-[100px] max-w-[156px] max-h-[156px]"
            aria-label="${getForestItem(id).label}"
          >
            ${renderForestArt(id, {
              className: "w-4/5 h-4/5",
              silhouette: reverseSimilarShadows,
            })}
          </button>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  const shadowBox = playArea.querySelector('[data-role="shadow-box"]');
  playArea.querySelectorAll("[data-option-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (locked) return;
      const picked = btn.dataset.optionId;
      if (picked === target) {
        locked = true;
        btn.classList.add("ring-4", "ring-emerald-400", "bg-emerald-50", "animate-found-hop");
        // Rivela i colori nella sagoma centrale!
        shadowBox.innerHTML = `
          ${renderForestArt(target, { className: "w-full h-full animate-star-pop", silhouette: false })}
          <span class="absolute -bottom-3 px-4 py-1 rounded-full bg-emerald-600 text-white font-bold text-sm sm:text-base border-2 border-white shadow">
            ${getForestItem(target).label.toUpperCase()}
          </span>
        `;
        const feedbackPromise = onCorrect ? onCorrect() : null;
        Promise.resolve(feedbackPromise).then(() => {
          if (onTrialComplete) onTrialComplete();
        });
      } else {
        btn.classList.remove("animate-wrong-wiggle");
        void btn.offsetWidth;
        btn.classList.add("animate-wrong-wiggle");
        if (onWrong) onWrong();
      }
    });
  });
}

/**
 * Livello 3 & Sfida Finale: 3 sagome affiancate + 3 card colorate (clicca o trascina!).
 */
export function mountMultiShadowTrial(playArea, { pairs, onCorrectPair, onWrong, onTrialComplete }) {
  const shadowsOrder = shuffleArray(pairs);
  // Mescola SEMPRE le card colorate con derangement: nessuna card mai allineata sotto la propria ombra!
  const cardsOrder = derangeOrder(shadowsOrder);
  const matched = new Set();
  let selectedId = null;
  let locked = false;

  playArea.innerHTML = `
    <div class="w-full h-full min-h-0 flex flex-col items-center justify-evenly gap-2 sm:gap-3 px-2 py-1 overflow-hidden">
      <!-- 3 Sagome affiancate -->
      <div class="w-full max-w-3xl flex-shrink-0 grid grid-cols-3 gap-3 sm:gap-5 items-center justify-items-center">
        ${shadowsOrder
          .map(
            (id) => `
          <button
            type="button"
            data-shadow-slot="${id}"
            class="relative rounded-3xl bg-amber-100/90 border-4 border-dashed border-amber-500 shadow-xl p-2.5 sm:p-3.5 w-[20vh] h-[20vh] min-w-[96px] min-h-[96px] max-w-[152px] max-h-[152px] flex items-center justify-center cursor-pointer transition-all hover:scale-105"
            aria-label="Ombra di ${getForestItem(id).label}"
          >
            ${renderForestArt(id, { className: "w-4/5 h-4/5", silhouette: true })}
          </button>
        `
          )
          .join("")}
      </div>

      <div class="flex-shrink-0 text-xs sm:text-sm font-bold text-amber-100 bg-emerald-950/65 px-4 py-1 rounded-full border border-amber-300/60">
        Tocca (o trascina) un'immagine e poi tocca la sua ombra!
      </div>

      <!-- 3 Card colorate -->
      <div class="w-full max-w-3xl flex-shrink-0 grid grid-cols-3 gap-3 sm:gap-5 items-center justify-items-center">
        ${cardsOrder
          .map(
            (id) => `
          <button
            type="button"
            draggable="true"
            data-color-card="${id}"
            class="mission-card p-2.5 sm:p-3.5 w-[19vh] h-[19vh] min-w-[92px] min-h-[92px] max-w-[144px] max-h-[144px] flex flex-col items-center justify-center"
            aria-label="${getForestItem(id).label}"
          >
            ${renderForestArt(id, { className: "w-4/5 h-4/5", silhouette: false })}
          </button>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  const colorCards = Array.from(playArea.querySelectorAll("[data-color-card]"));
  const shadowSlots = Array.from(playArea.querySelectorAll("[data-shadow-slot]"));

  const updateSelectionUI = () => {
    colorCards.forEach((c) => {
      const isSel = c.dataset.colorCard === selectedId;
      c.classList.toggle("ring-4", isSel);
      c.classList.toggle("ring-amber-400", isSel);
      c.classList.toggle("-translate-y-2", isSel);
    });
  };

  const tryMatch = (cardId, slotEl) => {
    if (locked || !cardId) return;
    const slotId = slotEl.dataset.shadowSlot;
    if (matched.has(slotId) || matched.has(cardId)) return;

    if (cardId === slotId) {
      matched.add(slotId);
      selectedId = null;
      updateSelectionUI();

      slotEl.classList.remove("border-dashed", "border-amber-500", "bg-amber-100/90");
      slotEl.classList.add("border-emerald-500", "bg-emerald-50", "ring-4", "ring-emerald-300");
      slotEl.innerHTML = `
        ${renderForestArt(slotId, { className: "w-4/5 h-4/5 animate-star-pop", silhouette: false })}
        <span class="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-emerald-500 text-white font-bold flex items-center justify-center border-2 border-white shadow">✓</span>
      `;

      const usedCard = playArea.querySelector(`[data-color-card="${cardId}"]`);
      if (usedCard) {
        usedCard.classList.add("opacity-30", "pointer-events-none", "scale-90");
      }

      const allDone = matched.size === pairs.length;
      const feedbackPromise = onCorrectPair ? onCorrectPair(allDone) : null;
      if (allDone) {
        locked = true;
        Promise.resolve(feedbackPromise).then(() => {
          if (onTrialComplete) onTrialComplete();
        });
      }
    } else {
      slotEl.classList.remove("animate-wrong-wiggle");
      void slotEl.offsetWidth;
      slotEl.classList.add("animate-wrong-wiggle");
      if (onWrong) onWrong();
    }
  };

  const touchDragCleanups = [];
  colorCards.forEach((card) => {
    const id = card.dataset.colorCard;
    card.addEventListener("click", () => {
      if (matched.has(id) || locked) return;
      selectedId = selectedId === id ? null : id;
      updateSelectionUI();
    });
    card.addEventListener("dragstart", (e) => {
      if (matched.has(id) || locked) {
        e.preventDefault();
        return;
      }
      selectedId = id;
      updateSelectionUI();
      e.dataTransfer?.setData("text/plain", id);
    });
    touchDragCleanups.push(
      enableTouchDrag({
        sourceEl: card,
        getTargets: () => shadowSlots,
        canDrag: () => !matched.has(id) && !locked,
        onDragStart: () => {
          selectedId = id;
          updateSelectionUI();
        },
        onDropTarget: (slotEl) => tryMatch(id, slotEl),
        highlightClasses: ["bg-yellow-200", "ring-4", "ring-yellow-300"],
      })
    );
  });

  shadowSlots.forEach((slot) => {
    slot.addEventListener("click", () => {
      if (!selectedId) {
        slot.classList.remove("animate-wrong-wiggle");
        void slot.offsetWidth;
        slot.classList.add("animate-wrong-wiggle");
        return;
      }
      tryMatch(selectedId, slot);
    });
    slot.addEventListener("dragover", (e) => {
      e.preventDefault();
      slot.classList.add("bg-yellow-200");
    });
    slot.addEventListener("dragleave", () => {
      slot.classList.remove("bg-yellow-200");
    });
    slot.addEventListener("drop", (e) => {
      e.preventDefault();
      slot.classList.remove("bg-yellow-200");
      const draggedId = e.dataTransfer?.getData("text/plain") || selectedId;
      tryMatch(draggedId, slot);
    });
  });

  return () => {
    touchDragCleanups.forEach((fn) => fn());
  };
}

export function mountGame2Shadows(container, api) {
  const frame = createBoscoGameFrame(container, {
    title: "Chi si Nasconde nell'Ombra?",
    totalTrials: GAME2_TRIALS.length,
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
    if (idx >= GAME2_TRIALS.length) {
      api.completeMission();
      frame.showMissionSuccess({
        missionTitle: "Chi si Nasconde nell'Ombra?",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = GAME2_TRIALS[idx];
    frame.setHeader({
      trialIndex: idx,
      total: GAME2_TRIALS.length,
      levelLabel: trial.level,
      prompt: trial.prompt,
    });

    if (trial.type === "single") {
      mountSingleShadowTrial(frame.playArea, {
        target: trial.target,
        options: trial.options,
        onCorrect: () => frame.celebrateCorrect(),
        onWrong: () => frame.encourageRetry(),
        onTrialComplete: () => {
          idx++;
          runTrial();
        },
      });
    } else {
      trialCleanup = mountMultiShadowTrial(frame.playArea, {
        pairs: trial.pairs,
        onCorrectPair: () => frame.celebrateCorrect(),
        onWrong: () => frame.encourageRetry(),
        onTrialComplete: () => {
          idx++;
          runTrial();
        },
      });
    }
  };

  runTrial();

  return () => {
    active = false;
    if (typeof trialCleanup === "function") trialCleanup();
    frame.destroy();
  };
}
