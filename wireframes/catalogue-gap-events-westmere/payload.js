// Westmere Events Co — Figma Plugin API build script (catalogue gap rebuild)
// Palette: data-library-palette="midnight-bloom" (#0A0A1F, #2A1650, #7B2CBF, #E05297, #FFC2E0)
// Font: Inter only (Regular, Medium, Semi Bold, Bold). No serif anywhere.
// Text rule: resize() BEFORE textAutoResize = 'HEIGHT'; 'WIDTH_AND_HEIGHT' for single-line labels;
// layoutSizingVertical = 'HUG' on text nodes and vertical auto-layout containers.

const DARK = {
  bg: '#0A0A1F',
  band: '#160D33',
  surface: '#2A1650',
  card: '#1B113B',
  slotFill: '#221242',
  slotStroke: '#3D216D',
  border: '#442577',
  borderStrong: '#693AA8',
  accentBand: '#7B2CBF',
  action: '#E05297',
  actionHover: '#EC6EAD',
  onAction: '#0A0A1F',
  focusRing: '#FFC2E0',
  textPrimary: '#FFF5FA',
  textSecondary: '#E5D2EA',
  textMuted: '#D5BEE0',
  link: '#FFC2E0',
  linkHover: '#FFF5FA',
  inputBg: '#130C2B',
  chipHover: '#3A1F6B',
};

const LIGHT = {
  bg: '#FFF7FB',
  band: '#F9EBF4',
  surface: '#F2DCEA',
  card: '#FFFFFF',
  border: '#C7A6CF',
  borderStrong: '#7B2CBF',
  accentBand: '#7B2CBF',
  action: '#E05297',
  actionHover: '#EC6EAD',
  onAction: '#0A0A1F',
  focusRing: '#7B2CBF',
  textPrimary: '#0A0A1F',
  textSecondary: '#2A1650',
  textMuted: '#4A3463',
  link: '#7B2CBF',
  linkHover: '#5C1D96',
  inputBg: '#FFFFFF',
  chipBg: '#F2DCEA',
  chipHover: '#E9C7DF',
  chipSelectedBg: '#2A1650',
  chipSelectedText: '#FFF7FB',
};

const hex = (h) => {
  const s = h.replace('#', '');
  return {
    r: parseInt(s.slice(0, 2), 16) / 255,
    g: parseInt(s.slice(2, 4), 16) / 255,
    b: parseInt(s.slice(4, 6), 16) / 255,
  };
};
const solid = (h, opacity = 1) => [{ type: 'SOLID', color: hex(h), opacity }];
const midnightGradient = (opacity = 1) => [{
  type: 'GRADIENT_LINEAR',
  opacity,
  gradientTransform: [[1, 0, 0], [0, 1, 0]],
  gradientStops: [
    { position: 0, color: { ...hex('#0A0A1F'), a: 1 } },
    { position: 0.25, color: { ...hex('#2A1650'), a: 1 } },
    { position: 0.5, color: { ...hex('#7B2CBF'), a: 1 } },
    { position: 0.75, color: { ...hex('#E05297'), a: 1 } },
    { position: 1, color: { ...hex('#FFC2E0'), a: 1 } },
  ],
}];

// Load Inter only (Regular, Medium, Semi Bold, Bold)
await Promise.all([
  figma.loadFontAsync({ family: 'Inter', style: 'Regular' }),
  figma.loadFontAsync({ family: 'Inter', style: 'Medium' }),
  figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' }),
  figma.loadFontAsync({ family: 'Inter', style: 'Bold' }),
]);

const add = (p, ...kids) => {
  const isAuto = 'layoutMode' in p && p.layoutMode !== 'NONE';
  for (const k of kids) {
    p.appendChild(k);
    if (isAuto && k.type === 'TEXT') {
      k.layoutSizingVertical = 'HUG';
    }
  }
  return p;
};

function makeBox(dir, name, o = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  if (o.w || o.h) f.resize(o.w ?? 100, o.h ?? (dir === 'HORIZONTAL' ? 40 : 100));
  f.primaryAxisSizingMode = dir === 'VERTICAL' ? (o.fh ? 'FIXED' : 'AUTO') : (o.w ? 'FIXED' : 'AUTO');
  f.counterAxisSizingMode = dir === 'VERTICAL' ? (o.w ? 'FIXED' : 'AUTO') : (o.fh ? 'FIXED' : 'AUTO');
  if (dir === 'VERTICAL' && !o.fh) f.layoutSizingVertical = 'HUG';
  f.itemSpacing = o.gap ?? 0;
  f.paddingTop = o.pt ?? o.py ?? o.p ?? 0;
  f.paddingBottom = o.pb ?? o.py ?? o.p ?? 0;
  f.paddingLeft = o.pl ?? o.px ?? o.p ?? 0;
  f.paddingRight = o.pr ?? o.px ?? o.p ?? 0;
  f.primaryAxisAlignItems = o.main ?? 'MIN';
  f.counterAxisAlignItems = o.cross ?? (dir === 'HORIZONTAL' ? 'CENTER' : 'MIN');
  f.fills = o.fills ?? (o.bg ? solid(o.bg) : []);
  if (o.border) {
    f.strokes = solid(o.border);
    f.strokeWeight = o.bw ?? 1;
    f.strokeAlign = 'INSIDE';
  }
  if (o.r) f.cornerRadius = o.r;
  if (o.clip !== undefined) f.clipsContent = o.clip;
  if (o.wrap) f.layoutWrap = 'WRAP';
  if (o.cgap !== undefined) f.counterAxisSpacing = o.cgap;
  return f;
}
const vf = (name, o) => makeBox('VERTICAL', name, o);
const hf = (name, o) => makeBox('HORIZONTAL', name, o);

// CRITICAL TEXT RULE: resize() resets textAutoResize to NONE.
// ALWAYS call resize() BEFORE setting textAutoResize = 'HEIGHT'.
function txt(content, o = {}) {
  const t = figma.createText();
  t.name = o.name ?? content.slice(0, 36);
  t.fontName = { family: 'Inter', style: o.s ?? 'Regular' };
  t.fontSize = o.sz ?? 16;
  t.lineHeight = { unit: 'PIXELS', value: o.lh ?? Math.round((o.sz ?? 16) * 1.5) };
  if (o.ls !== undefined) t.letterSpacing = { unit: 'PIXELS', value: o.ls };
  t.fills = solid(o.c ?? DARK.textPrimary);
  if (o.align) t.textAlignHorizontal = o.align;
  if (o.u) t.textDecoration = 'UNDERLINE';
  t.characters = content;
  if (o.w) {
    t.resize(o.w, 20);
    t.textAutoResize = 'HEIGHT';
  } else {
    t.textAutoResize = 'WIDTH_AND_HEIGHT';
  }
  return t;
}

