import type { KAPLAYCtx } from "kaplay";

const base = import.meta.env.BASE_URL;
const url = (p: string) => `${base}${p}`;

export function loadAssets(k: KAPLAYCtx) {
  k.loadFont("mania", url("fonts/mania.ttf"));

  k.loadSprite("chemical-bg", url("graphics/chemical-bg.png"));
  k.loadSprite("platforms", url("graphics/platforms.png"));
  k.loadSprite("motobug", url("graphics/motobug.png"), {
    sliceX: 5, sliceY: 1,
    anims: { run: { from: 0, to: 4, loop: true, speed: 8 } },
  });
  k.loadSprite("ring", url("graphics/ring.png"), {
    sliceX: 16, sliceY: 1,
    anims: { spin: { from: 0, to: 15, loop: true, speed: 30 } },
  });
  k.loadSprite("sonic", url("graphics/sonic.png"), {
    sliceX: 8, sliceY: 2,
    anims: {
      run: { from: 0, to: 7, loop: true, speed: 30 },
      jump: { from: 8, to: 15, loop: true, speed: 30 },
    },
  });

  k.loadSound("city", url("sounds/city.mp3"));
  k.loadSound("destroy", url("sounds/Destroy.wav"));
  k.loadSound("hurt", url("sounds/Hurt.wav"));
  k.loadSound("hyper-ring", url("sounds/HyperRing.wav"));
  k.loadSound("jump", url("sounds/Jump.wav"));
  k.loadSound("ring", url("sounds/Ring.wav"));
}
