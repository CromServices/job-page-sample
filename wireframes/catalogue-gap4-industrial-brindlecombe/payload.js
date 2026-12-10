const page = figma.currentPage;
page.name = "Brindlecombe Industrial Supply";

// Load approved fonts (Inter + DM Mono, no serifs)
await figma.loadFontAsync({ family: "Inter", style: "Regular" });
await figma.loadFontAsync({ family: "Inter", style: "Medium" });
await figma.loadFontAsync({ family: "Inter", style: "Semi Bold" });
await figma.loadFontAsync({ family: "Inter", style: "Bold" });
await figma.loadFontAsync({ family: "DM Mono", style: "Regular" });
await figma.loadFontAsync({ family: "DM Mono", style: "Medium" });

// Palette: Steel Sky + Volcanic accent (#FF4D1C) + Graphite rules
const C = {
  bgLight: { r: 241/255, g: 245/255, b: 249/255 },      // #F1F5F9
  inkDark: { r: 15/255, g: 23/255, b: 42/255 },         // #0F172A
  white: { r: 1, g: 1, b: 1 },                          // #FFFFFF
  border: { r: 203/255, g: 213/255, b: 225/255 },       // #CBD5E1
  muted: { r: 71/255, g: 85/255, b: 105/255 },          // #475569
  dimLine: { r: 148/255, g: 163/255, b: 184/255 },      // #94A3B8
  graphite: { r: 74/255, g: 77/255, b: 82/255 },        // #4A4D52
  orange: { r: 255/255, g: 77/255, b: 28/255 },         // #FF4D1C
  surfaceDark: { r: 23/255, g: 33/255, b: 56/255 }      // #172138
};

function solid(rgb, opacity = 1) {
  return [{ type: "SOLID", color: rgb, opacity }];
}

function makeText(str, size, weight, color, family = "Inter", width = null) {
  const t = figma.createText();
  const safeWeight = (family === "DM Mono" && (weight === "Bold" || weight === "Semi Bold")) ? "Medium" : weight;
  t.fontName = { family, style: safeWeight };
  t.fontSize = size;
  t.characters = str;
  t.fills = solid(color);
  if (width !== null) {
    t.resize(width, 20);
    t.textAutoResize = "HEIGHT";
  } else {
    t.textAutoResize = "WIDTH_AND_HEIGHT";
  }
  return t;
}

function makeFrame(name, dir = "VERTICAL", pad = 0, gap = 0, bg = null) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  f.primaryAxisSizingMode = "AUTO";
  f.counterAxisSizingMode = "AUTO";
  f.paddingTop = typeof pad === "number" ? pad : pad[0];
  f.paddingRight = typeof pad === "number" ? pad : pad[1];
  f.paddingBottom = typeof pad === "number" ? pad : pad[2];
  f.paddingLeft = typeof pad === "number" ? pad : pad[3];
  f.itemSpacing = gap;
  f.fills = bg ? solid(bg) : [];
  return f;
}

function addFill(parent, child) {
  parent.appendChild(child);
  child.layoutSizingHorizontal = "FILL";
  return child;
}

function addBorder(node, color, weight = 1) {
  node.strokes = solid(color);
  node.strokeWeight = weight;
  node.strokeAlign = "INSIDE";
}

function makeChip(label, selected = false, darkBg = false) {
  const chip = makeFrame("chip-" + label, "HORIZONTAL", [8, 14, 8, 14], 6,
    selected ? C.border : (darkBg ? C.inkDark : C.white));
  chip.cornerRadius = 4;
  chip.counterAxisAlignItems = "CENTER";
  addBorder(chip, selected ? C.border : (darkBg ? C.muted : C.border), 1);
  const txtColor = selected ? C.inkDark : (darkBg ? C.bgLight : C.inkDark);
  chip.appendChild(makeText(label, 13, selected ? "Semi Bold" : "Medium", txtColor));
  return chip;
}

function makeBtn(label, variant = "primary", badgeCount = null) {
  const bg = variant === "primary" ? C.white : (variant === "dark" ? C.inkDark : C.white);
  const fg = variant === "dark" ? C.bgLight : C.inkDark;
  const b = makeFrame("btn-" + label, "HORIZONTAL", [12, 18, 12, 18], 8, bg);
  b.cornerRadius = 4;
  b.counterAxisAlignItems = "CENTER";
  if (variant === "outline") addBorder(b, C.border, 1);
  b.appendChild(makeText(label, 14, "Semi Bold", fg));
  if (badgeCount !== null) {
    const badge = makeFrame("basket-count", "HORIZONTAL", [2, 8, 2, 8], 0, C.orange);
    badge.cornerRadius = 3;
    badge.appendChild(makeText(String(badgeCount), 13, "Medium", C.inkDark, "DM Mono"));
    b.appendChild(badge);
  }
  return b;
}

