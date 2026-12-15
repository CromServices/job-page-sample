// Merrowby Counselling — v2 Lilac Haze (Figma Plugin API payload)
// Palette: #F6F0FF, #DCC8FF, #B49CFF, #7C6CF2, #3B2E9E (Lilac Haze only)
// Font: Inter only

await figma.loadFontAsync({ family: "Inter", style: "Regular" });
await figma.loadFontAsync({ family: "Inter", style: "Medium" });
await figma.loadFontAsync({ family: "Inter", style: "Semi Bold" });
await figma.loadFontAsync({ family: "Inter", style: "Bold" });

const C = {
  bgLight: { r: 246 / 255, g: 240 / 255, b: 255 / 255 },   // #F6F0FF
  lilac:   { r: 220 / 255, g: 200 / 255, b: 255 / 255 },   // #DCC8FF
  accent:  { r: 180 / 255, g: 156 / 255, b: 255 / 255 },   // #B49CFF
  graphic: { r: 124 / 255, g: 108 / 255, b: 242 / 255 },   // #7C6CF2
  indigo:  { r: 59 / 255,  g: 46 / 255,  b: 158 / 255 },   // #3B2E9E
};

const solid = (color, opacity = 1) => [{ type: "SOLID", color, opacity }];

function makeText(str, { size = 18, style = "Regular", color = C.indigo, lh = null, ls = 0, width = null } = {}) {
  const t = figma.createText();
  t.fontName = { family: "Inter", style };
  t.characters = str;
  t.fontSize = size;
  if (lh !== null) {
    t.lineHeight = typeof lh === "number" ? { unit: "PIXELS", value: lh } : lh;
  } else {
    t.lineHeight = { unit: "PERCENT", value: 155 };
  }
  if (ls !== 0) {
    t.letterSpacing = { unit: "PERCENT", value: ls };
  }
  t.fills = solid(color);
  if (width !== null) {
    t.resize(width, 20);
    t.textAutoResize = "HEIGHT";
  } else {
    t.textAutoResize = "WIDTH_AND_HEIGHT";
  }
  return t;
}

function makeRect(w, h, color, { opacity = 1, stroke = null, strokeWeight = 2, radius = 0, name = "Rect" } = {}) {
  const r = figma.createRectangle();
  r.name = name;
  r.resize(w, h);
  r.fills = color ? solid(color, opacity) : [];
  if (stroke) {
    r.strokes = solid(stroke);
    r.strokeWeight = strokeWeight;
  }
  if (radius) r.cornerRadius = radius;
  return r;
}

function makeAutoFrame(name, dir = "VERTICAL", { gap = 16, padX = 0, padY = 0, fill = null, stroke = null, strokeWeight = 2, radius = 0 } = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  f.itemSpacing = gap;
  f.paddingLeft = padX;
  f.paddingRight = padX;
  f.paddingTop = padY;
  f.paddingBottom = padY;
  f.primaryAxisSizingMode = "AUTO";
  f.counterAxisSizingMode = "AUTO";
  f.fills = fill ? solid(fill) : [];
  if (stroke) {
    f.strokes = solid(stroke);
    f.strokeWeight = strokeWeight;
  }
  if (radius) f.cornerRadius = radius;
  return f;
}

function makeButton(label, { bg = C.bgLight, fg = C.indigo, stroke = null, height = 48, padX = 24, fontSize = 16 } = {}) {
  const b = makeAutoFrame(`Btn / ${label}`, "HORIZONTAL", { gap: 8, padX, padY: 0, fill: bg, stroke, strokeWeight: 2, radius: 4 });
  b.primaryAxisAlignItems = "CENTER";
  b.counterAxisAlignItems = "CENTER";
  b.resize(120, height);
  b.primaryAxisSizingMode = "AUTO";
  b.counterAxisSizingMode = "FIXED";
  const t = makeText(label, { size: fontSize, style: "Semi Bold", color: fg });
  b.appendChild(t);
  return b;
}

function makeChip(label, { selected = false, onIndigo = false, disabled = false, width = null, height = 44 } = {}) {
  let bg = C.bgLight;
  let fg = C.indigo;
  let stroke = C.indigo;
  if (onIndigo) {
    bg = selected ? C.bgLight : C.indigo;
    fg = selected ? C.indigo : C.bgLight;
    stroke = C.accent;
  } else if (selected) {
    bg = C.indigo;
    fg = C.bgLight;
    stroke = C.indigo;
  } else if (disabled) {
    bg = C.lilac;
    fg = C.indigo;
    stroke = C.accent;
  }
  const c = makeAutoFrame(`Chip / ${label}`, "HORIZONTAL", { gap: 6, padX: 14, padY: 0, fill: bg, stroke, strokeWeight: 2, radius: 4 });
  c.primaryAxisAlignItems = "CENTER";
  c.counterAxisAlignItems = "CENTER";
  c.resize(width || 156, height);
  c.primaryAxisSizingMode = width ? "FIXED" : "AUTO";
  c.counterAxisSizingMode = "FIXED";
  if (disabled) c.opacity = 0.45;
  const t = makeText(label, { size: 15, style: "Medium", color: fg });
  c.appendChild(t);
  return c;
}

const page = figma.currentPage;
page.name = "Merrowby Counselling — v2 Lilac Haze";
page.backgrounds = solid(C.lilac);

// ==========================================
// 1. DESKTOP 1440px
// ==========================================
const desktop = figma.createFrame();
desktop.name = "Desktop 1440";
desktop.layoutMode = "VERTICAL";
desktop.itemSpacing = 0;
desktop.primaryAxisSizingMode = "AUTO";
desktop.counterAxisSizingMode = "FIXED";
desktop.resize(1440, 100);
desktop.fills = solid(C.indigo);
desktop.x = 0;
desktop.y = 0;
page.appendChild(desktop);

// --- SECTION 1: HERO (Indigo) ---
const heroSec = figma.createFrame();
heroSec.name = "01 Hero (Indigo)";
heroSec.resize(1440, 1140);
heroSec.fills = solid(C.indigo);
heroSec.clipsContent = true;
desktop.appendChild(heroSec);
heroSec.layoutSizingHorizontal = "FILL";
heroSec.layoutSizingVertical = "FIXED";

