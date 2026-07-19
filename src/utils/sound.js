// Tiny dependency-free sound effects using the Web Audio API — no external
// mp3 assets required. Silently no-ops in environments without audio.

let ctx
function getCtx() {
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null
    ctx = new AudioCtx()
  }
  return ctx
}

function tone(freq, duration, type = 'sine', delay = 0) {
  const audioCtx = getCtx()
  if (!audioCtx) return
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0.001, audioCtx.currentTime + delay)
  gain.gain.exponentialRampToValueAtTime(0.18, audioCtx.currentTime + delay + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + duration)
  osc.connect(gain)
  gain.connect(audioCtx.destination)
  osc.start(audioCtx.currentTime + delay)
  osc.stop(audioCtx.currentTime + delay + duration + 0.02)
}

export function playCorrect() {
  tone(523.25, 0.12, 'sine')
  tone(783.99, 0.16, 'sine', 0.1)
}

export function playWrong() {
  tone(196, 0.25, 'sawtooth')
}

export function playTick() {
  tone(880, 0.05, 'square')
}

export function playComplete() {
  tone(523.25, 0.12, 'sine')
  tone(659.25, 0.12, 'sine', 0.12)
  tone(783.99, 0.2, 'sine', 0.24)
}
