import { ASSETS } from "../assets.js";

/**
 * AudioManager centralizzato:
 * - Musica di sottofondo (BGM) al 25% di volume in loop senza riavvii inutili
 * - Clip vocali di Milo e SFX al 100% di volume evitando sovrapposizioni
 * - Ducking automatico della musica quando parla Milo (clip, video o sintesi vocale)
 * - Stato mute condiviso con HUD e player video
 */
export class AudioManager {
  constructor() {
    this.bgmBaseVolume = 0.25;
    this.bgmDuckedVolume = 0.09;
    this.sfxVolume = 1.0;

    this.muted = false;
    this.currentBgmUrl = null;
    this.bgmAudio = null;
    this.voiceAudio = null;
    this._voiceResolve = null;
    this.sfxAudio = null;
    this._sfxResolve = null;

    this.voicePlaying = false;
    this.videoSpeaking = false;
    this.speechSpeaking = false;

    this.listeners = new Set();
    this.activeVideos = new Set();
    this.pendingBgmUrl = null;

    this._onFirstGesture = this._onFirstGesture.bind(this);
    if (typeof window !== "undefined") {
      window.addEventListener("pointerdown", this._onFirstGesture, { passive: true });
      window.addEventListener("keydown", this._onFirstGesture, { passive: true });
    }
  }

