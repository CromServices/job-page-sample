// Final use_figma Plugin API script for Boab & Basalt Expeditions (Fix Pass 1)
// File key: Lt6n6vm6d10ekbOhWQitXy

const page = figma.currentPage;
page.name = "Boab & Basalt Expeditions";

async function loadFontSafe(family, style) {
  try {
    await figma.loadFontAsync({ family, style });
    return { family, style };
  } catch (e) {
    try {
      await figma.loadFontAsync({ family, style: "Regular" });
      return { family, style: "Regular" };
    } catch (e2) {
      await figma.loadFontAsync({ family: "Inter", style: "Regular" });
      return { family: "Inter", style: "Regular" };
    }
  }
}

const F_HEAD_BOLD = await loadFontSafe("Space Grotesk", "Bold");
const F_HEAD_MED = await loadFontSafe("Space Grotesk", "Medium");
const F_BODY_REG = await loadFontSafe("Inter", "Regular");
const F_BODY_MED = await loadFontSafe("Inter", "Medium");
const F_BODY_SEMI = await loadFontSafe("Inter", "Semi Bold");

const C = {
  bg: { r: 224/255, g: 247/255, b: 255/255 },       // #E0F7FF
  white: { r: 1, g: 1, b: 1 },                      // #FFFFFF
  navy: { r: 10/255, g: 26/255, b: 74/255 },        // #0A1A4A
  ocean: { r: 20/255, g: 70/255, b: 160/255 },      // #1446A0
  sky: { r: 127/255, g: 212/255, b: 245/255 },      // #7FD4F5
  midBlue: { r: 42/255, g: 143/255, b: 216/255 },   // #2A8FD8
  volcanic: { r: 161/255, g: 14/255, b: 14/255 },   // #A10E0E
  darkBg: { r: 13/255, g: 13/255, b: 13/255 },      // #0D0D0D
  ember: { r: 255/255, g: 77/255, b: 28/255 },      // #FF4D1C
  amber: { r: 255/255, g: 179/255, b: 71/255 },     // #FFB347
};

function solid(col, op = 1) {
  return [{ type: "SOLID", color: col, opacity: op }];
}

function makeText(parent, str, font, size, col, width = null, lineH = null) {
  const t = figma.createText();
  t.fontName = font;
  t.fontSize = size;
  t.fills = solid(col);
  t.characters = str;
  if (lineH) t.lineHeight = { value: lineH, unit: "PIXELS" };
  if (width !== null) {
    t.resize(width, 20);
    t.textAutoResize = "HEIGHT";
  } else {
    t.textAutoResize = "WIDTH_AND_HEIGHT";
  }
  parent.appendChild(t);
  return t;
}

function makeAutoFrame(parent, name, dir, gap = 0, pad = [0,0,0,0], fillCol = null, strokeCol = null, radius = 0) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  f.itemSpacing = gap;
  f.paddingTop = pad[0];
  f.paddingRight = pad[1];
  f.paddingBottom = pad[2];
  f.paddingLeft = pad[3];
  f.primaryAxisSizingMode = "AUTO";
  f.counterAxisSizingMode = "AUTO";
  f.fills = fillCol ? solid(fillCol) : [];
  if (strokeCol) {
    f.strokes = solid(strokeCol);
    f.strokeWeight = 1;
  }
  if (radius) f.cornerRadius = radius;
  if (parent) parent.appendChild(f);
  return f;
}

function makeButton(parent, label, bgCol, txtCol, strokeCol = null, radius = 6) {
  const btn = makeAutoFrame(parent, "Btn: " + label, "HORIZONTAL", 8, [12, 20, 12, 20], bgCol, strokeCol, radius);
  btn.counterAxisAlignItems = "CENTER";
  makeText(btn, label, F_BODY_SEMI, 15, txtCol);
  return btn;
}

function makeStrataDivider(parent, w) {
  const wrap = makeAutoFrame(parent, "Rock Strata Divider", "VERTICAL", 4, [8, 0, 8, 0]);
  wrap.resize(w, 16);
  wrap.primaryAxisSizingMode = "AUTO";
  wrap.counterAxisSizingMode = "FIXED";
  const l1 = figma.createRectangle();
  l1.resize(w, 2);
  l1.fills = solid(C.midBlue, 0.45);
  wrap.appendChild(l1);
  const l2 = figma.createRectangle();
  l2.resize(Math.round(w * 0.78), 1);
  l2.fills = solid(C.sky, 0.9);
  wrap.appendChild(l2);
  return wrap;
}

