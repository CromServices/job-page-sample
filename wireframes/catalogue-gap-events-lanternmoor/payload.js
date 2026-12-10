// Lanternmoor Events — Figma Plugin API build script (data-library-palette="midnight-bloom")
// Palette stops: #0A0A1F #2A1650 #7B2CBF #E05297 #FFC2E0

const DARK = {
  bg: '#0A0A1F', band: '#160D33', surface: '#2A1650', card: '#1B113B',
  slotFill: '#221242', slotStroke: '#3D216D', border: '#442577', borderStrong: '#693AA8',
  accentBand: '#7B2CBF', action: '#E05297', actionHover: '#EC6EAD', onAction: '#0A0A1F',
  focusRing: '#FFC2E0', textPrimary: '#FFF5FA', textSecondary: '#E5D2EA', textMuted: '#D5BEE0',
  link: '#FFC2E0', linkHover: '#FFF5FA', inputBg: '#130C2B', chipHover: '#3A1F6B',
};

const LIGHT = {
  bg: '#FFF7FB', band: '#F9EBF4', surface: '#F2DCEA', card: '#FFFFFF',
  border: '#C7A6CF', borderStrong: '#7B2CBF', accentBand: '#7B2CBF',
  action: '#E05297', actionHover: '#EC6EAD', onAction: '#0A0A1F', focusRing: '#7B2CBF',
  textPrimary: '#0A0A1F', textSecondary: '#2A1650', textMuted: '#4A3463',
  link: '#7B2CBF', linkHover: '#5C1D96', inputBg: '#FFFFFF',
  chipBg: '#F2DCEA', chipHover: '#E9C7DF', chipSelectedBg: '#2A1650', chipSelectedText: '#FFF7FB',
};

const hex = (h) => {
  const s = h.replace('#', '');
  return { r: parseInt(s.slice(0, 2), 16) / 255, g: parseInt(s.slice(2, 4), 16) / 255, b: parseInt(s.slice(4, 6), 16) / 255 };
};
const solid = (h, opacity = 1) => [{ type: 'SOLID', color: hex(h), opacity }];
const add = (p, ...kids) => { for (const k of kids) p.appendChild(k); return p; };

function makeBox(dir, name, o = {}) {
  const f = figma.createFrame();
  f.name = name;
  if (o.w || o.h) f.resize(o.w ?? 100, o.h ?? (dir === 'HORIZONTAL' ? 40 : 100));
  f.layoutMode = dir;
  f.primaryAxisSizingMode = dir === 'VERTICAL' ? (o.fh ? 'FIXED' : 'AUTO') : (o.w ? 'FIXED' : 'AUTO');
  f.counterAxisSizingMode = dir === 'VERTICAL' ? (o.w ? 'FIXED' : 'AUTO') : (o.fh ? 'FIXED' : 'AUTO');
  f.itemSpacing = o.gap ?? 0;
  f.paddingTop = o.pt ?? o.py ?? o.p ?? 0;
  f.paddingBottom = o.pb ?? o.py ?? o.p ?? 0;
  f.paddingLeft = o.pl ?? o.px ?? o.p ?? 0;
  f.paddingRight = o.pr ?? o.px ?? o.p ?? 0;
  f.primaryAxisAlignItems = o.main ?? 'MIN';
  f.counterAxisAlignItems = o.cross ?? (dir === 'HORIZONTAL' ? 'CENTER' : 'MIN');
  f.fills = o.bg ? solid(o.bg) : [];
  if (o.border) { f.strokes = solid(o.border); f.strokeWeight = o.bw ?? 1; f.strokeAlign = 'INSIDE'; }
  if (o.r) f.cornerRadius = o.r;
  if (o.clip !== undefined) f.clipsContent = o.clip;
  if (o.wrap) f.layoutWrap = 'WRAP';
  if (o.cgap !== undefined) f.counterAxisSpacing = o.cgap;
  return f;
}
const vf = (name, o) => makeBox('VERTICAL', name, o);
const hf = (name, o) => makeBox('HORIZONTAL', name, o);

function txt(content, o = {}) {
  const t = figma.createText();
  t.name = o.name ?? content.slice(0, 32);
  t.fontName = { family: 'Inter', style: o.s ?? 'Regular' };
  t.fontSize = o.sz ?? 16;
  t.lineHeight = { unit: 'PIXELS', value: o.lh ?? Math.round((o.sz ?? 16) * 1.5) };
  if (o.ls !== undefined) t.letterSpacing = { unit: 'PIXELS', value: o.ls };
  t.fills = solid(o.c ?? DARK.textPrimary);
  if (o.align) t.textAlignHorizontal = o.align;
  if (o.u) t.textDecoration = 'UNDERLINE';
  t.characters = content;
  if (o.w) { t.textAutoResize = 'HEIGHT'; t.resize(o.w, 20); }
  else t.textAutoResize = 'WIDTH_AND_HEIGHT';
  return t;
}

function div(w, c = DARK.border) {
  const r = figma.createRectangle();
  r.name = 'Divider';
  r.resize(w, 1);
  r.fills = solid(c);
  return r;
}

