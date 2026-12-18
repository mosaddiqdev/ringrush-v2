import type { KAPLAYCtx } from "kaplay";

export interface Settings {
  startSpeed: number; // world speed at the start of a run
  acceleration: number; // speed gained per second
  music: number; // 0..10
  sfx: number; // 0..10
}

export const DEFAULTS: Settings = {
  startSpeed: 300,
  acceleration: 50,
  music: 5,
  sfx: 5,
};

// min / max / step for the settings screen
export const LIMITS: Record<keyof Settings, [number, number, number]> = {
  startSpeed: [200, 800, 50],
  acceleration: [0, 150, 10],
  music: [0, 10, 1],
  sfx: [0, 10, 1],
};

const KEY = "settings";
let current: Settings = { ...DEFAULTS };

export function loadSettings(k: KAPLAYCtx) {
  const saved = k.getData<Partial<Settings>>(KEY) ?? {};
  current = { ...DEFAULTS, ...saved };
}

export function getSettings(): Settings {
  return current;
}

export function updateSetting(k: KAPLAYCtx, key: keyof Settings, dir: 1 | -1) {
  const [min, max, step] = LIMITS[key];
  current[key] = Math.min(max, Math.max(min, current[key] + dir * step));
  k.setData(KEY, current);
}

export function resetSettings(k: KAPLAYCtx) {
  current = { ...DEFAULTS };
  k.setData(KEY, current);
}

export const musicVolume = () => (current.music / 10) * 0.4;
export const sfxVolume = () => (current.sfx / 10) * 1;
