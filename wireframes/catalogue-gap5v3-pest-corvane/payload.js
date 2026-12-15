// Corvane Pest Control — Figma Plugin API Payload (Deep Ocean palette, Inter font)
// Built for use_figma MCP execution. Returns created frame IDs and image slot node IDs.

const C = {
  ICE:   { r: 0.878, g: 0.969, b: 1.000 }, // #E0F7FF
  SKY:   { r: 0.498, g: 0.831, b: 0.961 }, // #7FD4F5
  MID:   { r: 0.165, g: 0.561, b: 0.847 }, // #2A8FD8
  ROYAL: { r: 0.078, g: 0.275, b: 0.627 }, // #1446A0
  NAVY:  { r: 0.039, g: 0.102, b: 0.290 }, // #0A1A4A
  WHITE: { r: 1.000, g: 1.000, b: 1.000 }, // #FFFFFF
  DARK:  { r: 0.039, g: 0.039, b: 0.039 }, // #0A0A0A
};

const solid = (color, opacity = 1) => [{ type: 'SOLID', color, opacity }];

await Promise.all([
  figma.loadFontAsync({ family: 'Inter', style: 'Regular' }),
  figma.loadFontAsync({ family: 'Inter', style: 'Medium' }),
  figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' }),
  figma.loadFontAsync({ family: 'Inter', style: 'Bold' }),
  figma.loadFontAsync({ family: 'Inter', style: 'Extra Bold' }),
]);

const page = figma.currentPage;
page.name = 'Corvane Pest Control — Wireframes';

const createdNodeIds = [];
const imageSlots = {};

function makeText(parent, str, opts = {}) {
  const {
    size = 18,
    weight = 'Regular',
    color = C.NAVY,
    width = null,
    lineHeight = null,
    letterSpacing = null,
    align = 'LEFT',
    name = null,
  } = opts;
  const t = figma.createText();
  t.fontName = { family: 'Inter', style: weight };
  t.fontSize = size;
  t.characters = str;
  t.fills = solid(color);
  t.textAlignHorizontal = align;
  if (lineHeight) t.lineHeight = { unit: 'PIXELS', value: lineHeight };
  if (letterSpacing !== null) t.letterSpacing = { unit: 'PIXELS', value: letterSpacing };
  if (name) t.name = name;
  if (parent) parent.appendChild(t);
  if (width) {
    t.resize(width, 20);
    t.textAutoResize = 'HEIGHT';
  } else {
    t.textAutoResize = 'WIDTH_AND_HEIGHT';
  }
  return t;
}

function makeAutoFrame(parent, opts = {}) {
  const {
    name = 'Frame',
    dir = 'VERTICAL',
    bg = null,
    padT = 0, padR = 0, padB = 0, padL = 0,
    gap = 0,
    width = null,
    height = null,
    primaryAlign = 'MIN',
    counterAlign = 'MIN',
    stroke = null,
    strokeWeight = 2,
    clips = false,
  } = opts;
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  f.paddingTop = padT;
  f.paddingRight = padR;
  f.paddingBottom = padB;
  f.paddingLeft = padL;
  f.itemSpacing = gap;
  f.primaryAxisAlignItems = primaryAlign;
  f.counterAxisAlignItems = counterAlign;
  f.primaryAxisSizingMode = height ? 'FIXED' : 'AUTO';
  f.counterAxisSizingMode = width ? 'FIXED' : 'AUTO';
  f.fills = bg ? solid(bg) : [];
  f.clipsContent = clips;
  f.cornerRadius = 0;
  if (stroke) {
    f.strokes = solid(stroke);
    f.strokeWeight = strokeWeight;
    f.strokeAlign = 'INSIDE';
  }
  if (width || height) {
    f.resize(width || 100, height || 100);
  }
  if (parent) parent.appendChild(f);
  return f;
}

function makeRect(parent, name, w, h, bg, opts = {}) {
  const r = figma.createRectangle();
  r.name = name;
  r.resize(w, h);
  r.fills = bg ? solid(bg, opts.opacity ?? 1) : [];
  r.cornerRadius = 0;
  if (opts.stroke) {
    r.strokes = solid(opts.stroke);
    r.strokeWeight = opts.strokeWeight || 2;
    r.strokeAlign = opts.strokeAlign || 'INSIDE';
  }
  if (parent) parent.appendChild(r);
  return r;
}

function makeButton(parent, label, variant = 'primary', width = null) {
  const isPrimary = variant === 'primary';
  const isOutlineDark = variant === 'outline-light';
  const isOutlineNavy = variant === 'outline-navy';
  const bg = isPrimary ? C.SKY : null;
  const stroke = isOutlineDark ? C.ICE : (isOutlineNavy ? C.NAVY : null);
  const textCol = isOutlineDark ? C.ICE : C.NAVY;
  const btn = makeAutoFrame(parent, {
    name: `Button / ${label}`,
    dir: 'HORIZONTAL',
    bg,
    padT: 0, padB: 0, padL: 24, padR: 24,
    height: 56,
    width,
    primaryAlign: 'CENTER',
    counterAlign: 'CENTER',
    stroke,
    strokeWeight: 2,
  });
  makeText(btn, label, { size: 17, weight: 'Bold', color: textCol });
  return btn;
}

function makeCorrugatedEdge(parent, width) {
  const strip = makeAutoFrame(parent, {
    name: 'Corrugated Steel Edge',
    dir: 'HORIZONTAL',
    bg: C.NAVY,
    width,
    height: 6,
    gap: 4,
    clips: true,
  });
  const count = Math.ceil(width / 8);
  for (let i = 0; i < count; i++) {
    makeRect(strip, 'Rib', 4, 6, C.SKY);
  }
  return strip;
}

function makeChalkLine(parent, width, color) {
  const wrap = makeAutoFrame(parent, {
    name: 'Chalk Divider',
    dir: 'HORIZONTAL',
    width,
    height: 4,
    gap: 6,
    clips: true,
  });
  const segs = [120, 48, 220, 32, 180, 64, 240, 28, 160, 80, 190];
  let used = 0;
  let idx = 0;
  while (used < width) {
    const w = segs[idx % segs.length];
    makeRect(wrap, 'Chalk', Math.min(w, width - used), 3, color);
    used += w + 6;
    idx++;
  }
  return wrap;
}

function addPunchHole(sheetFrame, holeColor) {
  const hole = figma.createEllipse();
  hole.name = 'Punched Corner';
  hole.resize(24, 24);
  hole.fills = solid(holeColor);
  sheetFrame.appendChild(hole);
  hole.layoutPositioning = 'ABSOLUTE';
  hole.x = 14;
  hole.y = 14;
}