const icon = (svg, name) => { const n = figma.createNodeFromSvg(svg); n.name = name; return n; };
const sunSvg = (c) => `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="9" r="3.5" stroke="${c}" stroke-width="1.6"/><path d="M9 1.75V3.25M9 14.75V16.25M1.75 9H3.25M14.75 9H16.25M3.87 3.87L4.93 4.93M13.07 13.07L14.13 14.13M14.13 3.87L13.07 4.93M4.93 13.07L3.87 14.13" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/></svg>`;
const moonSvg = (c) => `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.7 11.4A6 6 0 0 1 6.6 3.3a6.2 6.2 0 1 0 8.1 8.1Z" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const lanternSvg = (c, f) => `<svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 2.5H13M10 2.5V5.5M6 7.5C6 6.4 7.8 5.5 10 5.5C12.2 5.5 14 6.4 14 7.5V16.5C14 17.6 12.2 18.5 10 18.5C7.8 18.5 6 17.6 6 16.5V7.5Z" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/><path d="M7 18.5L10 21.5L13 18.5" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="12" r="2.2" fill="${f}"/></svg>`;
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
    hf(`Theme toggle (${theme} ${state})`, { w: 38, h: 38, fh: true, main: 'CENTER', bg, border, bw: state === 'focus' ? 2 : 1, r: 19 }),
    icon(d ? sunSvg(ic) : moonSvg(ic), d ? 'Sun icon' : 'Moon icon')
  );
  return state === 'focus' ? wrapFocus(b, T.focusRing, 23, 3) : b;
}

function btn(label, o = {}) {
  const d = (o.theme ?? 'dark') === 'dark';
  const T = d ? DARK : LIGHT;
  const st = o.state ?? 'default';
  const bg = st === 'hover' ? T.actionHover : st === 'selected' ? (d ? DARK.surface : LIGHT.chipSelectedBg) : T.action;
  const c = st === 'selected' ? (d ? DARK.textPrimary : LIGHT.chipSelectedText) : T.onAction;
  const b = add(
    hf(`Button — ${label}`, {
      w: o.w, h: o.compact ? 38 : 48, fh: true, px: o.compact ? 18 : 26, main: 'CENTER',
      bg, border: st === 'selected' ? T.action : undefined, bw: st === 'selected' ? 2 : 1, r: 8,
    }),
    txt(label, { s: 'Semi Bold', sz: o.compact ? 14 : 15, lh: o.compact ? 20 : 22, c })
  );
  return st === 'focus' ? wrapFocus(b, T.focusRing, 11, 3) : b;
}

function chip(label, o = {}) {
  const d = (o.theme ?? 'dark') === 'dark';
  const T = d ? DARK : LIGHT;
  const st = o.state ?? 'default';
  const bg = st === 'selected' ? T.action : st === 'hover' ? T.chipHover : (d ? DARK.surface : LIGHT.chipBg);
  const border = st === 'selected' ? T.action : st === 'focus' ? T.focusRing : st === 'hover' ? T.borderStrong : T.border;
  const c = st === 'selected' ? T.onAction : T.textPrimary;
  const ch = add(
    hf(`Chip — ${label}`, { w: o.w, h: o.h ?? 40, fh: true, px: o.px ?? 16, main: 'CENTER', bg, border, bw: st === 'focus' ? 2 : 1, r: 8 }),
    txt(label, { s: st === 'selected' ? 'Semi Bold' : 'Medium', sz: o.sz ?? 14, lh: 20, c })
  );
  return st === 'focus' ? wrapFocus(ch, T.focusRing, 10, 2) : ch;
}

function link(label, o = {}) {
  const T = (o.theme ?? 'dark') === 'dark' ? DARK : LIGHT;
  const st = o.state ?? 'default';
  const t = txt(label, { s: 'Medium', sz: o.sz ?? 15, lh: 22, c: st === 'hover' ? T.linkHover : T.link, u: st === 'hover' || o.u });
  return st === 'focus' ? add(hf('Link focus ring', { px: 6, py: 3, border: T.focusRing, bw: 2, r: 6 }), t) : t;
}

function inputBox(value, o = {}) {
  const T = (o.theme ?? 'dark') === 'dark' ? DARK : LIGHT;
  const st = o.state ?? 'default';
  const w = o.w ?? 300;
  const border = st === 'focus' ? T.focusRing : st === 'hover' ? T.borderStrong : T.border;
  const box = add(
    vf(`Input — ${o.label ?? value}`, {
      w, h: o.h ?? 46, fh: true, px: 14, py: 12, main: o.multi ? 'MIN' : 'CENTER',
      bg: T.inputBg, border, bw: st === 'focus' ? 2 : 1, r: 8,
    }),
    txt(value, { sz: 14, lh: 20, c: (st === 'filled' || o.filled) ? T.textPrimary : T.textMuted, w: w - 28 })
  );
  return st === 'focus' ? wrapFocus(box, T.focusRing, 10, 2) : box;
}

const field = (label, val, o = {}) => add(
  vf(`Field — ${label}`, { w: o.w, gap: 8 }),
  txt(label, { s: 'Semi Bold', sz: 14, lh: 20, c: DARK.textPrimary }),
  inputBox(val, o)
);