  _onFirstGesture() {
    if (this.pendingBgmUrl && !this.muted) {
      const url = this.pendingBgmUrl;
      this.pendingBgmUrl = null;
      this.playMusic(url);
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener({ muted: this.muted });
    return () => this.listeners.delete(listener);
  }

  _notify() {
    const snapshot = { muted: this.muted };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  isMuted() {
    return this.muted;
  }

  setMuted(value) {
    this.muted = Boolean(value);

    if (this.bgmAudio) {
      this.bgmAudio.muted = this.muted;
      if (!this.muted && this.bgmAudio.paused && this.currentBgmUrl) {
        this.bgmAudio.play().catch(() => {});
      }
    }

    if (this.voiceAudio) {
      this.voiceAudio.muted = this.muted;
      if (this.muted) {
        this.stopVoice();
      }
    }

    if (this.sfxAudio) {
      this.sfxAudio.muted = this.muted;
      if (this.muted) {
        this.stopSfx();
      }
    }

    this.activeVideos.forEach((video) => {
      video.muted = this.muted;
    });

    if (this.muted && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      this.speechSpeaking = false;
    }

    this._updateBgmVolume();
    this._notify();
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  /**
   * Registra un elemento <video> parlante di Milo affinché rispetti il mute globale
   * e abbassi automaticamente la musica di sottofondo durante la riproduzione.
   */
  registerSpeakingVideo(videoEl) {
    if (!videoEl) return () => {};
    this.activeVideos.add(videoEl);
    videoEl.muted = this.muted;

    const onPlay = () => {
      this.videoSpeaking = true;
      this._updateBgmVolume();
    };
    const onStop = () => {
      this.videoSpeaking = false;
      this._updateBgmVolume();
    };

    videoEl.addEventListener("play", onPlay);
    videoEl.addEventListener("pause", onStop);
    videoEl.addEventListener("ended", onStop);

    return () => {
      videoEl.removeEventListener("play", onPlay);
      videoEl.removeEventListener("pause", onStop);
      videoEl.removeEventListener("ended", onStop);
      this.activeVideos.delete(videoEl);
      this.videoSpeaking = false;
      this._updateBgmVolume();
    };
  }

  setSpeechSpeaking(active) {
    this.speechSpeaking = Boolean(active);
    this._updateBgmVolume();
  }

  _isAnyVoiceActive() {
    return this.voicePlaying || this.videoSpeaking || this.speechSpeaking;
  }

  _updateBgmVolume() {
    if (!this.bgmAudio) return;
    if (this.muted) {
      this.bgmAudio.volume = 0;
      return;
    }
    this.bgmAudio.volume = this._isAnyVoiceActive()
      ? this.bgmDuckedVolume
      : this.bgmBaseVolume;
  }

  /**
   * Avvia o cambia la musica di sottofondo (volume 25%).
   * Se la stessa traccia è già attiva, evita riavvii bruschi.
   */
  playMusic(url, { volume = 0.25, duckedVolume = 0.09, loop = true } = {}) {
    if (!url) return;
    this.bgmBaseVolume = volume;
    this.bgmDuckedVolume = duckedVolume;

    if (this.currentBgmUrl === url && this.bgmAudio) {
      this.bgmAudio.loop = loop;
      this.bgmAudio.muted = this.muted;
      this._updateBgmVolume();
      if (!this.muted && this.bgmAudio.paused) {
        this.bgmAudio.play().catch(() => {
          this.pendingBgmUrl = url;
        });
      }
      return;
    }

    this.stopMusic();
    this.currentBgmUrl = url;

    const audio = new Audio(url);
    audio.loop = loop;
    audio.preload = "auto";
    audio.muted = this.muted;
    this.bgmAudio = audio;
    this._updateBgmVolume();

    if (!this.muted) {
      audio.play().catch(() => {
        this.pendingBgmUrl = url;
      });
    }
  }

  stopMusic() {
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      this.bgmAudio.currentTime = 0;
      this.bgmAudio.src = "";
      this.bgmAudio = null;
    }
    this.currentBgmUrl = null;
    this.pendingBgmUrl = null;
  }

  /**
   * Riproduce una clip vocale (volume 100%) fermando eventuali voci o TTS attivi.
   */
  playVoice(url) {
    if (!url || this.muted) return Promise.resolve();

    this.stopVoice();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      this.speechSpeaking = false;
    }

    return new Promise((resolve) => {
      const audio = new Audio(url);
      audio.volume = this.sfxVolume;
      audio.preload = "auto";
      this.voiceAudio = audio;
      this.voicePlaying = true;
      this._updateBgmVolume();

      let settled = false;
      const cleanup = () => {
        if (settled) return;
        settled = true;
        if (this.voiceAudio === audio) {
          this.voiceAudio = null;
          this._voiceResolve = null;
          this.voicePlaying = false;
          this._updateBgmVolume();
        }
        resolve();
      };

      this._voiceResolve = cleanup;
      audio.addEventListener("ended", cleanup, { once: true });
      audio.addEventListener("error", cleanup, { once: true });
      audio.play().catch(cleanup);
    });
  }

  /**
   * Riproduce una frase casuale di Milo dalla categoria richiesta:
   * 'aiuto' | 'corretta' | 'errore' | 'missione' | 'passaggio'
   */
  playRandomMiloVoice(category) {
    const list = ASSETS.miloVoci?.[category];
    if (!Array.isArray(list) || list.length === 0) {
      return Promise.resolve();
    }
    const chosen = list[Math.floor(Math.random() * list.length)];
    return this.playVoice(chosen);
  }

  stopVoice() {
    if (this.voiceAudio) {
      this.voiceAudio.pause();
      this.voiceAudio.currentTime = 0;
      this.voiceAudio.src = "";
      this.voiceAudio = null;
    }
    const pendingResolve = this._voiceResolve;
    this._voiceResolve = null;
    this.voicePlaying = false;
    this._updateBgmVolume();
    if (typeof pendingResolve === "function") {
      pendingResolve();
    }
  }

  /**
   * Riproduce un effetto sonoro o suono di gioco (volume 100%) senza sovrapporre SFX.
   * Supporta maxDurationMs opzionale con rapida sfumatura in uscita (fadeOutMs)
   * per sequenze uditive rapide e chiare.
   */
  playSfx(url, { maxDurationMs = 0, fadeOutMs = 200 } = {}) {
    if (!url || this.muted) return Promise.resolve();
    this.stopSfx();

    return new Promise((resolve) => {
      const audio = new Audio(url);
      audio.volume = this.sfxVolume;
      audio.preload = "auto";
      this.sfxAudio = audio;

      let settled = false;
      let capTimer = null;
      let fadeTimer = null;
      let fadeInterval = null;

      const clearTimers = () => {
        if (capTimer) {
          clearTimeout(capTimer);
          capTimer = null;
        }
        if (fadeTimer) {
          clearTimeout(fadeTimer);
          fadeTimer = null;
        }
        if (fadeInterval) {
          clearInterval(fadeInterval);
          fadeInterval = null;
        }
      };

      const cleanup = () => {
        if (settled) return;
        settled = true;
        clearTimers();
        try {
          audio.pause();
          audio.currentTime = 0;
        } catch {
          // ignore
        }
        if (this.sfxAudio === audio) {
          this.sfxAudio = null;
          this._sfxResolve = null;
        }
        resolve();
      };

      this._sfxResolve = cleanup;
      audio.addEventListener("ended", cleanup, { once: true });
      audio.addEventListener("error", cleanup, { once: true });

      if (maxDurationMs > 0) {
        const safeFade = Math.min(fadeOutMs, Math.floor(maxDurationMs * 0.4));
        const fadeStart = Math.max(0, maxDurationMs - safeFade);

        if (safeFade > 0) {
          fadeTimer = setTimeout(() => {
            if (settled) return;
            const startVol = audio.volume;
            const steps = Math.max(1, Math.round(safeFade / 25));
            let step = 0;
            fadeInterval = setInterval(() => {
              if (settled) {
                clearInterval(fadeInterval);
                fadeInterval = null;
                return;
              }
              step++;
              audio.volume = Math.max(0, startVol * (1 - step / steps));
              if (step >= steps) {
                clearInterval(fadeInterval);
                fadeInterval = null;
              }
            }, 25);
          }, fadeStart);
        }

        capTimer = setTimeout(cleanup, maxDurationMs);
      }

      audio.play().catch(cleanup);
    });
  }

  stopSfx() {
    if (this.sfxAudio) {
      this.sfxAudio.pause();
      this.sfxAudio.currentTime = 0;
      this.sfxAudio.src = "";
      this.sfxAudio = null;
    }
    const pendingResolve = this._sfxResolve;
    this._sfxResolve = null;
    if (typeof pendingResolve === "function") {
      pendingResolve();
    }
  }

  _getWebAudioCtx() {
    if (typeof window === "undefined") return null;
    if (!this._webAudioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this._webAudioCtx = new AudioCtx();
    }
    if (this._webAudioCtx.state === "suspended") {
      this._webAudioCtx.resume().catch(() => {});
    }
    return this._webAudioCtx;
  }

  /**
   * Campanellino luminoso sintetico per risposte corrette / elementi trovati.
   */
  playSparkleSfx() {
    if (this.muted) return;
    const ctx = this._getWebAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [659.25, 880, 1174.66, 1567.98];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + i * 0.065);
      gain.gain.setValueAtTime(0.001, now + i * 0.065);
      gain.gain.linearRampToValueAtTime(0.14, now + i * 0.065 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 0.38);
    });
  }

  /**
   * Effetto sonoro magico per il sipario di foglie (Gioco 4: Il Mistero del Bosco).
   */
  playMagicCurtainSfx() {
    if (this.muted) return;
    const ctx = this._getWebAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093.0];
    notes.forEach((f, i) => {
      const t = now + i * 0.095;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.12, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  }

  /**
   * Ferma voci e suoni temporanei al cambio schermata (mantiene la BGM).
   */
  stopTransientAudio() {
    this.stopVoice();
    this.stopSfx();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    this.speechSpeaking = false;
    this.videoSpeaking = false;
    this._updateBgmVolume();
  }
}

export const audioManager = new AudioManager();
