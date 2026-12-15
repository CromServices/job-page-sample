// Corvane Pest Control — Figma Plugin API payload
// Palette: matcha-latte / neon-citrus-accent (no cream #F7F3E3, no #5E8F4A text)
// Font: Inter only (Regular, Medium, Semi Bold, Bold)

await Promise.all([
  figma.loadFontAsync({ family: "Inter", style: "Regular" }),
  figma.loadFontAsync({ family: "Inter", style: "Medium" }),
  figma.loadFontAsync({ family: "Inter", style: "Semi Bold" }),
  figma.loadFontAsync({ family: "Inter", style: "Bold" }),
]);

const page = figma.currentPage;
page.name = "Corvane Pest Control";
for (const child of [...page.children]) {
  child.remove();
}

const C = {
  white: { r: 1, g: 1, b: 1 },
  green: { r: 0x24 / 255, g: 0x45 / 255, b: 0x2C / 255 },      // #24452C
  sage: { r: 0xA9 / 255, g: 0xC9 / 255, b: 0x7A / 255 },       // #A9C97A
  tint: { r: 0xDC / 255, g: 0xE6 / 255, b: 0xB8 / 255 },       // #DCE6B8
  lime: { r: 0xB8 / 255, g: 0xF9 / 255, b: 0x4A / 255 },       // #B8F94A
  imgBg: { r: 0x1A / 255, g: 0x33 / 255, b: 0x20 / 255 },      // #1A3320
};

function solid(color, opacity = 1) {
  return [{ type: "SOLID", color, opacity }];
}

function autoFrame(name, dir, opts = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  f.primaryAxisAlignItems = opts.mainAlign || "MIN";
  f.counterAxisAlignItems = opts.crossAlign || "MIN";
  f.itemSpacing = opts.gap !== undefined ? opts.gap : 0;
  f.paddingTop = opts.pt !== undefined ? opts.pt : (opts.p || 0);
  f.paddingRight = opts.pr !== undefined ? opts.pr : (opts.p || 0);
  f.paddingBottom = opts.pb !== undefined ? opts.pb : (opts.p || 0);
  f.paddingLeft = opts.pl !== undefined ? opts.pl : (opts.p || 0);
  f.fills = opts.fill ? solid(opts.fill, opts.fillOpacity ?? 1) : [];
  if (opts.stroke) {
    f.strokes = solid(opts.stroke);
    f.strokeWeight = opts.strokeWeight || 1;
  }
  f.cornerRadius = opts.radius || 0;
  f.clipsContent = opts.clip !== undefined ? opts.clip : false;
  if (opts.w) f.resize(opts.w, opts.h || 100);
  return f;
}

function addText(parent, str, opts = {}) {
  const t = figma.createText();
  const weight = opts.weight || "Regular";
  t.fontName = { family: "Inter", style: weight };
  t.fontSize = opts.size || 16;
  t.characters = str;
  t.fills = solid(opts.color || C.green);
  if (opts.lineHeight) {
    t.lineHeight = { value: opts.lineHeight, unit: "PIXELS" };
  }
  if (opts.underline) {
    t.textDecoration = "UNDERLINE";
  }
  parent.appendChild(t);
  if (opts.w) {
    t.resize(opts.w, t.height);
    t.textAutoResize = "HEIGHT";
    t.layoutSizingHorizontal = "FIXED";
  } else {
    t.textAutoResize = "WIDTH_AND_HEIGHT";
    t.layoutSizingHorizontal = "HUG";
  }
  t.layoutSizingVertical = "HUG";
  return t;
}

function attachH(parent, child, wMode = "HUG", hMode = "HUG") {
  parent.appendChild(child);
  child.layoutSizingHorizontal = wMode;
  child.layoutSizingVertical = hMode;
  return child;
}

function divider(parent, width) {
  const line = figma.createRectangle();
  line.name = "Chalk Divider";
  line.resize(width, 2);
  line.fills = solid(C.sage);
  parent.appendChild(line);
  line.layoutSizingHorizontal = width ? "FIXED" : "FILL";
  line.layoutSizingVertical = "FIXED";
  return line;
}

