// Karriwood Stays — Catalogue Gap Showcase (hospitality / stays)
// Final consolidated use_figma Plugin API script (includes post-screenshot layout,
// input-height, and focus-ring fixes applied to file ajj46rDxr6d7gcH6RkodSH).
// Palette: desert-sand (#FFF5E1, #F4D6A0, #E0A96D, #B5674D, #5E3023)
// Font: Inter only

const rgb = h => ({
  r: parseInt(h.slice(1, 3), 16) / 255,
  g: parseInt(h.slice(3, 5), 16) / 255,
  b: parseInt(h.slice(5, 7), 16) / 255,
});
const sol = (h, op = 1) => [{ type: 'SOLID', color: rgb(h), opacity: op }];

const C = {
  cream: '#FFF5E1', band: '#FBF0D9', inp: '#FFFDF8', sand: '#F4D6A0', rule: '#E5CCA0',
  ochre: '#E0A96D', terra: '#B5674D', act: '#964C35', actH: '#7D3E2B', link: '#8C442E',
  ink: '#5E3023', muted: '#6E3B2B',
  dBg: '#24120D', dSurf: '#381C14', dBand: '#5E3023', dRule: '#6E3E2E',
  dInk: '#FFF5E1', dMuted: '#F4D6A0', dLink: '#E0A96D',
};

for (const style of ['Regular', 'Medium', 'Semi Bold', 'Bold']) {
  await figma.loadFontAsync({ family: 'Inter', style });
}

const page = figma.root.children[0];
page.name = 'Karriwood Stays';
await figma.setCurrentPageAsync(page);
for (const ch of [...page.children]) ch.remove();

const imageSlots = {};
const frameIds = {};

function mkF(o = {}) {
  const f = figma.createFrame();
  f.name = o.n || 'Frame';
  f.fills = o.bg ? sol(o.bg, o.op ?? 1) : [];
  if (o.st) {
    f.strokes = sol(o.st);
    f.strokeWeight = o.sw ?? 1;
    f.strokeAlign = o.sa || 'INSIDE';
  }
  if (o.r !== undefined) f.cornerRadius = o.r;
  f.clipsContent = !!o.clip;
  if (o.dir) {
    f.layoutMode = o.dir;
    f.itemSpacing = o.g ?? 0;
    f.paddingTop = o.pt ?? o.py ?? o.p ?? 0;
    f.paddingBottom = o.pb ?? o.py ?? o.p ?? 0;
    f.paddingLeft = o.pl ?? o.px ?? o.p ?? 0;
    f.paddingRight = o.pr ?? o.px ?? o.p ?? 0;
    f.primaryAxisAlignItems = o.ma || 'MIN';
    f.counterAxisAlignItems = o.ca || 'MIN';
    if (o.wrap) { f.layoutWrap = 'WRAP'; f.counterAxisSpacing = o.wg ?? o.g ?? 8; }
  }
  if (o.w !== undefined && o.h !== undefined) f.resize(o.w, o.h);
  else if (o.w !== undefined) f.resize(o.w, 100);
  else if (o.h !== undefined) f.resize(100, o.h);
  if (o.dir) {
    f.layoutSizingHorizontal = o.wm || (o.w !== undefined ? 'FIXED' : 'HUG');
    f.layoutSizingVertical = o.hm || (o.h !== undefined ? 'FIXED' : 'HUG');
  }
  return f;
}
function add(p, c, wm, hm) {
  p.appendChild(c);
  if (wm) c.layoutSizingHorizontal = wm;
  if (hm) c.layoutSizingVertical = hm;
  return c;
}
function lbl(p, s, o = {}) {
  const t = figma.createText();
  t.name = o.n || s.slice(0, 28);
  t.fontName = { family: 'Inter', style: o.st || 'Regular' };
  t.fontSize = o.sz || 15;
  t.characters = s;
  t.fills = sol(o.c || C.ink);
  if (o.lh) t.lineHeight = { value: o.lh, unit: 'PIXELS' };
  if (o.ls) t.letterSpacing = { value: o.ls, unit: 'PERCENT' };
  if (o.u) t.textDecoration = 'UNDERLINE';
  t.textAutoResize = 'WIDTH_AND_HEIGHT';
  p.appendChild(t);
  return t;
}
function wrap(p, s, o = {}) {
  const t = figma.createText();
  t.name = o.n || s.slice(0, 32);
  t.fontName = { family: 'Inter', style: o.st || 'Regular' };
  t.fontSize = o.sz || 16;
  t.characters = s;
  t.fills = sol(o.c || C.ink);
  if (o.lh) t.lineHeight = { value: o.lh, unit: 'PIXELS' };
  if (o.ls) t.letterSpacing = { value: o.ls, unit: 'PERCENT' };
  t.resize(o.w || 400, 20);
  t.textAutoResize = 'HEIGHT';
  p.appendChild(t);
  t.layoutSizingHorizontal = o.fix ? 'FIXED' : 'FILL';
  t.textAutoResize = 'HEIGHT';
  t.layoutSizingVertical = 'HUG';
  return t;
}
function div(p, col = C.rule) {
  const d = figma.createRectangle();
  d.name = 'Divider'; d.resize(100, 1); d.fills = sol(col);
  p.appendChild(d); d.layoutSizingHorizontal = 'FILL'; d.layoutSizingVertical = 'FIXED';
  return d;
}
function slot(p, name, w, h, r = 6, fillW = false) {
  const rc = figma.createRectangle();
  rc.name = name; rc.resize(w, h); rc.cornerRadius = r; rc.fills = sol(C.sand);
  p.appendChild(rc);
  if (fillW) { rc.layoutSizingHorizontal = 'FILL'; rc.layoutSizingVertical = 'FIXED'; }
  imageSlots[name] = rc.id;
  return rc;
}