function div(w, c = DARK.border) {
  const r = figma.createRectangle();
  r.name = 'Divider';
  r.resize(w, 1);
  r.fills = solid(c);
  return r;
}

function accentRule(w, h = 3) {
  const r = figma.createRectangle();
  r.name = 'Midnight Bloom Gradient Rule';
  r.resize(w, h);
  r.fills = midnightGradient(1);
  return r;
}

const icon = (svg, name) => {
  const n = figma.createNodeFromSvg(svg);
  n.name = name;
  return n;
};
const sunSvg = (c) => `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="9" r="3.5" stroke="${c}" stroke-width="1.6"/><path d="M9 1.75V3.25M9 14.75V16.25M1.75 9H3.25M14.75 9H16.25M3.87 3.87L4.93 4.93M13.07 13.07L14.13 14.13M14.13 3.87L13.07 4.93M4.93 13.07L3.87 14.13" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/></svg>`;
const moonSvg = (c) => `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.7 11.4A6 6 0 0 1 6.6 3.3a6.2 6.2 0 1 0 8.1 8.1Z" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const markSvg = (c, f) => `<svg width="20" height="22" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 19.5V10C3 6.134 6.134 3 10 3C13.866 3 17 6.134 17 10V19.5" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/><path d="M1.5 19.5H18.5" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/><circle cx="10" cy="11.5" r="2.4" fill="${f}"/></svg>`;
const menuSvg = (c) => `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 5H15.5M2.5 9H15.5M2.5 13H15.5" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/></svg>`;
const checkSvg = (c) => `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 10.5L8.2 14.2L15.5 6.5" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function wrapFocus(node, color, radius, pad = 2) {
  return add(hf('Focus ring', { p: pad, border: color, bw: 2, r: radius }), node);
}

function themeToggle(theme = 'dark', state = 'default') {
  const d = theme === 'dark';
  const T = d ? DARK : LIGHT;
  const bg = state === 'hover' ? T.chipHover : T.surface;
  const border = state === 'focus' ? T.focusRing : (state === 'hover' ? T.borderStrong : T.border);
  const ic = d ? DARK.link : LIGHT.textPrimary;
  const b = add(
    hf(`Theme toggle (${theme} ${state})`, {
      w: 38, h: 38, fh: true, main: 'CENTER', bg, border, bw: state === 'focus' ? 2 : 1, r: 8,
    }),
    icon(d ? sunSvg(ic) : moonSvg(ic), d ? 'Sun icon' : 'Moon icon')
  );
  return state === 'focus' ? wrapFocus(b, T.focusRing, 11, 3) : b;
}

// Primary button uses 6px corner radius (per motion-texture.css & O-PILLS)
// One action colour (#E05297 with #0A0A1F dark text -> 5.41:1 AA pass)
function btn(label, o = {}) {
  const d = (o.theme ?? 'dark') === 'dark';
  const T = d ? DARK : LIGHT;
  const st = o.state ?? 'default';
  const bg = st === 'hover' ? T.actionHover : st === 'selected' ? (d ? DARK.surface : LIGHT.chipSelectedBg) : T.action;
  const c = st === 'selected' ? (d ? DARK.textPrimary : LIGHT.chipSelectedText) : T.onAction;
  const b = add(
    hf(`Button — ${label}`, {
      w: o.w, h: o.compact ? 40 : 48, fh: true, px: o.compact ? 20 : 28, main: 'CENTER',
      bg, border: st === 'selected' ? T.action : undefined, bw: st === 'selected' ? 2 : 1, r: 6,
    }),
    txt(label, { s: 'Semi Bold', sz: o.compact ? 14 : 15, lh: o.compact ? 20 : 22, c })
  );
  return st === 'focus' ? wrapFocus(b, T.focusRing, 10, 3) : b;
}

function chip(label, o = {}) {
  const d = (o.theme ?? 'dark') === 'dark';
  const T = d ? DARK : LIGHT;
  const st = o.state ?? 'default';
  const bg = st === 'selected' ? T.action : st === 'hover' ? T.chipHover : (d ? DARK.surface : LIGHT.chipBg);
  const border = st === 'selected' ? T.action : st === 'focus' ? T.focusRing : st === 'hover' ? T.borderStrong : T.border;
  const c = st === 'selected' ? T.onAction : T.textPrimary;
  const ch = add(
    hf(`Chip — ${label}`, {
      w: o.w, h: o.h ?? 40, fh: true, px: o.px ?? 16, main: 'CENTER', bg, border, bw: st === 'focus' ? 2 : 1, r: 6,
    }),
    txt(label, { s: st === 'selected' ? 'Semi Bold' : 'Medium', sz: o.sz ?? 14, lh: 20, c })
  );
  return st === 'focus' ? wrapFocus(ch, T.focusRing, 9, 2) : ch;
}

function link(label, o = {}) {
  const T = (o.theme ?? 'dark') === 'dark' ? DARK : LIGHT;
  const st = o.state ?? 'default';
  const t = txt(label, {
    s: 'Medium', sz: o.sz ?? 15, lh: 22, c: st === 'hover' ? T.linkHover : T.link, u: st === 'hover' || o.u,
  });
  return st === 'focus' ? add(hf('Link focus ring', { px: 6, py: 3, border: T.focusRing, bw: 2, r: 6 }), t) : t;
}

function inputBox(value, o = {}) {
  const T = (o.theme ?? 'dark') === 'dark' ? DARK : LIGHT;
  const st = o.state ?? 'default';
  const w = o.w ?? 300;
  const border = st === 'focus' ? T.focusRing : st === 'hover' ? T.borderStrong : T.border;
  const box = add(
    vf(`Input — ${o.label ?? value.slice(0, 24)}`, {
      w, h: o.h ?? 46, fh: true, px: 14, py: 12, main: o.multi ? 'MIN' : 'CENTER',
      bg: T.inputBg, border, bw: st === 'focus' ? 2 : 1, r: 6,
    }),
    txt(value, { sz: 14, lh: 20, c: (st === 'filled' || o.filled) ? T.textPrimary : T.textMuted, w: w - 28 })
  );
  return st === 'focus' ? wrapFocus(box, T.focusRing, 9, 2) : box;
}

const field = (label, val, o = {}) => add(
  vf(`Field — ${label}`, { w: o.w, gap: 8 }),
  txt(label, { s: 'Semi Bold', sz: 14, lh: 20, c: DARK.textPrimary }),
  inputBox(val, { ...o, label })
);

const imageSlots = [];
function slot(name, frameName, w, h, r = 10) {
  const rect = figma.createRectangle();
  rect.name = name;
  rect.resize(w, h);
  rect.cornerRadius = r;
  rect.fills = solid(DARK.slotFill);
  rect.strokes = solid(DARK.slotStroke);
  rect.strokeWeight = 1;
  imageSlots.push({ slot: name, frame: frameName, id: rect.id, width: w, height: h });
  return rect;
}

function desktopNav(active = '', theme = 'dark') {
  const d = theme === 'dark';
  const T = d ? DARK : LIGHT;
  const brand = add(
    hf('Brand', { gap: 10 }),
    icon(markSvg(d ? DARK.link : LIGHT.textPrimary, T.action), 'Westmere mark'),
    txt('Westmere Events Co', { s: 'Bold', sz: 18, lh: 24, ls: -0.3, c: T.textPrimary })
  );
  const links = hf('Nav links', { gap: 32 });
  for (const item of ['Experiences', 'Upcoming events', 'Weddings', 'Contact']) {
    const act = item === active;
    links.appendChild(txt(item, { s: act ? 'Semi Bold' : 'Medium', sz: 15, lh: 22, c: act ? T.link : T.textSecondary, u: act }));
  }
  const acts = add(hf('Nav actions', { gap: 14 }), themeToggle(theme, 'default'), btn('Plan your event', { theme, compact: true }));
  return add(hf('Navigation', { w: 1440, h: 80, fh: true, px: 80, main: 'SPACE_BETWEEN', bg: T.bg }), brand, links, acts);
}

function mobileNav() {
  const brand = add(
    hf('Brand', { gap: 8 }),
    icon(markSvg(DARK.link, DARK.action), 'Westmere mark'),
    txt('Westmere Events Co', { s: 'Bold', sz: 15, lh: 20, ls: -0.2, c: DARK.textPrimary })
  );
  const mBtn = add(
    hf('Menu button', { w: 38, h: 38, fh: true, main: 'CENTER', bg: DARK.surface, border: DARK.border, r: 8 }),
    icon(menuSvg(DARK.textPrimary), 'Menu icon')
  );
  return add(
    hf('Mobile Navigation', { w: 390, h: 68, fh: true, px: 24, main: 'SPACE_BETWEEN', bg: DARK.bg }),
    brand,
    add(hf('Controls', { gap: 10 }), themeToggle('dark', 'default'), mBtn)
  );
}

function desktopFooter() {
  const brand = add(
    hf('Footer brand', { gap: 10 }),
    icon(markSvg(DARK.link, DARK.action), 'Westmere mark'),
    txt('Westmere Events Co', { s: 'Bold', sz: 16, lh: 22, ls: -0.2, c: DARK.textPrimary })
  );
  const links = hf('Footer links', { gap: 28 });
  for (const l of ['Weddings', 'Upcoming events', 'Contact']) {
    links.appendChild(txt(l, { s: 'Medium', sz: 14, lh: 20, c: DARK.textSecondary }));
  }
  return add(
    vf('Footer', { w: 1440, bg: DARK.bg, px: 80, py: 40, gap: 24 }),
    div(1280),
    add(hf('Footer row', { w: 1280, main: 'SPACE_BETWEEN' }), brand, links)
  );
}

function mobileFooter() {
  const links = hf('Footer links', { gap: 20 });
  for (const l of ['Weddings', 'Upcoming events', 'Contact']) {
    links.appendChild(txt(l, { s: 'Medium', sz: 14, lh: 20, c: DARK.textSecondary }));
  }
  const brand = add(
    hf('Footer brand', { gap: 8 }),
    icon(markSvg(DARK.link, DARK.action), 'Westmere mark'),
    txt('Westmere Events Co', { s: 'Bold', sz: 15, lh: 20, ls: -0.2, c: DARK.textPrimary })
  );
  return add(
    vf('Footer', { w: 390, bg: DARK.bg, px: 24, py: 32, gap: 18 }),
    div(342),
    brand,
    links
  );
}

const page = figma.root.children[0];
await figma.setCurrentPageAsync(page);
page.name = 'Westmere Events Co — Showcase';

const UPCOMING = [
  ['Dusk Long-Table Supper', 'Candlelit seasonal dinner in the stone hall'],
  ['Walled Garden Flower Walk and Tea', 'Guided afternoon walk through the cut-flower beds and garden pavilion'],
  ['Courtyard Lanterns and Acoustic Music', 'Evening acoustic music under hanging paper lanterns'],
  ['Autumn Wreath and Table Workshop', 'Botanical arranging followed by a warm shared supper'],
];

const EXPERIENCES = [
  ['img-wedding', 'Weddings', 'Ceremonies under garden wildflowers and candlelit tables inside the old stone hall.', 'Explore weddings'],
  ['img-private', 'Private celebrations', 'Birthdays, anniversaries, and family suppers set in warm brick rooms made for lingering.', 'Plan a private evening'],
  ['img-corporate', 'Corporate evenings', 'Long communal tables in our loft dining room for unhurried conversation away from the office.', 'Enquire for your team'],
];

const GALLERY = [
  ['img-venue-hall', 'The converted stone barn at twilight'],
  ['img-gallery-lanterns', 'Paper lanterns strung along the garden trees'],
  ['img-gallery-table', 'Linen, brass cutlery, and candlelight at each setting'],
  ['img-garden-night', 'The lantern-lit path to the main doorway'],
];

// 1. HOME — DESKTOP (1440)
const homeDesktop = vf('Home — Desktop (1440)', { w: 1440, bg: DARK.bg });
const heroCopy = add(
  vf('Hero Copy', { w: 560, gap: 22 }),
  txt('Walk in curious and leave with a story only your table knows.', { s: 'Bold', sz: 46, lh: 54, ls: -1.1, w: 560 }),
  txt('Westmere Events Co hosts long candlelit dinners, walled-garden weddings, and evenings in an old stone hall where everyone feels looked after.', { sz: 18, lh: 28, c: DARK.textSecondary, w: 520 }),
  add(hf('Hero Actions', { gap: 24, pt: 6 }), btn('Plan your event'), link('Explore weddings', { u: true }))
);
const expRow = hf('Experience Columns', { w: 1280, gap: 32, cross: 'MIN' });
for (const [sl, title, desc, cta] of EXPERIENCES) {
  expRow.appendChild(
    add(
      vf(`Experience — ${title}`, { w: 405, gap: 14 }),
      slot(sl, 'Home — Desktop (1440)', 405, 270, 10),
      txt(title, { s: 'Bold', sz: 21, lh: 28, ls: -0.3, w: 405 }),
      txt(desc, { sz: 15, lh: 24, c: DARK.textSecondary, w: 405 }),
      link(cta, { u: true })
    )
  );
}
const upList = add(vf('Upcoming List', { w: 1280 }), div(1280));
for (const [t, d] of UPCOMING) {
  const askTag = add(
    hf('Ask for dates', { px: 14, py: 8, bg: DARK.surface, border: DARK.border, r: 6 }),
    txt('Ask for dates', { s: 'Medium', sz: 14, lh: 20, c: DARK.link })
  );
  add(
    upList,
    add(
      hf(`Event — ${t}`, { w: 1280, py: 22, main: 'SPACE_BETWEEN' }),
      add(
        vf('Event Text', { w: 880, gap: 6 }),
        txt(t, { s: 'Bold', sz: 20, lh: 26, ls: -0.2, w: 880 }),
        txt(d, { sz: 15, lh: 22, c: DARK.textSecondary, w: 780 })
      ),
      askTag
    ),
    div(1280)
  );
}
const galRow = hf('Gallery Strip', { w: 1280, gap: 24, cross: 'MIN' });
for (const [sl, cap] of GALLERY) {
  galRow.appendChild(
    add(
      vf(`Gallery — ${sl}`, { w: 302, gap: 10 }),
      slot(sl, 'Home — Desktop (1440)', 302, 220, 10),
      txt(cap, { sz: 14, lh: 21, c: DARK.textSecondary, w: 302 })
    )
  );
}
add(
  homeDesktop,
  desktopNav('', 'dark'),
  accentRule(1440, 2),
  add(hf('Hero Section', { w: 1440, px: 80, pt: 48, pb: 68, gap: 56, bg: DARK.bg }), heroCopy, slot('img-hero', 'Home — Desktop (1440)', 664, 442, 12)),
  add(
    vf('Experiences Section', { w: 1440, bg: DARK.band, px: 80, py: 72, gap: 36 }),
    add(
      vf('Experiences Heading', { w: 640, gap: 10 }),
      txt('Gatherings we host', { s: 'Bold', sz: 34, lh: 42, ls: -0.6 }),
      txt('Every evening is arranged around the season, the room, and the people you want beside you.', { sz: 16, lh: 25, c: DARK.textSecondary, w: 620 })
    ),
    expRow
  ),
  add(
    vf('Upcoming Events Section', { w: 1440, bg: DARK.bg, px: 80, py: 72, gap: 32 }),
    add(
      hf('Upcoming Header', { w: 1280, main: 'SPACE_BETWEEN', cross: 'MAX' }),
      txt('Upcoming events', { s: 'Bold', sz: 34, lh: 42, ls: -0.6 }),
      txt('Seasonal open-table suppers, garden walks, and workshops. Write to ask which evenings are open.', { sz: 15, lh: 24, c: DARK.textSecondary, w: 520, align: 'RIGHT' })
    ),
    upList
  ),
  add(
    vf('Venue Gallery Section', { w: 1440, bg: DARK.band, px: 80, py: 72, gap: 32 }),
    txt('Around the hall and garden', { s: 'Bold', sz: 34, lh: 42, ls: -0.6 }),
    galRow
  ),
  add(
    hf('Closing CTA', { w: 1440, bg: DARK.bg, px: 80, pt: 64, pb: 32, main: 'SPACE_BETWEEN' }),
    add(
      vf('Closing Copy', { w: 680, gap: 10 }),
      txt('Picture your table in the stone hall', { s: 'Bold', sz: 30, lh: 38, ls: -0.5 }),
      txt('Tell us what you are picturing and we will share open dates and how the rooms work.', { sz: 16, lh: 25, c: DARK.textSecondary, w: 640 })
    ),
    btn('Plan your event')
  ),
  desktopFooter()
);
page.appendChild(homeDesktop);
homeDesktop.x = 0;
homeDesktop.y = 0;

// 2. WEDDINGS EXPERIENCE — DESKTOP (1440)
const wedDesktop = vf('Weddings Experience — Desktop (1440)', { w: 1440, bg: DARK.bg });
const wedHeroL = add(
  vf('Weddings Hero Copy', { w: 520, gap: 20 }),
  txt('Weddings at Westmere', { s: 'Bold', sz: 44, lh: 52, ls: -1.0, w: 520 }),
  txt('From quiet afternoon vows in the walled garden to the last lantern burning down in the stone hall, the whole place belongs to your gathering.', { sz: 18, lh: 28, c: DARK.textSecondary, w: 500 }),
  add(hf('Weddings CTA', { pt: 6 }), btn('Enquire about your wedding'))
);
const wedGalRow = hf('Three Photos', { w: 1280, gap: 25, cross: 'MIN' });
for (const [sl, cap] of [
  ['img-venue-hall', 'The converted stone barn lit for twilight dining'],
  ['img-gallery-lanterns', 'Paper lanterns glowing in the garden at dusk'],
  ['img-gallery-table', 'Linen, brass cutlery, greenery, and candlelight'],
]) {
  wedGalRow.appendChild(
    add(
      vf(`Photo — ${sl}`, { w: 410, gap: 10 }),
      slot(sl, 'Weddings Experience — Desktop (1440)', 410, 274, 10),
      txt(cap, { sz: 14, lh: 22, c: DARK.textSecondary, w: 410 })
    )
  );
}
const incList = add(vf('Included List', { w: 820 }), div(820));
for (const [t, n] of [
  ['Exclusive use of the stone hall and walled garden', 'The ceremony lawn, dining hall, and garden paths reserved solely for your gathering.'],
  ['Long wooden tables, chairs, linen, and candlelight', 'Set ahead of arrival with hanging paper lanterns lit as dusk falls.'],
  ['On-the-day venue hosts', 'Quiet coordination with your celebrant, florist, musicians, and kitchen team.'],
  ['Indoor wet-weather ceremony option', 'The stone barn and timber loft remain ready if the weather turns.'],
  ['Garden access for photographs', 'Time along the walled flower beds and lantern-lit paths before and after supper.'],
]) {
  add(
    incList,
    add(
      vf(`Included — ${t}`, { w: 820, py: 18, gap: 4 }),
      txt(t, { s: 'Semi Bold', sz: 16, lh: 24, w: 820 }),
      txt(n, { sz: 15, lh: 22, c: DARK.textSecondary, w: 780 })
    ),
    div(820)
  );
}
add(
  wedDesktop,
  desktopNav('Weddings', 'dark'),
  accentRule(1440, 2),
  add(hf('Weddings Hero', { w: 1440, px: 80, pt: 48, pb: 68, gap: 56, bg: DARK.bg }), wedHeroL, slot('img-wedding', 'Weddings Experience — Desktop (1440)', 704, 440, 12)),
  add(
    hf('What the evening feels like', { w: 1440, bg: DARK.band, px: 80, py: 72, gap: 80, cross: 'MIN' }),
    txt('What the evening feels like', { s: 'Bold', sz: 30, lh: 38, ls: -0.5, w: 380 }),
    add(
      vf('Prose', { w: 820, gap: 20 }),
      txt('Guests arrive through the garden gate as the light softens, stepping onto gravel paths bordered with wildflowers and herbs. Chairs wait in quiet rows beneath the ceremony arch while the stone hall stays cool and quiet for dinner.', { sz: 17, lh: 28, c: DARK.textSecondary, w: 780 }),
      txt('As dusk settles, paper lanterns come on overhead and long wooden tables fill with candlelight, linen, and seasonal dishes. Nobody is hurried from one room to the next; the place shifts naturally from ceremony to supper to late-night conversation.', { sz: 17, lh: 28, c: DARK.textSecondary, w: 780 })
    )
  ),
  add(
    vf('Weddings Gallery', { w: 1440, bg: DARK.bg, px: 80, py: 72, gap: 28 }),
    txt('Spaces and details', { s: 'Bold', sz: 30, lh: 38, ls: -0.5 }),
    wedGalRow
  ),
  add(
    hf('What is included', { w: 1440, bg: DARK.band, px: 80, py: 72, gap: 80, cross: 'MIN' }),
    add(
      vf('Included Intro', { w: 380, gap: 12 }),
      txt('What is included', { s: 'Bold', sz: 30, lh: 38, ls: -0.5 }),
      txt('Every wedding booking includes the stone hall and walled garden prepared by our hosts.', { sz: 16, lh: 25, c: DARK.textSecondary, w: 360 })
    ),
    incList
  ),
  add(
    hf('Weddings Closing CTA', { w: 1440, bg: DARK.bg, px: 80, pt: 64, pb: 32, main: 'SPACE_BETWEEN' }),
    add(
      vf('Copy', { w: 680, gap: 10 }),
      txt('Tell us about the wedding you are imagining', { s: 'Bold', sz: 30, lh: 38, ls: -0.5 }),
      txt('Share your preferred season and approximate guest count. We will reply with open dates and invite you for a dusk walk-through.', { sz: 16, lh: 25, c: DARK.textSecondary, w: 640 })
    ),
    btn('Ask about wedding dates')
  ),
  desktopFooter()
);
page.appendChild(wedDesktop);
wedDesktop.x = 1560;
wedDesktop.y = 0;

// 3. CONTACT — DESKTOP (1440)
const contactDesktop = vf('Contact — Desktop (1440)', { w: 1440, bg: DARK.bg });
const conChips = add(
  hf('Topic Chips', { w: 648, gap: 10, wrap: true, cgap: 10 }),
  chip('Wedding'),
  chip('Private celebration', { state: 'selected' }),
  chip('Corporate evening'),
  chip('Upcoming events')
);
const conForm = add(
  vf('Contact Form Surface', { w: 728, bg: DARK.band, border: DARK.border, r: 12, p: 40, gap: 24 }),
  txt('Write to Westmere Events Co', { s: 'Bold', sz: 24, lh: 32, ls: -0.3 }),
  add(vf('Enquiry Topic', { w: 648, gap: 10 }), txt('What are you writing about?', { s: 'Semi Bold', sz: 14, lh: 20 }), conChips),
  add(
    hf('Name and Email', { w: 648, gap: 20, cross: 'MIN' }),
    field('Your name', 'First and last name', { w: 314 }),
    field('Email address', 'Email for our reply', { w: 314 })
  ),
  field('Your message', 'Tell us about the evening you have in mind, preferred season, or any questions about the hall.', { w: 648, h: 128, multi: true }),
  add(
    hf('Submit Row', { w: 648, gap: 20, pt: 4 }),
    btn('Send your note'),
    txt('We reply by email with open dates and visit times.', { sz: 14, lh: 20, c: DARK.textMuted, w: 380 })
  )
);
add(
  contactDesktop,
  desktopNav('Contact', 'dark'),
  accentRule(1440, 2),
  add(
    hf('Contact Split', { w: 1440, px: 80, pt: 64, pb: 72, gap: 72, cross: 'MIN', bg: DARK.bg }),
    add(
      vf('Contact Note', { w: 480, gap: 20 }),
      txt('Get in touch', { s: 'Bold', sz: 42, lh: 50, ls: -0.8, w: 480 }),
      txt('Whether you are planning a wedding, a private supper, a team evening, or asking which seasonal events have open places, write to us here. Our venue hosts read every message personally and reply by email with dates and room details.', { sz: 16, lh: 26, c: DARK.textSecondary, w: 460 }),
      txt('Visits to the stone hall and walled garden are arranged by appointment so each gathering keeps its quiet.', { sz: 15, lh: 24, c: DARK.textMuted, w: 460 }),
      add(vf('Contact Photo Wrap', { pt: 12 }), slot('img-garden-night', 'Contact — Desktop (1440)', 480, 320, 12))
    ),
    conForm
  ),
  desktopFooter()
);
page.appendChild(contactDesktop);
contactDesktop.x = 3120;
contactDesktop.y = 0;

// Compute Row 2 Y dynamically AFTER Row 1 auto-layout heights settle
const row2Y = Math.ceil(Math.max(homeDesktop.height, wedDesktop.height, contactDesktop.height)) + 160;

// 4. HOME — MOBILE (390)
// Photo sits full width directly under nav; photo + headline + subhead + CTA fit inside 844px first viewport.
const homeMobile = vf('Home — Mobile (390)', { w: 390, bg: DARK.bg });
const mobileHeroSection = add(
  vf('Mobile Hero', { w: 390, bg: DARK.bg, gap: 0 }),
  slot('img-hero', 'Home — Mobile (390)', 390, 228, 0),
  add(
    vf('Mobile Hero Copy', { w: 390, px: 24, pt: 22, pb: 32, gap: 14, bg: DARK.bg }),
    txt('Walk in curious and leave with a story only your table knows.', { s: 'Bold', sz: 28, lh: 34, ls: -0.6, w: 342 }),
    txt('Westmere Events Co hosts candlelit dinners, walled-garden weddings, and evenings in an old stone hall made for lingering.', { sz: 15, lh: 22, c: DARK.textSecondary, w: 342 }),
    add(vf('Mobile Hero CTA Wrap', { w: 342, pt: 6 }), btn('Plan your event', { w: 342 }))
  )
);
const mExp = add(
  vf('Mobile Experiences', { w: 390, bg: DARK.band, px: 24, py: 40, gap: 28 }),
  txt('Gatherings we host', { s: 'Bold', sz: 24, lh: 30, ls: -0.4, w: 342 })
);
for (const [sl, title, desc, cta] of EXPERIENCES) {
  mExp.appendChild(
    add(
      vf(`Mobile Exp — ${title}`, { w: 342, gap: 10 }),
      slot(sl, 'Home — Mobile (390)', 342, 210, 10),
      txt(title, { s: 'Bold', sz: 19, lh: 24, ls: -0.2, w: 342 }),
      txt(desc, { sz: 14, lh: 21, c: DARK.textSecondary, w: 342 }),
      link(cta, { sz: 14, u: true })
    )
  );
}
const mUp = add(
  vf('Mobile Upcoming', { w: 390, bg: DARK.bg, px: 24, py: 40, gap: 16 }),
  txt('Upcoming events', { s: 'Bold', sz: 24, lh: 30, ls: -0.4, w: 342 }),
  div(342)
);
for (const [t, d] of UPCOMING) {
  add(
    mUp,
    add(
      vf(`Mobile Event — ${t}`, { w: 342, py: 12, gap: 6 }),
      txt(t, { s: 'Bold', sz: 17, lh: 22, ls: -0.2, w: 342 }),
      txt(d, { sz: 14, lh: 20, c: DARK.textSecondary, w: 342 }),
      txt('Ask for dates', { s: 'Medium', sz: 13, lh: 18, c: DARK.link })
    ),
    div(342)
  );
}
const mGalItem = (sl, cap) => add(
  vf(`Mobile Gallery — ${sl}`, { w: 165, gap: 6 }),
  slot(sl, 'Home — Mobile (390)', 165, 124, 8),
  txt(cap, { sz: 13, lh: 18, c: DARK.textSecondary, w: 165 })
);
add(
  homeMobile,
  mobileNav(),
  accentRule(390, 2),
  mobileHeroSection,
  mExp,
  mUp,
  add(
    vf('Mobile Gallery', { w: 390, bg: DARK.band, px: 24, py: 40, gap: 16 }),
    txt('Around the hall and garden', { s: 'Bold', sz: 24, lh: 30, ls: -0.4, w: 342 }),
    add(hf('Gallery Row 1', { w: 342, gap: 12, cross: 'MIN' }), mGalItem('img-venue-hall', 'Stone barn at twilight'), mGalItem('img-gallery-lanterns', 'Garden paper lanterns')),
    add(hf('Gallery Row 2', { w: 342, gap: 12, cross: 'MIN' }), mGalItem('img-gallery-table', 'Linen and candlelight'), mGalItem('img-garden-night', 'Lantern-lit doorway path'))
  ),
  mobileFooter()
);
page.appendChild(homeMobile);
homeMobile.x = 0;
homeMobile.y = row2Y;

// 5. ENQUIRY FORM — MOBILE (390)
const enquiryMobile = vf('Enquiry Form — Mobile (390)', { w: 390, bg: DARK.bg });
const eqMonth = add(vf('Preferred Month', { w: 342, gap: 10 }), txt('Preferred month', { s: 'Semi Bold', sz: 14, lh: 20 }));
for (const rowM of [['Jan', 'Feb', 'Mar', 'Apr'], ['May', 'Jun', 'Jul', 'Aug'], ['Sep', 'Oct', 'Nov', 'Dec']]) {
  const mr = hf(`Months ${rowM[0]}-${rowM[3]}`, { w: 342, gap: 8 });
  for (const m of rowM) mr.appendChild(chip(m, { w: 79, h: 40, px: 8, state: m === 'Oct' ? 'selected' : 'default' }));
  eqMonth.appendChild(mr);
}
eqMonth.appendChild(chip('Flexible — ask for dates', { w: 342, h: 40 }));
const stepper = add(
  hf('Stepper Control', { w: 342, h: 48, fh: true, main: 'SPACE_BETWEEN', bg: DARK.inputBg, border: DARK.border, r: 6 }),
  add(hf('Decrease guests', { w: 48, h: 48, fh: true, main: 'CENTER', bg: DARK.surface, border: DARK.border, r: 6 }), txt('-', { s: 'Semi Bold', sz: 20, lh: 24 })),
  txt('60 guests', { s: 'Semi Bold', sz: 16, lh: 22 }),
  add(hf('Increase guests', { w: 48, h: 48, fh: true, main: 'CENTER', bg: DARK.surface, border: DARK.border, r: 6 }), txt('+', { s: 'Semi Bold', sz: 20, lh: 24 }))
);
add(
  enquiryMobile,
  mobileNav(),
  accentRule(390, 2),
  add(
    vf('Enquiry Body', { w: 390, px: 24, pt: 24, pb: 40, gap: 24, bg: DARK.bg }),
    add(
      vf('Enquiry Intro', { w: 342, gap: 8 }),
      txt('Plan your event', { s: 'Bold', sz: 28, lh: 34, ls: -0.5, w: 342 }),
      txt('Tell us about the gathering you have in mind. We will reply with open dates and how the rooms work.', { sz: 15, lh: 22, c: DARK.textSecondary, w: 342 })
    ),
    add(
      vf('Event Type', { w: 342, gap: 10 }),
      txt('Event type', { s: 'Semi Bold', sz: 14, lh: 20 }),
      add(hf('Event Type Chips', { w: 342, gap: 10, wrap: true, cgap: 10 }), chip('Wedding', { state: 'selected' }), chip('Private celebration'), chip('Corporate evening'))
    ),
    add(
      vf('Guest Count Stepper', { w: 342, gap: 8 }),
      txt('Expected guests', { s: 'Semi Bold', sz: 14, lh: 20 }),
      stepper,
      txt('An approximate number is completely fine.', { sz: 13, lh: 18, c: DARK.textMuted, w: 342 })
    ),
    eqMonth,
    field('Tell us about your evening', 'An autumn ceremony in the walled garden followed by a long candlelit dinner in the stone hall.', { w: 342, h: 112, multi: true, filled: true }),
    field('Full name', 'First and last name', { w: 342 }),
    field('Email address', 'Email for our reply', { w: 342 }),
    btn('Send enquiry', { w: 342 }),
    txt('No deposit or commitment at this stage — just a conversation about open dates and rooms.', { sz: 13, lh: 19, c: DARK.textMuted, w: 342 })
  ),
  mobileFooter()
);
page.appendChild(enquiryMobile);
enquiryMobile.x = 490;
enquiryMobile.y = row2Y;

// 6. CONFIRMATION — MOBILE (390)
const confirmMobile = vf('Confirmation — Mobile (390)', { w: 390, bg: DARK.bg });
const tyCard = add(
  vf('Thank-you Card', { w: 342, bg: DARK.card, border: DARK.border, r: 12, p: 24, gap: 16 }),
  add(hf('Confirmation Icon', { w: 44, h: 44, fh: true, main: 'CENTER', bg: DARK.surface, border: DARK.borderStrong, r: 22 }), icon(checkSvg(DARK.link), 'Check icon')),
  txt('Thank you — your enquiry is with us', { s: 'Bold', sz: 24, lh: 30, ls: -0.4, w: 294 }),
  txt('We have received your note about a wedding gathering in October and will read through the details carefully.', { sz: 15, lh: 23, c: DARK.textSecondary, w: 294 }),
  div(294)
);
for (const [k, v] of [['Event type', 'Wedding'], ['Guests', 'Around 60'], ['Timing', 'October — Ask for dates']]) {
  tyCard.appendChild(
    add(hf(`Summary — ${k}`, { w: 294, main: 'SPACE_BETWEEN' }), txt(k, { sz: 14, lh: 20, c: DARK.textMuted }), txt(v, { s: 'Semi Bold', sz: 14, lh: 20 }))
  );
}
const nextSec = add(vf('What happens next', { w: 342, gap: 16 }), txt('What happens next', { s: 'Bold', sz: 21, lh: 28, ls: -0.3, w: 342 }));
for (const [st, sd] of [
  ['Step 1 — We check open dates', 'Our venue hosts look over the hall and garden calendar for your preferred month.'],
  ['Step 2 — We send a personal reply', 'You will hear back by email with available dates and room notes tailored to your gathering.'],
  ['Step 3 — Walk the hall together', 'When you are ready, we arrange a quiet visit so you can see the rooms as dusk settles.'],
]) {
  nextSec.appendChild(
    add(vf(st, { w: 342, gap: 4 }), txt(st, { s: 'Semi Bold', sz: 15, lh: 22, w: 342 }), txt(sd, { sz: 14, lh: 21, c: DARK.textSecondary, w: 342 }))
  );
}
add(
  confirmMobile,
  mobileNav(),
  accentRule(390, 2),
  add(
    vf('Confirmation Body', { w: 390, px: 24, pt: 28, pb: 40, gap: 28, bg: DARK.bg }),
    tyCard,
    nextSec,
    add(vf('Confirmation Actions', { w: 342, gap: 14, cross: 'CENTER' }), btn('Return to home', { w: 342 }), link('Explore weddings', { u: true }))
  ),
  mobileFooter()
);
page.appendChild(confirmMobile);
confirmMobile.x = 980;
confirmMobile.y = row2Y;

// 7. INTERACTIVE STATES & MATCHING LIGHT THEME STRIP (1440)
const statesFrame = vf('Interactive States & Light Theme Strip', { w: 1440, bg: DARK.bg, border: DARK.border, r: 14, clip: true });

function buildStatesBand(theme) {
  const d = theme === 'dark';
  const T = d ? DARK : LIGHT;
  const band = vf(d ? 'Dark Theme States' : 'Light Theme States', { w: 1440, bg: T.bg, p: 56, gap: 32 });
  const swatches = hf('Swatches', { gap: 10 });
  for (const hexC of (d ? [DARK.bg, DARK.surface, DARK.accentBand, DARK.action, DARK.link] : [LIGHT.bg, LIGHT.band, LIGHT.accentBand, LIGHT.action, LIGHT.textPrimary])) {
    swatches.appendChild(hf(`Swatch ${hexC}`, { w: 34, h: 34, fh: true, bg: hexC, border: T.border, r: 6 }));
  }
  add(
    band,
    add(
      hf('Theme Band Header', { w: 1328, main: 'SPACE_BETWEEN' }),
      add(
        vf('Title', { gap: 4 }),
        txt(d ? 'Dark theme states' : 'Light theme states', { s: 'Bold', sz: 26, lh: 34, ls: -0.4, c: T.textPrimary }),
        txt('midnight-bloom  ·  #0A0A1F  ·  #2A1650  ·  #7B2CBF  ·  #E05297  ·  #FFC2E0', { s: 'Medium', sz: 13, lh: 20, c: T.textMuted })
      ),
      swatches
    ),
    div(1328, T.border)
  );
  const row = (label, items) => {
    const r = add(
      hf(`States — ${label}`, { w: 1328, gap: 28 }),
      add(vf('Row label', { w: 160 }), txt(label, { s: 'Semi Bold', sz: 14, lh: 20, c: T.textSecondary }))
    );
    for (const [sub, node] of items) {
      r.appendChild(add(vf(`State — ${sub}`, { gap: 8 }), txt(sub, { s: 'Medium', sz: 12, lh: 16, c: T.textMuted }), node));
    }
    return r;
  };
  add(
    band,
    row('Buttons', [['Default', btn('Plan your event', { theme })], ['Hover', btn('Plan your event', { theme, state: 'hover' })], ['Focus', btn('Plan your event', { theme, state: 'focus' })], ['Selected', btn('Plan your event', { theme, state: 'selected' })]]),
    row('Custom chips', [['Default', chip('Private celebration', { theme })], ['Hover', chip('Private celebration', { theme, state: 'hover' })], ['Focus', chip('Private celebration', { theme, state: 'focus' })], ['Selected', chip('Wedding', { theme, state: 'selected' })]]),
    row('Links', [['Default', link('Explore weddings', { theme })], ['Hover', link('Explore weddings', { theme, state: 'hover' })], ['Focus', link('Explore weddings', { theme, state: 'focus' })]]),
    row('Inputs', [['Default', inputBox('First and last name', { theme, w: 220 })], ['Hover', inputBox('First and last name', { theme, state: 'hover', w: 220 })], ['Focus', inputBox('Hannah Reid', { theme, state: 'focus', w: 220, filled: true })], ['Filled', inputBox('Hannah Reid', { theme, state: 'filled', w: 220, filled: true })]]),
    row('Theme toggle', [['Default', themeToggle(theme, 'default')], ['Hover', themeToggle(theme, 'hover')], ['Focus', themeToggle(theme, 'focus')]])
  );
  if (!d) {
    const lLinks = hf('Light Nav Links', { gap: 24 });
    for (const nm of ['Experiences', 'Upcoming events', 'Weddings', 'Contact']) {
      lLinks.appendChild(txt(nm, { s: 'Medium', sz: 14, lh: 20, c: LIGHT.textSecondary }));
    }
    const preview = add(
      vf('Light Theme Surface Preview', { w: 1328, bg: LIGHT.band, border: LIGHT.border, r: 10, p: 28, gap: 18 }),
      add(
        hf('Light Nav Preview', { w: 1272, main: 'SPACE_BETWEEN' }),
        add(
          hf('Light Brand', { gap: 10 }),
          icon(markSvg(LIGHT.textPrimary, LIGHT.action), 'Westmere mark light'),
          txt('Westmere Events Co', { s: 'Bold', sz: 18, lh: 22, ls: -0.3, c: LIGHT.textPrimary })
        ),
        lLinks,
        add(hf('Light Nav Actions', { gap: 12 }), themeToggle('light', 'default'), btn('Plan your event', { theme: 'light', compact: true }))
      ),
      div(1272, LIGHT.border),
      add(
        hf('Light Hero Mini', { w: 1272, main: 'SPACE_BETWEEN' }),
        add(
          vf('Light Copy', { w: 760, gap: 8 }),
          txt('Walk in curious and leave with a story only your table knows.', { s: 'Bold', sz: 24, lh: 32, ls: -0.4, c: LIGHT.textPrimary, w: 760 }),
          txt('Westmere Events Co hosts long candlelit dinners, walled-garden weddings, and evenings in an old stone hall where everyone feels looked after.', { sz: 15, lh: 23, c: LIGHT.textSecondary, w: 720 })
        ),
        btn('Plan your event', { theme: 'light' })
      )
    );
    add(band, div(1328, T.border), preview);
  }
  return band;
}

add(statesFrame, buildStatesBand('dark'), accentRule(1440, 4), buildStatesBand('light'));
page.appendChild(statesFrame);
statesFrame.x = 1560;
statesFrame.y = row2Y;

// Programmatic verification pass
const allTexts = page.findAll((n) => n.type === 'TEXT');
const autoResizeCounts = { HEIGHT: 0, WIDTH_AND_HEIGHT: 0, NONE: 0, TRUNCATE: 0 };
const nonInterFonts = [];
const bannedWordHits = [];
for (const t of allTexts) {
  autoResizeCounts[t.textAutoResize] = (autoResizeCounts[t.textAutoResize] || 0) + 1;
  if (t.fontName && typeof t.fontName === 'object' && t.fontName.family !== 'Inter') {
    nonInterFonts.push(t.id + ' ' + t.fontName.family);
  }
  const low = t.characters.toLowerCase();
  for (const w of ['lorem', 'placeholder', 'sample', 'demo', 'image slot', 'photo here']) {
    if (low.includes(w)) bannedWordHits.push(t.id + ': ' + w);
  }
}

const allFrames = page.findAll((n) => n.type === 'FRAME' && n.layoutMode !== 'NONE');
const clippedChildren = [];
for (const f of allFrames) {
  if (!f.clipsContent) continue;
  for (const c of f.children) {
    if (c.visible === false) continue;
    if (c.x < -1 || c.y < -1 || c.x + c.width > f.width + 1 || c.y + c.height > f.height + 1) {
      clippedChildren.push({ parent: f.id + ' ' + f.name, child: c.id + ' ' + c.name });
    }
  }
}

const siblingOverlaps = [];
for (const p of [page, ...allFrames]) {
  const kids = p.children.filter((c) => c.visible !== false);
  for (let i = 0; i < kids.length; i++) {
    for (let j = i + 1; j < kids.length; j++) {
      const a = kids[i], b = kids[j];
      const ox = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
      const oy = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
      if (ox > 1 && oy > 1) {
        siblingOverlaps.push({ parent: p.id + ' ' + p.name, a: a.name, b: b.name, overlap: Math.round(ox) + 'x' + Math.round(oy) });
      }
    }
  }
}

const topFrames = [homeDesktop, wedDesktop, contactDesktop, homeMobile, enquiryMobile, confirmMobile, statesFrame];
const mobileHeroBottomY = Math.round(mobileHeroSection.y + mobileHeroSection.height);

return {
  pageId: page.id,
  pageName: page.name,
  font: 'Inter',
  nonInterFontsCount: nonInterFonts.length,
  bannedWordHitsCount: bannedWordHits.length,
  textNodes: allTexts.length,
  autoResizeCounts,
  clippedChildrenCount: clippedChildren.length,
  clippedChildren: clippedChildren.slice(0, 10),
  siblingOverlapsCount: siblingOverlaps.length,
  siblingOverlaps: siblingOverlaps.slice(0, 10),
  mobileHeroBottomY,
  frames: topFrames.map((f) => ({
    name: f.name,
    id: f.id,
    x: Math.round(f.x),
    y: Math.round(f.y),
    width: Math.round(f.width),
    height: Math.round(f.height),
  })),
  createdNodeIds: topFrames.map((f) => f.id),
  imageSlots,
};