// ============================================================================
// 1. DESKTOP 1440 - HOME & CATALOGUE
// ============================================================================
const desktopHome = makeFrame("Desktop 1440 - Home & Catalogue", "VERTICAL", [0, 0, 48, 0], 0, C.bgLight);
desktopHome.resize(1440, 100);
desktopHome.counterAxisSizingMode = "FIXED";
desktopHome.primaryAxisSizingMode = "AUTO";
desktopHome.x = 0;
desktopHome.y = 0;

// Header strip
const headerOuter = makeFrame("Header", "VERTICAL", [0, 80, 0, 80], 0, C.inkDark);
addBorder(headerOuter, C.graphite, 1);
addFill(desktopHome, headerOuter);

const headerInner = makeFrame("Header Inner", "HORIZONTAL", [16, 0, 16, 0], 24, null);
headerInner.primaryAxisAlignItems = "SPACE_BETWEEN";
headerInner.counterAxisAlignItems = "CENTER";
addFill(headerOuter, headerInner);

const brandGroup = makeFrame("Brand", "HORIZONTAL", 0, 12, null);
brandGroup.counterAxisAlignItems = "CENTER";
const logoBox = makeFrame("Logo Mark", "HORIZONTAL", [4, 8, 4, 8], 0, C.bgLight);
logoBox.cornerRadius = 2;
logoBox.appendChild(makeText("BIS", 13, "Medium", C.inkDark, "DM Mono"));
brandGroup.appendChild(logoBox);
brandGroup.appendChild(makeText("Brindlecombe Industrial Supply", 18, "Bold", C.bgLight));
headerInner.appendChild(brandGroup);

const navGroup = makeFrame("Nav Controls", "HORIZONTAL", 0, 20, null);
navGroup.counterAxisAlignItems = "CENTER";
navGroup.appendChild(makeText("Catalogue", 14, "Semi Bold", C.bgLight));
navGroup.appendChild(makeText("Services", 14, "Regular", C.border));
navGroup.appendChild(makeText("About the yard", 14, "Regular", C.border));
const langSwitch = makeFrame("Lang Switch", "HORIZONTAL", [6, 10, 6, 10], 6, C.surfaceDark);
langSwitch.cornerRadius = 4;
addBorder(langSwitch, C.muted, 1);
langSwitch.appendChild(makeText("EN", 12, "Medium", C.bgLight, "DM Mono"));
langSwitch.appendChild(makeText("/", 12, "Regular", C.dimLine, "DM Mono"));
langSwitch.appendChild(makeText("ES", 12, "Regular", C.dimLine, "DM Mono"));
langSwitch.appendChild(makeText("/", 12, "Regular", C.dimLine, "DM Mono"));
langSwitch.appendChild(makeText("FR", 12, "Regular", C.dimLine, "DM Mono"));
navGroup.appendChild(langSwitch);

const themeBtn = makeFrame("Theme Toggle", "HORIZONTAL", [8, 10, 8, 10], 0, C.surfaceDark);
themeBtn.cornerRadius = 4;
addBorder(themeBtn, C.muted, 1);
themeBtn.appendChild(makeText("☾", 14, "Medium", C.bgLight));
navGroup.appendChild(themeBtn);

navGroup.appendChild(makeBtn("Build a quote", "primary", 3));
headerInner.appendChild(navGroup);

// Sheet Body Container (1280 centred inside 1440)
const sheetWrap = makeFrame("Engineering Sheet", "VERTICAL", [32, 80, 32, 80], 40, C.bgLight);
addFill(desktopHome, sheetWrap);

// HERO BAND (1280 max width, dark-ink #0F172A, never full-bleed at 1440)
const heroBand = makeFrame("Hero Band", "VERTICAL", [36, 36, 0, 36], 24, C.inkDark);
heroBand.cornerRadius = 4;
addBorder(heroBand, C.graphite, 1);
addFill(sheetWrap, heroBand);

heroBand.appendChild(makeText("Find the exact industrial part. Know it fits.", 44, "Bold", C.bgLight, "Inter", 920));
heroBand.appendChild(makeText("Valves, fittings, hose, gaskets, fasteners and bearings with full pressure, thread and material specs. Build a quote request in under a minute.", 18, "Regular", C.border, "Inter", 820));

// Large Part-Search Field
const searchRow = makeFrame("Part Search Bar", "HORIZONTAL", [8, 8, 8, 20], 12, C.white);
searchRow.cornerRadius = 4;
searchRow.primaryAxisAlignItems = "SPACE_BETWEEN";
searchRow.counterAxisAlignItems = "CENTER";
addBorder(searchRow, C.border, 1);
addFill(heroBand, searchRow);
searchRow.appendChild(makeText("Search by part number, size, pressure or thread (e.g. VLV-316-DN25-PN40)", 16, "Regular", C.muted, "DM Mono"));
searchRow.appendChild(makeBtn("Search parts", "dark"));

