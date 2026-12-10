// Southside Wedding Photography — Catalogue Gap Showcase (Rose Gold palette)
// Single-call Figma Plugin API build: rose-gold light & dark themes, L-114 approved sans,
// 6px button/chip radii (no pill CTAs), unnumbered steps, mobile photo-first hero,
// unclipped nav/footer containers, and textAutoResize set AFTER resize().

const page = figma.root.children[0];
await figma.setCurrentPageAsync(page);
page.name = "Southside Wedding Photography — Showcase";

// 1. Discover & load approved sans fonts (L-114(4): Bricolage Grotesque / Space Grotesk + Inter)
const byFam = new Map();
for (const f of await figma.listAvailableFontsAsync()) {
  if (!byFam.has(f.fontName.family)) byFam.set(f.fontName.family, new Set());
  byFam.get(f.fontName.family).add(f.fontName.style);
}
const pickStyle = (fam, list) => { const s = byFam.get(fam); return s ? (list.find((c) => s.has(c)) || null) : null; };

const BF = "Inter";
const BR = pickStyle(BF, ["Regular"]) || "Regular";
const BM = pickStyle(BF, ["Medium", "Regular"]) || "Medium";
const BS = pickStyle(BF, ["Semi Bold", "SemiBold", "Bold"]) || "Semi Bold";
const BB = pickStyle(BF, ["Bold", "Semi Bold"]) || "Bold";

let DF = BF, DS = BS, DM = BM;
for (const fam of ["Bricolage Grotesque", "Space Grotesk"]) {
  const s1 = pickStyle(fam, ["SemiBold", "Semi Bold", "Bold", "Medium"]);
  const s2 = pickStyle(fam, ["Medium", "Regular", "SemiBold", "Semi Bold"]);
  if (s1 && s2) { DF = fam; DS = s1; DM = s2; break; }
}
const fLoad = [{ family: BF, style: BR }, { family: BF, style: BM }, { family: BF, style: BS }, { family: BF, style: BB }];
if (DF !== BF) { fLoad.push({ family: DF, style: DS }); if (DM !== DS) fLoad.push({ family: DF, style: DM }); }
await Promise.all(fLoad.map((fn) => figma.loadFontAsync(fn)));

// 2. Rose Gold palette (#FFF4EC #F8D7C9 #E8A598 #C27C7E #7A4A57) + WCAG AA dark theme
const C = {
  cream: "#FFF4EC", blush: "#F8D7C9", rose: "#E8A598", dusty: "#C27C7E",
  plum: "#7A4A57", plumH: "#5E3642", plumA: "#4A2933",
  dkBg: "#2B181E", dkSurf: "#3D232B", dkH: "#8F5968", dkA: "#653B47",
};
const rgb = (h) => { h = h.replace("#", ""); return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 }; };
const solid = (h, op = 1) => [op < 1 ? { type: "SOLID", color: rgb(h), opacity: op } : { type: "SOLID", color: rgb(h) }];
const stroke = (n, h, w = 1) => { n.strokes = solid(h); n.strokeWeight = w; n.strokeAlign = "INSIDE"; };

// Semantic Light/Dark variable collection
let tokenSummary = null;
try {
  const col = figma.variables.createVariableCollection("Southside Wedding Photography — Rose Gold");
  const lId = col.modes[0].modeId; col.renameMode(lId, "Light");
  const dId = col.addMode("Dark");
  const defs = [
    ["surface/ground", C.cream, C.dkBg, ["FRAME_FILL", "SHAPE_FILL"]],
    ["surface/band", C.blush, C.dkSurf, ["FRAME_FILL", "SHAPE_FILL"]],
    ["text/primary", C.plum, C.cream, ["TEXT_FILL"]],
    ["text/secondary", C.plum, C.blush, ["TEXT_FILL"]],
    ["action/primary", C.plum, C.plum, ["FRAME_FILL", "SHAPE_FILL"]],
    ["action/hover", C.plumH, C.dkH, ["FRAME_FILL", "SHAPE_FILL"]],
    ["action/on-primary", C.cream, C.cream, ["TEXT_FILL"]],
    ["border/hairline", C.rose, C.plum, ["STROKE_COLOR", "SHAPE_FILL"]],
    ["border/control", C.dusty, C.dusty, ["STROKE_COLOR"]],
    ["focus/ring", C.plum, C.rose, ["STROKE_COLOR"]],
  ];
  for (const [nm, lv, dv, sc] of defs) {
    const v = figma.variables.createVariable(nm, col, "COLOR");
    v.scopes = sc; v.setValueForMode(lId, { ...rgb(lv), a: 1 }); v.setValueForMode(dId, { ...rgb(dv), a: 1 });
  }
  tokenSummary = { collectionId: col.id, variableCount: defs.length, modes: ["Light", "Dark"] };
} catch (e) { tokenSummary = { skipped: String(e) }; }

const sh = (y, r, a) => ({ type: "DROP_SHADOW", color: { r: 43/255, g: 24/255, b: 30/255, a }, offset: { x: 0, y }, radius: r, spread: 0, visible: true, blendMode: "NORMAL" });
const SH_DEF = [sh(2, 4, 0.16), sh(8, 20, 0.10)];
const SH_HOV = [sh(4, 8, 0.20), sh(12, 28, 0.14)];

const V = "VERTICAL", H = "HORIZONTAL";
function al(dir, o = {}) {
  const f = figma.createAutoLayout(dir);
  if (o.n) f.name = o.n;
  f.fills = o.bg ? solid(o.bg) : [];
  if (o.g !== undefined) f.itemSpacing = o.g;
  if (o.p !== undefined) {
    const p = Array.isArray(o.p) ? (o.p.length === 2 ? [o.p[0], o.p[1], o.p[0], o.p[1]] : o.p) : [o.p, o.p, o.p, o.p];
    [f.paddingTop, f.paddingRight, f.paddingBottom, f.paddingLeft] = p;
  }
  if (o.r !== undefined) f.cornerRadius = o.r;
  if (o.st) stroke(f, o.st, o.sw || 1);
  if (o.ma) f.primaryAxisAlignItems = o.ma;
  if (o.ca) f.counterAxisAlignItems = o.ca;
  f.clipsContent = !!o.clip;
  if (o.fx) f.effects = o.fx;
  if (o.w !== undefined && o.h !== undefined) {
    f.resize(o.w, o.h); f.primaryAxisSizingMode = "FIXED"; f.counterAxisSizingMode = "FIXED";
  } else if (o.w !== undefined) {
    f.resize(o.w, 100);
    if (dir === H) { f.primaryAxisSizingMode = "FIXED"; f.counterAxisSizingMode = "AUTO"; }
    else { f.counterAxisSizingMode = "FIXED"; f.primaryAxisSizingMode = "AUTO"; }
  }
  return f;
}

