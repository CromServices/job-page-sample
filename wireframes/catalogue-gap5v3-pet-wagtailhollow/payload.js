// Wagtail Hollow Pet Lodge — Figma Plugin API payload
// Palette: Tropical Punch (#FFE14D, #FF9F1C, #FF4F79, #B5179E, #5A189A) + #0A0A0A, #FFFFFF
// Font: Inter only

const C = {
  violet: { r: 90 / 255, g: 24 / 255, b: 154 / 255 },   // #5A189A
  yellow: { r: 255 / 255, g: 225 / 255, b: 77 / 255 },  // #FFE14D
  orange: { r: 255 / 255, g: 159 / 255, b: 28 / 255 },  // #FF9F1C
  pink:   { r: 255 / 255, g: 79 / 255, b: 121 / 255 },  // #FF4F79
  magenta:{ r: 181 / 255, g: 23 / 255, b: 158 / 255 },  // #B5179E
  ink:    { r: 10 / 255, g: 10 / 255, b: 10 / 255 },    // #0A0A0A
  white:  { r: 1, g: 1, b: 1 }                          // #FFFFFF
};

function solid(color) {
  return [{ type: "SOLID", color }];
}

async function loadFonts() {
  const styles = ["Regular", "Medium", "Semi Bold", "Bold", "Extra Bold"];
  for (const style of styles) {
    await figma.loadFontAsync({ family: "Inter", style });
  }
}

function makeText(chars, size, weight, color, width, lineHeightPx) {
  const t = figma.createText();
  t.fontName = { family: "Inter", style: weight };
  t.fontSize = size;
  t.fills = solid(color);
  t.characters = chars;
  if (lineHeightPx) {
    t.lineHeight = { value: lineHeightPx, unit: "PIXELS" };
  }
  if (width) {
    t.resize(width, 20);
    t.textAutoResize = "HEIGHT";
  } else {
    t.textAutoResize = "WIDTH_AND_HEIGHT";
  }
  return t;
}

function makeAutoFrame(name, dir, width, bgColor, padV = 0, padH = 0, gap = 0) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  f.primaryAxisSizingMode = "AUTO";
  f.counterAxisSizingMode = width ? "FIXED" : "AUTO";
  if (width) f.resize(width, 100);
  f.fills = bgColor ? solid(bgColor) : [];
  f.paddingTop = padV;
  f.paddingBottom = padV;
  f.paddingLeft = padH;
  f.paddingRight = padH;
  f.itemSpacing = gap;
  return f;
}

function makeButton(label, bgColor = C.orange, textColor = C.ink, radius = 999, padV = 14, padH = 28) {
  const b = makeAutoFrame("Btn/" + label, "HORIZONTAL", null, bgColor, padV, padH, 8);
  b.cornerRadius = radius;
  b.primaryAxisAlignItems = "CENTER";
  b.counterAxisAlignItems = "CENTER";
  b.appendChild(makeText(label, 16, "Bold", textColor));
  return b;
}

function makeChip(label, selected = false) {
  const bg = selected ? C.violet : C.white;
  const fg = selected ? C.white : C.violet;
  const c = makeAutoFrame("Chip/" + label, "HORIZONTAL", null, bg, 10, 18, 8);
  c.cornerRadius = 999;
  c.strokes = solid(C.violet);
  c.strokeWeight = 2;
  c.appendChild(makeText(label, 14, "Bold", fg));
  return c;
}

function makeRule(width, height, color) {
  const r = figma.createRectangle();
  r.resize(width, height);
  r.fills = solid(color);
  return r;
}

function makeImageSlot(name, width, height, radius = 16, label = "") {
  const f = figma.createFrame();
  f.name = name;
  f.resize(width, height);
  f.fills = solid(C.violet);
  f.strokes = solid(C.yellow);
  f.strokeWeight = 2;
  f.cornerRadius = radius;
  if (label) {
    const t = makeText(label, 14, "Semi Bold", C.yellow, width - 32);
    t.x = 16;
    t.y = height - 40;
    f.appendChild(t);
  }
  return f;
}

await loadFonts();

const page = figma.currentPage;
page.name = "Wagtail Hollow Pet Lodge";

const slotIds = {};
const frameIds = {};