const imageSlots = [];
function slot(name, frameName, w, h, r = 12) {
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
  const brand = add(hf('Brand', { gap: 10 }), icon(lanternSvg(d ? DARK.link : LIGHT.textPrimary, T.action), 'Lantern mark'), txt('Lanternmoor Events', { s: 'Semi Bold', sz: 18, lh: 24, c: T.textPrimary }));
  const links = hf('Nav links', { gap: 32 });
  for (const item of ['Experiences', 'Upcoming events', 'Weddings', 'Contact']) {
    const act = item === active;
    links.appendChild(txt(item, { s: act ? 'Semi Bold' : 'Medium', sz: 15, lh: 22, c: act ? T.link : T.textSecondary, u: act }));
  }
  const acts = add(hf('Nav actions', { gap: 14 }), themeToggle(theme, 'default'), btn('Plan your event', { theme, compact: true }));
  return add(hf('Navigation', { w: 1440, h: 80, fh: true, px: 80, main: 'SPACE_BETWEEN', bg: T.bg }), brand, links, acts);
}

function mobileNav() {
  const brand = add(hf('Brand', { gap: 8 }), icon(lanternSvg(DARK.link, DARK.action), 'Lantern mark'), txt('Lanternmoor Events', { s: 'Semi Bold', sz: 16, lh: 22, c: DARK.textPrimary }));
  const mBtn = add(hf('Menu button', { w: 38, h: 38, fh: true, main: 'CENTER', bg: DARK.surface, border: DARK.border, r: 8 }), icon(menuSvg(DARK.textPrimary), 'Menu icon'));
  return add(hf('Mobile Navigation', { w: 390, h: 68, fh: true, px: 24, main: 'SPACE_BETWEEN', bg: DARK.bg }), brand, add(hf('Controls', { gap: 10 }), themeToggle('dark', 'default'), mBtn));
}

function desktopFooter() {
  const brand = add(hf('Footer brand', { gap: 10 }), icon(lanternSvg(DARK.link, DARK.action), 'Lantern mark'), txt('Lanternmoor Events', { s: 'Semi Bold', sz: 16, lh: 22, c: DARK.textPrimary }));
  const links = hf('Footer links', { gap: 28 });
  for (const l of ['Weddings', 'Upcoming events', 'Contact']) links.appendChild(txt(l, { s: 'Medium', sz: 14, lh: 20, c: DARK.textSecondary }));
  return add(vf('Footer', { w: 1440, bg: DARK.bg, px: 80, py: 40, gap: 24 }), div(1280), add(hf('Footer row', { w: 1280, main: 'SPACE_BETWEEN' }), brand, links));
}

function mobileFooter() {
  const links = hf('Footer links', { gap: 20 });
  for (const l of ['Weddings', 'Upcoming events', 'Contact']) links.appendChild(txt(l, { s: 'Medium', sz: 14, lh: 20, c: DARK.textSecondary }));
  return add(vf('Footer', { w: 390, bg: DARK.bg, px: 24, py: 32, gap: 18 }), div(342), txt('Lanternmoor Events', { s: 'Semi Bold', sz: 16, lh: 22 }), links);
}

await Promise.all([
  figma.loadFontAsync({ family: 'Inter', style: 'Regular' }),
  figma.loadFontAsync({ family: 'Inter', style: 'Medium' }),
  figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' }),
  figma.loadFontAsync({ family: 'Inter', style: 'Bold' }),
]);

const page = figma.root.children[0];
await figma.setCurrentPageAsync(page);
page.name = 'Lanternmoor Events — Showcase';