function makeButton(parent, label, variant = "primary", opts = {}) {
  const fill = variant === "primary" ? C.lime : (variant === "dark" ? C.green : C.white);
  const textCol = variant === "dark" ? C.white : C.green;
  const stroke = variant === "outline-light" ? C.sage : (variant === "outline" ? C.green : null);
  const bg = variant === "outline-light" ? C.green : fill;
  const txt = variant === "outline-light" ? C.white : textCol;
  const btn = autoFrame("Btn: " + label, "HORIZONTAL", {
    mainAlign: "CENTER",
    crossAlign: "CENTER",
    pt: opts.pt || 12,
    pb: opts.pb || 12,
    pl: opts.pl || 20,
    pr: opts.pr || 20,
    fill: bg,
    stroke,
    strokeWeight: stroke ? 1.5 : 0,
    radius: 4,
  });
  addText(btn, label, {
    size: opts.size || 16,
    weight: "Semi Bold",
    color: txt,
  });
  attachH(parent, btn, opts.fillW ? "FILL" : "HUG", "HUG");
  return btn;
}

function makeChip(parent, label, selected = false, darkBg = false) {
  const fill = selected ? C.tint : (darkBg ? C.green : C.white);
  const stroke = selected ? C.green : C.sage;
  const txtCol = darkBg && !selected ? C.white : C.green;
  const chip = autoFrame("Chip: " + label, "HORIZONTAL", {
    mainAlign: "CENTER",
    crossAlign: "CENTER",
    pt: 8,
    pb: 8,
    pl: 14,
    pr: 14,
    fill,
    stroke,
    strokeWeight: selected ? 2 : 1,
    radius: 4,
  });
  addText(chip, label, { size: 14, weight: selected ? "Semi Bold" : "Medium", color: txtCol });
  attachH(parent, chip, "HUG", "HUG");
  return chip;
}

function makeImageSlot(parent, name, w, h, label) {
  const slot = autoFrame(name, "VERTICAL", {
    mainAlign: "CENTER",
    crossAlign: "CENTER",
    fill: C.imgBg,
    stroke: C.sage,
    strokeWeight: 1,
    w,
    h,
  });
  slot.layoutSizingHorizontal = "FIXED";
  slot.layoutSizingVertical = "FIXED";
  parent.appendChild(slot);
  slot.layoutSizingHorizontal = "FIXED";
  slot.layoutSizingVertical = "FIXED";
  return slot;
}

function makePestCard(parent, ref, title, cue, w, selected = false) {
  const card = autoFrame("PestCard: " + title, "VERTICAL", {
    gap: 6,
    p: 14,
    fill: selected ? C.tint : C.white,
    stroke: selected ? C.lime : C.sage,
    strokeWeight: selected ? 2 : 1,
    radius: 4,
    w,
  });
  const topRow = autoFrame("CardHeader", "HORIZONTAL", {
    mainAlign: "SPACE_BETWEEN",
    crossAlign: "CENTER",
  });
  addText(topRow, ref, { size: 12, weight: "Medium", color: C.green });
  const punch = figma.createEllipse();
  punch.name = "Punched Corner";
  punch.resize(10, 10);
  punch.fills = solid(selected ? C.green : C.sage);
  topRow.appendChild(punch);
  attachH(card, topRow, "FILL", "HUG");
  addText(card, title, { size: 16, weight: "Bold", color: C.green, w: w - 28 });
  addText(card, cue, { size: 13, weight: "Regular", color: C.green, w: w - 28, lineHeight: 18 });
  attachH(parent, card, "FIXED", "HUG");
  return card;
}

const PESTS = [
  { ref: "JOB-01", title: "Termites", cue: "Mud tubes, hollow timber, swarming" },
  { ref: "JOB-02", title: "Rodents", cue: "Droppings in cupboards, roof noises" },
  { ref: "JOB-03", title: "Cockroaches", cue: "Kitchen hinges, under the sink" },
  { ref: "JOB-04", title: "Ants", cue: "Trails along skirting and benches" },
  { ref: "JOB-05", title: "Spiders", cue: "Eaves, sheds, indoors at night" },
  { ref: "JOB-06", title: "Bed bugs", cue: "Mattress seams, bites overnight" },
  { ref: "JOB-07", title: "Wasps and bees", cue: "Nests in eaves or garden walls" },
  { ref: "JOB-08", title: "Fleas", cue: "Carpets, pet bedding, ankles" },
  { ref: "JOB-09", title: "Not sure", cue: "Three-question helper" },
];

const STEPS = [
  { num: "01", title: "Tell us what you found", desc: "Pick what you saw or answer three short questions." },
  { num: "02", title: "Technician inspects", desc: "Checks entry points, roof void, subfloor, or wet areas." },
  { num: "03", title: "Clear plan first", desc: "Written quote confirmed on site before work begins." },
  { num: "04", title: "Tidy job record", desc: "Written summary and prep notes sent for your file." },
];

