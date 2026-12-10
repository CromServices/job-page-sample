// Meridew — Figma build script (payload.js)
// Palette: Sea Glass (Light) / Deep Ocean (Dark)
// Fonts: Bricolage Grotesque (headings & numerals), Inter (body & UI)

const fonts = await figma.listAvailableFontsAsync();
const hasFont = (family, style) => fonts.some(f => f.fontName.family === family && f.fontName.style === style);

const pickFont = (family, preferredStyles, fallbackFamily = "Inter") => {
  for (const s of preferredStyles) {
    if (hasFont(family, s)) return { family, style: s };
  }
  for (const s of preferredStyles) {
    if (hasFont(fallbackFamily, s)) return { family: fallbackFamily, style: s };
  }
  return { family: "Inter", style: "Regular" };
};

const F_DISPLAY_BOLD = pickFont("Bricolage Grotesque", ["Bold", "SemiBold", "Semi Bold", "Medium", "Regular"]);
const F_DISPLAY_SEMI = pickFont("Bricolage Grotesque", ["SemiBold", "Semi Bold", "Bold", "Medium", "Regular"]);
const F_BODY_REG = pickFont("Inter", ["Regular"]);
const F_BODY_MED = pickFont("Inter", ["Medium", "Regular"]);
const F_BODY_SEMI = pickFont("Inter", ["Semi Bold", "SemiBold", "Bold", "Medium"]);
const F_BODY_BOLD = pickFont("Inter", ["Bold", "Semi Bold", "Regular"]);

await Promise.all([
  figma.loadFontAsync(F_DISPLAY_BOLD),
  figma.loadFontAsync(F_DISPLAY_SEMI),
  figma.loadFontAsync(F_BODY_REG),
  figma.loadFontAsync(F_BODY_MED),
  figma.loadFontAsync(F_BODY_SEMI),
  figma.loadFontAsync(F_BODY_BOLD),
]);

const hex = (h) => {
  const clean = h.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16) / 255,
    g: parseInt(clean.slice(2, 4), 16) / 255,
    b: parseInt(clean.slice(4, 6), 16) / 255,
  };
};

const solid = (h, opacity = 1) => [{ type: "SOLID", color: hex(h), opacity }];

const LIGHT = {
  bg: "#F2FFF9",
  tile: "#C7F2E3",
  grout: "#8FD9C4",
  controlBorder: "#2F5D62",
  mid: "#5BA7A0",
  accent: "#2F5D62",
  accentText: "#F2FFF9",
  text: "#0A1A4A",
  textMuted: "#2F5D62",
  chrome: "#C0C0C0",
  focus: "#0A1A4A",
  inputBg: "#F2FFF9",
};

const DARK = {
  bg: "#0A1A4A",
  tile: "#0A1A4A",
  grout: "#1446A0",
  controlBorder: "#2A8FD8",
  highlight: "#2A8FD8",
  accent: "#7FD4F5",
  accentText: "#0A1A4A",
  text: "#E0F7FF",
  textMuted: "#7FD4F5",
  chrome: "#C0C0C0",
  focus: "#7FD4F5",
  inputBg: "#0D225E",
};

const page = figma.currentPage;
page.name = "Meridew — Sea Glass & Deep Ocean";

// Helper: create auto-layout frame
const box = (name, dir = "VERTICAL", opts = {}) => {
  const f = figma.createAutoLayout(dir, { name });
  if (opts.bg) f.fills = solid(opts.bg, opts.bgOpacity ?? 1);
  else f.fills = [];
  if (opts.stroke) {
    f.strokes = solid(opts.stroke, opts.strokeOpacity ?? 1);
    f.strokeWeight = opts.strokeWeight ?? 1;
    f.strokeAlign = opts.strokeAlign ?? "INSIDE";
  }
  if (opts.radius !== undefined) f.cornerRadius = opts.radius;
  if (opts.gap !== undefined) f.itemSpacing = opts.gap;
  if (opts.px !== undefined) {
    f.paddingLeft = opts.px;
    f.paddingRight = opts.px;
  }
  if (opts.py !== undefined) {
    f.paddingTop = opts.py;
    f.paddingBottom = opts.py;
  }
  if (opts.p !== undefined) {
    f.paddingLeft = f.paddingRight = f.paddingTop = f.paddingBottom = opts.p;
  }
  if (opts.align) f.counterAxisAlignItems = opts.align;
  if (opts.justify) f.primaryAxisAlignItems = opts.justify;
  if (opts.wrap) f.layoutWrap = "WRAP";
  if (opts.counterGap !== undefined) f.counterAxisSpacing = opts.counterGap;
  if (opts.clip !== undefined) f.clipsContent = opts.clip;
  return f;
};

// Helper: create text node safely (textAutoResize AFTER resize)
const txt = (content, opts = {}) => {
  const t = figma.createText();
  t.fontName = opts.font ?? F_BODY_REG;
  t.fontSize = opts.size ?? 18;
  t.fills = solid(opts.color ?? LIGHT.text, opts.opacity ?? 1);
  if (opts.lh) t.lineHeight = { unit: "PERCENT", value: opts.lh };
  if (opts.ls) t.letterSpacing = { unit: "PERCENT", value: opts.ls };
  if (opts.align) t.textAlignHorizontal = opts.align;
  t.characters = String(content);
  if (opts.width) {
    t.resize(opts.width, 24);
    t.textAutoResize = "HEIGHT";
  } else {
    t.textAutoResize = "WIDTH_AND_HEIGHT";
  }
  return t;
};