// CRITICAL FIGMA TEXT RULE: set textAutoResize AFTER resize(), and layoutSizingVertical = "HUG" once parented
function txt(s, o = {}) {
  const t = figma.createText();
  const fam = o.d ? DF : BF;
  const st = o.d ? (o.wt === "M" ? DM : DS) : (o.wt === "B" ? BB : o.wt === "S" ? BS : o.wt === "M" ? BM : BR);
  t.fontName = { family: fam, style: st };
  t.fontSize = o.sz || 16;
  t.fills = solid(o.c || C.plum);
  if (o.lh) t.lineHeight = { unit: "PIXELS", value: o.lh };
  if (o.ls !== undefined) t.letterSpacing = { unit: "PERCENT", value: o.ls };
  if (o.al) t.textAlignHorizontal = o.al;
  if (o.u) t.textDecoration = "UNDERLINE";
  t.characters = s;
  t.textTruncation = "DISABLED";
  if (o.w) { t.resize(o.w, 20); t.textAutoResize = "HEIGHT"; }
  else { t.textAutoResize = "WIDTH_AND_HEIGHT"; }
  if (o.n) t.name = o.n;
  return t;
}
function T(parent, s, o = {}) {
  const t = txt(s, o);
  parent.appendChild(t);
  if ("layoutMode" in parent && parent.layoutMode !== "NONE") {
    try {
      if (!o.w) t.layoutSizingHorizontal = "HUG";
      t.layoutSizingVertical = "HUG";
    } catch (e) {}
  }
  return t;
}
function rule(w, c = C.rose, h = 1) {
  const r = figma.createRectangle(); r.name = "Divider"; r.resize(w, h); r.fills = solid(c); return r;
}

const imageSlots = [];
function imgSlot(slot, w, h, frame, r = 8) {
  const n = figma.createRectangle();
  n.name = slot; n.resize(w, h); n.cornerRadius = r; n.fills = solid(C.blush);
  imageSlots.push({ slot, frame, id: n.id, width: w, height: h });
  return n;
}

const svg = (str, s, n) => { const x = figma.createNodeFromSvg(str); x.name = n; x.resize(s, s); return x; };
const icoMoon = (c = C.plum, s = 18) => svg(`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`, s, "Icon Moon");
const icoSun = (c = C.blush, s = 18) => svg(`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="4.2" stroke="${c}" stroke-width="1.8"/><path d="M12 2.5V5M12 19V21.5M4.8 4.8L6.6 6.6M17.4 17.4L19.2 19.2M2.5 12H5M19 12H21.5M4.8 19.2L6.6 17.4M17.4 6.6L19.2 4.8" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/></svg>`, s, "Icon Sun");
const icoMenu = (c = C.plum, s = 18) => svg(`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 8H20M4 16H20" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/></svg>`, s, "Icon Menu");
const icoCheck = (c = C.cream, s = 18) => svg(`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12.5L9.5 17L19 7.5" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`, s, "Icon Check");

function wrapFocus(node, nm, dark) {
  const ring = al(H, { n: `Focus Ring — ${nm}`, bg: dark ? C.dkBg : C.cream, p: 3, r: 10, st: dark ? C.rose : C.plum, sw: 2, ma: "CENTER", ca: "CENTER" });
  ring.appendChild(node); return ring;
}

// 6px button/chip radius per motion-texture.css (NO 999px pill CTAs)
function btn(label, o = {}) {
  const v = o.v || "p";
  const cfg = {
    p: [C.plum, C.cream, null, 1.5, SH_DEF],
    ph: [C.plumH, C.cream, null, 1.5, SH_HOV],
    pa: [C.plumA, C.cream, null, 1.5, []],
    s: [C.cream, C.plum, C.plum, 1.5, []],
    dp: [C.plum, C.cream, C.dusty, 1, SH_DEF],
    dh: [C.dkH, C.cream, C.rose, 1, SH_HOV],
    da: [C.dkA, C.cream, C.rose, 1, []],
    ds: [C.dkSurf, C.cream, C.rose, 1.5, []],
  }[v];
  const b = al(H, { n: `Button — ${label}`, bg: cfg[0], p: [o.pv ?? 14, o.ph ?? 28], r: 6, st: cfg[2], sw: cfg[3], ma: "CENTER", ca: "CENTER", w: o.w, fx: cfg[4] });
  T(b, label, { wt: "S", sz: o.sz || 15, c: cfg[1] });
  return o.foc ? wrapFocus(b, label, v.startsWith("d")) : b;
}

function chip(label, o = {}) {
  const sel = !!o.sel, dk = !!o.dk, hov = !!o.hov;
  const bg = dk ? (sel ? C.plum : C.dkSurf) : (sel ? C.plum : (o.surf || C.cream));
  const fg = dk ? (sel || hov ? C.cream : C.blush) : (sel ? C.cream : C.plum);
  const st = dk ? (sel || hov ? C.rose : C.dusty) : (sel || hov ? C.plum : C.dusty);
  const c = al(H, { n: `Chip — ${label}`, bg, p: [o.pv ?? 10, o.ph ?? 16], r: 6, st, sw: 1.5, g: 6, ma: "CENTER", ca: "CENTER", w: o.w });
  T(c, label, { wt: sel ? "S" : "M", sz: o.sz || 14, c: fg });
  return o.foc ? wrapFocus(c, label, dk) : c;
}

function toggle(o = {}) {
  const dk = !!o.dk, hov = !!o.hov, sz = o.sz || 40;
  const bg = dk ? (hov ? C.plum : C.dkSurf) : (hov ? C.blush : C.cream);
  const st = dk ? (hov ? C.rose : C.dusty) : (hov ? C.plum : C.dusty);
  const ic = dk ? (hov ? C.cream : C.blush) : C.plum;
  const t = al(H, { n: "Theme Toggle", bg, w: sz, h: sz, r: 6, st, sw: 1.5, ma: "CENTER", ca: "CENTER" });
  t.appendChild(dk ? icoSun(ic, 18) : icoMoon(ic, 18));
  return o.foc ? wrapFocus(t, "Toggle", dk) : t;
}