// ============================================================
// 1. DESKTOP - 1440
// ============================================================
const desktop = makeAutoFrame("Desktop - 1440", "VERTICAL", 1440, C.white, 0, 0, 0);
desktop.x = 0;
desktop.y = 0;
frameIds.desktop = desktop.id;

// Nav
const nav = makeAutoFrame("Nav", "HORIZONTAL", 1440, C.violet, 20, 80, 24);
nav.primaryAxisAlignItems = "SPACE_BETWEEN";
nav.counterAxisAlignItems = "CENTER";
nav.appendChild(makeText("Wagtail Hollow Pet Lodge", 20, "Extra Bold", C.white));

const navLinks = makeAutoFrame("NavLinks", "HORIZONTAL", null, null, 0, 0, 24);
navLinks.counterAxisAlignItems = "CENTER";
for (const l of ["Stays", "A day here", "Boarding", "Book", "Stay updates", "Staff"]) {
  navLinks.appendChild(makeText(l, 15, "Semi Bold", C.white));
}
const themeBtn = figma.createFrame();
themeBtn.name = "ThemeToggle";
themeBtn.resize(36, 36);
themeBtn.cornerRadius = 18;
themeBtn.fills = solid(C.violet);
themeBtn.strokes = solid(C.yellow);
themeBtn.strokeWeight = 2;
const sunDot = figma.createEllipse();
sunDot.resize(14, 14);
sunDot.x = 11;
sunDot.y = 11;
sunDot.fills = solid(C.yellow);
themeBtn.appendChild(sunDot);
navLinks.appendChild(themeBtn);
navLinks.appendChild(makeButton("Book a stay", C.orange, C.ink, 999, 10, 22));
nav.appendChild(navLinks);
desktop.appendChild(nav);

// Hero Band (fixed frame for deliberate tag seam overlap)
const hero = figma.createFrame();
hero.name = "Hero Band";
hero.resize(1440, 680);
hero.fills = solid(C.violet);
hero.clipsContent = true;

const heroLeft = makeAutoFrame("Hero Left", "VERTICAL", 500, null, 0, 0, 24);
heroLeft.x = 80;
heroLeft.y = 84;
heroLeft.appendChild(makeText("Known by name, from the first hello.", 72, "Extra Bold", C.white, 500, 74));
heroLeft.appendChild(makeText("Dog boarding, daycare and grooming in Australia. Tell us your dog's quirks, pick your dates, and know they will be looked after by people who know them.", 18, "Regular", C.white, 480, 28));

const nameRow = makeAutoFrame("Name Input Row", "HORIZONTAL", 480, C.white, 8, 12, 12);
nameRow.cornerRadius = 14;
nameRow.strokes = solid(C.yellow);
nameRow.strokeWeight = 2;
nameRow.counterAxisAlignItems = "CENTER";
nameRow.primaryAxisAlignItems = "SPACE_BETWEEN";
nameRow.appendChild(makeText("Tell us your dog's name...", 16, "Medium", C.violet));
nameRow.appendChild(makeButton("Start profile", C.orange, C.ink, 10, 12, 20));
heroLeft.appendChild(nameRow);
hero.appendChild(heroLeft);

const heroPhoto = makeImageSlot("slot-pet-hero", 744, 600, 0, "pet-hero.jpg — Border collie in fenced yard");
heroPhoto.topLeftRadius = 32;
heroPhoto.bottomLeftRadius = 32;
heroPhoto.x = 616;
heroPhoto.y = 40;
hero.appendChild(heroPhoto);
slotIds["pet-hero-desktop"] = heroPhoto.id;

// Hanging luggage tag on seam
const pinkRope = makeRule(4, 110, C.pink);
pinkRope.x = 614;
pinkRope.y = 0;
hero.appendChild(pinkRope);

const heroTag = makeAutoFrame("Hero Luggage Tag", "VERTICAL", 220, C.yellow, 20, 20, 10);
heroTag.x = 506;
heroTag.y = 96;
heroTag.cornerRadius = 18;
heroTag.strokes = solid(C.violet);
heroTag.strokeWeight = 2;
const hole = figma.createEllipse();
hole.resize(18, 18);
hole.fills = solid(C.violet);
heroTag.appendChild(hole);
heroTag.appendChild(makeText("GUEST TAG", 12, "Extra Bold", C.violet));
heroTag.appendChild(makeText("Barnaby", 40, "Extra Bold", C.violet));
heroTag.appendChild(makeText("10 to 25 kg · Boarding", 14, "Bold", C.ink));
hero.appendChild(heroTag);

