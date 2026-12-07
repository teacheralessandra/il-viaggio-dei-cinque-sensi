import { audioManager } from "./AudioManager.js";

/**
 * SpeechManager: sintesi vocale naturale (window.speechSynthesis, it-IT)
 * - Seleziona con priorità le voci italiane naturali/neurali disponibili nel sistema
 *   (Natural, Online, Google italiano, Microsoft Elsa/Isabella, ecc.)
 * - Tono caldo, dolce ed espressivo per bambini di 6 anni (rate: 0.94, pitch: 1.08)
 * - Inserisce brevi pause naturali sulla punteggiatura
 * - Coordinato con AudioManager per evitare sovrapposizioni con voci e video di Milo
 */
export class SpeechManager {
  constructor() {
    this.supported =
      typeof window !== "undefined" && "speechSynthesis" in window;
    this.italianVoice = null;
    this._speakSeq = 0;
    this._pauseTimer = null;

    if (this.supported) {
      this._loadVoices();
      window.speechSynthesis.onvoiceschanged = () => this._loadVoices();
    }
  }

  _scoreItalianVoice(voice) {
    const lang = (voice.lang || "").toLowerCase();
    const name = (voice.name || "").toLowerCase();
    if (!lang.startsWith("it") && !name.includes("italiano") && !name.includes("italian")) {
      return -1;
    }

    let score = lang === "it-it" ? 50 : 30;

    // Massima priorità alle voci neurali/online naturali di Edge/Windows/Chrome
    if (name.includes("natural") || name.includes("online")) score += 60;
    if (name.includes("google italiano")) score += 55;
    else if (name.includes("google")) score += 45;

    if (name.includes("microsoft isabella") || name.includes("microsoft elsa")) {
      score += 40;
    } else if (name.includes("elsa") || name.includes("isabella") || name.includes("federica") || name.includes("alice")) {
      score += 25;
    }

    if (name.includes("enhanced") || name.includes("premium") || name.includes("neural")) {
      score += 25;
    }

    // Preferisce voci femminili/calde se a pari punteggio con voci robotiche locali
    if (voice.localService === false) score += 5;

    return score;
  }

  _loadVoices() {
    if (!this.supported) return;
    const voices = window.speechSynthesis.getVoices() || [];
    let bestVoice = null;
    let bestScore = -1;

    for (const v of voices) {
      const s = this._scoreItalianVoice(v);
      if (s > bestScore) {
        bestScore = s;
        bestVoice = v;
      }
    }

    this.italianVoice = bestVoice;
  }

  /**
   * Suddivide la frase in segmenti mantenendo la punteggiatura per intonazione naturale
   * e calcolando una breve pausa appropriata dopo ogni segno.
   */
  _splitIntoNaturalChunks(text) {
    const cleaned = String(text).replace(/\s+/g, " ").trim();
    if (!cleaned) return [];

    // Divide dopo . ! ? : ; seguiti da spazio
    const rawParts = cleaned.match(/[^.!?:;]+[.!?:;]*/g) || [cleaned];
    return rawParts
      .map((part) => part.trim())
      .filter(Boolean)
      .map((chunk) => {
        const lastChar = chunk[chunk.length - 1];
        let pauseAfterMs = 0;
        if (lastChar === "." || lastChar === "!" || lastChar === "?") {
          pauseAfterMs = 175;
        } else if (lastChar === ":" || lastChar === ";") {
          pauseAfterMs = 115;
        }
        return { text: chunk, pauseAfterMs };
      });
  }

  _clearPauseTimer() {
    if (this._pauseTimer) {
      clearTimeout(this._pauseTimer);
      this._pauseTimer = null;
    }
  }

  speak(text, { rate = 0.94, pitch = 1.08, volume = 1.0 } = {}) {
    if (!this.supported || !text || audioManager.isMuted()) {
      return Promise.resolve();
    }

    if (!this.italianVoice) {
      this._loadVoices();
    }

    // Evita sovrapposizioni con voci di Milo o frasi precedenti
    audioManager.stopVoice();
    this._clearPauseTimer();
    const mySeq = ++this._speakSeq;
    window.speechSynthesis.cancel();

    const chunks = this._splitIntoNaturalChunks(text);
    if (chunks.length === 0) return Promise.resolve();

    return new Promise((resolve) => {
      let idx = 0;

      const finishAll = () => {
        if (mySeq === this._speakSeq) {
          audioManager.setSpeechSpeaking(false);
        }
        resolve();
      };

      const speakNext = () => {
        if (mySeq !== this._speakSeq || audioManager.isMuted() || idx >= chunks.length) {
          finishAll();
          return;
        }

        const { text: chunkText, pauseAfterMs } = chunks[idx++];
        const utterance = new SpeechSynthesisUtterance(chunkText);
        utterance.lang = "it-IT";
        utterance.rate = rate;
        utterance.pitch = pitch;
        utterance.volume = volume;

        if (this.italianVoice) {
          utterance.voice = this.italianVoice;
        }

        let settled = false;
        const onChunkDone = () => {
          if (settled) return;
          settled = true;
          if (mySeq !== this._speakSeq || audioManager.isMuted()) {
            finishAll();
            return;
          }
          if (idx < chunks.length && pauseAfterMs > 0) {
            this._pauseTimer = setTimeout(() => {
              this._pauseTimer = null;
              speakNext();
            }, pauseAfterMs);
          } else {
            speakNext();
          }
        };

        utterance.onstart = () => {
          if (mySeq === this._speakSeq) {
            audioManager.setSpeechSpeaking(true);
          }
        };
        utterance.onend = onChunkDone;
        utterance.onerror = onChunkDone;

        try {
          window.speechSynthesis.speak(utterance);
        } catch {
          onChunkDone();
        }
      };

      speakNext();
    });
  }

  stop() {
    this._speakSeq++;
    this._clearPauseTimer();
    if (!this.supported) return;
    window.speechSynthesis.cancel();
    audioManager.setSpeechSpeaking(false);
  }
}

export const speechManager = new SpeechManager();
