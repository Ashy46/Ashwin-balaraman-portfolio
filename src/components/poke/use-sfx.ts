// Pokémon-style menu sound effects.
//
// If a real audio file exists in /public/sfx (e.g. the classic "A button"
// sound), it is played; otherwise we fall back to a synthesized chiptune blip
// via the Web Audio API. Drop files at:
//   public/sfx/select.mp3   ← the YouTube "A button" sound goes here
//   public/sfx/move.mp3
//   public/sfx/back.mp3

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function blip(
  c: AudioContext,
  fromFreq: number,
  toFreq: number,
  start: number,
  dur: number,
  vol = 0.05
) {
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = "square";
  osc.frequency.setValueAtTime(fromFreq, start);
  osc.frequency.exponentialRampToValueAtTime(toFreq, start + dur);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(vol, start + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(start);
  osc.stop(start + dur + 0.02);
}

// Remember which sound files actually exist (probed once, silently).
const known: Record<string, boolean> = {};
const probed = new Set<string>();

function probe(url: string) {
  if (probed.has(url)) return;
  probed.add(url);
  const a = new Audio();
  a.addEventListener("canplaythrough", () => (known[url] = true), {
    once: true,
  });
  a.addEventListener("error", () => (known[url] = false), { once: true });
  a.src = url;
  a.load();
}

function playFile(url: string): boolean {
  if (typeof window === "undefined") return false;
  if (known[url] === true) {
    const audio = new Audio(url);
    audio.volume = 0.5;
    void audio.play();
    return true;
  }
  probe(url); // first time: figure out if it exists (no sound) → synth this call
  return false;
}

/** Short high blip — moving the cursor between menu items. */
export function playMove() {
  if (playFile("/sfx/move.mp3")) return;
  const c = getCtx();
  if (!c) return;
  blip(c, 880, 920, c.currentTime, 0.045);
}

/** The "A button" confirm — plays /sfx/select.mp3 if present, else a synth boop. */
export function playSelect() {
  if (playFile("/sfx/select.mp3")) return;
  const c = getCtx();
  if (!c) return;
  // crisp single blip with a slight downward bend, à la the A-button press
  blip(c, 1245, 880, c.currentTime, 0.07, 0.06);
}

/** Descending boop — cancel / back. */
export function playBack() {
  if (playFile("/sfx/back.mp3")) return;
  const c = getCtx();
  if (!c) return;
  blip(c, 660, 440, c.currentTime, 0.09);
}
