import type { GameObj, KAPLAYCtx, Vec2 } from "kaplay";

export function createMotobug(k: KAPLAYCtx, pos: Vec2): GameObj {
  return k.add([
    k.sprite("motobug", { anim: "run" }),
    k.area({ shape: new k.Rect(k.vec2(-5, 0), 32, 32) }),
    k.scale(4),
    k.anchor("center"),
    k.pos(pos),
    k.z(4),
    "enemy",
  ]);
}

export function createRing(k: KAPLAYCtx, pos: Vec2): GameObj {
  return k.add([
    k.sprite("ring", { anim: "spin" }),
    k.area(),
    k.scale(4),
    k.anchor("center"),
    k.pos(pos),
    k.z(4),
    "ring",
  ]);
}
