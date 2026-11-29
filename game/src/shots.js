// The four frames the maker photographs: the puzzle near its start, mid
// session dimmed and quieted, the dim end, and the closing breath. Each one
// sets the real game to that exact moment — no separate scene, no mock-up —
// so a screenshot is what a short session really looks like.
import { DIM_PER_SETTLE, BRIGHTNESS_START } from './config.js';
import { BREATH_IN_SECONDS } from './config.js';

/**
 * Put `game` at the named moment and return the screen to show. Any other
 * name is the start. The wheel's turn is fixed, so the same name always
 * gives the same frame.
 */
export function stageShot(name, game) {
  const wheel = game.wheel;
  wheel.settled = wheel.settled.map(() => false);
  wheel.settledCount = 0;
  wheel.glowing = -1;
  wheel.settledFlash = 0;
  wheel.settledFlashPetal = -1;
  game.breath.breath = 0;
  game.breath.elapsed = 0;
  game.breath.done = false;

  if (name === 'mid') {
    // Three petals home, the fourth glowing as it comes into line.
    for (let i = 0; i < 3; i += 1) wheel.settled[i] = true;
    wheel.settledCount = 3;
    wheel.angle = 40;
    wheel.glowing = 3;
    game.screen = 'play';
  } else if (name === 'late') {
    // Every petal home, the night at its dimmest, just before the breath.
    for (let i = 0; i < wheel.settled.length; i += 1) wheel.settled[i] = true;
    wheel.settledCount = wheel.settled.length;
    wheel.angle = 52;
    game.screen = 'play';
  } else if (name === 'breath') {
    // Halfway through a slow breath in, the circle half grown.
    for (let i = 0; i < wheel.settled.length; i += 1) wheel.settled[i] = true;
    wheel.settledCount = wheel.settled.length;
    wheel.angle = 52;
    game.breath.elapsed = BREATH_IN_SECONDS / 2;
    game.screen = 'breath';
  } else {
    // The start: the wheel unturned, the sky at its brightest.
    wheel.angle = 330;
    game.screen = 'play';
  }
  game.targetBrightness = BRIGHTNESS_START - DIM_PER_SETTLE * wheel.settledCount;
  game.brightness = game.targetBrightness;
  return game.screen;
}