function makeCairn(parent, size = 18, col = C.volcanic) {
  const g = makeAutoFrame(parent, "Cairn Marker", "VERTICAL", 2, [0,0,0,0]);
  g.counterAxisAlignItems = "CENTER";
  const widths = [Math.round(size * 0.42), Math.round(size * 0.68), size];
  for (const w of widths) {
    const r = figma.createRectangle();
    r.resize(w, Math.max(3, Math.round(size * 0.22)));
    r.cornerRadius = 2;
    r.fills = solid(col);
    g.appendChild(r);
  }
  return g;
}

function makeNav(parent, width, isMobile = false) {
  const nav = makeAutoFrame(parent, "Nav Bar", "HORIZONTAL", 12, isMobile ? [12, 16, 12, 16] : [16, 40, 16, 40], C.white, C.sky);
  nav.resize(width, 64);
  nav.primaryAxisSizingMode = "FIXED";
  nav.counterAxisSizingMode = "AUTO";
  nav.primaryAxisAlignItems = "SPACE_BETWEEN";
  nav.counterAxisAlignItems = "CENTER";

  const brand = makeAutoFrame(nav, "Brand", "HORIZONTAL", 8, [0,0,0,0]);
  brand.counterAxisAlignItems = "CENTER";
  makeCairn(brand, isMobile ? 14 : 18, C.volcanic);
  makeText(brand, "Boab & Basalt Expeditions", F_HEAD_BOLD, isMobile ? 14 : 18, C.navy);

  if (!isMobile) {
    const links = makeAutoFrame(nav, "Nav Links", "HORIZONTAL", 24, [0,0,0,0]);
    links.counterAxisAlignItems = "CENTER";
    for (const lbl of ["Walks", "Kimberley 8-day", "Quote & custom trip"]) {
      makeText(links, lbl, F_BODY_MED, 15, C.ocean);
    }
    const tog = makeAutoFrame(links, "Theme Toggle", "HORIZONTAL", 0, [8, 12, 8, 12], C.bg, C.sky, 6);
    makeText(tog, "Theme", F_BODY_MED, 13, C.navy);
  } else {
    const actions = makeAutoFrame(nav, "Mobile Actions", "HORIZONTAL", 8, [0,0,0,0]);
    actions.counterAxisAlignItems = "CENTER";
    const tog = makeAutoFrame(actions, "Theme Toggle", "HORIZONTAL", 0, [6, 10, 6, 10], C.bg, C.sky, 6);
    makeText(tog, "Theme", F_BODY_MED, 12, C.navy);
    const menu = makeAutoFrame(actions, "Menu Toggle", "HORIZONTAL", 0, [6, 10, 6, 10], C.bg, C.sky, 6);
    makeText(menu, "Menu", F_BODY_MED, 12, C.navy);
  }
  return nav;
}

function makeChip(parent, label, state = "open") {
  let bg = C.white;
  let txt = C.navy;
  let stroke = C.ocean;
  if (state === "open") {
    bg = C.bg; txt = C.ocean; stroke = C.midBlue;
  } else if (state === "last") {
    bg = C.white; txt = C.volcanic; stroke = C.volcanic;
  } else if (state === "full") {
    bg = C.white; txt = C.midBlue; stroke = C.sky;
  } else if (state === "selected") {
    bg = C.volcanic; txt = C.white; stroke = C.navy;
  }
  const chip = makeAutoFrame(parent, "Chip: " + label, "HORIZONTAL", 6, [10, 14, 10, 14], bg, stroke, 6);
  chip.counterAxisAlignItems = "CENTER";
  if (state === "selected") chip.strokeWeight = 2;
  makeText(chip, label, F_BODY_SEMI, 14, txt);
  return chip;
}

const imageSlots = {};

