export const WORLD_IDS = ["bosco", "valle", "prato", "orto", "spiaggia"];
export const MISSIONS_PER_WORLD = 4;

function createInitialState() {
  const worlds = {};
  WORLD_IDS.forEach((id) => {
    worlds[id] = {
      completed: false,
      finalChallengeCompleted: false,
      missions: Array(MISSIONS_PER_WORLD).fill(false),
    };
  });

  return {
    worlds,
    meta: {
      mapIntroSeen: false,
    },
  };
}

/**
 * StorageManager: gestisce lo stato dei progressi ESCLUSIVAMENTE in memoria
 * durante la partita corrente (nessun salvataggio persistente in localStorage).
 * All'avvio/ricaricamento dell'app svuota eventuali vecchi dati in localStorage
 * e riparte sempre pulito da zero (0/4 su tutti i mondi, solo Mondo 1 sbloccato).
 */
export class StorageManager {
  constructor() {
    this._clearBrowserStorage();
    this.state = createInitialState();
    this.listeners = new Set();
  }

  _clearBrowserStorage() {
    try {
      window.localStorage.clear();
    } catch {
      // Ignora errori in modalità privata o ambiente senza storage
    }
  }

  _save() {
    // Mantiene l'avanzamento esclusivamente in memoria (nessuna scrittura in localStorage)
    this._notify();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getState());
    return () => this.listeners.delete(listener);
  }

  _notify() {
    const snapshot = this.getState();
    this.listeners.forEach((fn) => fn(snapshot));
  }

  getState() {
    return structuredClone
      ? structuredClone(this.state)
      : JSON.parse(JSON.stringify(this.state));
  }

  isWorldCompleted(worldId) {
    return Boolean(this.state.worlds[worldId]?.completed);
  }

  areAllMissionsCompleted(worldId) {
    const missions = this.state.worlds[worldId]?.missions || [];
    return missions.length === MISSIONS_PER_WORLD && missions.every(Boolean);
  }

  isFinalChallengeCompleted(worldId) {
    return Boolean(this.state.worlds[worldId]?.finalChallengeCompleted);
  }

  /**
   * Sblocco progressivo nella sessione corrente:
   * 1. bosco (unico sbloccato all'avvio) -> 2. valle -> 3. prato -> 4. orto -> 5. spiaggia -> festa
   */
  isWorldUnlocked(worldId) {
    const idx = WORLD_IDS.indexOf(worldId);
    if (idx < 0) return false;
    if (this.isWorldCompleted(worldId)) return true;
    if (idx === 0) return true;
    const prevWorldId = WORLD_IDS[idx - 1];
    return this.isWorldCompleted(prevWorldId);
  }

  getPreviousWorldId(worldId) {
    const idx = WORLD_IDS.indexOf(worldId);
    return idx > 0 ? WORLD_IDS[idx - 1] : null;
  }

  getWorldMissions(worldId) {
    return [...(this.state.worlds[worldId]?.missions || Array(MISSIONS_PER_WORLD).fill(false))];
  }

  getWorldCompletedCount(worldId) {
    return this.getWorldMissions(worldId).filter(Boolean).length;
  }

  getCompletedWorldsCount() {
    return WORLD_IDS.filter((id) => this.isWorldCompleted(id)).length;
  }

  areAllWorldsCompleted() {
    return WORLD_IDS.every((id) => this.isWorldCompleted(id));
  }

  setMissionCompleted(worldId, missionIndex, completed = true, { completeWorldWithoutFinal = false } = {}) {
    const world = this.state.worlds[worldId];
    if (!world || missionIndex < 0 || missionIndex >= MISSIONS_PER_WORLD) return;

    world.missions[missionIndex] = Boolean(completed);
    if (completeWorldWithoutFinal) {
      world.completed = world.missions.every(Boolean);
    } else {
      world.completed = world.missions.every(Boolean) && Boolean(world.finalChallengeCompleted);
    }
    this._save();
  }

  setFinalChallengeCompleted(worldId, completed = true) {
    const world = this.state.worlds[worldId];
    if (!world) return;
    world.finalChallengeCompleted = Boolean(completed);
    world.completed = world.missions.every(Boolean) && world.finalChallengeCompleted;
    this._save();
  }

  toggleMissionCompleted(worldId, missionIndex) {
    const current = Boolean(this.state.worlds[worldId]?.missions?.[missionIndex]);
    this.setMissionCompleted(worldId, missionIndex, !current, { completeWorldWithoutFinal: true });
    return !current;
  }

  setWorldCompleted(worldId, completed = true) {
    const world = this.state.worlds[worldId];
    if (!world) return;
    world.completed = Boolean(completed);
    world.finalChallengeCompleted = Boolean(completed);
    world.missions = Array(MISSIONS_PER_WORLD).fill(Boolean(completed));
    this._save();
  }

  hasSeenMapIntro() {
    return Boolean(this.state.meta.mapIntroSeen);
  }

  markMapIntroSeen() {
    if (!this.state.meta.mapIntroSeen) {
      this.state.meta.mapIntroSeen = true;
      this._save();
    }
  }

  resetProgress() {
    this._clearBrowserStorage();
    this.state = createInitialState();
    this._save();
  }
}

export const storageManager = new StorageManager();