const addFill = (parent, child) => {
  parent.appendChild(child);
  child.layoutSizingHorizontal = "FILL";
  return child;
};

const addTextFill = (parent, content, opts = {}) => {
  const t = txt(content, { ...opts, width: opts.width ?? 300 });
  parent.appendChild(t);
  t.layoutSizingHorizontal = "FILL";
  t.textAutoResize = "HEIGHT";
  return t;
};

const makeButton = (label, theme, opts = {}) => {
  const bg = opts.outline ? "transparent" : theme.accent;
  const fg = opts.outline ? theme.text : theme.accentText;
  const b = box(opts.name ?? `Button: ${label}`, "HORIZONTAL", {
    bg: opts.outline ? undefined : bg,
    stroke: opts.chrome ? theme.chrome : (opts.outline ? theme.grout : undefined),
    strokeWeight: opts.chrome ? 1.5 : 1,
    radius: 6,
    px: opts.px ?? 22,
    py: opts.py ?? 13,
    align: "CENTER",
    justify: "CENTER",
    gap: 8,
  });
  const l = txt(label, { font: F_BODY_SEMI, size: opts.size ?? 15, color: fg });
  b.appendChild(l);
  return b;
};

const makeChip = (label, theme, selected = false, opts = {}) => {
  const c = box(opts.name ?? `Chip: ${label}`, "HORIZONTAL", {
    bg: selected ? theme.accent : theme.bg,
    stroke: selected ? theme.accent : theme.controlBorder,
    strokeWeight: 1,
    radius: 6,
    px: opts.px ?? 14,
    py: opts.py ?? 10,
    align: "CENTER",
    justify: "CENTER",
  });
  const l = txt(label, {
    font: selected ? F_BODY_SEMI : F_BODY_MED,
    size: opts.size ?? 14,
    color: selected ? theme.accentText : theme.text,
  });
  c.appendChild(l);
  return c;
};

const makeInput = (label, placeholder, theme, width, opts = {}) => {
  const wrap = box(`Field: ${label}`, "VERTICAL", { gap: 6 });
  addTextFill(wrap, label, { font: F_BODY_SEMI, size: 14, color: theme.text, width });
  const field = box("Input Box", "HORIZONTAL", {
    bg: theme.inputBg,
    stroke: opts.focused ? theme.focus : theme.controlBorder,
    strokeWeight: opts.focused ? 2 : 1,
    radius: 6,
    px: 14,
    py: 12,
    align: "CENTER",
  });
  addFill(wrap, field);
  addTextFill(field, placeholder, {
    font: F_BODY_REG,
    size: 16,
    color: opts.hasValue ? theme.text : theme.textMuted,
    width: width - 28,
  });
  return wrap;
};

const makePhotoSlot = (name, width, height, theme) => {
  const slot = figma.createFrame();
  slot.name = name;
  slot.resize(width, height);
  slot.fills = solid(theme.tile);
  slot.strokes = solid(theme.grout);
  slot.strokeWeight = 1;
  slot.cornerRadius = 6;
  slot.clipsContent = true;
  return slot;
};

const createdNodeIds = [];
const slots = {};

// =========================================================
// 1. DESKTOP 1440 — HOME (SEA GLASS LIGHT)
// =========================================================
const desktopHome = box("Desktop 1440 — Home (Sea Glass)", "VERTICAL", {
  bg: LIGHT.bg,
  gap: 0,
  align: "CENTER",
});
desktopHome.resize(1440, 100);
desktopHome.layoutSizingVertical = "HUG";
desktopHome.x = 0;
desktopHome.y = 0;
page.appendChild(desktopHome);
createdNodeIds.push(desktopHome.id);

// Nav
const navWrap = box("Nav Bar", "HORIZONTAL", {
  bg: LIGHT.bg,
  stroke: LIGHT.grout,
  strokeWeight: 1,
  px: 80,
  py: 18,
  align: "CENTER",
  justify: "SPACE_BETWEEN",
});
addFill(desktopHome, navWrap);
const brand = txt("Meridew", { font: F_DISPLAY_BOLD, size: 24, color: LIGHT.text });
navWrap.appendChild(brand);

const navActions = box("Nav Actions", "HORIZONTAL", { gap: 12, align: "CENTER" });
navWrap.appendChild(navActions);
const themeBtn = box("Theme Toggle", "HORIZONTAL", {
  bg: LIGHT.tile,
  stroke: LIGHT.controlBorder,
  strokeWeight: 1,
  radius: 6,
  px: 12,
  py: 10,
  align: "CENTER",
  justify: "CENTER",
});
themeBtn.appendChild(txt("Dark mode", { font: F_BODY_MED, size: 13, color: LIGHT.text }));
navActions.appendChild(themeBtn);
navActions.appendChild(makeButton("Book a call-back", LIGHT, { chrome: true }));

// Main Centred Column (max 1280px inside 1440px -> px 80)
const mainCol = box("Main Centred Stack", "VERTICAL", {
  px: 80,
  py: 56,
  gap: 72,
  align: "CENTER",
});
addFill(desktopHome, mainCol);

// Hero (Solid field, no hero photo)
const hero = box("Hero", "VERTICAL", { gap: 20, align: "CENTER" });
hero.resize(820, 100);
hero.layoutSizingVertical = "HUG";
mainCol.appendChild(hero);