function field(label, val, o = {}) {
  const dk = !!o.dk, foc = !!o.foc, w = o.w || 350, h = o.h || 48;
  const wrap = al(V, { n: `Field — ${label || "Input"}`, g: 8, w });
  if (label) T(wrap, label, { wt: "M", sz: 14, c: dk ? C.blush : C.plum });
  const iw = foc ? w - 6 : w, ih = foc ? h - 6 : h;
  const box = al(H, {
    n: `Input — ${label || "Text"}`, bg: dk ? C.dkSurf : C.cream, p: [foc ? 10 : 12, 14], r: 6,
    st: foc ? (dk ? C.rose : C.plum) : C.dusty, sw: foc ? 2 : 1.5, ca: o.multi ? "MIN" : "CENTER", w: iw, h: ih,
  });
  T(box, val, { wt: o.fill ? "M" : "R", sz: 14, c: dk ? (o.fill ? C.cream : C.blush) : C.plum, w: iw - 28, lh: 20 });
  if (foc) {
    const halo = al(H, { n: "Input Focus Halo", bg: dk ? C.plum : C.rose, p: 3, r: 10, w, h, ma: "CENTER", ca: "CENTER" });
    halo.appendChild(box); wrap.appendChild(halo);
  } else wrap.appendChild(box);
  return wrap;
}

function dNav(active = "Home") {
  const out = al(V, { n: "Navigation", bg: C.cream, w: 1440 });
  const inn = al(H, { n: "Nav Inner", p: [16, 120], w: 1440, ma: "SPACE_BETWEEN", ca: "CENTER" });
  T(inn, "Southside Wedding Photography", { d: 1, sz: 20, c: C.plum, ls: -0.5 });
  const links = al(H, { n: "Nav Links", g: 32, ca: "CENTER" });
  for (const it of ["Home", "Weddings", "Booking", "Contact"]) {
    const act = it === active;
    const col = al(V, { n: `Nav — ${it}`, g: 4, ca: "CENTER" });
    T(col, it, { wt: act ? "S" : "M", sz: 15, c: C.plum });
    if (act) col.appendChild(rule(28, C.plum, 2));
    links.appendChild(col);
  }
  const rt = al(H, { n: "Nav Actions", g: 12, ca: "CENTER" });
  rt.appendChild(toggle({ sz: 40 }));
  rt.appendChild(btn("Book a session", { pv: 11, ph: 20, sz: 14 }));
  inn.appendChild(links); inn.appendChild(rt); out.appendChild(inn); out.appendChild(rule(1440, C.rose, 1));
  return out;
}

function mNav() {
  const out = al(V, { n: "Mobile Navigation", bg: C.cream, w: 390 });
  const inn = al(H, { n: "Nav Inner", p: [10, 16], w: 390, ma: "SPACE_BETWEEN", ca: "CENTER" });
  T(inn, "Southside Wedding Photography", { d: 1, sz: 15.5, c: C.plum, ls: -1.5 });
  const rt = al(H, { n: "Controls", g: 8, ca: "CENTER" });
  rt.appendChild(toggle({ sz: 44 }));
  const mb = al(H, { n: "Menu Button", bg: C.cream, w: 44, h: 44, r: 6, st: C.dusty, sw: 1.5, ma: "CENTER", ca: "CENTER" });
  mb.appendChild(icoMenu(C.plum, 18)); rt.appendChild(mb);
  inn.appendChild(rt); out.appendChild(inn); out.appendChild(rule(390, C.rose, 1));
  return out;
}

function dFoot() {
  const out = al(V, { n: "Footer", bg: C.blush, w: 1440 });
  out.appendChild(rule(1440, C.rose, 1));
  const inn = al(H, { n: "Footer Inner", p: [40, 120], w: 1440, ma: "SPACE_BETWEEN", ca: "CENTER" });
  const lf = al(V, { n: "Brand Note", g: 6 });
  T(lf, "Southside Wedding Photography", { d: 1, sz: 18, c: C.plum });
  T(lf, "Natural-light photography for weddings, gatherings, portraits, and families.", { sz: 14, c: C.plum });
  const rt = al(H, { n: "Footer Links", g: 28, ca: "CENTER" });
  ["Weddings", "Booking", "Contact", "Ask for dates"].forEach((l) => T(rt, l, { wt: "M", sz: 14, c: C.plum }));
  inn.appendChild(lf); inn.appendChild(rt); out.appendChild(inn);
  return out;
}

function mFoot() {
  const out = al(V, { n: "Footer", bg: C.blush, w: 390 });
  out.appendChild(rule(390, C.rose, 1));
  const inn = al(V, { n: "Footer Inner", p: [28, 20], w: 390, g: 12 });
  T(inn, "Southside Wedding Photography", { d: 1, sz: 17, c: C.plum });
  T(inn, "Natural-light photography for weddings, events, portraits, and families.", { sz: 14, lh: 20, c: C.plum, w: 350 });
  const links = al(H, { n: "Links", g: 20 });
  ["Weddings", "Booking", "Contact"].forEach((l) => T(links, l, { wt: "M", sz: 14, c: C.plum, u: 1 }));
  inn.appendChild(links); out.appendChild(inn);
  return out;
}

const sessionCards = [
  { slot: "img-wedding", title: "Weddings", desc: "Full days and intimate ceremonies photographed quietly as they unfold, from calm mornings to dusk.", link: "See wedding stories" },
  { slot: "img-event", title: "Events", desc: "Evening dinners, milestone gatherings, and shared tables alive with warmth, motion, and conversation.", link: "Ask for dates" },
  { slot: "img-portrait", title: "Portraits", desc: "Natural-light portraits by a quiet window or outdoors, unhurried and true to how you actually look.", link: "Ask for dates" },
];
const howSteps = [
  { title: "Tell us what you are planning", body: "Choose the kind of session and the light or day you prefer. We reply with open dates and answer any questions." },
  { title: "Spend an easy hour or day together", body: "We work in natural light with gentle direction when you want it and quiet space when you are simply with each other." },
  { title: "Keep a calm, finished gallery", body: "Your edited photographs arrive in a private online gallery, ready to download at full size, share with family, and print." },
];
const topFrames = [];

