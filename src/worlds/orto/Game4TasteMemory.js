import { shuffleArray } from "../../core/RandomUtils.js";
import { TASTES, getOrtoItem, renderOrtoArt, spawnTasteSparkles } from "./OrtoArt.js";
import { createOrtoGameFrame } from "./OrtoGameKit.js";

/**
 * GIOCO 4: "IL MEMORY DEI SAPORI" (8 prove esatte)
 * Abbinamento Alimento <-> Simbolo del Sapore (Dolce 🍯, Salato 🧂, Aspro 🍋, Amaro ☕):
 * - Livello 1 (3 prove, 8 carte = 4 coppie, griglia 4x2)
 * - Livello 2 (3 prove, 10 carte = 5 coppie, griglia 5x2)
 * - Livello 3 (2 prove, 10 carte = 5 coppie miste di orto e cucina, griglia 5x2)
 * Nota didattica: nelle griglie da 10 carte dove uno stesso sapore compare due volte,
 * ogni alimento si abbina correttamente a QUALSIASI carta simbolo del suo stesso sapore!
 */

const GAME4_TRIALS = [
  // LIVELLO 1 (3 prove, 8 carte = 4 coppie)
  {
    level: "Livello 1",
    prompt: "Abbina ogni alimento al simbolo del suo sapore!",
    pairs: [
      { food: "fragola", taste: "dolce" },
      { food: "patatine", taste: "salato" },
      { food: "limone", taste: "aspro" },
      { food: "caffe", taste: "amaro" },
    ],
  },
  {
    level: "Livello 1",
    prompt: "Scopri le carte e abbina i quattro sapori dell'orto!",
    pairs: [
      { food: "torta", taste: "dolce" },
      { food: "formaggio", taste: "salato" },
      { food: "kiwi", taste: "aspro" },
      { food: "radicchio", taste: "amaro" },
    ],
  },
  {
    level: "Livello 1",
    prompt: "Trova le quattro coppie tra alimenti e sapori!",
    pairs: [
      { food: "gelato", taste: "dolce" },
      { food: "olive", taste: "salato" },
      { food: "pompelmo", taste: "aspro" },
      { food: "cacao_amaro", taste: "amaro" },
    ],
  },

  // LIVELLO 2 (3 prove, 10 carte = 5 coppie)
  {
    level: "Livello 2",
    prompt: "Abbina tutti e cinque gli alimenti al loro sapore!",
    pairs: [
      { food: "mela", taste: "dolce" },
      { food: "salatini", taste: "salato" },
      { food: "lime", taste: "aspro" },
      { food: "caffe", taste: "amaro" },
      { food: "biscotti", taste: "dolce" },
    ],
  },
  {
    level: "Livello 2",
    prompt: "Usa la memoria e trova le cinque coppie di sapori!",
    pairs: [
      { food: "caramella", taste: "dolce" },
      { food: "pane_salato", taste: "salato" },
      { food: "limone", taste: "aspro" },
      { food: "cicoria", taste: "amaro" },
      { food: "olive", taste: "salato" },
    ],
  },
  {
    level: "Livello 2",
    prompt: "Scopri le carte e collega ogni cibo al simbolo giusto!",
    pairs: [
      { food: "banana", taste: "dolce" },
      { food: "patatine", taste: "salato" },
      { food: "kiwi", taste: "aspro" },
      { food: "cacao_amaro", taste: "amaro" },
      { food: "pompelmo", taste: "aspro" },
    ],
  },

  // LIVELLO 3 (2 prove, 10 carte = 5 coppie miste di orto e cucina)
  {
    level: "Livello 3",
    prompt: "Sfida da chef! Abbina i cinque alimenti dell'orto e della cucina!",
    pairs: [
      { food: "pesca", taste: "dolce" },
      { food: "formaggio", taste: "salato" },
      { food: "ribes", taste: "aspro" },
      { food: "radicchio", taste: "amaro" },
      { food: "carciofo", taste: "amaro" },
    ],
  },
  {
    level: "Livello 3",
    prompt: "Ultima sfida del Memory: trova tutte e cinque le coppie!",
    pairs: [
      { food: "miele", taste: "dolce" },
      { food: "cracker", taste: "salato" },
      { food: "aceto", taste: "aspro" },
      { food: "cicoria", taste: "amaro" },
      { food: "pera", taste: "dolce" },
    ],
  },
];

/**
 * Monta una griglia Memory Alimento <-> Sapore (riutilizzata anche nella Prova 5 della Sfida Finale!).
 */