addTextFill(hero, "Never lose a renovation job to a slow reply", {
  font: F_DISPLAY_BOLD,
  size: 52,
  lh: 112,
  color: LIGHT.text,
  align: "CENTER",
  width: 820,
});
addTextFill(hero, "Meridew answers bathroom and home renovation enquiries within minutes, drafts the quote from your rates, and books your call-back window.", {
  font: F_BODY_REG,
  size: 18,
  lh: 155,
  color: LIGHT.textMuted,
  align: "CENTER",
  width: 680,
});
hero.appendChild(makeButton("Book a call-back", LIGHT, { px: 28, py: 15, size: 16 }));

// Tiled Opening Board (max width 1280px, centred, 1px grout lines)
const boardOuter = box("Tiled Opening Board", "VERTICAL", {
  bg: LIGHT.grout,
  stroke: LIGHT.grout,
  strokeWeight: 1,
  radius: 8,
  gap: 1,
  clip: true,
});
boardOuter.resize(1280, 100);
boardOuter.layoutSizingVertical = "HUG";
mainCol.appendChild(boardOuter);

const boardHeader = box("Board Header", "HORIZONTAL", {
  bg: LIGHT.tile,
  px: 24,
  py: 14,
  align: "CENTER",
  justify: "SPACE_BETWEEN",
});
addFill(boardOuter, boardHeader);
boardHeader.appendChild(txt("Live enquiry sequence (12 seconds)", { font: F_BODY_SEMI, size: 14, color: LIGHT.text }));
boardHeader.appendChild(makeChip("Replay", LIGHT, false, { px: 14, py: 12, size: 13 }));

const boardRow = box("Board Tiles Row", "HORIZONTAL", { gap: 1 });
addFill(boardOuter, boardRow);

const boardTiles = [
  { time: "11:14 am · Website form", title: "Hannah, Balmain", body: "Looking to retile our main bathroom and fit a walk-in shower. Around 9 sqm." },
  { time: "11:17 am · Meridew reply", title: "First reply in 3 mins", body: "Hi Hannah, thanks for reaching out about your Balmain bathroom. We can call between 2 pm and 4 pm today." },
  { time: "11:19 am · Drafted quote", title: "Estimate ready to check", body: "Walk-in shower and 9 sqm floor retile from your saved rates: A$12,000." },
  { time: "11:21 am · Booked", title: "Call-back window held", body: "Thursday 2:00 pm – 4:00 pm added to your calendar with Hannah's scope notes." },
];
for (const item of boardTiles) {
  const tile = box(`Board Tile: ${item.title}`, "VERTICAL", {
    bg: LIGHT.tile,
    p: 24,
    gap: 10,
  });
  boardRow.appendChild(tile);
  tile.layoutSizingHorizontal = "FILL";
  tile.layoutSizingVertical = "HUG";
  addTextFill(tile, item.time, { font: F_BODY_MED, size: 13, color: LIGHT.textMuted, width: 270 });
  addTextFill(tile, item.title, { font: F_DISPLAY_SEMI, size: 20, color: LIGHT.text, width: 270 });
  addTextFill(tile, item.body, { font: F_BODY_REG, size: 15, lh: 150, color: LIGHT.text, width: 270 });
}

// Cost of a slow reply + Wide quiet photo band
const costSec = box("The Cost of a Slow Reply", "VERTICAL", { gap: 24, align: "CENTER" });
costSec.resize(1280, 100);
costSec.layoutSizingVertical = "HUG";
mainCol.appendChild(costSec);

const costCopy = box("Cost Copy", "VERTICAL", { gap: 12 });
costCopy.resize(720, 100);
costCopy.layoutSizingVertical = "HUG";
costSec.appendChild(costCopy);
addTextFill(costCopy, "The cost of a slow reply", { font: F_DISPLAY_BOLD, size: 32, color: LIGHT.text, width: 720 });
addTextFill(costCopy, "When an enquiry lands while you are on site or in the ute, a reply four or six hours later often reaches someone who has already booked another builder. Answering within five minutes keeps the job warm until you are free to call.", {
  font: F_BODY_REG,
  size: 18,
  lh: 160,
  color: LIGHT.text,
  width: 720,
});

const bathSlot = makePhotoSlot("img-saas-bathroom", 1280, 460, LIGHT);
costSec.appendChild(bathSlot);
slots["img-saas-bathroom"] = bathSlot.id;
createdNodeIds.push(bathSlot.id);

// ROI Calculator
const calcSec = box("ROI Calculator", "VERTICAL", {
  bg: LIGHT.tile,
  stroke: LIGHT.grout,
  strokeWeight: 1,
  radius: 8,
  p: 36,
  gap: 28,
});
calcSec.resize(1040, 100);
calcSec.layoutSizingVertical = "HUG";
mainCol.appendChild(calcSec);

const calcHead = box("Calc Header", "VERTICAL", { gap: 8 });
addFill(calcSec, calcHead);
addTextFill(calcHead, "Work out what faster replies mean for your jobs", { font: F_DISPLAY_BOLD, size: 28, color: LIGHT.text, width: 968 });
addTextFill(calcHead, "Adjust the numbers below to match your business. Every assumption is yours to change.", { font: F_BODY_REG, size: 16, color: LIGHT.textMuted, width: 968 });

const calcBody = box("Calc Grid", "HORIZONTAL", { gap: 32, align: "MIN" });
addFill(calcSec, calcBody);

const calcInputs = box("Calc Inputs", "VERTICAL", { gap: 14 });
calcBody.appendChild(calcInputs);
calcInputs.layoutSizingHorizontal = "FILL";

