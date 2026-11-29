// The night, drawn: the sky, the moon, the wheel and its petals, and the
// words. Everything is canvas and CSS, drawn fresh by this file; there are
// no images. As the session dims, the sky deepens, the stars come out and
// the petals soften — while the words stay light enough to read.
import {
  STAGE_WIDTH,
  STAGE_HEIGHT,
  WHEEL_RADIUS,
  PETAL_RADIUS,
  SLOT_RADIUS,
  MOON_RADIUS,
  PETALS,
  SLOT_ANGLES,
  HUES,
} from './config.js';
import { petalAngle } from './puzzle.js';
import { breathFullness, breathWords } from './breath.js';

const CENTRE_X = STAGE_WIDTH / 2;
const CENTRE_Y = 372;
const MOON_X = 1072;
const MOON_Y = 108;
const TEXT_COLOUR = '#e9e4d6';
const FAINT_TEXT_COLOUR = '#b9b4a4';

// The sky, from dusk to deep night, as brightness falls from 1 to 0.
function skyTop(brightness) {
  const r = Math.round(18 + 40 * brightness);
  const g = Math.round(23 + 45 * brightness);
  const b = Math.round(42 + 68 * brightness);
  return `rgb(${r}, ${g}, ${b})`;
}
function skyBottom(brightness) {
  const r = Math.round(10 + 24 * brightness);
  const g = Math.round(13 + 27 * brightness);
  const b = Math.round(26 + 42 * brightness);
  return `rgb(${r}, ${g}, ${b})`;
}

// Stars that were always there, only visible once the sky is dark enough.
const STARS = [];
for (let i = 0; i < 90; i += 1) {
  const seed = (i * 2654435761) % 1000 / 1000;
  const seed2 = (i * 40503) % 1000 / 1000;
  STARS.push({
    x: 40 + seed * (STAGE_WIDTH - 80),
    y: 30 + seed2 * (STAGE_HEIGHT - 220),
    size: 0.6 + seed * 1.4,
    twinkle: seed2 * Math.PI * 2,
  });
}