const imageSlots = {};

// =========================================================
// 1. DESKTOP - 1440
// =========================================================
const desktop = autoFrame("Desktop - 1440", "VERTICAL", {
  gap: 0,
  fill: C.white,
  w: 1440,
});
desktop.x = 0;
desktop.y = 0;
page.appendChild(desktop);
desktop.layoutSizingHorizontal = "FIXED";
desktop.layoutSizingVertical = "HUG";

// Header (1440 full bar, 1280 inner)
const dHeader = autoFrame("Header", "HORIZONTAL", {
  mainAlign: "CENTER",
  crossAlign: "CENTER",
  fill: C.green,
  pt: 16,
  pb: 16,
  pl: 80,
  pr: 80,
  w: 1440,
});
attachH(desktop, dHeader, "FILL", "HUG");

const dNavInner = autoFrame("NavInner", "HORIZONTAL", {
  mainAlign: "SPACE_BETWEEN",
  crossAlign: "CENTER",
  w: 1280,
});
attachH(dHeader, dNavInner, "FIXED", "HUG");
addText(dNavInner, "Corvane Pest Control", { size: 20, weight: "Bold", color: C.white });

const dNavLinks = autoFrame("NavLinks", "HORIZONTAL", { gap: 24, crossAlign: "CENTER" });
for (const lbl of ["Pests", "Termites", "Quote", "Areas", "Prepare", "Office"]) {
  addText(dNavLinks, lbl, { size: 15, weight: "Medium", color: C.white });
}
const dThemeBtn = autoFrame("ThemeToggle", "HORIZONTAL", {
  mainAlign: "CENTER",
  crossAlign: "CENTER",
  fill: C.green,
  stroke: C.sage,
  strokeWeight: 1.5,
  radius: 18,
  w: 36,
  h: 36,
});
addText(dThemeBtn, "☾", { size: 16, weight: "Semi Bold", color: C.white });
attachH(dNavLinks, dThemeBtn, "FIXED", "FIXED");
attachH(dNavInner, dNavLinks, "HUG", "HUG");

// Body wrapper (1280px centered with 80px side padding)
const dBody = autoFrame("MainContent", "VERTICAL", {
  gap: 48,
  pt: 32,
  pb: 48,
  pl: 80,
  pr: 80,
  w: 1440,
});
attachH(desktop, dBody, "FILL", "HUG");

// Hero band (inside 1280px, solid #24452C, never full-bleed)
const dHero = autoFrame("HeroBand", "HORIZONTAL", {
  gap: 32,
  p: 32,
  fill: C.green,
  w: 1280,
});
attachH(dBody, dHero, "FIXED", "HUG");

const dHeroLeft = autoFrame("HeroLeft", "VERTICAL", { gap: 20, w: 784 });
attachH(dHero, dHeroLeft, "FIXED", "HUG");

addText(dHeroLeft, "Tell us what you found and see what happens next.", {
  size: 36,
  weight: "Bold",
  color: C.white,
  w: 784,
  lineHeight: 44,
});
addText(dHeroLeft, "Perth home pest control and termite inspections. Pick what you saw below to see what the technician checks.", {
  size: 18,
  weight: "Regular",
  color: C.tint,
  w: 784,
  lineHeight: 26,
});

// 3x3 grid of pest cards
const dGrid = autoFrame("PestPickerGrid", "VERTICAL", { gap: 12, w: 784 });
attachH(dHeroLeft, dGrid, "FIXED", "HUG");
for (let r = 0; r < 3; r++) {
  const row = autoFrame("PestRow-" + (r + 1), "HORIZONTAL", { gap: 12, w: 784 });
  attachH(dGrid, row, "FIXED", "HUG");
  for (let c = 0; c < 3; c++) {
    const idx = r * 3 + c;
    const p = PESTS[idx];
    makePestCard(row, p.ref, p.title, p.cue, 253, idx === 0);
  }
}

const dHeroActions = autoFrame("HeroActions", "HORIZONTAL", { gap: 16, crossAlign: "CENTER" });
makeButton(dHeroActions, "Get a quote", "primary", { pt: 14, pb: 14, pl: 28, pr: 28, size: 17 });
makeButton(dHeroActions, "Call now", "outline-light", { pt: 14, pb: 14, pl: 24, pr: 24, size: 17 });
attachH(dHeroLeft, dHeroActions, "HUG", "HUG");

// Right third: tall vertical photo strip
imageSlots.IMG_HERO = makeImageSlot(dHero, "IMG_HERO", 400, 520, "pest-hero.jpg");

