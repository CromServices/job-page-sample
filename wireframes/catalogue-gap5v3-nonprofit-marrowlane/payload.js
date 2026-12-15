// Marrow Lane Community Pantry — Figma build payload (v3 Watermelon)
// Runs inside Figma Plugin API via use_figma

const PALETTE = {
  green: { r: 0x1F / 255, g: 0x7A / 255, b: 0x4C / 255 },      // #1F7A4C
  pink: { r: 0xFF / 255, g: 0x4D / 255, b: 0x6D / 255 },       // #FF4D6D
  mint: { r: 0x6F / 255, g: 0xD0 / 255, b: 0x8C / 255 },       // #6FD08C
  chalkPink: { r: 0xFF / 255, g: 0x8F / 255, b: 0xA3 / 255 },  // #FF8FA3
  blush: { r: 0xFF / 255, g: 0xE3 / 255, b: 0xE3 / 255 },      // #FFE3E3
  white: { r: 1, g: 1, b: 1 },                                  // #FFFFFF
  ink: { r: 0x0A / 255, g: 0x0A / 255, b: 0x0A / 255 },        // #0A0A0A
};

const solid = (color, opacity = 1) => [{ type: 'SOLID', color, opacity }];

const hardShadow = (offset = 6) => ([{
  type: 'DROP_SHADOW',
  color: { ...PALETTE.ink, a: 1 },
  offset: { x: offset, y: offset },
  radius: 0,
  spread: 0,
  visible: true,
  blendMode: 'NORMAL',
}]);

let DISPLAY_FONT = { family: 'Outfit', style: 'ExtraBold' };
let SEMI_FONT = { family: 'Outfit', style: 'SemiBold' };
let BODY_FONT = { family: 'Figtree', style: 'Regular' };
let BODY_BOLD = { family: 'Figtree', style: 'SemiBold' };

async function loadFonts() {
  const tryLoad = async (candidates) => {
    for (const f of candidates) {
      try {
        await figma.loadFontAsync(f);
        return f;
      } catch (e) {}
    }
    await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
    return { family: 'Inter', style: 'Regular' };
  };
  DISPLAY_FONT = await tryLoad([
    { family: 'Outfit', style: 'ExtraBold' },
    { family: 'Outfit', style: 'Bold' },
  ]);
  SEMI_FONT = await tryLoad([
    { family: 'Outfit', style: 'SemiBold' },
    { family: 'Outfit', style: 'Bold' },
  ]);
  BODY_FONT = await tryLoad([
    { family: 'Figtree', style: 'Regular' },
  ]);
  BODY_BOLD = await tryLoad([
    { family: 'Figtree', style: 'SemiBold' },
    { family: 'Figtree', style: 'Bold' },
  ]);
}

function mkFrame(parent, name, x, y, w, h, fill = PALETTE.white) {
  const f = figma.createFrame();
  f.name = name;
  f.x = x;
  f.y = y;
  f.resize(w, h);
  f.fills = fill ? solid(fill) : [];
  f.clipsContent = true;
  if (parent) parent.appendChild(f);
  return f;
}

function mkRect(parent, name, x, y, w, h, fill, opts = {}) {
  const r = figma.createRectangle();
  r.name = name;
  r.x = x;
  r.y = y;
  r.resize(w, h);
  r.fills = fill ? solid(fill, opts.opacity ?? 1) : [];
  if (opts.stroke) {
    r.strokes = solid(opts.stroke);
    r.strokeWeight = opts.strokeWeight ?? 1;
    r.strokeAlign = 'INSIDE';
    if (opts.dash) r.dashPattern = opts.dash;
  }
  if (opts.radius) r.cornerRadius = opts.radius;
  if (opts.shadow) r.effects = hardShadow(opts.shadow);
  if (opts.rotation) r.rotation = opts.rotation;
  parent.appendChild(r);
  return r;
}

function mkText(parent, str, x, y, size, color, opts = {}) {
  const t = figma.createText();
  t.fontName = opts.font || BODY_FONT;
  t.characters = str;
  t.fontSize = size;
  t.fills = solid(color);
  if (opts.lineHeight) t.lineHeight = { value: opts.lineHeight, unit: 'PIXELS' };
  if (opts.letterSpacing) t.letterSpacing = { value: opts.letterSpacing, unit: 'PERCENT' };
  if (opts.align) t.textAlignHorizontal = opts.align;
  if (opts.width) {
    t.resize(opts.width, 20);
    t.textAutoResize = 'HEIGHT';
  } else {
    t.textAutoResize = 'WIDTH_AND_HEIGHT';
  }
  t.x = x;
  t.y = y;
  parent.appendChild(t);
  return t;
}

function mkStitchLine(parent, x, y, len, vertical = false) {
  const l = figma.createLine();
  l.name = 'Stitch line';
  l.x = x;
  l.y = y;
  l.resize(len, 0);
  if (vertical) l.rotation = -90;
  l.strokes = solid(PALETTE.chalkPink);
  l.strokeWeight = 3;
  l.dashPattern = [12, 10];
  parent.appendChild(l);
  return l;
}

function mkTicket(parent, name, x, y, w, h, fill, title, subtitle, titleSize = 40) {
  const g = mkFrame(parent, name, x, y, w, h, fill);
  g.strokes = solid(PALETTE.ink);
  g.strokeWeight = 1;
  g.strokeAlign = 'INSIDE';
  g.effects = hardShadow(6);
  g.clipsContent = false;
  // Hole-punched notch on left
  const notch = figma.createEllipse();
  notch.name = 'Notch';
  notch.resize(16, 16);
  notch.x = 14;
  notch.y = Math.round(h / 2 - 8);
  notch.fills = solid(PALETTE.green);
  notch.strokes = solid(PALETTE.ink);
  notch.strokeWeight = 1;
  g.appendChild(notch);

  mkText(g, title, 44, Math.round(h / 2 - (subtitle ? 36 : 22)), titleSize, PALETTE.ink, {
    font: DISPLAY_FONT,
    letterSpacing: -2,
    width: w - 60,
  });
  if (subtitle) {
    mkText(g, subtitle, 44, Math.round(h / 2 + 14), 18, PALETTE.ink, {
      font: BODY_FONT,
      width: w - 60,
    });
  }
  return g;
}