function makeHeader(parent, width, isMobile = false) {
  const headerWrap = makeAutoFrame(parent, {
    name: 'Header',
    dir: 'VERTICAL',
    bg: C.NAVY,
    width,
  });
  const bar = makeAutoFrame(headerWrap, {
    name: 'Header Bar',
    dir: 'HORIZONTAL',
    bg: C.NAVY,
    width,
    height: 72,
    padL: isMobile ? 20 : 48,
    padR: isMobile ? 20 : 48,
    primaryAlign: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
  });
  makeText(bar, 'Corvane Pest Control', { size: isMobile ? 18 : 20, weight: 'Extra Bold', color: C.ICE });
  if (!isMobile) {
    const nav = makeAutoFrame(bar, {
      name: 'Nav Links',
      dir: 'HORIZONTAL',
      gap: 28,
      counterAlign: 'CENTER',
    });
    for (const lbl of ['Pests', 'Termite inspection', 'Prepare', 'Where we work']) {
      makeText(nav, lbl, { size: 15, weight: 'Medium', color: C.ICE });
    }
    const themeBtn = makeAutoFrame(nav, {
      name: 'Theme Toggle',
      dir: 'HORIZONTAL',
      width: 40,
      height: 40,
      stroke: C.SKY,
      strokeWeight: 2,
      primaryAlign: 'CENTER',
      counterAlign: 'CENTER',
    });
    makeText(themeBtn, '◐', { size: 16, weight: 'Bold', color: C.SKY });
  } else {
    const right = makeAutoFrame(bar, { dir: 'HORIZONTAL', gap: 8, counterAlign: 'CENTER' });
    const themeBtn = makeAutoFrame(right, {
      name: 'Theme Toggle',
      dir: 'HORIZONTAL',
      width: 40,
      height: 40,
      stroke: C.SKY,
      strokeWeight: 2,
      primaryAlign: 'CENTER',
      counterAlign: 'CENTER',
    });
    makeText(themeBtn, '◐', { size: 15, weight: 'Bold', color: C.SKY });
    const menuBtn = makeAutoFrame(right, {
      name: 'Menu Button',
      dir: 'HORIZONTAL',
      width: 44,
      height: 40,
      bg: C.SKY,
      primaryAlign: 'CENTER',
      counterAlign: 'CENTER',
    });
    makeText(menuBtn, 'Menu', { size: 13, weight: 'Bold', color: C.NAVY });
  }
  makeCorrugatedEdge(headerWrap, width);
  return headerWrap;
}

