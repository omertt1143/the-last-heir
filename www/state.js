// state.js
const STORAGE_KEY = "last_heir_state_v1";

const DEFAULT_STATE = {
  scene: "map",
  skin: "parsomen",
  reducedMotion: false,
  audioUnlocked: false,
  player: {
    name: "Varis",
    hp: 100,
    maxHp: 100,
    gold: 50,
    forgeLevel: 1,
    inventory: ["Eski Hancer"]
  },
  flags: {
    metElder: false,
    weddingUnlocked: false
  }
};

const listeners = new Set();

function cloneDefault() {
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefault();
    const parsed = JSON.parse(raw);
    return {
      ...cloneDefault(),
      ...parsed,
      player: { ...DEFAULT_STATE.player, ...(parsed.player || {}) },
      flags: { ...DEFAULT_STATE.flags, ...(parsed.flags || {}) }
    };
  } catch {
    return cloneDefault();
  }
}

export let state = loadState();

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

export function applyEnvironment() {
  const root = document.documentElement;
  root.dataset.skin = state.skin;
  root.dataset.az = state.reducedMotion ? "1" : "0";
  window.__tikCal = Boolean(state.audioUnlocked);
}

export function setState(patcher) {
  if (typeof patcher === "function") {
    patcher(state);
  } else {
    Object.assign(state, patcher);
  }
  applyEnvironment();
  saveState();
  listeners.forEach((fn) => fn(state));
}

export function subscribeState(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function unlockAudioOnce() {
  const handler = () => {
    if (!state.audioUnlocked) {
      setState((s) => { s.audioUnlocked = true; });
    }
  };
  window.addEventListener("pointerdown", handler, { once: true, passive: true });
  window.addEventListener("keydown", handler, { once: true, passive: true });
}