function mkSlot(parent, name, x, y, w, h, label) {
  const r = mkRect(parent, name, x, y, w, h, PALETTE.green, { opacity: 0.25 });
  r.name = name;
  return r;
}

function mkHeader(parent, isPhone = false, activeNav = '') {
  if (isPhone) {
    const h = mkFrame(parent, 'Header (Phone)', 0, 0, 390, 68, PALETTE.green);
    mkText(h, 'Marrow Lane Community Pantry', 20, 23, 15, PALETTE.white, { font: DISPLAY_FONT });
    const btn = mkFrame(h, 'Menu button', 306, 16, 68, 36, PALETTE.green);
    btn.strokes = solid(PALETTE.white);
    btn.strokeWeight = 1.5;
    btn.cornerRadius = 4;
    mkText(btn, 'Menu', 14, 8, 15, PALETTE.white, { font: BODY_BOLD });
    return h;
  }
  const h = mkFrame(parent, 'Header (Desktop)', 0, 0, 1440, 88, PALETTE.green);
  mkText(h, 'Marrow Lane Community Pantry', 80, 30, 22, PALETTE.white, { font: DISPLAY_FONT, letterSpacing: -1 });
  const nav = [
    ['Get food', 660],
    ['What to expect', 768],
    ['Volunteer', 920],
    ['Give', 1028],
    ['Opening times', 1100],
  ];
  for (const [label, nx] of nav) {
    const isAct = label === activeNav;
    mkText(h, label, nx, 34, 16, isAct ? PALETTE.blush : PALETTE.white, {
      font: isAct ? BODY_BOLD : BODY_FONT,
    });
    if (isAct) mkRect(h, 'Active underline', nx, 58, label.length * 8.5, 2, PALETTE.pink);
  }
  const tog = mkFrame(h, 'Theme toggle', 1324, 26, 36, 36, PALETTE.green);
  tog.strokes = solid(PALETTE.white);
  tog.strokeWeight = 1.5;
  tog.cornerRadius = 18;
  mkText(tog, '◐', 10, 7, 18, PALETTE.white, { font: BODY_BOLD });
  return h;
}

function mkFooter(parent, y, isPhone = false) {
  if (isPhone) {
    const f = mkFrame(parent, 'Footer (Phone)', 0, y, 390, 420, PALETTE.green);
    mkText(f, 'Marrow Lane Community Pantry', 20, 40, 22, PALETTE.white, { font: DISPLAY_FONT, width: 350 });
    mkText(f, 'Volunteer-run community food pantry · Australia', 20, 78, 16, PALETTE.white, { width: 350 });
    mkText(f, 'Tue & Thu 10am–1pm · Fri 2pm–5pm · Sat 9am–12pm', 20, 118, 16, PALETTE.white, { width: 350 });
    mkText(f, 'Get food   Volunteer   Give   What to expect\nOpening times   Privacy & dignity   Accessibility   Office', 20, 180, 16, PALETTE.white, { lineHeight: 28, width: 350 });
    mkText(f, 'The look and the features can all change to suit you.', 20, 360, 14, PALETTE.blush, { width: 350 });
    return f;
  }
  const f = mkFrame(parent, 'Footer (Desktop)', 0, y, 1440, 360, PALETTE.green);
  mkText(f, 'Marrow Lane Community Pantry', 80, 56, 32, PALETTE.white, { font: DISPLAY_FONT, letterSpacing: -1 });
  mkText(f, 'Volunteer-run community food pantry · Australia', 80, 108, 18, PALETTE.white);
  mkText(f, 'Tue & Thu 10:00am–1:00pm · Fri 2:00pm–5:00pm · Sat 9:00am–12:00pm', 80, 144, 18, PALETTE.white);
  mkText(f, 'Get food\nWhat to expect\nOpening times', 780, 64, 18, PALETTE.white, { lineHeight: 34 });
  mkText(f, 'Volunteer\nGive\nPrivacy & dignity', 980, 64, 18, PALETTE.white, { lineHeight: 34 });
  mkText(f, 'Accessibility\nOffice', 1180, 64, 18, PALETTE.white, { lineHeight: 34 });
  mkStitchLine(f, 80, 276, 1280);
  mkText(f, 'The look and the features can all change to suit you.', 80, 300, 16, PALETTE.blush);
  return f;
}

const slots = {};