// 1. DESKTOP 1440 · HOME
const dHome = makeAutoFrame(page, "Desktop 1440 · Home", "VERTICAL", 0, [0,0,0,0], C.bg);
dHome.resize(1440, 900);
dHome.primaryAxisSizingMode = "AUTO";
dHome.counterAxisSizingMode = "FIXED";
dHome.x = 0;
dHome.y = 0;

makeNav(dHome, 1440, false);

const heroOuter = makeAutoFrame(dHome, "Hero Panorama Wrapper", "VERTICAL", 0, [24, 80, 24, 80], C.bg);
heroOuter.resize(1440, 660);
heroOuter.primaryAxisSizingMode = "AUTO";
heroOuter.counterAxisSizingMode = "FIXED";
heroOuter.counterAxisAlignItems = "CENTER";

const heroBox = figma.createFrame();
heroBox.name = "Hero Panorama 1280";
heroBox.resize(1280, 560);
heroBox.cornerRadius = 8;
heroBox.clipsContent = true;
heroBox.fills = solid(C.navy);
heroOuter.appendChild(heroBox);

const imgGorgeDesk = figma.createRectangle();
imgGorgeDesk.name = "img-travel-gorge";
imgGorgeDesk.resize(1280, 560);
imgGorgeDesk.fills = solid(C.ocean, 0.45);
heroBox.appendChild(imgGorgeDesk);
imageSlots.desktop_gorge = imgGorgeDesk.id;

const elevStrip = figma.createFrame();
elevStrip.name = "Hero Elevation Profile";
elevStrip.resize(1280, 48);
elevStrip.fills = solid(C.navy, 0.65);
heroBox.appendChild(elevStrip);

const elevVec = figma.createVector();
elevVec.name = "Elevation Line";
elevVec.x = 120;
elevVec.y = 10;
elevVec.vectorPaths = [{
  windingRule: "NONE",
  data: "M 0 22 L 160 18 L 320 6 L 480 16 L 640 4 L 820 14 L 1000 18"
}];
elevVec.strokes = solid(C.sky);
elevVec.strokeWeight = 2;
elevStrip.appendChild(elevVec);

const elevLbl = makeText(elevStrip, "Kimberley Gorge Country", F_BODY_MED, 12, C.bg);
elevLbl.x = 1080;
elevLbl.y = 16;

const diagField = figma.createVector();
diagField.name = "Hero Ridgeline Field";
diagField.x = 0;
diagField.y = 260;
diagField.vectorPaths = [{
  windingRule: "NONZERO",
  data: "M 0 40 L 660 0 L 740 300 L 0 300 Z"
}];
diagField.fills = solid(C.navy, 0.94);
heroBox.appendChild(diagField);

const heroCopy = makeAutoFrame(heroBox, "Hero Copy", "VERTICAL", 14, [0,0,0,0]);
heroCopy.x = 48;
heroCopy.y = 320;
makeText(heroCopy, "Stand in the gorge at first light with someone who knows the way", F_HEAD_BOLD, 38, C.bg, 560, 44);
makeText(heroCopy, "Guided five-to-nine-day walks in the Kimberley, Flinders Ranges and Tasmanian highlands — at most ten walkers, one guide for every five.", F_BODY_REG, 18, C.bg, 540, 26);

const dock = makeAutoFrame(heroOuter, "Docked Departure Strip", "HORIZONTAL", 16, [16, 24, 16, 24], C.white, C.sky, 8);
dock.resize(1280, 72);
dock.primaryAxisSizingMode = "FIXED";
dock.counterAxisSizingMode = "AUTO";
dock.primaryAxisAlignItems = "SPACE_BETWEEN";
dock.counterAxisAlignItems = "CENTER";

const dockLeft = makeAutoFrame(dock, "Departure Chips", "HORIZONTAL", 10, [0,0,0,0]);
dockLeft.counterAxisAlignItems = "CENTER";
makeText(dockLeft, "Pick your departure:", F_BODY_SEMI, 15, C.navy);
makeChip(dockLeft, "Departure 1 · Open", "selected");
makeChip(dockLeft, "Departure 2 · Open", "open");
makeChip(dockLeft, "Departure 3 · Last places", "last");
makeChip(dockLeft, "Departure 4 · Waitlist", "full");
makeButton(dock, "Price this departure", C.volcanic, C.white);