export function mountTasteMemoryTrial(playArea, { frame, api, pairs, onTrialComplete }) {
  const deck = shuffleArray(
    pairs.flatMap((p, idx) => {
      const tasteInfo = TASTES[p.taste];
      return [
        {
          uid: `food_${idx}_${p.food}`,
          role: "food",
          taste: p.taste,
          artId: p.food,
          border: tasteInfo.cardBorder,
        },
        {
          uid: `taste_${idx}_${p.taste}`,
          role: "taste",
          taste: p.taste,
          artId: tasteInfo.artId,
          border: tasteInfo.cardBorder,
        },
      ];
    })
  );

  const matchedUids = new Set();
  let firstCard = null;
  let busy = false;
  let active = true;
  let flipBackTimer = null;

  const isTen = deck.length >= 10;
  const isEight = deck.length === 8;
  const gridCols = isTen ? "grid-cols-5" : isEight ? "grid-cols-4" : "grid-cols-3";
  const gridGap = isTen ? "gap-2.5 sm:gap-3.5 md:gap-4" : "gap-3 sm:gap-4";
  const cardSize = isTen
    ? "w-[min(17.5vw,21vh)] h-[min(17.5vw,21vh)] min-w-[82px] min-h-[82px] max-w-[164px] max-h-[164px]"
    : isEight
      ? "w-[min(21vw,23vh)] h-[min(21vw,23vh)] min-w-[92px] min-h-[92px] max-w-[172px] max-h-[172px]"
      : "w-[24vh] h-[24vh] min-w-[104px] min-h-[104px] max-w-[168px] max-h-[168px]";

  playArea.innerHTML = `
    <div class="w-full h-full min-h-0 flex flex-col items-center justify-center px-2 py-1 overflow-hidden">
      <div class="grid ${gridCols} ${gridGap} items-center justify-items-center">
        ${deck
          .map((card) => {
            const item = getOrtoItem(card.artId);
            const t = TASTES[card.taste];
            const isTasteSymbol = card.role === "taste";
            return `
              <button
                type="button"
                data-memory-uid="${card.uid}"
                data-card-role="${card.role}"
                data-card-taste="${card.taste}"
                data-art-id="${card.artId}"
                class="memory-card-scene ${cardSize} cursor-pointer focus:outline-none"
                aria-label="Carta coperta"
              >
                <div class="memory-card-inner">
                  <!-- Retro coperto verde orto -->
                  <div class="memory-card-face bg-gradient-to-b from-lime-400 via-emerald-500 to-green-700 border-4 border-white shadow-xl flex flex-col items-center justify-center text-white">
                    <span class="text-4xl sm:text-5xl drop-shadow" aria-hidden="true">🥕</span>
                  </div>

                  <!-- Fronte scoperto -->
                  <div class="memory-card-face memory-card-front ${
                    isTasteSymbol ? `bg-gradient-to-b ${t.btnBg}` : "bg-white"
                  } border-4 ${card.border} shadow-xl p-1.5 sm:p-2 flex flex-col items-center justify-between overflow-hidden">
                    <div class="flex-1 w-full flex items-center justify-center min-h-0">
                      ${renderOrtoArt(card.artId, { className: "w-4/5 h-4/5" })}
                    </div>
                    <span class="text-[11px] sm:text-xs font-bold ${
                      isTasteSymbol ? t.btnText : "text-slate-800"
                    } text-center leading-tight">
                      ${isTasteSymbol ? `${t.emoji} ${t.upper}` : item.label}
                    </span>
                  </div>
                </div>
              </button>
            `;
          })
          .join("")}
      </div>
    </div>
  `;

  const cardButtons = Array.from(playArea.querySelectorAll("[data-memory-uid]"));

  cardButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (busy || !active) return;
      const uid = btn.dataset.memoryUid;
      const role = btn.dataset.cardRole;
      const taste = btn.dataset.cardTaste;
      const artId = btn.dataset.artId;

      if (matchedUids.has(uid) || btn.classList.contains("is-flipped")) return;

      btn.classList.add("is-flipped");
      btn.setAttribute("aria-label", getOrtoItem(artId).label);

      if (!firstCard) {
        firstCard = { btn, uid, role, taste, artId };
        api.speechManager.speak(getOrtoItem(artId).spoken);
        return;
      }

      // Seconda carta: match valido se hanno lo STESSO sapore e uno è alimento e l'altro è simbolo del sapore!
      const isMatch = firstCard.taste === taste && firstCard.role !== role;
      if (isMatch) {
        matchedUids.add(firstCard.uid);
        matchedUids.add(uid);
        const cardA = firstCard.btn;
        const cardB = btn;
        firstCard = null;

        cardA.querySelector(".memory-card-front")?.classList.add("ring-4", "ring-emerald-400");
        cardB.querySelector(".memory-card-front")?.classList.add("ring-4", "ring-emerald-400");
        spawnTasteSparkles(cardA);
        spawnTasteSparkles(cardB);

        const allMatched = matchedUids.size === deck.length;
        if (allMatched) {
          busy = true;
          frame.celebrateCorrect().then(() => {
            if (active && onTrialComplete) onTrialComplete();
          });
        } else {
          api.speechManager.speak(getOrtoItem(artId).spoken);
        }
      } else {
        busy = true;
        api.speechManager.speak(getOrtoItem(artId).spoken);
        const cardA = firstCard.btn;
        const cardB = btn;
        firstCard = null;

        flipBackTimer = setTimeout(() => {
          if (!active) return;
          cardA.classList.remove("is-flipped");
          cardB.classList.remove("is-flipped");
          cardA.setAttribute("aria-label", "Carta coperta");
          cardB.setAttribute("aria-label", "Carta coperta");
          busy = false;
        }, 900);
      }
    });
  });

  return () => {
    active = false;
    if (flipBackTimer) clearTimeout(flipBackTimer);
  };
}

export function mountGame4TasteMemory(container, api) {
  const frame = createOrtoGameFrame(container, {
    title: "Il Memory dei Sapori",
    totalTrials: GAME4_TRIALS.length,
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

    if (idx >= GAME4_TRIALS.length) {
      api.completeMission();
      frame.showMissionSuccess({
        missionTitle: "Il Memory dei Sapori",
        onDone: () => api.exitToMissions(),
      });
      return;
    }

    const trial = GAME4_TRIALS[idx];
    frame.setHeader({
      trialIndex: idx,
      total: GAME4_TRIALS.length,
      levelLabel: trial.level,
      prompt: trial.prompt,
      icon: "🃏",
    });

    trialCleanup = mountTasteMemoryTrial(frame.playArea, {
      frame,
      api,
      pairs: trial.pairs,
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