const UPCOMING = [
  ['Dusk Long-Table Supper', 'Candlelit seasonal dinner in the stone hall'],
  ['Walled Garden Flower Walk and Tea', 'Guided afternoon walk through the cut-flower beds and garden pavilion'],
  ['Lantern Walk and Courtyard Music', 'Evening acoustic music under hanging paper lanterns'],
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
  txt('Walk in curious and leave with a story only your table knows.', { s: 'Bold', sz: 46, lh: 54, ls: -0.8, w: 560 }),
  txt('Lanternmoor is a stone hall and walled garden set aside for long candlelit dinners, unhurried weddings, and evenings where everyone feels looked after.', { sz: 18, lh: 28, c: DARK.textSecondary, w: 520 }),
  add(hf('Hero Actions', { gap: 24, pt: 6 }), btn('Plan your event'), link('Explore weddings', { u: true }))
);
const expRow = hf('Experience Columns', { w: 1280, gap: 32, cross: 'MIN' });
for (const [sl, title, desc, cta] of EXPERIENCES) {
  expRow.appendChild(add(vf(`Experience — ${title}`, { w: 405, gap: 14 }), slot(sl, 'Home — Desktop (1440)', 405, 270, 10), txt(title, { s: 'Semi Bold', sz: 20, lh: 28, w: 405 }), txt(desc, { sz: 15, lh: 24, c: DARK.textSecondary, w: 405 }), link(cta, { u: true })));
}
const upList = add(vf('Upcoming List', { w: 1280 }), div(1280));
for (const [t, d] of UPCOMING) {
  const pill = add(hf('Ask for dates', { px: 14, py: 7, bg: DARK.surface, border: DARK.border, r: 6 }), txt('Ask for dates', { s: 'Medium', sz: 14, lh: 20, c: DARK.link }));
  add(upList, add(hf(`Event — ${t}`, { w: 1280, py: 22, main: 'SPACE_BETWEEN' }), add(vf('Event Text', { w: 880, gap: 4 }), txt(t, { s: 'Semi Bold', sz: 19, lh: 26 }), txt(d, { sz: 15, lh: 22, c: DARK.textSecondary, w: 780 })), pill), div(1280));
}
const galRow = hf('Gallery Strip', { w: 1280, gap: 24, cross: 'MIN' });
for (const [sl, cap] of GALLERY) {
  galRow.appendChild(add(vf(`Gallery — ${sl}`, { w: 302, gap: 10 }), slot(sl, 'Home — Desktop (1440)', 302, 220, 10), txt(cap, { sz: 14, lh: 21, c: DARK.textSecondary, w: 302 })));
}
add(
  homeDesktop,
  desktopNav('', 'dark'),
  div(1440, DARK.surface),
  add(hf('Hero Section', { w: 1440, px: 80, pt: 52, pb: 72, gap: 56, bg: DARK.bg }), heroCopy, slot('img-hero', 'Home — Desktop (1440)', 664, 442, 12)),
  add(vf('Experiences Section', { w: 1440, bg: DARK.band, px: 80, py: 72, gap: 36 }), add(vf('Experiences Heading', { w: 640, gap: 10 }), txt('Gatherings we host', { s: 'Semi Bold', sz: 32, lh: 40, ls: -0.4 }), txt('Every evening is arranged around the season, the room, and the people you want beside you.', { sz: 16, lh: 25, c: DARK.textSecondary, w: 620 })), expRow),
  add(vf('Upcoming Events Section', { w: 1440, bg: DARK.bg, px: 80, py: 72, gap: 32 }), add(hf('Upcoming Header', { w: 1280, main: 'SPACE_BETWEEN', cross: 'MAX' }), txt('Upcoming events', { s: 'Semi Bold', sz: 32, lh: 40, ls: -0.4 }), txt('Seasonal open-table suppers, garden walks, and workshops. Write to ask which evenings are open.', { sz: 15, lh: 24, c: DARK.textSecondary, w: 520, align: 'RIGHT' })), upList),
  add(vf('Venue Gallery Section', { w: 1440, bg: DARK.band, px: 80, py: 72, gap: 32 }), txt('Around the hall and garden', { s: 'Semi Bold', sz: 32, lh: 40, ls: -0.4 }), galRow),
  add(hf('Closing CTA', { w: 1440, bg: DARK.bg, px: 80, pt: 64, pb: 32, main: 'SPACE_BETWEEN' }), add(vf('Closing Copy', { w: 680, gap: 10 }), txt('Ready to talk through an evening?', { s: 'Semi Bold', sz: 28, lh: 36 }), txt('Tell us what you are picturing and we will share open dates and how the rooms work.', { sz: 16, lh: 25, c: DARK.textSecondary, w: 640 })), btn('Plan your event')),
  desktopFooter()
);
page.appendChild(homeDesktop);
homeDesktop.x = 0; homeDesktop.y = 0;