const mainWrap = makeAutoFrame(dHome, "Home Content", "VERTICAL", 32, [16, 80, 48, 80], C.bg);
mainWrap.resize(1440, 1200);
mainWrap.primaryAxisSizingMode = "AUTO";
mainWrap.counterAxisSizingMode = "FIXED";

makeStrataDivider(mainWrap, 1280);

makeText(mainWrap, "Kimberley Gorge Country, 8 days", F_HEAD_BOLD, 32, C.navy, 1280, 38);
makeText(mainWrap, "Eight days following red sandstone creek beds, high ridge camps and permanent waterholes, with a small daypack while camp gear moves ahead.", F_BODY_REG, 18, C.navy, 820, 27);

const trekSplit = makeAutoFrame(mainWrap, "Map & Elevation Split", "HORIZONTAL", 24, [0,0,0,0]);
trekSplit.resize(1280, 320);
trekSplit.primaryAxisSizingMode = "FIXED";
trekSplit.counterAxisSizingMode = "AUTO";

const mapCard = makeAutoFrame(trekSplit, "Route Map Card", "VERTICAL", 14, [24, 24, 24, 24], C.white, C.sky, 8);
mapCard.resize(628, 300);
mapCard.primaryAxisSizingMode = "AUTO";
mapCard.counterAxisSizingMode = "FIXED";
makeText(mapCard, "Route map · Days 1 to 8", F_HEAD_MED, 20, C.navy);
const mapBox = figma.createFrame();
mapBox.name = "Contour Route Map";
mapBox.resize(580, 190);
mapBox.fills = solid(C.bg);
mapBox.strokes = solid(C.sky);
mapBox.strokeWeight = 1;
mapBox.cornerRadius = 6;
mapCard.appendChild(mapBox);

for (let i = 0; i < 4; i++) {
  const cRect = figma.createRectangle();
  cRect.x = 30 + i * 28;
  cRect.y = 20 + i * 14;
  cRect.resize(520 - i * 56, 150 - i * 28);
  cRect.cornerRadius = 40;
  cRect.fills = [];
  cRect.strokes = solid(C.sky, 0.8);
  cRect.strokeWeight = 1;
  mapBox.appendChild(cRect);
}
const routePath = figma.createVector();
routePath.x = 60;
routePath.y = 50;
routePath.vectorPaths = [{
  windingRule: "NONE",
  data: "M 0 90 L 90 50 L 180 70 L 280 20 L 380 45 L 460 15"
}];
routePath.strokes = solid(C.volcanic);
routePath.strokeWeight = 3;
mapBox.appendChild(routePath);
makeText(mapCard, "Day 1 · Creek bed approach and gorge rim camp", F_BODY_MED, 14, C.ocean);

const elevCard = makeAutoFrame(trekSplit, "Elevation & Difficulty Card", "VERTICAL", 14, [24, 24, 24, 24], C.white, C.sky, 8);
elevCard.resize(628, 300);
elevCard.primaryAxisSizingMode = "AUTO";
elevCard.counterAxisSizingMode = "FIXED";
makeText(elevCard, "Difficulty with its working shown", F_HEAD_MED, 20, C.navy);
makeText(elevCard, "Scrubbing the elevation line moves the cairn marker across the route map and opens that day below.", F_BODY_REG, 15, C.navy, 580, 22);

const diffRow = makeAutoFrame(elevCard, "Difficulty Rows", "VERTICAL", 8, [12, 16, 12, 16], C.bg, C.sky, 6);
diffRow.resize(580, 120);
diffRow.primaryAxisSizingMode = "AUTO";
diffRow.counterAxisSizingMode = "FIXED";
makeText(diffRow, "Terrain: rocky creek beds and sandstone shelves", F_BODY_REG, 14, C.navy, 540);
makeText(diffRow, "Pack weight: daypack only (water, lunch, layers)", F_BODY_REG, 14, C.navy, 540);
makeText(diffRow, "Group size: at most ten walkers, one guide for every five", F_BODY_REG, 14, C.navy, 540);
makeText(diffRow, "Turn-around rule: guides call early camp if weather shifts", F_BODY_REG, 14, C.navy, 540);

