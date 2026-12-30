// Plays a folder of pictures on a canvas, driven by scroll. Only the frames around the current
// position are kept decoded, so memory stays low.
const waiting = [];
let downloading = 0;

// Calls `start` once no other sequence is downloading. Returns a function that cancels the wait.
export function whenQuiet(start) {
  if (!downloading) {
    start();
    return () => {};
  }
  waiting.push(start);
  return () => {
    const i = waiting.indexOf(start);
    if (i >= 0) waiting.splice(i, 1);
  };
}

const pause = (ms) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

export class FramePlayer {
  constructor(canvas, urls, { ahead = 9, behind = 5, parallel = 6, priority = 'auto' } = {}) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d', { alpha: false });
    this.urls = urls;
    this.blobs = new Array(urls.length);
    this.bitmaps = new Map();
    this.busy = new Set();
    this.ahead = ahead;
    this.behind = behind;
    this.parallel = parallel;
    this.priority = priority;
    this.position = 0;
    this.target = 0;
    this.touched = 0;
    this.frame = 0;
    this.direction = 1;
    this.started = false;
    this.dead = false;
    this.shown = false;
    this.key = '';
  }

  // Every 12th frame first, then the gaps, always favouring the part the visitor is looking at.
  async load() {
    if (this.started || this.dead) return;
    this.started = true;
    this.abort = new AbortController();
    downloading += 1;
    const level = (i) => [12, 6, 3, 1].findIndex((step) => i % step === 0);
    const left = new Set(this.urls.keys());
    const next = () => {
      let best = -1;
      let score = Infinity;
      for (const i of left) {
        const s = level(i) * 9 + Math.abs(i - this.target);
        if (s < score) {
          score = s;
          best = i;
        }
      }
      left.delete(best);
      return best;
    };
    const work = async () => {
      while (left.size && !this.dead) await this.fetch(next());
    };
    await Promise.all(Array.from({ length: this.parallel }, work));
    downloading -= 1;
    if (!downloading) waiting.splice(0).forEach((start) => start());
  }

  async fetch(i) {
    for (let attempt = 0; attempt < 4 && !this.dead; attempt += 1) {
      try {
        const response = await fetch(this.urls[i], { signal: this.abort.signal, priority: this.priority });
        // A missing file can come back as a web page, so check that it really is a picture.
        if (response.ok && /^image\//.test(response.headers.get('content-type') || '')) {
          this.blobs[i] = await response.blob();
          this.fill();
          return;
        }
        if (response.status === 404) return;
      } catch {
        if (this.dead) return;
      }
      await pause(500 * 2 ** attempt);
    }
  }

  seek(position) {
    if (position === this.target && !this.frame && this.position === Math.round(position)) return;
    if (position !== this.target) {
      this.direction = position > this.target ? 1 : -1;
      this.touched = performance.now();
    }
    this.target = position;
    if (!this.frame) this.frame = requestAnimationFrame(this.step);
  }

  // Neighbouring frames are blended while moving; once scrolling stops it settles on a single sharp one.
  step = () => {
    if (this.dead) return;
    const idle = performance.now() - this.touched > 130;
    const goal = idle ? Math.round(this.target) : this.target;
    this.position += (goal - this.position) * 0.36;
    if (Math.abs(goal - this.position) < 0.006) this.position = goal;
    this.draw();
    this.fill();
    this.frame = idle && this.position === goal ? 0 : requestAnimationFrame(this.step);
  };

  range() {
    const i = Math.floor(this.position);
    const [front, back] = this.direction > 0 ? [this.ahead, this.behind] : [this.behind, this.ahead];
    return [Math.max(0, i - back), Math.min(this.urls.length - 1, i + front)];
  }

  fill() {
    const [from, to] = this.range();
    const i = Math.floor(this.position);
    for (const [n, bitmap] of this.bitmaps)
      if (n < from - 3 || n > to + 3) {
        bitmap.close?.();
        this.bitmaps.delete(n);
      }
    const wanted = [];
    for (let n = from; n <= to; n += 1) if (this.blobs[n] && !this.bitmaps.has(n) && !this.busy.has(n)) wanted.push(n);
    wanted.sort((a, b) => Math.abs(a - i) - Math.abs(b - i));
    for (const n of wanted.slice(0, 4 - this.busy.size)) {
      this.busy.add(n);
      createImageBitmap(this.blobs[n])
        .then((bitmap) => {
          this.busy.delete(n);
          const [a, b] = this.range();
          if (this.dead || n < a - 3 || n > b + 3) {
            bitmap.close?.();
            return;
          }
          this.bitmaps.set(n, bitmap);
          this.draw();
          this.fill();
        })
        .catch(() => {
          this.busy.delete(n);
          this.blobs[n] = undefined;
        });
    }
  }

  nearest(i) {
    for (let step = 0; step < 14; step += 1) {
      if (this.bitmaps.has(i - step)) return i - step;
      if (this.bitmaps.has(i + step)) return i + step;
    }
    return -1;
  }

  draw() {
    const i = Math.floor(this.position),
      part = this.position - i;
    const base = this.nearest(i);
    if (base < 0) return;
    const next = base === i && part > 0.02 && this.bitmaps.has(i + 1) ? i + 1 : -1;
    const key = `${base}|${next}|${next < 0 ? 0 : part.toFixed(3)}`;
    if (key === this.key) return;
    this.key = key;
    const first = this.bitmaps.get(base);
    const { canvas, context } = this;
    if (canvas.width !== first.width || canvas.height !== first.height) {
      canvas.width = first.width;
      canvas.height = first.height;
    }
    context.globalAlpha = 1;
    context.drawImage(first, 0, 0);
    if (next >= 0) {
      context.globalAlpha = part;
      context.drawImage(this.bitmaps.get(next), 0, 0);
    }
    if (!this.shown) {
      this.shown = true;
      canvas.classList.add('has-frame');
    }
  }

  destroy() {
    this.dead = true;
    cancelAnimationFrame(this.frame);
    this.abort?.abort();
    for (const bitmap of this.bitmaps.values()) bitmap.close?.();
    this.bitmaps.clear();
    this.blobs.length = 0;
  }
}

// Skip the heavy sequences for visitors on data-saver or very slow connections.
export const canPlayFrames = () => {
  const c = navigator.connection;
  return typeof createImageBitmap === 'function' && !(c && (c.saveData || /(^|-)2g/.test(c.effectiveType || '')));
};
export const isPortrait = () => window.innerWidth / window.innerHeight < 0.8;
export const pad = (n, size = 3) => String(n).padStart(size, '0');