// Chalk-line divider + 4-step visit row
divider(dBody, 1280);

const dStepsSec = autoFrame("HowVisitWorks", "VERTICAL", { gap: 20, w: 1280 });
attachH(dBody, dStepsSec, "FIXED", "HUG");
addText(dStepsSec, "How a visit works in four steps", { size: 28, weight: "Bold", color: C.green, w: 1280 });

const dStepsRow = autoFrame("StepsRow", "HORIZONTAL", { gap: 16, w: 1280 });
attachH(dStepsSec, dStepsRow, "FIXED", "HUG");
STEPS.forEach((st, i) => {
  const active = i === 0;
  const sc = autoFrame("Step-" + st.num, "VERTICAL", {
    gap: 8,
    p: 20,
    fill: active ? C.tint : C.white,
    stroke: active ? C.lime : C.sage,
    strokeWeight: active ? 2 : 1,
    radius: 4,
    w: 308,
  });
  const badge = autoFrame("StepBadge", "HORIZONTAL", {
    pt: 4, pb: 4, pl: 10, pr: 10,
    fill: active ? C.lime : C.white,
    stroke: active ? null : C.sage,
    strokeWeight: active ? 0 : 1,
    radius: 4,
  });
  addText(badge, "Step " + st.num, { size: 13, weight: "Bold", color: C.green });
  attachH(sc, badge, "HUG", "HUG");
  addText(sc, st.title, { size: 18, weight: "Bold", color: C.green, w: 268 });
  addText(sc, st.desc, { size: 15, weight: "Regular", color: C.green, w: 268, lineHeight: 22 });
  attachH(dStepsRow, sc, "FIXED", "HUG");
});

// Pest Detail + Not Sure Helper
divider(dBody, 1280);

const dPestDetail = autoFrame("PestDetailSection", "HORIZONTAL", { gap: 32, w: 1280 });
attachH(dBody, dPestDetail, "FIXED", "HUG");

const dDetailLeft = autoFrame("SelectedPestCard", "VERTICAL", {
  gap: 14,
  p: 24,
  fill: C.white,
  stroke: C.sage,
  strokeWeight: 1,
  radius: 4,
  w: 624,
});
attachH(dPestDetail, dDetailLeft, "FIXED", "HUG");
addText(dDetailLeft, "JOB-01 · Termites — what the technician will look at", { size: 22, weight: "Bold", color: C.green, w: 576 });
addText(dDetailLeft, "Moisture readings along skirting boards, mud tubes in garages or subfloors, timber fence posts, and roof void framing where accessible.", {
  size: 16, weight: "Regular", color: C.green, w: 576, lineHeight: 24,
});
addText(dDetailLeft, "Final price confirmed after the technician sees the property.", {
  size: 15, weight: "Medium", color: C.green, w: 576,
});
makeButton(dDetailLeft, "Get a quote for Termites", "primary");

const dNotSure = autoFrame("NotSureHelper", "VERTICAL", {
  gap: 12,
  p: 24,
  fill: C.tint,
  stroke: C.sage,
  strokeWeight: 1,
  radius: 4,
  w: 624,
});
attachH(dPestDetail, dNotSure, "FIXED", "HUG");
addText(dNotSure, "Not sure what you found? Three-question helper", { size: 20, weight: "Bold", color: C.green, w: 576 });
addText(dNotSure, "1. Where did you see it?", { size: 15, weight: "Semi Bold", color: C.green });
const q1Row = autoFrame("Q1Chips", "HORIZONTAL", { gap: 8 });
makeChip(q1Row, "Kitchen or bath", true);
makeChip(q1Row, "Roof void or wall", false);
makeChip(q1Row, "Garden or eaves", false);
attachH(dNotSure, q1Row, "HUG", "HUG");
addText(dNotSure, "2. What sign did you notice?", { size: 15, weight: "Semi Bold", color: C.green });
const q2Row = autoFrame("Q2Chips", "HORIZONTAL", { gap: 8 });
makeChip(q2Row, "Droppings", false);
makeChip(q2Row, "Mud tube", true);
makeChip(q2Row, "Trails or webs", false);
attachH(dNotSure, q2Row, "HUG", "HUG");

// Termite Inspection section with IMG_INSPECTION
divider(dBody, 1280);

const dTermite = autoFrame("TermiteInspection", "HORIZONTAL", { gap: 32, w: 1280 });
attachH(dBody, dTermite, "FIXED", "HUG");