const itinCard = makeAutoFrame(mainWrap, "Itinerary Accordion", "VERTICAL", 16, [24, 24, 24, 24], C.white, C.sky, 8);
itinCard.resize(1280, 280);
itinCard.primaryAxisSizingMode = "AUTO";
itinCard.counterAxisSizingMode = "FIXED";
makeText(itinCard, "Day-by-day itinerary", F_HEAD_MED, 22, C.navy);

const day1Row = makeAutoFrame(itinCard, "Day 1 Open", "HORIZONTAL", 24, [16, 16, 16, 16], C.bg, C.midBlue, 6);
day1Row.resize(1232, 180);
day1Row.primaryAxisSizingMode = "FIXED";
day1Row.counterAxisSizingMode = "AUTO";
day1Row.counterAxisAlignItems = "CENTER";

const imgCampDesk = figma.createRectangle();
imgCampDesk.name = "img-travel-camp";
imgCampDesk.resize(260, 160);
imgCampDesk.cornerRadius = 6;
imgCampDesk.fills = solid(C.ocean, 0.35);
day1Row.appendChild(imgCampDesk);
imageSlots.desktop_camp = imgCampDesk.id;

const day1Text = makeAutoFrame(day1Row, "Day 1 Copy", "VERTICAL", 8, [0,0,0,0]);
makeText(day1Text, "Day 1 · Creek bed approach and gorge rim camp", F_HEAD_MED, 18, C.navy, 880);
makeText(day1Text, "Two small tents, boots by the door, a stove with a billy. We follow the sandstone shelf above the pool before dark and check tomorrow's water point.", F_BODY_REG, 16, C.navy, 880, 24);
makeText(day1Text, "Days 2 to 8 expand in sequence below.", F_BODY_REG, 14, C.ocean, 880);

makeStrataDivider(mainWrap, 1280);

makeText(mainWrap, "Three walks across Australia, one steady hand", F_HEAD_BOLD, 30, C.navy, 1280, 36);

const treksRow = makeAutoFrame(mainWrap, "Treks & Ridge Row", "HORIZONTAL", 24, [0,0,0,0]);
treksRow.resize(1280, 300);
treksRow.primaryAxisSizingMode = "FIXED";
treksRow.counterAxisSizingMode = "AUTO";

const ridgeCard = makeAutoFrame(treksRow, "Kimberley Card", "VERTICAL", 12, [20, 20, 20, 20], C.white, C.sky, 8);
ridgeCard.resize(410, 300);
ridgeCard.primaryAxisSizingMode = "AUTO";
ridgeCard.counterAxisSizingMode = "FIXED";
const imgRidgeDesk = figma.createRectangle();
imgRidgeDesk.name = "img-travel-ridge";
imgRidgeDesk.resize(370, 180);
imgRidgeDesk.cornerRadius = 6;
imgRidgeDesk.fills = solid(C.ocean, 0.35);
ridgeCard.appendChild(imgRidgeDesk);
imageSlots.desktop_ridge = imgRidgeDesk.id;
makeText(ridgeCard, "Kimberley Gorge Country · 8 days", F_HEAD_MED, 18, C.navy, 370);
makeText(ridgeCard, "At most ten walkers with one guide for every five.", F_BODY_REG, 15, C.navy, 370, 22);

const flindersCard = makeAutoFrame(treksRow, "Flinders Card", "VERTICAL", 12, [20, 20, 20, 20], C.white, C.sky, 8);
flindersCard.resize(410, 300);
flindersCard.primaryAxisSizingMode = "AUTO";
flindersCard.counterAxisSizingMode = "FIXED";
const flindersArt = figma.createFrame();
flindersArt.name = "Flinders Contour Art";
flindersArt.resize(370, 180);
flindersArt.cornerRadius = 6;
flindersArt.fills = solid(C.bg);
flindersArt.strokes = solid(C.midBlue);
flindersArt.strokeWeight = 1;
flindersCard.appendChild(flindersArt);
const flTxt = makeText(flindersArt, "Flinders Ranges contours", F_BODY_MED, 13, C.ocean);
flTxt.x = 16;
flTxt.y = 148;
makeText(flindersCard, "Flinders Ranges", F_HEAD_MED, 18, C.navy, 370);
makeText(flindersCard, "Rim traverses, dry creek camps and wide southern skies in five-to-nine-day walks.", F_BODY_REG, 15, C.navy, 370, 22);

