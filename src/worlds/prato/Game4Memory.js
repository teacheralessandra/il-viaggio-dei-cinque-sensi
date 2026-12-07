import { shuffleArray } from "../../core/RandomUtils.js";
import { renderPratoArt, getPratoItem, spawnScentSparkles } from "./PratoArt.js";
import { createPratoGameFrame } from "./PratoGameKit.js";

/**
 * GIOCO 4: "IL MEMORY DEI PROFUMI" (8 prove esatte)
 * - Livello 1 (3 prove, 8 carte = 4 coppie identiche, griglia 4x2)
 * - Livello 2 (3 prove, 10 carte = 5 coppie identiche, griglia 5x2)
 * - Livello 3 (2 prove, 10 carte = 5 coppie di ASSOCIAZIONE FONTE <-> PRODOTTO PROFUMATO, griglia 5x2)
 * Tessere sempre mescolate casualmente; scoprendo una carta la voce narrante ne pronuncia il nome!
 */

const GAME4_TRIALS = [
  // LIVELLO 1 (3 prove, 8 carte = 4 coppie identiche)
  {
    level: "Livello 1",
    prompt: "Trova le quattro coppie di profumi uguali!",
    pairs: [
      { pairId: "rosa", a: "rosa", b: "rosa" },
      { pairId: "limone", a: "limone", b: "limone" },
      { pairId: "fragola", a: "fragola", b: "fragola" },
      { pairId: "lavanda", a: "lavanda", b: "lavanda" },
    ],
  },
  {
    level: "Livello 1",
    prompt: "Scopri le carte e trova le quattro coppie profumate!",
    pairs: [
      { pairId: "lavanda", a: "lavanda", b: "lavanda" },
      { pairId: "arancia", a: "arancia", b: "arancia" },
      { pairId: "menta", a: "menta", b: "menta" },
      { pairId: "gelsomino", a: "gelsomino", b: "gelsomino" },
    ],
  },
  {
    level: "Livello 1",
    prompt: "Abbina le quattro coppie di profumi di casa!",
    pairs: [
      { pairId: "pane", a: "pane", b: "pane" },
      { pairId: "sapone", a: "sapone", b: "sapone" },
      { pairId: "caffe", a: "caffe", b: "caffe" },
      { pairId: "biscotti", a: "biscotti", b: "biscotti" },
    ],
  },

  // LIVELLO 2 (3 prove, 10 carte = 5 coppie identiche)
  {
    level: "Livello 2",
    prompt: "Trova tutte e cinque le coppie di profumi!",
    pairs: [
      { pairId: "rosa", a: "rosa", b: "rosa" },
      { pairId: "lavanda", a: "lavanda", b: "lavanda" },
      { pairId: "limone", a: "limone", b: "limone" },
      { pairId: "fragola", a: "fragola", b: "fragola" },
      { pairId: "menta", a: "menta", b: "menta" },
    ],
  },
  {
    level: "Livello 2",
    prompt: "Usa la memoria e abbina le cinque coppie!",
    pairs: [
      { pairId: "menta", a: "menta", b: "menta" },
      { pairId: "arancia", a: "arancia", b: "arancia" },
      { pairId: "biscotti", a: "biscotti", b: "biscotti" },
      { pairId: "sapone", a: "sapone", b: "sapone" },
      { pairId: "pesca", a: "pesca", b: "pesca" },
    ],
  },
  {
    level: "Livello 2",
    prompt: "Scopri e abbina le cinque coppie del prato e della casa!",
    pairs: [
      { pairId: "gelsomino", a: "gelsomino", b: "gelsomino" },
      { pairId: "caffe", a: "caffe", b: "caffe" },
      { pairId: "pane", a: "pane", b: "pane" },
      { pairId: "rosa", a: "rosa", b: "rosa" },
      { pairId: "lavanda", a: "lavanda", b: "lavanda" },
    ],
  },

  // LIVELLO 3 (2 prove, 10 carte = 5 coppie di ASSOCIAZIONE FONTE <-> PRODOTTO PROFUMATO!)
  {
    level: "Livello 3",
    isAssociation: true,
    prompt: "Abbina ogni fonte della natura al suo prodotto profumato!",
    pairs: [
      { pairId: "lavanda_profumo", a: "lavanda", b: "profumo_lavanda", border: "border-purple-400" },
      { pairId: "limone_spicchio", a: "limone", b: "spicchio_limone", border: "border-yellow-400" },
      { pairId: "caffe_tazzina", a: "chicchi_caffe", b: "caffe", border: "border-amber-600" },
      { pairId: "rosa_sapone", a: "petali_rosa", b: "sapone_rosa", border: "border-rose-400" },
      { pairId: "menta_caramella", a: "menta", b: "caramella_menta", border: "border-emerald-400" },
    ],
  },
  {
    level: "Livello 3",
    isAssociation: true,
    prompt: "Unisci ogni ingrediente profumato a ciò che nasce da lui!",
    pairs: [
      { pairId: "grano_pane", a: "spiga_grano", b: "pane", border: "border-amber-400" },
      { pairId: "lavanda_profumo", a: "lavanda", b: "profumo_lavanda", border: "border-purple-400" },
      { pairId: "rosa_sapone", a: "petali_rosa", b: "sapone_rosa", border: "border-rose-400" },
      { pairId: "menta_caramella", a: "menta", b: "caramella_menta", border: "border-emerald-400" },
      { pairId: "arancia_fetta", a: "arancia", b: "arancia_tagliata", border: "border-orange-400" },
    ],
  },
];