const dTermiteLeft = autoFrame("TermiteBooking", "VERTICAL", { gap: 16, w: 708 });
attachH(dTermite, dTermiteLeft, "FIXED", "HUG");
addText(dTermiteLeft, "Termite inspection", { size: 28, weight: "Bold", color: C.green, w: 708 });
addText(dTermiteLeft, "What the inspector checks: clear access to the roof void and subfloor, wet-area walls, external slab edges, and yard timber. What the written report covers: areas inspected, moisture findings, and any access limits.", {
  size: 16, weight: "Regular", color: C.green, w: 708, lineHeight: 24,
});
addText(dTermiteLeft, "Pick a day and a two-hour arrival window", { size: 16, weight: "Semi Bold", color: C.green });
const dDayRow = autoFrame("DayStrip", "HORIZONTAL", { gap: 8 });
makeChip(dDayRow, "Mon · Open", false);
makeChip(dDayRow, "Tue · Full", false);
makeChip(dDayRow, "Wed · Open", true);
makeChip(dDayRow, "Thu · Open", false);
makeChip(dDayRow, "Fri · Full", false);
makeChip(dDayRow, "Sat · Open", false);
attachH(dTermiteLeft, dDayRow, "HUG", "HUG");

const dWinRow = autoFrame("WindowStrip", "HORIZONTAL", { gap: 8 });
makeChip(dWinRow, "07:30–09:30", false);
makeChip(dWinRow, "09:30–11:30", true);
makeChip(dWinRow, "11:30–13:30", false);
makeChip(dWinRow, "13:30–15:30", false);
attachH(dTermiteLeft, dWinRow, "HUG", "HUG");
makeButton(dTermiteLeft, "Book inspection", "primary");

imageSlots.IMG_INSPECTION = makeImageSlot(dTermite, "IMG_INSPECTION", 540, 320, "pest-inspection.jpg");

// Three-step Quote Builder + Service Area Check
divider(dBody, 1280);

const dQuoteSec = autoFrame("QuoteBuilderSection", "HORIZONTAL", { gap: 32, w: 1280 });
attachH(dBody, dQuoteSec, "FIXED", "HUG");

const dQuoteForm = autoFrame("QuoteSteps", "VERTICAL", {
  gap: 16,
  p: 24,
  fill: C.white,
  stroke: C.sage,
  strokeWeight: 1,
  radius: 4,
  w: 820,
});
attachH(dQuoteSec, dQuoteForm, "FIXED", "HUG");
addText(dQuoteForm, "Three-step quote builder", { size: 24, weight: "Bold", color: C.green, w: 772 });

const dStepTabs = autoFrame("QuoteStepperTabs", "HORIZONTAL", { gap: 8 });
makeChip(dStepTabs, "1. Pest & access", true);
makeChip(dStepTabs, "2. Suburb & postcode", false);
makeChip(dStepTabs, "3. Contact & window", false);
attachH(dQuoteForm, dStepTabs, "HUG", "HUG");

addText(dQuoteForm, "Tailored check (Termites): Do you have clear access to the roof void and subfloor?", {
  size: 16, weight: "Medium", color: C.green, w: 772,
});
const dAccessChips = autoFrame("AccessChips", "HORIZONTAL", { gap: 8 });
makeChip(dAccessChips, "Roof void clear", true);
makeChip(dAccessChips, "Subfloor clear", false);
makeChip(dAccessChips, "Concrete slab", false);
attachH(dQuoteForm, dAccessChips, "HUG", "HUG");

addText(dQuoteForm, "Suburb & four-digit postcode check (Perth WA)", { size: 16, weight: "Semi Bold", color: C.green });
const dSuburbInput = autoFrame("SuburbInput", "HORIZONTAL", {
  mainAlign: "SPACE_BETWEEN",
  crossAlign: "CENTER",
  p: 12,
  fill: C.white,
  stroke: C.green,
  strokeWeight: 1.5,
  radius: 4,
  w: 440,
});
addText(dSuburbInput, "Subiaco · 6008 (In service area)", { size: 15, weight: "Medium", color: C.green });
attachH(dQuoteForm, dSuburbInput, "FIXED", "HUG");
makeButton(dQuoteForm, "Get a quote", "primary");