const tasCard = makeAutoFrame(treksRow, "Tasmania Card", "VERTICAL", 12, [20, 20, 20, 20], C.white, C.sky, 8);
tasCard.resize(410, 300);
tasCard.primaryAxisSizingMode = "AUTO";
tasCard.counterAxisSizingMode = "FIXED";
const tasArt = figma.createFrame();
tasArt.name = "Tasmania Contour Art";
tasArt.resize(370, 180);
tasArt.cornerRadius = 6;
tasArt.fills = solid(C.bg);
tasArt.strokes = solid(C.midBlue);
tasArt.strokeWeight = 1;
tasCard.appendChild(tasArt);
const tasTxt = makeText(tasArt, "Tasmanian highlands contours", F_BODY_MED, 13, C.ocean);
tasTxt.x = 16;
tasTxt.y = 148;
makeText(tasCard, "Tasmanian highlands", F_HEAD_MED, 18, C.navy, 370);
makeText(tasCard, "Dolerite ridges, highland tarns and sheltered camps with daily weather checks.", F_BODY_REG, 15, C.navy, 370, 22);

const footer = makeAutoFrame(dHome, "Footer", "HORIZONTAL", 16, [24, 80, 24, 80], C.navy);
footer.resize(1440, 72);
footer.primaryAxisSizingMode = "FIXED";
footer.counterAxisSizingMode = "AUTO";
footer.primaryAxisAlignItems = "SPACE_BETWEEN";
footer.counterAxisAlignItems = "CENTER";
makeText(footer, "Boab & Basalt Expeditions", F_HEAD_BOLD, 16, C.bg);
makeText(footer, "Australia · Small-group guided walks of five to nine days", F_BODY_REG, 14, C.sky);

// 2. DESKTOP 1440 · QUOTE & CUSTOM FORM
const dQuote = makeAutoFrame(page, "Desktop 1440 · Quote & Custom Form", "VERTICAL", 0, [0,0,0,0], C.bg);
dQuote.resize(1440, 900);
dQuote.primaryAxisSizingMode = "AUTO";
dQuote.counterAxisSizingMode = "FIXED";
dQuote.x = 1520;
dQuote.y = 0;

makeNav(dQuote, 1440, false);

const qWrap = makeAutoFrame(dQuote, "Quote & Form Body", "VERTICAL", 28, [32, 80, 48, 80], C.bg);
qWrap.resize(1440, 900);
qWrap.primaryAxisSizingMode = "AUTO";
qWrap.counterAxisSizingMode = "FIXED";

makeText(qWrap, "Quote builder", F_HEAD_BOLD, 34, C.navy, 1280);
makeText(qWrap, "Select your walk, departure and optional add-ons to see your deposit and balance-due schedule before anything is taken.", F_BODY_REG, 18, C.navy, 840, 27);

const qSplit = makeAutoFrame(qWrap, "Quote Two Columns", "HORIZONTAL", 24, [0,0,0,0]);
qSplit.resize(1280, 380);
qSplit.primaryAxisSizingMode = "FIXED";
qSplit.counterAxisSizingMode = "AUTO";

const qLeft = makeAutoFrame(qSplit, "Quote Options", "VERTICAL", 16, [24, 24, 24, 24], C.white, C.sky, 8);
qLeft.resize(780, 360);
qLeft.primaryAxisSizingMode = "AUTO";
qLeft.counterAxisSizingMode = "FIXED";
makeText(qLeft, "1. Choose trek", F_HEAD_MED, 18, C.navy);
const qChips = makeAutoFrame(qLeft, "Trek Chips", "HORIZONTAL", 10, [0,0,0,0]);
makeChip(qChips, "Kimberley Gorge Country · 8 days", "selected");
makeChip(qChips, "Flinders Ranges", "open");
makeChip(qChips, "Tasmanian highlands", "open");

