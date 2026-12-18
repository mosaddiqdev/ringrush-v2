// All tunable game constants live here so balancing is one-file work.
export const W = 1920;
export const H = 1080;

export const GRAVITY = 3100;
export const JUMP_FORCE = 1700;

export const GROUND_Y = 832; // top of the invisible floor collider
export const PLAYER_START = { x: 200, y: 745 };
export const ENEMY_Y = 773;
export const RING_Y = 745;
export const SPAWN_X = 1950;

export const PLATFORM_Y = 450;
export const PLATFORM_W = 1280 * 4; // sprite is 1280px wide, scaled x4
export const BG_W = 1920 * 2; // sprite is 1920px wide, scaled x2
export const BG_SPEED = 100;

// Speed model: world speed = startSpeed + elapsedSeconds * acceleration (capped).
export const MAX_SPEED = 3000;
// Motobugs move a bit faster than the world so they feel threatening early on.
export const ENEMY_EXTRA_SPEED = 300;

export const RANKS = ["F", "E", "D", "C", "B", "A", "S"] as const;
// Score needed for RANKS[i+1]; below the first threshold you are rank F.
const RANK_THRESHOLDS = [50, 80, 100, 200, 300, 400, 500];

export function rankFor(score: number): string {
  let rank: string = RANKS[0];
  RANK_THRESHOLDS.forEach((t, i) => {
    if (score >= t) rank = RANKS[i + 1];
  });
  return rank;
}
