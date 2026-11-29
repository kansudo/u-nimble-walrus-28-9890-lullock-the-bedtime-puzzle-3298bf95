// Hands on the wheel: arrow keys or A and D to turn, Space to settle, M
// for sound, R to begin again. The mouse drags the wheel round, and a plain
// click settles the petal that is glowing. Any key or click wakes the title.
import { STAGE_WIDTH, STAGE_HEIGHT } from './config.js';

const CENTRE_X = STAGE_WIDTH / 2;
const CENTRE_Y = 372;

export function createInput(canvas, handlers) {
  const input = {
    keys: new Set(),
    push: 0, // -1 turning one way, 0 still, 1 the other
    dragTurn: 0, // degrees the pointer has dragged since the last frame
    dragging: false,
    lastPointerAngle: 0,
    movedWhileDown: 0,
  };

  function stagePoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (STAGE_WIDTH / rect.width),
      y: (event.clientY - rect.top) * (STAGE_HEIGHT / rect.height),
    };
  }

  // Angle round the wheel, in degrees, 0 at the top, growing clockwise.
  function pointerAngle(event) {
    const at = stagePoint(event);
    return (Math.atan2(at.x - CENTRE_X, -(at.y - CENTRE_Y)) * 180) / Math.PI;
  }

  function recomputePush() {
    const left = input.keys.has('ArrowLeft') || input.keys.has('a') || input.keys.has('A');
    const right = input.keys.has('ArrowRight') || input.keys.has('d') || input.keys.has('D');
    input.push = (right ? 1 : 0) - (left ? 1 : 0);
  }

  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    handlers.onGesture();
    if (event.code === 'Space' || event.code === 'Enter') {
      event.preventDefault();
      handlers.onSettle();
      return;
    }
    if (event.code === 'KeyM') {
      handlers.onMute();
      return;
    }
    if (event.code === 'KeyR') {
      handlers.onRestart();
      return;
    }
    input.keys.add(event.key);
    recomputePush();
    handlers.onGesture();
  });
  window.addEventListener('keyup', (event) => {
    input.keys.delete(event.key);
    recomputePush();
  });
  canvas.addEventListener('pointerdown', (event) => {
    handlers.onGesture();
    input.dragging = true;
    input.movedWhileDown = 0;
    input.lastPointerAngle = pointerAngle(event);
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!input.dragging) return;
    const angle = pointerAngle(event);
    let delta = angle - input.lastPointerAngle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    input.dragTurn += delta;
    input.movedWhileDown += Math.abs(delta);
    input.lastPointerAngle = angle;
  });
  canvas.addEventListener('pointerup', (event) => {
    input.dragging = false;
    // A click without a drag settles, like pressing Space.
    if (input.movedWhileDown < 4) handlers.onSettle();
    handlers.onGesture();
  });
  return input;
}
