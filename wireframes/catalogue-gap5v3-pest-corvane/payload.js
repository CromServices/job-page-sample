// Corvane Pest Control (v2, Neon Citrus) — Figma Plugin API payload
// Palette: #F4FF61, #B8F94A, #4FE08A, #12B5A6, #0A5C7A (no white, black, or grey)
// Font: Inter only

await Promise.all([
  figma.loadFontAsync({ family: "Inter", style: "Regular" }),
  figma.loadFontAsync({ family: "Inter", style: "Medium" }),
  figma.loadFontAsync({ family: "Inter", style: "Semi Bold" }),
  figma.loadFontAsync({ family: "Inter", style: "Bold" }),
]);

const page = figma.currentPage;
page.name = "Corvane Pest Control — Neon Citrus";

const C = {
  yellow: { r: 244 / 255, g: 255 / 255, b: 97 / 255 },  // #F4FF61
  lime:   { r: 184 / 255, g: 249 / 255, b: 74 / 255 },  // #B8F94A
  mint:   { r: 79 / 255,  g: 224 / 255, b: 138 / 255 }, // #4FE08A
  aqua:   { r: 18 / 255,  g: 181 / 255, b: 166 / 255 }, // #12B5A6
  teal:   { r: 10 / 255,  g: 92 / 255,  b: 122 / 255 }, // #0A5C7A
};

const solid = (color, opacity = 1) => [{ type: "SOLID", color, opacity }];

function makeBox(parent, { name, x = 0, y = 0, w, h, fill, stroke, strokeW = 0, radius = 0, rot = 0 }) {
  const r = figma.createRectangle();
  r.name = name || "Box";
  r.resize(w, h);
  r.x = x;
  r.y = y;
  r.fills = fill ? solid(fill) : [];
  if (stroke && strokeW > 0) {
    r.strokes = solid(stroke);
    r.strokeWeight = strokeW;
    r.strokeAlign = "INSIDE";
  }
  if (radius) r.cornerRadius = radius;
  if (rot) r.rotation = rot;
  parent.appendChild(r);
  return r;
}

function makeText(parent, { text, x = 0, y = 0, w = null, size = 18, style = "Regular", color = C.yellow, lh = null, ls = 0, align = "LEFT", name = null }) {
  const t = figma.createText();
  t.name = name || text.slice(0, 28);
  t.fontName = { family: "Inter", style };
  t.fontSize = size;
  t.fills = solid(color);
  t.textAlignHorizontal = align;
  if (lh) t.lineHeight = { unit: "PIXELS", value: lh };
  if (ls) t.letterSpacing = { unit: "PERCENT", value: ls };
  t.characters = text;
  if (w !== null) {
    t.resize(w, 20);
    t.textAutoResize = "HEIGHT";
  } else {
    t.textAutoResize = "WIDTH_AND_HEIGHT";
  }
  t.x = x;
  t.y = y;
  parent.appendChild(t);
  return t;
}

function makeFrame(parent, { name, x = 0, y = 0, w, h, fill = null, stroke = null, strokeW = 0, clip = false }) {
  const f = figma.createFrame();
  f.name = name;
  f.resize(w, h);
  f.x = x;
  f.y = y;
  f.fills = fill ? solid(fill) : [];
  if (stroke && strokeW > 0) {
    f.strokes = solid(stroke);
    f.strokeWeight = strokeW;
    f.strokeAlign = "INSIDE";
  }
  f.clipsContent = clip;
  parent.appendChild(f);
  return f;
}

function addPunchedCorner(parent, slabColor, x = 0, y = 0) {
  const e = figma.createEllipse();
  e.name = "Punched Corner";
  e.resize(24, 24);
  e.x = x - 12;
  e.y = y - 12;
  e.fills = solid(slabColor);
  parent.appendChild(e);
  return e;
}

function addRuleLines(parent, w, h, step = 28) {
  for (let y = 44; y < h - 16; y += step) {
    const l = figma.createRectangle();
    l.name = "Rule";
    l.resize(w - 48, 1);
    l.x = 24;
    l.y = y;
    l.fills = solid(C.lime, 0.6);
    parent.appendChild(l);
  }
}

function addCorrugatedEdge(parent, w, y) {
  makeBox(parent, { name: "Corrugated Edge", x: 0, y, w, h: 2, fill: C.lime });
  for (let x = 0; x < w; x += 8) {
    makeBox(parent, { name: "Rib", x, y: y + 2, w: 1, h: 3, fill: C.lime });
  }
}

function addChalkLine(parent, x, y, w, color) {
  let cx = x;
  while (cx < x + w) {
    const seg = Math.min(28, x + w - cx);
    makeBox(parent, { name: "Chalk", x: cx, y, w: seg, h: 4, fill: color });
    cx += 34;
  }
}