desktop.appendChild(hero);

// Three Stays Band (Yellow)
const staysBand = makeAutoFrame("Three Stays Band", "VERTICAL", 1440, C.yellow, 96, 80, 40);
staysBand.appendChild(makeText("Three ways to stay", 52, "Extra Bold", C.violet, 1280, 58));

const staysRow = makeAutoFrame("Stays Row", "HORIZONTAL", 1280, null, 0, 0, 24);
staysRow.counterAxisAlignItems = "MIN";
const stayCards = [
  { title: "Boarding in a suite", desc: "Individual violet-slat suites with a raised yellow bed, folded blanket, and quiet routines. First-time stays begin with a trial day.", offset: 24 },
  { title: "Daycare", desc: "Structured small-group play, shaded lawn time, and midday rest for dogs who love company without an overnight stay.", offset: 0 },
  { title: "Grooming slot", desc: "Unhurried warm bath, brush-out and nail trim in a calm room, available on its own or before pick-up.", offset: 48 }
];
for (const sc of stayCards) {
  const wrap = makeAutoFrame("StayWrap/" + sc.title, "VERTICAL", 410, null, 0, 0, 0);
  wrap.paddingTop = sc.offset;
  const card = makeAutoFrame("StayCard/" + sc.title, "VERTICAL", 410, C.white, 32, 32, 16);
  card.cornerRadius = 16;
  card.strokes = solid(C.violet);
  card.strokeTopWeight = 4;
  card.strokeBottomWeight = 0;
  card.strokeLeftWeight = 0;
  card.strokeRightWeight = 0;
  card.appendChild(makeText(sc.title, 36, "Extra Bold", C.violet, 346, 42));
  card.appendChild(makeText(sc.desc, 17, "Regular", C.ink, 346, 26));
  card.appendChild(makeText("Get a quote · Fees on request", 15, "Bold", C.violet, 346));
  card.appendChild(makeButton("Choose stay", C.orange, C.ink, 10, 12, 22));
  wrap.appendChild(card);
  staysRow.appendChild(wrap);
}
staysBand.appendChild(staysRow);
desktop.appendChild(staysBand);

// First-Time Path Band (White)
const pathBand = makeAutoFrame("First-Time Path Band", "VERTICAL", 1440, C.white, 96, 80, 36);
pathBand.appendChild(makeText("First time staying with us?", 48, "Extra Bold", C.violet, 1280, 54));
pathBand.appendChild(makeRule(1280, 4, C.pink));
const pathRow = makeAutoFrame("Path Steps", "HORIZONTAL", 1280, null, 0, 0, 32);
const steps = [
  { num: "1", title: "Tell us about your dog", body: "Share weight band, food routine, tablets, and any nervous triggers so our team knows them before arrival." },
  { num: "2", title: "Book a trial day first", body: "First-time boarders spend a calm daytime visit getting to know the yard, the team, and their suite." },
  { num: "3", title: "Enjoy your stay", body: "Drop off in your chosen window and follow timestamped stay updates from breakfast through to bedtime." }
];
for (const st of steps) {
  const col = makeAutoFrame("Step/" + st.num, "VERTICAL", 405, null, 0, 0, 12);
  col.appendChild(makeText(st.num, 64, "Extra Bold", C.violet));
  col.appendChild(makeText(st.title, 24, "Bold", C.ink, 405, 30));
  col.appendChild(makeText(st.body, 17, "Regular", C.ink, 405, 26));
  pathRow.appendChild(col);
}
pathBand.appendChild(pathRow);
desktop.appendChild(pathBand);

// A Day at the Lodge Band (Violet)
const dayBand = makeAutoFrame("Day Timeline Band", "VERTICAL", 1440, C.violet, 96, 80, 36);
dayBand.appendChild(makeText("A day at the lodge", 48, "Extra Bold", C.white, 1280, 54));

const barWrap = figma.createFrame();
barWrap.name = "Timeline Scrubber";
barWrap.resize(1280, 40);
barWrap.fills = [];
const track = makeRule(1280, 16, C.yellow);
track.y = 12;
track.cornerRadius = 8;
barWrap.appendChild(track);
const handle = figma.createEllipse();
handle.resize(36, 36);
handle.x = 180;
handle.y = 2;
handle.fills = solid(C.white);
handle.strokes = solid(C.violet);
handle.strokeWeight = 3;
barWrap.appendChild(handle);
dayBand.appendChild(barWrap);