function toggleBtn(dark = false, state = 'rest') {
  const bg = dark ? (state === 'hover' ? C.dBand : C.dSurf) : (state === 'hover' ? C.sand : C.band);
  const st = state === 'focus' ? (dark ? C.dMuted : C.ink) : C.ochre;
  const ic = dark ? C.dInk : C.ink;
  const b = mkF({
    n: `Theme Toggle (${dark ? 'Dark' : 'Light'} ${state})`,
    w: 40, h: 40, bg, st,
    sw: state === 'focus' ? 2.5 : 1,
    sa: state === 'focus' ? 'OUTSIDE' : 'INSIDE',
    r: 6,
  });
  if (dark) {
    const e = figma.createEllipse(); e.resize(8, 8); e.x = 16; e.y = 16; e.fills = []; e.strokes = sol(ic); e.strokeWeight = 1.6; b.appendChild(e);
    for (const [x, y, w, h] of [[19.2, 10, 1.6, 3.5], [19.2, 26.5, 1.6, 3.5], [10, 19.2, 3.5, 1.6], [26.5, 19.2, 3.5, 1.6]]) {
      const k = figma.createRectangle(); k.x = x; k.y = y; k.resize(w, h); k.cornerRadius = 1; k.fills = sol(ic); b.appendChild(k);
    }
  } else {
    const o = figma.createEllipse(); o.resize(14, 14); o.x = 13; o.y = 13; o.fills = sol(ic); b.appendChild(o);
    const c = figma.createEllipse(); c.resize(12, 12); c.x = 17.5; c.y = 11.5; c.fills = sol(bg); b.appendChild(c);
  }
  return b;
}
function menuBtn() {
  const b = mkF({ n: 'Menu Button', w: 40, h: 40, bg: C.band, st: C.ochre, sw: 1, r: 6 });
  for (const y of [15, 22]) { const k = figma.createRectangle(); k.x = 11; k.y = y; k.resize(18, 2); k.cornerRadius = 1; k.fills = sol(C.ink); b.appendChild(k); }
  return b;
}
function calIcon(col = C.ink) {
  const w = mkF({ n: 'Calendar Icon', w: 18, h: 18 });
  const bx = figma.createRectangle(); bx.x = 2; bx.y = 4; bx.resize(14, 12); bx.cornerRadius = 2; bx.fills = []; bx.strokes = sol(col); bx.strokeWeight = 1.4; w.appendChild(bx);
  const tb = figma.createRectangle(); tb.x = 2; tb.y = 8; tb.resize(14, 1.3); tb.fills = sol(col); w.appendChild(tb);
  for (const x of [5.5, 11.5]) { const p = figma.createRectangle(); p.x = x; p.y = 2; p.resize(1.4, 3); p.fills = sol(col); w.appendChild(p); }
  return w;
}
function btn(label, o = {}) {
  const d = !!o.d, sec = o.v === 'sec', st = o.s || 'rest';
  let bg = C.act, tc = C.cream, sk = null, sw = 1, sa = 'INSIDE';
  if (!sec) {
    bg = (st === 'hover' || st === 'active') ? C.actH : C.act;
    if (d) { sk = st === 'focus' ? C.dMuted : (st === 'hover' ? C.dMuted : C.terra); sw = st === 'focus' ? 2.5 : 1; sa = st === 'focus' ? 'OUTSIDE' : 'INSIDE'; }
    else if (st === 'focus') { sk = C.ink; sw = 2.5; sa = 'OUTSIDE'; }
  } else {
    bg = st === 'hover' ? (d ? C.dBand : C.sand) : null;
    tc = d ? C.dInk : C.ink;
    sk = st === 'focus' ? (d ? C.dMuted : C.ink) : (d ? C.ochre : C.act);
    sw = st === 'focus' ? 2.5 : 1.25;
    sa = st === 'focus' ? 'OUTSIDE' : 'INSIDE';
  }
  const f = mkF({ n: `Button - ${label}`, dir: 'HORIZONTAL', px: o.px ?? 26, py: o.py ?? 13, ma: 'CENTER', ca: 'CENTER', bg, st: sk, sw, sa, r: 6 });
  lbl(f, label, { sz: o.sz || 15, st: 'Semi Bold', c: tc, lh: 20 });
  return f;
}
function chip(label, o = {}) {
  const d = !!o.d, s = o.s || 'rest';
  let bg, tc, sk, sw = 1, sa = 'INSIDE';
  if (d) {
    if (s === 'sel') { bg = C.ochre; tc = C.dBg; sk = C.ochre; }
    else if (s === 'hover') { bg = C.dBand; tc = C.dInk; sk = C.ochre; }
    else if (s === 'focus') { bg = C.dSurf; tc = C.dInk; sk = C.dMuted; sw = 2.5; sa = 'OUTSIDE'; }
    else { bg = C.dSurf; tc = C.dInk; sk = C.terra; }
  } else {
    if (s === 'sel') { bg = C.ink; tc = C.cream; sk = C.ink; }
    else if (s === 'hover') { bg = C.sand; tc = C.ink; sk = C.act; }
    else if (s === 'focus') { bg = C.band; tc = C.ink; sk = C.ink; sw = 2.5; sa = 'OUTSIDE'; }
    else { bg = C.band; tc = C.ink; sk = C.terra; }
  }
  const f = mkF({ n: `Chip - ${label}`, dir: 'HORIZONTAL', px: 16, py: 11, ma: 'CENTER', ca: 'CENTER', bg, st: sk, sw, sa, r: 6 });
  lbl(f, label, { sz: 14, st: s === 'sel' ? 'Semi Bold' : 'Medium', c: tc, lh: 20 });
  return f;
}
function dNav(active = '') {
  const sh = mkF({ n: 'Desktop Nav', dir: 'VERTICAL', w: 1440 });
  const bar = mkF({ n: 'Nav Bar', dir: 'HORIZONTAL', w: 1440, h: 80, px: 80, ma: 'SPACE_BETWEEN', ca: 'CENTER', bg: C.cream });
  add(sh, bar, 'FILL', 'FIXED');
  lbl(bar, 'Karriwood Stays', { n: 'Wordmark', sz: 18, st: 'Semi Bold', c: C.ink, ls: -1.5 });
  const r = mkF({ n: 'Nav Right', dir: 'HORIZONTAL', g: 28, ca: 'CENTER' });
  for (const it of ['Stays', 'Dune House', 'Good to know', 'Contact']) {
    const a = it === active;
    lbl(r, it, { sz: 15, st: a ? 'Semi Bold' : 'Medium', c: a ? C.link : C.ink, u: a });
  }
  r.appendChild(toggleBtn(false, 'rest'));
  r.appendChild(btn('Enquire', { v: 'sec', px: 18, py: 9, sz: 14 }));
  bar.appendChild(r);
  div(sh);
  return sh;
}
function mNav() {
  const sh = mkF({ n: 'Mobile Nav', dir: 'VERTICAL', w: 390 });
  const bar = mkF({ n: 'Nav Bar', dir: 'HORIZONTAL', w: 390, h: 68, px: 20, ma: 'SPACE_BETWEEN', ca: 'CENTER', bg: C.cream });
  add(sh, bar, 'FILL', 'FIXED');
  lbl(bar, 'Karriwood Stays', { n: 'Wordmark', sz: 17, st: 'Semi Bold', c: C.ink, ls: -1 });
  const r = mkF({ n: 'Nav Controls', dir: 'HORIZONTAL', g: 10, ca: 'CENTER' });
  r.appendChild(toggleBtn(false, 'rest'));
  r.appendChild(menuBtn());
  bar.appendChild(r);
  div(sh);
  return sh;
}
function dFoot() {
  const ft = mkF({ n: 'Footer', dir: 'VERTICAL', w: 1440, px: 80, py: 48, g: 28, bg: C.ink });
  const top = mkF({ n: 'Footer Top', dir: 'HORIZONTAL', ma: 'SPACE_BETWEEN', ca: 'MIN' });
  add(ft, top, 'FILL', 'HUG');
  const br = mkF({ n: 'Footer Brand', dir: 'VERTICAL', g: 10, w: 460 });
  add(top, br, 'FIXED', 'HUG');
  lbl(br, 'Karriwood Stays', { n: 'Footer Wordmark', sz: 18, st: 'Semi Bold', c: C.cream, ls: -1 });
  wrap(br, 'Small collection of coastal holiday houses in south-west Western Australia. Quiet timber rooms, washed linen, and direct replies by email.', { sz: 14, c: C.sand, lh: 22, w: 460 });
  const lk = mkF({ n: 'Footer Links', dir: 'HORIZONTAL', g: 32, ca: 'CENTER' });
  for (const x of ['Stays', 'Dune House', 'Check availability', 'Contact']) lbl(lk, x, { sz: 14, st: 'Medium', c: C.cream });
  top.appendChild(lk);
  div(ft, C.dRule);
  const bt = mkF({ n: 'Footer Bottom', dir: 'HORIZONTAL', ma: 'SPACE_BETWEEN', ca: 'CENTER' });
  add(ft, bt, 'FILL', 'HUG');
  lbl(bt, 'Karriwood Stays  ·  South-west Western Australia', { sz: 13, c: C.sand });
  lbl(bt, 'All enquiries answered personally by email', { sz: 13, c: C.sand });
  return ft;
}
function mFoot() {
  const ft = mkF({ n: 'Mobile Footer', dir: 'VERTICAL', w: 390, px: 20, py: 36, g: 20, bg: C.ink });
  lbl(ft, 'Karriwood Stays', { n: 'Footer Wordmark', sz: 17, st: 'Semi Bold', c: C.cream });
  wrap(ft, 'Coastal holiday houses in south-west Western Australia. Enquiries answered directly by email.', { sz: 14, c: C.sand, lh: 21, w: 350 });
  const lk = mkF({ n: 'Footer Links', dir: 'HORIZONTAL', g: 18, wrap: true, w: 350 });
  add(ft, lk, 'FILL', 'HUG');
  for (const x of ['Stays', 'Dune House', 'Availability', 'Contact']) lbl(lk, x, { sz: 14, st: 'Medium', c: C.cream });
  div(ft, C.dRule);
  lbl(ft, 'South-west Western Australia', { sz: 13, c: C.sand });
  return ft;
}