// 2. WEDDINGS EXPERIENCE — DESKTOP (1440)
const wedDesktop = vf('Weddings Experience — Desktop (1440)', { w: 1440, bg: DARK.bg });
const wedHeroL = add(
  vf('Weddings Hero Copy', { w: 520, gap: 20 }),
  txt('Weddings at Lanternmoor', { s: 'Bold', sz: 44, lh: 52, ls: -0.7, w: 520 }),
  txt('From quiet afternoon vows in the walled garden to the last lantern burning down in the stone hall, the whole place belongs to your gathering.', { sz: 18, lh: 28, c: DARK.textSecondary, w: 500 }),
  add(hf('Weddings CTA', { pt: 6 }), btn('Enquire about your wedding'))
);
const wedGalRow = hf('Three Photos', { w: 1280, gap: 25, cross: 'MIN' });
for (const [sl, cap] of [
  ['img-venue-hall', 'The converted stone barn lit for twilight dining'],
  ['img-gallery-lanterns', 'Paper lanterns glowing in the garden at dusk'],
  ['img-gallery-table', 'Linen, brass cutlery, greenery, and candlelight'],
]) {
  wedGalRow.appendChild(add(vf(`Photo — ${sl}`, { w: 410, gap: 10 }), slot(sl, 'Weddings Experience — Desktop (1440)', 410, 274, 10), txt(cap, { sz: 14, lh: 22, c: DARK.textSecondary, w: 410 })));
}
const incList = add(vf('Included List', { w: 820 }), div(820));
for (const [t, n] of [
  ['Exclusive use of the stone hall and walled garden', 'The ceremony lawn, dining hall, and garden paths reserved solely for your gathering.'],
  ['Long wooden tables, chairs, linen, and candlelight', 'Set ahead of arrival with hanging paper lanterns lit as dusk falls.'],
  ['On-the-day venue hosts', 'Quiet coordination with your celebrant, florist, musicians, and kitchen team.'],
  ['Indoor wet-weather ceremony option', 'The stone barn and timber loft remain ready if the weather turns.'],
  ['Garden access for photographs', 'Time along the walled flower beds and lantern-lit paths before and after supper.'],
]) {
  add(incList, add(vf(`Included — ${t}`, { w: 820, py: 18, gap: 4 }), txt(t, { s: 'Semi Bold', sz: 16, lh: 24, w: 820 }), txt(n, { sz: 15, lh: 22, c: DARK.textSecondary, w: 780 })), div(820));
}
add(
  wedDesktop,
  desktopNav('Weddings', 'dark'),
  div(1440, DARK.surface),
  add(hf('Weddings Hero', { w: 1440, px: 80, pt: 52, pb: 68, gap: 56, bg: DARK.bg }), wedHeroL, slot('img-wedding', 'Weddings Experience — Desktop (1440)', 704, 440, 12)),
  add(hf('What the evening feels like', { w: 1440, bg: DARK.band, px: 80, py: 72, gap: 80, cross: 'MIN' }),
    txt('What the evening feels like', { s: 'Semi Bold', sz: 28, lh: 36, w: 380 }),
    add(vf('Prose', { w: 820, gap: 20 }),
      txt('Guests arrive through the garden gate as the light softens, stepping onto gravel paths bordered with wildflowers and herbs. Chairs wait in quiet rows beneath the ceremony arch while the stone hall stays cool and quiet for dinner.', { sz: 17, lh: 28, c: DARK.textSecondary, w: 780 }),
      txt('As dusk settles, paper lanterns come on overhead and long wooden tables fill with candlelight, linen, and seasonal dishes. Nobody is hurried from one room to the next; the place shifts naturally from ceremony to supper to late-night conversation.', { sz: 17, lh: 28, c: DARK.textSecondary, w: 780 })
    )
  ),
  add(vf('Weddings Gallery', { w: 1440, bg: DARK.bg, px: 80, py: 72, gap: 28 }), txt('Spaces and details', { s: 'Semi Bold', sz: 28, lh: 36 }), wedGalRow),
  add(hf('What is included', { w: 1440, bg: DARK.band, px: 80, py: 72, gap: 80, cross: 'MIN' }),
    add(vf('Included Intro', { w: 380, gap: 12 }), txt('What is included', { s: 'Semi Bold', sz: 28, lh: 36 }), txt('Every wedding booking includes the stone hall and walled garden prepared by our hosts.', { sz: 16, lh: 25, c: DARK.textSecondary, w: 360 })),
    incList
  ),
  add(hf('Weddings Closing CTA', { w: 1440, bg: DARK.bg, px: 80, pt: 64, pb: 32, main: 'SPACE_BETWEEN' }),
    add(vf('Copy', { w: 680, gap: 10 }), txt('Tell us about the wedding you are imagining', { s: 'Semi Bold', sz: 28, lh: 36 }), txt('Share your preferred season and approximate guest count. We will reply with open dates and invite you for a dusk walk-through.', { sz: 16, lh: 25, c: DARK.textSecondary, w: 640 })),
    btn('Plan your wedding')
  ),
  desktopFooter()
);
page.appendChild(wedDesktop);
wedDesktop.x = 1560; wedDesktop.y = 0;

// 3. CONTACT — DESKTOP (1440)
const contactDesktop = vf('Contact — Desktop (1440)', { w: 1440, bg: DARK.bg });
const conChips = add(hf('Topic Chips', { w: 648, gap: 10, wrap: true, cgap: 10 }), chip('Wedding'), chip('Private celebration', { state: 'selected' }), chip('Corporate evening'), chip('Upcoming events'));
const conForm = add(
  vf('Contact Form Surface', { w: 728, bg: DARK.band, border: DARK.border, r: 14, p: 40, gap: 24 }),
  txt('Write to Lanternmoor', { s: 'Semi Bold', sz: 22, lh: 30 }),
  add(vf('Enquiry Topic', { w: 648, gap: 10 }), txt('What are you writing about?', { s: 'Semi Bold', sz: 14, lh: 20 }), conChips),
  add(hf('Name and Email', { w: 648, gap: 20, cross: 'MIN' }), field('Your name', 'Clara Bennett', { w: 314, filled: true }), field('Email address', 'clara@example.com', { w: 314, filled: true })),
  field('Your message', 'We would love to ask about open evenings in autumn for a private family dinner.', { w: 648, h: 128, multi: true, filled: true }),
  add(hf('Submit Row', { w: 648, gap: 20, pt: 4 }), btn('Send message'), txt('We reply by email with available dates and visit times.', { sz: 14, lh: 20, c: DARK.textMuted, w: 380 }))
);
add(
  contactDesktop,
  desktopNav('Contact', 'dark'),
  div(1440, DARK.surface),
  add(hf('Contact Split', { w: 1440, px: 80, pt: 64, pb: 72, gap: 72, cross: 'MIN', bg: DARK.bg }),
    add(vf('Contact Note', { w: 480, gap: 20 }),
      txt('Get in touch', { s: 'Bold', sz: 42, lh: 50, ls: -0.6, w: 480 }),
      txt('Whether you are planning a wedding, a private supper, a team evening, or asking which seasonal events have open places, write to us here. Our venue hosts read every message personally and reply by email with dates and room details.', { sz: 16, lh: 26, c: DARK.textSecondary, w: 460 }),
      txt('Visits to the stone hall and walled garden are arranged by appointment so each gathering keeps its quiet.', { sz: 15, lh: 24, c: DARK.textMuted, w: 460 }),
      add(vf('Contact Photo Wrap', { pt: 12 }), slot('img-garden-night', 'Contact — Desktop (1440)', 480, 320, 12))
    ),
    conForm
  ),
  desktopFooter()
);
page.appendChild(contactDesktop);
contactDesktop.x = 3120; contactDesktop.y = 0;