function addPictogram(parent, type, x, y, color) {
  const g = makeFrame(parent, { name: `Icon ${type}`, x, y, w: 36, h: 28 });
  if (type === "termites") {
    makeBox(g, { x: 2, y: 18, w: 32, h: 3, fill: color });
    makeBox(g, { x: 2, y: 23, w: 32, h: 2, fill: color });
    makeBox(g, { x: 8, y: 6, w: 2, h: 12, fill: color });
  } else if (type === "rodents") {
    makeBox(g, { x: 2, y: 10, w: 32, h: 3, fill: color });
    makeBox(g, { x: 2, y: 21, w: 32, h: 3, fill: color });
    makeBox(g, { x: 6, y: 13, w: 8, h: 8, fill: null, stroke: color, strokeW: 2 });
  } else if (type === "cockroaches") {
    makeBox(g, { x: 4, y: 12, w: 28, h: 12, fill: null, stroke: color, strokeW: 2 });
    makeBox(g, { x: 16, y: 4, w: 4, h: 8, fill: color });
  } else if (type === "ants") {
    makeBox(g, { x: 2, y: 20, w: 32, h: 4, fill: color });
    makeBox(g, { x: 8, y: 16, w: 4, h: 2, fill: color });
    makeBox(g, { x: 16, y: 16, w: 4, h: 2, fill: color });
    makeBox(g, { x: 24, y: 16, w: 4, h: 2, fill: color });
  } else if (type === "spiders") {
    makeBox(g, { x: 4, y: 4, w: 28, h: 2, fill: color });
    makeBox(g, { x: 4, y: 4, w: 2, h: 20, fill: color });
    makeBox(g, { x: 6, y: 12, w: 12, h: 2, fill: color, rot: -45 });
  } else if (type === "bedbugs") {
    makeBox(g, { x: 2, y: 14, w: 32, h: 8, fill: null, stroke: color, strokeW: 2 });
    makeBox(g, { x: 2, y: 8, w: 3, h: 18, fill: color });
  } else if (type === "wasps") {
    makeBox(g, { x: 2, y: 6, w: 32, h: 4, fill: color });
    makeBox(g, { x: 12, y: 10, w: 12, h: 12, fill: null, stroke: color, strokeW: 2, radius: 6 });
  } else if (type === "fleas") {
    makeBox(g, { x: 4, y: 10, w: 28, h: 12, fill: null, stroke: color, strokeW: 2 });
    makeBox(g, { x: 2, y: 13, w: 2, h: 2, fill: color });
    makeBox(g, { x: 2, y: 17, w: 2, h: 2, fill: color });
  } else {
    const e = figma.createEllipse();
    e.resize(24, 24);
    e.x = 6; e.y = 2;
    e.fills = [];
    e.strokes = solid(color);
    e.strokeWeight = 2;
    g.appendChild(e);
    makeText(g, { text: "?", x: 14, y: 5, size: 14, style: "Bold", color });
  }
  return g;
}

const PESTS = [
  { id: "termites", name: "Termites", ref: "CPC-014" },
  { id: "rodents", name: "Rodents", ref: "CPC-015" },
  { id: "cockroaches", name: "Cockroaches", ref: "CPC-016" },
  { id: "ants", name: "Ants", ref: "CPC-017" },
  { id: "spiders", name: "Spiders", ref: "CPC-018" },
  { id: "bedbugs", name: "Bed bugs", ref: "CPC-019" },
  { id: "wasps", name: "Wasps & bees", ref: "CPC-020" },
  { id: "fleas", name: "Fleas", ref: "CPC-021" },
  { id: "notsure", name: "Not sure", ref: "CPC-022" },
];

const imageSlots = {};

// =========================================================
// 1. DESKTOP 1440 — LIGHT THEME
// =========================================================
const deskH = 5160;
const desktop = makeFrame(page, { name: "Desktop 1440 — Light", x: 0, y: 0, w: 1440, h: deskH, fill: C.teal, clip: true });

// Nav (0..80)
const nav = makeFrame(desktop, { name: "Header Nav", x: 0, y: 0, w: 1440, h: 80, fill: C.teal });
makeText(nav, { text: "Corvane Pest Control", x: 80, y: 26, size: 22, style: "Bold", color: C.yellow, name: "Wordmark" });
const navLinks = ["The pests", "Termite inspection", "Get a quote", "Prepare", "Service area"];
let nx = 540;
for (const lbl of navLinks) {
  const t = makeText(nav, { text: lbl, x: nx, y: 30, size: 15, style: "Medium", color: C.yellow });
  nx += t.width + 28;
}
makeText(nav, { text: "Call now", x: 1180, y: 30, size: 15, style: "Bold", color: C.lime });
const themeBtn = makeFrame(nav, { name: "Theme Toggle", x: 1324, y: 22, w: 36, h: 36, fill: C.teal, stroke: C.lime, strokeW: 2 });
const moon = figma.createEllipse();
moon.resize(16, 16); moon.x = 10; moon.y = 10;
moon.fills = solid(C.yellow);
themeBtn.appendChild(moon);
addCorrugatedEdge(nav, 1440, 75);

// 1. Hero (80..980)
const hero = makeFrame(desktop, { name: "Hero Section", x: 0, y: 80, w: 1440, h: 900, fill: C.teal });
makeText(hero, { text: "Tell us what you found.", x: 80, y: 48, w: 740, size: 96, style: "Bold", color: C.yellow, lh: 92, ls: -2, name: "Hero Headline" });
makeText(hero, { text: "Calm, tidy local pest control across Perth. Pick what you spotted to see the next hour and book.", x: 80, y: 248, w: 680, size: 18, style: "Regular", color: C.lime, lh: 28 });

