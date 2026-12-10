// Saltmere Journeys — Catalogue Gap Travel/Tours Showcase Wireframe
// Palette: sea-glass (#F2FFF9 #C7F2E3 #8FD9C4 #5BA7A0 #2F5D62)
// Font: Inter only (Regular, Medium, Semi Bold, Bold)

const page = figma.root.children[0];
await figma.setCurrentPageAsync(page);
page.name = "Saltmere Journeys";

await Promise.all([
  figma.loadFontAsync({ family: "Inter", style: "Regular" }),
  figma.loadFontAsync({ family: "Inter", style: "Medium" }),
  figma.loadFontAsync({ family: "Inter", style: "Semi Bold" }),
  figma.loadFontAsync({ family: "Inter", style: "Bold" }),
]);

function hex(h) {
  const s = h.replace("#", "");
  return { r: parseInt(s.slice(0, 2), 16) / 255, g: parseInt(s.slice(2, 4), 16) / 255, b: parseInt(s.slice(4, 6), 16) / 255 };
}
function solid(h, opacity = 1) {
  return opacity < 1 ? [{ type: "SOLID", color: hex(h), opacity }] : [{ type: "SOLID", color: hex(h) }];
}

const C = { pale: "#F2FFF9", tint: "#C7F2E3", mist: "#8FD9C4", teal: "#5BA7A0", deep: "#2F5D62" };

let varCollectionId = null;
try {
  const themeCol = figma.variables.createVariableCollection("Sea-Glass Theme");
  varCollectionId = themeCol.id;
  const lightModeId = themeCol.modes[0].modeId;
  themeCol.renameMode(lightModeId, "Light");
  let darkModeId = null;
  try { darkModeId = themeCol.addMode("Dark"); } catch (_) {}
  const addVar = (name, lHex, dHex, scopes) => {
    const v = figma.variables.createVariable(name, themeCol, "COLOR");
    v.scopes = scopes;
    const lc = hex(lHex), dc = hex(dHex);
    v.setValueForMode(lightModeId, { r: lc.r, g: lc.g, b: lc.b, a: 1 });
    if (darkModeId) v.setValueForMode(darkModeId, { r: dc.r, g: dc.g, b: dc.b, a: 1 });
  };
  addVar("bg/ground", C.pale, C.deep, ["FRAME_FILL"]);
  addVar("bg/band", C.tint, C.deep, ["FRAME_FILL"]);
  addVar("border/subtle", C.mist, C.teal, ["STROKE_COLOR"]);
  addVar("border/accent", C.teal, C.mist, ["STROKE_COLOR"]);
  addVar("text/primary", C.deep, C.pale, ["TEXT_FILL"]);
  addVar("text/secondary", C.deep, C.tint, ["TEXT_FILL"]);
  addVar("action/fill", C.deep, C.tint, ["FRAME_FILL", "SHAPE_FILL"]);
  addVar("action/text", C.pale, C.deep, ["TEXT_FILL"]);
} catch (_) {}

const imageSlots = [];
const frames = {};

function stack(dir, name, opts = {}) {
  const f = figma.createAutoLayout(dir, {
    name,
    itemSpacing: opts.gap ?? 0,
    paddingTop: opts.pt ?? opts.py ?? opts.p ?? 0,
    paddingBottom: opts.pb ?? opts.py ?? opts.p ?? 0,
    paddingLeft: opts.pl ?? opts.px ?? opts.p ?? 0,
    paddingRight: opts.pr ?? opts.px ?? opts.p ?? 0,
  });
  f.fills = opts.fill ? solid(opts.fill, opts.fillOpacity ?? 1) : [];
  if (opts.stroke) {
    f.strokes = solid(opts.stroke, opts.strokeOpacity ?? 1);
    f.strokeWeight = opts.strokeWeight ?? 1;
    if (opts.strokeAlign) f.strokeAlign = opts.strokeAlign;
  }
  if (opts.radius) f.cornerRadius = opts.radius;
  if (opts.align) f.counterAxisAlignItems = opts.align;
  if (opts.justify) f.primaryAxisAlignItems = opts.justify;
  if (opts.wrap) f.layoutWrap = "WRAP";
  if (opts.counterGap !== undefined) f.counterAxisSpacing = opts.counterGap;
  if (opts.w) {
    f.resize(opts.w, opts.h ?? 40);
    f.layoutSizingHorizontal = "FIXED";
    f.layoutSizingVertical = opts.h ? "FIXED" : "HUG";
  }
  return f;
}
const vStack = (n, o) => stack("VERTICAL", n, o);
const hStack = (n, o) => stack("HORIZONTAL", n, o);

function label(str, opts = {}) {
  const t = figma.createText();
  t.fontName = { family: "Inter", style: opts.style ?? "Regular" };
  t.fontSize = opts.size ?? 15;
  t.lineHeight = opts.lh ? { value: opts.lh, unit: "PIXELS" } : { unit: "AUTO" };
  if (opts.ls !== undefined) t.letterSpacing = { value: opts.ls, unit: "PIXELS" };
  t.fills = solid(opts.color ?? C.deep);
  if (opts.underline) t.textDecoration = "UNDERLINE";
  t.characters = str;
  return t;
}

function para(parent, str, width, opts = {}) {
  const t = figma.createText();
  t.fontName = { family: "Inter", style: opts.style ?? "Regular" };
  t.fontSize = opts.size ?? 16;
  t.lineHeight = { value: opts.lh ?? Math.round((opts.size ?? 16) * 1.55), unit: "PIXELS" };
  if (opts.ls !== undefined) t.letterSpacing = { value: opts.ls, unit: "PIXELS" };
  t.fills = solid(opts.color ?? C.deep);
  parent.appendChild(t);
  t.resize(width, 24);
  t.textAutoResize = "HEIGHT";
  t.layoutSizingHorizontal = "FIXED";
  t.characters = str;
  if (t.width === 0) throw new Error("Collapsed text: " + str.slice(0, 20));
  return t;
}

function divider(parent, width, color = C.mist) {
  const r = figma.createRectangle();
  r.name = "Divider";
  r.resize(width, 1);
  r.fills = solid(color);
  parent.appendChild(r);
  return r;
}

