/**
 * RandomUtils.js — Utilità condivise di mescolamento casuale (shuffle)
 * per tutti i mondi (attuali e futuri) de "Il Viaggio dei Cinque Sensi".
 * Garantisce che l'ordine delle card/opzioni cambi sempre a ogni prova e a ogni partita.
 */

export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Mescola casualmente le opzioni di una prova a risposta singola evitando che
 * il pulsante corretto cada nella stessa posizione della prova precedente.
 * Restituisce { items, targetIndex }.
 */
export function shuffleOptionsAvoidingRepeat(options, targetKey, lastTargetIndex = -1) {
  if (!Array.isArray(options) || options.length <= 1) {
    return { items: [...(options || [])], targetIndex: 0 };
  }

  let shuffled = shuffleArray(options);
  let targetIndex = shuffled.indexOf(targetKey);
  let guard = 0;

  while (lastTargetIndex >= 0 && targetIndex === lastTargetIndex && guard < 16) {
    shuffled = shuffleArray(options);
    targetIndex = shuffled.indexOf(targetKey);
    guard++;
  }

  return { items: shuffled, targetIndex };
}

/**
 * Mescola casualmente le card di una prova sequenziale:
 * - Con 2 card (es. Livello 1): mescolamento casuale 50/50 evitando ripetizioni identiche
 *   (così il bambino non può né andare sempre da sinistra a destra né sempre da destra a sinistra!).
 * - Con 3+ card: mescolamento casuale garantendo che la sequenza non appaia già ordinata
 *   esattamente da sinistra a destra a partire dalla prima card.
 */
export function shuffleSequenceCards(optionKeys, sequenceKeys, lastFirstSlotMatchesSeq0 = null) {
  const opts = [...optionKeys];
  if (opts.length <= 1) return opts;

  if (opts.length === 2 && sequenceKeys.length === 2) {
    // 50/50 casuale, variando rispetto alla prova precedente se identica
    let shuffled = shuffleArray(opts);
    const firstMatches = shuffled[0] === sequenceKeys[0];
    if (lastFirstSlotMatchesSeq0 !== null && firstMatches === lastFirstSlotMatchesSeq0 && Math.random() < 0.75) {
      shuffled = [shuffled[1], shuffled[0]];
    }
    return shuffled;
  }

  let shuffled = shuffleArray(opts);
  const startsInExactOrder = (arr) =>
    sequenceKeys.every((key, idx) => arr[idx] === key);

  let guard = 0;
  while (startsInExactOrder(shuffled) && guard < 20) {
    shuffled = shuffleArray(opts);
    guard++;
  }
  if (startsInExactOrder(shuffled)) {
    return [...shuffled.slice(1), shuffled[0]];
  }
  return shuffled;
}