// Application Chips
const appChips = makeFrame("Application Chips", "HORIZONTAL", 0, 10, null);
appChips.layoutWrap = "WRAP";
addFill(heroBand, appChips);
appChips.appendChild(makeChip("All applications", true, true));
appChips.appendChild(makeChip("Food and beverage", false, true));
appChips.appendChild(makeChip("Water and wastewater", false, true));
appChips.appendChild(makeChip("Mineral processing", false, true));
appChips.appendChild(makeChip("General fabrication", false, true));

// Wide Letterbox Strip (~3:1) for img-industrial-hero
const heroImgWrap = makeFrame("Hero Photo Strip", "VERTICAL", [0, 0, 24, 0], 0, null);
addFill(heroBand, heroImgWrap);
const imgHero = figma.createRectangle();
imgHero.name = "img-industrial-hero";
imgHero.resize(1208, 380);
imgHero.fills = solid(C.surfaceDark);
imgHero.cornerRadius = 2;
addBorder(imgHero, C.graphite, 1);
addFill(heroImgWrap, imgHero);

// CATALOGUE SECTION: Left Filter Rail + Right Results Table
const catalogueSection = makeFrame("Catalogue Section", "HORIZONTAL", 0, 28, null);
catalogueSection.counterAxisAlignItems = "MIN";
addFill(sheetWrap, catalogueSection);

// Left Filter Rail (280px)
const filterRail = makeFrame("Filter Rail", "VERTICAL", 20, 20, C.white);
filterRail.resize(280, 100);
filterRail.counterAxisSizingMode = "FIXED";
filterRail.primaryAxisSizingMode = "AUTO";
filterRail.cornerRadius = 4;
addBorder(filterRail, C.border, 1);
catalogueSection.appendChild(filterRail);

filterRail.appendChild(makeText("Filters", 15, "Bold", C.inkDark, "Inter"));

function addFilterGroup(title, items) {
  const g = makeFrame("Group " + title, "VERTICAL", 0, 8, null);
  filterRail.appendChild(g);
  g.layoutSizingHorizontal = "FILL";
  g.appendChild(makeText(title, 13, "Semi Bold", C.muted));
  for (const [label, count, active] of items) {
    const row = makeFrame("Filter " + label, "HORIZONTAL", [6, 10, 6, 10], 8, active ? C.border : C.bgLight);
    row.cornerRadius = 3;
    row.primaryAxisAlignItems = "SPACE_BETWEEN";
    addFill(g, row);
    row.appendChild(makeText(label, 14, active ? "Semi Bold" : "Regular", C.inkDark));
    row.appendChild(makeText(String(count), 13, "Medium", C.muted, "DM Mono"));
  }
}

addFilterGroup("Category", [
  ["Valves", 6, true],
  ["Fittings", 4, false],
  ["Hose & couplings", 4, false],
  ["Gaskets & seals", 4, false],
  ["Fasteners", 3, false],
  ["Bearings", 3, false]
]);
addFilterGroup("Material", [
  ["316 stainless", 10, true],
  ["304 stainless", 4, false],
  ["Brass", 4, false],
  ["PVC-U", 3, false],
  ["Carbon steel", 3, false]
]);
addFilterGroup("Pressure rating", [
  ["PN10 / PN16", 10, false],
  ["PN25", 6, false],
  ["PN40", 8, false]
]);
addFilterGroup("Dispatch", [
  ["Same day from Perth", 18, false],
  ["Order-in 3 to 5 days", 6, false]
]);

// Right Results Area
const resultsCol = makeFrame("Results Column", "VERTICAL", 0, 16, null);
catalogueSection.appendChild(resultsCol);
resultsCol.layoutGrow = 1;
resultsCol.layoutSizingHorizontal = "FILL";

// Active chips & compare bar
const toolbar = makeFrame("Results Toolbar", "HORIZONTAL", [12, 16, 12, 16], 12, C.white);
toolbar.cornerRadius = 4;
toolbar.primaryAxisAlignItems = "SPACE_BETWEEN";
toolbar.counterAxisAlignItems = "CENTER";
addBorder(toolbar, C.border, 1);
addFill(resultsCol, toolbar);

const activeChips = makeFrame("Active Chips", "HORIZONTAL", 0, 8, null);
activeChips.counterAxisAlignItems = "CENTER";
toolbar.appendChild(activeChips);
activeChips.appendChild(makeChip("Category: Valves ×", true, false));
activeChips.appendChild(makeChip("Material: 316 stainless ×", true, false));
activeChips.appendChild(makeText("Showing 6 of 24 parts", 14, "Medium", C.muted, "DM Mono"));
toolbar.appendChild(makeBtn("Compare selected (2/3)", "outline"));