const gtkData = [
  ['Washed linen and pantry basics', 'Fresh linen sheets, bath towels, olive oil, and ground coffee are ready in each house before you arrive so you can unpack lightly.'],
  ['Unhurried self check-in', 'Once your dates are confirmed, we email clear driving notes along the coastal roads and arrival details. Arrive whenever the drive brings you in.'],
  ['Ready for every season', 'Slide open the timber doors to the sea breeze in warmer months, or light the wood heater after a misty winter walk along the sand.'],
];

// 1. HOME DESKTOP 1440
const homeD = mkF({ n: 'Home — Desktop 1440', dir: 'VERTICAL', w: 1440, bg: C.cream, clip: true });
homeD.x = 0; homeD.y = 0; page.appendChild(homeD); frameIds[homeD.name] = homeD.id;
add(homeD, dNav('Stays'), 'FILL', 'HUG');

const hero = mkF({ n: 'Hero Split', dir: 'HORIZONTAL', px: 80, pt: 48, pb: 64, g: 56, ca: 'CENTER', bg: C.cream });
add(homeD, hero, 'FILL', 'HUG');
const hCol = mkF({ n: 'Hero Copy', dir: 'VERTICAL', g: 24, w: 512 });
add(hero, hCol, 'FIXED', 'HUG');
wrap(hCol, 'Wake up to the sound of the sea, in a house that feels like yours.', { n: 'Hero Headline', sz: 46, st: 'Medium', c: C.ink, lh: 54, ls: -2, w: 512 });
wrap(hCol, 'Three quiet coastal houses set between the karri forest and the dunes of south-west Western Australia. Weathered timber, washed linen, and unhurried mornings.', { sz: 18, c: C.muted, lh: 28, w: 512 });
const hAct = mkF({ n: 'Hero Actions', dir: 'HORIZONTAL', g: 24, ca: 'CENTER' });
hCol.appendChild(hAct);
hAct.appendChild(btn('Check availability'));
lbl(hAct, 'Explore the houses', { sz: 15, st: 'Medium', c: C.link, u: true });
slot(hero, 'slot-home-desktop-hero', 712, 520, 6);

div(homeD);
const stays = mkF({ n: 'Stays Collection', dir: 'VERTICAL', px: 80, py: 72, g: 48, bg: C.cream });
add(homeD, stays, 'FILL', 'HUG');
const sHead = mkF({ n: 'Stays Header', dir: 'VERTICAL', g: 12, w: 660 });
add(stays, sHead, 'FIXED', 'HUG');
wrap(sHead, 'Three houses by the water and the trees', { sz: 32, st: 'Medium', c: C.ink, lh: 40, ls: -1.5, w: 660 });
wrap(sHead, 'Each house sits on its own quiet stretch of coast or bushland, fitted simply so you can settle in as soon as you drop your bags.', { sz: 16, c: C.muted, lh: 26, w: 660 });

const leadS = mkF({ n: 'Stay - Dune House', dir: 'HORIZONTAL', g: 48, ca: 'CENTER' });
add(stays, leadS, 'FILL', 'HUG');
slot(leadS, 'slot-home-stay-dune', 660, 410, 6);
const dCopy = mkF({ n: 'Dune House Copy', dir: 'VERTICAL', g: 16, w: 572 });
add(leadS, dCopy, 'FILL', 'HUG');
wrap(dCopy, 'Dune House', { sz: 26, st: 'Semi Bold', c: C.ink, lh: 32, ls: -1, w: 540 });
wrap(dCopy, 'A silver-timber house framed by a native coastal garden, with wide windows facing the dunes and a sheltered deck for slow breakfasts. Two quiet bedrooms and an open living room built around the morning light.', { sz: 16, c: C.ink, lh: 26, w: 540 });
wrap(dCopy, 'Two bedrooms  ·  Native coastal garden  ·  Dune and ocean views', { sz: 14, st: 'Medium', c: C.muted, lh: 22, w: 540 });
lbl(dCopy, 'View Dune House', { sz: 15, st: 'Semi Bold', c: C.link, u: true });

const pair = mkF({ n: 'Stays Pair', dir: 'HORIZONTAL', g: 40 });
add(stays, pair, 'FILL', 'HUG');
for (const it of [
  ['slot-home-stay-cabin', 'Karri Cabin', 'A dark-timber cabin raised among tall karri gums, with a broad deck facing the surf rolling through the trees. Warm inside, sheltered from the wind, and completely quiet at dusk.', 'One bedroom  ·  Karri forest deck  ·  Ocean outlook', 'View Karri Cabin'],
  ['slot-home-stay-cottage', 'Limestone Cottage', 'A weathered limestone cottage tucked along a sandy path just back from the bay. Rinse off under the warm outdoor shower by the stone wall and wander straight in for tea.', 'One bedroom  ·  Steps from the sand  ·  Outdoor shower', 'View Limestone Cottage'],
]) {
  const col = mkF({ n: `Stay - ${it[1]}`, dir: 'VERTICAL', g: 16, w: 620 });
  add(pair, col, 'FILL', 'HUG');
  slot(col, it[0], 620, 380, 6, true);
  wrap(col, it[1], { sz: 22, st: 'Semi Bold', c: C.ink, lh: 28, ls: -0.5, w: 620 });
  wrap(col, it[2], { sz: 16, c: C.ink, lh: 26, w: 620 });
  wrap(col, it[3], { sz: 14, st: 'Medium', c: C.muted, lh: 21, w: 620 });
  lbl(col, it[4], { sz: 15, st: 'Semi Bold', c: C.link, u: true });
}

