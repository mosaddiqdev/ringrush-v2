import type { GameObj, KAPLAYCtx } from "kaplay";
import {
  ENEMY_EXTRA_SPEED, ENEMY_Y, GRAVITY, GROUND_Y, H, MAX_SPEED,
  PLAYER_START, RING_Y, SPAWN_X, W,
} from "../config";
import { createPlayer } from "../entities/player";
import { createMotobug, createRing } from "../entities/pickups";
import { createWorld } from "../world";
import { addText, GOLD } from "../ui";
import { getSettings, musicVolume, sfxVolume } from "../settings";

export function gameScene(k: KAPLAYCtx) {
  const settings = getSettings();
  k.setGravity(GRAVITY);

  const music = k.play("city", { volume: musicVolume(), loop: true });
  const world = createWorld(k);

  let score = 0;
  let combo = 0;
  let elapsed = 0;
  let paused = false;
  let dead = false;

  const speed = () => Math.min(MAX_SPEED, settings.startSpeed + elapsed * settings.acceleration);

  const scoreText = addText(k, "SCORE : 0", k.vec2(20, 60), 72, [255, 255, 255], "left");
  const speedText = addText(k, "", k.vec2(W - 20, 50), 40, GOLD, "right");

  const player = createPlayer(k, k.vec2(PLAYER_START.x, PLAYER_START.y));

  // --- input -----------------------------------------------------------
  k.onButtonPress("jump", () => {
    if (!paused && !dead) player.tryJump();
  });

  // --- pause overlay ---------------------------------------------------
  const pauseUI = k.add([k.z(100)]);
  pauseUI.add([k.rect(W, H), k.color(0, 0, 0), k.opacity(0.6)]);
  const pt = pauseUI.add([k.text("PAUSED", { font: "mania", size: 140 }), k.color(...GOLD), k.anchor("center"), k.pos(W / 2, H / 2 - 40)]);
  pt.use(k.z(101));
  pauseUI.add([k.text("ESC / P TO RESUME  -  M FOR MENU", { font: "mania", size: 36 }), k.color(255, 255, 255), k.anchor("center"), k.pos(W / 2, H / 2 + 80), k.z(101)]);
  pauseUI.hidden = true;

  function setPaused(on: boolean) {
    if (dead) return;
    paused = on;
    k.getTreeRoot().paused = on;
    music.paused = on;
    pauseUI.hidden = !on;
  }
  k.onKeyPress(["escape", "p"], () => setPaused(!paused));
  k.onKeyPress("m", () => {
    if (paused) leave("main-menu");
  });

  function leave(scene: string, ...args: unknown[]) {
    music.stop();
    k.getTreeRoot().paused = false;
    k.go(scene, ...args);
  }

  // --- collisions ------------------------------------------------------
  player.onCollide("enemy", (enemy: GameObj) => {
    if (dead) return;
    if (!player.isGrounded()) {
      // Stomp
      k.play("destroy", { volume: sfxVolume() * 0.5 });
      k.play("hyper-ring", { volume: sfxVolume() * 0.5 });
      k.destroy(enemy);
      player.play("jump");
      player.jump();
      combo += 1;
      score += 10 * combo;
      scoreText.setText(`SCORE : ${score}`);
      player.ringCollectUI.text = combo === 1 ? "+10" : `x${combo}`;
      k.wait(1, () => (player.ringCollectUI.text = ""));
      return;
    }
    dead = true;
    k.play("hurt", { volume: sfxVolume() * 0.5 });
    k.setData("current-score", score);
    leave("gameover", score);
  });

  player.onCollide("ring", (ring: GameObj) => {
    k.play("ring", { volume: sfxVolume() * 0.5 });
    k.destroy(ring);
    score += 1;
    scoreText.setText(`SCORE : ${score}`);
    player.ringCollectUI.text = "+1";
    k.wait(1, () => (player.ringCollectUI.text = ""));
  });

  // --- spawners --------------------------------------------------------
  function spawnEnemy() {
    const bug = createMotobug(k, k.vec2(SPAWN_X, ENEMY_Y));
    bug.onUpdate(() => {
      bug.move(-(speed() + ENEMY_EXTRA_SPEED), 0);
      if (bug.pos.x < -200) k.destroy(bug);
    });
    k.wait(k.rand(0.5, 2.5), spawnEnemy);
  }
  function spawnRing() {
    const ring = createRing(k, k.vec2(SPAWN_X, RING_Y));
    ring.onUpdate(() => {
      ring.move(-speed(), 0);
      if (ring.pos.x < -200) k.destroy(ring);
    });
    k.wait(k.rand(0.5, 3), spawnRing);
  }
  spawnEnemy();
  spawnRing();

  // invisible floor
  k.add([k.rect(W, 300), k.opacity(0), k.area(), k.pos(0, GROUND_Y), k.body({ isStatic: true })]);

  k.onUpdate(() => {
    const dt = k.dt();
    elapsed += dt;
    if (player.isGrounded()) combo = 0;
    world.update(speed(), dt, player.pos.y);
    speedText.setText(`SPEED : ${Math.round(speed())}`);
  });
}