dayBand.appendChild(makeText("7:30 am — Breakfast & tablets", 60, "Extra Bold", C.white, 1280, 68));

const prepWrap = figma.createFrame();
prepWrap.name = "Prep Overlap Frame";
prepWrap.resize(1280, 440);
prepWrap.fills = [];
const prepPhoto = makeImageSlot("slot-pet-prep", 720, 440, 16, "pet-prep.jpg — Food tubs and clipboard on prep bench");
prepPhoto.x = 0;
prepPhoto.y = 0;
prepWrap.appendChild(prepPhoto);
slotIds["pet-prep-desktop"] = prepPhoto.id;

const prepCard = makeAutoFrame("Before You Arrive Card", "VERTICAL", 580, C.white, 32, 32, 14);
prepCard.x = 656; // 64px overlap over empty bench
prepCard.y = 40;
prepCard.cornerRadius = 16;
prepCard.strokes = solid(C.violet);
prepCard.strokeTopWeight = 4;
prepCard.strokeBottomWeight = 0;
prepCard.strokeLeftWeight = 0;
prepCard.strokeRightWeight = 0;
prepCard.appendChild(makeText("Before your first stay", 28, "Extra Bold", C.violet, 516));
for (const item of [
  "Current vaccination record checked against stay dates",
  "Own food portioned in labelled tubs",
  "Tablets in original pack with clear dose notes",
  "Familiar blanket or small toy from home",
  "Emergency contact and vet details confirmed"
]) {
  prepCard.appendChild(makeText("• " + item, 16, "Regular", C.ink, 516, 24));
}
prepWrap.appendChild(prepCard);
dayBand.appendChild(prepWrap);
desktop.appendChild(dayBand);

// Boarding Suites Band (Yellow)
const suiteBand = makeAutoFrame("Boarding Suites Band", "HORIZONTAL", 1440, C.yellow, 96, 80, 48);
suiteBand.counterAxisAlignItems = "CENTER";
const suiteLeft = makeAutoFrame("Suite Left", "VERTICAL", 480, null, 0, 0, 20);
suiteLeft.appendChild(makeText("What is in a suite", 48, "Extra Bold", C.violet, 480, 54));
suiteLeft.appendChild(makeText("Every dog gets a raised yellow bed, a folded blanket, fresh water, and solid violet timber slats so neighbours stay calm.", 18, "Regular", C.ink, 480, 28));
const weightRow = makeAutoFrame("Weight Chips", "HORIZONTAL", 480, null, 0, 0, 10);
weightRow.layoutWrap = "WRAP";
weightRow.appendChild(makeChip("Under 10 kg", false));
weightRow.appendChild(makeChip("10 to 25 kg", true));
weightRow.appendChild(makeChip("25 to 40 kg", false));
weightRow.appendChild(makeChip("Over 40 kg", false));
suiteLeft.appendChild(weightRow);

const suiteSpec = makeAutoFrame("Suite Spec Box", "VERTICAL", 480, C.white, 20, 24, 6);
suiteSpec.cornerRadius = 12;
suiteSpec.strokes = solid(C.violet);
suiteSpec.strokeWeight = 2;
suiteSpec.appendChild(makeText("Standard Suite (10 to 25 kg)", 18, "Bold", C.violet));
suiteSpec.appendChild(makeText("Raised bed 90 x 70 cm · Shaded private run · Quiet neighbour screen", 15, "Regular", C.ink, 432));
suiteLeft.appendChild(suiteSpec);
suiteBand.appendChild(suiteLeft);

const suitePhoto = makeImageSlot("slot-pet-suite", 752, 520, 16, "pet-suite.jpg — Raised yellow bed and hanging tag");
suiteBand.appendChild(suitePhoto);
slotIds["pet-suite-desktop"] = suitePhoto.id;
desktop.appendChild(suiteBand);

// Book & Profile Builder Band (White)
const bookBand = makeAutoFrame("Book & Profile Band", "HORIZONTAL", 1440, C.white, 96, 80, 48);
bookBand.counterAxisAlignItems = "MIN";