// 3x3 Pest Picker (x=80, y=312, 224x144 cards, 24px gap)
const picker = makeFrame(hero, { name: "Pest Picker Grid", x: 80, y: 312, w: 720, h: 480 });
PESTS.forEach((p, i) => {
  const col = i % 3;
  const row = Math.floor(i / 3);
  const cx = col * (224 + 24);
  const cy = row * (144 + 24);
  const selected = i === 0;
  if (selected) {
    makeBox(picker, { name: "Selected Offset", x: cx + 8, y: cy + 8, w: 224, h: 144, fill: C.mint });
  }
  const card = makeFrame(picker, {
    name: `Pest Card — ${p.name}`,
    x: cx, y: cy, w: 224, h: 144,
    fill: selected ? C.lime : C.teal,
    stroke: C.lime, strokeW: 3,
  });
  addPictogram(card, p.id, 20, 20, selected ? C.teal : C.lime);
  makeText(card, { text: p.name, x: 20, y: 86, w: 184, size: 28, style: "Bold", color: selected ? C.teal : C.yellow, lh: 32 });
  if (selected) {
    makeBox(card, { name: "Selected Bottom Bar", x: 0, y: 138, w: 224, h: 6, fill: C.yellow });
  }
});

makeText(hero, { text: "Call now — Perth team", x: 80, y: 816, size: 18, style: "Bold", color: C.lime });
makeBox(hero, { name: "Call Underline", x: 80, y: 840, w: 186, h: 2, fill: C.lime });

// Hero Photo (480x800, flush top and right of 1280 container => x=880, y=0)
const heroImg = makeBox(hero, { name: "Hero Photo — pest-hero.jpg", x: 880, y: 0, w: 480, h: 800, fill: C.aqua });
imageSlots.desktopHero = heroImg.id;

// Yellow "Get a quote" tab overlapping hero photo lower-left corner by 48px
const heroCta = makeFrame(hero, { name: "Hero Get a Quote Tab", x: 688, y: 736, w: 240, h: 64, fill: C.yellow });
makeText(heroCta, { text: "Get a quote", x: 62, y: 20, size: 20, style: "Bold", color: C.teal });

// 2. How a visit works (Lime slab: 980..1580)
const visit = makeFrame(desktop, { name: "How a Visit Works", x: 0, y: 980, w: 1440, h: 600, fill: C.lime });
addChalkLine(visit, 80, 0, 1280, C.teal);
makeText(visit, { text: "How a visit works", x: 80, y: 64, size: 56, style: "Bold", color: C.teal });
addChalkLine(visit, 160, 290, 1120, C.mint);

const steps = [
  ["01", "Say what you found", "Pick the pest or answer three quick questions."],
  ["02", "See the next hour", "Calm do and do not steps while you wait."],
  ["03", "Send your request", "Pick a window or request a callback."],
  ["04", "Technician arrives", "Checks the spot, confirms the plan and fee."],
];
steps.forEach(([num, title, desc], i) => {
  const sx = 80 + i * 326;
  makeText(visit, { text: num, x: sx, y: 148, size: 200, style: "Bold", color: C.teal, lh: 200 });
  makeText(visit, { text: title, x: sx, y: 368, w: 296, size: 28, style: "Bold", color: C.teal, lh: 34 });
  makeText(visit, { text: desc, x: sx, y: 416, w: 296, size: 18, style: "Regular", color: C.teal, lh: 28 });
});

// 3. The pests accordion (Teal slab: 1580..2500)
const pestsSec = makeFrame(desktop, { name: "The Pests Accordion", x: 0, y: 1580, w: 1440, h: 920, fill: C.teal });
makeText(pestsSec, { text: "The pests", x: 80, y: 80, size: 56, style: "Bold", color: C.yellow });

// Open row 1 (Termites job sheet)
const openSheet = makeFrame(pestsSec, { name: "Job Sheet — Termites (Open)", x: 80, y: 172, w: 1280, h: 270, fill: C.yellow, clip: true });
addRuleLines(openSheet, 1280, 270);
addPunchedCorner(openSheet, C.teal, 0, 0);
makeText(openSheet, { text: "Termites", x: 40, y: 24, size: 32, style: "Bold", color: C.teal });
makeText(openSheet, { text: "REF CPC-014", x: 1120, y: 30, size: 16, style: "Semi Bold", color: C.teal });
makeText(openSheet, { text: "What it usually means", x: 40, y: 84, w: 360, size: 18, style: "Bold", color: C.teal });
makeText(openSheet, { text: "Mud tubes on brick piers, hollow-sounding skirting or discarded wings near a window sill.", x: 40, y: 114, w: 360, size: 16, style: "Regular", color: C.teal, lh: 25 });
makeText(openSheet, { text: "The next hour (do and do not)", x: 440, y: 84, w: 380, size: 18, style: "Bold", color: C.teal });
makeText(openSheet, { text: "Do leave mud tubes intact and photograph the spot. Do not spray surface aerosol or break open the timber.", x: 440, y: 114, w: 380, size: 16, style: "Regular", color: C.teal, lh: 25 });
makeText(openSheet, { text: "What the technician will look at", x: 860, y: 84, w: 380, size: 18, style: "Bold", color: C.teal });
makeText(openSheet, { text: "Moisture readings along damp walls, roof void timbers, subfloor piers and exterior weep holes.", x: 860, y: 114, w: 380, size: 16, style: "Regular", color: C.teal, lh: 25 });