// Drifting light patch (14% #DCC8FF diagonal parallelogram)
const lightPatch = figma.createRectangle();
lightPatch.name = "Drifting Light Patch (14% #DCC8FF)";
lightPatch.resize(620, 960);
lightPatch.x = 860;
lightPatch.y = -40;
lightPatch.rotation = -14;
lightPatch.fills = solid(C.lilac, 0.14);
heroSec.appendChild(lightPatch);

// Top Nav (1280 centred at x=80)
const nav = makeAutoFrame("Top Nav", "HORIZONTAL", { gap: 24, padX: 0, padY: 0 });
nav.x = 80;
nav.y = 28;
nav.resize(1280, 48);
nav.primaryAxisSizingMode = "FIXED";
nav.counterAxisSizingMode = "FIXED";
nav.primaryAxisAlignItems = "SPACE_BETWEEN";
nav.counterAxisAlignItems = "CENTER";
heroSec.appendChild(nav);

const wordmark = makeText("Merrowby Counselling", { size: 20, style: "Semi Bold", color: C.bgLight });
nav.appendChild(wordmark);

const navRight = makeAutoFrame("Nav Links & Actions", "HORIZONTAL", { gap: 24, padX: 0, padY: 0 });
navRight.counterAxisAlignItems = "CENTER";
nav.appendChild(navRight);

for (const item of ["First session", "Practitioners", "Fees", "Book", "FAQ", "Privacy"]) {
  navRight.appendChild(makeText(item, { size: 15, style: "Medium", color: C.bgLight }));
}
navRight.appendChild(makeButton("Quick exit", { bg: C.bgLight, fg: C.indigo, height: 36, padX: 16, fontSize: 14 }));

const themeBtn = makeAutoFrame("Theme Toggle", "HORIZONTAL", { gap: 0, padX: 0, padY: 0, fill: C.indigo, stroke: C.accent, strokeWeight: 2, radius: 18 });
themeBtn.resize(36, 36);
themeBtn.primaryAxisSizingMode = "FIXED";
themeBtn.counterAxisSizingMode = "FIXED";
themeBtn.primaryAxisAlignItems = "CENTER";
themeBtn.counterAxisAlignItems = "CENTER";
themeBtn.appendChild(makeText("☀", { size: 16, style: "Medium", color: C.bgLight }));
navRight.appendChild(themeBtn);

// Hero Headline (cols 1-8) + Subcopy/CTA (cols 9-12)
const heroH1 = makeText("A quiet room,\nand a time\nthat is yours.", {
  size: 112, style: "Semi Bold", color: C.bgLight, lh: 104, ls: -2, width: 780,
});
heroH1.x = 80;
heroH1.y = 124;
heroSec.appendChild(heroH1);

const heroAside = makeAutoFrame("Hero Right Column", "VERTICAL", { gap: 24 });
heroAside.x = 920;
heroAside.y = 264;
heroSec.appendChild(heroAside);
heroAside.appendChild(makeText(
  "Sessions in the room, by video or by phone, with three practitioners who will not hurry you.",
  { size: 18, style: "Regular", color: C.bgLight, lh: 29, width: 440 }
));
heroAside.appendChild(makeButton("See the next openings", { bg: C.bgLight, fg: C.indigo, height: 48, padX: 24, fontSize: 16 }));

// Hero Photo 1280x560 with top-right 280px arch
const heroPhoto = makeRect(1280, 560, C.lilac, { name: "IMAGE_SLOT_HERO_DESKTOP" });
heroPhoto.x = 80;
heroPhoto.y = 532;
heroPhoto.topRightRadius = 280;
heroPhoto.topLeftRadius = 0;
heroPhoto.bottomLeftRadius = 0;
heroPhoto.bottomRightRadius = 0;
heroSec.appendChild(heroPhoto);

// Openings Card (560x220, #DCC8FF, #B49CFF 12/12 offset block)
const openingsOffset = makeRect(560, 224, C.accent, { name: "Openings Card Offset" });
openingsOffset.x = 92;
openingsOffset.y = 972;
heroSec.appendChild(openingsOffset);

const openingsCard = makeAutoFrame("Openings Card", "VERTICAL", { gap: 12, padX: 24, padY: 20, fill: C.lilac, stroke: C.indigo, strokeWeight: 2 });
openingsCard.x = 80;
openingsCard.y = 960;
openingsCard.resize(560, 224);
openingsCard.primaryAxisSizingMode = "FIXED";
openingsCard.counterAxisSizingMode = "FIXED";
heroSec.appendChild(openingsCard);

openingsCard.appendChild(makeText("Next openings, with the practitioner you pick next", { size: 15, style: "Semi Bold", color: C.indigo, width: 512 }));

const chipRow1 = makeAutoFrame("Chips Row 1", "HORIZONTAL", { gap: 12 });
openingsCard.appendChild(chipRow1);
chipRow1.appendChild(makeChip("Tue 10:00 am", { selected: true, width: 162 }));
chipRow1.appendChild(makeChip("Tue 2:30 pm", { width: 162 }));
chipRow1.appendChild(makeChip("Wed 9:30 am", { width: 162 }));

const chipRow2 = makeAutoFrame("Chips Row 2", "HORIZONTAL", { gap: 12 });
openingsCard.appendChild(chipRow2);
chipRow2.appendChild(makeChip("Wed 4:00 pm", { width: 162 }));
chipRow2.appendChild(makeChip("Thu 11:00 am", { width: 162 }));
chipRow2.appendChild(makeChip("Fri 1:00 pm", { width: 162 }));

// --- SECTION 2: HOW A FIRST SESSION GOES (#F6F0FF) ---
const sec2 = figma.createFrame();
sec2.name = "02 How a first session goes (Light)";
sec2.resize(1440, 1180);
sec2.fills = solid(C.bgLight);
sec2.clipsContent = false;
desktop.appendChild(sec2);
sec2.layoutSizingHorizontal = "FILL";
sec2.layoutSizingVertical = "FIXED";