// Spec Data Table
const specTable = makeFrame("Spec Results Table", "VERTICAL", 0, 0, C.white);
specTable.cornerRadius = 4;
addBorder(specTable, C.border, 1);
addFill(resultsCol, specTable);

const tableHeader = makeFrame("Table Header", "HORIZONTAL", [12, 16, 12, 16], 16, C.bgLight);
addBorder(tableHeader, C.border, 1);
addFill(specTable, tableHeader);
tableHeader.appendChild(makeText("PART NO.", 12, "Medium", C.muted, "DM Mono", 160));
tableHeader.appendChild(makeText("DESCRIPTION", 12, "Medium", C.muted, "DM Mono", 280));
tableHeader.appendChild(makeText("SIZE / PN / CONN.", 12, "Medium", C.muted, "DM Mono", 180));
tableHeader.appendChild(makeText("DISPATCH", 12, "Medium", C.muted, "DM Mono", 150));
tableHeader.appendChild(makeText("ACTION", 12, "Medium", C.muted, "DM Mono", 90));

const rowsData = [
  ["VLV-316-DN25-PN40", "Two-piece 316 stainless ball valve, FKM seat", "DN25 · PN40 · BSP female", "Same day from Perth", true],
  ["VLV-316-DN50-PN16", "Tri-clamp sanitary butterfly valve, EPDM seal", "DN50 · PN16 · Tri-clamp", "Same day from Perth", false],
  ["HSE-316-DN25-PN25", "Braided 316 stainless hose assembly, 1.5m", "DN25 · PN25 · BSP male", "Same day from Perth", false],
  ["GSK-316-DN50-PN40", "Spiral-wound 316/graphite gasket, inner ring", "DN50 · PN40 · Flanged", "Same day from Perth", false],
  ["FIT-304-DN20-PN40", "304 stainless equal tee, heavy wall", "DN20 · PN40 · NPT female", "Order-in 3 to 5 days", false],
  ["BRG-316-DN30-PN16", "Stainless pillow block bearing unit, food-grade", "DN30 · PN16 · Flanged", "Order-in 3 to 5 days", false]
];

for (const [partNo, desc, spec, disp, selected] of rowsData) {
  const row = makeFrame("Row " + partNo, "HORIZONTAL", [14, 16, 14, 16], 16, selected ? C.bgLight : C.white);
  row.counterAxisAlignItems = "CENTER";
  addBorder(row, C.border, 1);
  addFill(specTable, row);
  row.appendChild(makeText(partNo, 13, "Medium", C.inkDark, "DM Mono", 160));
  row.appendChild(makeText(desc, 14, "Medium", C.inkDark, "Inter", 280));
  row.appendChild(makeText(spec, 13, "Regular", C.muted, "DM Mono", 180));
  row.appendChild(makeText(disp, 13, "Regular", C.muted, "Inter", 150));
  const actBtn = makeFrame("Add", "HORIZONTAL", [6, 12, 6, 12], 0, C.inkDark);
  actBtn.cornerRadius = 3;
  actBtn.appendChild(makeText("+ Quote", 12, "Semi Bold", C.bgLight));
  row.appendChild(actBtn);
}

// TWO-COLUMN EDITORIAL / YARD SECTION (Couplings + Aisle)
const yardSection = makeFrame("Yard & Applications", "HORIZONTAL", 0, 24, null);
addFill(sheetWrap, yardSection);

const cardLeft = makeFrame("Hose & Gaskets Panel", "VERTICAL", 24, 16, C.white);
cardLeft.cornerRadius = 4;
addBorder(cardLeft, C.border, 1);
yardSection.appendChild(cardLeft);
cardLeft.layoutGrow = 1;
cardLeft.layoutSizingHorizontal = "FILL";

const imgCouplings = figma.createRectangle();
imgCouplings.name = "img-industrial-couplings";
imgCouplings.resize(580, 300);
imgCouplings.fills = solid(C.surfaceDark);
imgCouplings.cornerRadius = 2;
addFill(cardLeft, imgCouplings);
cardLeft.appendChild(makeText("Hose assemblies and spiral-wound gaskets", 20, "Bold", C.inkDark, "Inter", 560));
cardLeft.appendChild(makeText("Matched couplings, crimp ferrules and flange seals stocked for washdown, food and beverage, and mineral processing lines.", 16, "Regular", C.muted, "Inter", 560));

const cardRight = makeFrame("Perth Yard Panel", "VERTICAL", 24, 16, C.white);
cardRight.cornerRadius = 4;
addBorder(cardRight, C.border, 1);
yardSection.appendChild(cardRight);
cardRight.layoutGrow = 1;
cardRight.layoutSizingHorizontal = "FILL";