const inputRows = [
  ["Enquiries a month", "60"],
  ["Average job value", "A$12,000"],
  ["Current win rate", "20%"],
  ["Current hours to first reply", "6 hrs"],
  ["Win-rate gain (under 5 min reply, yours to adjust)", "+4 pts"],
];
for (const [lbl, val] of inputRows) {
  const row = box(`Stepper: ${lbl}`, "HORIZONTAL", {
    bg: LIGHT.bg,
    stroke: LIGHT.controlBorder,
    strokeWeight: 1,
    radius: 6,
    px: 16,
    py: 12,
    align: "CENTER",
    justify: "SPACE_BETWEEN",
  });
  addFill(calcInputs, row);
  row.appendChild(txt(lbl, { font: F_BODY_MED, size: 15, color: LIGHT.text }));
  row.appendChild(txt(`-   ${val}   +`, { font: F_DISPLAY_SEMI, size: 17, color: LIGHT.accent }));
}

const calcOutputs = box("Calc Outputs", "VERTICAL", {
  bg: LIGHT.bg,
  stroke: LIGHT.grout,
  strokeWeight: 1,
  radius: 6,
  p: 24,
  gap: 18,
});
calcOutputs.resize(380, 100);
calcOutputs.layoutSizingVertical = "HUG";
calcBody.appendChild(calcOutputs);

const outItems = [
  ["Extra jobs a month", "2.4"],
  ["Extra revenue a month", "A$28,800"],
  ["Crew plan comparison", "A$129 / mo"],
];
for (const [lbl, val] of outItems) {
  const item = box(lbl, "VERTICAL", { gap: 4 });
  addFill(calcOutputs, item);
  addTextFill(item, lbl, { font: F_BODY_MED, size: 14, color: LIGHT.textMuted, width: 332 });
  addTextFill(item, val, { font: F_DISPLAY_BOLD, size: 32, color: LIGHT.text, width: 332 });
}
addTextFill(calcOutputs, "Crew costs A$129 a month. The extra wins it brings are worth about A$28,800 a month at your numbers. How we worked this out: (60 × 4%) = 2.4 extra jobs; 2.4 × A$12,000 = A$28,800.", {
  font: F_BODY_REG,
  size: 13,
  lh: 145,
  color: LIGHT.textMuted,
  width: 332,
});

// Pricing (Tiled grout-lined strip)
const pricingSec = box("Pricing", "VERTICAL", { gap: 24, align: "CENTER" });
pricingSec.resize(1040, 100);
pricingSec.layoutSizingVertical = "HUG";
mainCol.appendChild(pricingSec);

const pricingTop = box("Pricing Top", "HORIZONTAL", { align: "CENTER", justify: "SPACE_BETWEEN" });
addFill(pricingSec, pricingTop);
pricingTop.appendChild(txt("Simple plans, paid monthly or yearly", { font: F_DISPLAY_BOLD, size: 32, color: LIGHT.text }));
const toggleRow = box("Billing Toggle", "HORIZONTAL", { gap: 8 });
toggleRow.appendChild(makeChip("Monthly", LIGHT, true));
toggleRow.appendChild(makeChip("Yearly (10 months for 12)", LIGHT, false));
pricingTop.appendChild(toggleRow);

const planStrip = box("Plan Tiles", "HORIZONTAL", {
  bg: LIGHT.grout,
  stroke: LIGHT.grout,
  strokeWeight: 1,
  radius: 8,
  gap: 1,
  clip: true,
});
addFill(pricingSec, planStrip);

const plans = [
  { name: "Solo", price: "A$49 / month", yearly: "A$490 billed yearly", desc: "For sole traders answering enquiries between jobs.", selected: false },
  { name: "Crew", price: "A$129 / month", yearly: "A$1,290 billed yearly", desc: "For small renovation teams sharing one call-back calendar.", selected: true },
  { name: "Business", price: "A$289 / month", yearly: "A$2,890 billed yearly", desc: "For multi-crew builders managing high monthly enquiry volume.", selected: false },
];
for (const p of plans) {
  const pt = box(`Plan: ${p.name}`, "VERTICAL", {
    bg: LIGHT.tile,
    stroke: p.selected ? LIGHT.accent : undefined,
    strokeWeight: p.selected ? 2 : 0,
    p: 28,
    gap: 14,
  });
  planStrip.appendChild(pt);
  pt.layoutSizingHorizontal = "FILL";
  pt.layoutSizingVertical = "HUG";
  addTextFill(pt, p.name, { font: F_DISPLAY_SEMI, size: 22, color: LIGHT.text, width: 280 });
  addTextFill(pt, p.price, { font: F_DISPLAY_BOLD, size: 32, color: LIGHT.text, width: 280 });
  addTextFill(pt, p.yearly, { font: F_BODY_MED, size: 14, color: LIGHT.textMuted, width: 280 });
  addTextFill(pt, p.desc, { font: F_BODY_REG, size: 16, lh: 150, color: LIGHT.text, width: 280 });
  pt.appendChild(makeButton("Book a call-back", LIGHT));
}

// How the call-back works (3 plain steps in prose + 2 photos)
const howSec = box("How the Call-Back Works", "VERTICAL", { gap: 32 });
howSec.resize(1040, 100);
howSec.layoutSizingVertical = "HUG";
mainCol.appendChild(howSec);

addTextFill(howSec, "How the call-back works", { font: F_DISPLAY_BOLD, size: 32, color: LIGHT.text, width: 1040 });