const formCol = makeAutoFrame("Profile Builder Form", "VERTICAL", 760, null, 0, 0, 24);
formCol.appendChild(makeText("Tell us about your dog", 48, "Extra Bold", C.violet, 760, 54));

const dogStepper = makeAutoFrame("Dog Stepper", "HORIZONTAL", 760, null, 0, 0, 12);
dogStepper.appendChild(makeChip("1 dog", true));
dogStepper.appendChild(makeChip("2 dogs", false));
formCol.appendChild(dogStepper);

const breedRow = makeAutoFrame("Breed Row", "HORIZONTAL", 760, null, 0, 0, 12);
const breedInput = makeAutoFrame("Breed Input", "HORIZONTAL", 480, C.white, 14, 16, 8);
breedInput.cornerRadius = 10;
breedInput.strokes = solid(C.violet);
breedInput.strokeWeight = 2;
breedInput.appendChild(makeText("Border Collie", 16, "Medium", C.ink));
breedRow.appendChild(breedInput);
breedRow.appendChild(makeChip("Mixed or not sure", false));
formCol.appendChild(breedRow);

const trigRow = makeAutoFrame("Nervous Triggers", "HORIZONTAL", 760, null, 0, 0, 10);
trigRow.layoutWrap = "WRAP";
trigRow.appendChild(makeChip("Doorbells & gates", true));
trigRow.appendChild(makeChip("Storms & loud noises", false));
trigRow.appendChild(makeChip("Handling paws", false));
trigRow.appendChild(makeChip("Being left alone", false));
formCol.appendChild(trigRow);

const vaxBox = makeAutoFrame("Vaccination Check", "VERTICAL", 760, C.white, 20, 24, 8);
vaxBox.cornerRadius = 12;
vaxBox.strokes = solid(C.violet);
vaxBox.strokeWeight = 2;
vaxBox.appendChild(makeText("Vaccination record", 18, "Bold", C.violet));
vaxBox.appendChild(makeText("We need a current record before the first stay. Expiry checked automatically against your stay dates.", 15, "Regular", C.ink, 712));
formCol.appendChild(vaxBox);

const addonsRow = makeAutoFrame("Add-ons Row", "HORIZONTAL", 760, null, 0, 0, 16);
addonsRow.layoutWrap = "WRAP";
for (const ao of ["A daily walk", "Extra play session", "Bath before pick-up", "Cuddle time"]) {
  const ac = makeAutoFrame("Addon/" + ao, "VERTICAL", 372, C.white, 20, 20, 10);
  ac.cornerRadius = 12;
  ac.strokes = solid(C.violet);
  ac.strokeTopWeight = 4;
  ac.strokeBottomWeight = 1;
  ac.strokeLeftWeight = 1;
  ac.strokeRightWeight = 1;
  ac.appendChild(makeText(ao, 18, "Bold", C.violet));
  ac.appendChild(makeText("Fees on request", 14, "Medium", C.ink));
  ac.appendChild(makeButton("Add", C.orange, C.ink, 8, 8, 16));
  addonsRow.appendChild(ac);
}
formCol.appendChild(addonsRow);
formCol.appendChild(makeText("Final cost confirmed once we have seen your dog's profile.", 15, "Semi Bold", C.violet));
formCol.appendChild(makeButton("Request booking", C.orange, C.ink, 12, 16, 32));
bookBand.appendChild(formCol);

// Sticky Tag Summary
const stickyTag = makeAutoFrame("Sticky Profile Tag", "VERTICAL", 472, C.yellow, 32, 32, 14);
stickyTag.cornerRadius = 24;
stickyTag.strokes = solid(C.violet);
stickyTag.strokeWeight = 2;
stickyTag.appendChild(makeText("LIVE DOG TAG", 13, "Extra Bold", C.violet));
stickyTag.appendChild(makeText("Barnaby", 48, "Extra Bold", C.violet));
stickyTag.appendChild(makeText("Border Collie · 10 to 25 kg · Adult", 16, "Bold", C.ink, 408));
stickyTag.appendChild(makeRule(408, 2, C.violet));
stickyTag.appendChild(makeText("Triggers: Doorbells & gates", 15, "Medium", C.ink, 408));
stickyTag.appendChild(makeText("Stay: Boarding (Trial day first)", 15, "Medium", C.ink, 408));
stickyTag.appendChild(makeText("Drop-off: Morning · Pick-up: Afternoon", 15, "Medium", C.ink, 408));
stickyTag.appendChild(makeText("Vaccination: Current for stay dates", 15, "Bold", C.violet, 408));
bookBand.appendChild(stickyTag);
desktop.appendChild(bookBand);