div(homeD);
const gtk = mkF({ n: 'Good To Know Strip', dir: 'HORIZONTAL', px: 80, py: 64, g: 64, bg: C.band });
add(homeD, gtk, 'FILL', 'HUG');
const gtkL = mkF({ n: 'GTK Intro', dir: 'VERTICAL', g: 14, w: 400 });
add(gtk, gtkL, 'FIXED', 'HUG');
wrap(gtkL, 'Good to know', { sz: 32, st: 'Medium', c: C.ink, lh: 40, ls: -1.5, w: 400 });
wrap(gtkL, 'Stays are hosted directly by the owners of the houses. Every booking begins with a short availability enquiry so we can answer your questions before anything is confirmed.', { sz: 16, c: C.muted, lh: 26, w: 400 });
const gtkR = mkF({ n: 'GTK List', dir: 'VERTICAL', g: 22, w: 816 });
add(gtk, gtkR, 'FILL', 'HUG');
gtkData.forEach(([h, b], i) => {
  if (i > 0) div(gtkR);
  const rw = mkF({ n: h, dir: 'VERTICAL', g: 6 }); add(gtkR, rw, 'FILL', 'HUG');
  wrap(rw, h, { sz: 18, st: 'Semi Bold', c: C.ink, lh: 24, w: 800 });
  wrap(rw, b, { sz: 15, c: C.ink, lh: 24, w: 800 });
});
div(homeD);

const pStrip = mkF({ n: 'Photo Strip Section', dir: 'VERTICAL', px: 80, py: 72, g: 24, bg: C.cream });
add(homeD, pStrip, 'FILL', 'HUG');
wrap(pStrip, 'Morning light, timber, and quiet rooms', { sz: 28, st: 'Medium', c: C.ink, lh: 36, ls: -1, w: 680 });
const psRow = mkF({ n: 'Photo Strip Row', dir: 'HORIZONTAL', g: 24 });
add(pStrip, psRow, 'FILL', 'HUG');
slot(psRow, 'slot-home-strip-bedroom', 780, 440, 6);
slot(psRow, 'slot-home-strip-hero', 476, 440, 6);
wrap(pStrip, 'Early light across the dune-facing bedroom, and the weathered timber deck ready for morning coffee.', { sz: 14, c: C.muted, lh: 22, w: 840 });

div(homeD);
const closeB = mkF({ n: 'Closing Availability Band', dir: 'HORIZONTAL', px: 80, py: 56, g: 40, ma: 'SPACE_BETWEEN', ca: 'CENTER', bg: C.band });
add(homeD, closeB, 'FILL', 'HUG');
const closeT = mkF({ n: 'Closing Copy', dir: 'VERTICAL', g: 8, w: 720 });
add(closeB, closeT, 'FIXED', 'HUG');
wrap(closeT, 'Plan a quiet stretch on the south-west coast', { sz: 28, st: 'Medium', c: C.ink, lh: 36, ls: -1, w: 720 });
wrap(closeT, 'Let us know which house feels right and when you hope to visit. We check our calendar and reply directly by email.', { sz: 16, c: C.muted, lh: 25, w: 720 });
closeB.appendChild(btn('Check availability'));
add(homeD, dFoot(), 'FILL', 'HUG');

// 2. HOME MOBILE 390
const homeM = mkF({ n: 'Home — Mobile 390', dir: 'VERTICAL', w: 390, bg: C.cream, clip: true });
homeM.x = 1520; homeM.y = 0; page.appendChild(homeM); frameIds[homeM.name] = homeM.id;
add(homeM, mNav(), 'FILL', 'HUG');
slot(homeM, 'slot-home-mobile-hero', 390, 248, 0, true);
const mhC = mkF({ n: 'Mobile Hero Copy', dir: 'VERTICAL', px: 20, pt: 24, pb: 36, g: 16, bg: C.cream });
add(homeM, mhC, 'FILL', 'HUG');
wrap(mhC, 'Wake up to the sound of the sea, in a house that feels like yours.', { n: 'Mobile Hero Headline', sz: 30, st: 'Medium', c: C.ink, lh: 36, ls: -1.5, w: 350 });
wrap(mhC, 'Three quiet coastal houses set between the karri forest and the dunes of south-west Western Australia.', { sz: 16, c: C.muted, lh: 24, w: 350 });
add(mhC, btn('Check availability', { py: 14 }), 'FILL', 'HUG');

div(homeM);
const mSt = mkF({ n: 'Mobile Stays', dir: 'VERTICAL', px: 20, py: 36, g: 32, bg: C.cream });
add(homeM, mSt, 'FILL', 'HUG');
wrap(mSt, 'Three houses by the water and the trees', { sz: 24, st: 'Medium', c: C.ink, lh: 30, ls: -1, w: 350 });
for (const [sl, ti, de, lk] of [
  ['slot-mobile-stay-dune', 'Dune House', 'A silver-timber house framed by a native coastal garden, with open dune views and two quiet bedrooms.', 'View Dune House'],
  ['slot-mobile-stay-cabin', 'Karri Cabin', 'A dark-timber cabin raised among tall karri gums, with a broad deck facing the surf through the trees.', 'View Karri Cabin'],
  ['slot-mobile-stay-cottage', 'Limestone Cottage', 'A sheltered stone cottage along a sandy path near the beach, with an outdoor shower by the wall.', 'View Limestone Cottage'],
]) {
  const c = mkF({ n: `Mobile Stay - ${ti}`, dir: 'VERTICAL', g: 12 }); add(mSt, c, 'FILL', 'HUG');
  slot(c, sl, 350, 224, 6, true);
  wrap(c, ti, { sz: 20, st: 'Semi Bold', c: C.ink, lh: 26, w: 350 });
  wrap(c, de, { sz: 15, c: C.ink, lh: 23, w: 350 });
  lbl(c, lk, { sz: 15, st: 'Semi Bold', c: C.link, u: true });
}
div(homeM);
const mGtk = mkF({ n: 'Mobile Good To Know', dir: 'VERTICAL', px: 20, py: 36, g: 18, bg: C.band });
add(homeM, mGtk, 'FILL', 'HUG');
wrap(mGtk, 'Good to know', { sz: 24, st: 'Medium', c: C.ink, lh: 30, ls: -1, w: 350 });
gtkData.forEach(([h, b], i) => {
  if (i > 0) div(mGtk);
  const rw = mkF({ n: h, dir: 'VERTICAL', g: 4 }); add(mGtk, rw, 'FILL', 'HUG');
  wrap(rw, h, { sz: 16, st: 'Semi Bold', c: C.ink, lh: 22, w: 350 });
  wrap(rw, b, { sz: 14, c: C.ink, lh: 22, w: 350 });
});
div(homeM);
const mPs = mkF({ n: 'Mobile Photo Strip', dir: 'VERTICAL', px: 20, py: 36, g: 14, bg: C.cream });
add(homeM, mPs, 'FILL', 'HUG');
slot(mPs, 'slot-mobile-strip-bedroom', 350, 220, 6, true);
wrap(mPs, 'Washed oat linen facing the coastal dunes at dawn.', { sz: 14, c: C.muted, lh: 21, w: 350 });
add(homeM, mFoot(), 'FILL', 'HUG');