const step1Row = box("Step 1 Row", "HORIZONTAL", { gap: 36, align: "CENTER" });
addFill(howSec, step1Row);
const step1Text = box("Step 1 Prose", "VERTICAL", { gap: 10 });
step1Row.appendChild(step1Text);
step1Text.layoutSizingHorizontal = "FILL";
addTextFill(step1Text, "Enquiry arrives", { font: F_DISPLAY_SEMI, size: 22, color: LIGHT.text, width: 520 });
addTextFill(step1Text, "Website forms, texts and social messages land in one queue. Meridew replies within minutes in your plain voice, confirms the suburb and room scope, and holds the lead while you finish on site.", {
  font: F_BODY_REG, size: 18, lh: 160, color: LIGHT.text, width: 520,
});
const tileSlot = makePhotoSlot("img-saas-tile-samples", 440, 260, LIGHT);
step1Row.appendChild(tileSlot);
slots["img-saas-tile-samples"] = tileSlot.id;
createdNodeIds.push(tileSlot.id);

const step2Text = box("Step 2 Prose", "VERTICAL", { gap: 10 });
addFill(howSec, step2Text);
addTextFill(step2Text, "Quote is drafted", { font: F_DISPLAY_SEMI, size: 22, color: LIGHT.text, width: 720 });
addTextFill(step2Text, "From your standard tile, labour and waterproofing rates, Meridew prepares a clear draft estimate for you to check before you pick up the phone.", {
  font: F_BODY_REG, size: 18, lh: 160, color: LIGHT.text, width: 720,
});

const step3Row = box("Step 3 Row", "HORIZONTAL", { gap: 36, align: "CENTER" });
addFill(howSec, step3Row);
const levelSlot = makePhotoSlot("img-saas-level-spacers", 440, 260, LIGHT);
step3Row.appendChild(levelSlot);
slots["img-saas-level-spacers"] = levelSlot.id;
createdNodeIds.push(levelSlot.id);
const step3Text = box("Step 3 Prose", "VERTICAL", { gap: 10 });
step3Row.appendChild(step3Text);
step3Text.layoutSizingHorizontal = "FILL";
addTextFill(step3Text, "Call-back window is booked", { font: F_DISPLAY_SEMI, size: 22, color: LIGHT.text, width: 520 });
addTextFill(step3Text, "The homeowner picks one of your open two-hour call-back windows. It drops straight into your calendar with their notes attached, so you call back prepared.", {
  font: F_BODY_REG, size: 18, lh: 160, color: LIGHT.text, width: 520,
});

// Questions Accordion
const faqSec = box("Questions Accordion", "VERTICAL", { gap: 16 });
faqSec.resize(820, 100);
faqSec.layoutSizingVertical = "HUG";
mainCol.appendChild(faqSec);

addTextFill(faqSec, "Questions", { font: F_DISPLAY_BOLD, size: 32, color: LIGHT.text, width: 820 });
const faqs = [
  ["Where is my data stored?", "Your enquiry records, drafted quotes and call-back schedule stay under your account and are used only to manage your bookings."],
  ["How do I cancel?", "You can cancel any monthly or yearly plan from your account settings before your next billing date."],
  ["What happens to an enquiry at 2 a.m.?", "Meridew sends a calm acknowledgement right away, gathers the bathroom or renovation details, and offers your next available daytime call-back window."],
  ["Who sees the quotes?", "Only you and the team members you add see your rates and draft quotes. Drafts are never sent as fixed prices without your review."],
];
for (let i = 0; i < faqs.length; i++) {
  const [q, a] = faqs[i];
  const item = box(`FAQ: ${q}`, "VERTICAL", {
    bg: LIGHT.tile,
    stroke: LIGHT.controlBorder,
    strokeWeight: 1,
    radius: 6,
    p: 20,
    gap: 8,
  });
  addFill(faqSec, item);
  addTextFill(item, q, { font: F_BODY_SEMI, size: 17, color: LIGHT.text, width: 780 });
  if (i === 0) {
    addTextFill(item, a, { font: F_BODY_REG, size: 16, lh: 155, color: LIGHT.textMuted, width: 780 });
  }
}

// Book a Call-Back Form (Light)
const formSec = box("Book a Call-Back Form", "VERTICAL", {
  bg: LIGHT.tile,
  stroke: LIGHT.grout,
  strokeWeight: 1,
  radius: 8,
  p: 36,
  gap: 20,
});
formSec.resize(820, 100);
formSec.layoutSizingVertical = "HUG";
mainCol.appendChild(formSec);

addTextFill(formSec, "Book a call-back", { font: F_DISPLAY_BOLD, size: 32, color: LIGHT.text, width: 748 });
addTextFill(formSec, "Pick a day and two-hour window that suits your schedule.", { font: F_BODY_REG, size: 16, color: LIGHT.textMuted, width: 748 });

const planPick = box("Selected Plan Chips", "HORIZONTAL", { gap: 8, wrap: true });
addFill(formSec, planPick);
planPick.appendChild(makeChip("Solo · A$49/mo", LIGHT, false));
planPick.appendChild(makeChip("Crew · A$129/mo", LIGHT, true));
planPick.appendChild(makeChip("Business · A$289/mo", LIGHT, false));

addFill(formSec, makeInput("Your name", "Full name", LIGHT, 748));
addFill(formSec, makeInput("Email address", "Email", LIGHT, 748));
addFill(formSec, makeInput("Australian phone", "04XX XXX XXX", LIGHT, 748));

addTextFill(formSec, "Day (next five business days)", { font: F_BODY_SEMI, size: 14, color: LIGHT.text, width: 748 });
const dayRow = box("Day Strip", "HORIZONTAL", { gap: 8, wrap: true });
addFill(formSec, dayRow);
["Mon 14 Dec", "Tue 15 Dec", "Wed 16 Dec", "Thu 17 Dec", "Fri 18 Dec"].forEach((d, idx) => {
  dayRow.appendChild(makeChip(d, LIGHT, idx === 1));
});