// FAQ Band (White)
const faqBand = makeAutoFrame("FAQ Band", "VERTICAL", 1440, C.white, 72, 80, 20);
faqBand.appendChild(makeText("Questions before you book", 44, "Extra Bold", C.violet, 1280, 50));
for (const q of [
  "Why does first-time boarding start with a trial day?",
  "Can you give tablets twice a day and follow a special diet?",
  "What if my dog is nervous around doorbells or gates?",
  "When do you confirm the final quote?"
]) {
  const row = makeAutoFrame("FAQ/" + q, "HORIZONTAL", 1280, C.white, 20, 0, 16);
  row.primaryAxisAlignItems = "SPACE_BETWEEN";
  row.counterAxisAlignItems = "CENTER";
  row.strokes = solid(C.violet);
  row.strokeTopWeight = 2;
  row.strokeBottomWeight = 0;
  row.strokeLeftWeight = 0;
  row.strokeRightWeight = 0;
  row.appendChild(makeText(q, 20, "Bold", C.ink));
  const plus = makeAutoFrame("PlusTag", "HORIZONTAL", null, C.yellow, 6, 12, 0);
  plus.cornerRadius = 8;
  plus.strokes = solid(C.violet);
  plus.strokeWeight = 2;
  plus.appendChild(makeText("+", 18, "Extra Bold", C.violet));
  row.appendChild(plus);
  faqBand.appendChild(row);
}
desktop.appendChild(faqBand);

// Footer (Violet)
const footer = makeAutoFrame("Footer", "VERTICAL", 1440, C.violet, 64, 80, 20);
footer.appendChild(makeText("Wagtail Hollow Pet Lodge", 24, "Extra Bold", C.white));
footer.appendChild(makeText("Stays · Boarding · Book · Stay updates · Staff kennel board · Australia", 16, "Medium", C.white));
footer.appendChild(makeText("The look and the features can all change to suit you.", 15, "Bold", C.yellow));
desktop.appendChild(footer);


// ============================================================
// 2. MOBILE - 390
// ============================================================
const mobile = makeAutoFrame("Mobile - 390", "VERTICAL", 390, C.violet, 0, 0, 0);
mobile.x = 1560;
mobile.y = 0;
frameIds.mobile = mobile.id;

const mNav = makeAutoFrame("Mobile Nav", "HORIZONTAL", 390, C.violet, 14, 16, 8);
mNav.primaryAxisAlignItems = "SPACE_BETWEEN";
mNav.counterAxisAlignItems = "CENTER";
mNav.appendChild(makeText("Wagtail Hollow Pet Lodge", 15, "Extra Bold", C.white));
const mNavRight = makeAutoFrame("Mobile Nav Right", "HORIZONTAL", null, null, 0, 0, 8);
mNavRight.counterAxisAlignItems = "CENTER";
mNavRight.appendChild(makeButton("Book", C.orange, C.ink, 999, 8, 14));
mNav.appendChild(mNavRight);
mobile.appendChild(mNav);

const mHeroPhoto = makeImageSlot("slot-pet-hero-mobile", 390, 292, 0, "pet-hero.jpg — 4:3 uncropped");
mobile.appendChild(mHeroPhoto);
slotIds["pet-hero-mobile"] = mHeroPhoto.id;

const mHeroBody = makeAutoFrame("Mobile Hero Body", "VERTICAL", 390, C.violet, 24, 20, 20);
const mTag = makeAutoFrame("Mobile Hero Tag", "VERTICAL", 350, C.yellow, 18, 18, 8);
mTag.cornerRadius = 16;
mTag.strokes = solid(C.violet);
mTag.strokeWeight = 2;
mTag.appendChild(makeText("GUEST TAG", 11, "Extra Bold", C.violet));
mTag.appendChild(makeText("Barnaby", 36, "Extra Bold", C.violet));
mTag.appendChild(makeText("Tell us your dog's name", 14, "Bold", C.ink));
mHeroBody.appendChild(mTag);
mHeroBody.appendChild(makeText("Known by name, from the first hello.", 48, "Extra Bold", C.white, 350, 50));
mHeroBody.appendChild(makeText("Dog boarding, daycare and grooming in Australia.", 17, "Regular", C.white, 350, 25));
mHeroBody.appendChild(makeButton("Start dog profile", C.orange, C.ink, 10, 14, 24));
mobile.appendChild(mHeroBody);