const dQuoteSummary = autoFrame("QuoteSummaryCard", "VERTICAL", {
  gap: 12,
  p: 24,
  fill: C.tint,
  stroke: C.sage,
  strokeWeight: 1,
  radius: 4,
  w: 428,
});
attachH(dQuoteSec, dQuoteSummary, "FIXED", "HUG");
addText(dQuoteSummary, "Your quote summary", { size: 20, weight: "Bold", color: C.green });
addText(dQuoteSummary, "Pest: Termites (JOB-01)\nAccess: Roof void clear\nSuburb: Subiaco 6008\nWindow: Wed 09:30–11:30\nFinal price confirmed after the technician sees the property.", {
  size: 15, weight: "Regular", color: C.green, w: 380, lineHeight: 24,
});

// Prepare for your visit (with IMG_KITCHEN)
divider(dBody, 1280);

const dPrepSec = autoFrame("PrepareSection", "HORIZONTAL", { gap: 32, w: 1280 });
attachH(dBody, dPrepSec, "FIXED", "HUG");

imageSlots.IMG_KITCHEN = makeImageSlot(dPrepSec, "IMG_KITCHEN", 540, 304, "pest-kitchen.jpg");

const dPrepRight = autoFrame("PrepareSheets", "VERTICAL", { gap: 14, w: 708 });
attachH(dPrepSec, dPrepRight, "FIXED", "HUG");
addText(dPrepRight, "Prepare for your visit", { size: 28, weight: "Bold", color: C.green, w: 708 });
addText(dPrepRight, "Cockroaches: clear under the sink and empty lower cupboard shelves before the technician arrives.", {
  size: 16, weight: "Regular", color: C.green, w: 708, lineHeight: 24,
});
addText(dPrepRight, "Termites: clear access to the roof void manhole, garage perimeter, and subfloor hatch.", {
  size: 16, weight: "Regular", color: C.green, w: 708, lineHeight: 24,
});
const dPrepBtns = autoFrame("PrepActions", "HORIZONTAL", { gap: 12 });
makeButton(dPrepBtns, "Print prep sheet", "outline");
attachH(dPrepRight, dPrepBtns, "HUG", "HUG");

// Service Areas, Hours & Office Staff View
divider(dBody, 1280);

const dOfficeArea = autoFrame("AreasAndOffice", "HORIZONTAL", { gap: 32, w: 1280 });
attachH(dBody, dOfficeArea, "FIXED", "HUG");

const dAreasCard = autoFrame("ServiceAreasCard", "VERTICAL", {
  gap: 12,
  p: 24,
  fill: C.white,
  stroke: C.sage,
  strokeWeight: 1,
  radius: 4,
  w: 520,
});
attachH(dOfficeArea, dAreasCard, "FIXED", "HUG");
addText(dAreasCard, "Perth suburbs we work in", { size: 22, weight: "Bold", color: C.green });
addText(dAreasCard, "Fremantle · Subiaco · Nedlands · Victoria Park · Cottesloe · Morley · Joondalup · Midland · Cannington · Rockingham", {
  size: 15, weight: "Medium", color: C.green, w: 472, lineHeight: 24, underline: true,
});
addText(dAreasCard, "Opening hours\nMon–Fri: 07:00 – 17:30\nSat: 08:00 – 13:00\nSun: Closed\nLocation: Australia (Perth metro)", {
  size: 15, weight: "Regular", color: C.green, w: 472, lineHeight: 22,
});

const dOfficeCard = autoFrame("OfficeStaffView", "VERTICAL", {
  gap: 12,
  p: 24,
  fill: C.white,
  stroke: C.green,
  strokeWeight: 1.5,
  radius: 4,
  w: 728,
});
attachH(dOfficeArea, dOfficeCard, "FIXED", "HUG");
addText(dOfficeCard, "Office staff view — Enquiries & tracking", { size: 22, weight: "Bold", color: C.green });
const dStatusRow = autoFrame("StatusChips", "HORIZONTAL", { gap: 8 });
makeChip(dStatusRow, "new (2)", true);
makeChip(dStatusRow, "called (1)", false);
makeChip(dStatusRow, "booked (3)", false);
makeChip(dStatusRow, "lost (0)", false);
attachH(dOfficeCard, dStatusRow, "HUG", "HUG");

addText(dOfficeCard, "ENQ-104 · Termites · Subiaco 6008 · status: new\nENQ-103 · Cockroaches · Fremantle 6160 · status: booked", {
  size: 14, weight: "Medium", color: C.green, w: 680, lineHeight: 22,
});
addText(dOfficeCard, "dataLayer events: quote_start · suburb_check · inspection_book · call_click · quote_submit", {
  size: 13, weight: "Regular", color: C.green, w: 680,
});

