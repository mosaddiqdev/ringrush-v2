import type { GameObj, KAPLAYCtx, Vec2 } from "kaplay";
import { JUMP_FORCE } from "../config";
import { sfxVolume } from "../settings";

export interface Player extends GameObj {
  ringCollectUI: GameObj;
  tryJump(): void;
}

/** physics=false gives a purely visual runner (used on the menu). */
export function createPlayer(k: KAPLAYCtx, pos: Vec2, physics = true): Player {
  const comps = [
    k.sprite("sonic", { anim: "run" }),
    k.scale(4),
    k.anchor("center"),
    k.pos(pos),
    k.z(5),
    {
      tryJump(this: Player) {
        if (!this.isGrounded()) return;
        this.play("jump");
        this.jump();
        k.play("jump", { volume: sfxVolume() * 0.5 });
      },
    },
  ];
  const player = (
    physics
      ? k.add([...comps, k.area(), k.body({ jumpForce: JUMP_FORCE })])
      : k.add(comps)
  ) as unknown as Player;

  if (physics) player.onGround(() => player.play("run"));

  player.ringCollectUI = player.add([
    k.text("", { font: "mania", size: 24 }),
    k.color(255, 255, 0),
    k.anchor("center"),
    k.pos(30, -10),
  ]);
  return player;
}