/**
 * Monta una griglia Memory (riutilizzata anche nella Prova 5 della Sfida Finale!).
 */
export function mountMemoryTrial(playArea, { frame, api, pairs, isAssociation = false, onTrialComplete }) {
  const deck = shuffleArray(
    pairs.flatMap((p) => [
      { uid: `${p.pairId}_a`, pairId: p.pairId, artId: p.a, border: p.border || "border-fuchsia-300" },
      { uid: `${p.pairId}_b`, pairId: p.pairId, artId: p.b, border: p.border || "border-fuchsia-300" },
    ])
  );

  const matchedPairs = new Set();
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
            const item = getPratoItem(card.artId);
            return `
              <button
                type="button"
                data-memory-uid="${card.uid}"
                data-pair-id="${card.pairId}"
                data-art-id="${card.artId}"
                class="memory-card-scene ${cardSize} cursor-pointer focus:outline-none"
                aria-label="Carta coperta"
              >
                <div class="memory-card-inner">
                  <!-- Retro coperto -->
                  <div class="memory-card-face bg-gradient-to-b from-fuchsia-400 via-purple-500 to-violet-600 border-4 border-white shadow-xl flex flex-col items-center justify-center text-white">
                    <span class="text-4xl sm:text-5xl drop-shadow" aria-hidden="true">🌸</span>
                  </div>

                  <!-- Fronte scoperto -->
                  <div class="memory-card-face memory-card-front bg-white border-4 ${
                    isAssociation ? card.border : "border-amber-300"
                  } shadow-xl p-2 flex flex-col items-center justify-between overflow-hidden">
                    <div class="flex-1 w-full flex items-center justify-center min-h-0">
                      ${renderPratoArt(card.artId, { className: "w-4/5 h-4/5" })}
                    </div>
                    <span class="text-[11px] sm:text-xs font-bold text-slate-800 text-center leading-tight">
                      ${item.label}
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
      const pairId = btn.dataset.pairId;
      const artId = btn.dataset.artId;

      if (matchedPairs.has(pairId) || btn.classList.contains("is-flipped")) return;

      btn.classList.add("is-flipped");
      btn.setAttribute("aria-label", getPratoItem(artId).label);

      if (!firstCard) {
        firstCard = { btn, uid, pairId, artId };
        api.speechManager.speak(getPratoItem(artId).spoken);
        return;
      }

      // Seconda carta scoperta
      if (firstCard.pairId === pairId) {
        matchedPairs.add(pairId);
        const cardA = firstCard.btn;
        const cardB = btn;
        firstCard = null;

        cardA.querySelector(".memory-card-front")?.classList.add("ring-4", "ring-emerald-400", "bg-emerald-50");
        cardB.querySelector(".memory-card-front")?.classList.add("ring-4", "ring-emerald-400", "bg-emerald-50");
        spawnScentSparkles(cardA);
        spawnScentSparkles(cardB);

        const allMatched = matchedPairs.size === pairs.length;
        if (allMatched) {
          busy = true;
          frame.celebrateCorrect().then(() => {
            if (active && onTrialComplete) onTrialComplete();
          });
        } else {
          api.speechManager.speak(getPratoItem(artId).spoken);
        }
      } else {
        busy = true;
        api.speechManager.speak(getPratoItem(artId).spoken);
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

export function mountGame4Memory(container, api) {
  const frame = createPratoGameFrame(container, {
    title: "Il Memory dei Profumi",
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
        missionTitle: "Il Memory dei Profumi",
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

    trialCleanup = mountMemoryTrial(frame.playArea, {
      frame,
      api,
      pairs: trial.pairs,
      isAssociation: Boolean(trial.isAssociation),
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