const row2Y = Math.max(homeDesktop.height, wedDesktop.height, contactDesktop.height) + 160;

// 4. HOME — MOBILE (390)
const homeMobile = vf('Home — Mobile (390)', { w: 390, bg: DARK.bg });
const mExp = add(vf('Mobile Experiences', { w: 390, bg: DARK.band, px: 24, py: 40, gap: 28 }), txt('Gatherings we host', { s: 'Semi Bold', sz: 24, lh: 30, w: 342 }));
for (const [sl, title, desc, cta] of EXPERIENCES) {
  mExp.appendChild(add(vf(`Mobile Exp — ${title}`, { w: 342, gap: 10 }), slot(sl, 'Home — Mobile (390)', 342, 210, 10), txt(title, { s: 'Semi Bold', sz: 18, lh: 24, w: 342 }), txt(desc, { sz: 14, lh: 21, c: DARK.textSecondary, w: 342 }), link(cta, { sz: 14, u: true })));
}
const mUp = add(vf('Mobile Upcoming', { w: 390, bg: DARK.bg, px: 24, py: 40, gap: 16 }), txt('Upcoming events', { s: 'Semi Bold', sz: 24, lh: 30, w: 342 }), div(342));
for (const [t, d] of UPCOMING) {
  add(mUp, add(vf(`Mobile Event — ${t}`, { w: 342, py: 12, gap: 6 }), txt(t, { s: 'Semi Bold', sz: 16, lh: 22, w: 342 }), txt(d, { sz: 14, lh: 20, c: DARK.textSecondary, w: 342 }), txt('Ask for dates', { s: 'Medium', sz: 13, lh: 18, c: DARK.link })), div(342));
}
add(
  homeMobile,
  mobileNav(),
  div(390, DARK.surface),
  add(vf('Mobile Hero', { w: 390, px: 24, pt: 24, pb: 36, gap: 18, bg: DARK.bg }),
    txt('Walk in curious and leave with a story only your table knows.', { s: 'Bold', sz: 30, lh: 36, ls: -0.5, w: 342 }),
    txt('A stone hall and walled garden made for candlelit dinners, unhurried weddings, and evenings where everyone feels looked after.', { sz: 15, lh: 23, c: DARK.textSecondary, w: 342 }),
    btn('Plan your event', { w: 342 }),
    slot('img-hero', 'Home — Mobile (390)', 342, 228, 10)
  ),
  mExp,
  mUp,
  add(vf('Mobile Gallery', { w: 390, bg: DARK.band, px: 24, py: 40, gap: 16 }),
    txt('Around the hall and garden', { s: 'Semi Bold', sz: 24, lh: 30, w: 342 }),
    add(hf('Gallery Row 1', { w: 342, gap: 12 }), slot('img-venue-hall', 'Home — Mobile (390)', 165, 124, 8), slot('img-gallery-lanterns', 'Home — Mobile (390)', 165, 124, 8)),
    add(hf('Gallery Row 2', { w: 342, gap: 12 }), slot('img-gallery-table', 'Home — Mobile (390)', 165, 124, 8), slot('img-garden-night', 'Home — Mobile (390)', 165, 124, 8))
  ),
  mobileFooter()
);
page.appendChild(homeMobile);
homeMobile.x = 0; homeMobile.y = row2Y;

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
  hf('Stepper Control', { w: 342, h: 48, fh: true, main: 'SPACE_BETWEEN', bg: DARK.inputBg, border: DARK.border, r: 8 }),
  add(hf('Decrease guests', { w: 48, h: 48, fh: true, main: 'CENTER', bg: DARK.surface, border: DARK.border, r: 8 }), txt('-', { s: 'Semi Bold', sz: 20, lh: 24 })),
  txt('60 guests', { s: 'Semi Bold', sz: 16, lh: 22 }),
  add(hf('Increase guests', { w: 48, h: 48, fh: true, main: 'CENTER', bg: DARK.surface, border: DARK.border, r: 8 }), txt('+', { s: 'Semi Bold', sz: 20, lh: 24 }))
);
add(
  enquiryMobile,
  mobileNav(),
  div(390, DARK.surface),
  add(vf('Enquiry Body', { w: 390, px: 24, pt: 24, pb: 40, gap: 24, bg: DARK.bg }),
    add(vf('Enquiry Intro', { w: 342, gap: 8 }), txt('Plan your event', { s: 'Bold', sz: 28, lh: 34, w: 342 }), txt('Tell us about the gathering you have in mind. We will reply with open dates and how the rooms work.', { sz: 15, lh: 22, c: DARK.textSecondary, w: 342 })),
    add(vf('Event Type', { w: 342, gap: 10 }), txt('Event type', { s: 'Semi Bold', sz: 14, lh: 20 }), add(hf('Event Type Chips', { w: 342, gap: 10, wrap: true, cgap: 10 }), chip('Wedding', { state: 'selected' }), chip('Private celebration'), chip('Corporate evening'))),
    add(vf('Guest Count Stepper', { w: 342, gap: 8 }), txt('Expected guests', { s: 'Semi Bold', sz: 14, lh: 20 }), stepper, txt('An approximate number is completely fine.', { sz: 13, lh: 18, c: DARK.textMuted, w: 342 })),
    eqMonth,
    field('Tell us about your evening', 'An autumn ceremony in the walled garden followed by a long candlelit dinner in the stone hall.', { w: 342, h: 96, multi: true, filled: true }),
    field('Full name', 'Clara Bennett', { w: 342, filled: true }),
    field('Email address', 'clara@example.com', { w: 342, filled: true }),
    btn('Send enquiry', { w: 342 }),
    txt('No deposit or commitment at this stage — just a conversation about open dates and rooms.', { sz: 13, lh: 19, c: DARK.textMuted, w: 342 })
  ),
  mobileFooter()
);
page.appendChild(enquiryMobile);
enquiryMobile.x = 490; enquiryMobile.y = row2Y;