// 3. STAY PAGE DESKTOP 1440
const stayP = mkF({ n: 'Stay Page — Desktop 1440', dir: 'VERTICAL', w: 1440, bg: C.cream, clip: true });
stayP.x = 1990; stayP.y = 0; page.appendChild(stayP); frameIds[stayP.name] = stayP.id;
add(stayP, dNav('Dune House'), 'FILL', 'HUG');

const stH = mkF({ n: 'Stay Hero Block', dir: 'VERTICAL', px: 80, pt: 36, pb: 48, g: 24, bg: C.cream });
add(stayP, stH, 'FILL', 'HUG');
lbl(stH, 'All coastal houses', { sz: 14, st: 'Medium', c: C.link, u: true });
const stTR = mkF({ n: 'Stay Title Row', dir: 'HORIZONTAL', ma: 'SPACE_BETWEEN', ca: 'MAX', g: 40 });
add(stH, stTR, 'FILL', 'HUG');
const stTL = mkF({ n: 'Stay Title Copy', dir: 'VERTICAL', g: 10, w: 780 });
add(stTR, stTL, 'FIXED', 'HUG');
wrap(stTL, 'Dune House', { sz: 44, st: 'Medium', c: C.ink, lh: 52, ls: -2, w: 780 });
wrap(stTL, 'A weathered silver-timber coastal house set in a native dune garden, looking straight across the scrub to the sea.', { sz: 18, c: C.muted, lh: 28, w: 780 });
stTR.appendChild(btn('Check availability'));
slot(stH, 'slot-stay-hero', 1280, 540, 6, true);

div(stayP);
const stB = mkF({ n: 'Stay Description & Amenities', dir: 'HORIZONTAL', px: 80, py: 64, g: 72, bg: C.cream });
add(stayP, stB, 'FILL', 'HUG');
const stPr = mkF({ n: 'Stay Description', dir: 'VERTICAL', g: 20, w: 728 });
add(stB, stPr, 'FILL', 'HUG');
wrap(stPr, 'The house and its setting', { sz: 28, st: 'Medium', c: C.ink, lh: 36, ls: -1, w: 728 });
wrap(stPr, 'Dune House sits low behind the first ridge of coastal scrub so the sea breeze moves gently through the rooms while the deck stays sheltered. Inside, weathered timber ceilings and plain plastered walls keep attention on the light shifting across the water.', { sz: 16, c: C.ink, lh: 27, w: 728 });
wrap(stPr, 'Two quiet bedrooms face the dunes with washed linen bedding and timber window frames. The open living room gathers around a wide view of the coast and a slow-combustion wood heater for cooler southern evenings. A sandy path leads from the verandah toward the beach.', { sz: 16, c: C.ink, lh: 27, w: 728 });
wrap(stPr, 'Stays are booked directly with us by email enquiry so we can confirm dates that suit your trip and pass along local arrival notes.', { sz: 16, c: C.muted, lh: 27, w: 728 });

const am = mkF({ n: 'Amenities List', dir: 'VERTICAL', w: 480, p: 32, g: 14, bg: C.band, st: C.rule, sw: 1, r: 8 });
add(stB, am, 'FIXED', 'HUG');
wrap(am, 'What is included in the house', { sz: 20, st: 'Semi Bold', c: C.ink, lh: 26, w: 416 });
[
  'Two queen bedrooms with washed linen sheets and wool throws',
  'Open living room facing the coastal dunes and ocean',
  'Full kitchen with oven, stovetop, kettle, and coffee press',
  'Slow-combustion wood heater with dry firewood stocked',
  'Timber verandah with two cushioned lounge chairs',
  'Warm outdoor shower for rinsing off sand after a swim',
  'Private native coastal garden and off-street parking',
].forEach((x, i) => { if (i > 0) div(am); wrap(am, x, { sz: 15, c: C.ink, lh: 22, w: 416 }); });

div(stayP);
const gal = mkF({ n: 'Stay Photo Gallery', dir: 'VERTICAL', px: 80, py: 64, g: 24, bg: C.cream });
add(stayP, gal, 'FILL', 'HUG');
wrap(gal, 'Inside Dune House', { sz: 28, st: 'Medium', c: C.ink, lh: 36, ls: -1, w: 600 });
const gRow = mkF({ n: 'Gallery Row', dir: 'HORIZONTAL', g: 24 });
add(gal, gRow, 'FILL', 'HUG');
for (const [sl, nm, cap] of [
  ['slot-stay-gallery-living', 'Gallery Living', 'The open living room looking straight across the dunes to the water.'],
  ['slot-stay-gallery-bedroom', 'Gallery Bedroom', 'The main bedroom dressed in washed oat linen with morning coastal light.'],
]) {
  const gc = mkF({ n: nm, dir: 'VERTICAL', g: 10, w: 628 }); add(gRow, gc, 'FILL', 'HUG');
  slot(gc, sl, 628, 420, 6, true);
  wrap(gc, cap, { sz: 14, c: C.muted, lh: 21, w: 628 });
}
div(stayP);
const sCta = mkF({ n: 'Stay Enquiry Band', dir: 'HORIZONTAL', px: 80, py: 56, g: 40, ma: 'SPACE_BETWEEN', ca: 'CENTER', bg: C.band });
add(stayP, sCta, 'FILL', 'HUG');
const sCtaT = mkF({ n: 'Stay Enquiry Copy', dir: 'VERTICAL', g: 8, w: 720 });
add(sCta, sCtaT, 'FIXED', 'HUG');
wrap(sCtaT, 'Ask about staying at Dune House', { sz: 28, st: 'Medium', c: C.ink, lh: 36, ls: -1, w: 720 });
wrap(sCtaT, 'Send through your preferred window and guest count. We reply personally by email with current availability.', { sz: 16, c: C.muted, lh: 25, w: 720 });
sCta.appendChild(btn('Enquire about availability'));
add(stayP, dFoot(), 'FILL', 'HUG');

// 4. AVAILABILITY ENQUIRY MOBILE 390
const eqM = mkF({ n: 'Availability Enquiry — Mobile 390', dir: 'VERTICAL', w: 390, bg: C.cream, clip: true });
eqM.x = 3510; eqM.y = 0; page.appendChild(eqM); frameIds[eqM.name] = eqM.id;
add(eqM, mNav(), 'FILL', 'HUG');
const eqB = mkF({ n: 'Enquiry Form', dir: 'VERTICAL', px: 20, pt: 28, pb: 44, g: 24, bg: C.cream });
add(eqM, eqB, 'FILL', 'HUG');
const eqH = mkF({ n: 'Enquiry Header', dir: 'VERTICAL', g: 8 }); add(eqB, eqH, 'FILL', 'HUG');
wrap(eqH, 'Check availability', { sz: 28, st: 'Medium', c: C.ink, lh: 34, ls: -1.5, w: 350 });
wrap(eqH, 'Pick the house you have in mind and share rough dates. We will check our calendar and reply by email.', { sz: 15, c: C.muted, lh: 23, w: 350 });

