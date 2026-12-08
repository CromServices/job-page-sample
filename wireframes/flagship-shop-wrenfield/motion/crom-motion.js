// Crom motion kernel: auto-mounts [data-motion] modules. Self-hosted, no dependencies, no network.
const REG = {};
export function register(mod) { REG[mod.name] = mod; }
export function mount(root = document) {
  const html = document.documentElement;
  const q = new URLSearchParams(location.search);
  const reduced = q.get('motion') === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = matchMedia('(pointer: coarse)').matches;
  html.classList.add('motion-on');
  if (reduced) html.classList.add('motion-reduced');
  const ctx = {
    reduced, coarse,
    observe(el, cb) {
      if (!('IntersectionObserver' in window)) { cb(true); return () => {}; }
      const io = new IntersectionObserver((es) => es.forEach((e) => cb(e.isIntersecting)), { rootMargin: '120px' });
      io.observe(el);
      return () => io.disconnect();
    },
  };
  const out = [];
  root.querySelectorAll('[data-motion]').forEach((el) => {
    const mod = REG[el.dataset.motion];
    if (!mod) return;
    let opts = {};
    try { opts = JSON.parse(el.dataset.motionOptions || '{}'); } catch (e) { opts = {}; }
    try {
      out.push(mod.init(el, opts, ctx));
      el.dispatchEvent(new CustomEvent('crom:ready'));
    } catch (err) { console.warn('motion', el.dataset.motion, err); }
  });
  return out;
}

// turntable: frame-sequence canvas. Auto turn, drag with inertia, scroll mapping, arrow keys,
// reduced-motion angle buttons. The first frame stays a normal <img> under the canvas, so the
// piece always renders without script, before frames load, and with reduced motion.
const m_turntable = {
  name: 'turntable',
  init(el, o, ctx) {
    const img = el.querySelector('img');
    const cv = document.createElement('canvas');
    cv.className = 'tt-canvas';
    cv.setAttribute('aria-hidden', 'true');
    el.appendChild(cv);
    const g = cv.getContext('2d');
    const phone = matchMedia('(max-width: 760px)').matches;
    const N = phone ? (o.framesM || 24) : (o.frames || 36);
    const src = phone ? o.srcM : o.src;
    const rest = phone ? (o.restM ?? 3) : (o.rest ?? 4);
    const name = (n) => src.replace('{n}', String(n).padStart(2, '0'));
    const frames = [];
    let pos = rest, vel = 0, off = 0, drawn = '', raf = 0, onScreen = true, over = null, loaded = 0, auto = null;
    const hint = el.parentElement.querySelector('.tt-hint');
    const wrap = (i) => ((Math.round(i) % N) + N) % N;
    const draw = () => {
      const f = over || frames[wrap(pos + off)];
      if (!f || !f.complete || !f.naturalWidth || f.src === drawn) return;
      drawn = f.src;
      g.drawImage(f, 0, 0, cv.width, cv.height);
      el.classList.add('tt-live');
    };
    const size = () => {
      const r = el.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.round(r.width * d));
      cv.height = Math.max(1, Math.round(r.height * d));
      drawn = '';
      draw();
    };
    const loop = (fn) => { cancelAnimationFrame(raf); const step = (t) => { if (onScreen && fn(t) !== false) raf = requestAnimationFrame(step); else if (!onScreen) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
    const stop = () => { cancelAnimationFrame(raf); auto = null; };
    const showHint = (on) => { if (hint) hint.classList.toggle('on', on); };
    const autoTurn = () => {
      if (ctx.reduced || !o.auto) return;
      const ms = o.auto.ms || 2400, turns = o.auto.turns || 1;
      let t0 = 0;
      auto = true;
      loop((t) => {
        if (!auto) return false;
        if (!t0) t0 = t;
        const k = Math.min(1, (t - t0) / ms);
        pos = rest + N * turns * (1 - Math.pow(1 - k, 4));
        draw();
        if (k >= 1) {
          pos = rest; auto = null; el.dispatchEvent(new CustomEvent('crom:done'));
          if (hint) { setTimeout(() => showHint(true), 400); setTimeout(() => showHint(false), 6400); }
          return false;
        }
      });
    };
    const load = () => {
      for (let i = 0; i < N; i++) {
        const im = new Image();
        im.decoding = 'async';
        im.onload = () => { if (++loaded === N) autoTurn(); else if (wrap(pos + off) === i) draw(); };
        im.src = name(i);
        frames[i] = im;
      }
    };
    size();
    addEventListener('resize', size, { passive: true });
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1));
    const kick = () => idle(load, { timeout: 300 });
    if (img && !img.complete) img.addEventListener('load', kick, { once: true }); else kick();
    ctx.observe(el, (v) => { onScreen = v; });
    // drag (horizontal); vertical scroll always wins via touch-action: pan-y
    let x0 = null, lastX = 0, lastT = 0;
    el.addEventListener('pointerdown', (e) => {
      stop(); over = null; showHint(false);
      x0 = lastX = e.clientX; lastT = performance.now(); vel = 0;
      el.setPointerCapture(e.pointerId); el.classList.add('tt-drag');
    });
    el.addEventListener('pointermove', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - lastX, now = performance.now();
      pos -= dx / 12;
      vel = (-dx / 12) * (16 / Math.max(8, now - lastT));
      lastX = e.clientX; lastT = now;
      draw();
    });
    const up = () => {
      if (x0 === null) return;
      x0 = null; el.classList.remove('tt-drag');
      if (ctx.reduced || performance.now() - lastT > 80) { vel = 0; return; }
      loop(() => { pos += vel; vel *= 0.92; draw(); return Math.abs(vel) >= 0.02; });
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault(); stop(); over = null;
      pos += e.key === 'ArrowRight' ? 1 : -1; draw();
    });
    // scroll mapping: desktop only, never intercepts the wheel or locks the page
    const pin = o.scroll && !phone && !ctx.reduced ? el.closest(o.scroll) : null;
    if (pin) {
      let ticking = false;
      addEventListener('scroll', () => {
        if (ticking) return; ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const r = pin.getBoundingClientRect();
          const span = Math.max(1, r.height - innerHeight);
          const p = Math.min(1, Math.max(0, -r.top / span));
          off = p * N;
          if (!auto) draw();
        });
      }, { passive: true });
    }
    // angle buttons (shown when motion is reduced): switch frames instantly
    const angles = o.angles ? document.querySelector(o.angles) : null;
    if (angles) {
      angles.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-deg]');
        if (!b) return;
        stop();
        angles.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        if (b.dataset.deg === 'top') {
          const t = new Image();
          t.onload = () => { over = t; drawn = ''; draw(); };
          t.src = phone ? o.topM : o.top;
        } else {
          over = null; off = 0; pos = Number(b.dataset.deg) / (360 / N); drawn = ''; draw();
        }
      });
    }
    return { destroy() { stop(); removeEventListener('resize', size); cv.remove(); } };
  },
};

register(m_turntable);

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => mount(document));
else mount(document);
