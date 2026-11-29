// The sound of the night: a soft low pad that never stops, and one gentle
// chime each time a petal settles. Everything is synthesized in code with
// WebAudio; there are no audio files. The pad's loudness follows the light:
// as the scene dims, the sound quiets with it, smoothly, never in a jump.
import { GAIN_START, GAIN_PER_SETTLE } from './config.js';

// A slow chord, low and warm: A2 with its fifth above it.
const PAD_FREQUENCIES = [110, 164.81];
const PAD_TYPE = 'sine';
const PAD_FILTER_FREQUENCY = 620;
// One soft note per settle, rising through a gentle major scale.
const CHIME_NOTES = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0];

export function createSound() {
  return {
    context: null,
    master: null,
    padGain: null,
    muted: false,
    targetGain: GAIN_START,
    currentGain: 0,
    started: false,
  };
}

/** Build the audio graph on the first gesture; browsers need one. */
export function startSound(sound) {
  if (sound.started) return;
  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const master = context.createGain();
    master.gain.value = 0;
    master.connect(context.destination);
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = PAD_FILTER_FREQUENCY;
    const padGain = context.createGain();
    padGain.gain.value = 0.16;
    filter.connect(padGain);
    padGain.connect(master);
    for (const frequency of PAD_FREQUENCIES) {
      const voice = context.createOscillator();
      voice.type = PAD_TYPE;
      voice.frequency.value = frequency;
      voice.connect(filter);
      voice.start();
    }
    // A slow swell, so the pad breathes instead of sitting still.
    const swell = context.createOscillator();
    swell.type = 'sine';
    swell.frequency.value = 0.07;
    const swellGain = context.createGain();
    swellGain.gain.value = 0.05;
    swell.connect(swellGain);
    swellGain.connect(padGain.gain);
    swell.start();
    sound.context = context;
    sound.master = master;
    sound.padGain = padGain;
    sound.started = true;
  } catch {
    // No audio on this browser: the game stays silent and still plays.
    sound.started = false;
  }
}

/** The pad's loudness for `settled` petals; called as the light falls. */
export function gainForSettled(settled) {
  return Math.max(0.08, GAIN_START - settled * GAIN_PER_SETTLE);
}

/** Ease the master gain toward its target; call every frame. */
export function updateSound(sound, dt) {
  if (!sound.started || !sound.master) return;
  const goal = sound.muted ? 0 : sound.targetGain;
  sound.currentGain += (goal - sound.currentGain) * Math.min(1, dt * 0.8);
  sound.master.gain.value = sound.currentGain;
}

/** One soft chime for the petal that just settled. */
export function playChime(sound, settledCount) {
  if (!sound.started || !sound.context || !sound.master || sound.muted) return;
  const context = sound.context;
  const note = CHIME_NOTES[Math.min(settledCount - 1, CHIME_NOTES.length - 1)];
  const voice = context.createOscillator();
  voice.type = 'sine';
  voice.frequency.value = note;
  const envelope = context.createGain();
  envelope.gain.setValueAtTime(0, context.currentTime);
  envelope.gain.linearRampToValueAtTime(0.35, context.currentTime + 0.03);
  envelope.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 2.8);
  voice.connect(envelope);
  envelope.connect(sound.master);
  voice.start();
  voice.stop(context.currentTime + 3);
}

/** M toggles the sound. Returns the new muted state. */
export function toggleMute(sound) {
  sound.muted = !sound.muted;
  return sound.muted;
}