// 1. HOME — DESKTOP (1440)
const homeDesk = al(V, { n: "Home — Desktop (1440)", bg: C.cream, w: 1440, clip: 1 });
homeDesk.appendChild(dNav("Home"));
const heroD = al(H, { n: "Hero", p: [48, 120, 56, 120], w: 1440, g: 56, ca: "CENTER" });
const heroC = al(V, { n: "Hero Copy", g: 20, w: 504 });
T(heroC, "Hold on to the laugh nobody posed for.", { d: 1, sz: 52, lh: 58, ls: -2, w: 504 });
T(heroC, "Unhurried natural-light photography for weddings, family afternoons, and the gatherings you want to remember just as they felt.", { sz: 18, lh: 28, w: 484 });
const heroAct = al(H, { n: "Hero Actions", g: 24, ca: "CENTER" });
heroAct.appendChild(btn("Book a session"));
T(heroAct, "See wedding stories", { wt: "M", sz: 15, u: 1 });
heroC.appendChild(heroAct); heroD.appendChild(heroC);
heroD.appendChild(imgSlot("img-hero", 640, 440, "Home — Desktop (1440)", 8));
homeDesk.appendChild(heroD);

const portD = al(V, { n: "Portfolio Grid", p: [32, 120, 72, 120], w: 1440, g: 32 });
const portH = al(H, { n: "Portfolio Header", w: 1200, ma: "SPACE_BETWEEN", ca: "MAX" });
const portT = al(V, { n: "Heading", g: 8 });
T(portT, "Recent sessions", { d: 1, sz: 30, lh: 36, ls: -1.5 });
T(portT, "Explore the kinds of days and quiet moments we photograph.", { sz: 16, lh: 24 });
const catRow = al(H, { n: "Category Chips", g: 8 });
["All", "Weddings", "Events", "Portraits", "Family"].forEach((c, i) => catRow.appendChild(chip(c, { sel: i === 0, surf: C.blush })));
portH.appendChild(portT); portH.appendChild(catRow); portD.appendChild(portH);

const cardsR = al(H, { n: "Session Cards", w: 1200, g: 28 });
for (const sc of sessionCards) {
  const card = al(V, { n: `Session Card — ${sc.title}`, g: 12, w: 381 });
  card.appendChild(imgSlot(sc.slot, 381, 254, "Home — Desktop (1440)", 8));
  T(card, sc.title, { d: 1, sz: 22, lh: 28, w: 381 });
  T(card, sc.desc, { sz: 16, lh: 24, w: 381 });
  T(card, sc.link, { wt: "M", sz: 14, u: 1 });
  cardsR.appendChild(card);
}
portD.appendChild(cardsR);

const famB = al(H, { n: "Family Feature Band", bg: C.blush, p: 36, r: 12, st: C.rose, sw: 1, w: 1200, g: 44, ca: "CENTER" });
famB.appendChild(imgSlot("img-family", 510, 340, "Home — Desktop (1440)", 8));
const famC = al(V, { n: "Family Copy", g: 16, w: 574 });
T(famC, "Family afternoons, unhurried", { d: 1, sz: 28, lh: 34, ls: -1, w: 574 });
T(famC, "No stiff benches or asking children to sit still. We meet in a park or at home and follow your afternoon as it happens — blankets on grass, running between trees, and everyone actually in the frame together.", { sz: 16, lh: 25, w: 574 });
famC.appendChild(btn("Book a family session", { v: "s", pv: 12, ph: 22, sz: 14 }));
famB.appendChild(famC); portD.appendChild(famB); homeDesk.appendChild(portD);

const stOut = al(V, { n: "How a Session Works", bg: C.cream, w: 1440 });
stOut.appendChild(rule(1440, C.rose, 1));
const stIn = al(V, { n: "Steps Inner", p: [64, 120, 76, 120], w: 1440, g: 32 });
T(stIn, "How a session works", { d: 1, sz: 30, lh: 36, ls: -1.5 });
const stRow = al(H, { n: "Three Plain Steps", w: 1200, g: 40 });
howSteps.forEach((st, i) => {
  const col = al(V, { n: `Step ${i + 1}`, g: 12, w: 373 });
  col.appendChild(rule(40, C.dusty, 2));
  T(col, st.title, { d: 1, sz: 20, lh: 26, w: 373 });
  T(col, st.body, { sz: 16, lh: 25, w: 373 });
  stRow.appendChild(col);
});
stIn.appendChild(stRow); stOut.appendChild(stIn); homeDesk.appendChild(stOut); homeDesk.appendChild(dFoot());
homeDesk.x = 0; homeDesk.y = 0; page.appendChild(homeDesk); topFrames.push(homeDesk);

// 2. HOME — MOBILE (390) — Photo first at full width (L-135(d)(4) + L-109)
const homeMob = al(V, { n: "Home — Mobile (390)", bg: C.cream, w: 390, clip: 1 });
homeMob.appendChild(mNav());
homeMob.appendChild(imgSlot("img-hero", 390, 250, "Home — Mobile (390)", 0));
const mhC = al(V, { n: "Hero Copy", p: [24, 20, 32, 20], w: 390, g: 16 });
T(mhC, "Hold on to the laugh nobody posed for.", { d: 1, sz: 36, lh: 42, ls: -2, w: 350 });
T(mhC, "Unhurried natural-light photography for weddings, family afternoons, and the gatherings you want to remember just as they felt.", { sz: 16, lh: 24, w: 350 });
mhC.appendChild(btn("Book a session", { w: 350 }));
homeMob.appendChild(mhC);