addTextFill(formSec, "Call-back window", { font: F_BODY_SEMI, size: 14, color: LIGHT.text, width: 748 });
const winRow = box("Window Strip", "HORIZONTAL", { gap: 8, wrap: true });
addFill(formSec, winRow);
["8 to 10", "10 to 12", "12 to 2", "2 to 4", "4 to 6"].forEach((w, idx) => {
  winRow.appendChild(makeChip(w, LIGHT, idx === 3));
});

addTextFill(formSec, "We use your details only to make the call-back you requested. Nothing is shared or added to a mailing list.", {
  font: F_BODY_REG, size: 13, color: LIGHT.textMuted, width: 748,
});
formSec.appendChild(makeButton("Book a call-back", LIGHT, { px: 28, py: 15, size: 16 }));

// Footer
const footer = box("Footer", "HORIZONTAL", {
  bg: LIGHT.bg,
  stroke: LIGHT.grout,
  strokeWeight: 1,
  px: 80,
  py: 28,
  align: "CENTER",
  justify: "SPACE_BETWEEN",
});
addFill(desktopHome, footer);
footer.appendChild(txt("Meridew", { font: F_DISPLAY_BOLD, size: 20, color: LIGHT.text }));
footer.appendChild(txt("Call-back and quote software for Australian renovation businesses · Australia", {
  font: F_BODY_REG, size: 14, color: LIGHT.textMuted,
}));


// =========================================================
// 2. DESKTOP 1440 — DARK THEME (DEEP OCEAN) + SUCCESS STATE
// =========================================================
const desktopDark = box("Desktop 1440 — Deep Ocean & Booking Success", "VERTICAL", {
  bg: DARK.bg,
  gap: 0,
  align: "CENTER",
});
desktopDark.resize(1440, 100);
desktopDark.layoutSizingVertical = "HUG";
desktopDark.x = 1540;
desktopDark.y = 0;
page.appendChild(desktopDark);
createdNodeIds.push(desktopDark.id);

const darkNav = box("Dark Nav", "HORIZONTAL", {
  bg: DARK.bg,
  stroke: DARK.grout,
  strokeWeight: 1,
  px: 80,
  py: 18,
  align: "CENTER",
  justify: "SPACE_BETWEEN",
});
addFill(desktopDark, darkNav);
darkNav.appendChild(txt("Meridew", { font: F_DISPLAY_BOLD, size: 24, color: DARK.text }));
const darkNavAct = box("Dark Nav Actions", "HORIZONTAL", { gap: 12, align: "CENTER" });
darkNav.appendChild(darkNavAct);
const lightSwitch = box("Theme Toggle Light", "HORIZONTAL", {
  bg: DARK.tile,
  stroke: DARK.highlight,
  strokeWeight: 1,
  radius: 6,
  px: 12,
  py: 10,
});
lightSwitch.appendChild(txt("Light mode", { font: F_BODY_MED, size: 13, color: DARK.text }));
darkNavAct.appendChild(lightSwitch);
darkNavAct.appendChild(makeButton("Book a call-back", DARK, { chrome: true }));

const darkMain = box("Dark Main", "VERTICAL", { px: 80, py: 56, gap: 40, align: "CENTER" });
addFill(desktopDark, darkMain);

const darkHero = box("Dark Hero", "VERTICAL", { gap: 16, align: "CENTER" });
darkHero.resize(820, 100);
darkHero.layoutSizingVertical = "HUG";
darkMain.appendChild(darkHero);
addTextFill(darkHero, "Never lose a renovation job to a slow reply", {
  font: F_DISPLAY_BOLD, size: 46, lh: 112, color: DARK.text, align: "CENTER", width: 820,
});
addTextFill(darkHero, "Deep Ocean theme · Booking confirmation and calendar invite state.", {
  font: F_BODY_REG, size: 17, color: DARK.textMuted, align: "CENTER", width: 680,
});

// Success Tile (Deep Ocean)
const successTile = box("Booking Success Tile", "VERTICAL", {
  bg: DARK.tile,
  stroke: DARK.highlight,
  strokeWeight: 1,
  radius: 8,
  p: 36,
  gap: 18,
});
successTile.resize(820, 100);
successTile.layoutSizingVertical = "HUG";
darkMain.appendChild(successTile);

addTextFill(successTile, "Call-back window booked", { font: F_DISPLAY_BOLD, size: 30, color: DARK.text, width: 748 });
addTextFill(successTile, "We have reserved Tuesday 15 Dec, 2 to 4 pm for your Crew plan call-back.", {
  font: F_BODY_REG, size: 18, lh: 155, color: DARK.text, width: 748,
});
const summaryBox = box("Owner Email Summary", "VERTICAL", {
  bg: DARK.inputBg,
  stroke: DARK.grout,
  strokeWeight: 1,
  radius: 6,
  p: 20,
  gap: 8,
});
addFill(successTile, summaryBox);
addTextFill(summaryBox, "Your booking details", { font: F_BODY_SEMI, size: 14, color: DARK.textMuted, width: 708 });
addTextFill(summaryBox, "Plan: Crew (A$129/month) · Day: Tue 15 Dec · Window: 2 to 4 pm", {
  font: F_BODY_REG, size: 15, color: DARK.text, width: 708,
});
successTile.appendChild(makeButton("Download calendar invite (.ics)", DARK));