const imgAisle = figma.createRectangle();
imgAisle.name = "img-industrial-aisle";
imgAisle.resize(580, 300);
imgAisle.fills = solid(C.surfaceDark);
imgAisle.cornerRadius = 2;
addFill(cardRight, imgAisle);
cardRight.appendChild(makeText("Perth yard stock holding and kitting", 20, "Bold", C.inkDark, "Inter", 560));
cardRight.appendChild(makeText("Same day from Perth on core 316 stainless lines, or order-in 3 to 5 days. All RFQs quoted within one business day of receipt.", 16, "Regular", C.muted, "Inter", 560));

// TITLE-BLOCK FOOTER
const footerOuter = makeFrame("Title-Block Footer", "HORIZONTAL", [24, 80, 24, 80], 24, C.inkDark);
footerOuter.primaryAxisAlignItems = "SPACE_BETWEEN";
footerOuter.counterAxisAlignItems = "CENTER";
addBorder(footerOuter, C.graphite, 1);
addFill(desktopHome, footerOuter);

const ftLeft = makeFrame("Footer Title Block", "VERTICAL", 0, 6, null);
footerOuter.appendChild(ftLeft);
ftLeft.appendChild(makeText("Brindlecombe Industrial Supply", 15, "Bold", C.bgLight, "Inter"));
ftLeft.appendChild(makeText("Perth, Western Australia", 13, "Regular", C.border, "Inter"));

const ftMid = makeFrame("Footer Services", "HORIZONTAL", 0, 24, null);
footerOuter.appendChild(ftMid);
ftMid.appendChild(makeText("Sourcing", 13, "Medium", C.border));
ftMid.appendChild(makeText("Kitting", 13, "Medium", C.border));
ftMid.appendChild(makeText("Stock holding", 13, "Medium", C.border));
ftMid.appendChild(makeText("About the yard", 13, "Medium", C.border));

const ftRight = makeFrame("Footer Sheet Info", "VERTICAL", 0, 4, null);
footerOuter.appendChild(ftRight);
ftRight.appendChild(makeText("Quoted within one business day of receipt", 13, "Regular", C.border, "Inter"));

// ============================================================================
// 2. DESKTOP 1440 - PART SPEC DRAWER & RFQ BASKET
// ============================================================================
const desktopFlow = makeFrame("Desktop 1440 - Spec Drawer & RFQ Basket", "HORIZONTAL", 40, 32, C.bgLight);
desktopFlow.resize(1440, 800);
desktopFlow.primaryAxisSizingMode = "FIXED";
desktopFlow.counterAxisSizingMode = "AUTO";
desktopFlow.x = 1520;
desktopFlow.y = 0;

// Left Panel: Part Spec Drawer with Technical Line Drawing
const specDrawer = makeFrame("Part Spec Drawer", "VERTICAL", 28, 20, C.white);
specDrawer.cornerRadius = 4;
addBorder(specDrawer, C.border, 1);
desktopFlow.appendChild(specDrawer);
specDrawer.layoutGrow = 1;
specDrawer.layoutSizingHorizontal = "FILL";

const drawerHead = makeFrame("Drawer Head", "HORIZONTAL", 0, 12, null);
drawerHead.primaryAxisAlignItems = "SPACE_BETWEEN";
addFill(specDrawer, drawerHead);
drawerHead.appendChild(makeText("VLV-316-DN25-PN40", 14, "Medium", C.inkDark, "DM Mono"));
drawerHead.appendChild(makeText("SAME DAY FROM PERTH", 12, "Medium", C.muted, "DM Mono"));

specDrawer.appendChild(makeText("Two-piece 316 stainless ball valve", 24, "Bold", C.inkDark, "Inter", 560));

// Vector Technical Line Drawing Frame
const drawingBox = makeFrame("Technical Line Drawing", "VERTICAL", 20, 12, C.bgLight);
drawingBox.resize(580, 200);
drawingBox.primaryAxisSizingMode = "FIXED";
drawingBox.cornerRadius = 4;
addBorder(drawingBox, C.border, 1);
addFill(specDrawer, drawingBox);

const valveSvgBox = figma.createFrame();
valveSvgBox.name = "Valve Vector Diagram";
valveSvgBox.resize(520, 140);
valveSvgBox.fills = [];
drawingBox.appendChild(valveSvgBox);

const vBody = figma.createRectangle();
vBody.resize(140, 56);
vBody.x = 190; vBody.y = 42;
vBody.fills = solid(C.white);
addBorder(vBody, C.inkDark, 2);
valveSvgBox.appendChild(vBody);

const vPortL = figma.createRectangle();
vPortL.resize(40, 36);
vPortL.x = 150; vPortL.y = 52;
vPortL.fills = solid(C.border);
addBorder(vPortL, C.inkDark, 1.5);
valveSvgBox.appendChild(vPortL);