// Detail Photo 400x533 bleeding 64px up into indigo
const detailPhoto = makeRect(400, 533, C.lilac, { name: "IMAGE_SLOT_DETAIL_DESKTOP" });
detailPhoto.x = 960;
detailPhoto.y = -64;
sec2.appendChild(detailPhoto);

const sec2Col = makeAutoFrame("Reading Column", "VERTICAL", { gap: 32 });
sec2Col.x = 80;
sec2Col.y = 120;
sec2.appendChild(sec2Col);

sec2Col.appendChild(makeText("How a first session goes", { size: 56, style: "Semi Bold", color: C.indigo, lh: 62, ls: -1.5, width: 680 }));

const steps = [
  ["01", "Arrive and settle", "Come in five minutes early, pour a glass of water, and take a seat."],
  ["02", "Say as much or as little as you like", "We start with what brought you here today, at your own pace."],
  ["03", "Decide how you want to work", "Together we agree on a rhythm, whether weekly, fortnightly, or one check-in."],
  ["04", "Leave with your next time held", "No pressure to book on the spot, or you can hold a time before you go."],
];

for (const [num, title, desc] of steps) {
  const row = makeAutoFrame(`Step ${num}`, "HORIZONTAL", { gap: 32 });
  row.counterAxisAlignItems = "CENTER";
  sec2Col.appendChild(row);
  row.appendChild(makeText(num, { size: 120, style: "Semi Bold", color: C.lilac, lh: 120, ls: -2 }));
  const textBox = makeAutoFrame(`Step ${num} Text`, "VERTICAL", { gap: 6 });
  row.appendChild(textBox);
  textBox.appendChild(makeText(title, { size: 28, style: "Semi Bold", color: C.indigo, lh: 34, width: 500 }));
  textBox.appendChild(makeText(desc, { size: 18, style: "Regular", color: C.indigo, lh: 28, width: 500 }));
  sec2Col.appendChild(makeRect(680, 2, C.indigo, { name: "Step Rule" }));
}

sec2Col.appendChild(makeText(
  "A sentence is plenty. You can tell us the rest in the room.",
  { size: 36, style: "Semi Bold", color: C.indigo, lh: 44, ls: -1, width: 680 }
));

// --- SECTION 3: PRACTITIONERS (#DCC8FF) ---
const sec3 = figma.createFrame();
sec3.name = "03 Practitioners (Lilac)";
sec3.resize(1440, 860);
sec3.fills = solid(C.lilac);
desktop.appendChild(sec3);
sec3.layoutSizingHorizontal = "FILL";
sec3.layoutSizingVertical = "FIXED";

const sec3Title = makeText("Three practitioners, unhurried", { size: 56, style: "Semi Bold", color: C.indigo, lh: 62, ls: -1.5, width: 800 });
sec3Title.x = 80;
sec3Title.y = 120;
sec3.appendChild(sec3Title);

const practitioners = [
  { init: "T", name: "Dr Tessa Hargrave", role: "Psychologist", days: "Works Mon, Tue, Thu", bio: "Adult individual sessions, life transitions, quiet anxiety and burnout.", yOff: 0 },
  { init: "C", name: "Callum Reid", role: "Counsellor", days: "Works Tue, Wed, Fri", bio: "Adults, couples, and parents booking for teenagers aged 12 to 17.", yOff: 64 },
  { init: "N", name: "Nadia Okafor", role: "Psychologist", days: "Works Mon, Wed, Thu", bio: "Grief, relationship patterns, and long-term reflective work.", yOff: 0 },
];

practitioners.forEach((p, idx) => {
  const cx = 80 + idx * 460;
  const cy = 240 + p.yOff;
  const off = makeRect(360, 480, C.accent, { name: `Card Offset ${p.name}` });
  off.x = cx + 12;
  off.y = cy + 12;
  sec3.appendChild(off);

  const card = makeAutoFrame(`Card / ${p.name}`, "VERTICAL", { gap: 20, padX: 28, padY: 28, fill: C.bgLight, stroke: C.indigo, strokeWeight: 2 });
  card.x = cx;
  card.y = cy;
  card.resize(360, 480);
  card.primaryAxisSizingMode = "FIXED";
  card.counterAxisSizingMode = "FIXED";
  sec3.appendChild(card);

  // Woven-dot top band (#B49CFF 25% opacity)
  card.appendChild(makeRect(304, 8, C.accent, { opacity: 0.25, name: "Wool Felt Accent" }));

  // Monogram 96px
  const mono = makeAutoFrame("Monogram", "HORIZONTAL", { gap: 0, padX: 0, padY: 0, fill: C.indigo, radius: 48 });
  mono.resize(96, 96);
  mono.primaryAxisSizingMode = "FIXED";
  mono.counterAxisSizingMode = "FIXED";
  mono.primaryAxisAlignItems = "CENTER";
  mono.counterAxisAlignItems = "CENTER";
  mono.appendChild(makeText(p.init, { size: 48, style: "Semi Bold", color: C.bgLight }));
  card.appendChild(mono);

  card.appendChild(makeText(p.name, { size: 30, style: "Semi Bold", color: C.indigo, lh: 36, width: 304 }));
  card.appendChild(makeText(`${p.role} · ${p.days}`, { size: 16, style: "Medium", color: C.indigo, width: 304 }));
  card.appendChild(makeText(p.bio, { size: 18, style: "Regular", color: C.indigo, lh: 28, width: 304 }));
  card.appendChild(makeText("Meet by phone, free 15 minutes →", { size: 16, style: "Semi Bold", color: C.indigo, width: 304 }));
});

// --- SECTION 4: SERVICES & FEES (#3B2E9E Indigo) ---
const sec4 = figma.createFrame();
sec4.name = "04 Services & Fees (Indigo)";
sec4.resize(1440, 820);
sec4.fills = solid(C.indigo);
sec4.clipsContent = true;
desktop.appendChild(sec4);
sec4.layoutSizingHorizontal = "FILL";
sec4.layoutSizingVertical = "FIXED";

