/* crom-motion: kernel + reveal + scroll-story + draw-path (self-hosted, no dependencies). */
const RM = matchMedia("(prefers-reduced-motion: reduce)");
const reduced = () => RM.matches || /[?&]motion=off\b/.test(location.search);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
function bez(x1, y1, x2, y2) {
  const f = (t, a, b) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (x) => { let lo = 0, hi = 1, t = x; for (let i = 0; i < 18; i++) { t = (lo + hi) / 2; f(t, x1, x2) < x ? (lo = t) : (hi = t); } return f(t, y1, y2); };
}
export const easeOut = bez(0.2, 0, 0, 1);
function observe(el, cb, opts) { const io = new IntersectionObserver((es) => es.forEach((e) => cb(e.isIntersecting, e)), opts); io.observe(el); return io; }
function makeCtx() { return { reduced: reduced(), coarse: matchMedia("(pointer: coarse)").matches, observe, onFrame: (fn) => requestAnimationFrame(fn) }; }
const emit = (el, n) => el.dispatchEvent(new CustomEvent("crom:" + n, { bubbles: true }));

/* reveal: one-shot fade and rise on first view */
export const reveal = { name: "reveal", init(el, o, ctx) {
  if (ctx.reduced) { el.classList.add("is-in"); emit(el, "done"); return {}; }
  const io = observe(el, (on) => { if (!on) return; io.disconnect(); setTimeout(() => el.classList.add("is-in"), o.delay || 0); setTimeout(() => emit(el, "done"), (o.ms || 900) + (o.delay || 0)); }, { threshold: 0.15 });
  return { destroy() { io.disconnect(); } };
} };

/* scroll-story: progress 0..1 of a section against a reading line, written to --p */
export function storyProgress(el, line) {
  const r = el.getBoundingClientRect(); const y = innerHeight * line - r.top;
  return { y, p: clamp(y / r.height, 0, 1) };
}
export const scrollStory = { name: "scroll-story", init(el, o, ctx) {
  if (ctx.reduced) { el.style.setProperty("--p", 1); return {}; }
  let raf = 0; const line = o.line || 0.62;
  const tick = () => { raf = 0; el.style.setProperty("--p", storyProgress(el, line).p.toFixed(4)); };
  const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener("scroll", on, { passive: true }); addEventListener("resize", on, { passive: true }); tick();
  return { destroy() { removeEventListener("scroll", on); removeEventListener("resize", on); } };
} };

/* draw-path: draws the spine from load, then follows scroll; lights nodes and steps; draws a tick at the end */
export const drawPath = { name: "draw-path", init(el, o, ctx) {
  const svg = el.querySelector(o.svg || "svg.spine"); if (!svg) return {};
  const ink = svg.querySelector(".spine-ink"), track = svg.querySelector(".spine-track"), tip = svg.querySelector(".spine-tip");
  const steps = [...el.querySelectorAll(o.steps || "[data-step]")];
  let X = 0, Y0 = 0, L = 1, nodeY = [];
  function layout() {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    const num = (n, d) => { const v = parseFloat(cs.getPropertyValue(n)); return Number.isFinite(v) ? v : d; };
    X = num("--spine-x", 24); Y0 = num("--spine-top", 8);
    nodeY = steps.map((s) => { const n = s.querySelector(".node").getBoundingClientRect(); return n.top + n.height / 2 - r.top; });
    const end = nodeY[nodeY.length - 1] || r.height; L = Math.max(1, end - Y0);
    svg.setAttribute("viewBox", "0 0 " + Math.ceil(r.width) + " " + Math.ceil(r.height)); svg.style.height = r.height + "px";
    const d = "M" + X + " " + Y0 + " V" + end.toFixed(1); ink.setAttribute("d", d); track.setAttribute("d", d);
  }
  function paint(len) {
    ink.style.strokeDashoffset = (1 - clamp(len / L, 0, 1)).toFixed(5);
    if (tip) { tip.setAttribute("cx", X); tip.setAttribute("cy", (Y0 + clamp(len, 0, L)).toFixed(1)); }
    steps.forEach((s, i) => { if (!s.classList.contains("lit") && Y0 + len >= nodeY[i] - 2) { s.classList.add("lit"); emit(s, "lit"); } });
    if (len >= L - 1 && !el.classList.contains("arrived")) { el.classList.add("arrived"); emit(el, "done"); }
  }
  layout();
  if (ctx.reduced) { el.classList.add("arrived"); steps.forEach((s) => s.classList.add("lit")); ink.style.strokeDashoffset = 0; const again = () => { layout(); ink.style.strokeDashoffset = 0; }; addEventListener("resize", again, { passive: true }); if (document.fonts) document.fonts.ready.then(again); return { destroy() { removeEventListener("resize", again); } }; }
  let cur = 0, loaded = false, raf = 0, seen = true;
  const first = () => (nodeY[0] || L) - Y0;
  const target = () => Math.max(loaded ? first() : 0, storyProgress(el, o.line || 0.62).y - Y0);
  const loop = () => { raf = 0; if (!loaded) return; const t = clamp(target(), 0, L); cur += (t - cur) * 0.16; if (Math.abs(t - cur) < 0.4) cur = t; paint(cur); if (cur !== t && seen) raf = requestAnimationFrame(loop); };
  const kick = () => { if (loaded && !raf) raf = requestAnimationFrame(loop); };
  const t0 = performance.now() + (o.delay || 0), ms = o.loadMs || 1400, goal = first();
  const intro = (now) => { const k = clamp((now - t0) / ms, 0, 1); cur = goal * k; paint(cur); if (k < 1) requestAnimationFrame(intro); else { loaded = true; el.classList.add("drawn"); kick(); } };
  requestAnimationFrame(intro);
  const io = observe(el, (on) => { seen = on; kick(); });
  const onScroll = () => kick();
  const onResize = () => { layout(); paint(cur); kick(); };
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onResize, { passive: true });
  if (document.fonts) document.fonts.ready.then(onResize);
  return { destroy() { io.disconnect(); removeEventListener("scroll", onScroll); removeEventListener("resize", onResize); } };
} };

const MODULES = { reveal, "scroll-story": scrollStory, "draw-path": drawPath };
export function mount(root = document) {
  const ctx = makeCtx(); const h = document.documentElement;
  if (ctx.reduced) h.classList.remove("motion-on"); else h.classList.add("motion-on");
  root.querySelectorAll("[data-motion]").forEach((el) => {
    el.dataset.motion.split(/\s+/).forEach((n) => { const m = MODULES[n]; if (!m) return; let o = {}; try { o = JSON.parse(el.dataset.motionOptions || "{}"); } catch (e) {} m.init(el, o, ctx); emit(el, "ready"); });
  });
  window.__cromMotion = true;
}
mount(document);
