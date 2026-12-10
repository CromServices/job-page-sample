// Coastline Escapes Travel — Catalogue Gap Travel/Tours Showcase Wireframe (Rebuild)
// Palette: sea-glass (#F2FFF9 #C7F2E3 #8FD9C4 #5BA7A0 #2F5D62)
// Font: Inter only (Regular, Medium, Semi Bold, Bold)

const page = figma.root.children[0];
await figma.setCurrentPageAsync(page);
page.name = "Coastline Escapes Travel";
for (const child of [...page.children]) {
  child.remove();
}

await Promise.all([
  figma.loadFontAsync({ family: "Inter", style: "Regular" }),
  figma.loadFontAsync({ family: "Inter", style: "Medium" }),
  figma.loadFontAsync({ family: "Inter", style: "Semi Bold" }),
  figma.loadFontAsync({ family: "Inter", style: "Bold" }),
]);

function hex(h) {
  const s = h.replace("#", "");
  return {
    r: parseInt(s.slice(0, 2), 16) / 255,
    g: parseInt(s.slice(2, 4), 16) / 255,
    b: parseInt(s.slice(4, 6), 16) / 255,
  };
}

function solid(h, opacity = 1) {
  return opacity < 1
    ? [{ type: "SOLID", color: hex(h), opacity }]
    : [{ type: "SOLID", color: hex(h) }];
}

function softGradient(topHex, bottomHex) {
  const c1 = hex(topHex);
  const c2 = hex(bottomHex);
  return [
    {
      type: "GRADIENT_LINEAR",
      gradientTransform: [
        [0.18, 0.98, 0],
        [-0.98, 0.18, 1],
      ],
      gradientStops: [
        { position: 0, color: { r: c1.r, g: c1.g, b: c1.b, a: 1 } },
        { position: 1, color: { r: c2.r, g: c2.g, b: c2.b, a: 1 } },
      ],
    },
  ];
}

const C = {
  pale: "#F2FFF9",
  tint: "#C7F2E3",
  mist: "#8FD9C4",
  teal: "#5BA7A0",
  deep: "#2F5D62",
};

// Theme variable collection (Sea-Glass Light & Dark modes)
let varCollectionId = null;
try {
  const existingCols = await figma.variables.getLocalVariableCollectionsAsync();
  let themeCol = existingCols.find((c) => c.name === "Sea-Glass Theme");
  if (themeCol) {
    varCollectionId = themeCol.id;
  } else {
    themeCol = figma.variables.createVariableCollection("Sea-Glass Theme");
    varCollectionId = themeCol.id;
    const lightModeId = themeCol.modes[0].modeId;
    themeCol.renameMode(lightModeId, "Light");
    let darkModeId = null;
    try {
      darkModeId = themeCol.addMode("Dark");
    } catch (_) {}
    const addVar = (name, lHex, dHex, scopes) => {
      const v = figma.variables.createVariable(name, themeCol, "COLOR");
      v.scopes = scopes;
      const lc = hex(lHex);
      const dc = hex(dHex);
      v.setValueForMode(lightModeId, { r: lc.r, g: lc.g, b: lc.b, a: 1 });
      if (darkModeId) {
        v.setValueForMode(darkModeId, { r: dc.r, g: dc.g, b: dc.b, a: 1 });
      }
    };
    addVar("bg/ground", C.pale, C.deep, ["FRAME_FILL"]);
    addVar("bg/band", C.tint, C.deep, ["FRAME_FILL"]);
    addVar("border/subtle", C.mist, C.teal, ["STROKE_COLOR"]);
    addVar("border/accent", C.teal, C.mist, ["STROKE_COLOR"]);
    addVar("text/primary", C.deep, C.pale, ["TEXT_FILL"]);
    addVar("text/secondary", C.deep, C.tint, ["TEXT_FILL"]);
    addVar("action/fill", C.deep, C.tint, ["FRAME_FILL", "SHAPE_FILL"]);
    addVar("action/text", C.pale, C.deep, ["TEXT_FILL"]);
  }
} catch (_) {}

const imageSlots = [];
const frames = {};

function stack(dir, name, opts = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  f.itemSpacing = opts.gap ?? 0;
  f.paddingTop = opts.pt ?? opts.py ?? opts.p ?? 0;
  f.paddingBottom = opts.pb ?? opts.py ?? opts.p ?? 0;
  f.paddingLeft = opts.pl ?? opts.px ?? opts.p ?? 0;
  f.paddingRight = opts.pr ?? opts.px ?? opts.p ?? 0;
  f.fills = opts.fill ? solid(opts.fill, opts.fillOpacity ?? 1) : [];
  f.clipsContent = opts.clip ?? false;
  if (opts.stroke) {
    f.strokes = solid(opts.stroke, opts.strokeOpacity ?? 1);
    f.strokeWeight = opts.strokeWeight ?? 1;
    if (opts.strokeAlign) f.strokeAlign = opts.strokeAlign;
  }
  if (opts.radius !== undefined) f.cornerRadius = opts.radius;
  if (opts.align) f.counterAxisAlignItems = opts.align;
  if (opts.justify) f.primaryAxisAlignItems = opts.justify;
  if (opts.wrap) {
    f.layoutWrap = "WRAP";
    f.counterAxisSpacing = opts.counterGap ?? opts.gap ?? 8;
  }
  if (opts.w !== undefined && opts.h !== undefined) {
    f.resize(opts.w, opts.h);
    f.layoutSizingHorizontal = "FIXED";
    f.layoutSizingVertical = "FIXED";
  } else if (opts.w !== undefined) {
    f.resize(opts.w, 40);
    f.layoutSizingHorizontal = "FIXED";
    f.layoutSizingVertical = "HUG";
  } else if (opts.h !== undefined) {
    f.resize(40, opts.h);
    f.layoutSizingHorizontal = "HUG";
    f.layoutSizingVertical = "FIXED";
  } else {
    f.layoutSizingHorizontal = "HUG";
    f.layoutSizingVertical = "HUG";
  }
  return f;
}

const vStack = (n, o) => stack("VERTICAL", n, o);
const hStack = (n, o) => stack("HORIZONTAL", n, o);

// Single-line label: always sets textAutoResize = "WIDTH_AND_HEIGHT"
function makeLabel(str, opts = {}) {
  const t = figma.createText();
  t.fontName = { family: "Inter", style: opts.style ?? "Regular" };
  t.fontSize = opts.size ?? 14;
  t.lineHeight = {
    value: opts.lh ?? Math.round((opts.size ?? 14) * 1.4),
    unit: "PIXELS",
  };
  if (opts.ls !== undefined) {
    t.letterSpacing = { value: opts.ls, unit: "PIXELS" };
  }
  t.fills = solid(opts.color ?? C.deep);
  if (opts.underline) t.textDecoration = "UNDERLINE";
  t.characters = str;
  t.textAutoResize = "WIDTH_AND_HEIGHT";
  return t;
}

function addLabel(parent, str, opts = {}) {
  const t = makeLabel(str, opts);
  parent.appendChild(t);
  t.layoutSizingHorizontal = "HUG";
  t.layoutSizingVertical = "HUG";
  return t;
}

// Wrapping text: sets textAutoResize = "HEIGHT" AFTER resize() and HUG vertically
function para(parent, str, width, opts = {}) {
  const t = figma.createText();
  t.fontName = { family: "Inter", style: opts.style ?? "Regular" };
  t.fontSize = opts.size ?? 16;
  t.lineHeight = {
    value: opts.lh ?? Math.round((opts.size ?? 16) * 1.5),
    unit: "PIXELS",
  };
  if (opts.ls !== undefined) {
    t.letterSpacing = { value: opts.ls, unit: "PIXELS" };
  }
  t.fills = solid(opts.color ?? C.deep);
  if (opts.underline) t.textDecoration = "UNDERLINE";
  t.characters = str;
  t.resize(width, 20);
  t.textAutoResize = "HEIGHT";
  parent.appendChild(t);
  t.layoutSizingHorizontal = "FIXED";
  t.layoutSizingVertical = "HUG";
  return t;
}