const sec4Title = makeText("Sessions, fees and arriving", { size: 56, style: "Semi Bold", color: C.bgLight, lh: 62, ls: -1.5, width: 700 });
sec4Title.x = 80;
sec4Title.y = 100;
sec4.appendChild(sec4Title);

// Waiting photo 600x450 bleeding off left edge
const waitingPhoto = makeRect(600, 450, C.lilac, { name: "IMAGE_SLOT_WAITING_DESKTOP" });
waitingPhoto.x = -16;
waitingPhoto.y = 220;
sec4.appendChild(waitingPhoto);

// Fees card overlapping right edge of waiting photo
const feesOffset = makeRect(500, 420, C.accent, { name: "Fees Card Offset" });
feesOffset.x = 532;
feesOffset.y = 247;
sec4.appendChild(feesOffset);

const feesCard = makeAutoFrame("Fees Card", "VERTICAL", { gap: 16, padX: 28, padY: 28, fill: C.bgLight, stroke: C.indigo, strokeWeight: 2 });
feesCard.x = 520;
feesCard.y = 235;
feesCard.resize(500, 420);
feesCard.primaryAxisSizingMode = "FIXED";
feesCard.counterAxisSizingMode = "FIXED";
sec4.appendChild(feesCard);

const feeRows = [
  ["First session · 60 min", "Fees on request"],
  ["Follow-up session · 50 min", "Fees on request"],
  ["Couples session · 60 min", "Fees on request"],
  ["Meet your practitioner · 15 min", "Free phone call"],
];

for (const [label, price] of feeRows) {
  const fRow = makeAutoFrame(label, "HORIZONTAL", { gap: 12 });
  fRow.resize(444, 48);
  fRow.primaryAxisSizingMode = "FIXED";
  fRow.counterAxisSizingMode = "FIXED";
  fRow.primaryAxisAlignItems = "SPACE_BETWEEN";
  fRow.counterAxisAlignItems = "CENTER";
  fRow.appendChild(makeText(label, { size: 16, style: "Semi Bold", color: C.indigo }));
  fRow.appendChild(makeText(price, { size: 15, style: "Medium", color: C.indigo }));
  feesCard.appendChild(fRow);
  feesCard.appendChild(makeRect(444, 2, C.accent, { name: "Fee Rule" }));
}

feesCard.appendChild(makeText(
  "With a GP Mental Health Treatment Plan, Medicare rebates may apply to eligible sessions with a psychologist. We confirm the full fee in writing before your first appointment.",
  { size: 15, style: "Regular", color: C.indigo, lh: 22, width: 444 }
));

// Visit block on right
const visitBlock = makeAutoFrame("Visit Block", "VERTICAL", { gap: 16 });
visitBlock.x = 1068;
visitBlock.y = 240;
sec4.appendChild(visitBlock);
visitBlock.appendChild(makeText("In the room", { size: 32, style: "Semi Bold", color: C.bgLight, width: 292 }));
visitBlock.appendChild(makeText(
  "Enter by the side lane gate and press the bell for Merrowby Counselling. The waiting area has a bench, a single coat hook, and water ready.",
  { size: 18, style: "Regular", color: C.bgLight, lh: 28, width: 292 }
));
visitBlock.appendChild(makeText(
  "Step-free ground-floor access is available. Please arrive five minutes early. 48 hours' notice to reschedule or cancel.",
  { size: 16, style: "Regular", color: C.lilac, lh: 25, width: 292 }
));

// --- SECTION 5: BOOKING STAGE (Indigo + Folded Card 960px) ---
const sec5 = figma.createFrame();
sec5.name = "05 Booking Stage (Indigo)";
sec5.resize(1440, 1020);
sec5.fills = solid(C.indigo);
desktop.appendChild(sec5);
sec5.layoutSizingHorizontal = "FILL";
sec5.layoutSizingVertical = "FIXED";

const bookHeader = makeAutoFrame("Booking Header", "HORIZONTAL", { gap: 24 });
bookHeader.x = 240;
bookHeader.y = 80;
bookHeader.resize(960, 72);
bookHeader.primaryAxisSizingMode = "FIXED";
bookHeader.counterAxisSizingMode = "FIXED";
bookHeader.primaryAxisAlignItems = "SPACE_BETWEEN";
bookHeader.counterAxisAlignItems = "CENTER";
sec5.appendChild(bookHeader);

bookHeader.appendChild(makeText("Hold a time without a call", { size: 48, style: "Semi Bold", color: C.bgLight, ls: -1 }));
bookHeader.appendChild(makeButton("Returning client sign-in", { bg: C.indigo, fg: C.bgLight, stroke: C.accent, height: 44, padX: 18, fontSize: 15 }));

// Folded Card 960x760 + 12/12 #B49CFF offset
const bookOffset = makeRect(960, 760, C.accent, { name: "Booking Card Offset" });
bookOffset.x = 252;
bookOffset.y = 192;
sec5.appendChild(bookOffset);

const bookCard = makeAutoFrame("Folded Appointment Card", "HORIZONTAL", { gap: 0, padX: 0, padY: 0, fill: C.bgLight, stroke: C.indigo, strokeWeight: 2 });
bookCard.x = 240;
bookCard.y = 180;
bookCard.resize(960, 760);
bookCard.primaryAxisSizingMode = "FIXED";
bookCard.counterAxisSizingMode = "FIXED";
sec5.appendChild(bookCard);

// Left Panel 479px
const leftPanel = makeAutoFrame("Left Panel — Choose Time", "VERTICAL", { gap: 18, padX: 32, padY: 32 });
leftPanel.resize(479, 760);
leftPanel.primaryAxisSizingMode = "FIXED";
leftPanel.counterAxisSizingMode = "FIXED";
bookCard.appendChild(leftPanel);

const stepHeader = makeAutoFrame("Stepper & Hold", "HORIZONTAL", { gap: 12 });
stepHeader.resize(415, 28);
stepHeader.primaryAxisSizingMode = "FIXED";
stepHeader.counterAxisSizingMode = "FIXED";
stepHeader.primaryAxisAlignItems = "SPACE_BETWEEN";
stepHeader.counterAxisAlignItems = "CENTER";
leftPanel.appendChild(stepHeader);