const vPortR = figma.createRectangle();
vPortR.resize(40, 36);
vPortR.x = 330; vPortR.y = 52;
vPortR.fills = solid(C.border);
addBorder(vPortR, C.inkDark, 1.5);
valveSvgBox.appendChild(vPortR);

const vStem = figma.createRectangle();
vStem.resize(16, 20);
vStem.x = 252; vStem.y = 22;
vStem.fills = solid(C.dimLine);
addBorder(vStem, C.inkDark, 1.5);
valveSvgBox.appendChild(vStem);

const vHandle = figma.createRectangle();
vHandle.resize(110, 10);
vHandle.x = 252; vHandle.y = 14;
vHandle.fills = solid(C.inkDark);
valveSvgBox.appendChild(vHandle);

const dimLine = figma.createLine();
dimLine.x = 150; dimLine.y = 114;
dimLine.resize(220, 0);
dimLine.strokes = solid(C.muted);
dimLine.strokeWeight = 1.5;
valveSvgBox.appendChild(dimLine);

const dimTxt = makeText("L = 112 mm · DN25 · BSP 1\" FEMALE", 11, "Medium", C.muted, "DM Mono");
dimTxt.x = 165; dimTxt.y = 118;
valveSvgBox.appendChild(dimTxt);

// Key-value spec rows
const kvList = [
  ["Body material", "316 stainless steel (CF8M)"],
  ["Seat / seal", "FKM (fluoroelastomer)"],
  ["Nominal size", "DN25 (1 inch)"],
  ["Pressure rating", "PN40 (40 bar)"],
  ["End connection", "BSP female threaded"],
  ["Standard", "ASME B16.34 / ISO 5211 pad"]
];
for (const [k, v] of kvList) {
  const kv = makeFrame("KV " + k, "HORIZONTAL", [10, 0, 10, 0], 12, null);
  kv.primaryAxisAlignItems = "SPACE_BETWEEN";
  addBorder(kv, C.border, 1);
  addFill(specDrawer, kv);
  kv.appendChild(makeText(k, 14, "Medium", C.muted));
  kv.appendChild(makeText(v, 14, "Medium", C.inkDark, "DM Mono"));
}
specDrawer.appendChild(makeBtn("Add to quote basket", "dark"));

// Right Panel: RFQ Quote Basket
const rfqPanel = makeFrame("RFQ Quote Basket", "VERTICAL", 28, 20, C.white);
rfqPanel.cornerRadius = 4;
addBorder(rfqPanel, C.border, 1);
desktopFlow.appendChild(rfqPanel);
rfqPanel.layoutGrow = 1;
rfqPanel.layoutSizingHorizontal = "FILL";

const rfqHead = makeFrame("RFQ Head", "HORIZONTAL", 0, 12, null);
rfqHead.primaryAxisAlignItems = "SPACE_BETWEEN";
rfqHead.counterAxisAlignItems = "CENTER";
addFill(rfqPanel, rfqHead);
rfqHead.appendChild(makeText("Quote request basket", 24, "Bold", C.inkDark));
const rfqStamp = makeFrame("RFQ Stamp", "HORIZONTAL", [6, 12, 6, 12], 0, C.orange);
rfqStamp.cornerRadius = 3;
rfqStamp.appendChild(makeText("RFQ · 3 LINES", 13, "Medium", C.inkDark, "DM Mono"));
rfqHead.appendChild(rfqStamp);

rfqPanel.appendChild(makeText("Quoted within one business day of receipt. No prices shown online.", 15, "Regular", C.muted, "Inter", 560));

const basketItems = [
  ["VLV-316-DN25-PN40", "Two-piece 316 stainless ball valve", "Qty: 4 · Each"],
  ["HSE-316-DN25-PN25", "Braided 316 stainless hose assembly, 1.5m", "Qty: 2 · Length"],
  ["GSK-316-DN50-PN40", "Spiral-wound 316/graphite gasket", "Qty: 12 · Pack"]
];
for (const [pn, title, qty] of basketItems) {
  const bRow = makeFrame("Basket " + pn, "HORIZONTAL", 14, 12, C.bgLight);
  bRow.cornerRadius = 4;
  bRow.primaryAxisAlignItems = "SPACE_BETWEEN";
  bRow.counterAxisAlignItems = "CENTER";
  addBorder(bRow, C.border, 1);
  addFill(rfqPanel, bRow);
  const bLeft = makeFrame("Info", "VERTICAL", 0, 4, null);
  bRow.appendChild(bLeft);
  bLeft.appendChild(makeText(pn, 13, "Medium", C.inkDark, "DM Mono"));
  bLeft.appendChild(makeText(title, 14, "Regular", C.muted));
  bRow.appendChild(makeText(qty, 13, "Medium", C.inkDark, "DM Mono"));
}

