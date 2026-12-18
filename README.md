# Ring Rush

Endless runner built with [KAPLAY](https://kaplayjs.com), TypeScript and Vite.

## Run
```bash
npm install
npm run dev      # dev server
npm run build    # type-check + production build -> dist/
```

## Controls
- Jump: Space / Up / W / click / tap (stomp Motobugs while airborne for combos)
- Pause: Esc or P (M while paused returns to menu)
- Menus: Up/Down + Enter, or mouse/touch

## Settings (saved in localStorage)
Start speed, acceleration, music volume, SFX volume.

## Assets
The game expects these in `public/` (copy them from the original Ring Rush repo or your local project):
```
public/favicon.svg
public/fonts/mania.ttf
public/graphics/{chemical-bg,motobug,platforms,ring,sonic}.png
public/sounds/{city.mp3,Destroy.wav,Hurt.wav,HyperRing.wav,Jump.wav,Ring.wav}
```

## Structure
```
src/config.ts      constants (gravity, speeds, ranks)
src/settings.ts    persisted player settings
src/world.ts       scrolling background/ground
src/entities/      player, motobug, ring
src/scenes/        menu, settings, game, gameover
src/ui.ts          text + button helpers
public/            sprites, sounds, font
```
