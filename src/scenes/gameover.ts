import type { KAPLAYCtx } from "kaplay";
import { W, rankFor } from "../config";
import { addButton, addText, GOLD, SKY, WHITE } from "../ui";

export function gameOverScene(k: KAPLAYCtx, score: number) {
  const prevBest = k.getData<number>("best-score") ?? 0;
  const isNewBest = score > prevBest;
  const best = Math.max(score, prevBest);
  if (isNewBest) k.setData("best-score", best);

  k.add([k.rect(W, 1080), k.color(10, 10, 20)]);
  const cx = W / 2;

  addText(k, "GAME OVER", k.vec2(cx, 120), 120, WHITE);
  if (isNewBest) addText(k, "NEW BEST!", k.vec2(cx, 220), 48, GOLD);

  addText(k, `BEST SCORE : ${best}`, k.vec2(cx - 400, 300), 56, SKY);
  addText(k, `CURRENT SCORE : ${score}`, k.vec2(cx + 400, 300), 56, SKY);

  const card = (x: number, rank: string, label: string) => {
    const c = k.add([
      k.rect(380, 340, { radius: 8 }), k.color(30, 30, 30),
      k.outline(6, k.rgb(255, 255, 255)), k.anchor("center"), k.pos(x, 560),
    ]);
    c.add([k.text(rank, { font: "mania", size: 150 }), k.color(...GOLD), k.anchor("center"), k.pos(0, -40)]);
    c.add([k.text(label, { font: "mania", size: 32 }), k.color(255, 255, 255), k.anchor("center"), k.pos(0, 120)]);
  };
  card(cx - 400, rankFor(best), "BEST RANK");
  card(cx + 400, rankFor(score), "CURRENT RANK");

  const buttons = [
    addButton(k, "RETRY", k.vec2(cx - 280, 880), () => k.go("game"), { w: 520, h: 100 }, () => select(0)),
    addButton(k, "MENU", k.vec2(cx + 280, 880), () => k.go("main-menu"), { w: 520, h: 100 }, () => select(1)),
  ];
  let index = 0;
  function select(i: number) {
    index = (i + buttons.length) % buttons.length;
    buttons.forEach((b, n) => b.setSelected(n === index));
  }
  select(0);

  // Short input lock so a jump-mash at death doesn't instantly restart.
  let ready = false;
  k.wait(0.7, () => (ready = true));
  k.onKeyPress(["left", "a"], () => select(index - 1));
  k.onKeyPress(["right", "d"], () => select(index + 1));
  k.onKeyPress(["enter", "space"], () => ready && buttons[index].press());
  k.onKeyPress("escape", () => k.go("main-menu"));

  addText(k, "SPACE/ENTER TO RETRY  -  ESC FOR MENU", k.vec2(cx, 1010), 26, [200, 200, 200]);
}