// Closed rows 2..9
PESTS.slice(1).forEach((p, idx) => {
  const ry = 462 + idx * 52;
  makeText(pestsSec, { text: p.name, x: 80, y: ry + 10, size: 22, style: "Bold", color: C.yellow });
  makeText(pestsSec, { text: `REF ${p.ref}`, x: 1180, y: ry + 14, size: 16, style: "Semi Bold", color: C.lime });
  makeText(pestsSec, { text: "+", x: 1332, y: ry + 8, size: 24, style: "Bold", color: C.lime });
  makeBox(pestsSec, { name: "Row Rule", x: 80, y: ry + 48, w: 1280, h: 2, fill: C.lime });
});

// 4. Termite inspection (Lime slab: 2500..3140)
const inspect = makeFrame(desktop, { name: "Termite Inspection", x: 0, y: 2500, w: 1440, h: 640, fill: C.lime, clip: false });
makeText(inspect, { text: "Termite inspection", x: 80, y: 64, size: 56, style: "Bold", color: C.teal });

// Day strip (styled chips)
const days = [
  ["Mon 16", "Open"], ["Tue 17", "Full"], ["Wed 18", "Open"], ["Thu 19", "Open"], ["Fri 20", "Full"], ["Sat 21", "Open"]
];
days.forEach(([d, st], i) => {
  const dx = 80 + i * 124;
  const sel = i === 0;
  const full = st === "Full";
  const chip = makeFrame(inspect, {
    name: `Day ${d}`, x: dx, y: 148, w: 112, h: 64,
    fill: sel ? C.yellow : C.lime,
    stroke: C.teal, strokeW: full ? 1 : 2,
  });
  makeText(chip, { text: d, x: 14, y: 12, size: 16, style: "Bold", color: C.teal });
  makeText(chip, { text: st, x: 14, y: 36, size: 14, style: "Medium", color: C.teal });
});

// Two-hour windows
const wins = ["08:00 – 10:00", "10:00 – 12:00", "13:00 – 15:00", "15:00 – 17:00"];
wins.forEach((w, i) => {
  const wx = 80 + i * 188;
  const sel = i === 1;
  const chip = makeFrame(inspect, {
    name: `Window ${w}`, x: wx, y: 228, w: 176, h: 48,
    fill: sel ? C.yellow : C.lime,
    stroke: C.teal, strokeW: 2,
  });
  makeText(chip, { text: w, x: 24, y: 14, size: 15, style: "Bold", color: C.teal });
});

makeText(inspect, { text: "What the inspector checks: timber skirting, wet-area framing, roof void, subfloor piers and perimeter garden beds.", x: 80, y: 300, w: 740, size: 17, style: "Regular", color: C.teal, lh: 26 });
makeText(inspect, { text: "How to prepare: clear access to the roof void manhole, subfloor hatch and garage wall.", x: 80, y: 364, w: 740, size: 17, style: "Regular", color: C.teal, lh: 26 });

// Written-report block on #F4FF61 sheet
const reportSheet = makeFrame(inspect, { name: "Written Report Sheet", x: 80, y: 428, w: 740, h: 144, fill: C.yellow, clip: true });
addPunchedCorner(reportSheet, C.lime, 0, 0);
makeText(reportSheet, { text: "Written inspection report", x: 32, y: 22, size: 22, style: "Bold", color: C.teal });
makeText(reportSheet, { text: "Final price confirmed after the technician sees the property.", x: 32, y: 58, w: 460, size: 16, style: "Regular", color: C.teal, lh: 24 });
const bookBtn = makeFrame(reportSheet, { name: "Book Inspection CTA", x: 520, y: 40, w: 192, h: 56, fill: C.teal });
makeText(bookBtn, { text: "Get a quote", x: 46, y: 17, size: 18, style: "Bold", color: C.yellow });

// Inspection Photo (420x560, bleeds 64px off top of lime slab => y = -64, x = 940)
const inspectImg = makeBox(inspect, { name: "Inspection Photo — pest-inspection.jpg", x: 940, y: -64, w: 420, h: 560, fill: C.aqua });
imageSlots.desktopInspection = inspectImg.id;
const inspectLabel = makeFrame(inspect, { name: "Inspection Label", x: 892, y: 416, w: 280, h: 64, fill: C.teal });
makeText(inspectLabel, { text: "What the inspector checks", x: 24, y: 20, size: 17, style: "Bold", color: C.yellow });

// 5. Quote builder (Teal slab: 3140..3740)
const quote = makeFrame(desktop, { name: "Quote Builder", x: 0, y: 3140, w: 1440, h: 600, fill: C.teal });
makeText(quote, { text: "Quote builder", x: 80, y: 64, size: 56, style: "Bold", color: C.yellow });