const dots = makeAutoFrame("Stepper Dots", "HORIZONTAL", { gap: 8 });
stepHeader.appendChild(dots);
dots.appendChild(makeRect(12, 12, C.indigo, { radius: 6, name: "Dot 1 Active" }));
dots.appendChild(makeRect(12, 12, C.accent, { radius: 6, name: "Dot 2" }));
dots.appendChild(makeRect(12, 12, C.accent, { radius: 6, name: "Dot 3" }));
dots.appendChild(makeRect(12, 12, C.accent, { radius: 6, name: "Dot 4" }));
stepHeader.appendChild(makeText("Time held for 09:48", { size: 14, style: "Semi Bold", color: C.indigo }));

leftPanel.appendChild(makeText("1. Session type", { size: 18, style: "Semi Bold", color: C.indigo }));
const sessGrid = makeAutoFrame("Session Types", "VERTICAL", { gap: 8 });
leftPanel.appendChild(sessGrid);
const sRow1 = makeAutoFrame("Session Row 1", "HORIZONTAL", { gap: 8 });
sessGrid.appendChild(sRow1);
sRow1.appendChild(makeChip("First session · 60 min", { selected: true, width: 203 }));
sRow1.appendChild(makeChip("Follow-up · 50 min", { width: 204 }));
const sRow2 = makeAutoFrame("Session Row 2", "HORIZONTAL", { gap: 8 });
sessGrid.appendChild(sRow2);
sRow2.appendChild(makeChip("Couples · 60 min", { width: 203 }));
sRow2.appendChild(makeChip("Meet by phone · 15 min", { width: 204 }));

leftPanel.appendChild(makeText("2. How you attend", { size: 18, style: "Semi Bold", color: C.indigo }));
const attendRow = makeAutoFrame("Attend Row", "HORIZONTAL", { gap: 8 });
leftPanel.appendChild(attendRow);
attendRow.appendChild(makeChip("In the room", { selected: true, width: 133 }));
attendRow.appendChild(makeChip("Video", { width: 133 }));
attendRow.appendChild(makeChip("Phone", { width: 133 }));

leftPanel.appendChild(makeText("3. Practitioner", { size: 18, style: "Semi Bold", color: C.indigo }));
const pracRow = makeAutoFrame("Practitioner Picker", "HORIZONTAL", { gap: 8 });
leftPanel.appendChild(pracRow);
pracRow.appendChild(makeChip("Dr T. Hargrave", { selected: true, width: 133 }));
pracRow.appendChild(makeChip("Callum Reid", { width: 133 }));
pracRow.appendChild(makeChip("Nadia Okafor", { width: 133 }));

leftPanel.appendChild(makeText("4. Day & time", { size: 18, style: "Semi Bold", color: C.indigo }));
const dayStrip = makeAutoFrame("Day Strip", "HORIZONTAL", { gap: 6 });
leftPanel.appendChild(dayStrip);
dayStrip.appendChild(makeChip("Mon", { width: 78, height: 40 }));
dayStrip.appendChild(makeChip("Tue", { selected: true, width: 78, height: 40 }));
dayStrip.appendChild(makeChip("Wed", { disabled: true, width: 78, height: 40 }));
dayStrip.appendChild(makeChip("Thu", { width: 78, height: 40 }));
dayStrip.appendChild(makeChip("Fri", { disabled: true, width: 78, height: 40 }));

const timeRow = makeAutoFrame("Time Row", "HORIZONTAL", { gap: 8 });
leftPanel.appendChild(timeRow);
timeRow.appendChild(makeChip("10:00 am", { selected: true, width: 133 }));
timeRow.appendChild(makeChip("11:30 am", { width: 133 }));
timeRow.appendChild(makeChip("2:30 pm", { width: 133 }));

// Fold Line 2px #B49CFF
bookCard.appendChild(makeRect(2, 760, C.accent, { name: "Vertical Fold Line" }));

// Right Panel 479px
const rightPanel = makeAutoFrame("Right Panel — Details & Discreet Reminder", "VERTICAL", { gap: 16, padX: 32, padY: 32 });
rightPanel.resize(479, 760);
rightPanel.primaryAxisSizingMode = "FIXED";
rightPanel.counterAxisSizingMode = "FIXED";
bookCard.appendChild(rightPanel);

rightPanel.appendChild(makeText("Your details", { size: 18, style: "Semi Bold", color: C.indigo }));
const nameInput = makeAutoFrame("Name Input", "HORIZONTAL", { gap: 8, padX: 14, padY: 12, fill: C.bgLight, stroke: C.indigo, strokeWeight: 2, radius: 4 });
nameInput.resize(415, 44);
nameInput.primaryAxisSizingMode = "FIXED";
nameInput.counterAxisSizingMode = "FIXED";
nameInput.appendChild(makeText("Full name", { size: 15, style: "Regular", color: C.indigo }));
rightPanel.appendChild(nameInput);

rightPanel.appendChild(makeText("What brings you in (optional · 0 / 240)", { size: 14, style: "Medium", color: C.indigo }));
const noteBox = makeAutoFrame("Note Input", "VERTICAL", { gap: 8, padX: 14, padY: 12, fill: C.bgLight, stroke: C.indigo, strokeWeight: 2, radius: 4 });
noteBox.resize(415, 84);
noteBox.primaryAxisSizingMode = "FIXED";
noteBox.counterAxisSizingMode = "FIXED";
noteBox.appendChild(makeText("A sentence is plenty. You can tell us the rest in the room.", { size: 15, style: "Regular", color: C.indigo, width: 387 }));
rightPanel.appendChild(noteBox);

// Checkboxes (all unticked)
for (const chk of [
  "Booking for someone else (shows age bands)",
  "I have a GP Mental Health Treatment Plan",
  "Contact me about this booking",
  "Send a 24-hour reminder",
]) {
  const cRow = makeAutoFrame(`Checkbox / ${chk}`, "HORIZONTAL", { gap: 10 });
  cRow.counterAxisAlignItems = "CENTER";
  cRow.appendChild(makeRect(20, 20, C.bgLight, { stroke: C.indigo, strokeWeight: 2, radius: 3 }));
  cRow.appendChild(makeText(chk, { size: 14, style: "Regular", color: C.indigo, width: 380 }));
  rightPanel.appendChild(cRow);
}