function drawSky(ctx, brightness, time) {
  const gradient = ctx.createLinearGradient(0, 0, 0, STAGE_HEIGHT);
  gradient.addColorStop(0, skyTop(brightness));
  gradient.addColorStop(1, skyBottom(brightness));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
  const starAlpha = Math.max(0, (1 - brightness) * 0.85);
  if (starAlpha > 0.02) {
    for (const star of STARS) {
      const twinkle = 0.7 + 0.3 * Math.sin(time * 0.7 + star.twinkle);
      ctx.globalAlpha = starAlpha * twinkle;
      ctx.fillStyle = '#e8e4d2';
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

function drawMoon(ctx, brightness) {
  const glow = ctx.createRadialGradient(MOON_X, MOON_Y, MOON_RADIUS * 0.4, MOON_X, MOON_Y, MOON_RADIUS * 2.4);
  glow.addColorStop(0, `rgba(242, 232, 201, ${0.28 * brightness + 0.1})`);
  glow.addColorStop(1, 'rgba(242, 232, 201, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(MOON_X, MOON_Y, MOON_RADIUS * 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = `rgba(242, 232, 201, ${0.5 + 0.45 * brightness})`;
  ctx.beginPath();
  ctx.arc(MOON_X, MOON_Y, MOON_RADIUS, 0, Math.PI * 2);
  ctx.fill();
}

function pointOnRing(angleDegrees, radius) {
  const angle = (angleDegrees - 90) * Math.PI / 180;
  return {
    x: CENTRE_X + Math.cos(angle) * radius,
    y: CENTRE_Y + Math.sin(angle) * radius,
  };
}

function drawPetal(ctx, x, y, angleDegrees, hue, alpha, glow) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((angleDegrees + 90) * Math.PI / 180);
  if (glow > 0) {
    ctx.shadowColor = hue;
    ctx.shadowBlur = 26 * glow;
  }
  const gradient = ctx.createRadialGradient(0, -PETAL_RADIUS * 0.4, 2, 0, 0, PETAL_RADIUS * 1.4);
  gradient.addColorStop(0, hue);
  gradient.addColorStop(1, hue);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(0, 0, PETAL_RADIUS * 0.62, PETAL_RADIUS, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = alpha * 0.55;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(0, -PETAL_RADIUS * 0.45, PETAL_RADIUS * 0.22, PETAL_RADIUS * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.globalAlpha = 1;
}

function drawWheel(ctx, wheel, brightness, time) {
  // The thin ring the petals ride on.
  ctx.strokeStyle = `rgba(233, 228, 214, ${0.12 + 0.22 * brightness})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(CENTRE_X, CENTRE_Y, WHEEL_RADIUS, 0, Math.PI * 2);
  ctx.stroke();
  // The hub at the middle, a small quiet moon of its own.
  ctx.fillStyle = `rgba(233, 228, 214, ${0.1 + 0.2 * brightness})`;
  ctx.beginPath();
  ctx.arc(CENTRE_X, CENTRE_Y, 12, 0, Math.PI * 2);
  ctx.fill();
  // Home slots: faint ghosts in each petal's hue, waiting to be filled.
  for (let i = 0; i < PETALS; i += 1) {
    const slot = pointOnRing(SLOT_ANGLES[i], WHEEL_RADIUS);
    ctx.strokeStyle = HUES[i];
    ctx.globalAlpha = wheel.settled[i] ? 0 : 0.16 + 0.2 * brightness;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 7]);
    ctx.beginPath();
    ctx.arc(slot.x, slot.y, SLOT_RADIUS, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.globalAlpha = 1;
  // Settled petals rest in their slots, softly lit.
  for (let i = 0; i < PETALS; i += 1) {
    if (!wheel.settled[i]) continue;
    const slot = pointOnRing(SLOT_ANGLES[i], WHEEL_RADIUS);
    const flash = wheel.settledFlashPetal === i ? wheel.settledFlash : 0;
    drawPetal(ctx, slot.x, slot.y, SLOT_ANGLES[i], HUES[i], 0.35 + 0.55 * brightness, flash);
  }
  // The petals still riding the wheel.
  for (let i = 0; i < PETALS; i += 1) {
    if (wheel.settled[i]) continue;
    const angle = petalAngle(wheel, i);
    const at = pointOnRing(angle, WHEEL_RADIUS);
    const glowing = wheel.glowing === i;
    const pulse = glowing ? 0.75 + 0.25 * Math.sin(time * 3) : 0;
    drawPetal(ctx, at.x, at.y, angle, HUES[i], 0.4 + 0.5 * brightness, pulse);
  }
}

function drawWords(ctx, text, x, y, size, colour, alpha) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = colour;
  ctx.font = `${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
  ctx.globalAlpha = 1;
}

function drawProgressDots(ctx, wheel) {
  for (let i = 0; i < PETALS; i += 1) {
    const x = CENTRE_X + (i - (PETALS - 1) / 2) * 26;
    ctx.fillStyle = wheel.settled[i] ? HUES[i] : 'rgba(233, 228, 214, 0.25)';
    ctx.beginPath();
    ctx.arc(x, 664, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawTitle(ctx, brightness) {
  drawWords(ctx, 'lullock', CENTRE_X, 92, 54, TEXT_COLOUR, 0.92);
  drawWords(ctx, 'a slow puzzle for switching off', CENTRE_X, 138, 19, FAINT_TEXT_COLOUR, 0.85);
  drawWords(ctx, 'turn the wheel · settle each petal into its home · drift to sleep', CENTRE_X, 618, 17, FAINT_TEXT_COLOUR, 0.8);
  drawWords(ctx, 'click or press any key to begin', CENTRE_X, 648, 17, TEXT_COLOUR, 0.65 + 0.25 * Math.sin(Date.now() / 900));
}

function drawPlayHints(ctx, wheel, muted) {
  const hint = wheel.glowing >= 0
    ? 'that petal is home — press space to settle it'
    : 'turn the wheel slowly · space settles a petal near its home';
  drawWords(ctx, hint, CENTRE_X, 618, 17, FAINT_TEXT_COLOUR, 0.85);
  drawWords(ctx, '← → turn · space settle · M sound ' + (muted ? '(off)' : '(on)'), CENTRE_X, 642, 14, FAINT_TEXT_COLOUR, 0.6);
  drawProgressDots(ctx, wheel);
}

function drawBreath(ctx, breath, brightness) {
  const fullness = breathFullness(breath);
  const radius = 62 + fullness * 86;
  const glow = ctx.createRadialGradient(CENTRE_X, CENTRE_Y, radius * 0.3, CENTRE_X, CENTRE_Y, radius * 1.5);
  glow.addColorStop(0, `rgba(216, 203, 168, ${0.2 + 0.25 * fullness})`);
  glow.addColorStop(1, 'rgba(216, 203, 168, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(CENTRE_X, CENTRE_Y, radius * 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = `rgba(233, 228, 214, ${0.55 + 0.35 * fullness})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(CENTRE_X, CENTRE_Y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = `rgba(233, 228, 214, ${0.1 + 0.16 * fullness})`;
  ctx.beginPath();
  ctx.arc(CENTRE_X, CENTRE_Y, radius, 0, Math.PI * 2);
  ctx.fill();
  drawWords(ctx, breathWords(breath), CENTRE_X, 168, 30, TEXT_COLOUR, 0.9);
  drawWords(ctx, `breath ${Math.min(breath.breath + 1, 4)} of 4`, CENTRE_X, 590, 16, FAINT_TEXT_COLOUR, 0.75);
  drawWords(ctx, 'slow breaths in and out', CENTRE_X, 618, 16, FAINT_TEXT_COLOUR, 0.6);
}

function drawEnd(ctx, wheel, brightness) {
  drawWords(ctx, 'good night', CENTRE_X, 120, 44, TEXT_COLOUR, 0.92);
  drawWords(ctx, 'the bloom is settled · the night is quiet', CENTRE_X, 164, 18, FAINT_TEXT_COLOUR, 0.8);
  drawWords(ctx, 'press R to begin again', CENTRE_X, 618, 16, FAINT_TEXT_COLOUR, 0.7);
  drawProgressDots(ctx, wheel);
}

/** Draw one frame. `screen` is title, play, breath or end. */
export function drawScene(ctx, state) {
  const { screen, wheel, brightness, breath, muted, time } = state;
  ctx.clearRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
  drawSky(ctx, brightness, time);
  drawMoon(ctx, brightness);
  if (screen === 'breath') {
    drawBreath(ctx, breath, brightness);
    return;
  }
  drawWheel(ctx, wheel, brightness, time);
  if (screen === 'title') drawTitle(ctx, brightness);
  if (screen === 'play') drawPlayHints(ctx, wheel, muted);
  if (screen === 'end') drawEnd(ctx, wheel, brightness);
}