// ============================================================
// BUILD ALL 12 SITE FRAMES + 2 POTENTIAL FRAMES + STATES STRIP
// ============================================================
async function main() {
  await loadFonts();
  const page = figma.currentPage;
  page.name = 'Marrow Lane Community Pantry — v3';

  // ---------------- F1 HOME — DESKTOP (1440 x 3800) ----------------
  const f1d = mkFrame(page, 'F1 Home — Desktop', 0, 0, 1440, 3780, PALETTE.white);
  mkHeader(f1d, false, '');

  // Hero block (1440 x 760, green ground, 520x760 photo flush right of 1280 container)
  const hero = mkFrame(f1d, 'Hero Section', 0, 88, 1440, 760, PALETTE.green);
  // Subtle diagonal light band (white 8%)
  mkRect(hero, 'Door light band', 460, -80, 340, 960, PALETTE.white, { opacity: 0.08, rotation: -18 });
  // Hero photo slot: 520x760 at x=840 (flush to right of 1280 block at x=1360)
  slots.home_hero_desktop = mkSlot(hero, 'HERO_IMAGE_SLOT', 840, 0, 520, 760, 'nonprofit-hero.jpg');
  // Left 600px type on green
  mkText(hero, 'Come as you are.', 80, 96, 112, PALETTE.white, {
    font: DISPLAY_FONT,
    lineHeight: 104,
    letterSpacing: -2,
    width: 600,
  });
  mkText(hero, 'The door is open, the kettle is on, and nobody asks why.', 80, 326, 24, PALETTE.white, {
    font: BODY_FONT,
    lineHeight: 34,
    width: 580,
  });
  // Two shelf tickets straddling the seam (overlapping photo left edge at x=840 by 100px: 420+320=740.. wait: 840-220=620, 620+320=940 overlaps by 100px!)
  // Let's place Get food at x=80..400 and Help out at x=424..744? Wait: brief says "two shelf tickets straddle the seam, overlapping the photo's left edge by 100px"
  // At x=620, Help out (width 320) goes 620..940, overlapping x=840 by 100px! Get food at x=80..400 or stacked/side-by-side:
  // If Get food is x=276..596 and Help out is x=620..940 (24px apart), Help out overlaps photo by 100px!
  mkTicket(hero, 'Ticket: Get food', 276, 444, 320, 160, PALETTE.pink, 'Get food', 'Plan a visit or just turn up');
  mkTicket(hero, 'Ticket: Help out', 620, 444, 320, 160, PALETTE.mint, 'Help out', 'Pick a shift in a minute');

  // Section 2: Chalkboard sessions strip (1440 x 280)
  const chalk = mkFrame(f1d, 'Sessions Chalkboard', 0, 848, 1440, 280, PALETTE.ink);
  mkText(chalk, "This week's sessions", 80, 24, 24, PALETTE.white, { font: SEMI_FONT });
  const sessions = [
    ['Tue', '10:00am – 1:00pm', 'Plenty of space', 'plenty'],
    ['Thu', '10:00am – 1:00pm', 'Quiet session · plenty', 'plenty'],
    ['Fri', '2:00pm – 5:00pm', 'A few spots left', 'few'],
    ['Sat', '9:00am – 12:00pm', 'Full this week', 'full'],
  ];
  sessions.forEach(([day, time, status, kind], i) => {
    const sx = 80 + i * 328;
    const isFew = kind === 'few';
    const isPlenty = kind === 'plenty';
    const bg = isFew ? PALETTE.chalkPink : PALETTE.ink;
    const fg = isFew ? PALETTE.ink : PALETTE.white;
    const slab = mkFrame(chalk, `Session ${day}`, sx, 64, 296, 188, bg);
    slab.strokes = solid(isPlenty ? PALETTE.mint : isFew ? PALETTE.ink : PALETTE.white);
    slab.strokeWeight = isFew ? 1 : 2;
    mkText(slab, day, 24, 22, 48, fg, { font: DISPLAY_FONT, letterSpacing: -2 });
    mkText(slab, time, 24, 86, 18, fg, { font: BODY_BOLD });
    mkText(slab, status, 24, 134, 16, fg, { font: BODY_FONT });
  });

  // Section 3: A first visit in four plain steps (1440 x 640, green, 200px blush numerals, 48px diagonal drop, 3px dashed stitch line)
  const stepsBand = mkFrame(f1d, 'First visit in four steps', 0, 1128, 1440, 640, PALETTE.green);
  mkText(stepsBand, 'A first visit in four plain steps', 80, 56, 56, PALETTE.white, { font: DISPLAY_FONT, letterSpacing: -2 });
  mkStitchLine(stepsBand, 140, 230, 1140);
  const steps = [
    ['1', 'Walk straight in', 'No reception desk to explain yourself to. The door is open.'],
    ['2', 'Grab a cuppa', 'Put the kettle on or sit for a minute while you look around.'],
    ['3', "Pick what you'll use", 'Take a bag and choose the food and essentials your household needs.'],
    ['4', 'Head off when ready', 'No sign-out, no follow-up, and no questions asked.'],
  ];
  steps.forEach(([num, title, desc], i) => {
    const sx = 80 + i * 328;
    const sy = 156 + i * 48; // 48px diagonal drop per step
    mkText(stepsBand, num, sx, sy, 200, PALETTE.blush, { font: DISPLAY_FONT, lineHeight: 180, letterSpacing: -2 });
    mkText(stepsBand, title, sx, sy + 188, 32, PALETTE.white, { font: SEMI_FONT, lineHeight: 38, width: 290 });
    mkText(stepsBand, desc, sx, sy + 234, 18, PALETTE.white, { font: BODY_FONT, lineHeight: 28, width: 290 });
  });

  // Section 4: What we need most (white ground)
  const needsSec = mkFrame(f1d, 'What we need most', 0, 1768, 1440, 560, PALETTE.white);
  mkText(needsSec, 'What we need most', 80, 88, 56, PALETTE.green, { font: DISPLAY_FONT, letterSpacing: -2 });
  const needs = [
    ['Tinned tomatoes & soup', 'Low', 0.28, PALETTE.pink, PALETTE.ink],
    ['Long-life milk & oats', 'Getting there', 0.62, PALETTE.mint, PALETTE.ink],
    ['Rice & dry pasta', 'Full', 0.92, PALETTE.green, PALETTE.white],
  ];
  needs.forEach(([label, state, pct, fill, txtCol], i) => {
    const ny = 188 + i * 116;
    const track = mkFrame(needsSec, `Need ${label}`, 80, ny, 1280, 96, PALETTE.blush);
    track.strokes = solid(PALETTE.ink);
    track.strokeWeight = 1;
    mkRect(track, 'Bar fill', 0, 0, Math.round(1280 * pct), 96, fill);
    mkText(track, label, 28, 32, 24, txtCol, { font: DISPLAY_FONT });
    mkText(track, state, 1080, 34, 20, PALETTE.ink, { font: BODY_BOLD });
  });

  // Section 5: How the pantry runs (white ground, bleeding packing photo on right edge)
  const runsSec = mkFrame(f1d, 'How the pantry runs', 0, 2328, 1440, 620, PALETTE.white);
  mkText(runsSec, 'Run by neighbours, stocked by local grocers and kitchens.', 80, 80, 56, PALETTE.green, {
    font: DISPLAY_FONT, lineHeight: 60, letterSpacing: -2, width: 520,
  });
  mkText(runsSec, 'Marrow Lane Community Pantry is run entirely by local volunteers across four weekly sessions.\n\nGroceries come from partner markets, bakeries and neighbours who drop off what is needed most each week.\n\nNo referrals, no means tests and no forms to prove you belong here.', 640, 88, 18, PALETTE.ink, {
    font: BODY_FONT, lineHeight: 28, width: 380,
  });
  // Bleeding off the right edge of the 1440 page (x=1040, w=400, h=533 -> 3:4)
  slots.home_packing_desktop = mkSlot(runsSec, 'PACKING_IMAGE_SLOT', 1040, 44, 400, 533, 'nonprofit-packing.jpg');

  // Section 6: News (white ground, 3 ticket cards with 6px hard shadow, #FF4D6D top tab)
  const newsSec = mkFrame(f1d, 'News', 0, 2948, 1440, 472, PALETTE.white);
  mkText(newsSec, 'Pantry news', 80, 40, 56, PALETTE.green, { font: DISPLAY_FONT, letterSpacing: -2 });
  const posts = [
    ['Session update', 'Thursday quiet hour is open', 'Lower lights, fewer people and extra time to browse without a rush.'],
    ['This week', 'Tinned tomatoes and oats needed', 'Our dry shelves are full of pasta, so please focus on tins and breakfast staples.'],
    ['Thank you', 'Fresh loaves from local bakers', 'Three neighbourhood bakeries now drop off surplus bread every Friday morning.'],
  ];
  posts.forEach(([tag, title, body], i) => {
    const cx = 80 + i * 432;
    const card = mkFrame(newsSec, `News ${i + 1}`, cx, 132, 400, 280, PALETTE.white);
    card.strokes = solid(PALETTE.ink);
    card.strokeWeight = 1;
    card.effects = hardShadow(6);
    const tab = mkFrame(card, 'Top tab', 0, 0, 400, 44, PALETTE.pink);
    mkText(tab, tag.toUpperCase(), 20, 12, 14, PALETTE.ink, { font: BODY_BOLD, letterSpacing: 4 });
    mkText(card, title, 24, 68, 28, PALETTE.ink, { font: SEMI_FONT, lineHeight: 34, width: 352 });
    mkText(card, body, 24, 152, 18, PALETTE.ink, { font: BODY_FONT, lineHeight: 26, width: 352 });
  });

  mkFooter(f1d, 3420, false);

  // ---------------- F1 HOME — PHONE (390 wide) ----------------
  const f1p = mkFrame(page, 'F1 Home — Phone', 1520, 0, 390, 3700, PALETTE.white);
  mkHeader(f1p, true, '');
  const pHero = mkFrame(f1p, 'Hero (Phone)', 0, 68, 390, 860, PALETTE.green);
  mkText(pHero, 'Come as you are.', 20, 32, 52, PALETTE.white, { font: DISPLAY_FONT, lineHeight: 52, letterSpacing: -2, width: 350 });
  mkText(pHero, 'The door is open, the kettle is on, and nobody asks why.', 20, 152, 18, PALETTE.white, { lineHeight: 26, width: 350 });
  mkTicket(pHero, 'Ticket: Get food', 20, 232, 350, 128, PALETTE.pink, 'Get food', 'Plan a visit or just turn up', 32);
  mkTicket(pHero, 'Ticket: Help out', 20, 380, 350, 128, PALETTE.mint, 'Help out', 'Pick a shift in a minute', 32);
  slots.home_hero_phone = mkSlot(pHero, 'HERO_IMAGE_SLOT_PHONE', 0, 540, 390, 300, 'nonprofit-hero.jpg');

  const pChalk = mkFrame(f1p, 'Sessions (Phone)', 0, 928, 390, 620, PALETTE.ink);
  mkText(pChalk, "This week's sessions", 20, 28, 24, PALETTE.white, { font: SEMI_FONT });
  sessions.forEach(([day, time, status, kind], i) => {
    const sy = 76 + i * 128;
    const isFew = kind === 'few';
    const bg = isFew ? PALETTE.chalkPink : PALETTE.ink;
    const fg = isFew ? PALETTE.ink : PALETTE.white;
    const slab = mkFrame(pChalk, `Session ${day}`, 20, sy, 350, 112, bg);
    slab.strokes = solid(kind === 'plenty' ? PALETTE.mint : isFew ? PALETTE.ink : PALETTE.white);
    slab.strokeWeight = isFew ? 1 : 2;
    mkText(slab, `${day} · ${time}`, 20, 20, 22, fg, { font: DISPLAY_FONT });
    mkText(slab, status, 20, 58, 16, fg);
  });

  const pSteps = mkFrame(f1p, 'Steps (Phone)', 0, 1548, 390, 820, PALETTE.green);
  mkText(pSteps, 'A first visit in four plain steps', 20, 40, 40, PALETTE.white, { font: DISPLAY_FONT, lineHeight: 44, width: 350 });
  mkStitchLine(pSteps, 36, 160, 600, true);
  steps.forEach(([num, title, desc], i) => {
    const sy = 152 + i * 160;
    mkText(pSteps, num, 56, sy, 64, PALETTE.blush, { font: DISPLAY_FONT });
    mkText(pSteps, title, 116, sy + 6, 24, PALETTE.white, { font: SEMI_FONT, width: 254 });
    mkText(pSteps, desc, 116, sy + 42, 17, PALETTE.white, { lineHeight: 24, width: 254 });
  });

  const pNeeds = mkFrame(f1p, 'Needs (Phone)', 0, 2368, 390, 440, PALETTE.white);
  mkText(pNeeds, 'What we need most', 20, 40, 40, PALETTE.green, { font: DISPLAY_FONT, width: 350 });
  needs.forEach(([label, state, pct, fill, txtCol], i) => {
    const ny = 112 + i * 96;
    const track = mkFrame(pNeeds, `Need ${label}`, 20, ny, 350, 76, PALETTE.blush);
    track.strokes = solid(PALETTE.ink);
    mkRect(track, 'Fill', 0, 0, Math.round(350 * pct), 76, fill);
    mkText(track, `${label} (${state})`, 16, 26, 17, txtCol, { font: BODY_BOLD, width: 318 });
  });

  const pRuns = mkFrame(f1p, 'How it runs (Phone)', 0, 2808, 390, 472, PALETTE.white);
  mkText(pRuns, 'Run by neighbours, stocked by local grocers.', 20, 24, 32, PALETTE.green, { font: DISPLAY_FONT, lineHeight: 36, width: 350 });
  slots.home_packing_phone = mkSlot(pRuns, 'PACKING_IMAGE_SLOT_PHONE', 30, 140, 360, 300, 'nonprofit-packing.jpg');
  mkFooter(f1p, 3280, true);

  // ---------------- F2 GET FOOD — DESKTOP (1440 x 1560) ----------------
  const f2d = mkFrame(page, 'F2 Get food — Desktop', 2040, 0, 1440, 1560, PALETTE.white);
  mkHeader(f2d, false, 'Get food');
  const f2Head = mkFrame(f2d, 'Page Header', 0, 88, 1440, 280, PALETTE.green);
  mkText(f2Head, 'Plan your visit', 80, 64, 88, PALETTE.white, { font: DISPLAY_FONT, letterSpacing: -2 });
  mkText(f2Head, 'No ID. No proof. No reason asked.', 80, 178, 24, PALETTE.white, { font: BODY_FONT });

  // Left stepper (640px)
  const stepCol = mkFrame(f2d, 'Stepper Column', 80, 424, 640, 720, PALETTE.white);
  mkText(stepCol, '1. Pick a session', 0, 0, 24, PALETTE.ink, { font: SEMI_FONT });
  const chipData = [['Tue 10am', true], ['Thu 10am', false], ['Fri 2pm', false], ['Sat 9am', false]];
  chipData.forEach(([lbl, sel], i) => {
    const ch = mkFrame(stepCol, `Session ${lbl}`, i * 136, 40, 120, 96, sel ? PALETTE.mint : PALETTE.white);
    ch.strokes = solid(sel ? PALETTE.ink : PALETTE.green);
    ch.strokeWeight = sel ? 2 : 1.5;
    if (sel) ch.effects = hardShadow(4);
    mkText(ch, lbl, 16, 36, 18, PALETTE.ink, { font: BODY_BOLD });
  });
  mkText(stepCol, '2. Household size & dietary', 0, 168, 24, PALETTE.ink, { font: SEMI_FONT });
  const diets = [['Vegetarian', true], ['Halal', false], ['Gluten-free', false], ['No nuts', true], ['Baby items', false], ['Pet food', false]];
  diets.forEach(([lbl, sel], i) => {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const ch = mkFrame(stepCol, `Diet ${lbl}`, col * 156, 210 + row * 56, 144, 44, sel ? PALETTE.mint : PALETTE.white);
    ch.strokes = solid(sel ? PALETTE.ink : PALETTE.green);
    ch.strokeWeight = 1.5;
    ch.cornerRadius = 6;
    mkText(ch, lbl, 16, 11, 16, PALETTE.ink, { font: BODY_BOLD });
  });
  mkText(stepCol, '3. First name (optional)', 0, 344, 24, PALETTE.ink, { font: SEMI_FONT });
  const inp = mkFrame(stepCol, 'First name input', 0, 386, 440, 52, PALETTE.white);
  inp.strokes = solid(PALETTE.green);
  inp.strokeWeight = 2;
  mkText(inp, 'Sam', 16, 14, 18, PALETTE.ink);

  // Right sticky Visit Card (480 x 340, #FFE3E3, notched, 6px hard shadow, -3 deg)
  const vCard = mkFrame(f2d, 'Visit Card (Done)', 840, 432, 480, 340, PALETTE.blush);
  vCard.strokes = solid(PALETTE.ink);
  vCard.strokeWeight = 1;
  vCard.effects = hardShadow(6);
  vCard.rotation = 3;
  mkText(vCard, 'TUE-10-A7K', 36, 36, 40, PALETTE.ink, { font: DISPLAY_FONT, letterSpacing: -2 });
  mkRect(vCard, 'Green seam', 36, 94, 408, 3, PALETTE.green);
  mkText(vCard, 'Tue 10:00am · Household of 2\nVegetarian · No nuts · Sam', 36, 120, 18, PALETTE.ink, { lineHeight: 28, width: 408 });
  mkText(vCard, 'You can also just turn up.', 36, 268, 18, PALETTE.ink, { font: BODY_BOLD });
  mkTicket(f2d, 'Save to phone', 840, 810, 224, 60, PALETTE.pink, 'Save to phone', '', 20);
  mkTicket(f2d, 'Print', 1096, 810, 224, 60, PALETTE.mint, 'Print', '', 20);
  mkFooter(f2d, 1200, false);

  // ---------------- F2 GET FOOD — PHONE (390 wide) ----------------
  const f2p = mkFrame(page, 'F2 Get food — Phone', 3560, 0, 390, 1340, PALETTE.white);
  mkHeader(f2p, true, '');
  const f2pH = mkFrame(f2p, 'Header (Phone)', 0, 68, 390, 180, PALETTE.green);
  mkText(f2pH, 'Plan your visit', 20, 32, 44, PALETTE.white, { font: DISPLAY_FONT });
  mkText(f2pH, 'No ID. No proof. No reason asked.', 20, 96, 18, PALETTE.white);
  // Sticky 72px summary bar
  const sticky = mkFrame(f2p, 'Sticky Visit Bar', 0, 248, 390, 72, PALETTE.green);
  sticky.strokes = solid(PALETTE.white);
  mkText(sticky, 'Visit card: TUE-10-A7K · Tap to open', 20, 24, 17, PALETTE.white, { font: BODY_BOLD });
  // Wrapping chip rows (no horizontal overflow)
  mkText(f2p, 'Pick a session', 20, 344, 22, PALETTE.ink, { font: SEMI_FONT });
  chipData.forEach(([lbl, sel], i) => {
    const r = Math.floor(i / 2);
    const c = i % 2;
    const ch = mkFrame(f2p, `Chip ${lbl}`, 20 + c * 180, 384 + r * 80, 168, 68, sel ? PALETTE.mint : PALETTE.white);
    ch.strokes = solid(sel ? PALETTE.ink : PALETTE.green);
    ch.strokeWeight = 1.5;
    mkText(ch, lbl, 16, 22, 17, PALETTE.ink, { font: BODY_BOLD });
  });
  mkFooter(f2p, 920, true);

  // ---------------- F3 WHAT TO EXPECT — DESKTOP (1440) & PHONE (390) ----------------
  const f3d = mkFrame(page, 'F3 What to expect — Desktop', 4080, 0, 1440, 2900, PALETTE.white);
  mkHeader(f3d, false, 'What to expect');
  const f3H = mkFrame(f3d, 'Header Band', 0, 88, 1440, 480, PALETTE.green);
  slots.expect_welcome = mkSlot(f3H, 'WELCOME_IMAGE_SLOT', 680, 52, 760, 428, 'nonprofit-welcome.jpg');
  mkRect(f3H, 'Hard green overlap', 0, 0, 740, 480, PALETTE.green);
  mkText(f3H, 'What to expect', 80, 150, 88, PALETTE.white, { font: DISPLAY_FONT, letterSpacing: -2, width: 600 });
  mkText(f3H, 'A plain walk-through of your first visit.', 80, 268, 24, PALETTE.white, { width: 560 });

  const walk = [
    ['01', 'Where to park', 'Free spaces out front and level access from the street.'],
    ['02', 'The door', 'The main hall door stands open during every session.'],
    ['03', 'The greeting', 'A volunteer says hello and offers a cuppa. Nobody asks why you are here.'],
    ['04', 'How choosing works', 'Take a bag and pick the items your household will actually use.'],
    ['05', 'What to bring', 'Just yourself, or a reusable bag if you have one.'],
    ['06', 'How long', 'Stay five minutes or half an hour. There is no rush.'],
  ];
  walk.forEach(([num, title, desc], i) => {
    const ry = 568 + i * 320;
    const row = mkFrame(f3d, `Step ${num}`, 0, ry, 1440, 320, PALETTE.white);
    const slabX = i % 2 === 0 ? 80 : 760;
    const txtX = i % 2 === 0 ? 760 : 80;
    const slab = mkFrame(row, `Number slab ${num}`, slabX, 32, 600, 256, PALETTE.green);
    mkText(slab, num, 40, 36, 140, PALETTE.blush, { font: DISPLAY_FONT });
    mkText(row, title, txtX, 72, 40, PALETTE.green, { font: DISPLAY_FONT, width: 560 });
    mkText(row, desc, txtX, 134, 20, PALETTE.ink, { lineHeight: 30, width: 560 });
  });
  const acc = mkFrame(f3d, 'Access & Quiet time', 80, 2500, 1280, 140, PALETTE.blush);
  mkText(acc, 'Access notes: step-free ramp, wide aisles, accessible toilet and seating.', 32, 48, 20, PALETTE.ink, { font: BODY_BOLD, width: 720 });
  const quiet = mkFrame(acc, 'Quiet session slab', 820, 24, 428, 92, PALETTE.mint);
  quiet.strokes = solid(PALETTE.ink);
  mkText(quiet, 'Quiet-time session: Thu 10am–1pm', 24, 34, 20, PALETTE.ink, { font: BODY_BOLD });
  mkFooter(f3d, 2680, false);

  const f3p = mkFrame(page, 'F3 What to expect — Phone', 5600, 0, 390, 1800, PALETTE.white);
  mkHeader(f3p, true, '');
  const f3pH = mkFrame(f3p, 'Header (Phone)', 0, 68, 390, 260, PALETTE.green);
  mkText(f3pH, 'What to expect', 20, 40, 48, PALETTE.white, { font: DISPLAY_FONT });
  walk.forEach(([num, title, desc], i) => {
    const ry = 348 + i * 168;
    mkText(f3p, `${num} · ${title}`, 20, ry, 24, PALETTE.green, { font: DISPLAY_FONT, width: 350 });
    mkText(f3p, desc, 20, ry + 36, 17, PALETTE.ink, { lineHeight: 25, width: 350 });
  });
  mkFooter(f3p, 1380, true);

  // ---------------- F4 VOLUNTEER — DESKTOP (1440) & PHONE (390) ----------------
  const f4d = mkFrame(page, 'F4 Volunteer — Desktop', 6120, 0, 1440, 2100, PALETTE.white);
  mkHeader(f4d, false, 'Volunteer');
  const f4H = mkFrame(f4d, 'Header Band', 0, 88, 1440, 280, PALETTE.green);
  mkText(f4H, 'Volunteer with us', 80, 84, 88, PALETTE.white, { font: DISPLAY_FONT, letterSpacing: -2 });

  const roles = [
    ['Sorting & stocking', PALETTE.pink],
    ['Front desk & welcome', PALETTE.mint],
    ['Driving & pick-ups', PALETTE.blush],
    ['Packing', PALETTE.pink],
    ['Weekend market stall', PALETTE.mint],
    ['Kitchen help', PALETTE.blush],
  ];
  slots.volunteer_packing = mkSlot(f4d, 'VOLUNTEER_PACKING_SLOT', 940, 420, 420, 560, 'nonprofit-packing.jpg');
  roles.forEach(([rName, col], i) => {
    const colIdx = i % 2;
    const rowIdx = Math.floor(i / 2);
    mkTicket(f4d, `Role ${rName}`, 80 + colIdx * 404, 420 + rowIdx * 240, 380, 220, col, rName, '2–3 hours · no experience needed', 28);
  });

  // Week-view roster (#0A0A0A chalkboard, #1F7A4C header row)
  const roster = mkFrame(f4d, 'Shift Roster', 80, 1180, 1280, 480, PALETTE.ink);
  mkFrame(roster, 'Roster Header Row', 0, 0, 1280, 64, PALETTE.green);
  mkText(roster, 'Role                    Tue              Thu              Fri              Sat', 32, 20, 20, PALETTE.white, { font: DISPLAY_FONT });
  roles.forEach(([rName], i) => {
    const ry = 84 + i * 62;
    mkText(roster, rName, 32, ry, 18, PALETTE.white, { font: BODY_BOLD });
    mkText(roster, '✓✓ plenty        ✓ a few          ✓✓ plenty        full', 320, ry, 18, PALETTE.chalkPink);
  });
  mkFooter(f4d, 1740, false);

  const f4p = mkFrame(page, 'F4 Volunteer — Phone', 7640, 0, 390, 1440, PALETTE.white);
  mkHeader(f4p, true, '');
  const f4pH = mkFrame(f4p, 'Header (Phone)', 0, 68, 390, 180, PALETTE.green);
  mkText(f4pH, 'Volunteer', 20, 48, 48, PALETTE.white, { font: DISPLAY_FONT });
  roles.slice(0, 3).forEach(([rName, col], i) => {
    mkTicket(f4p, `Role ${rName}`, 20, 272 + i * 144, 350, 120, col, rName, '2–3 hours', 24);
  });
  mkFooter(f4p, 1020, true);

  // ---------------- F5 GIVE — DESKTOP (1440) & PHONE (390) ----------------
  const f5d = mkFrame(page, 'F5 Give — Desktop', 8160, 0, 1440, 1720, PALETTE.white);
  mkHeader(f5d, false, 'Give');
  const f5H = mkFrame(f5d, 'Header Band', 0, 88, 1440, 280, PALETTE.green);
  mkText(f5H, 'Give to the pantry', 80, 84, 88, PALETTE.white, { font: DISPLAY_FONT, letterSpacing: -2 });
  // 3 ticket tabs
  mkTicket(f5d, 'Tab: Money', 80, 408, 280, 72, PALETTE.white, 'Money', '', 24);
  mkTicket(f5d, 'Tab: Goods (Active)', 384, 408, 280, 72, PALETTE.pink, 'Goods', '', 24);
  mkTicket(f5d, 'Tab: Food drive', 688, 408, 320, 72, PALETTE.white, 'Host a food drive', '', 24);
  mkRect(f5d, '8px green rule', 80, 504, 1280, 8, PALETTE.green);
  slots.give_welcome = mkSlot(f5d, 'GIVE_WELCOME_SLOT', 80, 520, 1280, 360, 'nonprofit-welcome.jpg');
  mkText(f5d, 'Drop-off times: Tue & Thu 9:30am–1:00pm · Fri 1:30pm–5:00pm · Sat 8:30am–12:00pm', 80, 920, 20, PALETTE.ink, { font: BODY_BOLD });
  // Money tab variant card
  const mCard = mkFrame(f5d, 'Money Tab Variant', 80, 980, 1280, 300, PALETTE.blush);
  mCard.strokes = solid(PALETTE.ink);
  mkText(mCard, 'Give money (Once or Monthly — enter any amount)', 36, 36, 28, PALETTE.ink, { font: DISPLAY_FONT });
  const amt = mkFrame(mCard, 'Free amount input', 36, 96, 360, 56, PALETTE.white);
  amt.strokes = solid(PALETTE.green);
  amt.strokeWeight = 2;
  mkText(amt, 'Enter amount', 16, 16, 18, PALETTE.ink);
  mkText(mCard, 'No suggested figures. Donations go directly to fresh produce and hall running costs.', 36, 176, 18, PALETTE.ink, { width: 900 });
  mkFooter(f5d, 1360, false);

  const f5p = mkFrame(page, 'F5 Give — Phone', 9680, 0, 390, 1200, PALETTE.white);
  mkHeader(f5p, true, '');
  const f5pH = mkFrame(f5p, 'Header (Phone)', 0, 68, 390, 180, PALETTE.green);
  mkText(f5pH, 'Give', 20, 48, 48, PALETTE.white, { font: DISPLAY_FONT });
  mkText(f5p, 'Goods · Money · Host a food drive', 20, 280, 20, PALETTE.green, { font: BODY_BOLD });
  mkFooter(f5p, 780, true);

  // ---------------- F6 OPENING TIMES — DESKTOP (1440) & PHONE (390) ----------------
  const f6d = mkFrame(page, 'F6 Opening times — Desktop', 10200, 0, 1440, 1500, PALETTE.white);
  mkHeader(f6d, false, 'Opening times');
  const f6H = mkFrame(f6d, 'Header Band', 0, 88, 1440, 280, PALETTE.green);
  mkText(f6H, 'Opening times', 80, 84, 88, PALETTE.white, { font: DISPLAY_FONT, letterSpacing: -2 });
  sessions.forEach(([day, time, status, kind], i) => {
    const sx = 80 + i * 328;
    const slab = mkFrame(f6d, `Slab ${day}`, sx, 408, 296, 180, kind === 'few' ? PALETTE.chalkPink : PALETTE.mint);
    slab.strokes = solid(PALETTE.ink);
    mkText(slab, day, 24, 24, 40, PALETTE.ink, { font: DISPLAY_FONT });
    mkText(slab, time, 24, 80, 18, PALETTE.ink, { font: BODY_BOLD });
    mkText(slab, status, 24, 118, 16, PALETTE.ink);
  });
  // Drawn plan of hall entrance (#1F7A4C lines on white, #FF4D6D arrow)
  const plan = mkFrame(f6d, 'Hall Entrance Plan', 80, 640, 1280, 420, PALETTE.white);
  plan.strokes = solid(PALETTE.green);
  plan.strokeWeight = 3;
  mkRect(plan, 'Hall walls', 80, 60, 720, 300, PALETTE.white, { stroke: PALETTE.green, strokeWeight: 4 });
  mkRect(plan, 'Door opening', 796, 150, 12, 120, PALETTE.white);
  mkRect(plan, 'Pink door arrow', 840, 198, 96, 24, PALETTE.pink);
  mkText(plan, 'Open door →', 830, 160, 20, PALETTE.ink, { font: BODY_BOLD });
  mkText(plan, 'Kettle & welcome table\nStep-free ramp from cross street\nAustralia', 120, 140, 22, PALETTE.green, { font: DISPLAY_FONT, lineHeight: 36 });
  mkFooter(f6d, 1140, false);

  const f6p = mkFrame(page, 'F6 Opening times — Phone', 11720, 0, 390, 1200, PALETTE.white);
  mkHeader(f6p, true, '');
  const f6pH = mkFrame(f6p, 'Header (Phone)', 0, 68, 390, 180, PALETTE.green);
  mkText(f6pH, 'Opening times', 20, 48, 44, PALETTE.white, { font: DISPLAY_FONT });
  mkFooter(f6p, 780, true);

  // ---------------- POTENTIAL FRAME A (1440 x 2700) ----------------
  const potA = mkFrame(page, 'Potential: through the open door', 0, 4000, 1440, 2700, PALETTE.green);
  // State 1: Outside (0..900)
  const s1 = mkFrame(potA, 'State 1: Outside', 0, 0, 1440, 900, PALETTE.green);
  mkText(s1, 'Come as you are.', 80, 120, 160, PALETTE.white, { font: DISPLAY_FONT, lineHeight: 152, letterSpacing: -2, width: 960 });
  mkText(s1, 'No ID. No proof. No reason asked.', 80, 460, 24, PALETTE.white);
  mkTicket(s1, 'Get food', 80, 540, 320, 160, PALETTE.pink, 'Get food', 'Plan a visit');
  mkTicket(s1, 'Help out', 424, 540, 320, 160, PALETTE.mint, 'Help out', 'Join a shift');

  // State 2: Doorway (900..1800)
  const s2 = mkFrame(potA, 'State 2: Doorway', 0, 900, 1440, 900, PALETTE.green);
  slots.potential_door = mkSlot(s2, 'POTENTIAL_DOOR_SLOT', 440, 20, 560, 860, 'nonprofit-hero.jpg');
  slots.potential_door.topLeftRadius = 280;
  slots.potential_door.topRightRadius = 280;
  mkRect(s2, 'Left door panel', 0, 0, 380, 900, PALETTE.green);
  mkRect(s2, 'Right door panel', 1060, 0, 380, 900, PALETTE.green);
  mkStitchLine(s2, 380, 0, 900, true);
  mkStitchLine(s2, 1060, 0, 900, true);

  // State 3: Table (1800..2700)
  const s3 = mkFrame(potA, 'State 3: Table', 0, 1800, 1440, 900, PALETTE.green);
  slots.potential_table = mkSlot(s3, 'POTENTIAL_TABLE_SLOT', 80, 70, 1280, 760, 'nonprofit-welcome.jpg');
  const pCard = mkFrame(s3, 'Visit Card Unfolded', 120, 440, 480, 340, PALETTE.blush);
  pCard.strokes = solid(PALETTE.ink);
  pCard.effects = hardShadow(6);
  mkText(pCard, 'TUE-10-A7K', 36, 40, 40, PALETTE.ink, { font: DISPLAY_FONT });
  mkText(pCard, 'You can also just turn up.', 36, 120, 20, PALETTE.ink);

  // ---------------- POTENTIAL FRAME B (1440 x 1100) ----------------
  const potB = mkFrame(page, 'Potential: volunteer roster', 1560, 4000, 1440, 1100, PALETTE.white);
  const pbH = mkFrame(potB, 'Green Header', 0, 0, 1440, 240, PALETTE.green);
  mkText(pbH, 'Shifts this week', 80, 68, 88, PALETTE.white, { font: DISPLAY_FONT, letterSpacing: -2 });
  const board = mkFrame(potB, 'Chalkboard Roster', 80, 280, 820, 620, PALETTE.ink);
  mkText(board, 'Sorting · Welcome · Driving · Packing · Market · Kitchen', 32, 32, 24, PALETTE.white, { font: SEMI_FONT, width: 756 });
  mkTicket(board, 'Selected shift', 32, 112, 220, 88, PALETTE.pink, 'Thu · Packing', 'A few left', 20);
  const gapCell = mkFrame(board, 'Gap cell', 280, 112, 220, 88, PALETTE.ink);
  gapCell.strokes = solid(PALETTE.chalkPink);
  gapCell.strokeWeight = 2;
  gapCell.dashPattern = [8, 6];
  mkText(gapCell, 'Fri · Driving', 20, 28, 18, PALETTE.white, { font: BODY_BOLD });

  slots.potential_packing = mkSlot(potB, 'POTENTIAL_PACKING_SLOT', 1100, 320, 300, 400, 'nonprofit-packing.jpg');
  const suCard = mkFrame(potB, 'Sign-up Card', 940, 280, 420, 480, PALETTE.blush);
  suCard.strokes = solid(PALETTE.ink);
  suCard.effects = hardShadow(6);
  mkText(suCard, 'Sign up in a minute', 28, 28, 28, PALETTE.ink, { font: DISPLAY_FONT });
  mkText(suCard, 'First name · Contact · This week / Weekly for a month\nI have a group', 28, 88, 18, PALETTE.ink, { lineHeight: 30, width: 364 });

  // ---------------- INTERACTIVE STATES STRIP ----------------
  const states = mkFrame(page, 'Interactive States Strip', 3120, 4000, 1440, 420, PALETTE.white);
  mkText(states, 'Interactive states (Light & Dark)', 80, 32, 32, PALETTE.green, { font: DISPLAY_FONT });
  mkTicket(states, 'Button Default', 80, 100, 240, 72, PALETTE.pink, 'Get food', '', 24);
  const hov = mkTicket(states, 'Button Hover', 344, 100, 240, 72, PALETTE.mint, 'Help out', '', 24);
  hov.strokes = solid(PALETTE.ink);
  hov.strokeWeight = 2;
  const foc = mkFrame(states, 'Focus State', 608, 100, 240, 72, PALETTE.white);
  foc.strokes = solid(PALETTE.green);
  foc.strokeWeight = 3;
  mkText(foc, 'Focus ring 3px', 28, 24, 18, PALETTE.ink, { font: BODY_BOLD });
  const darkPanel = mkFrame(states, 'Dark Mode Sample', 880, 100, 480, 240, PALETTE.ink);
  mkFrame(darkPanel, 'Dark Green Field', 24, 24, 432, 120, PALETTE.green);
  mkText(darkPanel, 'Dark ground #0A0A0A + Green #1F7A4C + White text', 36, 68, 18, PALETTE.white, { font: BODY_BOLD, width: 400 });

  return {
    pageId: page.id,
    frames: {
      f1_desktop: f1d.id,
      f1_phone: f1p.id,
      f2_desktop: f2d.id,
      f2_phone: f2p.id,
      f3_desktop: f3d.id,
      f3_phone: f3p.id,
      f4_desktop: f4d.id,
      f4_phone: f4p.id,
      f5_desktop: f5d.id,
      f5_phone: f5p.id,
      f6_desktop: f6d.id,
      f6_phone: f6p.id,
      potential_a: potA.id,
      potential_b: potB.id,
      states_strip: states.id,
    },
    slots: Object.fromEntries(Object.entries(slots).map(([k, v]) => [k, v.id])),
  };
}

return await main();