const cg = mkF({ n: 'Stay Selector Chips', dir: 'VERTICAL', g: 10 }); add(eqB, cg, 'FILL', 'HUG');
lbl(cg, 'Choose a house', { sz: 14, st: 'Semi Bold', c: C.ink });
const cr = mkF({ n: 'Chip Row', dir: 'HORIZONTAL', g: 8, wrap: true, w: 350 }); add(cg, cr, 'FILL', 'HUG');
cr.appendChild(chip('Dune House', { s: 'sel' }));
cr.appendChild(chip('Karri Cabin'));
cr.appendChild(chip('Limestone Cottage'));
cr.appendChild(chip('Any quiet house'));

const dRow = mkF({ n: 'Dates Row', dir: 'HORIZONTAL', g: 12 }); add(eqB, dRow, 'FILL', 'HUG');
for (const ft of ['Arrival', 'Departure']) {
  const dc = mkF({ n: `${ft} Field`, dir: 'VERTICAL', g: 8, w: 169 }); add(dRow, dc, 'FILL', 'HUG');
  lbl(dc, ft, { sz: 14, st: 'Semi Bold', c: C.ink });
  const bx = mkF({ n: `${ft} Trigger`, dir: 'HORIZONTAL', h: 48, px: 12, ma: 'SPACE_BETWEEN', ca: 'CENTER', bg: C.inp, st: C.terra, sw: 1, r: 6 });
  add(dc, bx, 'FILL', 'FIXED');
  lbl(bx, 'Choose a date', { sz: 14, c: C.muted });
  bx.appendChild(calIcon(C.ink));
}

const gGrp = mkF({ n: 'Guests Stepper Field', dir: 'VERTICAL', g: 8 }); add(eqB, gGrp, 'FILL', 'HUG');
lbl(gGrp, 'Guests', { sz: 14, st: 'Semi Bold', c: C.ink });
const stp = mkF({ n: 'Guests Stepper', dir: 'HORIZONTAL', h: 50, px: 8, ma: 'SPACE_BETWEEN', ca: 'CENTER', bg: C.inp, st: C.terra, sw: 1, r: 6 });
add(gGrp, stp, 'FILL', 'FIXED');
const mB = mkF({ n: 'Decrease', dir: 'HORIZONTAL', w: 36, h: 36, ma: 'CENTER', ca: 'CENTER', bg: C.band, st: C.ochre, sw: 1, r: 4 });
lbl(mB, '−', { sz: 18, st: 'Medium', c: C.ink }); stp.appendChild(mB);
lbl(stp, '2 guests', { sz: 15, st: 'Medium', c: C.ink });
const pB = mkF({ n: 'Increase', dir: 'HORIZONTAL', w: 36, h: 36, ma: 'CENTER', ca: 'CENTER', bg: C.band, st: C.ochre, sw: 1, r: 4 });
lbl(pB, '+', { sz: 18, st: 'Medium', c: C.ink }); stp.appendChild(pB);

const nGrp = mkF({ n: 'Short Note Field', dir: 'VERTICAL', g: 8 }); add(eqB, nGrp, 'FILL', 'HUG');
lbl(nGrp, 'A short note', { sz: 14, st: 'Semi Bold', c: C.ink });
const nBx = mkF({ n: 'Note Textarea', dir: 'VERTICAL', h: 104, p: 14, bg: C.inp, st: C.terra, sw: 1, r: 6 });
add(nGrp, nBx, 'FILL', 'FIXED');
wrap(nBx, 'Mention flexible dates or anything you would like to know about the house', { sz: 14, c: C.muted, lh: 20, w: 320 });

for (const [l, h] of [['Your name', 'Full name'], ['Email address', 'Where we should reply']]) {
  const fg = mkF({ n: `${l} Field`, dir: 'VERTICAL', g: 8 }); add(eqB, fg, 'FILL', 'HUG');
  lbl(fg, l, { sz: 14, st: 'Semi Bold', c: C.ink });
  const ip = mkF({ n: `${l} Input`, dir: 'HORIZONTAL', h: 48, px: 14, ca: 'CENTER', bg: C.inp, st: C.terra, sw: 1, r: 6 });
  add(fg, ip, 'FILL', 'FIXED');
  lbl(ip, h, { sz: 14, c: C.muted });
}
add(eqB, btn('Send availability enquiry', { py: 14 }), 'FILL', 'HUG');
wrap(eqB, 'No payment is taken on this form. Your hosts reply personally by email.', { sz: 13, c: C.muted, lh: 19, w: 350 });
add(eqM, mFoot(), 'FILL', 'HUG');

// 5. CONFIRMATION MOBILE 390
const cfM = mkF({ n: 'Confirmation — Mobile 390', dir: 'VERTICAL', w: 390, bg: C.cream, clip: true });
cfM.x = 3980; cfM.y = 0; page.appendChild(cfM); frameIds[cfM.name] = cfM.id;
add(cfM, mNav(), 'FILL', 'HUG');
const cfA = mkF({ n: 'Confirmation Area', dir: 'VERTICAL', px: 20, pt: 40, pb: 64, g: 24, bg: C.cream });
add(cfM, cfA, 'FILL', 'HUG');
const cfC = mkF({ n: 'Thank You Card', dir: 'VERTICAL', p: 28, g: 18, bg: C.band, st: C.ochre, sw: 1, r: 8 });
add(cfA, cfC, 'FILL', 'HUG');
const aRule = figma.createRectangle(); aRule.name = 'Accent Rule'; aRule.resize(40, 3); aRule.cornerRadius = 2; aRule.fills = sol(C.terra); cfC.appendChild(aRule);
wrap(cfC, 'Thank you, your enquiry has been received', { sz: 26, st: 'Medium', c: C.ink, lh: 32, ls: -1, w: 294 });
wrap(cfC, 'Our hosts will check the calendar for your preferred house and reply directly to your email with current openings and stay notes.', { sz: 15, c: C.ink, lh: 24, w: 294 });
div(cfC);
for (const [k, v] of [['Selected house', 'Dune House'], ['Guests', '2 guests'], ['Next step', 'Personal reply by email']]) {
  const sr = mkF({ n: k, dir: 'HORIZONTAL', ma: 'SPACE_BETWEEN', ca: 'CENTER' }); add(cfC, sr, 'FILL', 'HUG');
  lbl(sr, k, { sz: 14, c: C.muted });
  lbl(sr, v, { sz: 14, st: 'Semi Bold', c: C.ink });
}
add(cfC, btn('Back to Karriwood Stays', { py: 14 }), 'FILL', 'HUG');
lbl(cfC, 'Read about the other houses', { sz: 14, st: 'Medium', c: C.link, u: true });
add(cfM, mFoot(), 'FILL', 'HUG');