const quoteSheet = makeFrame(quote, { name: "Quote Builder Sheet", x: 80, y: 148, w: 880, h: 388, fill: C.yellow, clip: true });
addRuleLines(quoteSheet, 880, 388);
addPunchedCorner(quoteSheet, C.teal, 0, 0);
makeText(quoteSheet, { text: "1. What you found   ->   2. Access & rooms   ->   3. Suburb & contact", x: 40, y: 28, size: 16, style: "Bold", color: C.teal });
makeText(quoteSheet, { text: "Where is access needed for termites?", x: 40, y: 84, size: 24, style: "Bold", color: C.teal });
["Roof void", "Subfloor", "Garage wall", "Garden perimeter"].forEach((opt, i) => {
  const c = makeFrame(quoteSheet, { name: `Access ${opt}`, x: 40 + i * 200, y: 132, w: 184, h: 48, fill: i < 2 ? C.lime : C.yellow, stroke: C.teal, strokeW: 2 });
  makeText(c, { text: opt, x: 18, y: 14, size: 15, style: "Bold", color: C.teal });
});
makeText(quoteSheet, { text: "How urgent is the visit?", x: 40, y: 208, size: 20, style: "Bold", color: C.teal });
["Today", "This week", "Flexible"].forEach((u, i) => {
  const c = makeFrame(quoteSheet, { name: `Urgency ${u}`, x: 40 + i * 168, y: 248, w: 152, h: 44, fill: i === 0 ? C.lime : C.yellow, stroke: C.teal, strokeW: 2 });
  makeText(c, { text: u, x: 24, y: 12, size: 15, style: "Bold", color: C.teal });
});
const submitBtn = makeFrame(quoteSheet, { name: "Submit Quote CTA", x: 40, y: 312, w: 240, h: 52, fill: C.teal });
makeText(submitBtn, { text: "Get a quote", x: 66, y: 15, size: 18, style: "Bold", color: C.yellow });
makeText(quoteSheet, { text: "Final price confirmed after the technician sees the property.", x: 304, y: 327, w: 520, size: 15, style: "Regular", color: C.teal });

const quoteSummary = makeFrame(quote, { name: "Step Summary", x: 1000, y: 148, w: 360, h: 388, fill: C.teal, stroke: C.lime, strokeW: 3 });
makeText(quoteSummary, { text: "JOB SUMMARY", x: 24, y: 24, size: 16, style: "Bold", color: C.lime });
makeText(quoteSummary, { text: "Pest: Termites\nAccess: Roof void, Subfloor\nUrgency: Today\nFee: Get a quote", x: 24, y: 68, w: 312, size: 18, style: "Medium", color: C.yellow, lh: 34 });

// 6. Prepare for your visit (Lime slab: 3740..4480)
const prep = makeFrame(desktop, { name: "Prepare for Your Visit", x: 0, y: 3740, w: 1440, h: 740, fill: C.lime });
makeText(prep, { text: "Prepare for your visit", x: 80, y: 64, size: 56, style: "Bold", color: C.teal });
const kitchenImg = makeBox(prep, { name: "Kitchen Photo — pest-kitchen.jpg", x: 80, y: 148, w: 640, h: 480, fill: C.aqua });
imageSlots.desktopKitchen = kitchenImg.id;

// #F4FF61 job-sheet card (400x260, rotated 1 deg) overlapping lower-right by 80px
const prepCard = makeFrame(prep, { name: "Cockroach Prep Card", x: 640, y: 340, w: 400, h: 260, fill: C.yellow, clip: true });
prepCard.rotation = 1;
addRuleLines(prepCard, 400, 260);
addPunchedCorner(prepCard, C.lime, 0, 0);
makeText(prepCard, { text: "Cockroaches — kitchen checklist", x: 28, y: 28, w: 344, size: 22, style: "Bold", color: C.teal });
makeText(prepCard, { text: "• Clear under the sink\n• Empty lower pantry shelves\n• Wipe dry benchtops and tap\n• Keep pets out during treatment", x: 28, y: 74, w: 344, size: 16, style: "Regular", color: C.teal, lh: 30 });

// Row of printable sheet chips below
PESTS.slice(0, 6).forEach((p, i) => {
  const sx = 80 + i * 216;
  const sc = makeFrame(prep, { name: `Print Sheet — ${p.name}`, x: sx, y: 656, w: 200, h: 52, fill: C.yellow, stroke: C.teal, strokeW: 2 });
  makeText(sc, { text: `${p.name} PDF`, x: 18, y: 16, size: 15, style: "Bold", color: C.teal });
});

// 7. Service area & contact + 8. Footer + Office Drawer (Teal slab: 4480..5160)
const area = makeFrame(desktop, { name: "Service Area & Footer", x: 0, y: 4480, w: 1440, h: 680, fill: C.teal });
makeText(area, { text: "Service area and contact", x: 80, y: 56, size: 56, style: "Bold", color: C.yellow });
const subInput = makeFrame(area, { name: "Suburb Check Input", x: 80, y: 140, w: 560, h: 52, fill: C.teal, stroke: C.lime, strokeW: 2 });
makeText(subInput, { text: "Subiaco 6008 — Covered (same-day Perth metro)", x: 18, y: 15, size: 16, style: "Medium", color: C.yellow });
makeText(area, { text: "Where we work: Subiaco · Fremantle · Joondalup · Victoria Park · Scarborough · Mount Lawley · Como · Midland", x: 80, y: 212, w: 1280, size: 17, style: "Medium", color: C.lime, lh: 26 });