// Signature Wow Moment: Discreet-reminder bubble (300px, radius 24, #F6F0FF / #DCC8FF)
const bubble = makeAutoFrame("Discreet Reminder Bubble", "VERTICAL", { gap: 6, padX: 18, padY: 14, fill: C.lilac, stroke: C.indigo, strokeWeight: 2, radius: 24 });
bubble.resize(300, 84);
bubble.primaryAxisSizingMode = "FIXED";
bubble.counterAxisSizingMode = "AUTO";
bubble.appendChild(makeText(
  "Merrowby Counselling: your session with Dr Tessa Hargrave is tomorrow at 10:00 am.",
  { size: 14, style: "Medium", color: C.indigo, lh: 20, width: 264 }
));
rightPanel.appendChild(bubble);

// Toggle 56x32
const toggleRow = makeAutoFrame("Discreet Toggle Row", "HORIZONTAL", { gap: 12 });
toggleRow.counterAxisAlignItems = "CENTER";
const track = figma.createFrame();
track.name = "Toggle Track";
track.resize(56, 32);
track.cornerRadius = 16;
track.fills = solid(C.accent);
const knob = makeRect(24, 24, C.bgLight, { radius: 12, name: "Knob" });
knob.x = 4;
knob.y = 4;
track.appendChild(knob);
toggleRow.appendChild(track);
toggleRow.appendChild(makeText("Keep my reminders discreet", { size: 15, style: "Semi Bold", color: C.indigo }));
rightPanel.appendChild(toggleRow);

rightPanel.appendChild(makeButton("Hold this time", { bg: C.indigo, fg: C.bgLight, height: 48, padX: 28, fontSize: 16 }));

// --- SECTION 6: FAQ & PRIVACY (#F6F0FF) ---
const sec6 = makeAutoFrame("06 FAQ & Privacy (Light)", "VERTICAL", { gap: 24, padX: 80, padY: 120, fill: C.bgLight });
desktop.appendChild(sec6);
sec6.layoutSizingHorizontal = "FILL";
sec6.layoutSizingVertical = "HUG";

sec6.appendChild(makeText("Questions & privacy", { size: 56, style: "Semi Bold", color: C.indigo, lh: 62, ls: -1.5, width: 680 }));

const faqs = [
  ["Do I need a referral or Mental Health Treatment Plan?", "No. You can book directly without a referral. If you have a GP Mental Health Treatment Plan, tick the box when booking and bring it along."],
  ["What happens if I need to cancel or move a session?", "Please give 48 hours' notice so we can offer the time to someone else."],
  ["How does the free 15-minute phone call work?", "Pick a practitioner and a 15-minute slot above. They call you at that time to answer questions before you decide."],
  ["How are my notes and contact details kept private?", "We collect only what is needed to hold your time and contact you. Read our plain-language privacy page for full details."],
];

for (const [q, a] of faqs) {
  sec6.appendChild(makeText(q, { size: 22, style: "Semi Bold", color: C.indigo, lh: 30, width: 680 }));
  sec6.appendChild(makeText(a, { size: 17, style: "Regular", color: C.indigo, lh: 27, width: 680 }));
  sec6.appendChild(makeRect(680, 2, C.indigo, { name: "FAQ Rule" }));
}

// --- SECTION 7: CRISIS PANEL & FOOTER (#3B2E9E Indigo) ---
const sec7 = makeAutoFrame("07 Crisis Panel & Footer (Indigo)", "VERTICAL", { gap: 48, padX: 80, padY: 96, fill: C.indigo });
desktop.appendChild(sec7);
sec7.layoutSizingHorizontal = "FILL";
sec7.layoutSizingVertical = "HUG";

const crisisPanel = makeAutoFrame("Crisis Panel", "VERTICAL", { gap: 8, padX: 32, padY: 28, fill: C.lilac, stroke: C.indigo, strokeWeight: 2 });
crisisPanel.resize(1280, 100);
crisisPanel.primaryAxisSizingMode = "AUTO";
crisisPanel.counterAxisSizingMode = "FIXED";
sec7.appendChild(crisisPanel);

crisisPanel.appendChild(makeText(
  "This practice is not an emergency or crisis service. If life is in danger, call Triple Zero (000). For crisis support at any hour, call Lifeline on 13 11 14, available 24/7.",
  { size: 18, style: "Semi Bold", color: C.indigo, lh: 28, width: 1216 }
));

const footRow = makeAutoFrame("Footer Row", "HORIZONTAL", { gap: 24 });
footRow.resize(1280, 40);
footRow.primaryAxisSizingMode = "FIXED";
footRow.counterAxisSizingMode = "FIXED";
footRow.primaryAxisAlignItems = "SPACE_BETWEEN";
footRow.counterAxisAlignItems = "CENTER";
sec7.appendChild(footRow);

footRow.appendChild(makeText("Merrowby Counselling · Australia", { size: 18, style: "Semi Bold", color: C.bgLight }));
footRow.appendChild(makeText("First session · Practitioners · Fees · Book · FAQ · Privacy · Quick exit", { size: 15, style: "Medium", color: C.lilac }));

sec7.appendChild(makeText("The look and the features can all change to suit you.", { size: 15, style: "Regular", color: C.lilac }));

// ==========================================
// 2. MOBILE 390px
// ==========================================
const mobile = figma.createFrame();
mobile.name = "Mobile 390";
mobile.layoutMode = "VERTICAL";
mobile.itemSpacing = 0;
mobile.primaryAxisSizingMode = "AUTO";
mobile.counterAxisSizingMode = "FIXED";
mobile.resize(390, 100);
mobile.fills = solid(C.indigo);
mobile.x = 1540;
mobile.y = 0;
page.appendChild(mobile);

// Mobile Hero
const mHero = makeAutoFrame("M01 Hero (Indigo)", "VERTICAL", { gap: 20, padX: 16, padY: 24, fill: C.indigo });
mobile.appendChild(mHero);
mHero.layoutSizingHorizontal = "FILL";
mHero.layoutSizingVertical = "HUG";

