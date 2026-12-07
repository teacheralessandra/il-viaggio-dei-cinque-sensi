import { shuffleArray } from "../../core/RandomUtils.js";
import { TEXTURES, getSpiaggiaItem, renderSpiaggiaArt, spawnBeachSparkles } from "./SpiaggiaArt.js";
import { createSpiaggiaGameFrame } from "./SpiaggiaGameKit.js";

/**
 * GIOCO 4: "IL MEMORY DELLE SENSAZIONI" (8 prove esatte)
 * - Livello 1 (3 prove, 8 carte = 4 coppie, griglia 4x2): abbina due oggetti diversi con la stessa sensazione tattile
 * - Livello 2 (3 prove, 10 carte = 5 coppie, griglia 5x2): abbina due oggetti diversi con la stessa sensazione tattile
 * - Livello 3 (2 prove, 10 carte = 5 coppie, griglia 5x2): abbina Oggetto <-> Simbolo della Sensazione
 * Nota didattica: corrispondenza semantica per sensazione tattile, così anche nei mazzi da 10 carte
 * con due coppie della stessa sensazione ogni abbinamento corretto viene sempre riconosciuto!
 */

const GAME4_TRIALS = [
  // LIVELLO 1 (3 prove, 8 carte = 4 coppie di oggetti con la stessa sensazione)
  {
    level: "Livello 1",
    mode: "object-object",
    prompt: "Abbina gli oggetti che si sentono allo stesso modo al tatto!",
    pairs: [
      { a: "piuma", b: "cotone", texture: "morbido" },
      { a: "sasso", b: "mattone", texture: "duro" },
      { a: "specchio", b: "palla_mare", texture: "liscio" },
      { a: "corteccia", b: "pigna", texture: "ruvido" },
    ],
  },
  {
    level: "Livello 1",
    mode: "object-object",
    prompt: "Trova le quattro coppie di oggetti con la stessa consistenza!",
    pairs: [
      { a: "peluche", b: "cuscino", texture: "morbido" },
      { a: "roccia", b: "noce", texture: "duro" },
      { a: "saponetta", b: "mela_liscia", texture: "liscio" },
      { a: "ananas", b: "spugna", texture: "ruvido" },
    ],
  },
  {
    level: "Livello 1",
    mode: "object-object",
    prompt: "Scopri le carte e unisci gli oggetti morbidi, duri, lisci e ruvidi!",
    pairs: [
      { a: "lana", b: "nuvola_cotone", texture: "morbido" },
      { a: "roccia", b: "legno_duro", texture: "duro" },
      { a: "vetro", b: "perla", texture: "liscio" },
      { a: "conchiglia", b: "carta_vetrata", texture: "ruvido" },
    ],
  },

  // LIVELLO 2 (3 prove, 10 carte = 5 coppie di oggetti con la stessa sensazione)
  {
    level: "Livello 2",
    mode: "object-object",
    prompt: "Trova tutte e cinque le coppie di oggetti con lo stesso tatto!",
    pairs: [
      { a: "piuma", b: "peluche", texture: "morbido" },
      { a: "sasso", b: "noce", texture: "duro" },
      { a: "specchio", b: "perla", texture: "liscio" },
      { a: "corteccia", b: "ananas", texture: "ruvido" },
      { a: "cuscino", b: "cotone", texture: "morbido" },
    ],
  },
  {
    level: "Livello 2",
    mode: "object-object",
    prompt: "Usa la memoria tattile e abbina le cinque coppie!",
    pairs: [
      { a: "lana", b: "cuscino", texture: "morbido" },
      { a: "sasso", b: "mattone", texture: "duro" },
      { a: "palla_mare", b: "saponetta", texture: "liscio" },
      { a: "pigna", b: "spugna", texture: "ruvido" },
      { a: "roccia", b: "tartaruga", texture: "duro" },
    ],
  },
  {
    level: "Livello 2",
    mode: "object-object",
    prompt: "Scopri e abbina le cinque coppie di sensazioni tattili!",
    pairs: [
      { a: "cotone", b: "nuvola_cotone", texture: "morbido" },
      { a: "martello", b: "legno_duro", texture: "duro" },
      { a: "vetro", b: "mela_liscia", texture: "liscio" },
      { a: "conchiglia", b: "carta_vetrata", texture: "ruvido" },
      { a: "specchio", b: "perla", texture: "liscio" },
    ],
  },

  // LIVELLO 3 (2 prove, 10 carte = 5 coppie: Oggetto <-> Simbolo della Sensazione!)
  {
    level: "Livello 3",
    mode: "object-symbol",
    prompt: "Abbina ogni oggetto al simbolo della sua sensazione tattile!",
    pairs: [
      { item: "piuma", texture: "morbido" },
      { item: "sasso", texture: "duro" },
      { item: "specchio", texture: "liscio" },
      { item: "corteccia", texture: "ruvido" },
      { item: "peluche", texture: "morbido" },
    ],
  },
  {
    level: "Livello 3",
    mode: "object-symbol",
    prompt: "Ultima sfida del Memory: collega tutti e cinque gli oggetti al loro simbolo!",
    pairs: [
      { item: "cuscino", texture: "morbido" },
      { item: "noce", texture: "duro" },
      { item: "palla_mare", texture: "liscio" },
      { item: "pigna", texture: "ruvido" },
      { item: "ananas", texture: "ruvido" },
    ],
  },
];