// Footer
addCorrugatedEdge(area, 1440, 310);
makeText(area, { text: "Corvane Pest Control", x: 80, y: 344, size: 22, style: "Bold", color: C.yellow });
makeText(area, { text: "Australia  ·  Mon–Fri 07:00–18:00, Sat 08:00–14:00, Sun Closed  ·  Privacy  ·  Access  ·  Office view", x: 80, y: 382, w: 1280, size: 16, style: "Regular", color: C.lime });
makeText(area, { text: "The look and the features can all change to suit you.", x: 80, y: 422, size: 15, style: "Medium", color: C.yellow });

// Pinned Office Drawer (72px at bottom)
const drawer = makeFrame(area, { name: "Pinned Office Drawer", x: 0, y: 608, w: 1440, h: 72, fill: C.teal, stroke: C.lime, strokeW: 2 });
const dot = figma.createEllipse();
dot.name = "Tracking Dot"; dot.resize(12, 12); dot.x = 80; dot.y = 30; dot.fills = solid(C.mint);
drawer.appendChild(dot);
makeText(drawer, { text: "Office — live enquiries", x: 108, y: 25, size: 16, style: "Bold", color: C.yellow });
makeText(drawer, { text: "Latest: 14:22 · Termites · Subiaco 6008 · Today · quote_submit", x: 340, y: 26, size: 15, style: "Medium", color: C.lime });
const newChip = makeFrame(drawer, { name: "Status New", x: 1260, y: 20, w: 100, h: 32, fill: C.yellow });
makeText(newChip, { text: "04 new", x: 22, y: 7, size: 14, style: "Bold", color: C.teal });

// =========================================================
// 2. DESKTOP 1440 — DARK THEME (No derived shades)
// =========================================================
const dark = makeFrame(page, { name: "Desktop 1440 — Dark", x: 1560, y: 0, w: 1440, h: 1640, fill: C.teal, clip: true });
const dNav = makeFrame(dark, { name: "Dark Nav", x: 0, y: 0, w: 1440, h: 80, fill: C.teal });
makeText(dNav, { text: "Corvane Pest Control", x: 80, y: 26, size: 22, style: "Bold", color: C.yellow });
const dTheme = makeFrame(dNav, { name: "Dark Theme Toggle", x: 1324, y: 22, w: 36, h: 36, fill: C.teal, stroke: C.lime, strokeW: 2 });
const sun = figma.createEllipse(); sun.resize(16, 16); sun.x = 10; sun.y = 10; sun.fills = solid(C.lime); dTheme.appendChild(sun);
addCorrugatedEdge(dNav, 1440, 75);

makeText(dark, { text: "Tell us what you found.", x: 80, y: 128, w: 740, size: 96, style: "Bold", color: C.yellow, lh: 92, ls: -2 });
makeText(dark, { text: "Dark theme: every section stays deep teal (#0A5C7A) with #F4FF61 text, #B8F94A edges and #F4FF61 job sheets.", x: 80, y: 328, w: 720, size: 18, style: "Regular", color: C.lime, lh: 28 });

PESTS.slice(0, 6).forEach((p, i) => {
  const col = i % 3; const row = Math.floor(i / 3);
  const cx = 80 + col * 248; const cy = 400 + row * 168;
  const sel = i === 0;
  const c = makeFrame(dark, { name: `Dark Card — ${p.name}`, x: cx, y: cy, w: 224, h: 144, fill: sel ? C.lime : C.teal, stroke: C.lime, strokeW: 3 });
  addPictogram(c, p.id, 20, 20, sel ? C.teal : C.lime);
  makeText(c, { text: p.name, x: 20, y: 86, w: 184, size: 28, style: "Bold", color: sel ? C.teal : C.yellow, lh: 32 });
  if (sel) makeBox(c, { x: 0, y: 138, w: 224, h: 6, fill: C.yellow });
});

const darkHeroImg = makeBox(dark, { name: "Dark Hero Photo — pest-hero.jpg", x: 880, y: 80, w: 480, h: 800, fill: C.aqua });
imageSlots.darkHero = darkHeroImg.id;
const darkCta = makeFrame(dark, { name: "Dark Get a Quote Tab", x: 688, y: 816, w: 240, h: 64, fill: C.yellow });
makeText(darkCta, { text: "Get a quote", x: 62, y: 20, size: 20, style: "Bold", color: C.teal });

addChalkLine(dark, 80, 940, 1280, C.lime);
makeText(dark, { text: "How a visit works", x: 80, y: 980, size: 56, style: "Bold", color: C.yellow });
const darkSheet = makeFrame(dark, { name: "Dark Job Sheet", x: 80, y: 1080, w: 1280, h: 240, fill: C.yellow, clip: true });
addPunchedCorner(darkSheet, C.teal, 0, 0);
makeText(darkSheet, { text: "Termites — REF CPC-014", x: 40, y: 28, size: 28, style: "Bold", color: C.teal });
makeText(darkSheet, { text: "Job sheets remain #F4FF61 with #0A5C7A ink in both light and dark themes.", x: 40, y: 80, w: 900, size: 18, style: "Regular", color: C.teal });
makeText(dark, { text: "Corvane Pest Control — Australia", x: 80, y: 1520, size: 20, style: "Bold", color: C.yellow });