const mNav = makeAutoFrame("Mobile Nav", "HORIZONTAL", { gap: 8 });
mNav.resize(358, 40);
mNav.primaryAxisSizingMode = "FIXED";
mNav.counterAxisSizingMode = "FIXED";
mNav.primaryAxisAlignItems = "SPACE_BETWEEN";
mNav.counterAxisAlignItems = "CENTER";
mHero.appendChild(mNav);
mNav.appendChild(makeText("Merrowby Counselling", { size: 17, style: "Semi Bold", color: C.bgLight }));
const mNavBtns = makeAutoFrame("M Nav Right", "HORIZONTAL", { gap: 8 });
mNav.appendChild(mNavBtns);
mNavBtns.appendChild(makeButton("Quick exit", { bg: C.bgLight, fg: C.indigo, height: 34, padX: 12, fontSize: 13 }));

const mTheme = makeAutoFrame("M Theme", "HORIZONTAL", { gap: 0, padX: 0, padY: 0, fill: C.indigo, stroke: C.accent, strokeWeight: 2, radius: 17 });
mTheme.resize(34, 34);
mTheme.primaryAxisSizingMode = "FIXED";
mTheme.counterAxisSizingMode = "FIXED";
mTheme.primaryAxisAlignItems = "CENTER";
mTheme.counterAxisAlignItems = "CENTER";
mTheme.appendChild(makeText("☀", { size: 14, style: "Medium", color: C.bgLight }));
mNavBtns.appendChild(mTheme);

mHero.appendChild(makeText("A quiet room, and a time that is yours.", { size: 52, style: "Semi Bold", color: C.bgLight, lh: 54, ls: -1.5, width: 358 }));
mHero.appendChild(makeText("Sessions in the room, by video or by phone, with three practitioners who will not hurry you.", { size: 17, style: "Regular", color: C.bgLight, lh: 27, width: 358 }));
mHero.appendChild(makeButton("See the next openings", { bg: C.bgLight, fg: C.indigo, height: 48, padX: 20, fontSize: 16 }));

const mHeroPhoto = makeRect(358, 268, C.lilac, { name: "IMAGE_SLOT_HERO_MOBILE" });
mHeroPhoto.topRightRadius = 120;
mHero.appendChild(mHeroPhoto);

const mOpenings = makeAutoFrame("M Openings Card", "VERTICAL", { gap: 10, padX: 16, padY: 16, fill: C.lilac, stroke: C.indigo, strokeWeight: 2 });
mOpenings.resize(358, 100);
mOpenings.primaryAxisSizingMode = "AUTO";
mOpenings.counterAxisSizingMode = "FIXED";
mHero.appendChild(mOpenings);
mOpenings.appendChild(makeText("Next openings", { size: 15, style: "Semi Bold", color: C.indigo, width: 326 }));

const mChipR1 = makeAutoFrame("M Chips 1", "HORIZONTAL", { gap: 8 });
mOpenings.appendChild(mChipR1);
mChipR1.appendChild(makeChip("Tue 10:00", { selected: true, width: 103 }));
mChipR1.appendChild(makeChip("Tue 2:30", { width: 103 }));
mChipR1.appendChild(makeChip("Wed 9:30", { width: 104 }));

// Mobile Section 2
const mSec2 = makeAutoFrame("M02 First Session (Light)", "VERTICAL", { gap: 20, padX: 16, padY: 48, fill: C.bgLight });
mobile.appendChild(mSec2);
mSec2.layoutSizingHorizontal = "FILL";
mSec2.layoutSizingVertical = "HUG";

mSec2.appendChild(makeText("How a first session goes", { size: 38, style: "Semi Bold", color: C.indigo, lh: 42, width: 358 }));
const mDetailPhoto = makeRect(358, 268, C.lilac, { name: "IMAGE_SLOT_DETAIL_MOBILE" });
mSec2.appendChild(mDetailPhoto);
mSec2.appendChild(makeText("01 · Arrive and settle", { size: 22, style: "Semi Bold", color: C.indigo, width: 358 }));
mSec2.appendChild(makeText("Come in five minutes early, pour a glass of water, and take a seat.", { size: 17, style: "Regular", color: C.indigo, lh: 27, width: 358 }));
mSec2.appendChild(makeRect(358, 2, C.indigo));
mSec2.appendChild(makeText("A sentence is plenty. You can tell us the rest in the room.", { size: 24, style: "Semi Bold", color: C.indigo, lh: 30, width: 358 }));

// Mobile Section 3 Practitioners
const mSec3 = makeAutoFrame("M03 Practitioners (Lilac)", "VERTICAL", { gap: 16, padX: 16, padY: 48, fill: C.lilac });
mobile.appendChild(mSec3);
mSec3.layoutSizingHorizontal = "FILL";
mSec3.layoutSizingVertical = "HUG";
mSec3.appendChild(makeText("Three practitioners", { size: 38, style: "Semi Bold", color: C.indigo, lh: 42, width: 358 }));
for (const p of practitioners) {
  const mc = makeAutoFrame(`M Card ${p.name}`, "VERTICAL", { gap: 10, padX: 20, padY: 20, fill: C.bgLight, stroke: C.indigo, strokeWeight: 2 });
  mc.resize(358, 100);
  mc.primaryAxisSizingMode = "AUTO";
  mc.counterAxisSizingMode = "FIXED";
  mSec3.appendChild(mc);
  mc.appendChild(makeText(`${p.name} · ${p.role}`, { size: 20, style: "Semi Bold", color: C.indigo, width: 318 }));
  mc.appendChild(makeText(`${p.days}. ${p.bio}`, { size: 16, style: "Regular", color: C.indigo, lh: 24, width: 318 }));
}