// Interactive States Strip (Gate requirement)
divider(dBody, 1280);

const dStatesSec = autoFrame("InteractiveStatesStrip", "VERTICAL", {
  gap: 14,
  p: 20,
  fill: C.white,
  stroke: C.sage,
  strokeWeight: 1,
  radius: 4,
  w: 1280,
});
attachH(dBody, dStatesSec, "FIXED", "HUG");
addText(dStatesSec, "Interactive states — Light & Dark theme controls", { size: 18, weight: "Bold", color: C.green });
const dStatesRow = autoFrame("StatesRow", "HORIZONTAL", { gap: 16, crossAlign: "CENTER" });
makeButton(dStatesRow, "Default CTA", "primary");
makeButton(dStatesRow, "Focus CTA", "primary");
makeChip(dStatesRow, "Chip Default", false);
makeChip(dStatesRow, "Chip Selected", true);
addText(dStatesRow, "Underlined link", { size: 15, weight: "Medium", color: C.green, underline: true });
const dDarkToggle = autoFrame("DarkToggleState", "HORIZONTAL", {
  mainAlign: "CENTER", crossAlign: "CENTER", fill: C.green, stroke: C.lime, strokeWeight: 2, radius: 18, w: 36, h: 36,
});
addText(dDarkToggle, "☀", { size: 16, weight: "Bold", color: C.white });
attachH(dStatesRow, dDarkToggle, "FIXED", "FIXED");
attachH(dStatesSec, dStatesRow, "HUG", "HUG");

// Footer
const dFooter = autoFrame("Footer", "HORIZONTAL", {
  mainAlign: "SPACE_BETWEEN",
  crossAlign: "CENTER",
  fill: C.green,
  pt: 28,
  pb: 28,
  pl: 80,
  pr: 80,
  w: 1440,
});
attachH(desktop, dFooter, "FILL", "HUG");
addText(dFooter, "Corvane Pest Control", { size: 18, weight: "Bold", color: C.white });
addText(dFooter, "The look and the features can all change to suit you.", { size: 14, weight: "Regular", color: C.tint });

// =========================================================
// 2. MOBILE - 390
// =========================================================
const mobile = autoFrame("Mobile - 390", "VERTICAL", {
  gap: 0,
  fill: C.white,
  w: 390,
});
mobile.x = 1520;
mobile.y = 0;
page.appendChild(mobile);
mobile.layoutSizingHorizontal = "FIXED";
mobile.layoutSizingVertical = "HUG";

// Mobile Header
const mHeader = autoFrame("MobileHeader", "HORIZONTAL", {
  mainAlign: "SPACE_BETWEEN",
  crossAlign: "CENTER",
  fill: C.green,
  pt: 14,
  pb: 14,
  pl: 16,
  pr: 16,
  w: 390,
});
attachH(mobile, mHeader, "FILL", "HUG");
addText(mHeader, "Corvane Pest Control", { size: 17, weight: "Bold", color: C.white });
const mThemeBtn = autoFrame("MobileThemeToggle", "HORIZONTAL", {
  mainAlign: "CENTER", crossAlign: "CENTER", fill: C.green, stroke: C.sage, strokeWeight: 1.5, radius: 18, w: 36, h: 36,
});
addText(mThemeBtn, "☾", { size: 15, weight: "Semi Bold", color: C.white });
attachH(mHeader, mThemeBtn, "FIXED", "FIXED");

// Mobile Hero
const mHero = autoFrame("MobileHero", "VERTICAL", {
  gap: 16,
  p: 16,
  fill: C.green,
  w: 390,
});
attachH(mobile, mHero, "FILL", "HUG");
addText(mHero, "Tell us what you found and see what happens next.", {
  size: 26, weight: "Bold", color: C.white, w: 358, lineHeight: 32,
});

// 2-column picker grid on 390px
const mGrid = autoFrame("MobilePestGrid", "VERTICAL", { gap: 10, w: 358 });
attachH(mHero, mGrid, "FIXED", "HUG");
for (let r = 0; r < 5; r++) {
  const row = autoFrame("MPestRow-" + (r + 1), "HORIZONTAL", { gap: 10, w: 358 });
  attachH(mGrid, row, "FIXED", "HUG");
  const i1 = r * 2;
  const i2 = r * 2 + 1;
  if (i1 < PESTS.length) makePestCard(row, PESTS[i1].ref, PESTS[i1].title, PESTS[i1].cue, 174, i1 === 0);
  if (i2 < PESTS.length) makePestCard(row, PESTS[i2].ref, PESTS[i2].title, PESTS[i2].cue, 174, false);
}
makeButton(mHero, "Get a quote", "primary", { fillW: true });
imageSlots.IMG_HERO_MOBILE = makeImageSlot(mHero, "IMG_HERO_MOBILE", 358, 201, "pest-hero.jpg");