// =========================================================
// 3. MOBILE 390 — LIGHT THEME
// =========================================================
const mobile = makeFrame(page, { name: "Mobile 390 — Light", x: 3120, y: 0, w: 390, h: 2780, fill: C.teal, clip: true });
const mNav = makeFrame(mobile, { name: "Mobile Nav", x: 0, y: 0, w: 390, h: 68, fill: C.teal });
makeText(mNav, { text: "Corvane Pest Control", x: 16, y: 22, size: 18, style: "Bold", color: C.yellow, name: "Mobile Wordmark" });
const mToggle = makeFrame(mNav, { name: "Mobile Toggle", x: 338, y: 16, w: 36, h: 36, fill: C.teal, stroke: C.lime, strokeW: 2 });
const mDot = figma.createEllipse(); mDot.resize(14, 14); mDot.x = 11; mDot.y = 11; mDot.fills = solid(C.yellow); mToggle.appendChild(mDot);
addCorrugatedEdge(mNav, 390, 63);

makeText(mobile, { text: "Tell us what you found.", x: 16, y: 92, w: 358, size: 52, style: "Bold", color: C.yellow, lh: 52, ls: -2 });
// 2-col picker (first 6 shown)
PESTS.slice(0, 6).forEach((p, i) => {
  const col = i % 2; const row = Math.floor(i / 2);
  const cx = 16 + col * 187; const cy = 224 + row * 124;
  const sel = i === 0;
  const mc = makeFrame(mobile, { name: `Mob Card — ${p.name}`, x: cx, y: cy, w: 171, h: 108, fill: sel ? C.lime : C.teal, stroke: C.lime, strokeW: 3 });
  addPictogram(mc, p.id, 14, 14, sel ? C.teal : C.lime);
  makeText(mc, { text: p.name, x: 14, y: 64, w: 143, size: 20, style: "Bold", color: sel ? C.teal : C.yellow });
  if (sel) makeBox(mc, { x: 0, y: 102, w: 171, h: 6, fill: C.yellow });
});

// 16:9 hero photo 390x220 under picker
const mHeroImg = makeBox(mobile, { name: "Mobile Hero Photo — pest-hero.jpg", x: 0, y: 616, w: 390, h: 220, fill: C.aqua });
imageSlots.mobileHero = mHeroImg.id;

// Mobile Termite Inspection (Lime slab)
const mInspect = makeFrame(mobile, { name: "Mobile Inspection", x: 0, y: 860, w: 390, h: 740, fill: C.lime });
makeText(mInspect, { text: "Termite inspection", x: 16, y: 36, w: 358, size: 36, style: "Bold", color: C.teal });
const mInspectImg = makeBox(mInspect, { name: "Mobile Inspection Photo", x: 0, y: 96, w: 390, h: 292, fill: C.aqua });
imageSlots.mobileInspection = mInspectImg.id;
const mInspectSheet = makeFrame(mInspect, { name: "Mobile Inspect Sheet", x: 16, y: 356, w: 358, h: 160, fill: C.yellow, clip: true });
addPunchedCorner(mInspectSheet, C.lime, 0, 0);
makeText(mInspectSheet, { text: "What the inspector checks", x: 24, y: 20, size: 20, style: "Bold", color: C.teal });
makeText(mInspectSheet, { text: "Skirting boards, wet areas, roof void and subfloor.", x: 24, y: 54, w: 310, size: 17, style: "Regular", color: C.teal, lh: 26 });

// Mobile Prepare (Lime slab)
const mPrep = makeFrame(mobile, { name: "Mobile Prepare", x: 0, y: 1600, w: 390, h: 680, fill: C.lime });
makeText(mPrep, { text: "Prepare for your visit", x: 16, y: 24, w: 358, size: 36, style: "Bold", color: C.teal });
const mKitchenImg = makeBox(mPrep, { name: "Mobile Kitchen Photo", x: 0, y: 84, w: 390, h: 292, fill: C.aqua });
imageSlots.mobileKitchen = mKitchenImg.id;
const mPrepSheet = makeFrame(mPrep, { name: "Mobile Prep Card", x: 16, y: 344, w: 358, h: 170, fill: C.yellow, clip: true });
addPunchedCorner(mPrepSheet, C.lime, 0, 0);
makeText(mPrepSheet, { text: "Cockroaches — kitchen", x: 24, y: 20, size: 20, style: "Bold", color: C.teal });
makeText(mPrepSheet, { text: "Clear under the sink and empty lower pantry shelves.", x: 24, y: 56, w: 310, size: 17, style: "Regular", color: C.teal, lh: 26 });

// Mobile Footer + Sticky bottom bar
makeText(mobile, { text: "Corvane Pest Control", x: 16, y: 2340, size: 20, style: "Bold", color: C.yellow });
makeText(mobile, { text: "Australia  ·  The look and the features can all change to suit you.", x: 16, y: 2376, w: 358, size: 15, style: "Regular", color: C.lime, lh: 22 });
const mSticky = makeFrame(mobile, { name: "Mobile Sticky Bar", x: 0, y: 2708, w: 390, h: 72, fill: C.teal, stroke: C.lime, strokeW: 2 });
makeText(mSticky, { text: "Call now", x: 36, y: 24, size: 17, style: "Bold", color: C.lime });
const mQuoteBtn = makeFrame(mSticky, { name: "Mobile Quote CTA", x: 166, y: 12, w: 208, h: 48, fill: C.yellow });
makeText(mQuoteBtn, { text: "Get a quote", x: 52, y: 13, size: 17, style: "Bold", color: C.teal });