const mpD = al(V, { n: "Portfolio", p: [12, 20, 40, 20], w: 390, g: 20 });
T(mpD, "Recent sessions", { d: 1, sz: 26, lh: 32, ls: -1 });
const mCh = al(V, { n: "Category Chips", w: 350, g: 8 });
const mCh1 = al(H, { n: "Chips Row 1", g: 8 });
["All", "Weddings", "Events"].forEach((c, i) => mCh1.appendChild(chip(c, { sel: i === 0, surf: C.blush, pv: 9, ph: 14 })));
const mCh2 = al(H, { n: "Chips Row 2", g: 8 });
["Portraits", "Family"].forEach((c) => mCh2.appendChild(chip(c, { surf: C.blush, pv: 9, ph: 14 })));
mCh.appendChild(mCh1); mCh.appendChild(mCh2); mpD.appendChild(mCh);
for (const sc of sessionCards) {
  const card = al(V, { n: `Session Card — ${sc.title}`, g: 10, w: 350 });
  card.appendChild(imgSlot(sc.slot, 350, 233, "Home — Mobile (390)", 8));
  T(card, sc.title, { d: 1, sz: 20, lh: 26, w: 350 });
  T(card, sc.desc, { sz: 15, lh: 22, w: 350 });
  mpD.appendChild(card);
}
const mFam = al(V, { n: "Family Feature — Mobile", bg: C.blush, p: 20, r: 12, st: C.rose, sw: 1, g: 14, w: 350 });
mFam.appendChild(imgSlot("img-family", 310, 206, "Home — Mobile (390)", 8));
T(mFam, "Family afternoons, unhurried", { d: 1, sz: 22, lh: 28, w: 310 });
T(mFam, "Blankets on grass, running between trees, and everyone actually in the frame together.", { sz: 15, lh: 22, w: 310 });
mFam.appendChild(btn("Book a family session", { v: "s", w: 310, pv: 12, sz: 14 }));
mpD.appendChild(mFam); homeMob.appendChild(mpD);

homeMob.appendChild(rule(390, C.rose, 1));
const mSt = al(V, { n: "How a Session Works", bg: C.cream, p: [36, 20, 40, 20], w: 390, g: 20 });
T(mSt, "How a session works", { d: 1, sz: 26, lh: 32, ls: -1 });
howSteps.forEach((st, i) => {
  if (i > 0) mSt.appendChild(rule(350, C.rose, 1));
  const row = al(V, { n: `Step ${i + 1}`, g: 6, w: 350 });
  T(row, st.title, { d: 1, sz: 18, lh: 24, w: 350 });
  T(row, st.body, { sz: 15, lh: 22, w: 350 });
  mSt.appendChild(row);
});
homeMob.appendChild(mSt); homeMob.appendChild(mFoot());
homeMob.x = 1520; homeMob.y = 0; page.appendChild(homeMob); topFrames.push(homeMob);

// 3. WEDDINGS PORTFOLIO — DESKTOP (1440)
const wedD = al(V, { n: "Weddings Portfolio — Desktop (1440)", bg: C.cream, w: 1440, clip: 1 });
wedD.appendChild(dNav("Weddings"));
const wHead = al(H, { n: "Weddings Intro", p: [48, 120, 32, 120], w: 1440, ma: "SPACE_BETWEEN", ca: "MAX" });
const wTxt = al(V, { n: "Description", g: 12, w: 660 });
T(wTxt, "Weddings", { d: 1, sz: 46, lh: 52, ls: -2 });
T(wTxt, "From quiet morning preparations to the last walk along the lane, we stay close to the people you love and let the day move at its own pace. No checklists of stiff poses — just the warmth, laughter, and small glances you might otherwise miss.", { sz: 17, lh: 27, w: 660 });
const wCta = al(V, { n: "Booking Action", g: 10, ca: "MAX" });
wCta.appendChild(btn("Book a wedding session", { ph: 26 }));
T(wCta, "Ask for dates — full days and intimate ceremonies.", { sz: 14 });
wHead.appendChild(wTxt); wHead.appendChild(wCta); wedD.appendChild(wHead);

const wLead = al(V, { n: "Lead Photo Section", p: [0, 120, 28, 120], w: 1440 });
wLead.appendChild(imgSlot("img-wedding", 1200, 680, "Weddings Portfolio — Desktop (1440)", 8));
wedD.appendChild(wLead);

const wGal = al(V, { n: "Editorial Gallery", p: [0, 120, 72, 120], w: 1440, g: 28 });
const gR1 = al(H, { n: "Gallery Row 1", w: 1200, g: 28, ca: "MIN" });
gR1.appendChild(imgSlot("img-gallery-couple", 740, 493, "Weddings Portfolio — Desktop (1440)", 8));
const gSide = al(V, { n: "Detail & Note", g: 20, w: 432 });
gSide.appendChild(imgSlot("img-gallery-detail", 432, 288, "Weddings Portfolio — Desktop (1440)", 8));
const gNote = al(V, { n: "Editorial Note", g: 10, w: 432 });
T(gNote, "Unposed from morning to dusk", { d: 1, sz: 22, lh: 28, w: 432 });
T(gNote, "We work quietly alongside your guests, stepping in only when soft afternoon light or a quiet country lane invites ten unhurried minutes together before returning to the celebration.", { sz: 16, lh: 25, w: 432 });
gSide.appendChild(gNote); gR1.appendChild(gSide); wGal.appendChild(gR1);

const gR2 = al(H, { n: "Gallery Row 2", w: 1200, g: 28 });
gR2.appendChild(imgSlot("img-event", 586, 390, "Weddings Portfolio — Desktop (1440)", 8));
gR2.appendChild(imgSlot("img-hero", 586, 390, "Weddings Portfolio — Desktop (1440)", 8));
wGal.appendChild(gR2); wedD.appendChild(wGal);

wedD.appendChild(rule(1440, C.rose, 1));
const wBand = al(H, { n: "Closing Booking Band", bg: C.blush, p: [52, 120], w: 1440, ma: "SPACE_BETWEEN", ca: "CENTER" });
const wBC = al(V, { n: "Closing Text", g: 10, w: 680 });
T(wBC, "Planning a wedding day?", { d: 1, sz: 30, lh: 36, ls: -1 });
T(wBC, "Write to tell us about your ceremony, the season you have in mind, and the people you want close. Ask for dates whenever you are ready.", { sz: 16, lh: 25, w: 680 });
wBand.appendChild(wBC); wBand.appendChild(btn("Book a session"));
wedD.appendChild(wBand); wedD.appendChild(dFoot());
wedD.x = 1990; wedD.y = 0; page.appendChild(wedD); topFrames.push(wedD);