// Mobile Body
const mBody = autoFrame("MobileBody", "VERTICAL", {
  gap: 24,
  pt: 24,
  pb: 24,
  pl: 16,
  pr: 16,
  w: 390,
});
attachH(mobile, mBody, "FILL", "HUG");

addText(mBody, "How a visit works in four steps", { size: 22, weight: "Bold", color: C.green, w: 358 });
STEPS.forEach((st, i) => {
  const sc = autoFrame("MStep-" + st.num, "VERTICAL", {
    gap: 6, p: 14, fill: i === 0 ? C.tint : C.white, stroke: i === 0 ? C.lime : C.sage, strokeWeight: i === 0 ? 2 : 1, radius: 4, w: 358,
  });
  addText(sc, "Step " + st.num + " · " + st.title, { size: 16, weight: "Bold", color: C.green, w: 330 });
  addText(sc, st.desc, { size: 15, weight: "Regular", color: C.green, w: 330, lineHeight: 21 });
  attachH(mBody, sc, "FIXED", "HUG");
});

divider(mBody, 358);
addText(mBody, "Termite inspection", { size: 22, weight: "Bold", color: C.green, w: 358 });
imageSlots.IMG_INSPECTION_MOBILE = makeImageSlot(mBody, "IMG_INSPECTION_MOBILE", 358, 201, "pest-inspection.jpg");
const mDays = autoFrame("MobileDayTrack", "HORIZONTAL", { gap: 8 });
makeChip(mDays, "Mon", false);
makeChip(mDays, "Wed · Open", true);
makeChip(mDays, "Thu", false);
attachH(mBody, mDays, "HUG", "HUG");

divider(mBody, 358);
addText(mBody, "Prepare for your visit", { size: 22, weight: "Bold", color: C.green, w: 358 });
imageSlots.IMG_KITCHEN_MOBILE = makeImageSlot(mBody, "IMG_KITCHEN_MOBILE", 358, 201, "pest-kitchen.jpg");
addText(mBody, "Cockroaches: clear under the sink before the technician arrives.", { size: 16, weight: "Regular", color: C.green, w: 358, lineHeight: 22 });

divider(mBody, 358);
addText(mBody, "Office staff view", { size: 20, weight: "Bold", color: C.green, w: 358 });
const mOfficeCard = autoFrame("MOfficeCard", "VERTICAL", {
  gap: 8, p: 14, fill: C.white, stroke: C.green, strokeWeight: 1.5, radius: 4, w: 358,
});
addText(mOfficeCard, "ENQ-104 · Termites · Subiaco 6008 · new", { size: 14, weight: "Semi Bold", color: C.green, w: 330 });
addText(mOfficeCard, "dataLayer: quote_start · suburb_check", { size: 13, weight: "Regular", color: C.green, w: 330 });
attachH(mBody, mOfficeCard, "FIXED", "HUG");

// Mobile Footer + Sticky Bottom Bar
const mFooter = autoFrame("MobileFooter", "VERTICAL", {
  gap: 8, fill: C.green, p: 16, w: 390,
});
attachH(mobile, mFooter, "FILL", "HUG");
addText(mFooter, "Corvane Pest Control", { size: 16, weight: "Bold", color: C.white });
addText(mFooter, "The look and the features can all change to suit you.", { size: 14, weight: "Regular", color: C.tint, w: 358 });

const mStickyBar = autoFrame("MobileStickyBar", "HORIZONTAL", {
  gap: 10, fill: C.green, stroke: C.sage, strokeWeight: 1, pt: 10, pb: 10, pl: 16, pr: 16, w: 390,
});
attachH(mobile, mStickyBar, "FILL", "HUG");
makeButton(mStickyBar, "Call", "outline-light", { fillW: true });
makeButton(mStickyBar, "Quote", "primary", { fillW: true });

return {
  pageId: page.id,
  desktopId: desktop.id,
  desktopSize: { w: Math.round(desktop.width), h: Math.round(desktop.height) },
  mobileId: mobile.id,
  mobileSize: { w: Math.round(mobile.width), h: Math.round(mobile.height) },
  imageSlots: Object.fromEntries(Object.entries(imageSlots).map(([k, v]) => [k, v.id])),
};