// =========================================================
// 4. OFFICE STAFF VIEW (1440)
// =========================================================
const office = makeFrame(page, { name: "Office Staff View — 1440", x: 0, y: 5280, w: 1440, h: 680, fill: C.teal, stroke: C.lime, strokeW: 3 });
makeText(office, { text: "Office — Staff Inbox & Live Tracking", x: 80, y: 40, size: 36, style: "Bold", color: C.yellow });
const rows = [
  ["14:22", "Termites", "Subiaco 6008", "Today", "quote_submit", "new", C.yellow, C.teal],
  ["13:45", "Cockroaches", "Fremantle 6160", "This week", "quote_submit", "called", C.lime, C.teal],
  ["11:10", "Termite inspection", "Joondalup 6027", "Thu 10:00", "inspection_book", "booked", C.mint, C.teal],
  ["09:30", "Rodents", "Mandurah 6210", "Out of area", "suburb_check", "lost", C.teal, C.lime],
];
rows.forEach(([tm, pest, sub, urg, src, st, bg, fg], i) => {
  const ry = 120 + i * 72;
  makeBox(office, { x: 80, y: ry + 64, w: 1280, h: 2, fill: C.lime });
  makeText(office, { text: `${tm}   |   ${pest}   |   ${sub}   |   ${urg}   |   ${src}`, x: 80, y: ry + 18, size: 17, style: "Medium", color: C.yellow });
  const chip = makeFrame(office, { name: `Status ${st}`, x: 1220, y: ry + 10, w: 140, h: 40, fill: bg, stroke: C.lime, strokeW: 2 });
  makeText(chip, { text: st, x: 42, y: 10, size: 15, style: "Bold", color: fg });
});
makeText(office, { text: "dataLayer events: quote_start · quote_submit · call_click · inspection_book · suburb_check", x: 80, y: 460, size: 16, style: "Semi Bold", color: C.lime });
makeText(office, { text: "Service-area switches: Perth Metro (Active)  ·  Peel (Off)    |    Visit windows: 08:00–17:00 (Active)", x: 80, y: 510, size: 17, style: "Medium", color: C.yellow });

// =========================================================
// 5. INTERACTIVE STATES STRIP
// =========================================================
const states = makeFrame(page, { name: "Interactive States Strip", x: 1560, y: 1760, w: 1440, h: 440, fill: C.teal, stroke: C.lime, strokeW: 3 });
makeText(states, { text: "Interactive States — Neon Citrus (Light & Dark)", x: 64, y: 36, size: 32, style: "Bold", color: C.yellow });

const btnStates = [
  ["Default", C.yellow, C.teal, null, 0],
  ["Hover", C.lime, C.teal, C.yellow, 2],
  ["Focus (3px ring)", C.yellow, C.teal, C.yellow, 3],
  ["Pressed", C.yellow, C.teal, C.lime, 2],
];
btnStates.forEach(([lbl, bg, fg, ring, rw], i) => {
  const bx = 64 + i * 240;
  if (lbl.startsWith("Focus")) makeBox(states, { x: bx - 5, y: 107, w: 210, h: 66, fill: null, stroke: C.yellow, strokeW: 3 });
  const b = makeFrame(states, { name: `Btn ${lbl}`, x: bx, y: 112, w: 200, h: 56, fill: bg, stroke: ring, strokeW: rw });
  makeText(b, { text: "Get a quote", x: 48, y: 17, size: 18, style: "Bold", color: fg });
  makeText(states, { text: lbl, x: bx, y: 182, size: 14, style: "Medium", color: C.lime });
});

// Chip & Input states
const cDef = makeFrame(states, { name: "Chip Default", x: 64, y: 248, w: 180, h: 48, fill: C.teal, stroke: C.lime, strokeW: 2 });
makeText(cDef, { text: "Roof void", x: 24, y: 14, size: 15, style: "Bold", color: C.yellow });
const cSel = makeFrame(states, { name: "Chip Selected", x: 268, y: 248, w: 180, h: 48, fill: C.lime, stroke: C.yellow, strokeW: 3 });
makeText(cSel, { text: "Subfloor", x: 24, y: 14, size: 15, style: "Bold", color: C.teal });
const iFoc = makeFrame(states, { name: "Input Focus", x: 480, y: 248, w: 360, h: 48, fill: C.teal, stroke: C.yellow, strokeW: 3 });
makeText(iFoc, { text: "Subiaco 6008", x: 18, y: 14, size: 16, style: "Medium", color: C.yellow });
const iErr = makeFrame(states, { name: "Input Out-of-area", x: 872, y: 248, w: 460, h: 48, fill: C.yellow, stroke: C.teal, strokeW: 2 });
makeText(iErr, { text: "Outside Perth metro — honest out-of-area note", x: 18, y: 14, size: 15, style: "Bold", color: C.teal });

return {
  pageId: page.id,
  frames: {
    desktopLight: desktop.id,
    desktopDark: dark.id,
    mobileLight: mobile.id,
    officeView: office.id,
    statesStrip: states.id,
  },
  imageSlots,
};