// 4. BOOKING — MOBILE (390) — Custom chips only, NO native select
const bookM = al(V, { n: "Booking — Mobile (390)", bg: C.cream, w: 390, clip: 1 });
bookM.appendChild(mNav());
const bBody = al(V, { n: "Booking Form", p: [28, 20, 44, 20], w: 390, g: 24 });
const bHead = al(V, { n: "Heading", g: 8, w: 350 });
T(bHead, "Book a session", { d: 1, sz: 30, lh: 36, ls: -1 });
T(bHead, "Choose the kind of session and the light you prefer. Ask for dates — we check your preferred day and confirm by email.", { sz: 15, lh: 22, w: 350 });
bBody.appendChild(bHead);

const sSec = al(V, { n: "Session Type Chips", g: 10, w: 350 });
T(sSec, "Choose a session", { wt: "S", sz: 15 });
const sR1 = al(H, { n: "Session Row 1", w: 350, g: 10 });
sR1.appendChild(chip("Wedding", { sel: 1, w: 170, pv: 12 })); sR1.appendChild(chip("Event", { w: 170, pv: 12 }));
const sR2 = al(H, { n: "Session Row 2", w: 350, g: 10 });
sR2.appendChild(chip("Portrait", { w: 170, pv: 12 })); sR2.appendChild(chip("Family", { w: 170, pv: 12 }));
sSec.appendChild(sR1); sSec.appendChild(sR2); bBody.appendChild(sSec);

const dSec = al(V, { n: "Preferred Day Grid", g: 10, w: 350 });
const dTop = al(H, { n: "Day Label Row", w: 350, ma: "SPACE_BETWEEN", ca: "CENTER" });
T(dTop, "Preferred day", { wt: "S", sz: 15 }); T(dTop, "Ask for dates", { sz: 13 });
dSec.appendChild(dTop);
const dGrid = al(H, { n: "Weekday Chips", w: 350, g: 6 });
for (const d of ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]) {
  const sel = d === "Sat";
  const tile = al(H, { n: `Day — ${d}`, bg: sel ? C.plum : C.cream, w: 44, h: 44, r: 6, st: sel ? C.plum : C.dusty, sw: 1.5, ma: "CENTER", ca: "CENTER" });
  T(tile, d, { wt: sel ? "S" : "M", sz: 13, c: sel ? C.cream : C.plum });
  dGrid.appendChild(tile);
}
dSec.appendChild(dGrid); dSec.appendChild(chip("Flexible — suggest open dates", { w: 350, pv: 12 }));
bBody.appendChild(dSec);

const tSec = al(V, { n: "Preferred Time Chips", g: 10, w: 350 });
T(tSec, "Preferred time of day", { wt: "S", sz: 15 });
const tR1 = al(H, { n: "Time Row 1", w: 350, g: 10 });
tR1.appendChild(chip("Morning light", { w: 170, pv: 12 })); tR1.appendChild(chip("Afternoon", { w: 170, pv: 12 }));
const tR2 = al(H, { n: "Time Row 2", w: 350, g: 10 });
tR2.appendChild(chip("Golden hour", { sel: 1, w: 170, pv: 12 })); tR2.appendChild(chip("Evening", { w: 170, pv: 12 }));
tSec.appendChild(tR1); tSec.appendChild(tR2); bBody.appendChild(tSec);

bBody.appendChild(rule(350, C.rose, 1));
const detS = al(V, { n: "Your Details", g: 14, w: 350 });
T(detS, "Your details", { d: 1, sz: 20, lh: 26 });
detS.appendChild(field("Your name", "Enter your full name", { foc: 1 }));
detS.appendChild(field("Email address", "Enter your email address"));
detS.appendChild(field("A note about your day (optional)", "Setting, season, or anything you would like us to know", { h: 96, multi: 1 }));
detS.appendChild(btn("Send session request", { w: 350 }));
T(detS, "No payment is taken here. We reply by email with available dates.", { sz: 13, lh: 19, w: 350, al: "CENTER" });
bBody.appendChild(detS); bookM.appendChild(bBody); bookM.appendChild(mFoot());
bookM.x = 3510; bookM.y = 0; page.appendChild(bookM); topFrames.push(bookM);

// 5. CONFIRMATION — MOBILE (390)
const confM = al(V, { n: "Confirmation — Mobile (390)", bg: C.cream, w: 390, clip: 1 });
confM.appendChild(mNav());
const cBody = al(V, { n: "Confirmation Content", p: [32, 20, 48, 20], w: 390, g: 28 });
const cCard = al(V, { n: "Confirmation Card", bg: C.blush, p: [28, 22], r: 12, st: C.rose, sw: 1, g: 16, w: 350 });
const chk = al(H, { n: "Check Badge", bg: C.plum, w: 40, h: 40, r: 6, ma: "CENTER", ca: "CENTER" });
chk.appendChild(icoCheck(C.cream, 18)); cCard.appendChild(chk);
T(cCard, "Your session request is in", { d: 1, sz: 23, lh: 29, ls: -1, w: 306 });
T(cCard, "Thank you for writing to Southside Wedding Photography. We have your session preferences and will check open dates for you.", { sz: 15, lh: 23, w: 306 });
cCard.appendChild(rule(306, C.rose, 1));
const sList = al(V, { n: "Request Summary", g: 10, w: 306 });
for (const [k, v] of [["Session", "Wedding"], ["Preferred day", "Saturday (Ask for dates)"], ["Preferred time", "Golden hour"]]) {
  const r = al(H, { n: `Row — ${k}`, w: 306, ma: "SPACE_BETWEEN" });
  T(r, k, { sz: 14 }); T(r, v, { wt: "S", sz: 14 }); sList.appendChild(r);
}
cCard.appendChild(sList); cBody.appendChild(cCard);

const nSec = al(V, { n: "What Happens Next", g: 14, w: 350 });
T(nSec, "What happens next", { d: 1, sz: 22, lh: 28 });
[
  "We read your note carefully and check upcoming availability.",
  "You receive a personal email with open dates and a simple outline for your session.",
  "Once a date feels right, we plan the light and setting together at your pace.",
].forEach((ln, i) => { if (i > 0) nSec.appendChild(rule(350, C.rose, 1)); T(nSec, ln, { sz: 15, lh: 23, w: 350 }); });
cBody.appendChild(nSec);
const cAct = al(V, { n: "Actions", g: 14, w: 350, ca: "CENTER" });
cAct.appendChild(btn("Back to home", { w: 350 }));
T(cAct, "Browse wedding portfolio", { wt: "M", sz: 14, u: 1 });
cBody.appendChild(cAct); confM.appendChild(cBody); confM.appendChild(mFoot());
confM.x = 3980; confM.y = 0; page.appendChild(confM); topFrames.push(confM);

