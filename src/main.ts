import kaplay from "kaplay";
import { W, H } from "./config";
import { loadAssets } from "./assets";
import { loadSettings } from "./settings";
import { menuScene } from "./scenes/menu";
import { settingsScene } from "./scenes/settings";
import { gameScene } from "./scenes/game";
import { gameOverScene } from "./scenes/gameover";

export const k = kaplay({
  width: W,
  height: H,
  letterbox: true,
  background: [0, 0, 0],
  global: false,
  touchToMouse: true,
  buttons: {
    jump: { keyboard: ["space", "up", "w"], mouse: "left" },
  },
  debug: import.meta.env.DEV,
  debugKey: "m",
});

loadAssets(k);
loadSettings(k);

k.scene("main-menu", () => menuScene(k));
k.scene("settings", () => settingsScene(k));
k.scene("game", () => gameScene(k));
k.scene("gameover", (score: number) => gameOverScene(k, score));

k.go("main-menu");