// Mobile Section 4 Services & Waiting
const mSec4 = makeAutoFrame("M04 Services & Fees (Indigo)", "VERTICAL", { gap: 20, padX: 16, padY: 48, fill: C.indigo });
mobile.appendChild(mSec4);
mSec4.layoutSizingHorizontal = "FILL";
mSec4.layoutSizingVertical = "HUG";
mSec4.appendChild(makeText("Sessions & fees", { size: 38, style: "Semi Bold", color: C.bgLight, lh: 42, width: 358 }));
const mWaitingPhoto = makeRect(358, 268, C.lilac, { name: "IMAGE_SLOT_WAITING_MOBILE" });
mSec4.appendChild(mWaitingPhoto);

const mFees = makeAutoFrame("M Fees Card", "VERTICAL", { gap: 12, padX: 20, padY: 20, fill: C.bgLight, stroke: C.indigo, strokeWeight: 2 });
mFees.resize(358, 100);
mFees.primaryAxisSizingMode = "AUTO";
mFees.counterAxisSizingMode = "FIXED";
mSec4.appendChild(mFees);
mFees.appendChild(makeText("First session · 60 min — Fees on request", { size: 16, style: "Semi Bold", color: C.indigo, width: 318 }));
mFees.appendChild(makeText("Follow-up · 50 min — Fees on request", { size: 16, style: "Semi Bold", color: C.indigo, width: 318 }));
mFees.appendChild(makeText("Couples · 60 min — Fees on request", { size: 16, style: "Semi Bold", color: C.indigo, width: 318 }));
mFees.appendChild(makeText("Meet by phone · 15 min — Free", { size: 16, style: "Semi Bold", color: C.indigo, width: 318 }));

// Mobile Section 5 Booking + Crisis
const mSec5 = makeAutoFrame("M05 Booking & Crisis (Indigo)", "VERTICAL", { gap: 20, padX: 16, padY: 48, fill: C.indigo });
mobile.appendChild(mSec5);
mSec5.layoutSizingHorizontal = "FILL";
mSec5.layoutSizingVertical = "HUG";

const mBook = makeAutoFrame("M Booking Card", "VERTICAL", { gap: 14, padX: 20, padY: 20, fill: C.bgLight, stroke: C.indigo, strokeWeight: 2 });
mBook.resize(358, 100);
mBook.primaryAxisSizingMode = "AUTO";
mBook.counterAxisSizingMode = "FIXED";
mSec5.appendChild(mBook);
mBook.appendChild(makeText("Hold a time · 09:48", { size: 22, style: "Semi Bold", color: C.indigo, width: 318 }));
mBook.appendChild(makeChip("In the room", { selected: true, width: 318 }));
mBook.appendChild(makeChip("Video", { width: 318 }));
mBook.appendChild(makeChip("Phone", { width: 318 }));
mBook.appendChild(makeButton("Hold this time", { bg: C.indigo, fg: C.bgLight, height: 48, padX: 24, fontSize: 16 }));

const mCrisis = makeAutoFrame("M Crisis Panel", "VERTICAL", { gap: 8, padX: 20, padY: 20, fill: C.lilac, stroke: C.indigo, strokeWeight: 2 });
mCrisis.resize(358, 100);
mCrisis.primaryAxisSizingMode = "AUTO";
mCrisis.counterAxisSizingMode = "FIXED";
mSec5.appendChild(mCrisis);
mCrisis.appendChild(makeText(
  "This practice is not an emergency or crisis service. If life is in danger, call Triple Zero (000). For crisis support at any hour, call Lifeline on 13 11 14, available 24/7.",
  { size: 15, style: "Semi Bold", color: C.indigo, lh: 22, width: 318 }
));
mSec5.appendChild(makeText("Merrowby Counselling · Australia", { size: 15, style: "Semi Bold", color: C.bgLight, width: 358 }));

// ==========================================
// 3. INTERACTIVE STATES STRIP
// ==========================================
const statesFrame = makeAutoFrame("Interactive States Strip", "VERTICAL", { gap: 24, padX: 32, padY: 32, fill: C.bgLight, stroke: C.indigo, strokeWeight: 2 });
statesFrame.x = 2030;
statesFrame.y = 0;
page.appendChild(statesFrame);

statesFrame.appendChild(makeText("Interactive States — Lilac Haze", { size: 28, style: "Semi Bold", color: C.indigo }));

const btnStates = makeAutoFrame("Button States", "HORIZONTAL", { gap: 16, padX: 20, padY: 16, fill: C.indigo });
statesFrame.appendChild(btnStates);
btnStates.appendChild(makeButton("Default (Indigo)", { bg: C.bgLight, fg: C.indigo }));
btnStates.appendChild(makeButton("Hover (Indigo)", { bg: C.lilac, fg: C.indigo }));
btnStates.appendChild(makeButton("Focus Ring", { bg: C.bgLight, fg: C.indigo, stroke: C.accent }));

const chipStates = makeAutoFrame("Chip States", "HORIZONTAL", { gap: 12 });
statesFrame.appendChild(chipStates);
chipStates.appendChild(makeChip("Default", { width: 120 }));
chipStates.appendChild(makeChip("Selected", { selected: true, width: 120 }));
chipStates.appendChild(makeChip("Non-working", { disabled: true, width: 130 }));

const inputErr = makeAutoFrame("Input Error State", "VERTICAL", { gap: 4, padX: 14, padY: 10, fill: C.bgLight, stroke: C.indigo, strokeWeight: 2 });
inputErr.appendChild(makeText("Email address (Error state)", { size: 14, style: "Semi Bold", color: C.indigo }));
inputErr.appendChild(makeRect(280, 3, C.indigo, { name: "3px Error Underline" }));
inputErr.appendChild(makeText("Enter an email address to send your confirmation.", { size: 13, style: "Medium", color: C.indigo }));
statesFrame.appendChild(inputErr);

return {
  pageId: page.id,
  desktopFrameId: desktop.id,
  mobileFrameId: mobile.id,
  statesFrameId: statesFrame.id,
  imageSlots: {
    heroDesktop: heroPhoto.id,
    detailDesktop: detailPhoto.id,
    waitingDesktop: waitingPhoto.id,
    heroMobile: mHeroPhoto.id,
    detailMobile: mDetailPhoto.id,
    waitingMobile: mWaitingPhoto.id,
  },
};
