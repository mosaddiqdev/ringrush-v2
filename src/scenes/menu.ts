import type { KAPLAYCtx } from "kaplay";
import { PLAYER_START, W, rankFor } from "../config";
import { createPlayer } from "../entities/player";
import { createRing } from "../entities/pickups";
import { createWorld } from "../world";
import { addButton, addText, GOLD, SKY } from "../ui";

export function menuScene(k: KAPLAYCtx) {
  if (k.getData<number>("best-score") == null) k.setData("best-score", 0);
  const best = k.getData<number>("best-score") ?? 0;

  const world = createWorld(k);
  createPlayer(k, k.vec2(PLAYER_START.x, PLAYER_START.y), false);

  // Title with a gentle bob, flanked by spinning rings.
  const title = addText(k, "RING RUSH", k.vec2(W / 2, 230), 150, GOLD);
  for (const x of [W / 2 - 560, W / 2 + 560]) {
    const r = createRing(k, k.vec2(x, 230));
    r.scale = k.vec2(7, 7);
  }
  title.onUpdate(() => {
    title.pos.y = 230 + Math.sin(k.time() * 2) * 10;
  });

  addText(k, `BEST SCORE : ${best}    RANK : ${rankFor(best)}`, k.vec2(W / 2, 400), 40, SKY);

  const go = (scene: string) => k.go(scene);
  const buttons = [
    addButton(k, "PLAY", k.vec2(W / 2, 560), () => go("game"), {}, () => select(0)),
    addButton(k, "SETTINGS", k.vec2(W / 2, 690), () => go("settings"), {}, () => select(1)),
  ];

  let index = 0;
  function select(i: number) {
    index = (i + buttons.length) % buttons.length;
    buttons.forEach((b, n) => b.setSelected(n === index));
  }
  select(0);

  k.onKeyPress(["up", "w"], () => select(index - 1));
  k.onKeyPress(["down", "s"], () => select(index + 1));
  k.onKeyPress(["enter", "space"], () => buttons[index].press());

  addText(k, "UP/DOWN + ENTER  -  OR CLICK / TOUCH", k.vec2(W / 2, 830), 26, [200, 200, 200]);
  addText(k, "Developed by Mosaddique", k.vec2(W / 2, 1040), 24, GOLD);

  k.onUpdate(() => world.update(900, k.dt()));
}