function divider(parent, width, color = C.mist) {
  const r = figma.createRectangle();
  r.name = "Divider";
  r.resize(width, 1);
  r.fills = solid(color);
  parent.appendChild(r);
  r.layoutSizingHorizontal = "FIXED";
  r.layoutSizingVertical = "FIXED";
  return r;
}

function imageSlot(parent, frameLabel, slotName, w, h, opts = {}) {
  const r = figma.createRectangle();
  r.name = slotName;
  r.resize(w, h);
  r.cornerRadius = opts.radius ?? 10;
  r.fills = softGradient(opts.top ?? C.tint, opts.bottom ?? C.mist);
  if (opts.border !== false) {
    r.strokes = solid(opts.stroke ?? C.mist);
    r.strokeWeight = 1;
  }
  parent.appendChild(r);
  r.layoutSizingHorizontal = "FIXED";
  r.layoutSizingVertical = "FIXED";
  imageSlots.push({ frame: frameLabel, name: slotName, id: r.id, width: w, height: h });
  return r;
}

function edgeBorder(node, side, color = C.mist) {
  node.strokes = solid(color);
  node.strokeWeight = 1;
  node.strokeTopWeight = side === "top" ? 1 : 0;
  node.strokeBottomWeight = side === "bottom" ? 1 : 0;
  node.strokeLeftWeight = 0;
  node.strokeRightWeight = 0;
}

function svgNode(name, svg) {
  const n = figma.createNodeFromSvg(svg);
  n.name = name;
  return n;
}

const moonIcon = (c = C.deep) =>
  svgNode(
    "Icon Moon",
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  );

const sunIcon = (c = C.pale) =>
  svgNode(
    "Icon Sun",
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="4.5" stroke="${c}" stroke-width="2"/><path d="M12 2.5V5M12 19V21.5M4.93 4.93L6.7 6.7M17.3 17.3L19.07 19.07M2.5 12H5M19 12H21.5M4.93 19.07L6.7 17.3M17.3 6.7L19.07 4.93" stroke="${c}" stroke-width="2" stroke-linecap="round"/></svg>`
  );

const menuIcon = (c = C.deep) =>
  svgNode(
    "Icon Menu",
    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 7H20M4 12H20M4 17H20" stroke="${c}" stroke-width="2" stroke-linecap="round"/></svg>`
  );