// 6. CONFIRMATION — MOBILE (390)
const confirmMobile = vf('Confirmation — Mobile (390)', { w: 390, bg: DARK.bg });
const tyCard = add(
  vf('Thank-you Card', { w: 342, bg: DARK.card, border: DARK.border, r: 14, p: 24, gap: 16 }),
  add(hf('Confirmation Icon', { w: 44, h: 44, fh: true, main: 'CENTER', bg: DARK.surface, border: DARK.borderStrong, r: 22 }), icon(checkSvg(DARK.link), 'Check icon')),
  txt('Thank you — your enquiry is with us', { s: 'Bold', sz: 24, lh: 30, w: 294 }),
  txt('We have received your note about a wedding gathering in October and will read through the details carefully.', { sz: 15, lh: 23, c: DARK.textSecondary, w: 294 }),
  div(294)
);
for (const [k, v] of [['Gathering', 'Wedding'], ['Guests', 'Around 60'], ['Timing', 'October — Ask for dates']]) {
  tyCard.appendChild(add(hf(`Summary — ${k}`, { w: 294, main: 'SPACE_BETWEEN' }), txt(k, { sz: 14, lh: 20, c: DARK.textMuted }), txt(v, { s: 'Semi Bold', sz: 14, lh: 20 })));
}
const nextSec = add(vf('What happens next', { w: 342, gap: 16 }), txt('What happens next', { s: 'Semi Bold', sz: 20, lh: 26, w: 342 }));
for (const [st, sd] of [
  ['1. We check open dates', 'Our venue hosts look over the hall and garden calendar for your preferred month.'],
  ['2. We send a personal reply', 'You will hear back by email with available dates and room notes tailored to your gathering.'],
  ['3. Walk the hall together', 'When you are ready, we arrange a quiet visit so you can see the rooms as dusk settles.'],
]) {
  nextSec.appendChild(add(vf(st, { w: 342, gap: 4 }), txt(st, { s: 'Semi Bold', sz: 15, lh: 22, w: 342 }), txt(sd, { sz: 14, lh: 21, c: DARK.textSecondary, w: 342 })));
}
add(
  confirmMobile,
  mobileNav(),
  div(390, DARK.surface),
  add(vf('Confirmation Body', { w: 390, px: 24, pt: 28, pb: 40, gap: 28, bg: DARK.bg }), tyCard, nextSec, add(vf('Confirmation Actions', { w: 342, gap: 14, cross: 'CENTER' }), btn('Return to home', { w: 342 }), link('Explore weddings', { u: true }))),
  mobileFooter()
);
page.appendChild(confirmMobile);
confirmMobile.x = 980; confirmMobile.y = row2Y;

// 7. INTERACTIVE STATES & MATCHING LIGHT THEME STRIP (1440)
const statesFrame = vf('Interactive States & Light Theme Strip', { w: 1440, bg: DARK.bg, border: DARK.border, r: 16, clip: true });