/**
 * Monta una griglia Memory delle Sensazioni (riutilizzata anche nella Prova 5 della Sfida Finale!).
 */
export function mountTextureMemoryTrial(playArea, { frame, api, pairs, mode = "object-object", onTrialComplete }) {
  const deck = shuffleArray(
    pairs.flatMap((p, idx) => {
      const texInfo = TEXTURES[p.texture];
      if (mode === "object-symbol") {
        return [
          {
            uid: `obj_${idx}_${p.item}`,
            role: "object",
            texture: p.texture,
            artId: p.item,
            border: texInfo.cardBorder,
          },
          {
            uid: `sym_${idx}_${p.texture}`,
            role: "symbol",
            texture: p.texture,
            artId: texInfo.artId,
            border: texInfo.cardBorder,
          },
        ];
      }
      return [
        {
          uid: `objA_${idx}_${p.a}`,
          role: "object",
          texture: p.texture,
          artId: p.a,
          border: texInfo.cardBorder,
        },
        {
          uid: `objB_${idx}_${p.b}`,
          role: "object",
          texture: p.texture,
          artId: p.b,
          border: texInfo.cardBorder,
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
            const item = getSpiaggiaItem(card.artId);
            const t = TEXTURES[card.texture];
            const isSymbol = card.role === "symbol";
            return `
              <button
                type="button"
                data-memory-uid="${card.uid}"
                data-card-role="${card.role}"
                data-card-texture="${card.texture}"
                data-art-id="${card.artId}"
                class="memory-card-scene ${cardSize} cursor-pointer focus:outline-none"
                aria-label="Carta coperta"
              >
                <div class="memory-card-inner">
                  <!-- Retro coperto solare da spiaggia -->
                  <div class="memory-card-face bg-gradient-to-b from-amber-300 via-yellow-400 to-orange-500 border-4 border-white shadow-xl flex flex-col items-center justify-center text-white">
                    <span class="text-4xl sm:text-5xl drop-shadow" aria-hidden="true">🐚</span>
                  </div>

                  <!-- Fronte scoperto -->
                  <div class="memory-card-face memory-card-front ${
                    isSymbol ? `bg-gradient-to-b ${t.btnBg}` : "bg-white"
                  } border-4 ${card.border} shadow-xl p-1.5 sm:p-2 flex flex-col items-center justify-between overflow-hidden">
                    <div class="flex-1 w-full flex items-center justify-center min-h-0">
                      ${renderSpiaggiaArt(card.artId, { className: "w-4/5 h-4/5" })}
                    </div>
                    <span class="text-[11px] sm:text-xs font-bold ${
                      isSymbol ? t.btnText : "text-slate-800"
                    } text-center leading-tight">
                      ${isSymbol ? `${t.emoji} ${t.upper}` : item.label}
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
      const texture = btn.dataset.cardTexture;
      const artId = btn.dataset.artId;

      if (matchedUids.has(uid) || btn.classList.contains("is-flipped")) return;

      btn.classList.add("is-flipped");
      btn.setAttribute("aria-label", getSpiaggiaItem(artId).label);

      if (!firstCard) {
        firstCard = { btn, uid, role, texture, artId };
        api.speechManager.speak(getSpiaggiaItem(artId).spoken);
        return;
      }

      // Seconda carta: verifica corrispondenza tattile
      const isMatch =
        mode === "object-symbol"
          ? firstCard.texture === texture && firstCard.role !== role
          : firstCard.texture === texture && firstCard.uid !== uid;

      if (isMatch) {
        matchedUids.add(firstCard.uid);
        matchedUids.add(uid);
        const cardA = firstCard.btn;
        const cardB = btn;
        firstCard = null;

        cardA.querySelector(".memory-card-front")?.classList.add("ring-4", "ring-emerald-400");
        cardB.querySelector(".memory-card-front")?.classList.add("ring-4", "ring-emerald-400");
        spawnBeachSparkles(cardA);
        spawnBeachSparkles(cardB);

        const allMatched = matchedUids.size === deck.length;
        if (allMatched) {
          busy = true;
          frame.celebrateCorrect().then(() => {
            if (active && onTrialComplete) onTrialComplete();
          });
        } else {
          api.speechManager.speak(getSpiaggiaItem(artId).spoken);
        }
      } else {
        busy = true;
        api.speechManager.speak(getSpiaggiaItem(artId).spoken);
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

export function mountGame4TextureMemory(container, api) {
  const frame = createSpiaggiaGameFrame(container, {
    title: "Il Memory delle Sensazioni",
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
        missionTitle: "Il Memory delle Sensazioni",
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

    trialCleanup = mountTextureMemoryTrial(frame.playArea, {
      frame,
      api,
      pairs: trial.pairs,
      mode: trial.mode,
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