const checkIcon = (c = C.pale) =>
  svgNode(
    "Icon Check",
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 13L9.5 17.5L19 7.5" stroke="${c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  );

// Primary action button (6px radius, sea-glass deep action colour in light; tint in dark)
function primaryButton(text, opts = {}) {
  const dark = opts.dark ?? false;
  const state = opts.state ?? "default";
  const btn = hStack(opts.name ?? `Button ${text}`, {
    px: opts.px ?? 24,
    py: opts.py ?? 13,
    radius: 6,
    fill: dark ? (state === "hover" ? C.pale : C.tint) : C.deep,
    align: "CENTER",
    justify: "CENTER",
    w: opts.w,
  });
  if (state === "hover" && !dark) {
    btn.strokes = solid(C.teal);
    btn.strokeWeight = 2;
    btn.strokeAlign = "OUTSIDE";
    btn.effects = [
      {
        type: "DROP_SHADOW",
        color: { ...hex(C.deep), a: 0.22 },
        offset: { x: 0, y: 4 },
        radius: 10,
        spread: 0,
        visible: true,
        blendMode: "NORMAL",
      },
    ];
  }
  addLabel(btn, text, {
    style: "Semi Bold",
    size: opts.size ?? 15,
    lh: 20,
    color: dark ? C.deep : C.pale,
  });
  if (state === "focus") {
    const ring = hStack(`Focus Ring ${text}`, {
      p: 3,
      radius: 9,
      stroke: dark ? C.pale : C.deep,
      strokeWeight: 2,
      align: "CENTER",
      justify: "CENTER",
    });
    ring.appendChild(btn);
    return ring;
  }
  return btn;
}

function secondaryButton(text, opts = {}) {
  const dark = opts.dark ?? false;
  const state = opts.state ?? "default";
  const btn = hStack(opts.name ?? `Secondary Button ${text}`, {
    px: opts.px ?? 20,
    py: opts.py ?? 12,
    radius: 6,
    fill: dark ? (state === "hover" ? C.teal : C.deep) : state === "hover" ? C.tint : C.pale,
    fillOpacity: dark && state === "hover" ? 0.22 : 1,
    stroke: dark
      ? state === "focus"
        ? C.pale
        : C.mist
      : state === "default"
        ? C.teal
        : C.deep,
    strokeWeight: state === "focus" ? 2.5 : 1.5,
    align: "CENTER",
    justify: "CENTER",
  });
  addLabel(btn, text, {
    style: "Semi Bold",
    size: opts.size ?? 15,
    lh: 20,
    color: dark ? C.pale : C.deep,
  });
  return btn;
}

// Custom selectable chip (6px radius — crisp tactile control, no 999px pill overload)
function chip(text, opts = {}) {
  const dark = opts.dark ?? false;
  const state = opts.state ?? "default";
  let fill = dark ? C.deep : C.pale;
  let fillOp = 1;
  let stroke = dark ? C.mist : C.teal;
  let sw = 1.5;
  let txtColor = dark ? C.pale : C.deep;
  let style = "Medium";
  if (state === "selected") {
    fill = dark ? C.tint : C.deep;
    stroke = null;
    txtColor = dark ? C.deep : C.pale;
    style = "Semi Bold";
  } else if (state === "hover") {
    fill = dark ? C.teal : C.tint;
    fillOp = dark ? 0.22 : 1;
    stroke = dark ? C.tint : C.deep;
  } else if (state === "focus") {
    stroke = dark ? C.pale : C.deep;
    sw = 2.5;
  }
  const c = hStack(`Chip ${text}`, {
    px: opts.px ?? 16,
    py: opts.py ?? 10,
    radius: 6,
    fill,
    fillOpacity: fillOp,
    stroke,
    strokeWeight: sw,
    align: "CENTER",
    justify: "CENTER",
  });
  addLabel(c, text, { style, size: opts.size ?? 14, lh: 20, color: txtColor });
  return c;
}

function themeToggleButton(opts = {}) {
  const dark = opts.dark ?? false;
  const state = opts.state ?? "default";
  const sz = opts.size ?? 40;
  const btn = hStack("Theme Toggle", {
    w: sz,
    h: sz,
    radius: 6,
    fill: dark ? (state === "hover" ? C.teal : C.deep) : state === "hover" ? C.tint : C.pale,
    fillOpacity: dark && state === "hover" ? 0.22 : 1,
    stroke: dark ? (state === "focus" ? C.pale : C.mist) : state === "default" ? C.mist : C.deep,
    strokeWeight: state === "focus" ? 2.5 : 1.5,
    align: "CENTER",
    justify: "CENTER",
  });
  btn.appendChild(dark ? sunIcon(C.pale) : moonIcon(C.deep));
  return btn;
}

function inputField(parent, fieldLabel, valueText, width, opts = {}) {
  const dark = opts.dark ?? false;
  const state = opts.state ?? "default";
  const multiline = opts.multiline ?? false;
  const wrap = vStack(`Field ${fieldLabel}`, { gap: 8, w: width });
  addLabel(wrap, fieldLabel, {
    style: "Semi Bold",
    size: 14,
    lh: 20,
    color: dark ? C.pale : C.deep,
  });
  const box = hStack("Input Box", {
    w: width,
    h: multiline ? (opts.h ?? 96) : 46,
    px: 14,
    py: multiline ? 12 : 10,
    radius: 6,
    fill: dark ? (state === "hover" ? C.teal : C.deep) : C.pale,
    fillOpacity: dark && state === "hover" ? 0.18 : 1,
    stroke: dark
      ? state === "focus"
        ? C.pale
        : state === "hover" || state === "filled"
          ? C.tint
          : C.mist
      : state === "focus"
        ? C.deep
        : state === "hover"
          ? C.deep
          : C.teal,
    strokeWeight: state === "focus" ? 2.5 : 1.5,
    align: multiline ? "MIN" : "CENTER",
  });
  para(box, valueText, width - 28, {
    size: 14,
    lh: 20,
    style: state === "filled" ? "Medium" : "Regular",
    color: dark ? (state === "default" ? C.tint : C.pale) : C.deep,
  });
  wrap.appendChild(box);
  parent.appendChild(wrap);
  return wrap;
}

// Navigation bars — full "Coastline Escapes Travel" wordmark sized to fit cleanly without clipping
function desktopNav(activeLink = "") {
  const bar = hStack("Desktop Nav", {
    w: 1440,
    h: 76,
    px: 120,
    fill: C.pale,
    align: "CENTER",
    justify: "SPACE_BETWEEN",
  });
  edgeBorder(bar, "bottom", C.mist);
  addLabel(bar, "Coastline Escapes Travel", {
    style: "Bold",
    size: 18,
    lh: 24,
    color: C.deep,
    ls: -0.3,
  });
  const navLinks = hStack("Nav Links", { gap: 32, align: "CENTER" });
  for (const item of ["Journeys", "How planning works", "Contact"]) {
    addLabel(navLinks, item, {
      style: activeLink === item ? "Semi Bold" : "Medium",
      size: 15,
      lh: 22,
      color: C.deep,
      underline: activeLink === item,
    });
  }
  bar.appendChild(navLinks);
  const right = hStack("Nav Actions", { gap: 14, align: "CENTER" });
  right.appendChild(themeToggleButton({ size: 40 }));
  right.appendChild(primaryButton("Plan my trip", { px: 18, py: 10, size: 14 }));
  bar.appendChild(right);
  return bar;
}

function mobileNav(rightMode = "menu") {
  const bar = hStack("Mobile Nav", {
    w: 390,
    h: 64,
    px: 16,
    fill: C.pale,
    align: "CENTER",
    justify: "SPACE_BETWEEN",
  });
  edgeBorder(bar, "bottom", C.mist);
  addLabel(bar, "Coastline Escapes Travel", {
    style: "Bold",
    size: 15,
    lh: 20,
    color: C.deep,
    ls: -0.3,
  });
  const right = hStack("Mobile Actions", { gap: 8, align: "CENTER" });
  right.appendChild(themeToggleButton({ size: 38 }));
  if (rightMode === "menu") {
    const mBtn = hStack("Menu Button", {
      w: 38,
      h: 38,
      radius: 6,
      fill: C.pale,
      stroke: C.mist,
      strokeWeight: 1.5,
      align: "CENTER",
      justify: "CENTER",
    });
    mBtn.appendChild(menuIcon(C.deep));
    right.appendChild(mBtn);
  } else {
    const hLink = hStack("Home Link", {
      px: 10,
      py: 8,
      align: "CENTER",
      justify: "CENTER",
    });
    addLabel(hLink, "Home", {
      style: "Semi Bold",
      size: 14,
      lh: 20,
      color: C.deep,
      underline: true,
    });
    right.appendChild(hLink);
  }
  bar.appendChild(right);
  return bar;
}

function desktopFooter() {
  const foot = hStack("Desktop Footer", {
    w: 1440,
    px: 120,
    py: 44,
    fill: C.pale,
    align: "CENTER",
    justify: "SPACE_BETWEEN",
  });
  edgeBorder(foot, "top", C.mist);
  const left = vStack("Footer Brand", { gap: 6 });
  addLabel(left, "Coastline Escapes Travel", { style: "Bold", size: 16, lh: 22, color: C.deep });
  addLabel(left, "Small-group coastal walks, family island weeks and highland treks.", {
    size: 14,
    lh: 20,
    color: C.deep,
  });
  foot.appendChild(left);
  const links = hStack("Footer Links", { gap: 28, align: "CENTER" });
  for (const l of ["Journeys", "Plan my trip", "Contact"]) {
    addLabel(links, l, { style: "Medium", size: 14, lh: 20, color: C.deep, underline: true });
  }
  foot.appendChild(links);
  return foot;
}

function mobileFooter() {
  const foot = vStack("Mobile Footer", {
    w: 390,
    px: 16,
    py: 32,
    gap: 14,
    fill: C.pale,
  });
  edgeBorder(foot, "top", C.mist);
  addLabel(foot, "Coastline Escapes Travel", { style: "Bold", size: 16, lh: 22, color: C.deep });
  para(foot, "Small-group coastal walks, family island weeks and highland treks.", 358, {
    size: 14,
    lh: 21,
  });
  const links = hStack("Mobile Footer Links", { gap: 20 });
  for (const l of ["Journeys", "Plan my trip", "Contact"]) {
    addLabel(links, l, { style: "Medium", size: 14, lh: 20, color: C.deep, underline: true });
  }
  foot.appendChild(links);
  return foot;
}

// Honest, grounded content — zero invented dates, prices, reviews, addresses, phone numbers or operational claims
const journeysData = [
  {
    slot: "img-journey-coast",
    title: "West Headland Ridge Walk",
    meta: "Moderate  ·  Coastal walk  ·  Ask for dates",
    desc: "Early starts along grassy headland paths above turquoise bays, guided at an unhurried pace with quiet evenings by the harbour.",
  },
  {
    slot: "img-journey-family",
    title: "Tidepool Island Week",
    meta: "Easy  ·  Family week  ·  Ask for dates",
    desc: "Calm clear bays for paddling, short coastal loops and open afternoons shaped around families travelling with younger children.",
  },
  {
    slot: "img-journey-trek",
    title: "North Pine & Crag Traverse",
    meta: "Challenging  ·  Highland trek  ·  Ask for dates",
    desc: "Steady climbs through misty pine trails onto open rocky ridges, led by a local guide who knows every turn of the highland path.",
  },
];

const stepsData = [
  {
    title: "Tell us how you like to travel",
    body: "Share the kind of trip you have in mind, who is coming along, and the walking pace that feels comfortable.",
  },
  {
    title: "We shape a clear route",
    body: "A planner replies with a day-by-day outline, guest room notes and practical options for you to look over at your own pace.",
  },
  {
    title: "Set off with the route in hand",
    body: "Meet your guide at the trailhead with the map, daily rhythm and stays arranged ahead of time so you can simply walk.",
  },
];

const galleryData = [
  { slot: "img-dest-harbour", cap: "Early light across the harbour village" },
  { slot: "img-gallery-picnic", cap: "Midday picnic on flat sea rocks" },
  { slot: "img-gallery-guide", cap: "Trail map and compass before setting out" },
  { slot: "img-stay", cap: "Whitewashed rooms facing the sea" },
];

// =========================================================================
// 1. HOME — DESKTOP 1440
// =========================================================================
const homeDesktop = vStack("Home - Desktop 1440", { w: 1440, fill: C.pale });
homeDesktop.x = 0;
homeDesktop.y = 0;
page.appendChild(homeDesktop);
homeDesktop.appendChild(desktopNav(""));

// Hero: split layout directly under nav (1200px inner, image 620x480)
const hdHero = hStack("Hero Section", {
  w: 1440,
  px: 120,
  py: 56,
  gap: 60,
  align: "CENTER",
  fill: C.pale,
});
const hdHeroText = vStack("Hero Copy", { w: 520, gap: 22 });
para(hdHeroText, "Stand on the ridge while the valley is still in cloud.", 520, {
  style: "Bold",
  size: 48,
  lh: 56,
  ls: -1.0,
});
para(
  hdHeroText,
  "Small-group coastal walks, family island weeks and highland treks planned with care, so you arrive ready to take the first trail at sunrise.",
  500,
  { size: 18, lh: 28 }
);
const hdHeroActions = hStack("Hero Actions", { gap: 24, align: "CENTER", pt: 8 });
hdHeroActions.appendChild(primaryButton("Plan my trip"));
addLabel(hdHeroActions, "Explore journeys", {
  style: "Semi Bold",
  size: 15,
  lh: 20,
  color: C.deep,
  underline: true,
});
hdHeroText.appendChild(hdHeroActions);
hdHero.appendChild(hdHeroText);
imageSlot(hdHero, "Home - Desktop 1440", "img-hero", 620, 480, {
  radius: 12,
  top: C.tint,
  bottom: C.mist,
});
homeDesktop.appendChild(hdHero);

// Journeys section: unboxed editorial 1 featured + 2 companion layout (avoids 3-up boxed template)
const hdJourneys = vStack("Journeys Section", {
  w: 1440,
  px: 120,
  py: 64,
  gap: 40,
  fill: C.pale,
});
divider(hdJourneys, 1200, C.mist);

const hdJHead = hStack("Journeys Header", {
  w: 1200,
  align: "MIN",
  justify: "SPACE_BETWEEN",
});
para(hdJHead, "Journeys we run", 480, { style: "Bold", size: 28, lh: 36, ls: -0.4 });
para(
  hdJHead,
  "Three ways to explore the coast and highlands in small groups, led by guides who know the paths well.",
  560,
  { size: 16, lh: 25 }
);
hdJourneys.appendChild(hdJHead);

// Featured Lead Journey (horizontal editorial split)
const leadJ = journeysData[0];
const hdLeadRow = hStack(`Featured Journey ${leadJ.title}`, {
  w: 1200,
  gap: 52,
  align: "CENTER",
});
imageSlot(hdLeadRow, "Home - Desktop 1440", leadJ.slot, 620, 360, {
  radius: 10,
  top: C.tint,
  bottom: C.mist,
});
const hdLeadCopy = vStack("Featured Journey Copy", { w: 528, gap: 16 });
addLabel(hdLeadCopy, leadJ.meta, { style: "Medium", size: 14, lh: 20, color: C.deep });
para(hdLeadCopy, leadJ.title, 528, { style: "Bold", size: 28, lh: 36, ls: -0.3 });
para(hdLeadCopy, leadJ.desc, 500, { size: 16, lh: 26 });
const leadAction = hStack("Featured Journey Action", { pt: 6 });
addLabel(leadAction, "Read the route", {
  style: "Semi Bold",
  size: 15,
  lh: 20,
  color: C.deep,
  underline: true,
});
hdLeadCopy.appendChild(leadAction);
hdLeadRow.appendChild(hdLeadCopy);
hdJourneys.appendChild(hdLeadRow);

// Two Companion Journeys side by side (580px each)
const hdSubRow = hStack("Companion Journeys Row", { w: 1200, gap: 40, align: "MIN" });
for (const j of journeysData.slice(1)) {
  const col = vStack(`Journey ${j.title}`, { w: 580, gap: 14 });
  imageSlot(col, "Home - Desktop 1440", j.slot, 580, 290, {
    radius: 10,
    top: C.tint,
    bottom: C.mist,
  });
  addLabel(col, j.meta, { style: "Medium", size: 14, lh: 20, color: C.deep });
  para(col, j.title, 580, { style: "Semi Bold", size: 22, lh: 28, ls: -0.2 });
  para(col, j.desc, 560, { size: 16, lh: 25 });
  addLabel(col, "Read the route", {
    style: "Semi Bold",
    size: 15,
    lh: 20,
    color: C.deep,
    underline: true,
  });
  hdSubRow.appendChild(col);
}
hdJourneys.appendChild(hdSubRow);
homeDesktop.appendChild(hdJourneys);

// How planning works — 2-column editorial band on tint (#C7F2E3), 3 plain steps, NO 01/02/03
const hdHow = hStack("How Planning Works Band", {
  w: 1440,
  px: 120,
  py: 72,
  gap: 64,
  align: "MIN",
  fill: C.tint,
});
const hdHowLeft = vStack("Planning Intro", { w: 376, gap: 16 });
para(hdHowLeft, "How planning works", 376, { style: "Bold", size: 28, lh: 36, ls: -0.4 });
para(
  hdHowLeft,
  "Every trip starts with a short conversation about pace, company and the landscapes you want to wake up to.",
  360,
  { size: 16, lh: 25 }
);
const hdHowBtnWrap = hStack("Planning CTA Wrap", { pt: 8 });
hdHowBtnWrap.appendChild(primaryButton("Plan my trip"));
hdHowLeft.appendChild(hdHowBtnWrap);
hdHow.appendChild(hdHowLeft);

const hdHowRight = vStack("Planning Steps List", { w: 760, gap: 24 });
for (let i = 0; i < stepsData.length; i++) {
  const s = stepsData[i];
  const row = hStack(`Planning Step ${i + 1}`, { w: 760, gap: 32, align: "MIN" });
  para(row, s.title, 260, { style: "Semi Bold", size: 18, lh: 26 });
  para(row, s.body, 468, { size: 16, lh: 25 });
  hdHowRight.appendChild(row);
  if (i < stepsData.length - 1) divider(hdHowRight, 760, C.teal);
}
hdHow.appendChild(hdHowRight);
homeDesktop.appendChild(hdHow);

// Gallery Strip
const hdGallery = vStack("Gallery Strip", {
  w: 1440,
  px: 120,
  py: 72,
  gap: 32,
  fill: C.pale,
});
const hdGHead = hStack("Gallery Header", {
  w: 1200,
  align: "MIN",
  justify: "SPACE_BETWEEN",
});
para(hdGHead, "Along the way", 440, { style: "Bold", size: 28, lh: 36, ls: -0.4 });
para(
  hdGHead,
  "Quiet harbour mornings, coastal rock picnics, trail maps on wooden tables and whitewashed rooms looking out to sea.",
  600,
  { size: 16, lh: 25 }
);
hdGallery.appendChild(hdGHead);

const hdGRow = hStack("Gallery Photos Row", { w: 1200, gap: 24, align: "MIN" });
for (const g of galleryData) {
  const item = vStack(`Gallery ${g.slot}`, { w: 282, gap: 12 });
  imageSlot(item, "Home - Desktop 1440", g.slot, 282, 212, {
    radius: 10,
    top: C.tint,
    bottom: C.mist,
  });
  para(item, g.cap, 282, { style: "Medium", size: 14, lh: 20 });
  hdGRow.appendChild(item);
}
hdGallery.appendChild(hdGRow);
homeDesktop.appendChild(hdGallery);
homeDesktop.appendChild(desktopFooter());

// =========================================================================
// 2. JOURNEY PAGE — DESKTOP 1440
// =========================================================================
const journeyDesktop = vStack("Journey Page - Desktop 1440", { w: 1440, fill: C.pale });
journeyDesktop.x = 1600;
journeyDesktop.y = 0;
page.appendChild(journeyDesktop);
journeyDesktop.appendChild(desktopNav("Journeys"));

const jpHero = hStack("Journey Hero", {
  w: 1440,
  px: 120,
  py: 56,
  gap: 60,
  align: "CENTER",
  fill: C.pale,
});
const jpHeroLeft = vStack("Journey Intro", { w: 520, gap: 18 });
addLabel(jpHeroLeft, "All journeys", {
  style: "Medium",
  size: 14,
  lh: 20,
  color: C.deep,
  underline: true,
});
para(jpHeroLeft, "West Headland Ridge Walk", 520, {
  style: "Bold",
  size: 36,
  lh: 44,
  ls: -0.6,
});
para(jpHeroLeft, "Route: Cove Harbour to North Headland via East Bay", 520, {
  style: "Semi Bold",
  size: 15,
  lh: 22,
});
const diffBlock = hStack("Difficulty Row", { gap: 10, align: "CENTER" });
addLabel(diffBlock, "Difficulty:", { style: "Semi Bold", size: 14, lh: 20, color: C.deep });
diffBlock.appendChild(chip("Easy", { px: 14, py: 7, size: 14 }));
diffBlock.appendChild(chip("Moderate", { px: 14, py: 7, size: 14, state: "selected" }));
diffBlock.appendChild(chip("Challenging", { px: 14, py: 7, size: 14 }));
jpHeroLeft.appendChild(diffBlock);
para(
  jpHeroLeft,
  "A three-day guided coastal walk across grassy headland ridges above turquoise water, beginning in a small stone harbour village and finishing beside calm sheltered coves.",
  500,
  { size: 16, lh: 26 }
);
const jpCtaRow = hStack("Journey Hero Actions", { gap: 20, align: "CENTER", pt: 6 });
jpCtaRow.appendChild(primaryButton("Enquire about this journey"));
addLabel(jpCtaRow, "Ask for dates", { style: "Semi Bold", size: 15, lh: 20, color: C.deep });
jpHeroLeft.appendChild(jpCtaRow);
jpHero.appendChild(jpHeroLeft);
imageSlot(jpHero, "Journey Page - Desktop 1440", "img-journey-coast", 620, 440, {
  radius: 12,
  top: C.tint,
  bottom: C.mist,
});
journeyDesktop.appendChild(jpHero);

// Itinerary + What to pack
const jpBody = hStack("Itinerary and Packing", {
  w: 1440,
  px: 120,
  py: 56,
  gap: 64,
  align: "MIN",
  fill: C.pale,
});
const jpItin = vStack("Itinerary Column", { w: 716, gap: 28 });
para(jpItin, "Day-by-day itinerary", 716, { style: "Bold", size: 28, lh: 36, ls: -0.3 });
const days = [
  {
    day: "Day 1",
    title: "Harbour arrival and headland warm-up",
    body: "Meet your guide beside the stone harbour cottages for an afternoon loop along the outer headland, followed by a trail map briefing over a relaxed evening meal.",
  },
  {
    day: "Day 2",
    title: "Sunrise ridge walk above the valley",
    body: "Set out early onto the grassy coastal ridge while low cloud still rests in the valley below. Pause on flat rocks above the sea for bread, fruit and a flask before walking down to East Bay.",
  },
  {
    day: "Day 3",
    title: "Lower cliff path and village return",
    body: "Follow the sheltered lower cliff path back towards the harbour village, with unhurried time beside the fishing boats before heading onward.",
  },
];
for (let i = 0; i < days.length; i++) {
  const d = days[i];
  const row = hStack(`Itinerary ${d.day}`, { w: 716, gap: 28, align: "MIN" });
  const dayCol = vStack("Day Label", { w: 80 });
  addLabel(dayCol, d.day, { style: "Bold", size: 16, lh: 24, color: C.deep });
  row.appendChild(dayCol);
  const descCol = vStack("Day Copy", { w: 608, gap: 8 });
  para(descCol, d.title, 608, { style: "Semi Bold", size: 18, lh: 26 });
  para(descCol, d.body, 608, { size: 16, lh: 25 });
  row.appendChild(descCol);
  jpItin.appendChild(row);
  if (i < days.length - 1) divider(jpItin, 716, C.mist);
}
jpBody.appendChild(jpItin);

const jpPack = vStack("What to Pack Panel", {
  w: 420,
  p: 32,
  gap: 18,
  fill: C.tint,
  radius: 10,
});
para(jpPack, "What to pack", 356, { style: "Bold", size: 22, lh: 28 });
const packList = vStack("Pack List", { w: 356, gap: 12 });
for (const item of [
  "Worn-in walking boots with good grip on grass and stone",
  "Light windproof jacket for open coastal ridges",
  "Warm layer for early sunrise starts",
  "Small daypack, reusable flask and sun hat",
  "Swimwear and a light towel for quiet cove stops",
]) {
  const li = hStack("Pack Item", { w: 356, gap: 10, align: "MIN" });
  addLabel(li, "•", { style: "Bold", size: 16, lh: 24, color: C.deep });
  para(li, item, 336, { size: 15, lh: 23 });
  packList.appendChild(li);
}
jpPack.appendChild(packList);
divider(jpPack, 356, C.teal);
para(
  jpPack,
  "Your guide shares a full route briefing and local weather note before the walk begins.",
  356,
  { style: "Medium", size: 14, lh: 21 }
);
jpPack.appendChild(primaryButton("Enquire about this journey", { w: 356 }));
jpBody.appendChild(jpPack);
journeyDesktop.appendChild(jpBody);

// Journey Gallery
const jpGallery = vStack("Journey Gallery", {
  w: 1440,
  px: 120,
  py: 48,
  gap: 24,
  fill: C.pale,
});
para(jpGallery, "Scenes from the route", 720, { style: "Bold", size: 22, lh: 28 });
const jpGRow = hStack("Journey Gallery Row", { w: 1200, gap: 24, align: "MIN" });
for (const g of galleryData) {
  const item = vStack(`Journey Gallery ${g.slot}`, { w: 282, gap: 10 });
  imageSlot(item, "Journey Page - Desktop 1440", g.slot, 282, 196, {
    radius: 10,
    top: C.tint,
    bottom: C.mist,
  });
  para(item, g.cap, 282, { style: "Medium", size: 14, lh: 20 });
  jpGRow.appendChild(item);
}
jpGallery.appendChild(jpGRow);
journeyDesktop.appendChild(jpGallery);

const jpBottom = hStack("Journey Enquiry Strip", {
  w: 1440,
  px: 120,
  py: 52,
  fill: C.tint,
  align: "CENTER",
  justify: "SPACE_BETWEEN",
});
const jpBText = vStack("Enquiry Text", { w: 720, gap: 8 });
para(jpBText, "Thinking about this walk?", 720, { style: "Bold", size: 28, lh: 36, ls: -0.3 });
para(
  jpBText,
  "Share your group size and rough season. Ask for dates anytime and we will reply with a clear outline.",
  680,
  { size: 16, lh: 25 }
);
jpBottom.appendChild(jpBText);
jpBottom.appendChild(primaryButton("Plan my trip"));
journeyDesktop.appendChild(jpBottom);
journeyDesktop.appendChild(desktopFooter());

// =========================================================================
// 3. CONTACT — DESKTOP 1440
// =========================================================================
const contactDesktop = vStack("Contact - Desktop 1440", { w: 1440, fill: C.pale });
contactDesktop.x = 3200;
contactDesktop.y = 0;
page.appendChild(contactDesktop);
contactDesktop.appendChild(desktopNav("Contact"));

const ctMain = hStack("Contact Content", {
  w: 1440,
  px: 120,
  py: 68,
  gap: 80,
  align: "MIN",
  fill: C.pale,
});
const ctNote = vStack("Contact Note", { w: 460, gap: 20 });
para(ctNote, "Get in touch", 460, { style: "Bold", size: 36, lh: 44, ls: -0.6 });
para(
  ctNote,
  "Whether you already have a coastal ridge walk in mind or are starting to plan a family island week, write to the team at Coastline Escapes Travel.",
  460,
  { size: 16, lh: 26 }
);
para(
  ctNote,
  "Every note goes straight to the planners who shape our routes and walk the paths. You are always welcome to ask for upcoming dates with no obligation.",
  460,
  { size: 16, lh: 25 }
);
divider(ctNote, 460, C.mist);
para(ctNote, "Helpful details to share", 460, { style: "Semi Bold", size: 16, lh: 24 });
for (const h of [
  "Which journey or landscape caught your interest",
  "How many travellers might be coming along",
  "Any pace, family or room notes you want us to keep in mind",
]) {
  const row = hStack("Hint Row", { w: 460, gap: 10, align: "MIN" });
  addLabel(row, "•", { style: "Bold", size: 16, lh: 24, color: C.deep });
  para(row, h, 440, { size: 15, lh: 23 });
  ctNote.appendChild(row);
}
ctMain.appendChild(ctNote);

const ctForm = vStack("Enquiry Form", {
  w: 660,
  p: 40,
  gap: 22,
  fill: C.tint,
  radius: 10,
});
para(ctForm, "Send an enquiry", 580, { style: "Bold", size: 22, lh: 28 });
const ctRow1 = hStack("Name Email Row", { w: 580, gap: 20 });
inputField(ctRow1, "Your name", "Enter your full name", 280);
inputField(ctRow1, "Email address", "Enter your email address", 280);
ctForm.appendChild(ctRow1);

const ctTopic = vStack("Topic Chips Block", { w: 580, gap: 10 });
addLabel(ctTopic, "What are you writing about?", {
  style: "Semi Bold",
  size: 14,
  lh: 20,
  color: C.deep,
});
const ctTopicChips = hStack("Topic Chips", {
  w: 580,
  gap: 10,
  wrap: true,
  counterGap: 10,
});
ctTopicChips.appendChild(chip("A listed journey", { state: "selected" }));
ctTopicChips.appendChild(chip("Custom trip"));
ctTopicChips.appendChild(chip("Ask for dates"));
ctTopicChips.appendChild(chip("General question"));
ctTopic.appendChild(ctTopicChips);
ctForm.appendChild(ctTopic);

inputField(
  ctForm,
  "Your message",
  "Tell us a little about the trip you have in mind, rough timing and who is travelling.",
  580,
  { multiline: true, h: 128 }
);

const ctAction = hStack("Form Submit Row", {
  w: 580,
  align: "CENTER",
  justify: "SPACE_BETWEEN",
  pt: 4,
});
ctAction.appendChild(primaryButton("Send enquiry"));
addLabel(ctAction, "We reply directly by email.", { size: 14, lh: 20, color: C.deep });
ctForm.appendChild(ctAction);
ctMain.appendChild(ctForm);
contactDesktop.appendChild(ctMain);
contactDesktop.appendChild(desktopFooter());

// Dynamic Row 2 Y position so Row 2 never overlaps Row 1
const row2Y =
  Math.round(Math.max(homeDesktop.height, journeyDesktop.height, contactDesktop.height)) + 160;

// =========================================================================
// 4. HOME — MOBILE 390 (Photo first at full width, headline + CTA in first 844px)
// =========================================================================
const homeMobile = vStack("Home - Mobile 390", { w: 390, fill: C.pale });
homeMobile.x = 0;
homeMobile.y = row2Y;
page.appendChild(homeMobile);
homeMobile.appendChild(mobileNav("menu"));

// Photo first at full width (390x236) right under nav
imageSlot(homeMobile, "Home - Mobile 390", "img-hero", 390, 236, {
  radius: 0,
  border: false,
  top: C.tint,
  bottom: C.mist,
});

const hmHeroCopy = vStack("Mobile Hero Copy", {
  w: 390,
  px: 16,
  py: 24,
  gap: 16,
  fill: C.pale,
});
para(hmHeroCopy, "Stand on the ridge while the valley is still in cloud.", 358, {
  style: "Bold",
  size: 32,
  lh: 38,
  ls: -0.6,
});
para(
  hmHeroCopy,
  "Small-group coastal walks, family island weeks and highland treks led by local guides.",
  358,
  { size: 16, lh: 24 }
);
hmHeroCopy.appendChild(primaryButton("Plan my trip", { w: 358 }));
homeMobile.appendChild(hmHeroCopy);

const hmJourneys = vStack("Mobile Journeys", {
  w: 390,
  px: 16,
  py: 32,
  gap: 28,
  fill: C.pale,
});
divider(hmJourneys, 358, C.mist);
para(hmJourneys, "Journeys we run", 358, { style: "Bold", size: 22, lh: 28, ls: -0.2 });
for (const j of journeysData) {
  const item = vStack(`Mobile Journey ${j.title}`, { w: 358, gap: 10 });
  imageSlot(item, "Home - Mobile 390", j.slot, 358, 204, {
    radius: 10,
    top: C.tint,
    bottom: C.mist,
  });
  addLabel(item, j.meta, { style: "Medium", size: 13, lh: 18, color: C.deep });
  para(item, j.title, 358, { style: "Semi Bold", size: 18, lh: 24 });
  para(item, j.desc, 358, { size: 15, lh: 22 });
  addLabel(item, "Read the route", {
    style: "Semi Bold",
    size: 14,
    lh: 20,
    color: C.deep,
    underline: true,
  });
  hmJourneys.appendChild(item);
}
homeMobile.appendChild(hmJourneys);

const hmHow = vStack("Mobile How Planning Works", {
  w: 390,
  px: 16,
  py: 36,
  gap: 20,
  fill: C.tint,
});
para(hmHow, "How planning works", 358, { style: "Bold", size: 22, lh: 28, ls: -0.2 });
for (let i = 0; i < stepsData.length; i++) {
  const s = stepsData[i];
  const st = vStack(`Mobile Step ${i + 1}`, { w: 358, gap: 6 });
  para(st, s.title, 358, { style: "Semi Bold", size: 16, lh: 23 });
  para(st, s.body, 358, { size: 14, lh: 21 });
  hmHow.appendChild(st);
  if (i < stepsData.length - 1) divider(hmHow, 358, C.teal);
}
homeMobile.appendChild(hmHow);

const hmGallery = vStack("Mobile Gallery", {
  w: 390,
  px: 16,
  py: 32,
  gap: 16,
  fill: C.pale,
});
para(hmGallery, "Along the way", 358, { style: "Bold", size: 22, lh: 28, ls: -0.2 });
const gRow1 = hStack("Gallery Row 1", { w: 358, gap: 14, align: "MIN" });
for (const g of galleryData.slice(0, 2)) {
  const cell = vStack(`Mobile ${g.slot}`, { w: 172, gap: 8 });
  imageSlot(cell, "Home - Mobile 390", g.slot, 172, 128, {
    radius: 8,
    top: C.tint,
    bottom: C.mist,
  });
  para(cell, g.cap, 172, { style: "Medium", size: 13, lh: 18 });
  gRow1.appendChild(cell);
}
hmGallery.appendChild(gRow1);

const gRow2 = hStack("Gallery Row 2", { w: 358, gap: 14, align: "MIN" });
for (const g of galleryData.slice(2, 4)) {
  const cell = vStack(`Mobile ${g.slot}`, { w: 172, gap: 8 });
  imageSlot(cell, "Home - Mobile 390", g.slot, 172, 128, {
    radius: 8,
    top: C.tint,
    bottom: C.mist,
  });
  para(cell, g.cap, 172, { style: "Medium", size: 13, lh: 18 });
  gRow2.appendChild(cell);
}
hmGallery.appendChild(gRow2);
homeMobile.appendChild(hmGallery);
homeMobile.appendChild(mobileFooter());

// =========================================================================
// 5. QUOTE FORM (STEP 2 OF 3) — MOBILE 390
// =========================================================================
const quoteMobile = vStack("Quote Form Step 2 of 3 - Mobile 390", { w: 390, fill: C.pale });
quoteMobile.x = 520;
quoteMobile.y = row2Y;
page.appendChild(quoteMobile);
quoteMobile.appendChild(mobileNav("home"));

const qfBody = vStack("Quote Form Body", {
  w: 390,
  px: 16,
  py: 24,
  gap: 22,
  fill: C.pale,
});

const qfProg = vStack("Step Progress", { w: 358, gap: 10 });
const progTop = hStack("Step Header", {
  w: 358,
  justify: "SPACE_BETWEEN",
  align: "CENTER",
});
addLabel(progTop, "Step 2 of 3", { style: "Bold", size: 14, lh: 20, color: C.deep });
addLabel(progTop, "Trip details & contact", { style: "Medium", size: 14, lh: 20, color: C.deep });
qfProg.appendChild(progTop);

const progBar = hStack("Progress Bar", { w: 358, gap: 8 });
for (let s = 0; s < 3; s++) {
  const seg = figma.createRectangle();
  seg.name = `Step Segment ${s + 1}`;
  seg.resize(114, 6);
  seg.cornerRadius = 3;
  seg.fills = solid(s < 2 ? C.deep : C.tint);
  progBar.appendChild(seg);
  seg.layoutSizingHorizontal = "FIXED";
  seg.layoutSizingVertical = "FIXED";
}
qfProg.appendChild(progBar);
para(qfProg, "Tell us about your trip", 358, { style: "Bold", size: 28, lh: 34, ls: -0.4 });
para(
  qfProg,
  "Choose the options that fit best. We will put together a tailored route outline.",
  358,
  { size: 15, lh: 22 }
);
qfBody.appendChild(qfProg);

const ttBlock = vStack("Trip Type", { w: 358, gap: 10 });
addLabel(ttBlock, "Trip type", { style: "Semi Bold", size: 14, lh: 20, color: C.deep });
const ttChips = hStack("Trip Type Chips", { w: 358, gap: 8, wrap: true, counterGap: 8 });
ttChips.appendChild(chip("Holiday package"));
ttChips.appendChild(chip("Tour", { state: "selected" }));
ttChips.appendChild(chip("Custom trip"));
ttBlock.appendChild(ttChips);
qfBody.appendChild(ttBlock);

const destBlock = vStack("Destination", { w: 358, gap: 10 });
addLabel(destBlock, "Destination", { style: "Semi Bold", size: 14, lh: 20, color: C.deep });
const destChips = hStack("Destination Chips", { w: 358, gap: 8, wrap: true, counterGap: 8 });
destChips.appendChild(chip("Coastal headlands", { state: "selected" }));
destChips.appendChild(chip("Tidepool islands"));
destChips.appendChild(chip("Northern highlands"));
destChips.appendChild(chip("Open to suggestions"));
destBlock.appendChild(destChips);
qfBody.appendChild(destBlock);

inputField(qfBody, "Travel dates", "Ask for dates or share a rough season", 358, {
  state: "filled",
});

const stepBlock = vStack("Travellers Stepper Block", { w: 358, gap: 10 });
addLabel(stepBlock, "Number of travellers", {
  style: "Semi Bold",
  size: 14,
  lh: 20,
  color: C.deep,
});
const stepper = hStack("Travellers Stepper", {
  w: 358,
  h: 56,
  px: 8,
  radius: 6,
  fill: C.tint,
  stroke: C.mist,
  strokeWeight: 1.5,
  align: "CENTER",
  justify: "SPACE_BETWEEN",
});
const minusBtn = hStack("Stepper Decrease", {
  w: 44,
  h: 44,
  radius: 6,
  fill: C.pale,
  stroke: C.deep,
  strokeWeight: 1.5,
  align: "CENTER",
  justify: "CENTER",
});
addLabel(minusBtn, "−", { style: "Bold", size: 18, lh: 20, color: C.deep });
stepper.appendChild(minusBtn);
addLabel(stepper, "2 travellers", { style: "Semi Bold", size: 15, lh: 20, color: C.deep });
const plusBtn = hStack("Stepper Increase", {
  w: 44,
  h: 44,
  radius: 6,
  fill: C.deep,
  align: "CENTER",
  justify: "CENTER",
});
addLabel(plusBtn, "+", { style: "Bold", size: 18, lh: 20, color: C.pale });
stepper.appendChild(plusBtn);
stepBlock.appendChild(stepper);
qfBody.appendChild(stepBlock);

const styleBlock = vStack("Travel Style", { w: 358, gap: 10 });
addLabel(styleBlock, "Travel style", { style: "Semi Bold", size: 14, lh: 20, color: C.deep });
const styleChips = hStack("Travel Style Chips", { w: 358, gap: 8, wrap: true, counterGap: 8 });
styleChips.appendChild(chip("Unhurried walking", { state: "selected" }));
styleChips.appendChild(chip("Family friendly"));
styleChips.appendChild(chip("Guided ridge walks", { state: "selected" }));
styleChips.appendChild(chip("Quiet coastal stays"));
styleBlock.appendChild(styleChips);
qfBody.appendChild(styleBlock);

inputField(
  qfBody,
  "Special requests",
  "Dietary needs, room preferences or walking pace notes",
  358,
  { multiline: true, h: 88 }
);

divider(qfBody, 358, C.mist);
para(qfBody, "Contact details", 358, { style: "Semi Bold", size: 18, lh: 24 });
inputField(qfBody, "Your name", "Enter your full name", 358);
inputField(qfBody, "Email address", "Enter your email address", 358);

const qfActions = vStack("Quote Form Actions", {
  w: 358,
  gap: 14,
  pt: 6,
  align: "CENTER",
});
qfActions.appendChild(primaryButton("Continue to review", { w: 358 }));
addLabel(qfActions, "Back to step 1", {
  style: "Medium",
  size: 14,
  lh: 20,
  color: C.deep,
  underline: true,
});
qfBody.appendChild(qfActions);
quoteMobile.appendChild(qfBody);
quoteMobile.appendChild(mobileFooter());

// =========================================================================
// 6. CONFIRMATION — MOBILE 390
// =========================================================================
const confirmMobile = vStack("Confirmation - Mobile 390", { w: 390, fill: C.pale });
confirmMobile.x = 1040;
confirmMobile.y = row2Y;
page.appendChild(confirmMobile);
confirmMobile.appendChild(mobileNav("home"));

const cfWrap = vStack("Confirmation Body", {
  w: 390,
  px: 16,
  py: 36,
  gap: 24,
  fill: C.pale,
});
const cfCard = vStack("Thank You Card", {
  w: 358,
  p: 28,
  gap: 18,
  fill: C.tint,
  radius: 10,
});
const checkBox = hStack("Check Badge", {
  w: 44,
  h: 44,
  radius: 8,
  fill: C.deep,
  align: "CENTER",
  justify: "CENTER",
});
checkBox.appendChild(checkIcon(C.pale));
cfCard.appendChild(checkBox);
para(cfCard, "Your trip request has been received.", 302, {
  style: "Bold",
  size: 24,
  lh: 31,
  ls: -0.3,
});
para(
  cfCard,
  "Thank you for writing to Coastline Escapes Travel. One of our planners has your notes and will look over your preferred routes.",
  302,
  { size: 15, lh: 23 }
);
divider(cfCard, 302, C.teal);
para(cfCard, "What happens next", 302, { style: "Semi Bold", size: 16, lh: 22 });
const nextList = vStack("Next Steps List", { w: 302, gap: 10 });
for (const ns of [
  "We review your route choices, group size and walking pace.",
  "We reply by email with a tailored day-by-day outline and available dates.",
  "You tell us what you would like to change before anything is booked.",
]) {
  const row = hStack("Next Step Row", { w: 302, gap: 10, align: "MIN" });
  addLabel(row, "•", { style: "Bold", size: 15, lh: 22, color: C.deep });
  para(row, ns, 282, { size: 14, lh: 21 });
  nextList.appendChild(row);
}
cfCard.appendChild(nextList);

const cfBtns = vStack("Confirmation Actions", {
  w: 302,
  gap: 14,
  pt: 8,
  align: "CENTER",
});
cfBtns.appendChild(primaryButton("Return to home", { w: 302 }));
addLabel(cfBtns, "Browse journeys", {
  style: "Semi Bold",
  size: 14,
  lh: 20,
  color: C.deep,
  underline: true,
});
cfCard.appendChild(cfBtns);
cfWrap.appendChild(cfCard);
confirmMobile.appendChild(cfWrap);
confirmMobile.appendChild(mobileFooter());

// =========================================================================
// 7. INTERACTIVE STATES & DARK THEME STRIP — DESKTOP 1440
// =========================================================================
const statesFrame = vStack("Interactive States & Themes", { w: 1440, fill: C.pale });
statesFrame.x = 1600;
statesFrame.y = row2Y;
page.appendChild(statesFrame);

function buildStateBand(isDark) {
  const bg = isDark ? C.deep : C.pale;
  const textCol = isDark ? C.pale : C.deep;
  const mutedCol = isDark ? C.tint : C.deep;
  const band = vStack(isDark ? "Dark Theme States" : "Light Theme States", {
    w: 1440,
    px: 64,
    py: 48,
    gap: 32,
    fill: bg,
  });

  const header = hStack("Theme Header", {
    w: 1312,
    align: "CENTER",
    justify: "SPACE_BETWEEN",
  });
  const hLeft = vStack("Title", { gap: 4 });
  addLabel(
    hLeft,
    isDark ? "Dark theme — interactive states" : "Light theme — interactive states",
    { style: "Bold", size: 22, lh: 28, color: textCol }
  );
  addLabel(
    hLeft,
    "Coastline Escapes Travel  ·  sea-glass (#F2FFF9  #C7F2E3  #8FD9C4  #5BA7A0  #2F5D62)",
    { style: "Medium", size: 14, lh: 20, color: mutedCol }
  );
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
    sw.layoutSizingHorizontal = "FIXED";
    sw.layoutSizingVertical = "FIXED";
  }
  header.appendChild(swatches);
  band.appendChild(header);

  const cols = hStack("States Columns", { w: 1312, gap: 36, align: "MIN" });

  // Buttons column
  const colBtn = vStack("Buttons States", { w: 220, gap: 14 });
  addLabel(colBtn, "Buttons", { style: "Semi Bold", size: 14, lh: 20, color: textCol });
  colBtn.appendChild(
    primaryButton("Default", { dark: isDark, state: "default", px: 18, py: 10, size: 14 })
  );
  colBtn.appendChild(
    primaryButton("Hover", { dark: isDark, state: "hover", px: 18, py: 10, size: 14 })
  );
  colBtn.appendChild(
    primaryButton("Focus", { dark: isDark, state: "focus", px: 18, py: 10, size: 14 })
  );
  colBtn.appendChild(
    secondaryButton("Secondary hover", {
      dark: isDark,
      state: "hover",
      px: 16,
      py: 10,
      size: 14,
    })
  );
  cols.appendChild(colBtn);

  // Chips column
  const colChip = vStack("Chips States", { w: 220, gap: 14 });
  addLabel(colChip, "Chips", { style: "Semi Bold", size: 14, lh: 20, color: textCol });
  colChip.appendChild(chip("Default chip", { dark: isDark, state: "default" }));
  colChip.appendChild(chip("Hover chip", { dark: isDark, state: "hover" }));
  colChip.appendChild(chip("Focus chip", { dark: isDark, state: "focus" }));
  colChip.appendChild(chip("Selected chip", { dark: isDark, state: "selected" }));
  cols.appendChild(colChip);

  // Links column
  const colLink = vStack("Links States", { w: 200, gap: 14 });
  addLabel(colLink, "Links", { style: "Semi Bold", size: 14, lh: 20, color: textCol });
  addLabel(colLink, "Default link", {
    style: "Medium",
    size: 15,
    lh: 22,
    color: mutedCol,
    underline: true,
  });
  const linkHover = hStack("Link Hover", {
    px: 8,
    py: 4,
    radius: 6,
    fill: isDark ? C.teal : C.tint,
    fillOpacity: isDark ? 0.22 : 1,
  });
  addLabel(linkHover, "Hover link", {
    style: "Semi Bold",
    size: 15,
    lh: 22,
    color: textCol,
    underline: true,
  });
  colLink.appendChild(linkHover);
  const linkFocus = hStack("Link Focus", {
    px: 8,
    py: 4,
    radius: 6,
    stroke: isDark ? C.pale : C.deep,
    strokeWeight: 2,
  });
  addLabel(linkFocus, "Focus link", {
    style: "Semi Bold",
    size: 15,
    lh: 22,
    color: textCol,
    underline: true,
  });
  colLink.appendChild(linkFocus);
  cols.appendChild(colLink);

  // Inputs column
  const colIn = vStack("Inputs States", { w: 280, gap: 14 });
  addLabel(colIn, "Inputs", { style: "Semi Bold", size: 14, lh: 20, color: textCol });
  inputField(colIn, "Default input", "Preferred region", 270, {
    dark: isDark,
    state: "default",
  });
  inputField(colIn, "Hover input", "Coastal headlands", 270, {
    dark: isDark,
    state: "hover",
  });
  inputField(colIn, "Focus input", "West Headland Ridge", 270, {
    dark: isDark,
    state: "focus",
  });
  cols.appendChild(colIn);

  // Theme toggle column
  const colToggle = vStack("Theme Toggle States", { w: 248, gap: 14 });
  addLabel(colToggle, "Theme toggle", { style: "Semi Bold", size: 14, lh: 20, color: textCol });
  const tRow = hStack("Toggle Row", { gap: 16, align: "CENTER" });
  for (const st of ["default", "hover", "focus"]) {
    const item = vStack(`Toggle ${st}`, { gap: 8, align: "CENTER" });
    item.appendChild(themeToggleButton({ dark: isDark, state: st, size: 40 }));
    addLabel(item, st[0].toUpperCase() + st.slice(1), {
      size: 13,
      lh: 18,
      color: mutedCol,
    });
    tRow.appendChild(item);
  }
  colToggle.appendChild(tRow);
  para(colToggle, "Single sun or moon icon button in the navigation bar.", 248, {
    size: 14,
    lh: 20,
    color: mutedCol,
  });
  cols.appendChild(colToggle);

  band.appendChild(cols);
  return band;
}

statesFrame.appendChild(buildStateBand(false));
statesFrame.appendChild(buildStateBand(true));

for (const f of [
  homeDesktop,
  journeyDesktop,
  contactDesktop,
  homeMobile,
  quoteMobile,
  confirmMobile,
  statesFrame,
]) {
  frames[f.name] = {
    id: f.id,
    width: Math.round(f.width),
    height: Math.round(f.height),
    x: Math.round(f.x),
    y: Math.round(f.y),
  };
}

return {
  pageId: page.id,
  pageName: page.name,
  variableCollectionId: varCollectionId,
  frames,
  imageSlots,
};