// Form fields
const formGrid = makeFrame("RFQ Fields", "VERTICAL", 0, 12, null);
addFill(rfqPanel, formGrid);
const f1 = makeFrame("Field Project Ref", "HORIZONTAL", [10, 14, 10, 14], 8, C.white);
f1.cornerRadius = 4; addBorder(f1, C.border, 1);
addFill(formGrid, f1);
f1.appendChild(makeText("Project reference: Kwinana Shutdown Line B", 14, "Regular", C.inkDark));

const f2Row = makeFrame("Field Row 2", "HORIZONTAL", 0, 12, null);
addFill(formGrid, f2Row);
const f2a = makeFrame("Date", "HORIZONTAL", [10, 14, 10, 14], 8, C.white);
f2a.cornerRadius = 4; addBorder(f2a, C.border, 1);
f2Row.appendChild(f2a); f2a.layoutGrow = 1; f2a.layoutSizingHorizontal = "FILL";
f2a.appendChild(makeText("Required by: 18 Dec 2026", 14, "Regular", C.inkDark, "DM Mono"));
const f2b = makeFrame("Postcode", "HORIZONTAL", [10, 14, 10, 14], 8, C.white);
f2b.cornerRadius = 4; addBorder(f2b, C.border, 1);
f2Row.appendChild(f2b); f2b.layoutGrow = 1; f2b.layoutSizingHorizontal = "FILL";
f2b.appendChild(makeText("Postcode: 6105 (Perth metro)", 14, "Regular", C.inkDark, "DM Mono"));

const rfqActions = makeFrame("RFQ Actions", "HORIZONTAL", 0, 12, null);
rfqPanel.appendChild(rfqActions);
rfqActions.appendChild(makeBtn("Submit quote request", "dark"));
rfqActions.appendChild(makeBtn("Export CSV", "outline"));
rfqActions.appendChild(makeBtn("Print sheet", "outline"));

// ============================================================================
// 3. MOBILE 390 - HOME & CATALOGUE
// ============================================================================
const mobileFrame = makeFrame("Mobile 390 - Home & Catalogue", "VERTICAL", 0, 0, C.bgLight);
mobileFrame.resize(390, 100);
mobileFrame.counterAxisSizingMode = "FIXED";
mobileFrame.primaryAxisSizingMode = "AUTO";
mobileFrame.x = 3040;
mobileFrame.y = 0;

const mHead = makeFrame("Mobile Header", "HORIZONTAL", [14, 16, 14, 16], 8, C.inkDark);
mHead.primaryAxisAlignItems = "SPACE_BETWEEN";
mHead.counterAxisAlignItems = "CENTER";
addFill(mobileFrame, mHead);
mHead.appendChild(makeText("Brindlecombe Industrial", 15, "Bold", C.bgLight));
const mRight = makeFrame("Mobile Controls", "HORIZONTAL", 0, 8, null);
mRight.counterAxisAlignItems = "CENTER";
mHead.appendChild(mRight);
const mTheme = makeFrame("Theme", "HORIZONTAL", [6, 8, 6, 8], 0, C.surfaceDark);
mTheme.cornerRadius = 4; addBorder(mTheme, C.muted, 1);
mRight.appendChild(mTheme);
mTheme.appendChild(makeText("☾", 13, "Medium", C.bgLight));
const mQuote = makeFrame("Quote", "HORIZONTAL", [6, 10, 6, 10], 6, C.white);
mQuote.cornerRadius = 4;
mRight.appendChild(mQuote);
mQuote.appendChild(makeText("RFQ", 12, "Medium", C.inkDark, "DM Mono"));
const mBadge = makeFrame("Count", "HORIZONTAL", [1, 6, 1, 6], 0, C.orange);
mBadge.cornerRadius = 3;
mQuote.appendChild(mBadge);
mBadge.appendChild(makeText("3", 12, "Medium", C.inkDark, "DM Mono"));

const mHero = makeFrame("Mobile Hero", "VERTICAL", [20, 16, 20, 16], 16, C.inkDark);
addFill(mobileFrame, mHero);
mHero.appendChild(makeText("Find the exact industrial part. Know it fits.", 28, "Bold", C.bgLight, "Inter", 358));
mHero.appendChild(makeText("Full specs and same-day dispatch from Perth.", 17, "Regular", C.border, "Inter", 358));

const mSearch = makeFrame("Mobile Search", "HORIZONTAL", [10, 12, 10, 12], 8, C.white);
mSearch.cornerRadius = 4;
addFill(mHero, mSearch);
mSearch.appendChild(makeText("Part number, size or thread", 15, "Regular", C.muted, "DM Mono"));

const imgHeroMobile = figma.createRectangle();
imgHeroMobile.name = "img-industrial-hero-mobile";
imgHeroMobile.resize(358, 201);
imgHeroMobile.fills = solid(C.surfaceDark);
imgHeroMobile.cornerRadius = 2;
addFill(mHero, imgHeroMobile);

