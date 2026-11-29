// The wheel: six petals on a slow ring, six home slots fixed to the night.
// Pure state, no drawing and no sound: main.js drives it, render.js draws it.
import {
  PETALS,
  PETAL_ANGLES,
  SLOT_ANGLES,
  DRIFT_DEGREES_PER_SECOND,
  KEY_DEGREES_PER_SECOND,
  MAX_TURN_DEGREES_PER_SECOND,
  SETTLE_TOLERANCE_DEGREES,
  GLOW_RANGE_DEGREES,
} from './config.js';

const FULL_TURN = 360;

/** How far apart two angles are on a circle, in degrees, 0 to 180. */
export function angleGap(a, b) {
  let gap = (a - b) % FULL_TURN;
  if (gap > 180) gap -= FULL_TURN;
  if (gap < -180) gap += FULL_TURN;
  return Math.abs(gap);
}

export function createWheel() {
  return {
    // The wheel starts a little before the first home, so the opening is
    // quiet: nothing is close enough to settle until it has drifted a while.
    angle: 330, // the wheel's turn, in degrees; it only ever grows
    speed: 0, // degrees per second the player is adding right now
    settled: new Array(PETALS).fill(false),
    settledCount: 0,
    // The petal nearest its slot, when one is close enough to glow.
    glowing: -1,
    // A soft flash (0 to 1) on the petal that just settled.
    settledFlash: 0,
    settledFlashPetal: -1,
  };
}

/** Where petal `i` sits on the night right now, in degrees. */
export function petalAngle(wheel, i) {
  return (PETAL_ANGLES[i] + wheel.angle) % FULL_TURN;
}

/** How far petal `i` is from its home slot, in degrees. */
export function petalGap(wheel, i) {
  return angleGap(petalAngle(wheel, i), SLOT_ANGLES[i]);
}

/**
 * Turn the wheel for `dt` seconds. It always drifts a little on its own;
 * `push` (-1, 0 or 1) is the player holding a turn key or dragging.
 */
export function turnWheel(wheel, dt, push) {
  const wanted = DRIFT_DEGREES_PER_SECOND + push * KEY_DEGREES_PER_SECOND;
  const speed = Math.min(wanted, MAX_TURN_DEGREES_PER_SECOND);
  wheel.angle = (wheel.angle + speed * dt) % FULL_TURN;
  wheel.speed = speed;
  wheel.settledFlash = Math.max(0, wheel.settledFlash - dt * 0.5);
  // Find the unsettled petal closest to home, if it is close enough to glow.
  let best = -1;
  let bestGap = GLOW_RANGE_DEGREES;
  for (let i = 0; i < PETALS; i += 1) {
    if (wheel.settled[i]) continue;
    const gap = petalGap(wheel, i);
    if (gap < bestGap) {
      bestGap = gap;
      best = i;
    }
  }
  wheel.glowing = best;
}

/**
 * Settle the petal nearest its home, if it is close enough. Returns the
 * petal's index, or -1 when nothing is close enough to settle.
 */
export function settleNearest(wheel) {
  let best = -1;
  let bestGap = SETTLE_TOLERANCE_DEGREES;
  for (let i = 0; i < PETALS; i += 1) {
    if (wheel.settled[i]) continue;
    const gap = petalGap(wheel, i);
    if (gap < bestGap) {
      bestGap = gap;
      best = i;
    }
  }
  if (best === -1) return -1;
  wheel.settled[best] = true;
  wheel.settledCount += 1;
  wheel.settledFlash = 1;
  wheel.settledFlashPetal = best;
  wheel.glowing = -1;
  return best;
}

/** True once every petal has found its home. */
export function wheelComplete(wheel) {
  return wheel.settledCount >= PETALS;
}