makeText(qLeft, "2. Optional add-ons", F_HEAD_MED, 18, C.navy);
const addonChips = makeAutoFrame(qLeft, "Addon Chips", "HORIZONTAL", 10, [0,0,0,0]);
makeChip(addonChips, "Gear hire", "selected");
makeChip(addonChips, "Airport transfer", "open");
makeChip(addonChips, "Extra rest day", "open");
makeChip(addonChips, "Private guide", "open");

const qRight = makeAutoFrame(qSplit, "Quote Summary", "VERTICAL", 14, [24, 24, 24, 24], C.white, C.ocean, 8);
qRight.resize(476, 360);
qRight.primaryAxisSizingMode = "AUTO";
qRight.counterAxisSizingMode = "FIXED";
makeText(qRight, "Your quote summary", F_HEAD_BOLD, 20, C.navy);
makeText(qRight, "Walk: Kimberley Gorge Country (8 days)", F_BODY_MED, 15, C.navy, 428);
makeText(qRight, "Departure: Departure 1", F_BODY_REG, 15, C.navy, 428);
makeText(qRight, "Add-on included: Gear hire", F_BODY_REG, 15, C.navy, 428);
makeText(qRight, "Deposit due: at booking confirmation", F_BODY_REG, 14, C.ocean, 428);
makeText(qRight, "Balance due: calculated from your chosen departure", F_BODY_REG, 14, C.ocean, 428);
makeText(qRight, "No card fields on this page — hosted checkout opens only when you confirm.", F_BODY_REG, 13, C.navy, 428, 20);
makeButton(qRight, "Confirm quote summary", C.volcanic, C.white);

makeStrataDivider(qWrap, 1280);

makeText(qWrap, "Custom itinerary in five short steps", F_HEAD_BOLD, 30, C.navy, 1280);
const formCard = makeAutoFrame(qWrap, "Five-Step Form", "VERTICAL", 16, [24, 24, 24, 24], C.white, C.sky, 8);
formCard.resize(1280, 260);
formCard.primaryAxisSizingMode = "AUTO";
formCard.counterAxisSizingMode = "FIXED";

const progRow = makeAutoFrame(formCard, "Step Progress", "HORIZONTAL", 12, [0,0,0,0]);
makeChip(progRow, "Step 1 · Region", "selected");
makeChip(progRow, "Step 2 · Days (5–9)", "open");
makeChip(progRow, "Step 3 · Group (max 10)", "open");
makeChip(progRow, "Step 4 · Pace & gear", "open");
makeChip(progRow, "Step 5 · Details", "open");

makeText(formCard, "Where would you like to walk?", F_HEAD_MED, 20, C.navy);
const regRow = makeAutoFrame(formCard, "Region Options", "HORIZONTAL", 10, [0,0,0,0]);
makeChip(regRow, "Kimberley", "selected");
makeChip(regRow, "Flinders Ranges", "open");
makeChip(regRow, "Tasmanian highlands", "open");
makeText(formCard, "Written plan sent within two business days of receipt. Kept answers stay saved as you move between steps.", F_BODY_REG, 14, C.ocean, 1200);
makeButton(formCard, "Continue", C.volcanic, C.white);

// 3. MOBILE 390 · HOME & QUOTE
const mFrame = makeAutoFrame(page, "Mobile 390 · Home & Quote", "VERTICAL", 0, [0,0,0,0], C.bg);
mFrame.resize(390, 900);
mFrame.primaryAxisSizingMode = "AUTO";
mFrame.counterAxisSizingMode = "FIXED";
mFrame.x = 3040;
mFrame.y = 0;

makeNav(mFrame, 390, true);

const imgGorgeMob = figma.createRectangle();
imgGorgeMob.name = "img-travel-gorge";
imgGorgeMob.resize(390, 230);
imgGorgeMob.fills = solid(C.ocean, 0.45);
mFrame.appendChild(imgGorgeMob);
imageSlots.mobile_gorge = imgGorgeMob.id;