const mStays = makeAutoFrame("Mobile Stays", "VERTICAL", 390, C.yellow, 48, 20, 20);
mStays.appendChild(makeText("Three ways to stay", 36, "Extra Bold", C.violet, 350, 40));
for (const title of ["Boarding in a suite", "Daycare", "Grooming slot"]) {
  const mc = makeAutoFrame("MStay/" + title, "VERTICAL", 350, C.white, 20, 20, 10);
  mc.cornerRadius = 12;
  mc.strokes = solid(C.violet);
  mc.strokeTopWeight = 4;
  mc.strokeBottomWeight = 0;
  mc.strokeLeftWeight = 0;
  mc.strokeRightWeight = 0;
  mc.appendChild(makeText(title, 26, "Extra Bold", C.violet, 310));
  mc.appendChild(makeText("Get a quote · Fees on request", 14, "Bold", C.ink));
  mStays.appendChild(mc);
}
mobile.appendChild(mStays);

const mFooter = makeAutoFrame("Mobile Footer", "VERTICAL", 390, C.violet, 36, 20, 12);
mFooter.appendChild(makeText("Wagtail Hollow Pet Lodge", 18, "Extra Bold", C.white));
mFooter.appendChild(makeText("Australia · Staff · Stay updates", 14, "Medium", C.white));
mFooter.appendChild(makeText("The look and the features can all change to suit you.", 14, "Bold", C.yellow, 350));
mobile.appendChild(mFooter);


// ============================================================
// 3. CONFIRMATION & PACKING
// ============================================================
const confirmFrame = makeAutoFrame("Confirmation & Packing", "VERTICAL", 1280, C.yellow, 72, 80, 36);
confirmFrame.x = 2070;
confirmFrame.y = 0;
frameIds.confirmation = confirmFrame.id;

confirmFrame.appendChild(makeText("Barnaby's stay is requested", 48, "Extra Bold", C.violet, 1120));
const cTag = makeAutoFrame("Confirmation Tag", "VERTICAL", 520, C.yellow, 28, 32, 10);
cTag.cornerRadius = 20;
cTag.strokes = solid(C.violet);
cTag.strokeWeight = 3;
cTag.appendChild(makeText("BOOKING REFERENCE · WH-4082", 13, "Extra Bold", C.violet));
cTag.appendChild(makeText("Barnaby", 64, "Extra Bold", C.violet));
cTag.appendChild(makeText("Trial day + Boarding · Morning drop-off · Current vaccination", 16, "Bold", C.ink, 456));
confirmFrame.appendChild(cTag);

const packRow = makeAutoFrame("Packing Cards Row", "HORIZONTAL", 1120, null, 0, 0, 16);
packRow.layoutWrap = "WRAP";
for (const p of [
  "1. Vaccination record ready",
  "2. Portion food in tubs",
  "3. Tablets in original pack",
  "4. Familiar blanket",
  "5. Confirm morning drop-off"
]) {
  const pc = makeAutoFrame("Pack/" + p, "VERTICAL", 210, C.white, 20, 18, 8);
  pc.cornerRadius = 12;
  pc.strokes = solid(C.violet);
  pc.strokeTopWeight = 4;
  pc.strokeBottomWeight = 1;
  pc.strokeLeftWeight = 1;
  pc.strokeRightWeight = 1;
  pc.appendChild(makeText(p, 16, "Bold", C.violet, 174));
  pc.appendChild(makeText("Ticked off", 13, "Semi Bold", C.ink));
  packRow.appendChild(pc);
}
confirmFrame.appendChild(packRow);


// ============================================================
// 4. STAY UPDATES & STAFF KENNEL BOARD
// ============================================================
const opsFrame = makeAutoFrame("Stay Updates & Staff Board", "VERTICAL", 1280, C.violet, 72, 80, 48);
opsFrame.x = 3470;
opsFrame.y = 0;
frameIds.updatesAndStaff = opsFrame.id;