// 6. CONTACT DESKTOP 1440
const ctD = mkF({ n: 'Contact — Desktop 1440', dir: 'VERTICAL', w: 1440, bg: C.cream, clip: true });
ctD.x = 4450; ctD.y = 0; page.appendChild(ctD); frameIds[ctD.name] = ctD.id;
add(ctD, dNav('Contact'), 'FILL', 'HUG');
const ctM = mkF({ n: 'Contact Split', dir: 'HORIZONTAL', px: 80, py: 64, g: 72, bg: C.cream });
add(ctD, ctM, 'FILL', 'HUG');
const ctL = mkF({ n: 'Contact Note Column', dir: 'VERTICAL', g: 22, w: 480 });
add(ctM, ctL, 'FIXED', 'HUG');
wrap(ctL, 'Write to the hosts', { sz: 42, st: 'Medium', c: C.ink, lh: 50, ls: -2, w: 480 });
wrap(ctL, 'If you are deciding between the forest cabin, the limestone cottage, or the dune house, send us a short note here. Tell us a little about the kind of stay you are planning and we will point you toward the best fit.', { sz: 16, c: C.ink, lh: 26, w: 480 });
wrap(ctL, 'Karriwood Stays is a small, locally hosted collection in south-west Western Australia. Every message is answered by email, and full driving directions are shared once your stay is confirmed.', { sz: 15, c: C.muted, lh: 24, w: 480 });
slot(ctL, 'slot-contact-photo', 480, 300, 6, true);

const ctF = mkF({ n: 'Contact Form Panel', dir: 'VERTICAL', w: 728, p: 40, g: 22, bg: C.band, st: C.rule, sw: 1, r: 8 });
add(ctM, ctF, 'FILL', 'HUG');
wrap(ctF, 'Send a message', { sz: 24, st: 'Medium', c: C.ink, lh: 30, ls: -0.5, w: 648 });
const tpG = mkF({ n: 'Topic Selector', dir: 'VERTICAL', g: 10 }); add(ctF, tpG, 'FILL', 'HUG');
lbl(tpG, 'What are you writing about', { sz: 14, st: 'Semi Bold', c: C.ink });
const tpC = mkF({ n: 'Topic Chips', dir: 'HORIZONTAL', g: 10, wrap: true, w: 648 }); add(tpG, tpC, 'FILL', 'HUG');
tpC.appendChild(chip('General question', { s: 'sel' }));
tpC.appendChild(chip('Dune House'));
tpC.appendChild(chip('Karri Cabin'));
tpC.appendChild(chip('Limestone Cottage'));

const neR = mkF({ n: 'Name & Email Row', dir: 'HORIZONTAL', g: 20 }); add(ctF, neR, 'FILL', 'HUG');
for (const [l, h] of [['Your name', 'Full name'], ['Email address', 'Where we should reply']]) {
  const c = mkF({ n: `${l} Group`, dir: 'VERTICAL', g: 8, w: 314 }); add(neR, c, 'FILL', 'HUG');
  lbl(c, l, { sz: 14, st: 'Semi Bold', c: C.ink });
  const ip = mkF({ n: `${l} Input`, dir: 'HORIZONTAL', h: 48, px: 14, ca: 'CENTER', bg: C.inp, st: C.terra, sw: 1, r: 6 });
  add(c, ip, 'FILL', 'FIXED'); lbl(ip, h, { sz: 14, c: C.muted });
}
const msG = mkF({ n: 'Message Group', dir: 'VERTICAL', g: 8 }); add(ctF, msG, 'FILL', 'HUG');
lbl(msG, 'Your message', { sz: 14, st: 'Semi Bold', c: C.ink });
const msA = mkF({ n: 'Message Input', dir: 'VERTICAL', h: 144, p: 14, bg: C.inp, st: C.terra, sw: 1, r: 6 });
add(msG, msA, 'FILL', 'FIXED');
wrap(msA, 'Share your questions about the houses, seasons, or longer stays', { sz: 14, c: C.muted, lh: 21, w: 620 });

const ctFR = mkF({ n: 'Contact Submit Row', dir: 'HORIZONTAL', ma: 'SPACE_BETWEEN', ca: 'CENTER', g: 20 });
add(ctF, ctFR, 'FILL', 'HUG');
lbl(ctFR, 'We answer every message personally by email.', { sz: 14, c: C.muted });
ctFR.appendChild(btn('Send message'));
add(ctD, dFoot(), 'FILL', 'HUG');

// 7. STATES & THEMES STRIP (Light & Dark) — positioned cleanly below Home Desktop
const stF = mkF({ n: 'States & Themes — Desert Sand', dir: 'VERTICAL', w: 1440, bg: C.cream, clip: true });
stF.x = 0; stF.y = Math.ceil(homeD.y + homeD.height + 240);
page.appendChild(stF); frameIds[stF.name] = stF.id;

