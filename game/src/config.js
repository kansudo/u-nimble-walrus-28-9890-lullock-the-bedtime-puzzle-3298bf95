// Lullock tuning: every number that sets the pace, the light and the sound.
// One slow wheel, six petals, six settles, then four slow breaths.
export const PETALS = 6;

// Petals sit evenly on the wheel; their home slots drift a little wider
// apart, so each petal comes into line at its own wheel angle as the wheel
// turns one slow sixth of a revolution.
export const PETAL_ANGLES = [0, 60, 120, 180, 240, 300];
export const SLOT_ANGLES = [2, 72, 142, 212, 282, 352];

// Soft hues, one per petal; a slot wears its petal's hue as a faint ghost.
export const HUES = ['#d9a0a8', '#e0b48f', '#ddd3a0', '#a8c0a0', '#9db4cc', '#b3a6cc'];

// The wheel drifts on its own like a music box; holding a key turns it a
// little faster. Nothing here is fast: a full turn takes a minute and a half.
export const DRIFT_DEGREES_PER_SECOND = 4;
export const KEY_DEGREES_PER_SECOND = 14;
export const MAX_TURN_DEGREES_PER_SECOND = 18;

// A petal settles when it is this close to its slot, in degrees.
export const SETTLE_TOLERANCE_DEGREES = 7;
// A petal within this range glows, so the player can see it coming.
export const GLOW_RANGE_DEGREES = 14;

// Light and sound fall one step per settled petal, eased, never jumping.
export const DIM_PER_SETTLE = 0.11;
export const BRIGHTNESS_START = 1.0;
export const GAIN_START = 0.5;
export const GAIN_PER_SETTLE = 0.06;
export const EASE_PER_SECOND = 0.8;

// The closing breath: four slow breaths, four seconds in, four seconds out.
export const BREATHS = 4;
export const BREATH_IN_SECONDS = 4;
export const BREATH_OUT_SECONDS = 4;

// The stage the canvas draws into; the page scales it to the window.
export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 720;
export const WHEEL_RADIUS = 205;
export const PETAL_RADIUS = 34;
export const SLOT_RADIUS = 40;
export const MOON_RADIUS = 46;