// 6. CONTACT — DESKTOP (1440)
const contD = al(V, { n: "Contact — Desktop (1440)", bg: C.cream, w: 1440, clip: 1 });
contD.appendChild(dNav("Contact"));
const cMain = al(H, { n: "Contact Layout", p: [56, 120, 80, 120], w: 1440, g: 72, ca: "MIN" });
const cLeft = al(V, { n: "Contact Note & Studio", g: 20, w: 480 });
T(cLeft, "Get in touch", { d: 1, sz: 44, lh: 50, ls: -2 });
T(cLeft, "Whether you have a wedding season in mind, want to plan a quiet portrait session, or are still figuring out what kind of afternoon would suit your family, write to us here. We read every message ourselves and reply by email.", { sz: 16, lh: 25, w: 480 });
T(cLeft, "Ask for dates — we photograph weddings, events, portraits, and family sessions by arrangement.", { wt: "M", sz: 15, lh: 24, w: 480 });
cLeft.appendChild(imgSlot("img-studio", 480, 320, "Contact — Desktop (1440)", 8));
cMain.appendChild(cLeft);

const cForm = al(V, { n: "Enquiry Form", bg: C.blush, p: 40, r: 12, st: C.rose, sw: 1, g: 20, w: 648 });
T(cForm, "Send an enquiry", { d: 1, sz: 24, lh: 30 });
const fR1 = al(H, { n: "Name & Email", w: 568, g: 16 });
fR1.appendChild(field("Your name", "Enter your full name", { w: 276 }));
fR1.appendChild(field("Email address", "Enter your email address", { w: 276 }));
cForm.appendChild(fR1);
const tpSec = al(V, { n: "Enquiry Topic Chips", g: 10, w: 568 });
T(tpSec, "What are you enquiring about?", { wt: "M", sz: 14 });
const tpRow = al(H, { n: "Topic Chips", g: 8 });
["Wedding", "Event", "Portrait", "Family", "General note"].forEach((tp, i) => tpRow.appendChild(chip(tp, { sel: i === 0, surf: C.cream, pv: 9, ph: 14, sz: 13 })));
tpSec.appendChild(tpRow); cForm.appendChild(tpSec);
cForm.appendChild(field("Your message", "Tell us a little about the people, the setting, or the season you are hoping for.", { w: 568, h: 136, multi: 1 }));
const fFoot = al(H, { n: "Submit Row", w: 568, ma: "SPACE_BETWEEN", ca: "CENTER" });
fFoot.appendChild(btn("Send enquiry"));
T(fFoot, "We reply by email with available dates.", { sz: 14 });
cForm.appendChild(fFoot);
cMain.appendChild(cForm); contD.appendChild(cMain); contD.appendChild(dFoot());
contD.x = 4450; contD.y = 0; page.appendChild(contD); topFrames.push(contD);

// 7. INTERACTIVE STATES & DARK THEME STRIP (1440) — L-139
const statesF = al(V, { n: "Interactive States & Dark Theme Strip", bg: C.cream, w: 1440, st: C.rose, sw: 1, clip: 1 });
function sGrp(title, dk, items) {
  const col = al(V, { n: `States — ${title}`, g: 12 });
  T(col, title, { wt: "S", sz: 14, c: dk ? C.blush : C.plum });
  const r = al(H, { n: "Items", g: 12, ca: "CENTER" });
  items.forEach((ch) => r.appendChild(ch)); col.appendChild(r); return col;
}
function lnkSt(label, dk, hov, foc) {
  const t = txt(label, { wt: hov ? "S" : "M", sz: 14, c: dk ? (hov ? C.cream : C.rose) : C.plum, u: hov });
  if (foc) {
    const r = al(H, { n: `Link Focus — ${label}`, bg: dk ? C.dkBg : C.cream, p: [6, 10], r: 6, st: dk ? C.rose : C.plum, sw: 2, ma: "CENTER", ca: "CENTER" });
    r.appendChild(t); try { t.layoutSizingVertical = "HUG"; } catch (e) {} return r;
  }
  return t;
}
function swBar(stops, dk) {
  const b = al(H, { n: "Palette Swatches", g: 10, ca: "CENTER" });
  for (const hex of stops) {
    const sw = al(H, { n: `Swatch ${hex}`, g: 6, ca: "CENTER" });
    const d = figma.createRectangle(); d.resize(18, 18); d.cornerRadius = 4; d.fills = solid(hex); stroke(d, dk ? C.rose : C.dusty, 1);
    sw.appendChild(d); T(sw, hex, { wt: "M", sz: 13, c: dk ? C.blush : C.plum }); b.appendChild(sw);
  }
  return b;
}
function buildStatesBand(dk) {
  const band = al(V, { n: dk ? "Dark Theme States" : "Light Theme States", bg: dk ? C.dkBg : C.cream, p: [40, 64, 48, 64], w: 1440, g: 24 });
  const hd = al(H, { n: "Header", w: 1312, ma: "SPACE_BETWEEN", ca: "CENTER" });
  T(hd, dk ? "Interactive states — Dark theme (same Rose Gold ramp)" : "Interactive states — Light theme (Rose Gold)", { d: 1, sz: 22, c: dk ? C.cream : C.plum });
  hd.appendChild(swBar(dk ? [C.dkBg, C.dkSurf, C.plum, C.dusty, C.rose, C.blush, C.cream] : [C.cream, C.blush, C.rose, C.dusty, C.plum], dk));
  band.appendChild(hd);
  const pfx = dk ? "d" : "";
  const r1 = al(H, { n: "Row 1", w: 1312, g: 40, ca: "MIN" });
  r1.appendChild(sGrp("Buttons", dk, [
    btn("Default", { v: pfx + "p", pv: 11, ph: 18, sz: 14 }),
    btn("Hover", { v: pfx + (dk ? "h" : "ph"), pv: 11, ph: 18, sz: 14 }),
    btn("Active", { v: pfx + (dk ? "a" : "pa"), pv: 11, ph: 18, sz: 14 }),
    btn("Focus", { v: pfx + "p", pv: 11, ph: 18, sz: 14, foc: 1 }),
    btn("Secondary", { v: pfx + "s", pv: 11, ph: 18, sz: 14 }),
  ]));
  r1.appendChild(sGrp("Chips", dk, [
    chip("Default", { dk, surf: C.blush }), chip("Hover", { dk, surf: C.blush, hov: 1 }),
    chip("Focus", { dk, surf: C.blush, foc: 1 }), chip("Selected", { dk, sel: 1 }),
  ]));
  r1.appendChild(sGrp("Theme toggle", dk, [toggle({ dk }), toggle({ dk, hov: 1 }), toggle({ dk, foc: 1 })]));
  band.appendChild(r1);
  const r2 = al(H, { n: "Row 2", w: 1312, g: 40, ca: "MIN" });
  r2.appendChild(sGrp("Links", dk, [lnkSt("Default link", dk, 0, 0), lnkSt("Hover link", dk, 1, 0), lnkSt("Focus link", dk, 0, 1)]));
  r2.appendChild(sGrp("Inputs", dk, [
    field("", "Default input", { dk, w: 220, h: 44 }), field("", "Focused input", { dk, w: 220, h: 44, foc: 1 }), field("", "Filled value", { dk, w: 220, h: 44, fill: 1 }),
  ]));
  band.appendChild(r2);
  return band;
}

