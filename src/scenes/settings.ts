import type { KAPLAYCtx } from "kaplay";
import { PLAYER_START, W } from "../config";
import { createPlayer } from "../entities/player";
import { createWorld } from "../world";
import { addButton, addText, GOLD, WHITE, type Button } from "../ui";
import {
  getSettings, resetSettings, updateSetting, sfxVolume, type Settings,
} from "../settings";

const ROWS: { key: keyof Settings; label: string; fmt: (v: number) => string }[] = [
  { key: "startSpeed", label: "START SPEED", fmt: (v) => `${v}` },
  { key: "acceleration", label: "ACCELERATION", fmt: (v) => (v === 0 ? "OFF" : `+${v}/s`) },
  { key: "music", label: "MUSIC", fmt: (v) => `${v}/10` },
  { key: "sfx", label: "SFX", fmt: (v) => `${v}/10` },
];

export function settingsScene(k: KAPLAYCtx) {
  const world = createWorld(k);
  createPlayer(k, k.vec2(PLAYER_START.x, PLAYER_START.y), false);

  addText(k, "SETTINGS", k.vec2(W / 2, 140), 110, GOLD);

  const values: ReturnType<typeof addText>[] = [];
  const rowButtons: Button[] = [];
  const startY = 300;
  const gap = 120;

  ROWS.forEach((row, i) => {
    const y = startY + i * gap;
    // The whole row is one selectable button; arrows are drawn on top and clickable.
    const b = addButton(k, "", k.vec2(W / 2, y), () => {}, { w: 1100, h: 96 }, () => select(i));
    rowButtons.push(b);
    addText(k, row.label, k.vec2(W / 2 - 500, y + 4), 48, WHITE, "left").z = 10;

    const arrow = (label: string, x: number, dir: 1 | -1) => {
      const a = addButton(k, label, k.vec2(x, y), () => change(i, dir), { w: 80, h: 70, size: 48 }, () => select(i));
      a.obj.z = 10;
    };
    arrow("<", W / 2 + 130, -1);
    arrow(">", W / 2 + 470, 1);

    const v = addText(k, row.fmt(getSettings()[row.key]), k.vec2(W / 2 + 300, y + 4), 48, GOLD);
    v.z = 10;
    values.push(v);
  });

  const resetBtn = addButton(k, "RESET DEFAULTS", k.vec2(W / 2 - 280, 860), () => {
    resetSettings(k);
    refresh();
  }, { w: 520, h: 90, size: 44 }, () => select(ROWS.length));
  const backBtn = addButton(k, "BACK", k.vec2(W / 2 + 280, 860), () => k.go("main-menu"),
    { w: 520, h: 90, size: 44 }, () => select(ROWS.length + 1));

  const all = [...rowButtons, resetBtn, backBtn];
  let index = 0;

  function refresh() {
    ROWS.forEach((row, i) => values[i].setText(row.fmt(getSettings()[row.key])));
  }
  function select(i: number) {
    index = (i + all.length) % all.length;
    all.forEach((b, n) => b.setSelected(n === index));
  }
  function change(i: number, dir: 1 | -1) {
    updateSetting(k, ROWS[i].key, dir);
    refresh();
    if (ROWS[i].key === "sfx") k.play("ring", { volume: sfxVolume() * 0.5 });
  }
  select(0);

  k.onKeyPress(["up", "w"], () => select(index - 1));
  k.onKeyPress(["down", "s"], () => select(index + 1));
  k.onKeyPress(["left", "a"], () => index < ROWS.length && change(index, -1));
  k.onKeyPress(["right", "d"], () => index < ROWS.length && change(index, 1));
  k.onKeyPress(["enter", "space"], () => index >= ROWS.length && all[index].press());
  k.onKeyPress("escape", () => k.go("main-menu"));

  addText(k, "LEFT/RIGHT TO CHANGE  -  ESC TO GO BACK", k.vec2(W / 2, 990), 26, [200, 200, 200]);

  k.onUpdate(() => world.update(900, k.dt()));
}