const mChips = makeFrame("Mobile Chips", "HORIZONTAL", 0, 8, null);
mChips.layoutWrap = "WRAP";
addFill(mHero, mChips);
mChips.appendChild(makeChip("All", true, true));
mChips.appendChild(makeChip("Valves", false, true));
mChips.appendChild(makeChip("Hose", false, true));
mChips.appendChild(makeChip("Gaskets", false, true));

const mBody = makeFrame("Mobile Catalogue", "VERTICAL", [20, 16, 20, 16], 14, C.bgLight);
addFill(mobileFrame, mBody);

const mFilterBar = makeFrame("Mobile Filter Bar", "HORIZONTAL", [10, 14, 10, 14], 8, C.white);
mFilterBar.cornerRadius = 4;
mFilterBar.primaryAxisAlignItems = "SPACE_BETWEEN";
addBorder(mFilterBar, C.border, 1);
addFill(mBody, mFilterBar);
mFilterBar.appendChild(makeText("Filters (2 active)", 14, "Semi Bold", C.inkDark));
mFilterBar.appendChild(makeText("24 parts", 13, "Medium", C.muted, "DM Mono"));

for (const [pn, desc, spec, disp] of rowsData.slice(0, 2)) {
  const mCard = makeFrame("Mobile Card " + pn, "VERTICAL", 14, 10, C.white);
  mCard.cornerRadius = 4;
  addBorder(mCard, C.border, 1);
  addFill(mBody, mCard);
  mCard.appendChild(makeText(pn, 13, "Medium", C.inkDark, "DM Mono"));
  mCard.appendChild(makeText(desc, 17, "Semi Bold", C.inkDark, "Inter", 330));
  mCard.appendChild(makeText(spec, 14, "Regular", C.muted, "DM Mono", 330));
  mCard.appendChild(makeText(disp, 14, "Medium", C.muted, "Inter", 330));
  mCard.appendChild(makeBtn("Add to quote", "dark"));
}

const mSticky = makeFrame("Mobile Sticky Basket", "HORIZONTAL", [12, 16, 12, 16], 12, C.inkDark);
mSticky.primaryAxisAlignItems = "SPACE_BETWEEN";
mSticky.counterAxisAlignItems = "CENTER";
addFill(mobileFrame, mSticky);
mSticky.appendChild(makeText("3 items in quote", 14, "Semi Bold", C.bgLight));
mSticky.appendChild(makeBtn("Review RFQ", "primary", 3));

// ============================================================================
// 4. INTERACTIVE STATES STRIP (1440)
// ============================================================================
const statesStrip = makeFrame("Interactive States Strip", "VERTICAL", 32, 20, C.white);
statesStrip.resize(1440, 100);
statesStrip.counterAxisSizingMode = "FIXED";
statesStrip.primaryAxisSizingMode = "AUTO";
statesStrip.x = 0;
statesStrip.y = 1850;
addBorder(statesStrip, C.border, 1);

statesStrip.appendChild(makeText("INTERACTIVE STATES · STEEL SKY & VOLCANIC ACCENT (#FF4D1C)", 14, "Medium", C.inkDark, "DM Mono"));

const statesRow = makeFrame("States Row", "HORIZONTAL", 0, 16, null);
statesRow.layoutWrap = "WRAP";
statesRow.counterAxisAlignItems = "CENTER";
addFill(statesStrip, statesRow);

statesRow.appendChild(makeBtn("Button Default", "dark"));
const focusBtn = makeBtn("Button Focus", "dark");
addBorder(focusBtn, C.orange, 2);
statesRow.appendChild(focusBtn);
statesRow.appendChild(makeBtn("Button Outline", "outline"));
statesRow.appendChild(makeChip("Chip Default", false, false));
statesRow.appendChild(makeChip("Chip Selected", true, false));
const rfqTag = makeFrame("RFQ Stamp State", "HORIZONTAL", [10, 16, 10, 16], 0, C.orange);
rfqTag.cornerRadius = 4;
rfqTag.appendChild(makeText("RFQ STAMP · #0F172A ON #FF4D1C (5.38:1)", 13, "Medium", C.inkDark, "DM Mono"));
statesRow.appendChild(rfqTag);

return {
  pageId: page.id,
  frames: {
    desktopHome: desktopHome.id,
    desktopFlow: desktopFlow.id,
    mobileFrame: mobileFrame.id,
    statesStrip: statesStrip.id
  },
  imageNodes: {
    "img-industrial-hero": imgHero.id,
    "img-industrial-hero-mobile": imgHeroMobile.id,
    "img-industrial-couplings": imgCouplings.id,
    "img-industrial-aisle": imgAisle.id
  }
};
