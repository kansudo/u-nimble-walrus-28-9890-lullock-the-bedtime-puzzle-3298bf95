// Lullock: one slow wheel, six petals, then a few slow breaths.
// The loop, the screens and the dimming live here; the wheel, the sound,
// the breath and the drawing each live in their own file.
import {
  STAGE_WIDTH,
  STAGE_HEIGHT,
  DIM_PER_SETTLE,
  BRIGHTNESS_START,
  EASE_PER_SECOND,
} from './config.js';
import { createWheel, turnWheel, settleNearest, wheelComplete } from './puzzle.js';
import { createSound, startSound, gainForSettled, updateSound, playChime, toggleMute } from './audio.js';
import { createBreath, stepBreath } from './breath.js';
import { drawScene } from './render.js';
import { createInput } from './input.js';
import { stageShot } from './shots.js';

const COMPLETE_PAUSE_SECONDS = 1.4;

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');

const game = {
  screen: 'title',
  wheel: createWheel(),
  breath: createBreath(),
  brightness: BRIGHTNESS_START,
  targetBrightness: BRIGHTNESS_START,
  muted: false,
  time: 0,
  completeTimer: 0,
  frozen: false, // a photographed moment: the wheel holds still
  sound: createSound(),
};

// The canvas keeps its 1280 by 720 stage and scales to the window.
function fitCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = STAGE_WIDTH * ratio;
  canvas.height = STAGE_HEIGHT * ratio;
  const scale = Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT);
  canvas.style.width = `${Math.floor(STAGE_WIDTH * scale)}px`;
  canvas.style.height = `${Math.floor(STAGE_HEIGHT * scale)}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

function begin() {
  if (game.screen === 'title') game.screen = 'play';
}

function restart() {
  if (game.screen !== 'end') return;
  game.wheel = createWheel();
  game.breath = createBreath();
  game.brightness = BRIGHTNESS_START;
  game.targetBrightness = BRIGHTNESS_START;
  game.completeTimer = 0;
  game.screen = 'title';
}

const input = createInput(canvas, {
  onGesture() {
    startSound(game.sound);
    begin();
  },
  onSettle() {
    if (game.screen === 'title') {
      begin();
      return;
    }
    if (game.screen !== 'play') return;
    const settled = settleNearest(game.wheel);
    if (settled >= 0) {
      game.targetBrightness = BRIGHTNESS_START - DIM_PER_SETTLE * game.wheel.settledCount;
      game.sound.targetGain = gainForSettled(game.wheel.settledCount);
      playChime(game.sound, game.wheel.settledCount);
      if (wheelComplete(game.wheel)) game.completeTimer = COMPLETE_PAUSE_SECONDS;
    }
  },
  onMute() {
    game.muted = toggleMute(game.sound);
  },
  onRestart() {
    restart();
  },
});

function step(dt) {
  game.time += dt;
  if (game.screen === 'play' && !game.frozen) {
    turnWheel(game.wheel, dt, input.push);
    if (input.dragTurn !== 0) {
      game.wheel.angle = (game.wheel.angle + input.dragTurn + 360) % 360;
      input.dragTurn = 0;
    }
    if (game.completeTimer > 0) {
      game.completeTimer -= dt;
      if (game.completeTimer <= 0) {
        game.screen = 'breath';
        game.breath = createBreath();
      }
    }
  }
  if (game.screen === 'breath' && !game.frozen) stepBreath(game.breath, dt);
  if (game.breath.done && game.screen === 'breath') game.screen = 'end';
  game.brightness += (game.targetBrightness - game.brightness) * Math.min(1, dt * EASE_PER_SECOND);
  updateSound(game.sound, dt);
  drawScene(ctx, {
    screen: game.screen,
    wheel: game.wheel,
    brightness: game.brightness,
    breath: game.breath,
    muted: game.muted,
    time: game.time,
  });
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  step(dt);
  requestAnimationFrame(frame);
}

// A photographed moment (?shot=start|mid|late|breath) holds the game still
// at that point of the session, so the picture is the same every time.
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) {
  game.frozen = true;
  stageShot(shot, game);
}
requestAnimationFrame(frame);

// A handle for testing the real game from the outside.
window.__lullock = game;