// =========================================================
// 3. MOBILE 390 — HOME (SEA GLASS LIGHT)
// =========================================================
const mobileHome = box("Mobile 390 — Home (Sea Glass)", "VERTICAL", {
  bg: LIGHT.bg,
  gap: 0,
  align: "CENTER",
});
mobileHome.resize(390, 100);
mobileHome.layoutSizingVertical = "HUG";
mobileHome.x = 3080;
mobileHome.y = 0;
page.appendChild(mobileHome);
createdNodeIds.push(mobileHome.id);

const mobNav = box("Mobile Nav", "HORIZONTAL", {
  bg: LIGHT.bg,
  stroke: LIGHT.grout,
  strokeWeight: 1,
  px: 16,
  py: 14,
  align: "CENTER",
  justify: "SPACE_BETWEEN",
});
addFill(mobileHome, mobNav);
mobNav.appendChild(txt("Meridew", { font: F_DISPLAY_BOLD, size: 20, color: LIGHT.text }));
const mobNavRight = box("Mob Nav Actions", "HORIZONTAL", { gap: 8, align: "CENTER" });
mobNav.appendChild(mobNavRight);
const mobTheme = box("Mob Theme", "HORIZONTAL", {
  bg: LIGHT.tile, stroke: LIGHT.controlBorder, strokeWeight: 1, radius: 6, px: 10, py: 8,
});
mobTheme.appendChild(txt("Dark", { font: F_BODY_MED, size: 12, color: LIGHT.text }));
mobNavRight.appendChild(mobTheme);
mobNavRight.appendChild(makeButton("Book a call-back", LIGHT, { px: 12, py: 8, size: 13, chrome: true }));

const mobCol = box("Mobile Content", "VERTICAL", { px: 16, py: 32, gap: 40, align: "CENTER" });
addFill(mobileHome, mobCol);

const mobHero = box("Mobile Hero", "VERTICAL", { gap: 14, align: "CENTER" });
addFill(mobCol, mobHero);
addTextFill(mobHero, "Never lose a renovation job to a slow reply", {
  font: F_DISPLAY_BOLD, size: 32, lh: 114, color: LIGHT.text, align: "CENTER", width: 358,
});
addTextFill(mobHero, "Meridew answers enquiries within minutes, drafts the quote from your rates, and books your call-back window.", {
  font: F_BODY_REG, size: 17, lh: 155, color: LIGHT.textMuted, align: "CENTER", width: 358,
});
mobHero.appendChild(makeButton("Book a call-back", LIGHT, { px: 24, py: 14, size: 15 }));

const mobBoard = box("Mobile Board", "VERTICAL", {
  bg: LIGHT.grout, stroke: LIGHT.grout, strokeWeight: 1, radius: 8, gap: 1, clip: true,
});
addFill(mobCol, mobBoard);
for (const item of boardTiles.slice(0, 2)) {
  const mt = box(`Mob Tile: ${item.title}`, "VERTICAL", { bg: LIGHT.tile, p: 18, gap: 6 });
  addFill(mobBoard, mt);
  addTextFill(mt, item.time, { font: F_BODY_MED, size: 12, color: LIGHT.textMuted, width: 322 });
  addTextFill(mt, item.title, { font: F_DISPLAY_SEMI, size: 18, color: LIGHT.text, width: 322 });
  addTextFill(mt, item.body, { font: F_BODY_REG, size: 15, lh: 145, color: LIGHT.text, width: 322 });
}

// Mobile Calculator (full-width steppers)
const mobCalc = box("Mobile Calculator", "VERTICAL", {
  bg: LIGHT.tile, stroke: LIGHT.grout, strokeWeight: 1, radius: 8, p: 20, gap: 14,
});
addFill(mobCol, mobCalc);
addTextFill(mobCalc, "Work out what faster replies mean for your jobs", {
  font: F_DISPLAY_BOLD, size: 22, color: LIGHT.text, width: 318,
});
for (const [lbl, val] of inputRows.slice(0, 3)) {
  const mStep = box(`Mob Stepper: ${lbl}`, "VERTICAL", {
    bg: LIGHT.bg, stroke: LIGHT.controlBorder, strokeWeight: 1, radius: 6, p: 12, gap: 6,
  });
  addFill(mobCalc, mStep);
  addTextFill(mStep, lbl, { font: F_BODY_MED, size: 14, color: LIGHT.text, width: 294 });
  addTextFill(mStep, `-     ${val}     +`, { font: F_DISPLAY_SEMI, size: 18, color: LIGHT.accent, width: 294 });
}
const mobOut = box("Mob Output", "VERTICAL", {
  bg: LIGHT.bg, stroke: LIGHT.grout, strokeWeight: 1, radius: 6, p: 16, gap: 4,
});
addFill(mobCalc, mobOut);
addTextFill(mobOut, "Extra revenue a month", { font: F_BODY_MED, size: 13, color: LIGHT.textMuted, width: 286 });
addTextFill(mobOut, "A$28,800", { font: F_DISPLAY_BOLD, size: 28, color: LIGHT.text, width: 286 });

// Mobile Stacked Plans (Chosen first: Crew)
const mobPlans = box("Mobile Plans (Chosen First)", "VERTICAL", { gap: 12 });
addFill(mobCol, mobPlans);
const mobPlanOrder = [plans[1], plans[0], plans[2]];
for (const p of mobPlanOrder) {
  const mp = box(`Mob Plan: ${p.name}`, "VERTICAL", {
    bg: LIGHT.tile,
    stroke: p.selected ? LIGHT.accent : LIGHT.grout,
    strokeWeight: p.selected ? 2 : 1,
    radius: 6,
    p: 20,
    gap: 8,
  });
  addFill(mobPlans, mp);
  addTextFill(mp, `${p.name} · ${p.price}`, { font: F_DISPLAY_BOLD, size: 20, color: LIGHT.text, width: 318 });
  addTextFill(mp, p.yearly, { font: F_BODY_MED, size: 13, color: LIGHT.textMuted, width: 318 });
  addTextFill(mp, p.desc, { font: F_BODY_REG, size: 15, color: LIGHT.text, width: 318 });
}