function themeBand(dark) {
  const bg = dark ? C.dBg : C.cream, sf = dark ? C.dSurf : C.band, ink = dark ? C.dInk : C.ink, mu = dark ? C.dMuted : C.muted, lk = dark ? C.dLink : C.link, rl = dark ? C.dRule : C.rule;
  const bd = mkF({ n: dark ? 'Dark Theme States' : 'Light Theme States', dir: 'VERTICAL', px: 80, py: 48, g: 32, bg });
  const hd = mkF({ n: 'Theme Header', dir: 'HORIZONTAL', ma: 'SPACE_BETWEEN', ca: 'CENTER' }); add(bd, hd, 'FILL', 'HUG');
  const tw = mkF({ n: 'Theme Title', dir: 'VERTICAL', g: 6, w: 620 }); add(hd, tw, 'FIXED', 'HUG');
  wrap(tw, dark ? 'Dark theme interactive states' : 'Light theme interactive states', { sz: 26, st: 'Medium', c: ink, lh: 32, ls: -1, w: 620 });
  wrap(tw, dark ? 'Desert sand dark theme built from the same palette stops, meeting WCAG AA contrast across buttons, chips, links, and fields.' : 'Desert sand light theme: pale cream ground, deep brown typography, and one terracotta action colour for primary controls.', { sz: 14, c: mu, lh: 21, w: 620 });

  const swR = mkF({ n: 'Desert Sand Swatches', dir: 'HORIZONTAL', g: 10, ca: 'CENTER' }); hd.appendChild(swR);
  for (const hx of ['#FFF5E1', '#F4D6A0', '#E0A96D', '#B5674D', '#5E3023']) {
    const sw = mkF({ n: `Swatch ${hx}`, dir: 'VERTICAL', g: 4, ca: 'CENTER' });
    const bx = figma.createRectangle(); bx.resize(44, 28); bx.cornerRadius = 4; bx.fills = sol(hx); bx.strokes = sol(rl); bx.strokeWeight = 1; sw.appendChild(bx);
    lbl(sw, hx, { sz: 11, st: 'Medium', c: mu }); swR.appendChild(sw);
  }
  div(bd, rl);

  const r1 = mkF({ n: 'Buttons & Toggle Row', dir: 'HORIZONTAL', g: 48, ca: 'MIN' }); add(bd, r1, 'FILL', 'HUG');
  const bG = mkF({ n: 'Buttons Group', dir: 'VERTICAL', g: 14 }); r1.appendChild(bG);
  lbl(bG, 'Primary & secondary buttons (Rest / Hover / Focus)', { sz: 13, st: 'Semi Bold', c: mu });
  const b1 = mkF({ n: 'Primary States', dir: 'HORIZONTAL', g: 14, ca: 'CENTER' }); bG.appendChild(b1);
  b1.appendChild(btn('Check availability', { d: dark, s: 'rest' }));
  b1.appendChild(btn('Hover state', { d: dark, s: 'hover' }));
  b1.appendChild(btn('Focus state', { d: dark, s: 'focus' }));
  const b2 = mkF({ n: 'Secondary States', dir: 'HORIZONTAL', g: 14, ca: 'CENTER' }); bG.appendChild(b2);
  b2.appendChild(btn('Enquire', { v: 'sec', d: dark, s: 'rest' }));
  b2.appendChild(btn('Hover state', { v: 'sec', d: dark, s: 'hover' }));
  b2.appendChild(btn('Focus state', { v: 'sec', d: dark, s: 'focus' }));

  const tG = mkF({ n: 'Theme Toggle Group', dir: 'VERTICAL', g: 14 }); r1.appendChild(tG);
  lbl(tG, 'Theme toggle (Rest / Hover / Focus)', { sz: 13, st: 'Semi Bold', c: mu });
  const tL = mkF({ n: 'Toggle States', dir: 'HORIZONTAL', g: 14, ca: 'CENTER' }); tG.appendChild(tL);
  tL.appendChild(toggleBtn(dark, 'rest')); tL.appendChild(toggleBtn(dark, 'hover')); tL.appendChild(toggleBtn(dark, 'focus'));

  const lG = mkF({ n: 'Links Group', dir: 'VERTICAL', g: 14 }); r1.appendChild(lG);
  lbl(lG, 'Text links (Rest / Hover / Focus)', { sz: 13, st: 'Semi Bold', c: mu });
  const lL = mkF({ n: 'Link States', dir: 'HORIZONTAL', g: 20, ca: 'CENTER' }); lG.appendChild(lL);
  lbl(lL, 'View Dune House', { sz: 15, st: 'Medium', c: lk, u: true });
  lbl(lL, 'View Dune House', { sz: 15, st: 'Semi Bold', c: ink, u: true });
  const fl = mkF({ n: 'Focus Link', dir: 'HORIZONTAL', px: 8, py: 4, st: dark ? C.dMuted : C.ink, sw: 2.5, sa: 'OUTSIDE', r: 4 });
  lbl(fl, 'View Dune House', { sz: 15, st: 'Semi Bold', c: lk, u: true }); lL.appendChild(fl);

  const r2 = mkF({ n: 'Chips & Inputs Row', dir: 'HORIZONTAL', g: 48, ca: 'MIN' }); add(bd, r2, 'FILL', 'HUG');
  const cG = mkF({ n: 'Stay Chips States', dir: 'VERTICAL', g: 14 }); r2.appendChild(cG);
  lbl(cG, 'Custom stay chips (Rest / Hover / Selected / Focus)', { sz: 13, st: 'Semi Bold', c: mu });
  const cL = mkF({ n: 'Chip States Row', dir: 'HORIZONTAL', g: 10, ca: 'CENTER' }); cG.appendChild(cL);
  cL.appendChild(chip('Karri Cabin', { d: dark, s: 'rest' }));
  cL.appendChild(chip('Limestone Cottage', { d: dark, s: 'hover' }));
  cL.appendChild(chip('Dune House', { d: dark, s: 'sel' }));
  cL.appendChild(chip('Any quiet house', { d: dark, s: 'focus' }));

  const iG = mkF({ n: 'Inputs States', dir: 'VERTICAL', g: 14 }); r2.appendChild(iG);
  lbl(iG, 'Form inputs & date trigger (Rest / Focus)', { sz: 13, st: 'Semi Bold', c: mu });
  const iL = mkF({ n: 'Input States Row', dir: 'HORIZONTAL', g: 14, ca: 'CENTER' }); iG.appendChild(iL);
  const iR = mkF({ n: 'Input Rest', dir: 'HORIZONTAL', w: 200, h: 46, px: 14, ca: 'CENTER', bg: dark ? C.dSurf : C.inp, st: C.terra, sw: 1, r: 6 });
  lbl(iR, 'Your name', { sz: 14, c: mu }); iL.appendChild(iR);
  const iF = mkF({ n: 'Input Focus', dir: 'HORIZONTAL', w: 210, h: 46, px: 14, ca: 'CENTER', bg: dark ? C.dSurf : C.inp, st: dark ? C.dMuted : C.ink, sw: 2.5, sa: 'OUTSIDE', r: 6 });
  lbl(iF, 'Coastal autumn stay', { sz: 14, st: 'Medium', c: ink }); iL.appendChild(iF);
  const dT = mkF({ n: 'Date Trigger', dir: 'HORIZONTAL', w: 190, h: 46, px: 14, ma: 'SPACE_BETWEEN', ca: 'CENTER', bg: dark ? C.dSurf : C.inp, st: C.terra, sw: 1, r: 6 });
  lbl(dT, 'Choose a date', { sz: 14, c: mu }); dT.appendChild(calIcon(ink)); iL.appendChild(dT);

  if (dark) {
    div(bd, rl);
    const pv = mkF({ n: 'Dark Theme Surface Preview', dir: 'HORIZONTAL', p: 32, g: 40, ma: 'SPACE_BETWEEN', ca: 'CENTER', bg: sf, st: rl, sw: 1, r: 8 });
    add(bd, pv, 'FILL', 'HUG');
    const pvL = mkF({ n: 'Dark Preview Copy', dir: 'VERTICAL', g: 10, w: 720 }); add(pv, pvL, 'FIXED', 'HUG');
    lbl(pvL, 'Karriwood Stays', { sz: 15, st: 'Semi Bold', c: C.dLink });
    wrap(pvL, 'Wake up to the sound of the sea, in a house that feels like yours.', { sz: 28, st: 'Medium', c: C.dInk, lh: 34, ls: -1, w: 720 });
    wrap(pvL, 'Deep timber ground with warm sand secondary text and crisp cream typography for comfortable evening browsing.', { sz: 15, c: C.dMuted, lh: 23, w: 720 });
    const pvR = mkF({ n: 'Dark Preview Actions', dir: 'HORIZONTAL', g: 14, ca: 'CENTER' }); pv.appendChild(pvR);
    pvR.appendChild(btn('Check availability', { d: true }));
    pvR.appendChild(toggleBtn(true, 'rest'));
  }
  return bd;
}
add(stF, themeBand(false), 'FILL', 'HUG');
add(stF, themeBand(true), 'FILL', 'HUG');

figma.viewport.scrollAndZoomIntoView(page.children);
return {
  pageId: page.id,
  pageName: page.name,
  frameIds,
  imageSlots,
  frameCount: Object.keys(frameIds).length,
  slotCount: Object.keys(imageSlots).length,
};