function buildStatesBand(theme) {
  const d = theme === 'dark';
  const T = d ? DARK : LIGHT;
  const band = vf(d ? 'Dark Theme States' : 'Light Theme States', { w: 1440, bg: T.bg, p: 56, gap: 32 });
  const swatches = hf('Swatches', { gap: 10 });
  for (const hexC of (d ? [DARK.bg, DARK.surface, DARK.accentBand, DARK.action, DARK.link] : [LIGHT.bg, LIGHT.band, LIGHT.accentBand, LIGHT.action, LIGHT.textPrimary])) {
    swatches.appendChild(hf(`Swatch ${hexC}`, { w: 34, h: 34, fh: true, bg: hexC, border: T.border, r: 8 }));
  }
  add(band,
    add(hf('Theme Band Header', { w: 1328, main: 'SPACE_BETWEEN' }),
      add(vf('Title', { gap: 4 }), txt(d ? 'Dark theme states' : 'Light theme states', { s: 'Bold', sz: 24, lh: 32, c: T.textPrimary }), txt('#0A0A1F  ·  #2A1650  ·  #7B2CBF  ·  #E05297  ·  #FFC2E0', { s: 'Medium', sz: 13, lh: 20, c: T.textMuted })),
      swatches
    ),
    div(1328, T.border)
  );
  const row = (label, items) => {
    const r = add(hf(`States — ${label}`, { w: 1328, gap: 28 }), add(vf('Row label', { w: 160 }), txt(label, { s: 'Semi Bold', sz: 14, lh: 20, c: T.textSecondary })));
    for (const [sub, node] of items) r.appendChild(add(vf(`State — ${sub}`, { gap: 8 }), txt(sub, { s: 'Medium', sz: 12, lh: 16, c: T.textMuted }), node));
    return r;
  };
  add(band,
    row('Buttons', [['Default', btn('Plan your event', { theme })], ['Hover', btn('Plan your event', { theme, state: 'hover' })], ['Focus', btn('Plan your event', { theme, state: 'focus' })], ['Selected', btn('Plan your event', { theme, state: 'selected' })]]),
    row('Custom chips', [['Default', chip('Private celebration', { theme })], ['Hover', chip('Private celebration', { theme, state: 'hover' })], ['Focus', chip('Private celebration', { theme, state: 'focus' })], ['Selected', chip('Wedding', { theme, state: 'selected' })]]),
    row('Links', [['Default', link('Explore weddings', { theme })], ['Hover', link('Explore weddings', { theme, state: 'hover' })], ['Focus', link('Explore weddings', { theme, state: 'focus' })]]),
    row('Inputs', [['Default', inputBox('Your name', { theme, w: 220 })], ['Hover', inputBox('Your name', { theme, state: 'hover', w: 220 })], ['Focus', inputBox('Clara Bennett', { theme, state: 'focus', w: 220, filled: true })], ['Filled', inputBox('Clara Bennett', { theme, state: 'filled', w: 220, filled: true })]]),
    row('Theme toggle', [['Default', themeToggle(theme, 'default')], ['Hover', themeToggle(theme, 'hover')], ['Focus', themeToggle(theme, 'focus')]])
  );
  if (!d) {
    const lLinks = hf('Light Nav Links', { gap: 24 });
    for (const nm of ['Experiences', 'Upcoming events', 'Weddings', 'Contact']) lLinks.appendChild(txt(nm, { s: 'Medium', sz: 14, lh: 20, c: LIGHT.textSecondary }));
    const preview = add(
      vf('Light Theme Surface Preview', { w: 1328, bg: LIGHT.band, border: LIGHT.border, r: 12, p: 28, gap: 18 }),
      add(hf('Light Nav Preview', { w: 1272, main: 'SPACE_BETWEEN' }),
        add(hf('Light Brand', { gap: 10 }), icon(lanternSvg(LIGHT.textPrimary, LIGHT.action), 'Lantern mark light'), txt('Lanternmoor Events', { s: 'Semi Bold', sz: 17, lh: 22, c: LIGHT.textPrimary })),
        lLinks,
        add(hf('Light Nav Actions', { gap: 12 }), themeToggle('light', 'default'), btn('Plan your event', { theme: 'light', compact: true }))
      ),
      div(1272, LIGHT.border),
      add(hf('Light Hero Mini', { w: 1272, main: 'SPACE_BETWEEN' }),
        add(vf('Light Copy', { w: 760, gap: 8 }),
          txt('Walk in curious and leave with a story only your table knows.', { s: 'Bold', sz: 24, lh: 32, c: LIGHT.textPrimary, w: 760 }),
          txt('Lanternmoor is a stone hall and walled garden set aside for long candlelit dinners, unhurried weddings, and evenings where everyone feels looked after.', { sz: 15, lh: 23, c: LIGHT.textSecondary, w: 720 })
        ),
        btn('Plan your event', { theme: 'light' })
      )
    );
    add(band, div(1328, T.border), preview);
  }
  return band;
}

add(statesFrame, buildStatesBand('dark'), div(1440, DARK.accentBand), buildStatesBand('light'));
page.appendChild(statesFrame);
statesFrame.x = 1560; statesFrame.y = row2Y;

return {
  pageId: page.id,
  pageName: page.name,
  frames: [homeDesktop, homeMobile, wedDesktop, enquiryMobile, confirmMobile, contactDesktop, statesFrame].map((f) => ({
    name: f.name, id: f.id, width: f.width, height: f.height,
  })),
  imageSlots,
};
