import type { GameObj, KAPLAYCtx } from "kaplay";
import { BG_SPEED, BG_W, PLATFORM_W, PLATFORM_Y } from "./config";

/**
 * Endlessly scrolling background + ground. Returns an `update(speed, dt, parallaxY?)`
 * function to call every frame with the current ground speed in px/sec.
 */
export function createWorld(k: KAPLAYCtx) {
  const bgs = [0, BG_W].map((x) =>
    k.add([k.sprite("chemical-bg"), k.pos(x, 0), k.scale(2), k.opacity(0.8), k.z(-20)]),
  );
  const floors = [0, PLATFORM_W].map((x) =>
    k.add([k.sprite("platforms"), k.pos(x, PLATFORM_Y), k.scale(4), k.z(-10)]),
  );

  function scroll(tiles: GameObj[], width: number, speed: number, dt: number) {
    for (const t of tiles) {
      t.pos.x -= speed * dt;
      if (t.pos.x <= -width) t.pos.x += width * 2;
    }
  }

  return {
    update(speed: number, dt: number, parallaxY = 0) {
      scroll(bgs, BG_W, BG_SPEED, dt);
      scroll(floors, PLATFORM_W, speed, dt);
      for (const b of bgs) b.pos.y = -parallaxY / 10 - 50;
    },
  };
}