statesF.appendChild(buildStatesBand(false));
statesF.appendChild(rule(1440, C.dusty, 1));
const darkBand = buildStatesBand(true);

const dp = al(V, { n: "Dark Theme Page Preview", bg: C.dkSurf, r: 12, st: C.plum, sw: 1, w: 1312, clip: 1 });
const dpN = al(H, { n: "Dark Nav Preview", bg: C.dkBg, p: [16, 32], w: 1312, ma: "SPACE_BETWEEN", ca: "CENTER" });
T(dpN, "Southside Wedding Photography", { d: 1, sz: 18, c: C.cream });
const dpL = al(H, { n: "Links", g: 24, ca: "CENTER" });
["Home", "Weddings", "Booking", "Contact"].forEach((l) => T(dpL, l, { wt: l === "Home" ? "S" : "M", sz: 14, c: l === "Home" ? C.cream : C.blush }));
dpN.appendChild(dpL);
const dpR = al(H, { n: "Controls", g: 12, ca: "CENTER" });
dpR.appendChild(toggle({ dk: 1, sz: 38 })); dpR.appendChild(btn("Book a session", { v: "dp", pv: 9, ph: 18, sz: 13 }));
dpN.appendChild(dpR); dp.appendChild(dpN); dp.appendChild(rule(1312, C.plum, 1));
const dpH = al(H, { n: "Dark Hero Preview", p: [28, 32], w: 1312, ma: "SPACE_BETWEEN", ca: "CENTER" });
const dpC = al(V, { n: "Copy", g: 10, w: 720 });
T(dpC, "Hold on to the laugh nobody posed for.", { d: 1, sz: 28, lh: 34, ls: -1, c: C.cream, w: 720 });
T(dpC, "Unhurried natural-light photography for weddings, family afternoons, and the gatherings you want to remember just as they felt.", { sz: 15, lh: 23, c: C.blush, w: 680 });
dpH.appendChild(dpC);
const dpB = al(H, { n: "Actions", g: 12, ca: "CENTER" });
dpB.appendChild(btn("Book a session", { v: "dp", pv: 12, ph: 22, sz: 14 }));
dpB.appendChild(chip("Weddings", { dk: 1, sel: 1 })); dpB.appendChild(chip("Family", { dk: 1 }));
dpH.appendChild(dpB); dp.appendChild(dpH); darkBand.appendChild(dp);
statesF.appendChild(darkBand);

statesF.x = 0; statesF.y = Math.ceil(Math.max(...topFrames.map((f) => f.y + f.height))) + 120;
page.appendChild(statesF); topFrames.push(statesF);

// Self-audit (textAutoResize, clipping, overlaps)
const allTexts = page.findAllWithCriteria({ types: ["TEXT"] });
const arCounts = { HEIGHT: 0, WIDTH_AND_HEIGHT: 0, NONE: 0, TRUNCATE: 0 };
for (const t of allTexts) arCounts[t.textAutoResize] = (arCounts[t.textAutoResize] || 0) + 1;
const heroHeadlines = allTexts.filter((t) => t.characters.includes("Hold on to the laugh")).map((t) => ({ id: t.id, w: Math.round(t.width), h: Math.round(t.height), ar: t.textAutoResize }));
const allFrames = page.findAllWithCriteria({ types: ["FRAME"] });
const clipped = [], overlaps = [];
for (const f of allFrames) {
  if (!f.clipsContent) continue;
  for (const c of f.children) {
    if (c.visible === false) continue;
    if (c.x < -1 || c.y < -1 || c.x + c.width > f.width + 1 || c.y + c.height > f.height + 1)
      clipped.push({ parent: f.id + " " + f.name, child: c.id + " " + c.name, p: Math.round(f.width) + "x" + Math.round(f.height), c: Math.round(c.x) + "," + Math.round(c.y) + " " + Math.round(c.width) + "x" + Math.round(c.height) });
  }
}
for (const p of [page, ...allFrames]) {
  const kids = p.children.filter((c) => c.visible !== false);
  for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
    const a = kids[i], b = kids[j];
    const ox = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
    const oy = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
    if (ox > 1 && oy > 1) overlaps.push({ parent: p.id + " " + p.name, a: a.id + " " + a.name, b: b.id + " " + b.name, ov: Math.round(ox) + "x" + Math.round(oy) });
  }
}

return {
  pageId: page.id, pageName: page.name,
  fontsUsed: { display: `${DF} (${DS})`, body: `${BF} (${BR}, ${BM}, ${BS}, ${BB})` },
  tokens: tokenSummary,
  frames: topFrames.map((f) => ({ name: f.name, id: f.id, x: Math.round(f.x), y: Math.round(f.y), width: Math.round(f.width), height: Math.round(f.height) })),
  imageSlots, imageSlotCount: imageSlots.length,
  audit: { textNodes: allTexts.length, arCounts, heroHeadlines, clippedCount: clipped.length, clipped: clipped.slice(0, 15), overlapsCount: overlaps.length, overlaps: overlaps.slice(0, 15) },
};
