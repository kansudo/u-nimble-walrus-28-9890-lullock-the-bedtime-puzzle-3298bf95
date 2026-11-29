// The closing breath: after the last petal settles, the game slows right
// down to a few slow breaths in and out, then says good night.
import { BREATHS, BREATH_IN_SECONDS, BREATH_OUT_SECONDS } from './config.js';

export const BREATH_CYCLE_SECONDS = BREATH_IN_SECONDS + BREATH_OUT_SECONDS;

export function createBreath() {
  return {
    breath: 0, // breaths finished so far
    elapsed: 0, // seconds into the current breath
    done: false,
  };
}

/** Advance the breath by `dt` seconds. */
export function stepBreath(breath, dt) {
  if (breath.done) return;
  breath.elapsed += dt;
  if (breath.elapsed >= BREATH_CYCLE_SECONDS) {
    breath.elapsed -= BREATH_CYCLE_SECONDS;
    breath.breath += 1;
    if (breath.breath >= BREATHS) breath.done = true;
  }
}

/** True while the circle is swelling (breathing in). */
export function breathingIn(breath) {
  return breath.elapsed < BREATH_IN_SECONDS;
}

/** 0 at the start of a breath, 1 at its fullest, back to 0 at its end. */
export function breathFullness(breath) {
  if (breathingIn(breath)) return breath.elapsed / BREATH_IN_SECONDS;
  return 1 - (breath.elapsed - BREATH_IN_SECONDS) / BREATH_OUT_SECONDS;
}

/** The words the screen shows for this moment of the breath. */
export function breathWords(breath) {
  if (breath.done) return 'good night';
  return breathingIn(breath) ? 'breathe in…' : 'breathe out…';
}