// Mobile 1-column Form
const mobForm = box("Mobile Form", "VERTICAL", {
  bg: LIGHT.tile, stroke: LIGHT.grout, strokeWeight: 1, radius: 8, p: 20, gap: 14,
});
addFill(mobCol, mobForm);
addTextFill(mobForm, "Book a call-back", { font: F_DISPLAY_BOLD, size: 24, color: LIGHT.text, width: 318 });
addFill(mobForm, makeInput("Your name", "Full name", LIGHT, 318));
addFill(mobForm, makeInput("Australian phone", "04XX XXX XXX", LIGHT, 318));
addTextFill(mobForm, "Day strip (scrolls inside track)", { font: F_BODY_SEMI, size: 13, color: LIGHT.text, width: 318 });
const mobDayTrack = box("Day Track", "HORIZONTAL", { gap: 8, clip: true });
addFill(mobForm, mobDayTrack);
["Mon 14", "Tue 15", "Wed 16", "Thu 17"].forEach((d, i) => mobDayTrack.appendChild(makeChip(d, LIGHT, i === 1)));
addTextFill(mobForm, "Call-back window (wraps)", { font: F_BODY_SEMI, size: 13, color: LIGHT.text, width: 318 });
const mobWinWrap = box("Win Wrap", "HORIZONTAL", { gap: 8, wrap: true });
addFill(mobForm, mobWinWrap);
["8 to 10", "10 to 12", "12 to 2", "2 to 4", "4 to 6"].forEach((w, i) => mobWinWrap.appendChild(makeChip(w, LIGHT, i === 3)));
mobForm.appendChild(makeButton("Book a call-back", LIGHT));

const mobFooter = box("Mobile Footer", "VERTICAL", {
  bg: LIGHT.bg, stroke: LIGHT.grout, strokeWeight: 1, p: 20, gap: 6,
});
addFill(mobileHome, mobFooter);
addTextFill(mobFooter, "Meridew", { font: F_DISPLAY_BOLD, size: 18, color: LIGHT.text, width: 350 });
addTextFill(mobFooter, "Australia · Call-back and quote software", { font: F_BODY_REG, size: 13, color: LIGHT.textMuted, width: 350 });


// =========================================================
// 4. INTERACTIVE STATES STRIP (LIGHT & DARK)
// =========================================================
const statesStrip = box("Interactive States Strip", "VERTICAL", {
  bg: LIGHT.bg,
  stroke: LIGHT.grout,
  strokeWeight: 1,
  radius: 8,
  p: 36,
  gap: 24,
});
statesStrip.resize(1440, 100);
statesStrip.layoutSizingVertical = "HUG";
statesStrip.x = 0;
statesStrip.y = desktopHome.height + 120;
page.appendChild(statesStrip);
createdNodeIds.push(statesStrip.id);

addTextFill(statesStrip, "Interactive States — Sea Glass (Light) & Deep Ocean (Dark)", {
  font: F_DISPLAY_BOLD, size: 22, color: LIGHT.text, width: 1368,
});

const lightRow = box("Light States Row", "HORIZONTAL", { gap: 16, align: "CENTER", wrap: true });
addFill(statesStrip, lightRow);
lightRow.appendChild(makeButton("Default", LIGHT));
const hoverBtn = makeButton("Hover", LIGHT);
hoverBtn.fills = solid("#23494D");
lightRow.appendChild(hoverBtn);
const focusBtn = makeButton("Focus (2px #0A1A4A)", LIGHT);
focusBtn.strokes = solid(LIGHT.focus);
focusBtn.strokeWeight = 2;
lightRow.appendChild(focusBtn);
lightRow.appendChild(makeChip("Chip Default", LIGHT, false));
lightRow.appendChild(makeChip("Chip Selected", LIGHT, true));
const chipFocus = makeChip("Chip Focus", LIGHT, false);
chipFocus.strokes = solid(LIGHT.focus);
chipFocus.strokeWeight = 2;
lightRow.appendChild(chipFocus);

const darkRow = box("Dark States Row", "HORIZONTAL", {
  bg: DARK.bg, radius: 6, p: 20, gap: 16, align: "CENTER", wrap: true,
});
addFill(statesStrip, darkRow);
darkRow.appendChild(makeButton("Default", DARK));
const dFocusBtn = makeButton("Focus (2px #7FD4F5)", DARK);
dFocusBtn.strokes = solid(DARK.focus);
dFocusBtn.strokeWeight = 2;
darkRow.appendChild(dFocusBtn);
darkRow.appendChild(makeChip("Chip Default", DARK, false));
darkRow.appendChild(makeChip("Chip Selected", DARK, true));
const dInput = makeInput("Focused Input", "0412 345 678", DARK, 240, { focused: true, hasValue: true });
darkRow.appendChild(dInput);

return {
  pageId: page.id,
  frames: {
    desktopHome: desktopHome.id,
    desktopDark: desktopDark.id,
    mobileHome: mobileHome.id,
    statesStrip: statesStrip.id,
  },
  slots,
  createdCount: createdNodeIds.length,
};