const mHeroField = makeAutoFrame(mFrame, "Mobile Hero Copy", "VERTICAL", 12, [20, 20, 20, 20], C.navy);
mHeroField.resize(390, 200);
mHeroField.primaryAxisSizingMode = "AUTO";
mHeroField.counterAxisSizingMode = "FIXED";
makeText(mHeroField, "Stand in the gorge at first light with someone who knows the way", F_HEAD_BOLD, 24, C.bg, 350, 30);
makeText(mHeroField, "Small-group guided walks of 5 to 9 days. At most ten walkers, one guide for every five.", F_BODY_REG, 17, C.bg, 350, 24);
makeButton(mHeroField, "Pick your departure", C.volcanic, C.white);

const mBody = makeAutoFrame(mFrame, "Mobile Body", "VERTICAL", 20, [20, 16, 32, 16], C.bg);
mBody.resize(390, 600);
mBody.primaryAxisSizingMode = "AUTO";
mBody.counterAxisSizingMode = "FIXED";

const mMapCard = makeAutoFrame(mBody, "Mobile Route Map", "VERTICAL", 10, [16, 16, 16, 16], C.white, C.sky, 8);
mMapCard.resize(358, 160);
mMapCard.primaryAxisSizingMode = "AUTO";
mMapCard.counterAxisSizingMode = "FIXED";
makeText(mMapCard, "Kimberley Gorge Country · 8 days", F_HEAD_MED, 17, C.navy, 326);
makeText(mMapCard, "Map above elevation profile — both fit 390px with zero sideways scroll.", F_BODY_REG, 15, C.navy, 326, 22);

const mQuoteCard = makeAutoFrame(mBody, "Mobile Quote Card", "VERTICAL", 12, [16, 16, 16, 16], C.white, C.ocean, 8);
mQuoteCard.resize(358, 220);
mQuoteCard.primaryAxisSizingMode = "AUTO";
mQuoteCard.counterAxisSizingMode = "FIXED";
makeText(mQuoteCard, "Quote summary (sticky on scroll)", F_HEAD_MED, 17, C.navy, 326);
makeText(mQuoteCard, "Deposit due at booking · Balance due calculated from departure", F_BODY_REG, 13, C.ocean, 326, 18);
makeButton(mQuoteCard, "Confirm quote summary", C.volcanic, C.white);

// 4. INTERACTIVE STATES STRIP
const states = makeAutoFrame(page, "Interactive States Strip", "VERTICAL", 20, [32, 32, 32, 32], C.bg, C.sky, 8);
states.x = 0;
states.y = 1900;
makeText(states, "Interactive states — Light (Deep Ocean / Volcanic) & Dark", F_HEAD_BOLD, 22, C.navy);

const lightRow = makeAutoFrame(states, "Light States", "HORIZONTAL", 14, [16, 16, 16, 16], C.white, C.sky, 8);
lightRow.counterAxisAlignItems = "CENTER";
makeButton(lightRow, "Primary default", C.volcanic, C.white);
makeButton(lightRow, "Primary focus", C.volcanic, C.white, C.navy);
makeChip(lightRow, "Open", "open");
makeChip(lightRow, "Last places", "last");
makeChip(lightRow, "Waitlist", "full");
makeChip(lightRow, "Selected", "selected");

const darkRow = makeAutoFrame(states, "Dark States", "HORIZONTAL", 14, [16, 16, 16, 16], C.darkBg, C.ocean, 8);
darkRow.counterAxisAlignItems = "CENTER";
makeButton(darkRow, "Primary dark", C.ember, C.darkBg);
makeButton(darkRow, "Focus dark", C.ember, C.darkBg, C.sky);
const dChip = makeAutoFrame(darkRow, "Dark Chip", "HORIZONTAL", 6, [10, 14, 10, 14], C.navy, C.sky, 6);
makeText(dChip, "Selected dark", F_BODY_SEMI, 14, C.bg);
const dHigh = makeAutoFrame(darkRow, "Dark Highlight", "HORIZONTAL", 6, [10, 14, 10, 14], C.navy, C.amber, 6);
makeText(dHigh, "Day 3 active", F_BODY_MED, 13, C.amber);

return {
  pageId: page.id,
  frames: {
    desktopHome: dHome.id,
    desktopQuote: dQuote.id,
    mobileHomeQuote: mFrame.id,
    statesStrip: states.id
  },
  imageSlots
};