const PICTOS = {
  Termites: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M4 24H28M4 16H28M8 20H24" stroke="#0A1A4A" stroke-width="2.2"/><path d="M6 16V24M26 16V24" stroke="#0A1A4A" stroke-width="2.2"/></svg>`,
  Rodents: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M4 10H28M4 22H28M6 10V26M26 10V26" stroke="#0A1A4A" stroke-width="2.2"/><rect x="10" y="14" width="6" height="8" stroke="#0A1A4A" stroke-width="2"/></svg>`,
  Cockroaches: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M5 16H27V22C27 24 25 26 23 26H9C7 26 5 24 5 22V16Z" stroke="#0A1A4A" stroke-width="2.2"/><path d="M16 16V10C16 8 18 7 20 8" stroke="#0A1A4A" stroke-width="2.2"/></svg>`,
  Ants: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M4 24H28M6 24V8H26V24" stroke="#0A1A4A" stroke-width="2.2"/><path d="M10 20H14M18 20H22" stroke="#0A1A4A" stroke-width="2.2"/></svg>`,
  Spiders: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M6 6H26V26H6V6Z" stroke="#0A1A4A" stroke-width="2.2"/><path d="M6 14L14 6M6 20L20 6" stroke="#0A1A4A" stroke-width="2"/></svg>`,
  'Bed bugs': `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M4 20H28M4 14H14V20M14 16H28V24M6 20V26M26 20V26" stroke="#0A1A4A" stroke-width="2.2"/></svg>`,
  'Wasps & bees': `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M4 14L16 6L28 14" stroke="#0A1A4A" stroke-width="2.2"/><path d="M8 14V26M24 14V26M14 12H18" stroke="#0A1A4A" stroke-width="2.2"/></svg>`,
  Fleas: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="6" y="10" width="20" height="14" stroke="#0A1A4A" stroke-width="2.2"/><path d="M4 13H6M4 17H6M4 21H6M26 13H28M26 17H28M26 21H28" stroke="#0A1A4A" stroke-width="2"/></svg>`,
  'Not sure': `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="11" stroke="#0A1A4A" stroke-width="2.2"/><path d="M13 13C13 11.2 14.3 10 16 10C17.7 10 19 11.2 19 12.8C19 14.3 17.5 15 16 16V18" stroke="#0A1A4A" stroke-width="2.2"/><circle cx="16" cy="21.5" r="1.2" fill="#0A1A4A"/></svg>`,
};

function makePickerCard(parent, label, isSelected, cardW) {
  const wrap = makeAutoFrame(parent, {
    name: `Picker Card / ${label}`,
    dir: 'VERTICAL',
    width: cardW,
    height: 112,
    clips: false,
  });
  if (isSelected) {
    const offset = makeRect(wrap, 'Offset Block', cardW, 112, C.MID);
    offset.layoutPositioning = 'ABSOLUTE';
    offset.x = 8;
    offset.y = 8;
  }
  const card = makeAutoFrame(wrap, {
    name: 'Card Face',
    dir: 'VERTICAL',
    bg: isSelected ? C.SKY : C.ICE,
    width: cardW,
    height: 112,
    padT: 14, padR: 14, padB: 14, padL: 14,
    gap: 10,
    primaryAlign: 'SPACE_BETWEEN',
    stroke: isSelected ? C.NAVY : null,
    strokeWeight: 2,
  });
  const icon = figma.createNodeFromSvg(PICTOS[label]);
  icon.name = `Icon / ${label}`;
  card.appendChild(icon);
  makeText(card, label, { size: 15, weight: 'Bold', color: C.NAVY, width: cardW - 28 });
  return wrap;
}

// ============================================================
// 1. HOME — DESKTOP (1440)
// ============================================================
const homeDesk = makeAutoFrame(page, {
  name: 'Home — Desktop (1440)',
  dir: 'VERTICAL',
  bg: C.ROYAL,
  width: 1440,
});
homeDesk.x = 0;
homeDesk.y = 0;
createdNodeIds.push(homeDesk.id);

makeHeader(homeDesk, 1440, false);

const midStrip = makeAutoFrame(homeDesk, {
  name: 'Where We Work Strip',
  dir: 'HORIZONTAL',
  bg: C.MID,
  width: 1440,
  height: 44,
  padL: 48, padR: 48,
  primaryAlign: 'SPACE_BETWEEN',
  counterAlign: 'CENTER',
});
makeText(midStrip, 'Where we work: Perth metropolitan suburbs across Western Australia', { size: 14, weight: 'Bold', color: C.NAVY });
makeText(midStrip, 'Check your suburb →', { size: 14, weight: 'Bold', color: C.NAVY });

const heroDesk = figma.createFrame();
heroDesk.name = 'Hero Section';
heroDesk.resize(1440, 620);
heroDesk.fills = solid(C.ROYAL);
heroDesk.cornerRadius = 0;
heroDesk.clipsContent = false;
homeDesk.appendChild(heroDesk);

const heroLeft = makeAutoFrame(heroDesk, {
  name: 'Hero Left',
  dir: 'VERTICAL',
  padT: 48, padL: 48, padR: 32, padB: 48,
  gap: 28,
  width: 900,
});
heroLeft.x = 0;
heroLeft.y = 0;

makeText(heroLeft, 'Tell us what you found\nand see what happens next.', {
  size: 52,
  weight: 'Extra Bold',
  color: C.ICE,
  width: 820,
  lineHeight: 58,
  letterSpacing: -1,
});

const pickerGrid = makeAutoFrame(heroLeft, {
  name: 'Pest Picker Grid',
  dir: 'VERTICAL',
  gap: 14,
});
const row1 = makeAutoFrame(pickerGrid, { name: 'Picker Row 1', dir: 'HORIZONTAL', gap: 14 });
for (const p of ['Termites', 'Rodents', 'Cockroaches', 'Ants', 'Spiders']) {
  makePickerCard(row1, p, p === 'Ants', 152);
}
const row2 = makeAutoFrame(pickerGrid, { name: 'Picker Row 2', dir: 'HORIZONTAL', gap: 14 });
for (const p of ['Bed bugs', 'Wasps & bees', 'Fleas', 'Not sure']) {
  makePickerCard(row2, p, false, 152);
}

const heroCtaRow = makeAutoFrame(heroLeft, {
  name: 'Hero Lede & Call Row',
  dir: 'HORIZONTAL',
  gap: 24,
  counterAlign: 'CENTER',
});
makeText(heroCtaRow, 'Pick what you saw for a calm next step — no scare language, no obligation.', {
  size: 18,
  weight: 'Regular',
  color: C.ICE,
  width: 560,
  lineHeight: 26,
});
makeButton(heroCtaRow, 'Call now', 'outline-light');

const heroPhotoDesk = makeRect(heroDesk, 'Slot: pest-hero.jpg (Desktop)', 480, 620, C.NAVY);
heroPhotoDesk.x = 960;
heroPhotoDesk.y = 0;
imageSlots.heroDesktop = heroPhotoDesk.id;

const quoteTab = makeAutoFrame(heroDesk, {
  name: 'Get a Quote Tab',
  dir: 'HORIZONTAL',
  bg: C.SKY,
  height: 56,
  padL: 28, padR: 28,
  primaryAlign: 'CENTER',
  counterAlign: 'CENTER',
  stroke: C.NAVY,
  strokeWeight: 2,
});
makeText(quoteTab, 'Get a quote →', { size: 17, weight: 'Bold', color: C.NAVY });
quoteTab.x = 890;
quoteTab.y = 532;

const howBand = makeAutoFrame(homeDesk, {
  name: 'How a Visit Works Band',
  dir: 'VERTICAL',
  bg: C.SKY,
  width: 1440,
  padT: 64, padR: 48, padB: 72, padL: 48,
  gap: 36,
});
makeChalkLine(howBand, 1344, C.NAVY);
makeText(howBand, 'How a visit works', { size: 36, weight: 'Extra Bold', color: C.NAVY, width: 1344 });

const stepsRow = makeAutoFrame(howBand, {
  name: '4 Steps Row',
  dir: 'HORIZONTAL',
  gap: 32,
  width: 1344,
});
const stepsData = [
  ['1', 'Tell us what you saw', 'Pick the pest or describe the signs in under a minute.'],
  ['2', 'Get a clear plan', 'See what it usually means and what to do in the next hour.'],
  ['3', 'Pick a two-hour window', 'Choose a day and arrival window that suits your schedule.'],
  ['4', 'Written job report', 'Technician inspects, confirms the fee, and leaves a tidy record.'],
];
for (const [num, title, desc] of stepsData) {
  const stepCol = makeAutoFrame(stepsRow, {
    name: `Step ${num}`,
    dir: 'VERTICAL',
    width: 312,
    gap: 10,
  });
  makeText(stepCol, num, { size: 72, weight: 'Extra Bold', color: C.NAVY, lineHeight: 72 });
  makeText(stepCol, title, { size: 20, weight: 'Bold', color: C.NAVY, width: 312 });
  makeText(stepCol, desc, { size: 17, weight: 'Regular', color: C.NAVY, width: 312, lineHeight: 25 });
}

const pestsBand = makeAutoFrame(homeDesk, {
  name: 'The Pests Band',
  dir: 'VERTICAL',
  bg: C.ROYAL,
  width: 1440,
  padT: 64, padR: 48, padB: 72, padL: 48,
  gap: 20,
});
makeChalkLine(pestsBand, 1344, C.SKY);
makeText(pestsBand, 'The pests', { size: 36, weight: 'Extra Bold', color: C.ICE, width: 1344 });
makeText(pestsBand, 'Select any row to open the job sheet for what it means, what to do in the next hour, and what our technician checks.', {
  size: 18, weight: 'Regular', color: C.ICE, width: 820, lineHeight: 26,
});

const openSheetWrap = makeAutoFrame(pestsBand, {
  name: 'Open Job Sheet / Ants',
  dir: 'VERTICAL',
  width: 1344,
  clips: false,
});
const openSheet = makeAutoFrame(openSheetWrap, {
  name: 'Job Sheet Card',
  dir: 'VERTICAL',
  bg: C.ICE,
  width: 1344,
  padT: 28, padR: 36, padB: 32, padL: 52,
  gap: 20,
  stroke: C.NAVY,
  strokeWeight: 2,
});
addPunchHole(openSheet, C.ROYAL);
const sheetHead = makeAutoFrame(openSheet, {
  name: 'Sheet Header',
  dir: 'HORIZONTAL',
  width: 1256,
  primaryAlign: 'SPACE_BETWEEN',
  counterAlign: 'CENTER',
});
makeText(sheetHead, 'Ants — door sills, benches and pantry trails', { size: 24, weight: 'Extra Bold', color: C.NAVY });
makeText(sheetHead, 'REF #CPC-104', { size: 14, weight: 'Bold', color: C.NAVY });

const sheetCols = makeAutoFrame(openSheet, {
  name: 'Sheet 3 Columns',
  dir: 'HORIZONTAL',
  width: 1256,
  gap: 32,
});
const colData = [
  ['What it usually means', 'Scout ants have found moisture or food and laid a scent trail back to a nest in the wall cavity, garden edge or paving.'],
  ['The next hour (do and do not)', 'Do wipe benches with plain soapy water to break the trail. Do not spray surface aerosol over active trails — it scatters the colony.'],
  ['What the technician will look at', 'Entry points along door sills and weep holes, moisture near sinks, and outdoor nest activity around paths and garden beds.'],
];
for (const [h, b] of colData) {
  const c = makeAutoFrame(sheetCols, { name: h, dir: 'VERTICAL', width: 396, gap: 8 });
  makeText(c, h, { size: 16, weight: 'Bold', color: C.NAVY, width: 396 });
  makeText(c, b, { size: 16, weight: 'Regular', color: C.NAVY, width: 396, lineHeight: 24 });
}

for (const rowTitle of ['Termites — skirting boards and mud tubes', 'Rodents — pantry shelves and roof spaces', 'Cockroaches — kitchen sinks and warm appliances', 'Spiders — window corners and eaves', 'Bed bugs — mattress seams and bed frames', 'Wasps & bees — eaves and wall cavities', 'Fleas — rugs, carpets and pet bedding', 'Not sure — 3-question helper']) {
  const accRow = makeAutoFrame(pestsBand, {
    name: `Accordion / ${rowTitle}`,
    dir: 'HORIZONTAL',
    bg: C.ROYAL,
    width: 1344,
    height: 58,
    padL: 16, padR: 16,
    primaryAlign: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
  });
  makeText(accRow, rowTitle, { size: 18, weight: 'Bold', color: C.ICE });
  makeText(accRow, '+ Open sheet', { size: 14, weight: 'Bold', color: C.SKY });
  makeRect(pestsBand, 'Rule', 1344, 2, C.SKY);
}

const termiteBand = makeAutoFrame(homeDesk, {
  name: 'Termite Inspection Band',
  dir: 'HORIZONTAL',
  bg: C.MID,
  width: 1440,
  padT: 64, padR: 48, padB: 72, padL: 48,
  gap: 48,
  primaryAlign: 'SPACE_BETWEEN',
});
const termLeft = makeAutoFrame(termiteBand, {
  name: 'Termite Left',
  dir: 'VERTICAL',
  width: 820,
  gap: 24,
});
makeText(termLeft, 'Termite inspection', { size: 36, weight: 'Extra Bold', color: C.NAVY, width: 820 });
makeText(termLeft, 'Pick a day and two-hour arrival window. Final price confirmed after the technician sees the property.', {
  size: 18, weight: 'Medium', color: C.NAVY, width: 820, lineHeight: 26,
});

const dayStrip = makeAutoFrame(termLeft, { name: 'Day Strip', dir: 'HORIZONTAL', gap: 12 });
for (const [d, w, st] of [['Tue', '8–10 am', 'open'], ['Wed', '10–12 pm', 'selected'], ['Thu', '12–2 pm', 'full'], ['Fri', '2–4 pm', 'open']]) {
  const tile = makeAutoFrame(dayStrip, {
    name: `Window / ${d}`,
    dir: 'VERTICAL',
    bg: st === 'selected' ? C.SKY : C.ICE,
    width: 180,
    padT: 14, padR: 16, padB: 14, padL: 16,
    gap: 4,
    stroke: C.NAVY,
    strokeWeight: st === 'selected' ? 3 : 1,
  });
  makeText(tile, d, { size: 14, weight: 'Bold', color: C.NAVY });
  makeText(tile, st === 'full' ? `${w} · Full` : w, { size: 16, weight: 'Bold', color: C.NAVY });
}

const reportSheet = makeAutoFrame(termLeft, {
  name: 'Written Report Sheet',
  dir: 'VERTICAL',
  bg: C.ICE,
  width: 820,
  padT: 24, padR: 28, padB: 24, padL: 48,
  gap: 10,
  stroke: C.NAVY,
  strokeWeight: 2,
});
addPunchHole(reportSheet, C.MID);
makeText(reportSheet, 'What the inspector checks & your written report', { size: 18, weight: 'Bold', color: C.NAVY, width: 740 });
makeText(reportSheet, '• Roof void timbers, subfloor piers, skirting boards, window frames and external weep holes.\n• Clear access to hatches and subfloor doors helps the visit run on time.\n• Fee: Get a quote — final price confirmed after the technician sees the property.', {
  size: 16, weight: 'Regular', color: C.NAVY, width: 740, lineHeight: 24,
});

const termRight = makeAutoFrame(termiteBand, { name: 'Termite Right', dir: 'VERTICAL', width: 476, gap: 12 });
const inspPhoto = makeRect(termRight, 'Slot: pest-inspection.jpg (Home)', 476, 420, C.NAVY);
imageSlots.inspectionHome = inspPhoto.id;
const inspCaption = makeAutoFrame(termRight, {
  name: 'Inspector Label',
  dir: 'HORIZONTAL',
  bg: C.NAVY,
  padT: 10, padR: 16, padB: 10, padL: 16,
});
makeText(inspCaption, 'What the inspector checks', { size: 14, weight: 'Bold', color: C.ICE });

const quoteBand = makeAutoFrame(homeDesk, {
  name: 'Quote Builder Band',
  dir: 'VERTICAL',
  bg: C.ROYAL,
  width: 1440,
  padT: 64, padR: 48, padB: 72, padL: 48,
  gap: 28,
});
makeChalkLine(quoteBand, 1344, C.SKY);
makeText(quoteBand, 'Build your quote request', { size: 36, weight: 'Extra Bold', color: C.ICE, width: 1344 });

const quoteContainer = makeAutoFrame(quoteBand, {
  name: 'Quote Sheet + Summary',
  dir: 'HORIZONTAL',
  width: 1344,
  gap: 0,
});
const quoteSheet = makeAutoFrame(quoteContainer, {
  name: 'Quote Sheet',
  dir: 'VERTICAL',
  bg: C.ICE,
  width: 944,
  padT: 32, padR: 36, padB: 36, padL: 52,
  gap: 24,
  stroke: C.NAVY,
  strokeWeight: 2,
});
addPunchHole(quoteSheet, C.ROYAL);
makeText(quoteSheet, 'Step 1 of 3 — What did you find & where?', { size: 22, weight: 'Extra Bold', color: C.NAVY, width: 856 });
const chipRow = makeAutoFrame(quoteSheet, { name: 'Urgency Chips', dir: 'HORIZONTAL', gap: 12 });
for (const [lbl, sel] of [['Today if possible', true], ['This week', false], ['Just planning', false]]) {
  const ch = makeAutoFrame(chipRow, {
    name: `Chip / ${lbl}`,
    dir: 'HORIZONTAL',
    bg: sel ? C.SKY : C.ICE,
    height: 44,
    padL: 18, padR: 18,
    primaryAlign: 'CENTER',
    counterAlign: 'CENTER',
    stroke: C.NAVY,
    strokeWeight: 2,
  });
  makeText(ch, lbl, { size: 15, weight: 'Bold', color: C.NAVY });
}
const inputBox = makeAutoFrame(quoteSheet, {
  name: 'Suburb Input',
  dir: 'HORIZONTAL',
  bg: C.WHITE,
  width: 856,
  height: 52,
  padL: 16, padR: 16,
  counterAlign: 'CENTER',
  stroke: C.NAVY,
  strokeWeight: 2,
});
makeText(inputBox, 'Suburb or 4-digit postcode (e.g. Subiaco 6008)', { size: 16, weight: 'Regular', color: C.NAVY });
makeButton(quoteSheet, 'Get a quote', 'primary');

const quoteSummary = makeAutoFrame(quoteContainer, {
  name: 'Step Summary Column',
  dir: 'VERTICAL',
  bg: C.NAVY,
  width: 400,
  padT: 32, padR: 28, padB: 36, padL: 28,
  gap: 16,
  stroke: C.SKY,
  strokeWeight: 3,
});
makeText(quoteSummary, 'JOB SUMMARY', { size: 14, weight: 'Bold', color: C.SKY });
makeText(quoteSummary, '• Pest: Ants (door sill & bench)\n• Urgency: Today if possible\n• Fee: Get a quote\n\nFinal price confirmed after the technician sees the property.', {
  size: 16, weight: 'Regular', color: C.ICE, width: 344, lineHeight: 24,
});

const prepBand = makeAutoFrame(homeDesk, {
  name: 'Prepare for Your Visit Band',
  dir: 'VERTICAL',
  bg: C.MID,
  width: 1440,
  padT: 64, padR: 48, padB: 72, padL: 48,
  gap: 32,
});
makeText(prepBand, 'Prepare for your visit', { size: 36, weight: 'Extra Bold', color: C.NAVY, width: 1344 });
const prepTop = makeAutoFrame(prepBand, { name: 'Prepare Top', dir: 'HORIZONTAL', gap: 36, width: 1344 });
const kitchenPhoto = makeRect(prepTop, 'Slot: pest-kitchen.jpg (Home)', 620, 360, C.NAVY);
imageSlots.kitchenHome = kitchenPhoto.id;

const prepCard = makeAutoFrame(prepTop, {
  name: 'Cockroach Checklist Card',
  dir: 'VERTICAL',
  bg: C.ICE,
  width: 688,
  padT: 28, padR: 28, padB: 28, padL: 48,
  gap: 12,
  stroke: C.NAVY,
  strokeWeight: 2,
});
addPunchHole(prepCard, C.MID);
makeText(prepCard, 'Kitchen & cockroach preparation checklist', { size: 20, weight: 'Bold', color: C.NAVY, width: 612 });
makeText(prepCard, '1. Clear benchtops and put open food in sealed containers.\n2. Pull small appliances slightly forward from the wall.\n3. Keep pets away from treated skirting until dry.', {
  size: 16, weight: 'Regular', color: C.NAVY, width: 612, lineHeight: 26,
});

const areaBand = makeAutoFrame(homeDesk, {
  name: 'Service Area & Contact Band',
  dir: 'VERTICAL',
  bg: C.ROYAL,
  width: 1440,
  padT: 64, padR: 48, padB: 72, padL: 48,
  gap: 24,
});
makeChalkLine(areaBand, 1344, C.SKY);
makeText(areaBand, 'Service area & contact', { size: 36, weight: 'Extra Bold', color: C.ICE, width: 1344 });
makeText(areaBand, 'Subiaco · Fremantle · Joondalup · Scarborough · Perth · Victoria Park · Cottesloe · Midland', {
  size: 17, weight: 'Medium', color: C.ICE, width: 1344,
});

const footerDesk = makeAutoFrame(homeDesk, {
  name: 'Footer',
  dir: 'VERTICAL',
  bg: C.NAVY,
  width: 1440,
});
makeCorrugatedEdge(footerDesk, 1440);
const footInner = makeAutoFrame(footerDesk, {
  name: 'Footer Inner',
  dir: 'HORIZONTAL',
  bg: C.NAVY,
  width: 1440,
  padT: 36, padR: 48, padB: 36, padL: 48,
  primaryAlign: 'SPACE_BETWEEN',
  counterAlign: 'CENTER',
});
const footLeft = makeAutoFrame(footInner, { dir: 'VERTICAL', gap: 6 });
makeText(footLeft, 'Corvane Pest Control · Australia', { size: 18, weight: 'Extra Bold', color: C.ICE });
makeText(footLeft, 'Mon–Sat 7:00 am – 6:00 pm · The look and the features can all change to suit you.', { size: 14, weight: 'Regular', color: C.ICE });
const officePill = makeAutoFrame(footInner, {
  name: 'Office Drawer Trigger',
  dir: 'HORIZONTAL',
  bg: C.NAVY,
  height: 48,
  padL: 20, padR: 20,
  primaryAlign: 'CENTER',
  counterAlign: 'CENTER',
  stroke: C.SKY,
  strokeWeight: 2,
});
makeText(officePill, 'OFFICE · LIVE INBOX (6)', { size: 14, weight: 'Bold', color: C.SKY });

// ============================================================
// 2. HOME — MOBILE (390)
// ============================================================
const homeMob = makeAutoFrame(page, {
  name: 'Home — Mobile (390)',
  dir: 'VERTICAL',
  bg: C.ROYAL,
  width: 390,
});
homeMob.x = 1520;
homeMob.y = 0;
createdNodeIds.push(homeMob.id);

makeHeader(homeMob, 390, true);
const mobStrip = makeAutoFrame(homeMob, {
  name: 'Mobile Where We Work',
  dir: 'HORIZONTAL',
  bg: C.MID,
  width: 390,
  padT: 10, padB: 10, padL: 20, padR: 20,
});
makeText(mobStrip, 'Where we work: Perth suburbs · Check suburb →', { size: 13, weight: 'Bold', color: C.NAVY, width: 350 });

const mobHero = makeAutoFrame(homeMob, {
  name: 'Mobile Hero',
  dir: 'VERTICAL',
  bg: C.ROYAL,
  width: 390,
  padT: 28, padR: 20, padB: 28, padL: 20,
  gap: 20,
});
makeText(mobHero, 'Tell us what you found and see what happens next.', {
  size: 32, weight: 'Extra Bold', color: C.ICE, width: 350, lineHeight: 38,
});

const mobGrid = makeAutoFrame(mobHero, { name: 'Mobile Picker 2-Col', dir: 'VERTICAL', gap: 10 });
const mobPairs = [
  ['Termites', 'Rodents'],
  ['Cockroaches', 'Ants'],
  ['Spiders', 'Bed bugs'],
  ['Wasps & bees', 'Fleas'],
];
for (const [a, b] of mobPairs) {
  const r = makeAutoFrame(mobGrid, { dir: 'HORIZONTAL', gap: 10 });
  makePickerCard(r, a, false, 170);
  makePickerCard(r, b, b === 'Ants', 170);
}
makePickerCard(mobGrid, 'Not sure', false, 350);

const heroPhotoMob = makeRect(homeMob, 'Slot: pest-hero.jpg (Mobile)', 390, 220, C.NAVY);
imageSlots.heroMobile = heroPhotoMob.id;

const mobHow = makeAutoFrame(homeMob, {
  name: 'Mobile How a Visit Works',
  dir: 'VERTICAL',
  bg: C.SKY,
  width: 390,
  padT: 36, padR: 20, padB: 36, padL: 20,
  gap: 20,
});
makeText(mobHow, 'How a visit works', { size: 28, weight: 'Extra Bold', color: C.NAVY, width: 350 });
for (const [num, title, desc] of stepsData) {
  const s = makeAutoFrame(mobHow, { dir: 'VERTICAL', gap: 4, width: 350 });
  makeText(s, `${num} · ${title}`, { size: 20, weight: 'Extra Bold', color: C.NAVY, width: 350 });
  makeText(s, desc, { size: 17, weight: 'Regular', color: C.NAVY, width: 350, lineHeight: 24 });
}

const mobSticky = makeAutoFrame(homeMob, {
  name: 'Mobile Sticky Bottom Bar',
  dir: 'HORIZONTAL',
  bg: C.NAVY,
  width: 390,
  height: 68,
  padL: 16, padR: 16,
  gap: 12,
  counterAlign: 'CENTER',
  stroke: C.SKY,
  strokeWeight: 2,
});
makeButton(mobSticky, 'Call now', 'outline-light', 173);
makeButton(mobSticky, 'Get a quote', 'primary', 173);

// ============================================================
// 3. OFFICE VIEW — DESKTOP (1440) & MOBILE (390)
// ============================================================
const officeDesk = makeAutoFrame(page, {
  name: 'Office — Desktop (1440)',
  dir: 'VERTICAL',
  bg: C.NAVY,
  width: 1440,
});
officeDesk.x = 2000;
officeDesk.y = 0;
createdNodeIds.push(officeDesk.id);

const offHeader = makeAutoFrame(officeDesk, {
  name: 'Office Header',
  dir: 'HORIZONTAL',
  bg: C.NAVY,
  width: 1440,
  height: 72,
  padL: 48, padR: 48,
  primaryAlign: 'SPACE_BETWEEN',
  counterAlign: 'CENTER',
});
makeText(offHeader, 'Corvane Pest Control · OFFICE', { size: 20, weight: 'Extra Bold', color: C.SKY });
makeText(offHeader, 'Back to public site →', { size: 15, weight: 'Bold', color: C.ICE });
makeCorrugatedEdge(officeDesk, 1440);

const offBody = makeAutoFrame(officeDesk, {
  name: 'Office Body',
  dir: 'HORIZONTAL',
  bg: C.ROYAL,
  width: 1440,
  padT: 40, padR: 48, padB: 48, padL: 48,
  gap: 32,
});
const offLeft = makeAutoFrame(offBody, { name: 'Enquiries Inbox', dir: 'VERTICAL', width: 880, gap: 16 });
makeText(offLeft, 'Enquiries inbox', { size: 32, weight: 'Extra Bold', color: C.ICE, width: 880 });
const filterRow = makeAutoFrame(offLeft, { dir: 'HORIZONTAL', gap: 10 });
for (const [f, active] of [['All (6)', true], ['New (2)', false], ['Called (2)', false], ['Booked (1)', false], ['Lost (1)', false]]) {
  const chip = makeAutoFrame(filterRow, {
    name: `Filter / ${f}`,
    dir: 'HORIZONTAL',
    bg: active ? C.SKY : C.ICE,
    height: 40,
    padL: 16, padR: 16,
    primaryAlign: 'CENTER',
    counterAlign: 'CENTER',
    stroke: C.NAVY,
    strokeWeight: 2,
  });
  makeText(chip, f, { size: 14, weight: 'Bold', color: C.NAVY });
}

const rowsData = [
  ['9:41 pm', 'Termites', 'Subiaco', 'This week', 'quote_submit', 'new'],
  ['9:12 pm', 'Cockroaches', 'Joondalup', 'Today if possible', 'call_click', 'called'],
  ['8:40 pm', 'Rodents', 'Fremantle', 'Today if possible', 'quote_submit', 'booked'],
  ['7:55 pm', 'Ants', 'Scarborough', 'Just planning', 'quote_submit', 'new'],
  ['6:30 pm', 'Bed bugs', 'Perth', 'This week', 'quote_submit', 'called'],
  ['5:15 pm', 'Wasps & bees', 'Rockingham', 'Just planning', 'call_click', 'lost'],
];
for (let i = 0; i < rowsData.length; i++) {
  const [tm, pest, sub, urg, src, st] = rowsData[i];
  const rowCard = makeAutoFrame(offLeft, {
    name: `Enquiry / ${pest} ${sub}`,
    dir: 'HORIZONTAL',
    bg: i === 0 ? C.SKY : C.ICE,
    width: 880,
    height: 56,
    padL: 44, padR: 20,
    primaryAlign: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    stroke: C.NAVY,
    strokeWeight: i === 0 ? 3 : 1,
  });
  addPunchHole(rowCard, C.ROYAL);
  makeText(rowCard, `${tm}  ·  ${pest}  ·  ${sub}  ·  ${urg}  ·  ${src}`, { size: 15, weight: 'Bold', color: C.NAVY });
  const badge = makeAutoFrame(rowCard, {
    name: `Status / ${st}`,
    dir: 'HORIZONTAL',
    bg: st === 'booked' ? C.ROYAL : (st === 'new' ? C.SKY : C.ICE),
    height: 30,
    padL: 12, padR: 12,
    primaryAlign: 'CENTER',
    counterAlign: 'CENTER',
    stroke: st === 'lost' ? C.MID : C.NAVY,
    strokeWeight: 2,
  });
  makeText(badge, st, { size: 13, weight: 'Bold', color: st === 'booked' ? C.ICE : C.NAVY });
}

const offRight = makeAutoFrame(offBody, {
  name: 'Tracking & Switches',
  dir: 'VERTICAL',
  bg: C.NAVY,
  width: 432,
  padT: 24, padR: 24, padB: 24, padL: 24,
  gap: 16,
  stroke: C.SKY,
  strokeWeight: 2,
});
makeText(offRight, 'TRACKING EVENTS', { size: 15, weight: 'Bold', color: C.SKY });
for (const ev of ['page_view', 'pest_chosen: termites', 'suburb_check: Subiaco', 'quote_start', 'quote_submit', 'inspection_book', 'call_click']) {
  const evRow = makeAutoFrame(offRight, { dir: 'HORIZONTAL', gap: 10, counterAlign: 'CENTER' });
  makeRect(evRow, 'Dot', 8, 8, C.SKY);
  makeText(evRow, ev, { size: 14, weight: 'Medium', color: C.ICE });
}

const officeMob = makeAutoFrame(page, {
  name: 'Office — Mobile (390)',
  dir: 'VERTICAL',
  bg: C.NAVY,
  width: 390,
});
officeMob.x = 3520;
officeMob.y = 0;
createdNodeIds.push(officeMob.id);

makeHeader(officeMob, 390, true);
const offMobBody = makeAutoFrame(officeMob, {
  name: 'Office Mobile Body',
  dir: 'VERTICAL',
  bg: C.ROYAL,
  width: 390,
  padT: 24, padR: 20, padB: 32, padL: 20,
  gap: 14,
});
makeText(offMobBody, 'Office · Enquiries (6)', { size: 26, weight: 'Extra Bold', color: C.ICE, width: 350 });
for (const [tm, pest, sub, urg, src, st] of rowsData.slice(0, 4)) {
  const c = makeAutoFrame(offMobBody, {
    name: `Mobile Enquiry / ${pest}`,
    dir: 'VERTICAL',
    bg: C.ICE,
    width: 350,
    padT: 14, padR: 16, padB: 14, padL: 44,
    gap: 6,
    stroke: C.NAVY,
    strokeWeight: 2,
  });
  addPunchHole(c, C.ROYAL);
  makeText(c, `${pest} · ${sub}`, { size: 16, weight: 'Bold', color: C.NAVY, width: 290 });
  makeText(c, `${tm} · ${urg} · ${st}`, { size: 14, weight: 'Medium', color: C.NAVY, width: 290 });
}

// ============================================================
// 4. UI STATES STRIP (Gate Rule: hover, focus, selected, theme toggle)
// ============================================================
const statesStrip = makeAutoFrame(page, {
  name: 'UI States Strip (Hover, Focus, Selected, Theme)',
  dir: 'VERTICAL',
  bg: C.NAVY,
  width: 1440,
  padT: 24, padR: 48, padB: 28, padL: 48,
  gap: 18,
  stroke: C.SKY,
  strokeWeight: 2,
});
statesStrip.x = 0;
statesStrip.y = -280;
createdNodeIds.push(statesStrip.id);

makeText(statesStrip, 'Interactive States — Hover, Focus (3px ring), Selected & Theme Toggle', { size: 18, weight: 'Extra Bold', color: C.ICE });
const statesRow = makeAutoFrame(statesStrip, { name: 'States Row', dir: 'HORIZONTAL', gap: 24, counterAlign: 'CENTER' });
makeButton(statesRow, 'Default CTA', 'primary');
const focusBtn = makeButton(statesRow, 'Focus CTA (3px)', 'primary');
focusBtn.strokes = solid(C.ICE);
focusBtn.strokeWeight = 3;
focusBtn.strokeAlign = 'OUTSIDE';
makeButton(statesRow, 'Hover Outline', 'outline-light');
const selChip = makeAutoFrame(statesRow, {
  name: 'Selected Chip',
  dir: 'HORIZONTAL',
  bg: C.SKY,
  height: 44,
  padL: 18, padR: 18,
  primaryAlign: 'CENTER',
  counterAlign: 'CENTER',
  stroke: C.NAVY,
  strokeWeight: 2,
});
makeText(selChip, 'Selected chip', { size: 15, weight: 'Bold', color: C.NAVY });
const focusInput = makeAutoFrame(statesRow, {
  name: 'Focus Input',
  dir: 'HORIZONTAL',
  bg: C.WHITE,
  width: 240,
  height: 44,
  padL: 14, padR: 14,
  counterAlign: 'CENTER',
  stroke: C.SKY,
  strokeWeight: 3,
});
makeText(focusInput, 'Subiaco 6008', { size: 15, weight: 'Medium', color: C.NAVY });

// ============================================================
// 5. POTENTIAL A — INSPECTION IN LAYERS (1440, standalone)
// ============================================================
const potA = figma.createFrame();
potA.name = 'Potential A — Inspection in layers (1440)';
potA.resize(1440, 960);
potA.fills = solid(C.NAVY);
potA.cornerRadius = 0;
potA.x = 4000;
potA.y = 0;
page.appendChild(potA);
createdNodeIds.push(potA.id);

const potAHead = makeHeader(potA, 1440, false);
potAHead.x = 0;
potAHead.y = 0;

const potALeft = makeAutoFrame(potA, {
  name: 'Potential A Left',
  dir: 'VERTICAL',
  width: 400,
  gap: 20,
});
potALeft.x = 48;
potALeft.y = 140;
makeText(potALeft, 'Where the\ninspector\nlooks', { size: 48, weight: 'Extra Bold', color: C.ICE, width: 400, lineHeight: 54 });
makeText(potALeft, 'A torch, a moisture meter and a clipboard: roof void, subfloor, skirting and outside walls, in that order.', {
  size: 18, weight: 'Regular', color: C.ICE, width: 380, lineHeight: 26,
});
makeButton(potALeft, 'Book an inspection', 'primary');
makeText(potALeft, 'What to prepare →', { size: 15, weight: 'Bold', color: C.SKY });

const isoGroup = figma.createFrame();
isoGroup.name = 'Isometric House Cutaway';
isoGroup.resize(520, 560);
isoGroup.fills = [];
isoGroup.x = 470;
isoGroup.y = 130;
potA.appendChild(isoGroup);

const subfloor = makeRect(isoGroup, 'Subfloor Plane', 280, 70, C.SKY, { stroke: C.ICE, strokeWeight: 2 });
subfloor.x = 120;
subfloor.y = 430;
const walls = makeRect(isoGroup, 'Walls Plane', 280, 180, C.ROYAL, { stroke: C.ICE, strokeWeight: 2 });
walls.x = 120;
walls.y = 230;
const roof = makeRect(isoGroup, 'Lifted Roof Plane', 320, 90, C.MID, { stroke: C.ICE, strokeWeight: 2 });
roof.x = 100;
roof.y = 80;

const sheetsA = [
  ['Roof void', 'Access hatch, rafters and insulation edges.', 470, 90],
  ['Outside walls', 'Weep holes, vents and garden beds against the brick.', 810, 190],
  ['Skirting', 'Torch along the lower wall and a meter on the plaster.', 450, 390],
  ['Subfloor', 'Piers, timber and any moisture. Clear access helps.', 810, 490],
];
for (const [title, desc, sx, sy] of sheetsA) {
  const s = makeAutoFrame(potA, {
    name: `Layer Sheet / ${title}`,
    dir: 'VERTICAL',
    bg: C.ICE,
    width: 240,
    padT: 16, padR: 16, padB: 16, padL: 44,
    gap: 6,
    stroke: C.NAVY,
    strokeWeight: 2,
  });
  addPunchHole(s, C.NAVY);
  makeText(s, title, { size: 16, weight: 'Extra Bold', color: C.NAVY, width: 180 });
  makeText(s, desc, { size: 14, weight: 'Regular', color: C.NAVY, width: 180, lineHeight: 20 });
  s.x = sx;
  s.y = sy;
}

const potAPhoto = makeRect(potA, 'Slot: pest-inspection.jpg (Potential A)', 360, 760, C.ROYAL);
potAPhoto.x = 1080;
potAPhoto.y = 78;
imageSlots.inspectionPotentialA = potAPhoto.id;

const potAFoot = makeAutoFrame(potA, {
  name: 'Potential A Footer Strip',
  dir: 'HORIZONTAL',
  bg: C.MID,
  width: 1440,
  height: 122,
  padL: 48, padR: 48,
  counterAlign: 'CENTER',
});
potAFoot.x = 0;
potAFoot.y = 838;
makeText(potAFoot, 'Inspection fee: Get a quote. Final price confirmed after the technician sees the property.', {
  size: 18, weight: 'Bold', color: C.NAVY,
});

// ============================================================
// 6. POTENTIAL B — OFFICE DASHBOARD (1440, standalone)
// ============================================================
const potB = makeAutoFrame(page, {
  name: 'Potential B — Office dashboard (1440)',
  dir: 'VERTICAL',
  bg: C.NAVY,
  width: 1440,
});
potB.x = 5520;
potB.y = 0;
createdNodeIds.push(potB.id);

const potBHead = makeAutoFrame(potB, {
  name: 'Potential B Header',
  dir: 'HORIZONTAL',
  bg: C.NAVY,
  width: 1440,
  height: 72,
  padL: 48, padR: 48,
  primaryAlign: 'SPACE_BETWEEN',
  counterAlign: 'CENTER',
});
makeText(potBHead, 'OFFICE', { size: 20, weight: 'Extra Bold', color: C.SKY });
const tabsB = makeAutoFrame(potBHead, { dir: 'HORIZONTAL', gap: 28, counterAlign: 'CENTER' });
makeText(tabsB, 'Enquiries', { size: 15, weight: 'Bold', color: C.SKY });
makeText(tabsB, 'Tracking', { size: 15, weight: 'Medium', color: C.ICE });
makeText(tabsB, 'Areas and windows', { size: 15, weight: 'Medium', color: C.ICE });

const potBMain = makeAutoFrame(potB, {
  name: 'Potential B Main',
  dir: 'HORIZONTAL',
  bg: C.ROYAL,
  width: 1440,
  padT: 32, padR: 48, padB: 32, padL: 48,
  gap: 32,
});
const potBLeft = makeAutoFrame(potBMain, { dir: 'VERTICAL', width: 880, gap: 12 });
makeText(potBLeft, 'Enquiries', { size: 32, weight: 'Extra Bold', color: C.ICE });
for (let i = 0; i < rowsData.length; i++) {
  const [tm, pest, sub, urg, src, st] = rowsData[i];
  const r = makeAutoFrame(potBLeft, {
    name: `Dash Row / ${pest}`,
    dir: 'HORIZONTAL',
    bg: i === 0 ? C.SKY : C.ICE,
    width: 880,
    height: 50,
    padL: 44, padR: 16,
    primaryAlign: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    stroke: C.NAVY,
    strokeWeight: 2,
  });
  addPunchHole(r, C.ROYAL);
  makeText(r, `${tm} · ${pest} · ${sub} · ${urg} · ${src}`, { size: 14, weight: 'Bold', color: C.NAVY });
  makeText(r, st.toUpperCase(), { size: 13, weight: 'Bold', color: C.NAVY });
}

const potBRight = makeAutoFrame(potBMain, {
  name: 'Potential B Tracking & Switches',
  dir: 'VERTICAL',
  bg: C.NAVY,
  width: 432,
  padT: 24, padR: 24, padB: 24, padL: 24,
  gap: 14,
});
makeText(potBRight, 'Tracking', { size: 18, weight: 'Extra Bold', color: C.SKY });
for (const ev of ['page_view', 'pest chosen: termites', 'suburb_check', 'quote_start', 'quote_submit', 'inspection_book', 'call_click']) {
  const er = makeAutoFrame(potBRight, { dir: 'HORIZONTAL', gap: 10, counterAlign: 'CENTER' });
  makeRect(er, 'Square', 8, 8, C.SKY);
  makeText(er, ev, { size: 14, weight: 'Medium', color: C.ICE });
}

const potBBottom = makeAutoFrame(potB, {
  name: 'Potential B Bottom Strip',
  dir: 'HORIZONTAL',
  bg: C.MID,
  width: 1440,
  padT: 24, padR: 48, padB: 24, padL: 48,
  gap: 24,
  primaryAlign: 'SPACE_BETWEEN',
  counterAlign: 'CENTER',
});
const potBWindows = makeAutoFrame(potBBottom, { dir: 'VERTICAL', gap: 12, width: 960 });
makeText(potBWindows, "Today's inspection windows", { size: 22, weight: 'Extra Bold', color: C.NAVY });
const winTiles = makeAutoFrame(potBWindows, { dir: 'HORIZONTAL', gap: 12 });
for (const [d, w] of [['Mon', '8 to 10'], ['Tue', '10 to 12'], ['Wed', '12 to 2 · Full'], ['Thu', '2 to 4']]) {
  const t = makeAutoFrame(winTiles, {
    name: `Tile / ${d}`,
    dir: 'VERTICAL',
    bg: C.ICE,
    width: 220,
    padT: 14, padR: 16, padB: 14, padL: 16,
    gap: 4,
    stroke: C.NAVY,
    strokeWeight: 2,
  });
  makeText(t, d, { size: 14, weight: 'Bold', color: C.NAVY });
  makeText(t, w, { size: 16, weight: 'Bold', color: C.NAVY });
}
const potBPhoto = makeRect(potBBottom, 'Slot: pest-kitchen.jpg (Potential B)', 320, 140, C.NAVY);
imageSlots.kitchenPotentialB = potBPhoto.id;

return {
  pageId: page.id,
  createdNodeIds,
  imageSlots,
};