opsFrame.appendChild(makeText("Stay updates — Barnaby", 44, "Extra Bold", C.white, 1120));
const updRow = makeAutoFrame("Updates Row", "HORIZONTAL", 1120, null, 0, 0, 20);
for (const u of [
  { time: "7:40 am", note: "Ate all breakfast and took morning tablet without fuss." },
  { time: "10:15 am", note: "Calm lawn sniff with two other medium dogs; rested in shade." },
  { time: "4:10 pm", note: "Afternoon walk and quiet cuddle time before dinner." }
]) {
  const uc = makeAutoFrame("Update/" + u.time, "VERTICAL", 360, C.white, 24, 24, 10);
  uc.cornerRadius = 14;
  uc.appendChild(makeText(u.time, 18, "Extra Bold", C.violet));
  uc.appendChild(makeText(u.note, 16, "Regular", C.ink, 312, 24));
  updRow.appendChild(uc);
}
opsFrame.appendChild(updRow);

opsFrame.appendChild(makeText("Staff kennel board", 44, "Extra Bold", C.yellow, 1120));
const staffRow = makeAutoFrame("Staff Row", "HORIZONTAL", 1120, null, 0, 0, 20);
for (const k of [
  { suite: "Suite S-04 · Barnaby", meta: "10–25 kg · Tablets 7:30 am & 5:30 pm · Nervous: doorbells" },
  { suite: "Suite L-02 · Banjo", meta: "25–40 kg · Own kibble 2 scoops · Calm with dogs" },
  { suite: "Suite S-01 · Pippa", meta: "Under 10 kg · Trial day · Morning drop-off" }
]) {
  const kc = makeAutoFrame("Staff/" + k.suite, "VERTICAL", 360, C.yellow, 24, 24, 10);
  kc.cornerRadius = 14;
  kc.appendChild(makeText(k.suite, 20, "Extra Bold", C.violet, 312));
  kc.appendChild(makeText(k.meta, 15, "Bold", C.ink, 312, 22));
  staffRow.appendChild(kc);
}
opsFrame.appendChild(staffRow);


// ============================================================
// 5. INTERACTIVE STATES STRIP
// ============================================================
const statesFrame = makeAutoFrame("Interactive States Strip", "VERTICAL", 1280, C.white, 48, 60, 28);
statesFrame.x = 0;
statesFrame.y = desktop.y + 4200;
frameIds.statesStrip = statesFrame.id;

statesFrame.appendChild(makeText("Interactive States Strip (Light & Dark Theme)", 32, "Extra Bold", C.violet, 1160));

const lightStates = makeAutoFrame("Light States", "HORIZONTAL", 1160, C.white, 20, 20, 20);
lightStates.strokes = solid(C.violet);
lightStates.strokeWeight = 2;
lightStates.cornerRadius = 12;
lightStates.counterAxisAlignItems = "CENTER";
lightStates.appendChild(makeButton("Default CTA", C.orange, C.ink));
const focusBtn = makeButton("Focus CTA", C.orange, C.ink);
focusBtn.strokes = solid(C.violet);
focusBtn.strokeWeight = 3;
lightStates.appendChild(focusBtn);
lightStates.appendChild(makeChip("Unselected Chip", false));
lightStates.appendChild(makeChip("Selected Chip", true));
statesFrame.appendChild(lightStates);

const darkStates = makeAutoFrame("Dark States", "HORIZONTAL", 1160, C.violet, 20, 20, 20);
darkStates.cornerRadius = 12;
darkStates.counterAxisAlignItems = "CENTER";
darkStates.appendChild(makeButton("Dark CTA", C.orange, C.ink));
const darkFocusBtn = makeButton("Dark Focus CTA", C.orange, C.ink);
darkFocusBtn.strokes = solid(C.yellow);
darkFocusBtn.strokeWeight = 3;
darkStates.appendChild(darkFocusBtn);
const darkCard = makeAutoFrame("Dark Card", "HORIZONTAL", null, C.magenta, 12, 20, 8);
darkCard.cornerRadius = 10;
darkCard.appendChild(makeText("Dark Card Panel (18px+)", 18, "Bold", C.white));
darkStates.appendChild(darkCard);
statesFrame.appendChild(darkStates);

return {
  pageId: page.id,
  frameIds,
  slotIds
};