function imageSlot(parent, frameLabel, slotName, w, h, opts = {}) {
  const r = figma.createRectangle();
  r.name = slotName;
  r.resize(w, h);
  r.cornerRadius = opts.radius ?? 12;
  r.fills = solid(opts.fill ?? C.tint);
  r.strokes = solid(opts.stroke ?? C.mist);
  r.strokeWeight = 1;
  parent.appendChild(r);
  imageSlots.push({ frame: frameLabel, name: slotName, id: r.id, width: w, height: h });
  return r;
}

function svgNode(name, svg) {
  const n = figma.createNodeFromSvg(svg);
  n.name = name;
  return n;
}
const moonIcon = (c = C.deep) => svgNode("Icon Moon", `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
const sunIcon = (c = C.pale) => svgNode("Icon Sun", `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="4.5" stroke="${c}" stroke-width="2"/><path d="M12 2.5V5M12 19V21.5M4.93 4.93L6.7 6.7M17.3 17.3L19.07 19.07M2.5 12H5M19 12H21.5M4.93 19.07L6.7 17.3M17.3 6.7L19.07 4.93" stroke="${c}" stroke-width="2" stroke-linecap="round"/></svg>`);
const menuIcon = (c = C.deep) => svgNode("Icon Menu", `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 7H20M4 12H20M4 17H20" stroke="${c}" stroke-width="2" stroke-linecap="round"/></svg>`);
const checkIcon = (c = C.pale) => svgNode("Icon Check", `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 13L9.5 17.5L19 7.5" stroke="${c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`);

function primaryButton(text, opts = {}) {
  const dark = opts.dark ?? false;
  const state = opts.state ?? "default";
  const btn = hStack(opts.name ?? `Button ${text}`, {
    px: opts.px ?? 24, py: opts.py ?? 13, radius: 10,
    fill: dark ? (state === "hover" ? C.pale : C.tint) : C.deep,
    align: "CENTER", justify: "CENTER",
  });
  if (state === "hover" && !dark) {
    btn.strokes = solid(C.teal);
    btn.strokeWeight = 2;
    btn.strokeAlign = "OUTSIDE";
    btn.effects = [{ type: "DROP_SHADOW", color: { ...hex(C.deep), a: 0.22 }, offset: { x: 0, y: 4 }, radius: 10, spread: 0, visible: true, blendMode: "NORMAL" }];
  }
  if (state === "focus") {
    btn.strokes = solid(dark ? C.pale : C.teal);
    btn.strokeWeight = 3;
    btn.strokeAlign = "OUTSIDE";
  }
  if (opts.w) {
    btn.resize(opts.w, opts.h ?? 46);
    btn.layoutSizingHorizontal = "FIXED";
    btn.layoutSizingVertical = "HUG";
  }
  btn.appendChild(label(text, { style: "Semi Bold", size: opts.size ?? 15, color: dark ? C.deep : C.pale }));
  return btn;
}

function secondaryButton(text, opts = {}) {
  const dark = opts.dark ?? false;
  const state = opts.state ?? "default";
  const btn = hStack(opts.name ?? `Secondary Button ${text}`, {
    px: opts.px ?? 20, py: opts.py ?? 12, radius: 10,
    fill: dark ? (state === "hover" ? C.teal : C.deep) : (state === "hover" ? C.tint : C.pale),
    fillOpacity: dark && state === "hover" ? 0.25 : 1,
    stroke: dark ? (state === "focus" ? C.pale : C.mist) : (state === "default" ? C.teal : C.deep),
    strokeWeight: state === "focus" ? 2.5 : 1.5,
    align: "CENTER", justify: "CENTER",
  });
  btn.appendChild(label(text, { style: "Semi Bold", size: opts.size ?? 15, color: dark ? C.pale : C.deep }));
  return btn;
}

function chip(text, opts = {}) {
  const dark = opts.dark ?? false;
  const state = opts.state ?? "default";
  let fill = dark ? C.deep : C.pale, fillOp = 1, stroke = dark ? C.mist : C.teal, sw = 1.5;
  let txtColor = dark ? C.pale : C.deep, style = "Medium";
  if (state === "selected") {
    fill = dark ? C.tint : C.deep; stroke = null; txtColor = dark ? C.deep : C.pale; style = "Semi Bold";
  } else if (state === "hover") {
    fill = dark ? C.teal : C.tint; fillOp = dark ? 0.22 : 1; stroke = dark ? C.tint : C.deep;
  } else if (state === "focus") {
    stroke = dark ? C.pale : C.deep; sw = 2.5;
  }
  const c = hStack(`Chip ${text}`, {
    px: opts.px ?? 16, py: opts.py ?? 9, radius: 999,
    fill, fillOpacity: fillOp, stroke, strokeWeight: sw, align: "CENTER", justify: "CENTER",
  });
  c.appendChild(label(text, { style, size: opts.size ?? 14, color: txtColor }));
  return c;
}

function themeToggleButton(opts = {}) {
  const dark = opts.dark ?? false;
  const state = opts.state ?? "default";
  const btn = hStack("Theme Toggle", {
    w: 38, h: 38, radius: 10,
    fill: dark ? (state === "hover" ? C.teal : C.deep) : (state === "hover" ? C.tint : C.pale),
    fillOpacity: dark && state === "hover" ? 0.24 : 1,
    stroke: dark ? (state === "focus" ? C.pale : C.mist) : (state === "default" ? C.mist : C.deep),
    strokeWeight: state === "focus" ? 2.5 : 1.5,
    align: "CENTER", justify: "CENTER",
  });
  btn.appendChild(dark ? sunIcon(C.pale) : moonIcon(C.deep));
  return btn;
}

function inputField(parent, fieldLabel, valueText, width, opts = {}) {
  const dark = opts.dark ?? false;
  const state = opts.state ?? "default";
  const multiline = opts.multiline ?? false;
  const wrap = vStack(`Field ${fieldLabel}`, { gap: 8, w: width });
  wrap.appendChild(label(fieldLabel, { style: "Semi Bold", size: 14, color: dark ? C.pale : C.deep }));
  const box = hStack("Input Box", {
    w: width, h: multiline ? (opts.h ?? 96) : 46, px: 14, py: multiline ? 12 : 10, radius: 10,
    fill: dark ? C.deep : C.pale,
    stroke: dark
      ? (state === "focus" ? C.pale : (state === "filled" ? C.mist : C.teal))
      : (state === "focus" ? C.deep : (state === "hover" || state === "filled" ? C.teal : C.mist)),
    strokeWeight: state === "focus" ? 2.5 : 1.5,
    align: multiline ? "MIN" : "CENTER",
  });
  para(box, valueText, width - 28, {
    size: 14, lh: 20, style: state === "filled" ? "Medium" : "Regular",
    color: dark ? (state === "default" ? C.tint : C.pale) : C.deep,
  });
  wrap.appendChild(box);
  parent.appendChild(wrap);
  return wrap;
}

function edgeBorder(node, side, color = C.mist) {
  node.strokes = solid(color);
  node.strokeWeight = 1;
  node.strokeTopWeight = side === "top" ? 1 : 0;
  node.strokeBottomWeight = side === "bottom" ? 1 : 0;
  node.strokeLeftWeight = 0;
  node.strokeRightWeight = 0;
}

function desktopNav(activeLink = "") {
  const bar = hStack("Desktop Nav", { w: 1440, h: 76, px: 120, fill: C.pale, align: "CENTER", justify: "SPACE_BETWEEN" });
  edgeBorder(bar, "bottom");
  bar.appendChild(label("Saltmere Journeys", { style: "Bold", size: 18, color: C.deep, ls: -0.3 }));
  const navLinks = hStack("Nav Links", { gap: 32, align: "CENTER" });
  for (const item of ["Journeys", "How it works", "Contact"]) {
    navLinks.appendChild(label(item, { style: activeLink === item ? "Semi Bold" : "Medium", size: 15, color: C.deep, underline: activeLink === item }));
  }
  bar.appendChild(navLinks);
  const right = hStack("Nav Actions", { gap: 14, align: "CENTER" });
  right.appendChild(themeToggleButton());
  right.appendChild(primaryButton("Plan my trip", { px: 18, py: 10, size: 14 }));
  bar.appendChild(right);
  return bar;
}

function mobileNav(rightMode = "menu") {
  const bar = hStack("Mobile Nav", { w: 390, h: 64, px: 20, fill: C.pale, align: "CENTER", justify: "SPACE_BETWEEN" });
  edgeBorder(bar, "bottom");
  bar.appendChild(label("Saltmere Journeys", { style: "Bold", size: 16, color: C.deep, ls: -0.2 }));
  const right = hStack("Mobile Actions", { gap: 10, align: "CENTER" });
  right.appendChild(themeToggleButton());
  if (rightMode === "menu") {
    const mBtn = hStack("Menu Button", { w: 38, h: 38, radius: 10, fill: C.pale, stroke: C.mist, strokeWeight: 1.5, align: "CENTER", justify: "CENTER" });
    mBtn.appendChild(menuIcon(C.deep));
    right.appendChild(mBtn);
  } else {
    right.appendChild(label("Home", { style: "Medium", size: 14, color: C.deep, underline: true }));
  }
  bar.appendChild(right);
  return bar;
}

function desktopFooter() {
  const foot = hStack("Desktop Footer", { w: 1440, px: 120, py: 40, fill: C.pale, align: "CENTER", justify: "SPACE_BETWEEN" });
  edgeBorder(foot, "top");
  const left = vStack("Footer Brand", { gap: 6 });
  left.appendChild(label("Saltmere Journeys", { style: "Bold", size: 16, color: C.deep }));
  left.appendChild(label("Small-group coastal walks, island weeks and highland treks.", { size: 14, color: C.deep }));
  foot.appendChild(left);
  const links = hStack("Footer Links", { gap: 28, align: "CENTER" });
  for (const l of ["Journeys", "Plan a trip", "Contact"]) links.appendChild(label(l, { style: "Medium", size: 14, color: C.deep, underline: true }));
  foot.appendChild(links);
  return foot;
}

function mobileFooter() {
  const foot = vStack("Mobile Footer", { w: 390, px: 20, py: 32, gap: 14, fill: C.pale });
  edgeBorder(foot, "top");
  foot.appendChild(label("Saltmere Journeys", { style: "Bold", size: 16, color: C.deep }));
  para(foot, "Small-group coastal walks, island weeks and highland treks.", 350, { size: 14, lh: 21 });
  const links = hStack("Mobile Footer Links", { gap: 20 });
  for (const l of ["Journeys", "Plan a trip", "Contact"]) links.appendChild(label(l, { style: "Medium", size: 14, color: C.deep, underline: true }));
  foot.appendChild(links);
  return foot;
}

const journeysData = [
  { slot: "img-journey-coast", title: "West Headland Ridge Walk", diff: "Moderate", desc: "Follow grassy cliff paths above turquoise bays with early ridge starts and calm harbour evenings." },
  { slot: "img-journey-family", title: "Tidepool Island Week", diff: "Easy", desc: "Clear shallow coves, short coastal rambles and flexible days shaped for families travelling with children." },
  { slot: "img-journey-trek", title: "North Pine & Crag Traverse", diff: "Challenging", desc: "Climb steady pine forest trails onto open highland ridges with bag transfers arranged between mountain inns." },
];

const stepsData = [
  { n: "01", title: "Tell us how you like to travel", body: "Share the kind of trip you are looking for, rough timing, group size and the walking pace that feels right." },
  { n: "02", title: "We shape a clear route", body: "A trip planner replies with a day-by-day outline, guesthouse notes and practical options to talk over." },
  { n: "03", title: "Travel with everything in place", body: "Meet your guide on arrival while luggage transfers, harbour ferries and daily logistics run quietly behind the scenes." },
];

const galleryData = [
  { slot: "img-dest-harbour", cap: "Early light in the harbour village" },
  { slot: "img-gallery-picnic", cap: "Midday pause overlooking the sea" },
  { slot: "img-gallery-guide", cap: "Route map and morning briefing" },
  { slot: "img-stay", cap: "Simple whitewashed rooms by the water" },
];

// 1. HOME — DESKTOP 1440
const homeDesktop = vStack("Home - Desktop 1440", { w: 1440, fill: C.pale });
homeDesktop.x = 0; homeDesktop.y = 0;
page.appendChild(homeDesktop);
homeDesktop.appendChild(desktopNav(""));

const hdHero = hStack("Hero Section", { w: 1440, px: 120, py: 64, gap: 60, align: "CENTER", fill: C.pale });
const hdHeroText = vStack("Hero Copy", { w: 540, gap: 22 });
para(hdHeroText, "Stand on the ridge while the valley is still in cloud.", 540, { style: "Bold", size: 46, lh: 54, ls: -0.8 });
para(hdHeroText, "Small-group coastal walks, family island weeks and highland treks led by local guides who take care of the route, the stays and the quiet details.", 520, { size: 18, lh: 28 });
const hdHeroActions = hStack("Hero Actions", { gap: 24, align: "CENTER", pt: 6 });
hdHeroActions.appendChild(primaryButton("Plan my trip"));
hdHeroActions.appendChild(label("Explore journeys", { style: "Semi Bold", size: 15, color: C.deep, underline: true }));
hdHeroText.appendChild(hdHeroActions);
hdHero.appendChild(hdHeroText);
imageSlot(hdHero, "Home - Desktop 1440", "img-hero", 600, 440, { radius: 16, fill: C.tint });
homeDesktop.appendChild(hdHero);

const hdJourneys = vStack("Journeys Section", { w: 1440, px: 120, py: 68, gap: 36, fill: C.pale });
const hdJHead = vStack("Journeys Header", { w: 720, gap: 10 });
para(hdJHead, "Journeys we run", 720, { style: "Bold", size: 30, lh: 38, ls: -0.4 });
para(hdJHead, "Unhurried routes shaped for curious walkers and families, staying in welcoming small guesthouses along the way.", 680, { size: 16, lh: 26 });
hdJourneys.appendChild(hdJHead);

const hdGrid = hStack("Journey Cards Row", { w: 1200, gap: 36, align: "MIN" });
for (const j of journeysData) {
  const col = vStack(`Journey ${j.title}`, { w: 376, gap: 14 });
  imageSlot(col, "Home - Desktop 1440", j.slot, 376, 248, { radius: 12, fill: C.tint });
  const metaRow = hStack("Journey Meta", { gap: 12, align: "CENTER" });
  metaRow.appendChild(chip(j.diff, { px: 12, py: 5, size: 12 }));
  metaRow.appendChild(label("Ask for dates", { style: "Medium", size: 13, color: C.deep }));
  col.appendChild(metaRow);
  para(col, j.title, 376, { style: "Semi Bold", size: 20, lh: 26 });
  para(col, j.desc, 376, { size: 15, lh: 24 });
  col.appendChild(label("View journey", { style: "Semi Bold", size: 14, color: C.deep, underline: true }));
  hdGrid.appendChild(col);
}
hdJourneys.appendChild(hdGrid);
homeDesktop.appendChild(hdJourneys);

const hdHow = vStack("How Planning Works Band", { w: 1440, px: 120, py: 68, gap: 36, fill: C.tint });
para(hdHow, "How planning works", 720, { style: "Bold", size: 30, lh: 38, ls: -0.4 });
const hdSteps = hStack("Planning Steps Row", { w: 1200, gap: 48, align: "MIN" });
for (const s of stepsData) {
  const st = vStack(`Step ${s.n}`, { w: 368, gap: 12 });
  st.appendChild(label(s.n, { style: "Bold", size: 15, color: C.deep }));
  divider(st, 368, C.teal);
  para(st, s.title, 368, { style: "Semi Bold", size: 19, lh: 26 });
  para(st, s.body, 368, { size: 15, lh: 24 });
  hdSteps.appendChild(st);
}
hdHow.appendChild(hdSteps);
homeDesktop.appendChild(hdHow);

const hdGallery = vStack("Gallery Strip", { w: 1440, px: 120, py: 68, gap: 28, fill: C.pale });
const hdGHead = vStack("Gallery Header", { w: 720, gap: 8 });
para(hdGHead, "Along the way", 720, { style: "Bold", size: 28, lh: 36, ls: -0.3 });
para(hdGHead, "Quiet harbour mornings, coastal picnics, trailhead briefings and light-filled rooms by the water.", 680, { size: 16, lh: 25 });
hdGallery.appendChild(hdGHead);
const hdGRow = hStack("Gallery Photos Row", { w: 1200, gap: 24, align: "MIN" });
for (const g of galleryData) {
  const item = vStack(`Gallery ${g.slot}`, { w: 282, gap: 10 });
  imageSlot(item, "Home - Desktop 1440", g.slot, 282, 204, { radius: 12, fill: C.tint });
  para(item, g.cap, 282, { style: "Medium", size: 14, lh: 20 });
  hdGRow.appendChild(item);
}
hdGallery.appendChild(hdGRow);
homeDesktop.appendChild(hdGallery);
homeDesktop.appendChild(desktopFooter());

// 2. JOURNEY PAGE — DESKTOP 1440
const journeyDesktop = vStack("Journey Page - Desktop 1440", { w: 1440, fill: C.pale });
journeyDesktop.x = 1560; journeyDesktop.y = 0;
page.appendChild(journeyDesktop);
journeyDesktop.appendChild(desktopNav("Journeys"));

const jpHero = hStack("Journey Hero", { w: 1440, px: 120, py: 56, gap: 60, align: "CENTER", fill: C.pale });
const jpHeroLeft = vStack("Journey Intro", { w: 540, gap: 18 });
jpHeroLeft.appendChild(label("← All journeys", { style: "Medium", size: 14, color: C.deep, underline: true }));
para(jpHeroLeft, "West Headland Ridge Walk", 540, { style: "Bold", size: 40, lh: 48, ls: -0.6 });
para(jpHeroLeft, "Route: Saltmere Harbour to North Headland via East Cove", 540, { style: "Semi Bold", size: 15, lh: 22 });
const diffBlock = hStack("Difficulty Row", { gap: 10, align: "CENTER" });
diffBlock.appendChild(label("Difficulty:", { style: "Semi Bold", size: 14, color: C.deep }));
diffBlock.appendChild(chip("Easy", { px: 14, py: 6, size: 13 }));
diffBlock.appendChild(chip("Moderate", { px: 14, py: 6, size: 13, state: "selected" }));
diffBlock.appendChild(chip("Challenging", { px: 14, py: 6, size: 13 }));
jpHeroLeft.appendChild(diffBlock);
para(jpHeroLeft, "An unhurried coastal walking route along grassy headland ridges, staying in stone harbour cottages and finishing each afternoon beside clear bays.", 520, { size: 16, lh: 26 });
const jpCtaRow = hStack("Journey Hero Actions", { gap: 20, align: "CENTER", pt: 6 });
jpCtaRow.appendChild(primaryButton("Enquire about this journey"));
jpCtaRow.appendChild(label("Ask for dates", { style: "Semi Bold", size: 15, color: C.deep }));
jpHeroLeft.appendChild(jpCtaRow);
jpHero.appendChild(jpHeroLeft);
imageSlot(jpHero, "Journey Page - Desktop 1440", "img-journey-coast", 600, 420, { radius: 16, fill: C.tint });
journeyDesktop.appendChild(jpHero);

const jpBody = hStack("Itinerary and Packing", { w: 1440, px: 120, py: 56, gap: 64, align: "MIN", fill: C.pale });
const jpItin = vStack("Itinerary Column", { w: 716, gap: 28 });
para(jpItin, "Day-by-day itinerary", 716, { style: "Bold", size: 28, lh: 36, ls: -0.3 });
const days = [
  { day: "Day 1", title: "Harbour arrival and headland warm-up", body: "Meet your guide at the harbour cottages in the afternoon for a gentle coastal loop out to the stone breakwater, followed by a relaxed map briefing over supper." },
  { day: "Day 2", title: "Sunrise ridge walk above the valley", body: "Set out early onto the grassy headland ridge while low cloud still fills the valley below. Pause on flat sea rocks for a picnic lunch before descending into East Cove." },
  { day: "Day 3", title: "Lower cliff path and harbour departure", body: "Follow the sheltered lower cliff path back towards the village with time for a morning swim or unhurried coffee beside the fishing boats before heading onward." },
];
for (let i = 0; i < days.length; i++) {
  const d = days[i];
  const row = hStack(`Itinerary ${d.day}`, { w: 716, gap: 28, align: "MIN" });
  const dayCol = vStack("Day Label", { w: 84 });
  dayCol.appendChild(label(d.day, { style: "Bold", size: 16, color: C.deep }));
  row.appendChild(dayCol);
  const descCol = vStack("Day Copy", { w: 604, gap: 8 });
  para(descCol, d.title, 604, { style: "Semi Bold", size: 18, lh: 25 });
  para(descCol, d.body, 604, { size: 15, lh: 24 });
  row.appendChild(descCol);
  jpItin.appendChild(row);
  if (i < days.length - 1) divider(jpItin, 716, C.mist);
}
jpBody.appendChild(jpItin);

const jpPack = vStack("What to Pack Panel", { w: 420, p: 32, gap: 18, fill: C.tint, radius: 16 });
para(jpPack, "What to pack", 356, { style: "Bold", size: 22, lh: 28 });
const packList = vStack("Pack List", { w: 356, gap: 12 });
for (const item of [
  "Worn-in walking boots with good grip on grass and stone",
  "Light waterproof jacket for open ridge breezes",
  "Warm mid-layer for early morning starts",
  "Small daypack, reusable flask and sun hat",
  "Swimwear and a light towel for sheltered cove stops",
]) {
  const li = hStack("Pack Item", { w: 356, gap: 10, align: "MIN" });
  li.appendChild(label("•", { style: "Bold", size: 15, color: C.deep }));
  para(li, item, 336, { size: 15, lh: 22 });
  packList.appendChild(li);
}
jpPack.appendChild(packList);
divider(jpPack, 356, C.teal);
para(jpPack, "Luggage is moved ahead between stays so you only carry a light daypack on the trail.", 356, { style: "Medium", size: 14, lh: 22 });
jpPack.appendChild(primaryButton("Enquire about this journey", { w: 356 }));
jpBody.appendChild(jpPack);
journeyDesktop.appendChild(jpBody);

const jpGallery = vStack("Journey Gallery", { w: 1440, px: 120, py: 48, gap: 24, fill: C.pale });
para(jpGallery, "Scenes from the route", 720, { style: "Bold", size: 24, lh: 32 });
const jpGRow = hStack("Journey Gallery Row", { w: 1200, gap: 24 });
for (const g of galleryData) imageSlot(jpGRow, "Journey Page - Desktop 1440", g.slot, 282, 196, { radius: 12, fill: C.tint });
jpGallery.appendChild(jpGRow);
journeyDesktop.appendChild(jpGallery);

const jpBottom = hStack("Journey Enquiry Strip", { w: 1440, px: 120, py: 52, fill: C.tint, align: "CENTER", justify: "SPACE_BETWEEN" });
const jpBText = vStack("Enquiry Text", { w: 720, gap: 8 });
para(jpBText, "Thinking about this walk?", 720, { style: "Bold", size: 26, lh: 34 });
para(jpBText, "Share your preferred group size and rough timing. Ask for dates anytime — we will reply with a clear outline.", 680, { size: 16, lh: 25 });
jpBottom.appendChild(jpBText);
jpBottom.appendChild(primaryButton("Plan my trip"));
journeyDesktop.appendChild(jpBottom);
journeyDesktop.appendChild(desktopFooter());

// 3. CONTACT — DESKTOP 1440
const contactDesktop = vStack("Contact - Desktop 1440", { w: 1440, fill: C.pale });
contactDesktop.x = 3120; contactDesktop.y = 0;
page.appendChild(contactDesktop);
contactDesktop.appendChild(desktopNav("Contact"));

const ctMain = hStack("Contact Content", { w: 1440, px: 120, py: 68, gap: 80, align: "MIN", fill: C.pale });
const ctNote = vStack("Contact Note", { w: 460, gap: 20 });
para(ctNote, "Get in touch", 460, { style: "Bold", size: 40, lh: 48, ls: -0.6 });
para(ctNote, "Whether you already have a route in mind or are just starting to weigh up a coastal walk or family week, send us a short note about how you like to travel.", 460, { size: 17, lh: 27 });
para(ctNote, "Every enquiry goes straight to the people who plan our routes and walk the paths. You are always welcome to ask for upcoming dates with no obligation.", 460, { size: 15, lh: 24 });
divider(ctNote, 460, C.mist);
para(ctNote, "Helpful details to include", 460, { style: "Semi Bold", size: 16, lh: 22 });
for (const h of [
  "Which journey or coastal region caught your interest",
  "How many travellers might be coming along",
  "Any pace, family or dietary notes you want us to keep in mind",
]) {
  const row = hStack("Hint Row", { w: 460, gap: 10, align: "MIN" });
  row.appendChild(label("•", { style: "Bold", size: 15, color: C.deep }));
  para(row, h, 440, { size: 15, lh: 22 });
  ctNote.appendChild(row);
}
ctMain.appendChild(ctNote);

const ctForm = vStack("Enquiry Form", { w: 660, p: 40, gap: 22, fill: C.tint, radius: 16 });
para(ctForm, "Send an enquiry", 580, { style: "Bold", size: 22, lh: 28 });
const ctRow1 = hStack("Name Email Row", { w: 580, gap: 20 });
inputField(ctRow1, "Your name", "Enter your full name", 280);
inputField(ctRow1, "Email address", "Enter your email address", 280);
ctForm.appendChild(ctRow1);
const ctTopic = vStack("Topic Chips Block", { w: 580, gap: 10 });
ctTopic.appendChild(label("What are you writing about?", { style: "Semi Bold", size: 14, color: C.deep }));
const ctTopicChips = hStack("Topic Chips", { w: 580, gap: 10, wrap: true, counterGap: 10 });
ctTopicChips.appendChild(chip("A listed journey", { state: "selected" }));
ctTopicChips.appendChild(chip("Custom trip"));
ctTopicChips.appendChild(chip("Ask for dates"));
ctTopicChips.appendChild(chip("General question"));
ctTopic.appendChild(ctTopicChips);
ctForm.appendChild(ctTopic);
inputField(ctForm, "Your message", "Tell us a little about the trip you have in mind, rough timing and who is travelling.", 580, { multiline: true, h: 128 });
const ctAction = hStack("Form Submit Row", { w: 580, align: "CENTER", justify: "SPACE_BETWEEN", pt: 4 });
ctAction.appendChild(primaryButton("Send enquiry"));
ctAction.appendChild(label("We reply directly by email.", { size: 14, color: C.deep }));
ctForm.appendChild(ctAction);
ctMain.appendChild(ctForm);
contactDesktop.appendChild(ctMain);
contactDesktop.appendChild(desktopFooter());

// Dynamic Row 2 Y so nothing ever overlaps Row 1
const row2Y = Math.round(Math.max(homeDesktop.height, journeyDesktop.height, contactDesktop.height)) + 140;

// 4. HOME — MOBILE 390
const homeMobile = vStack("Home - Mobile 390", { w: 390, fill: C.pale });
homeMobile.x = 0; homeMobile.y = row2Y;
page.appendChild(homeMobile);
homeMobile.appendChild(mobileNav("menu"));

const hmHero = vStack("Mobile Hero", { w: 390, px: 20, py: 28, gap: 18, fill: C.pale });
para(hmHero, "Stand on the ridge while the valley is still in cloud.", 350, { style: "Bold", size: 32, lh: 38, ls: -0.5 });
para(hmHero, "Small-group coastal walks, island weeks and highland treks led by local guides.", 350, { size: 15, lh: 23 });
hmHero.appendChild(primaryButton("Plan my trip", { w: 350 }));
imageSlot(hmHero, "Home - Mobile 390", "img-hero", 350, 224, { radius: 12, fill: C.tint });
homeMobile.appendChild(hmHero);

const hmJourneys = vStack("Mobile Journeys", { w: 390, px: 20, py: 32, gap: 28, fill: C.pale });
para(hmJourneys, "Journeys we run", 350, { style: "Bold", size: 24, lh: 30 });
for (const j of journeysData) {
  const card = vStack(`Mobile Journey ${j.title}`, { w: 350, gap: 10 });
  imageSlot(card, "Home - Mobile 390", j.slot, 350, 204, { radius: 12, fill: C.tint });
  const mr = hStack("Meta", { gap: 10, align: "CENTER" });
  mr.appendChild(chip(j.diff, { px: 12, py: 4, size: 12 }));
  mr.appendChild(label("Ask for dates", { style: "Medium", size: 13, color: C.deep }));
  card.appendChild(mr);
  para(card, j.title, 350, { style: "Semi Bold", size: 19, lh: 25 });
  para(card, j.desc, 350, { size: 14, lh: 21 });
  card.appendChild(label("View journey", { style: "Semi Bold", size: 14, color: C.deep, underline: true }));
  hmJourneys.appendChild(card);
}
homeMobile.appendChild(hmJourneys);

const hmHow = vStack("Mobile How Planning Works", { w: 390, px: 20, py: 36, gap: 22, fill: C.tint });
para(hmHow, "How planning works", 350, { style: "Bold", size: 24, lh: 30 });
for (const s of stepsData) {
  const st = vStack(`Mobile Step ${s.n}`, { w: 350, gap: 6 });
  st.appendChild(label(`${s.n} — ${s.title}`, { style: "Semi Bold", size: 16, color: C.deep }));
  para(st, s.body, 350, { size: 14, lh: 21 });
  hmHow.appendChild(st);
}
homeMobile.appendChild(hmHow);

const hmGallery = vStack("Mobile Gallery", { w: 390, px: 20, py: 32, gap: 16, fill: C.pale });
para(hmGallery, "Along the way", 350, { style: "Bold", size: 22, lh: 28 });
const gRow1 = hStack("Gallery Row 1", { w: 350, gap: 16 });
imageSlot(gRow1, "Home - Mobile 390", "img-dest-harbour", 167, 124, { radius: 10, fill: C.tint });
imageSlot(gRow1, "Home - Mobile 390", "img-gallery-picnic", 167, 124, { radius: 10, fill: C.tint });
hmGallery.appendChild(gRow1);
const gRow2 = hStack("Gallery Row 2", { w: 350, gap: 16 });
imageSlot(gRow2, "Home - Mobile 390", "img-gallery-guide", 167, 124, { radius: 10, fill: C.tint });
imageSlot(gRow2, "Home - Mobile 390", "img-stay", 167, 124, { radius: 10, fill: C.tint });
hmGallery.appendChild(gRow2);
homeMobile.appendChild(hmGallery);
homeMobile.appendChild(mobileFooter());

// 5. QUOTE FORM (STEP 2 OF 3) — MOBILE 390
const quoteMobile = vStack("Quote Form Step 2 of 3 - Mobile 390", { w: 390, fill: C.pale });
quoteMobile.x = 510; quoteMobile.y = row2Y;
page.appendChild(quoteMobile);
quoteMobile.appendChild(mobileNav("close"));

const qfBody = vStack("Quote Form Body", { w: 390, px: 20, py: 28, gap: 22, fill: C.pale });
const qfProg = vStack("Step Progress", { w: 350, gap: 10 });
const progTop = hStack("Step Header", { w: 350, justify: "SPACE_BETWEEN", align: "CENTER" });
progTop.appendChild(label("Step 2 of 3", { style: "Bold", size: 14, color: C.deep }));
progTop.appendChild(label("Trip details & contact", { style: "Medium", size: 13, color: C.deep }));
qfProg.appendChild(progTop);
const progBar = hStack("Progress Bar", { w: 350, gap: 8 });
for (let s = 0; s < 3; s++) {
  const seg = figma.createRectangle();
  seg.name = `Step Segment ${s + 1}`;
  seg.resize(111, 6);
  seg.cornerRadius = 999;
  seg.fills = solid(s < 2 ? C.deep : C.tint);
  progBar.appendChild(seg);
}
qfProg.appendChild(progBar);
para(qfProg, "Tell us about your trip", 350, { style: "Bold", size: 26, lh: 32, ls: -0.3 });
para(qfProg, "Choose the options that fit best. We will put together a tailored route outline.", 350, { size: 14, lh: 21 });
qfBody.appendChild(qfProg);

const ttBlock = vStack("Trip Type", { w: 350, gap: 10 });
ttBlock.appendChild(label("Trip type", { style: "Semi Bold", size: 14, color: C.deep }));
const ttChips = hStack("Trip Type Chips", { w: 350, gap: 8, wrap: true, counterGap: 8 });
ttChips.appendChild(chip("Holiday package"));
ttChips.appendChild(chip("Tour", { state: "selected" }));
ttChips.appendChild(chip("Custom trip"));
ttBlock.appendChild(ttChips);
qfBody.appendChild(ttBlock);

const destBlock = vStack("Destination", { w: 350, gap: 10 });
destBlock.appendChild(label("Destination", { style: "Semi Bold", size: 14, color: C.deep }));
const destChips = hStack("Destination Chips", { w: 350, gap: 8, wrap: true, counterGap: 8 });
destChips.appendChild(chip("Coastal Headlands", { state: "selected" }));
destChips.appendChild(chip("Tidepool Islands"));
destChips.appendChild(chip("Northern Highlands"));
destChips.appendChild(chip("Open to suggestions"));
destBlock.appendChild(destChips);
qfBody.appendChild(destBlock);

inputField(qfBody, "Travel dates", "Flexible — ask for upcoming dates", 350, { state: "filled" });

const stepBlock = vStack("Travellers Stepper Block", { w: 350, gap: 10 });
stepBlock.appendChild(label("Number of travellers", { style: "Semi Bold", size: 14, color: C.deep }));
const stepper = hStack("Travellers Stepper", { w: 350, h: 52, px: 8, radius: 12, fill: C.tint, stroke: C.mist, strokeWeight: 1.5, align: "CENTER", justify: "SPACE_BETWEEN" });
const minusBtn = hStack("Stepper Decrease", { w: 38, h: 38, radius: 8, fill: C.pale, stroke: C.deep, strokeWeight: 1.5, align: "CENTER", justify: "CENTER" });
minusBtn.appendChild(label("−", { style: "Bold", size: 18, color: C.deep }));
stepper.appendChild(minusBtn);
stepper.appendChild(label("2 travellers", { style: "Semi Bold", size: 15, color: C.deep }));
const plusBtn = hStack("Stepper Increase", { w: 38, h: 38, radius: 8, fill: C.deep, align: "CENTER", justify: "CENTER" });
plusBtn.appendChild(label("+", { style: "Bold", size: 18, color: C.pale }));
stepper.appendChild(plusBtn);
stepBlock.appendChild(stepper);
qfBody.appendChild(stepBlock);

const styleBlock = vStack("Travel Style", { w: 350, gap: 10 });
styleBlock.appendChild(label("Travel style", { style: "Semi Bold", size: 14, color: C.deep }));
const styleChips = hStack("Travel Style Chips", { w: 350, gap: 8, wrap: true, counterGap: 8 });
styleChips.appendChild(chip("Unhurried walking", { state: "selected" }));
styleChips.appendChild(chip("Family friendly"));
styleChips.appendChild(chip("Guided ridge hikes", { state: "selected" }));
styleChips.appendChild(chip("Quiet coastal stays"));
styleBlock.appendChild(styleChips);
qfBody.appendChild(styleBlock);

inputField(qfBody, "Special requests", "Dietary needs, room preferences or walking pace notes", 350, { multiline: true, h: 84 });
divider(qfBody, 350, C.mist);
para(qfBody, "Contact details", 350, { style: "Semi Bold", size: 18, lh: 24 });
inputField(qfBody, "Your name", "Enter your full name", 350);
inputField(qfBody, "Email address", "Enter your email address", 350);

const qfActions = vStack("Quote Form Actions", { w: 350, gap: 14, pt: 6, align: "CENTER" });
qfActions.appendChild(primaryButton("Continue to review", { w: 350 }));
qfActions.appendChild(label("← Back to step 1", { style: "Medium", size: 14, color: C.deep, underline: true }));
qfBody.appendChild(qfActions);
quoteMobile.appendChild(qfBody);

// 6. CONFIRMATION — MOBILE 390
const confirmMobile = vStack("Confirmation - Mobile 390", { w: 390, fill: C.pale });
confirmMobile.x = 1020; confirmMobile.y = row2Y;
page.appendChild(confirmMobile);
confirmMobile.appendChild(mobileNav("close"));

const cfWrap = vStack("Confirmation Body", { w: 390, px: 20, py: 40, gap: 24, fill: C.pale });
const cfCard = vStack("Thank You Card", { w: 350, p: 28, gap: 18, fill: C.tint, radius: 16 });
const checkCircle = hStack("Check Badge", { w: 48, h: 48, radius: 999, fill: C.deep, align: "CENTER", justify: "CENTER" });
checkCircle.appendChild(checkIcon(C.pale));
cfCard.appendChild(checkCircle);
para(cfCard, "Your trip request has been received.", 294, { style: "Bold", size: 24, lh: 31, ls: -0.3 });
para(cfCard, "Thank you for sharing your plans with Saltmere Journeys. One of our planners has your notes and will look through your preferred routes.", 294, { size: 15, lh: 23 });
divider(cfCard, 294, C.teal);
para(cfCard, "What happens next", 294, { style: "Semi Bold", size: 16, lh: 22 });
const nextList = vStack("Next Steps List", { w: 294, gap: 10 });
for (const ns of [
  "1. We review your route preferences, group size and walking pace.",
  "2. We send a tailored day-by-day outline along with available dates.",
  "3. You tell us what to adjust before anything is booked.",
]) para(nextList, ns, 294, { size: 14, lh: 21 });
cfCard.appendChild(nextList);
const cfBtns = vStack("Confirmation Actions", { w: 294, gap: 14, pt: 8, align: "CENTER" });
cfBtns.appendChild(primaryButton("Return to home", { w: 294 }));
cfBtns.appendChild(label("Browse journeys", { style: "Semi Bold", size: 14, color: C.deep, underline: true }));
cfCard.appendChild(cfBtns);
cfWrap.appendChild(cfCard);
confirmMobile.appendChild(cfWrap);
confirmMobile.appendChild(mobileFooter());

// 7. INTERACTIVE STATES & DARK THEME STRIP
const statesFrame = vStack("Interactive States & Themes", { w: 1440, fill: C.pale });
statesFrame.x = 1560; statesFrame.y = row2Y;
page.appendChild(statesFrame);

function buildStateBand(isDark) {
  const bg = isDark ? C.deep : C.pale;
  const textCol = isDark ? C.pale : C.deep;
  const mutedCol = isDark ? C.tint : C.deep;
  const band = vStack(isDark ? "Dark Theme States" : "Light Theme States", { w: 1440, px: 64, py: 44, gap: 28, fill: bg });

  const header = hStack("Theme Header", { w: 1312, align: "CENTER", justify: "SPACE_BETWEEN" });
  const hLeft = vStack("Title", { gap: 4 });
  hLeft.appendChild(label(isDark ? "Dark theme — interactive states" : "Light theme — interactive states", { style: "Bold", size: 22, color: textCol }));
  hLeft.appendChild(label("Palette: sea-glass (#F2FFF9  #C7F2E3  #8FD9C4  #5BA7A0  #2F5D62)", { style: "Medium", size: 13, color: mutedCol }));
  header.appendChild(hLeft);
  const swatches = hStack("Palette Swatches", { gap: 8, align: "CENTER" });
  for (const hexVal of [C.pale, C.tint, C.mist, C.teal, C.deep]) {
    const sw = figma.createRectangle();
    sw.name = `Swatch ${hexVal}`;
    sw.resize(28, 28);
    sw.cornerRadius = 6;
    sw.fills = solid(hexVal);
    sw.strokes = solid(isDark ? C.pale : C.deep, 0.35);
    sw.strokeWeight = 1;
    swatches.appendChild(sw);
  }
  header.appendChild(swatches);
  band.appendChild(header);

  const cols = hStack("States Columns", { w: 1312, gap: 36, align: "MIN" });

  const colBtn = vStack("Buttons States", { w: 220, gap: 12 });
  colBtn.appendChild(label("Buttons", { style: "Semi Bold", size: 14, color: textCol }));
  colBtn.appendChild(primaryButton("Default", { dark: isDark, state: "default", px: 18, py: 10, size: 14 }));
  colBtn.appendChild(primaryButton("Hover", { dark: isDark, state: "hover", px: 18, py: 10, size: 14 }));
  colBtn.appendChild(primaryButton("Focus", { dark: isDark, state: "focus", px: 18, py: 10, size: 14 }));
  colBtn.appendChild(secondaryButton("Secondary hover", { dark: isDark, state: "hover", px: 16, py: 9, size: 14 }));
  cols.appendChild(colBtn);

  const colChip = vStack("Chips States", { w: 220, gap: 12 });
  colChip.appendChild(label("Chips", { style: "Semi Bold", size: 14, color: textCol }));
  colChip.appendChild(chip("Default chip", { dark: isDark, state: "default" }));
  colChip.appendChild(chip("Hover chip", { dark: isDark, state: "hover" }));
  colChip.appendChild(chip("Focus chip", { dark: isDark, state: "focus" }));
  colChip.appendChild(chip("Selected chip", { dark: isDark, state: "selected" }));
  cols.appendChild(colChip);

  const colLink = vStack("Links States", { w: 200, gap: 14 });
  colLink.appendChild(label("Links", { style: "Semi Bold", size: 14, color: textCol }));
  colLink.appendChild(label("Default link", { style: "Medium", size: 15, color: mutedCol, underline: true }));
  const linkHover = hStack("Link Hover", { px: 8, py: 4, radius: 6, fill: isDark ? C.teal : C.tint, fillOpacity: isDark ? 0.25 : 1 });
  linkHover.appendChild(label("Hover link", { style: "Semi Bold", size: 15, color: textCol, underline: true }));
  colLink.appendChild(linkHover);
  const linkFocus = hStack("Link Focus", { px: 8, py: 4, radius: 6, stroke: isDark ? C.pale : C.deep, strokeWeight: 2 });
  linkFocus.appendChild(label("Focus link", { style: "Semi Bold", size: 15, color: textCol, underline: true }));
  colLink.appendChild(linkFocus);
  cols.appendChild(colLink);

  const colIn = vStack("Inputs States", { w: 280, gap: 12 });
  colIn.appendChild(label("Inputs", { style: "Semi Bold", size: 14, color: textCol }));
  inputField(colIn, "Default input", "Preferred region", 270, { dark: isDark, state: "default" });
  inputField(colIn, "Focus input", "Coastal Headlands", 270, { dark: isDark, state: "focus" });
  cols.appendChild(colIn);

  const colToggle = vStack("Theme Toggle States", { w: 240, gap: 14 });
  colToggle.appendChild(label("Theme toggle", { style: "Semi Bold", size: 14, color: textCol }));
  const tRow = hStack("Toggle Row", { gap: 16, align: "CENTER" });
  for (const st of ["default", "hover", "focus"]) {
    const item = vStack(`Toggle ${st}`, { gap: 6, align: "CENTER" });
    item.appendChild(themeToggleButton({ dark: isDark, state: st }));
    item.appendChild(label(st[0].toUpperCase() + st.slice(1), { size: 12, color: mutedCol }));
    tRow.appendChild(item);
  }
  colToggle.appendChild(tRow);
  para(colToggle, "Single sun or moon icon button in the navigation bar.", 240, { size: 13, lh: 19, color: mutedCol });
  cols.appendChild(colToggle);

  band.appendChild(cols);
  return band;
}

statesFrame.appendChild(buildStateBand(false));
statesFrame.appendChild(buildStateBand(true));

for (const f of [homeDesktop, journeyDesktop, contactDesktop, homeMobile, quoteMobile, confirmMobile, statesFrame]) {
  frames[f.name] = { id: f.id, width: Math.round(f.width), height: Math.round(f.height), x: Math.round(f.x), y: Math.round(f.y) };
}

return { pageId: page.id, pageName: page.name, variableCollectionId: varCollectionId, frames, imageSlots };
