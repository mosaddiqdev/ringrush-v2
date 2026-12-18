import type { GameObj, KAPLAYCtx, Vec2 } from "kaplay";

type RGB = [number, number, number];
export const GOLD: RGB = [255, 215, 0];
export const WHITE: RGB = [255, 255, 255];
export const SKY: RGB = [173, 216, 230];

export interface TextObj extends GameObj {
  setText(s: string): void;
}

/** Centered text with a soft drop shadow (KAPLAY text has no built-in shadow). */
export function addText(
  k: KAPLAYCtx,
  str: string,
  pos: Vec2,
  size: number,
  color: RGB = WHITE,
  anchor: "center" | "left" | "right" = "center",
): TextObj {
  const shadow = [
    k.text(str, { font: "mania", size }),
    k.color(0, 0, 0),
    k.opacity(0.55),
    k.anchor(anchor),
    k.pos(Math.max(2, size / 22), Math.max(2, size / 22)),
    k.z(-1),
  ] as const;
  const obj = k.add([
    k.text(str, { font: "mania", size }),
    k.color(...color),
    k.anchor(anchor),
    k.pos(pos),
    {
      setText(this: TextObj, s: string) {
        this.text = s;
        this.get("shadow")[0].text = s;
      },
    },
  ]) as TextObj;
  obj.add([...shadow, "shadow"]);
  return obj;
}

export interface Button {
  obj: GameObj;
  setSelected(on: boolean): void;
  press(): void;
}

/** Rounded menu button: works with mouse, touch, and (via setSelected/press) keyboard. */
export function addButton(
  k: KAPLAYCtx,
  label: string,
  pos: Vec2,
  onPress: () => void,
  opts: { w?: number; h?: number; size?: number } = {},
  onHover?: () => void,
): Button {
  const { w = 600, h = 100, size = 56 } = opts;
  const obj = k.add([
    k.rect(w, h, { radius: 14 }),
    k.color(25, 25, 40),
    k.outline(6, k.rgb(...WHITE)),
    k.area(),
    k.anchor("center"),
    k.pos(pos),
    k.scale(1),
  ]);
  const text = obj.add([
    k.text(label, { font: "mania", size }),
    k.color(...WHITE),
    k.anchor("center"),
    k.pos(0, 2),
  ]);

  let selected = false;
  const setSelected = (on: boolean) => {
    selected = on;
    obj.color = on ? k.rgb(...GOLD) : k.rgb(25, 25, 40);
    text.color = on ? k.rgb(20, 20, 20) : k.rgb(...WHITE);
    obj.outline.color = on ? k.rgb(...WHITE) : k.rgb(120, 120, 140);
  };
  setSelected(false);

  obj.onUpdate(() => {
    const t = selected ? 1.06 : 1;
    obj.scale = obj.scale.lerp(k.vec2(t, t), 0.25);
  });
  obj.onHover(() => onHover?.());
  obj.onClick(onPress);

  return { obj, setSelected, press: onPress };
}
