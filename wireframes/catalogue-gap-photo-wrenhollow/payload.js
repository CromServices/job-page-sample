// Wrenhollow Photography — Catalogue Gap Showcase (Rose Gold palette)
// Built in a single use_figma call on one Figma page.

const page = figma.root.children[0];
await figma.setCurrentPageAsync(page);
page.name = "Wrenhollow Photography — Showcase";

// Load Inter styles only (no serif anywhere)
await Promise.all([
  figma.loadFontAsync({ family: "Inter", style: "Regular" }),
  figma.loadFontAsync({ family: "Inter", style: "Medium" }),
  figma.loadFontAsync({ family: "Inter", style: "Semi Bold" }),
  figma.loadFontAsync({ family: "Inter", style: "Bold" }),
]);

// Library palette: rose-gold (#FFF4EC #F8D7C9 #E8A598 #C27C7E #7A4A57)
// Plus matching dark theme stops derived from Deep Plum #7A4A57
const C = {
  cream: "#FFF4EC",
  blush: "#F8D7C9",
  roseGold: "#E8A598",
  dustyRose: "#C27C7E",
  plum: "#7A4A57",
  plumHover: "#5E3642",
  // Dark theme stops derived from the same rose-gold/plum ramp
  darkGround: "#2B181E",
  darkSurface: "#3D232B",
  darkHover: "#8F5968",
};

function rgb(hex) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.slice(0, 2), 16) / 255,
    g: parseInt(h.slice(2, 4), 16) / 255,
    b: parseInt(h.slice(4, 6), 16) / 255,
  };
}

function solid(hex, opacity = 1) {
  const p = { type: "SOLID", color: rgb(hex) };
  if (opacity < 1) p.opacity = opacity;
  return [p];
}

function setStroke(node, hex, weight = 1, align = "INSIDE") {
  node.strokes = solid(hex);
  node.strokeWeight = weight;
  node.strokeAlign = align;
}

function al(dir, opts = {}) {
  const f = figma.createAutoLayout(dir);
  if (opts.name) f.name = opts.name;
  if (opts.bg) f.fills = solid(opts.bg);
  else f.fills = [];
  if (opts.gap !== undefined) f.itemSpacing = opts.gap;
  if (opts.pad !== undefined) {
    if (Array.isArray(opts.pad)) {
      const [t, r, b, l] = opts.pad.length === 2
        ? [opts.pad[0], opts.pad[1], opts.pad[0], opts.pad[1]]
        : opts.pad;
      f.paddingTop = t; f.paddingRight = r; f.paddingBottom = b; f.paddingLeft = l;
    } else {
      f.paddingTop = opts.pad; f.paddingRight = opts.pad;
      f.paddingBottom = opts.pad; f.paddingLeft = opts.pad;
    }
  }
  if (opts.radius !== undefined) f.cornerRadius = opts.radius;
  if (opts.stroke) setStroke(f, opts.stroke, opts.strokeWeight || 1);
  if (opts.mainAlign) f.primaryAxisAlignItems = opts.mainAlign;
  if (opts.crossAlign) f.counterAxisAlignItems = opts.crossAlign;
  if (opts.clip) f.clipsContent = true;
  if (opts.w !== undefined && opts.h !== undefined) {
    f.resize(opts.w, opts.h);
    f.primaryAxisSizingMode = "FIXED";
    f.counterAxisSizingMode = "FIXED";
  } else if (opts.w !== undefined) {
    f.resize(opts.w, 100);
    if (dir === "HORIZONTAL") {
      f.primaryAxisSizingMode = "FIXED";
      f.counterAxisSizingMode = "AUTO";
    } else {
      f.counterAxisSizingMode = "FIXED";
      f.primaryAxisSizingMode = "AUTO";
    }
  }
  return f;
}

function txt(content, opts = {}) {
  const t = figma.createText();
  const style = opts.style || "Regular";
  t.fontName = { family: "Inter", style };
  t.fontSize = opts.size || 16;
  t.fills = solid(opts.color || C.plum);
  if (opts.lh) t.lineHeight = { unit: "PIXELS", value: opts.lh };
  if (opts.ls !== undefined) t.letterSpacing = { unit: "PERCENT", value: opts.ls };
  if (opts.align) t.textAlignHorizontal = opts.align;
  if (opts.underline) t.textDecoration = "UNDERLINE";
  t.characters = content;
  if (opts.w) {
    t.textAutoResize = "HEIGHT";
    t.resize(opts.w, 20);
  } else {
    t.textAutoResize = "WIDTH_AND_HEIGHT";
  }
  if (opts.name) t.name = opts.name;
  return t;
}

function rule(w, color = C.roseGold, h = 1) {
  const r = figma.createRectangle();
  r.name = "Divider";
  r.resize(w, h);
  r.fills = solid(color);
  return r;
}

const imageSlots = [];
function imgSlot(slotName, w, h, frameLabel, radius = 12, fill = C.blush) {
  const r = figma.createRectangle();
  r.name = slotName;
  r.resize(w, h);
  r.cornerRadius = radius;
  r.fills = solid(fill);
  imageSlots.push({ slot: slotName, frame: frameLabel, id: r.id, width: w, height: h });
  return r;
}

// Crisp minimal SVG icons
function svgIcon(svgStr, size, name) {
  const node = figma.createNodeFromSvg(svgStr);
  node.name = name;
  node.resize(size, size);
  return node;
}

function moonIcon(color = C.plum, size = 18) {
  return svgIcon(
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    size,
    "Icon Moon"
  );
}

function sunIcon(color = C.blush, size = 18) {
  return svgIcon(
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="4.2" stroke="${color}" stroke-width="1.8"/><path d="M12 2.5V5M12 19V21.5M4.8 4.8L6.6 6.6M17.4 17.4L19.2 19.2M2.5 12H5M19 12H21.5M4.8 19.2L6.6 17.4M17.4 6.6L19.2 4.8" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    size,
    "Icon Sun"
  );
}

function menuIcon(color = C.plum, size = 18) {
  return svgIcon(
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 8H20M4 16H20" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    size,
    "Icon Menu"
  );
}

function checkIcon(color = C.cream, size = 18) {
  return svgIcon(
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12.5L9.5 17L19 7.5" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    size,
    "Icon Check"
  );
}

// Reusable UI primitives
function button(label, opts = {}) {
  const variant = opts.variant || "primary"; // primary | secondary | primaryHover | darkPrimary | darkHover | darkSecondary
  const padV = opts.padV ?? 13;
  const padH = opts.padH ?? 24;
  let bg = C.plum, fg = C.cream, stroke = null, sw = 1.5;
  if (variant === "primaryHover") { bg = C.plumHover; fg = C.cream; }
  else if (variant === "secondary") { bg = C.cream; fg = C.plum; stroke = C.plum; }
  else if (variant === "darkPrimary") { bg = C.plum; fg = C.cream; stroke = C.dustyRose; sw = 1; }
  else if (variant === "darkHover") { bg = C.darkHover; fg = C.cream; stroke = C.roseGold; sw = 1; }
  else if (variant === "darkSecondary") { bg = C.darkSurface; fg = C.cream; stroke = C.roseGold; sw = 1.5; }

  const btn = al("HORIZONTAL", {
    name: `Button — ${label}`,
    bg,
    pad: [padV, padH],
    radius: 999,
    stroke,
    strokeWeight: sw,
    mainAlign: "CENTER",
    crossAlign: "CENTER",
    w: opts.w,
  });
  btn.appendChild(txt(label, { style: "Medium", size: opts.size || 15, color: fg }));

  if (opts.focus) {
    const ring = al("HORIZONTAL", {
      name: `Focus Ring — ${label}`,
      bg: opts.ringGap || C.cream,
      pad: 3,
      radius: 999,
      stroke: opts.ringColor || C.plum,
      strokeWeight: 2,
      mainAlign: "CENTER",
      crossAlign: "CENTER",
    });
    ring.appendChild(btn);
    return ring;
  }
  return btn;
}

function chip(label, opts = {}) {
  const selected = !!opts.selected;
  const dark = !!opts.dark;
  const hover = !!opts.hover;
  let bg, fg, stroke, sw = 1;
  if (!dark) {
    bg = selected ? C.plum : (opts.surface || C.blush);
    fg = selected ? C.cream : C.plum;
    stroke = selected ? C.plum : (hover ? C.plum : C.dustyRose);
    sw = hover ? 1.5 : 1;
  } else {
    bg = selected ? C.plum : C.darkSurface;
    fg = selected ? C.cream : (hover ? C.cream : C.blush);
    stroke = selected ? C.roseGold : (hover ? C.roseGold : C.dustyRose);
    sw = hover ? 1.5 : 1;
  }
  const c = al("HORIZONTAL", {
    name: `Chip — ${label}`,
    bg,
    pad: [opts.padV ?? 9, opts.padH ?? 16],
    radius: 999,
    stroke,
    strokeWeight: sw,
    gap: 6,
    mainAlign: "CENTER",
    crossAlign: "CENTER",
    w: opts.w,
  });
  c.appendChild(txt(label, { style: selected ? "Semi Bold" : "Medium", size: opts.size || 14, color: fg }));
  if (opts.focus) {
    const ring = al("HORIZONTAL", {
      name: `Focus Ring — ${label}`,
      bg: dark ? C.darkGround : C.cream,
      pad: 2,
      radius: 999,
      stroke: dark ? C.roseGold : C.plum,
      strokeWeight: 2,
      mainAlign: "CENTER",
      crossAlign: "CENTER",
    });
    ring.appendChild(c);
    return ring;
  }
  return c;
}

function themeToggle(opts = {}) {
  const dark = !!opts.dark;
  const hover = !!opts.hover;
  let bg = dark ? (hover ? C.plum : C.darkSurface) : (hover ? C.blush : C.cream);
  let stroke = dark ? (hover ? C.roseGold : C.dustyRose) : (hover ? C.plum : C.dustyRose);
  let iconColor = dark ? (hover ? C.cream : C.blush) : C.plum;
  const t = al("HORIZONTAL", {
    name: "Theme Toggle",
    bg,
    w: 36,
    h: 36,
    radius: 999,
    stroke,
    strokeWeight: hover ? 1.5 : 1,
    mainAlign: "CENTER",
    crossAlign: "CENTER",
  });
  t.appendChild(dark ? sunIcon(iconColor, 17) : moonIcon(iconColor, 17));
  if (opts.focus) {
    const ring = al("HORIZONTAL", {
      name: "Theme Toggle Focus",
      bg: dark ? C.darkGround : C.cream,
      pad: 2,
      radius: 999,
      stroke: dark ? C.roseGold : C.plum,
      strokeWeight: 2,
      mainAlign: "CENTER",
      crossAlign: "CENTER",
    });
    ring.appendChild(t);
    return ring;
  }
  return t;
}

function inputField(label, valueText, opts = {}) {
  const dark = !!opts.dark;
  const focused = !!opts.focused;
  const w = opts.w || 350;
  const h = opts.h || 46;
  const wrap = al("VERTICAL", { name: `Field — ${label}`, gap: 6, w });
  if (label) {
    wrap.appendChild(txt(label, {
      style: "Medium",
      size: 14,
      color: dark ? C.blush : C.plum,
    }));
  }
  const innerW = focused ? w - 6 : w;
  const innerH = focused ? h - 6 : h;
  const box = al("HORIZONTAL", {
    name: `Input — ${label || "Text"}`,
    bg: dark ? C.darkSurface : C.cream,
    pad: [focused ? 9 : 12, 14],
    radius: 10,
    stroke: focused ? (dark ? C.roseGold : C.plum) : C.dustyRose,
    strokeWeight: focused ? 2 : 1.5,
    crossAlign: opts.multiline ? "MIN" : "CENTER",
    w: innerW,
    h: innerH,
  });
  box.appendChild(txt(valueText, {
    style: opts.filled ? "Medium" : "Regular",
    size: 14,
    color: dark ? (opts.filled ? C.cream : C.blush) : C.plum,
    w: innerW - 28,
    lh: 20,
  }));
  if (focused) {
    const halo = al("HORIZONTAL", {
      name: "Input Focus Halo",
      bg: dark ? C.plum : C.roseGold,
      pad: 3,
      radius: 13,
      w,
      h,
      mainAlign: "CENTER",
      crossAlign: "CENTER",
    });
    halo.appendChild(box);
    wrap.appendChild(halo);
  } else {
    wrap.appendChild(box);
  }
  return wrap;
}

function desktopNav(active = "Home", dark = false) {
  const outer = al("VERTICAL", {
    name: "Navigation",
    bg: dark ? C.darkGround : C.cream,
    w: 1440,
  });
  const inner = al("HORIZONTAL", {
    name: "Nav Inner",
    pad: [20, 120],
    w: 1440,
    mainAlign: "SPACE_BETWEEN",
    crossAlign: "CENTER",
  });
  inner.appendChild(txt("Wrenhollow Photography", {
    style: "Semi Bold",
    size: 18,
    color: dark ? C.cream : C.plum,
    ls: -1,
  }));

  const links = al("HORIZONTAL", { name: "Nav Links", gap: 32, crossAlign: "CENTER" });
  for (const item of ["Home", "Weddings", "Booking", "Contact"]) {
    const isAct = item === active;
    const linkCol = al("VERTICAL", { name: `Nav — ${item}`, gap: 4, crossAlign: "CENTER" });
    linkCol.appendChild(txt(item, {
      style: isAct ? "Semi Bold" : "Medium",
      size: 15,
      color: dark ? (isAct ? C.cream : C.blush) : C.plum,
    }));
    if (isAct) {
      linkCol.appendChild(rule(28, dark ? C.roseGold : C.plum, 2));
    }
    links.appendChild(linkCol);
  }

  const right = al("HORIZONTAL", { name: "Nav Actions", gap: 14, crossAlign: "CENTER" });
  right.appendChild(themeToggle({ dark }));
  right.appendChild(button("Book a session", {
    variant: dark ? "darkPrimary" : "primary",
    padV: 10,
    padH: 20,
    size: 14,
  }));

  inner.appendChild(links);
  inner.appendChild(right);
  outer.appendChild(inner);
  outer.appendChild(rule(1440, dark ? C.plum : C.roseGold, 1));
  return outer;
}

function mobileNav() {
  const outer = al("VERTICAL", { name: "Mobile Navigation", bg: C.cream, w: 390 });
  const inner = al("HORIZONTAL", {
    name: "Nav Inner",
    pad: [14, 20],
    w: 390,
    mainAlign: "SPACE_BETWEEN",
    crossAlign: "CENTER",
  });
  inner.appendChild(txt("Wrenhollow Photography", {
    style: "Semi Bold",
    size: 16,
    color: C.plum,
    ls: -1,
  }));
  const right = al("HORIZONTAL", { name: "Controls", gap: 10, crossAlign: "CENTER" });
  right.appendChild(themeToggle({ dark: false }));
  const mBtn = al("HORIZONTAL", {
    name: "Menu Button",
    bg: C.cream,
    w: 36,
    h: 36,
    radius: 999,
    stroke: C.dustyRose,
    strokeWeight: 1,
    mainAlign: "CENTER",
    crossAlign: "CENTER",
  });
  mBtn.appendChild(menuIcon(C.plum, 17));
  right.appendChild(mBtn);
  inner.appendChild(right);
  outer.appendChild(inner);
  outer.appendChild(rule(390, C.roseGold, 1));
  return outer;
}

function desktopFooter() {
  const outer = al("VERTICAL", { name: "Footer", bg: C.blush, w: 1440 });
  outer.appendChild(rule(1440, C.roseGold, 1));
  const inner = al("HORIZONTAL", {
    name: "Footer Inner",
    pad: [40, 120],
    w: 1440,
    mainAlign: "SPACE_BETWEEN",
    crossAlign: "CENTER",
  });
  const left = al("VERTICAL", { name: "Brand Note", gap: 6 });
  left.appendChild(txt("Wrenhollow Photography", { style: "Semi Bold", size: 17, color: C.plum }));
  left.appendChild(txt("Natural-light photography for weddings, gatherings, portraits, and families.", {
    style: "Regular",
    size: 14,
    color: C.plum,
  }));

  const right = al("HORIZONTAL", { name: "Footer Links", gap: 28, crossAlign: "CENTER" });
  for (const label of ["Weddings", "Booking", "Contact", "Ask for dates"]) {
    right.appendChild(txt(label, { style: "Medium", size: 14, color: C.plum }));
  }
  inner.appendChild(left);
  inner.appendChild(right);
  outer.appendChild(inner);
  return outer;
}

function mobileFooter() {
  const outer = al("VERTICAL", { name: "Footer", bg: C.blush, w: 390 });
  outer.appendChild(rule(390, C.roseGold, 1));
  const inner = al("VERTICAL", { name: "Footer Inner", pad: [28, 20], w: 390, gap: 14 });
  inner.appendChild(txt("Wrenhollow Photography", { style: "Semi Bold", size: 16, color: C.plum }));
  inner.appendChild(txt("Natural-light photography for weddings, events, portraits, and families.", {
    style: "Regular",
    size: 13,
    lh: 20,
    color: C.plum,
    w: 350,
  }));
  const links = al("HORIZONTAL", { name: "Links", gap: 20 });
  for (const label of ["Weddings", "Booking", "Contact"]) {
    links.appendChild(txt(label, { style: "Medium", size: 13, color: C.plum, underline: true }));
  }
  inner.appendChild(links);
  outer.appendChild(inner);
  return outer;
}

const topFrames = [];

// ============================================================
// 1. HOME — DESKTOP (1440)
// ============================================================
const homeDesk = al("VERTICAL", { name: "Home — Desktop (1440)", bg: C.cream, w: 1440, clip: true });
homeDesk.appendChild(desktopNav("Home"));

// Hero (split layout, 1200 inner container, warm & balanced above the fold)
const heroDesk = al("HORIZONTAL", {
  name: "Hero",
  pad: [64, 120, 72, 120],
  w: 1440,
  gap: 56,
  crossAlign: "CENTER",
});
const heroCopy = al("VERTICAL", { name: "Hero Copy", gap: 22, w: 520 });
heroCopy.appendChild(txt("Hold on to the laugh nobody posed for.", {
  style: "Semi Bold",
  size: 48,
  lh: 56,
  ls: -2,
  color: C.plum,
  w: 520,
}));
heroCopy.appendChild(txt(
  "Quiet, unhurried photography for weddings, family afternoons, and the gatherings you want to remember just as they felt.",
  { style: "Regular", size: 18, lh: 28, color: C.plum, w: 488 }
));
const heroActions = al("HORIZONTAL", { name: "Hero Actions", gap: 20, crossAlign: "CENTER" });
heroActions.appendChild(button("Book a session", { variant: "primary", padV: 14, padH: 26 }));
heroActions.appendChild(txt("View wedding stories", { style: "Medium", size: 15, color: C.plum, underline: true }));
heroCopy.appendChild(heroActions);

heroDesk.appendChild(heroCopy);
heroDesk.appendChild(imgSlot("img-hero", 624, 416, "Home — Desktop (1440)", 16));
homeDesk.appendChild(heroDesk);

// Portfolio Grid Section with Category Chips + 3 Session Cards + Family Highlight Band
const portDesk = al("VERTICAL", {
  name: "Portfolio Grid",
  pad: [40, 120, 72, 120],
  w: 1440,
  gap: 32,
});
const portHead = al("HORIZONTAL", {
  name: "Portfolio Header",
  w: 1200,
  mainAlign: "SPACE_BETWEEN",
  crossAlign: "MAX",
});
const portTitles = al("VERTICAL", { name: "Heading", gap: 8 });
portTitles.appendChild(txt("Recent sessions", { style: "Semi Bold", size: 30, lh: 38, ls: -1, color: C.plum }));
portTitles.appendChild(txt("Explore the kinds of days and quiet moments we photograph.", {
  style: "Regular",
  size: 16,
  lh: 24,
  color: C.plum,
}));
const catRow = al("HORIZONTAL", { name: "Category Chips", gap: 10 });
for (const [idx, cat] of ["All", "Weddings", "Events", "Portraits", "Family"].entries()) {
  catRow.appendChild(chip(cat, { selected: idx === 0 }));
}
portHead.appendChild(portTitles);
portHead.appendChild(catRow);
portDesk.appendChild(portHead);

// Three session cards with photos (clean editorial layout — copy breathes on cream ground)
const cardsRow = al("HORIZONTAL", { name: "Session Cards", w: 1200, gap: 28 });
const sessionCards = [
  {
    slot: "img-wedding",
    title: "Weddings",
    desc: "Full days and intimate ceremonies photographed quietly as they unfold, from calm mornings to dusk.",
    link: "See wedding stories",
  },
  {
    slot: "img-event",
    title: "Events",
    desc: "Evening dinners, milestone gatherings, and shared tables alive with warmth, motion, and conversation.",
    link: "Ask for dates",
  },
  {
    slot: "img-portrait",
    title: "Portraits",
    desc: "Natural-light portraits by a quiet window or outdoors, unhurried and true to how you actually look.",
    link: "Ask for dates",
  },
];
for (const sc of sessionCards) {
  const card = al("VERTICAL", { name: `Session Card — ${sc.title}`, gap: 14, w: 381 });
  card.appendChild(imgSlot(sc.slot, 381, 254, "Home — Desktop (1440)", 12));
  card.appendChild(txt(sc.title, { style: "Semi Bold", size: 20, lh: 26, color: C.plum, w: 381 }));
  card.appendChild(txt(sc.desc, { style: "Regular", size: 15, lh: 23, color: C.plum, w: 381 }));
  card.appendChild(txt(sc.link, { style: "Medium", size: 14, color: C.plum, underline: true }));
  cardsRow.appendChild(card);
}
portDesk.appendChild(cardsRow);

// Editorial Family Feature Band (soft blush accent band showcasing 4th category)
const famBand = al("HORIZONTAL", {
  name: "Family Feature Band",
  bg: C.blush,
  pad: 36,
  radius: 20,
  stroke: C.roseGold,
  strokeWeight: 1,
  w: 1200,
  gap: 44,
  crossAlign: "CENTER",
});
famBand.appendChild(imgSlot("img-family", 510, 340, "Home — Desktop (1440)", 12));
const famCopy = al("VERTICAL", { name: "Family Copy", gap: 16, w: 574 });
famCopy.appendChild(txt("Family afternoons, unhurried", {
  style: "Semi Bold",
  size: 26,
  lh: 34,
  ls: -1,
  color: C.plum,
  w: 574,
}));
famCopy.appendChild(txt(
  "No stiff benches or asking children to sit still. We meet in a park or at home and follow your afternoon as it happens — blankets on grass, running between trees, and everyone actually in the frame together.",
  { style: "Regular", size: 16, lh: 26, color: C.plum, w: 574 }
));
famCopy.appendChild(button("Book a family session", { variant: "secondary", padV: 12, padH: 22, size: 14 }));
famBand.appendChild(famCopy);
portDesk.appendChild(famBand);
homeDesk.appendChild(portDesk);

// How a session works — 3 plain steps on cream ground
const stepsOuter = al("VERTICAL", { name: "How a Session Works", bg: C.cream, w: 1440 });
stepsOuter.appendChild(rule(1440, C.roseGold, 1));
const stepsWrap = al("VERTICAL", {
  name: "Steps Inner",
  pad: [64, 120, 76, 120],
  w: 1440,
  gap: 36,
});
stepsWrap.appendChild(txt("How a session works", {
  style: "Semi Bold",
  size: 30,
  lh: 38,
  ls: -1,
  color: C.plum,
}));
const stepsRow = al("HORIZONTAL", { name: "Three Plain Steps", w: 1200, gap: 40 });
const howSteps = [
  {
    num: "01",
    title: "Tell us what you are planning",
    body: "Choose the kind of session and the light or day you prefer. We reply with open dates and answer any questions.",
  },
  {
    num: "02",
    title: "Spend an easy hour or day together",
    body: "We work in natural light with gentle direction when you want it and quiet space when you are simply with each other.",
  },
  {
    num: "03",
    title: "Keep a calm, finished gallery",
    body: "Your edited photographs arrive in a private online gallery, ready to download at full size, share with family, and print.",
  },
];
for (const st of howSteps) {
  const col = al("VERTICAL", { name: `Step ${st.num}`, gap: 12, w: 373 });
  const numRow = al("HORIZONTAL", { name: "Step Number", gap: 10, crossAlign: "CENTER" });
  numRow.appendChild(txt(st.num, { style: "Semi Bold", size: 14, color: C.plum }));
  numRow.appendChild(rule(32, C.dustyRose, 1.5));
  col.appendChild(numRow);
  col.appendChild(txt(st.title, { style: "Semi Bold", size: 19, lh: 26, color: C.plum, w: 373 }));
  col.appendChild(txt(st.body, { style: "Regular", size: 15, lh: 24, color: C.plum, w: 373 }));
  stepsRow.appendChild(col);
}
stepsWrap.appendChild(stepsRow);
stepsOuter.appendChild(stepsWrap);
homeDesk.appendChild(stepsOuter);
homeDesk.appendChild(desktopFooter());

homeDesk.x = 0;
homeDesk.y = 0;
page.appendChild(homeDesk);
topFrames.push(homeDesk);

// ============================================================
// 2. HOME — MOBILE (390)
// ============================================================
const homeMob = al("VERTICAL", { name: "Home — Mobile (390)", bg: C.cream, w: 390, clip: true });
homeMob.appendChild(mobileNav());

const mobHero = al("VERTICAL", { name: "Hero", pad: [28, 20, 36, 20], w: 390, gap: 18 });
mobHero.appendChild(txt("Hold on to the laugh nobody posed for.", {
  style: "Semi Bold",
  size: 32,
  lh: 38,
  ls: -2,
  color: C.plum,
  w: 350,
}));
mobHero.appendChild(txt(
  "Quiet, unhurried photography for weddings, family afternoons, and the gatherings you want to remember just as they felt.",
  { style: "Regular", size: 15, lh: 23, color: C.plum, w: 350 }
));
mobHero.appendChild(button("Book a session", { variant: "primary", w: 350, padV: 14 }));
mobHero.appendChild(imgSlot("img-hero", 350, 233, "Home — Mobile (390)", 12));
homeMob.appendChild(mobHero);

const mobPort = al("VERTICAL", { name: "Portfolio", pad: [20, 20, 40, 20], w: 390, gap: 20 });
mobPort.appendChild(txt("Recent sessions", { style: "Semi Bold", size: 24, lh: 30, ls: -1, color: C.plum }));
const mobChips = al("VERTICAL", { name: "Category Chips", w: 350, gap: 8 });
const mobChipsR1 = al("HORIZONTAL", { name: "Chips Row 1", gap: 8 });
for (const [idx, cat] of ["All", "Weddings", "Events"].entries()) {
  mobChipsR1.appendChild(chip(cat, { selected: idx === 0, padV: 7, padH: 14, size: 13 }));
}
const mobChipsR2 = al("HORIZONTAL", { name: "Chips Row 2", gap: 8 });
for (const cat of ["Portraits", "Family"]) {
  mobChipsR2.appendChild(chip(cat, { selected: false, padV: 7, padH: 14, size: 13 }));
}
mobChips.appendChild(mobChipsR1);
mobChips.appendChild(mobChipsR2);
mobPort.appendChild(mobChips);

for (const sc of sessionCards) {
  const card = al("VERTICAL", { name: `Session Card — ${sc.title}`, gap: 10, w: 350 });
  card.appendChild(imgSlot(sc.slot, 350, 233, "Home — Mobile (390)", 12));
  card.appendChild(txt(sc.title, { style: "Semi Bold", size: 18, lh: 24, color: C.plum, w: 350 }));
  card.appendChild(txt(sc.desc, { style: "Regular", size: 14, lh: 21, color: C.plum, w: 350 }));
  mobPort.appendChild(card);
}
homeMob.appendChild(mobPort);

// Mobile How a session works
const mobSteps = al("VERTICAL", { name: "How a Session Works", bg: C.blush, pad: [36, 20, 40, 20], w: 390, gap: 20 });
mobSteps.appendChild(txt("How a session works", { style: "Semi Bold", size: 24, lh: 30, ls: -1, color: C.plum }));
for (const [idx, st] of howSteps.entries()) {
  if (idx > 0) mobSteps.appendChild(rule(350, C.roseGold, 1));
  const row = al("VERTICAL", { name: `Step ${st.num}`, gap: 6, w: 350 });
  row.appendChild(txt(`${st.num} — ${st.title}`, { style: "Semi Bold", size: 16, lh: 22, color: C.plum, w: 350 }));
  row.appendChild(txt(st.body, { style: "Regular", size: 14, lh: 21, color: C.plum, w: 350 }));
  mobSteps.appendChild(row);
}
homeMob.appendChild(mobSteps);
homeMob.appendChild(mobileFooter());

homeMob.x = 1520;
homeMob.y = 0;
page.appendChild(homeMob);
topFrames.push(homeMob);

// ============================================================
// 3. WEDDINGS PORTFOLIO — DESKTOP (1440)
// ============================================================
const wedDesk = al("VERTICAL", { name: "Weddings Portfolio — Desktop (1440)", bg: C.cream, w: 1440, clip: true });
wedDesk.appendChild(desktopNav("Weddings"));

// Intro Header (plain description + booking button, no prices, no reviews)
const wedHead = al("HORIZONTAL", {
  name: "Weddings Intro",
  pad: [56, 120, 36, 120],
  w: 1440,
  mainAlign: "SPACE_BETWEEN",
  crossAlign: "MAX",
});
const wedText = al("VERTICAL", { name: "Description", gap: 14, w: 660 });
wedText.appendChild(txt("Weddings", { style: "Semi Bold", size: 44, lh: 52, ls: -2, color: C.plum }));
wedText.appendChild(txt(
  "From quiet morning preparations to the last walk along the lane, we stay close to the people you love and let the day move at its own pace. No checklists of stiff poses — just the warmth, laughter, and small glances you might otherwise miss.",
  { style: "Regular", size: 17, lh: 27, color: C.plum, w: 660 }
));
const wedCta = al("VERTICAL", { name: "Booking Action", gap: 10, crossAlign: "MAX" });
wedCta.appendChild(button("Book a wedding session", { variant: "primary", padV: 14, padH: 26 }));
wedCta.appendChild(txt("Ask for dates — full days and intimate ceremonies.", {
  style: "Regular",
  size: 14,
  color: C.plum,
}));
wedHead.appendChild(wedText);
wedHead.appendChild(wedCta);
wedDesk.appendChild(wedHead);

// Large Lead Photo
const wedLeadWrap = al("VERTICAL", { name: "Lead Photo Section", pad: [0, 120, 28, 120], w: 1440 });
wedLeadWrap.appendChild(imgSlot("img-wedding", 1200, 680, "Weddings Portfolio — Desktop (1440)", 16));
wedDesk.appendChild(wedLeadWrap);

// Editorial Gallery of 4 photos
const wedGal = al("VERTICAL", { name: "Editorial Gallery", pad: [0, 120, 72, 120], w: 1440, gap: 28 });

// Row 1: Wide couple sunset + stacked detail photo & quiet editorial paragraph
const galRow1 = al("HORIZONTAL", { name: "Gallery Row 1", w: 1200, gap: 28, crossAlign: "MIN" });
galRow1.appendChild(imgSlot("img-gallery-couple", 740, 493, "Weddings Portfolio — Desktop (1440)", 12));
const galSide = al("VERTICAL", { name: "Detail & Note", gap: 22, w: 432 });
galSide.appendChild(imgSlot("img-gallery-detail", 432, 288, "Weddings Portfolio — Desktop (1440)", 12));
const galNote = al("VERTICAL", { name: "Editorial Note", gap: 10, w: 432 });
galNote.appendChild(txt("Unposed from morning to dusk", {
  style: "Semi Bold",
  size: 20,
  lh: 26,
  color: C.plum,
  w: 432,
}));
galNote.appendChild(txt(
  "We work quietly alongside your guests, stepping in only when soft afternoon light or a quiet country lane invites ten unhurried minutes together before returning to the celebration.",
  { style: "Regular", size: 15, lh: 24, color: C.plum, w: 432 }
));
galSide.appendChild(galNote);
galRow1.appendChild(galSide);
wedGal.appendChild(galRow1);

// Row 2: Two balanced landscape gallery frames (evening celebration + golden-hour meadow)
const galRow2 = al("HORIZONTAL", { name: "Gallery Row 2", w: 1200, gap: 28 });
galRow2.appendChild(imgSlot("img-event", 586, 390, "Weddings Portfolio — Desktop (1440)", 12));
galRow2.appendChild(imgSlot("img-hero", 586, 390, "Weddings Portfolio — Desktop (1440)", 12));
wedGal.appendChild(galRow2);
wedDesk.appendChild(wedGal);

// Closing Booking Band
const wedBand = al("HORIZONTAL", {
  name: "Closing Booking Band",
  bg: C.blush,
  pad: [52, 120],
  w: 1440,
  mainAlign: "SPACE_BETWEEN",
  crossAlign: "CENTER",
});
const wedBandCopy = al("VERTICAL", { name: "Closing Text", gap: 10, w: 680 });
wedBandCopy.appendChild(txt("Planning a wedding day?", {
  style: "Semi Bold",
  size: 28,
  lh: 36,
  ls: -1,
  color: C.plum,
}));
wedBandCopy.appendChild(txt(
  "Write to tell us about your ceremony, the season you have in mind, and the people you want close. Ask for dates whenever you are ready.",
  { style: "Regular", size: 16, lh: 25, color: C.plum, w: 680 }
));
wedBand.appendChild(wedBandCopy);
wedBand.appendChild(button("Book a session", { variant: "primary", padV: 14, padH: 28 }));
wedDesk.appendChild(wedBand);
wedDesk.appendChild(desktopFooter());

wedDesk.x = 1990;
wedDesk.y = 0;
page.appendChild(wedDesk);
topFrames.push(wedDesk);

// ============================================================
// 4. BOOKING — MOBILE (390)
// ============================================================
const bookMob = al("VERTICAL", { name: "Booking — Mobile (390)", bg: C.cream, w: 390, clip: true });
bookMob.appendChild(mobileNav());

const bookBody = al("VERTICAL", { name: "Booking Form", pad: [28, 20, 44, 20], w: 390, gap: 24 });

const bookHead = al("VERTICAL", { name: "Heading", gap: 8, w: 350 });
bookHead.appendChild(txt("Book a session", { style: "Semi Bold", size: 28, lh: 34, ls: -1, color: C.plum }));
bookHead.appendChild(txt(
  "Choose the kind of session and the light you prefer. Ask for dates — we check your preferred day and confirm by email.",
  { style: "Regular", size: 14, lh: 21, color: C.plum, w: 350 }
));
bookBody.appendChild(bookHead);

// Session type custom chips (no native select)
const sessSec = al("VERTICAL", { name: "Session Type Chips", gap: 10, w: 350 });
sessSec.appendChild(txt("Choose a session", { style: "Semi Bold", size: 15, color: C.plum }));
const sessR1 = al("HORIZONTAL", { name: "Session Row 1", w: 350, gap: 10 });
sessR1.appendChild(chip("Wedding", { selected: true, w: 170, padV: 11 }));
sessR1.appendChild(chip("Event", { selected: false, w: 170, padV: 11 }));
const sessR2 = al("HORIZONTAL", { name: "Session Row 2", w: 350, gap: 10 });
sessR2.appendChild(chip("Portrait", { selected: false, w: 170, padV: 11 }));
sessR2.appendChild(chip("Family", { selected: false, w: 170, padV: 11 }));
sessSec.appendChild(sessR1);
sessSec.appendChild(sessR2);
bookBody.appendChild(sessSec);

// Preferred day custom weekday grid (neutral — no invented calendar dates!)
const daySec = al("VERTICAL", { name: "Preferred Day Grid", gap: 10, w: 350 });
const dayTop = al("HORIZONTAL", { name: "Day Label Row", w: 350, mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER" });
dayTop.appendChild(txt("Preferred day", { style: "Semi Bold", size: 15, color: C.plum }));
dayTop.appendChild(txt("Ask for dates", { style: "Regular", size: 13, color: C.plum }));
daySec.appendChild(dayTop);

const dayGrid = al("HORIZONTAL", { name: "Weekday Chips", w: 350, gap: 6 });
for (const d of ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]) {
  const isSel = d === "Sat";
  const pill = al("HORIZONTAL", {
    name: `Day — ${d}`,
    bg: isSel ? C.plum : C.cream,
    w: 44,
    h: 44,
    radius: 10,
    stroke: isSel ? C.plum : C.dustyRose,
    strokeWeight: 1.5,
    mainAlign: "CENTER",
    crossAlign: "CENTER",
  });
  pill.appendChild(txt(d, { style: isSel ? "Semi Bold" : "Medium", size: 13, color: isSel ? C.cream : C.plum }));
  dayGrid.appendChild(pill);
}
daySec.appendChild(dayGrid);
daySec.appendChild(chip("Flexible — suggest open dates", { selected: false, w: 350, padV: 10, size: 13 }));
bookBody.appendChild(daySec);

// Preferred time custom chips
const timeSec = al("VERTICAL", { name: "Preferred Time Chips", gap: 10, w: 350 });
timeSec.appendChild(txt("Preferred time of day", { style: "Semi Bold", size: 15, color: C.plum }));
const timeR1 = al("HORIZONTAL", { name: "Time Row 1", w: 350, gap: 10 });
timeR1.appendChild(chip("Morning light", { selected: false, w: 170, padV: 11, size: 14 }));
timeR1.appendChild(chip("Afternoon", { selected: false, w: 170, padV: 11, size: 14 }));
const timeR2 = al("HORIZONTAL", { name: "Time Row 2", w: 350, gap: 10 });
timeR2.appendChild(chip("Golden hour", { selected: true, w: 170, padV: 11, size: 14 }));
timeR2.appendChild(chip("Evening", { selected: false, w: 170, padV: 11, size: 14 }));
timeSec.appendChild(timeR1);
timeSec.appendChild(timeR2);
bookBody.appendChild(timeSec);

bookBody.appendChild(rule(350, C.roseGold, 1));

// Your details
const detSec = al("VERTICAL", { name: "Your Details", gap: 14, w: 350 });
detSec.appendChild(txt("Your details", { style: "Semi Bold", size: 16, color: C.plum }));
detSec.appendChild(inputField("Your name", "Enter your full name", { w: 350, focused: true }));
detSec.appendChild(inputField("Email address", "Enter your email address", { w: 350 }));
detSec.appendChild(inputField("A note about your day (optional)", "Setting, season, or anything you would like us to know", {
  w: 350,
  h: 92,
  multiline: true,
}));
detSec.appendChild(button("Send session request", { variant: "primary", w: 350, padV: 14 }));
detSec.appendChild(txt("No payment is taken here. We reply by email with available dates.", {
  style: "Regular",
  size: 13,
  lh: 19,
  color: C.plum,
  w: 350,
  align: "CENTER",
}));
bookBody.appendChild(detSec);
bookMob.appendChild(bookBody);
bookMob.appendChild(mobileFooter());

bookMob.x = 3510;
bookMob.y = 0;
page.appendChild(bookMob);
topFrames.push(bookMob);

// ============================================================
// 5. CONFIRMATION — MOBILE (390)
// ============================================================
const confMob = al("VERTICAL", { name: "Confirmation — Mobile (390)", bg: C.cream, w: 390, clip: true });
confMob.appendChild(mobileNav());

const confBody = al("VERTICAL", { name: "Confirmation Content", pad: [36, 20, 48, 20], w: 390, gap: 28 });

// Plain confirmation card
const confCard = al("VERTICAL", {
  name: "Confirmation Card",
  bg: C.blush,
  pad: [28, 22],
  radius: 16,
  stroke: C.roseGold,
  strokeWeight: 1,
  gap: 16,
  w: 350,
});
const checkCircle = al("HORIZONTAL", {
  name: "Check Badge",
  bg: C.plum,
  w: 40,
  h: 40,
  radius: 999,
  mainAlign: "CENTER",
  crossAlign: "CENTER",
});
checkCircle.appendChild(checkIcon(C.cream, 18));
confCard.appendChild(checkCircle);
confCard.appendChild(txt("Your session request is in", {
  style: "Semi Bold",
  size: 24,
  lh: 30,
  ls: -1,
  color: C.plum,
  w: 306,
}));
confCard.appendChild(txt(
  "Thank you for writing to Wrenhollow Photography. We have your session preferences and will check open dates for you.",
  { style: "Regular", size: 15, lh: 23, color: C.plum, w: 306 }
));
confCard.appendChild(rule(306, C.roseGold, 1));

const sumList = al("VERTICAL", { name: "Request Summary", gap: 10, w: 306 });
for (const [k, v] of [
  ["Session", "Wedding"],
  ["Preferred day", "Saturday (Ask for dates)"],
  ["Preferred time", "Golden hour"],
]) {
  const row = al("HORIZONTAL", { name: `Row — ${k}`, w: 306, mainAlign: "SPACE_BETWEEN" });
  row.appendChild(txt(k, { style: "Regular", size: 14, color: C.plum }));
  row.appendChild(txt(v, { style: "Semi Bold", size: 14, color: C.plum }));
  sumList.appendChild(row);
}
confCard.appendChild(sumList);
confBody.appendChild(confCard);

// What happens next (plain prose on cream ground)
const nextSec = al("VERTICAL", { name: "What Happens Next", gap: 14, w: 350 });
nextSec.appendChild(txt("What happens next", { style: "Semi Bold", size: 19, lh: 25, color: C.plum }));
for (const line of [
  "1. We read your note carefully and check upcoming availability.",
  "2. You will receive a personal email with open dates and a simple outline for your session.",
  "3. Once a date feels right, we plan the light and setting together at your pace.",
]) {
  nextSec.appendChild(txt(line, { style: "Regular", size: 15, lh: 23, color: C.plum, w: 350 }));
}
confBody.appendChild(nextSec);

const confActions = al("VERTICAL", { name: "Actions", gap: 14, w: 350, crossAlign: "CENTER" });
confActions.appendChild(button("Back to home", { variant: "primary", w: 350, padV: 14 }));
confActions.appendChild(txt("Browse wedding portfolio", { style: "Medium", size: 14, color: C.plum, underline: true }));
confBody.appendChild(confActions);
confMob.appendChild(confBody);
confMob.appendChild(mobileFooter());

confMob.x = 3980;
confMob.y = 0;
page.appendChild(confMob);
topFrames.push(confMob);

// ============================================================
// 6. CONTACT — DESKTOP (1440)
// ============================================================
const contDesk = al("VERTICAL", { name: "Contact — Desktop (1440)", bg: C.cream, w: 1440, clip: true });
contDesk.appendChild(desktopNav("Contact"));

const contMain = al("HORIZONTAL", {
  name: "Contact Layout",
  pad: [64, 120, 84, 120],
  w: 1440,
  gap: 72,
  crossAlign: "MIN",
});

// Left column: plain note + studio photo (no invented address or phone)
const contLeft = al("VERTICAL", { name: "Contact Note & Studio", gap: 22, w: 480 });
contLeft.appendChild(txt("Get in touch", { style: "Semi Bold", size: 42, lh: 50, ls: -2, color: C.plum }));
contLeft.appendChild(txt(
  "Whether you have a wedding season in mind, want to plan a quiet portrait session, or are still figuring out what kind of afternoon would suit your family, write to us here. We read every message ourselves and reply by email.",
  { style: "Regular", size: 16, lh: 26, color: C.plum, w: 480 }
));
contLeft.appendChild(txt(
  "Ask for dates — we photograph weddings, events, portraits, and family sessions by arrangement.",
  { style: "Medium", size: 15, lh: 24, color: C.plum, w: 480 }
));
contLeft.appendChild(imgSlot("img-studio", 480, 320, "Contact — Desktop (1440)", 16));
contMain.appendChild(contLeft);

// Right column: Enquiry form
const contForm = al("VERTICAL", {
  name: "Enquiry Form",
  bg: C.blush,
  pad: 40,
  radius: 20,
  stroke: C.roseGold,
  strokeWeight: 1,
  gap: 20,
  w: 648,
});
contForm.appendChild(txt("Send an enquiry", { style: "Semi Bold", size: 22, lh: 28, color: C.plum }));

const formRow1 = al("HORIZONTAL", { name: "Name & Email", w: 568, gap: 16 });
formRow1.appendChild(inputField("Your name", "Enter your full name", { w: 276 }));
formRow1.appendChild(inputField("Email address", "Enter your email address", { w: 276 }));
contForm.appendChild(formRow1);

const topicSec = al("VERTICAL", { name: "Enquiry Topic Chips", gap: 10, w: 568 });
topicSec.appendChild(txt("What are you enquiring about?", { style: "Medium", size: 14, color: C.plum }));
const topicRow = al("HORIZONTAL", { name: "Topic Chips", gap: 8 });
for (const [idx, topic] of ["Wedding", "Event", "Portrait", "Family", "General note"].entries()) {
  topicRow.appendChild(chip(topic, { selected: idx === 0, surface: C.cream, padV: 8, padH: 15, size: 13 }));
}
topicSec.appendChild(topicRow);
contForm.appendChild(topicSec);

contForm.appendChild(inputField(
  "Your message",
  "Tell us a little about the people, the setting, or the season you are hoping for.",
  { w: 568, h: 136, multiline: true }
));

const formFoot = al("HORIZONTAL", {
  name: "Submit Row",
  w: 568,
  mainAlign: "SPACE_BETWEEN",
  crossAlign: "CENTER",
});
formFoot.appendChild(button("Send enquiry", { variant: "primary", padV: 14, padH: 28 }));
formFoot.appendChild(txt("We reply by email with available dates.", {
  style: "Regular",
  size: 13,
  color: C.plum,
}));
contForm.appendChild(formFoot);
contMain.appendChild(contForm);
contDesk.appendChild(contMain);
contDesk.appendChild(desktopFooter());

contDesk.x = 4450;
contDesk.y = 0;
page.appendChild(contDesk);
topFrames.push(contDesk);

// ============================================================
// 7. INTERACTIVE STATES & DARK THEME STRIP (1440)
// ============================================================
const statesFrame = al("VERTICAL", {
  name: "Interactive States & Dark Theme Strip",
  bg: C.cream,
  w: 1440,
  stroke: C.roseGold,
  strokeWeight: 1,
  clip: true,
});

function stateGroup(title, dark, children) {
  const col = al("VERTICAL", { name: `States — ${title}`, gap: 12 });
  col.appendChild(txt(title, { style: "Semi Bold", size: 14, color: dark ? C.blush : C.plum }));
  const row = al("HORIZONTAL", { name: "Items", gap: 12, crossAlign: "CENTER" });
  for (const ch of children) row.appendChild(ch);
  col.appendChild(row);
  return col;
}

function linkState(label, opts = {}) {
  const dark = !!opts.dark;
  const fg = dark ? (opts.hover ? C.cream : C.roseGold) : C.plum;
  const t = txt(label, {
    style: opts.hover ? "Semi Bold" : "Medium",
    size: 14,
    color: fg,
    underline: !!opts.hover,
  });
  if (opts.focus) {
    const ring = al("HORIZONTAL", {
      name: `Link Focus — ${label}`,
      bg: dark ? C.darkGround : C.cream,
      pad: [5, 10],
      radius: 6,
      stroke: dark ? C.roseGold : C.plum,
      strokeWeight: 2,
      mainAlign: "CENTER",
      crossAlign: "CENTER",
    });
    ring.appendChild(t);
    return ring;
  }
  return t;
}

function swatchBar(stops, dark) {
  const bar = al("HORIZONTAL", { name: "Palette Swatches", gap: 10, crossAlign: "CENTER" });
  for (const hex of stops) {
    const sw = al("HORIZONTAL", { name: `Swatch ${hex}`, gap: 6, crossAlign: "CENTER" });
    const dot = figma.createRectangle();
    dot.resize(18, 18);
    dot.cornerRadius = 5;
    dot.fills = solid(hex);
    setStroke(dot, dark ? C.roseGold : C.dustyRose, 1);
    sw.appendChild(dot);
    sw.appendChild(txt(hex, { style: "Medium", size: 12, color: dark ? C.blush : C.plum }));
    bar.appendChild(sw);
  }
  return bar;
}

// --- Light Theme Band ---
const lightBand = al("VERTICAL", { name: "Light Theme States", bg: C.cream, pad: [40, 64, 44, 64], w: 1440, gap: 26 });
const lightHead = al("HORIZONTAL", { name: "Light Header", w: 1312, mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER" });
lightHead.appendChild(txt("Interactive states — Light theme", { style: "Semi Bold", size: 20, color: C.plum }));
lightHead.appendChild(swatchBar([C.cream, C.blush, C.roseGold, C.dustyRose, C.plum], false));
lightBand.appendChild(lightHead);

const lightRow1 = al("HORIZONTAL", { name: "Light Row 1", w: 1312, gap: 44, crossAlign: "MIN" });
lightRow1.appendChild(stateGroup("Buttons", false, [
  button("Default", { variant: "primary", padV: 10, padH: 18, size: 14 }),
  button("Hover", { variant: "primaryHover", padV: 10, padH: 18, size: 14 }),
  button("Focus", { variant: "primary", padV: 10, padH: 18, size: 14, focus: true }),
  button("Secondary", { variant: "secondary", padV: 10, padH: 18, size: 14 }),
]));
lightRow1.appendChild(stateGroup("Chips", false, [
  chip("Default"),
  chip("Hover", { hover: true }),
  chip("Focus", { focus: true }),
  chip("Selected", { selected: true }),
]));
lightRow1.appendChild(stateGroup("Theme toggle", false, [
  themeToggle({ dark: false }),
  themeToggle({ dark: false, hover: true }),
  themeToggle({ dark: false, focus: true }),
]));
lightBand.appendChild(lightRow1);

const lightRow2 = al("HORIZONTAL", { name: "Light Row 2", w: 1312, gap: 44, crossAlign: "MIN" });
lightRow2.appendChild(stateGroup("Links", false, [
  linkState("Default link"),
  linkState("Hover link", { hover: true }),
  linkState("Focus link", { focus: true }),
]));
lightRow2.appendChild(stateGroup("Inputs", false, [
  inputField("", "Default input", { w: 220, h: 42 }),
  inputField("", "Focused input", { w: 220, h: 42, focused: true }),
  inputField("", "Filled value", { w: 220, h: 42, filled: true }),
]));
lightBand.appendChild(lightRow2);
statesFrame.appendChild(lightBand);

statesFrame.appendChild(rule(1440, C.dustyRose, 1));

// --- Dark Theme Band (matching dark theme built from rose-gold stops) ---
const darkBand = al("VERTICAL", { name: "Dark Theme States", bg: C.darkGround, pad: [40, 64, 48, 64], w: 1440, gap: 28 });
const darkHead = al("HORIZONTAL", { name: "Dark Header", w: 1312, mainAlign: "SPACE_BETWEEN", crossAlign: "CENTER" });
darkHead.appendChild(txt("Interactive states — Dark theme (same Rose Gold stops)", {
  style: "Semi Bold",
  size: 20,
  color: C.cream,
}));
darkHead.appendChild(swatchBar([C.darkGround, C.darkSurface, C.plum, C.dustyRose, C.roseGold, C.blush, C.cream], true));
darkBand.appendChild(darkHead);

const darkRow1 = al("HORIZONTAL", { name: "Dark Row 1", w: 1312, gap: 44, crossAlign: "MIN" });
darkRow1.appendChild(stateGroup("Buttons", true, [
  button("Default", { variant: "darkPrimary", padV: 10, padH: 18, size: 14 }),
  button("Hover", { variant: "darkHover", padV: 10, padH: 18, size: 14 }),
  button("Focus", { variant: "darkPrimary", padV: 10, padH: 18, size: 14, focus: true, ringGap: C.darkGround, ringColor: C.roseGold }),
  button("Secondary", { variant: "darkSecondary", padV: 10, padH: 18, size: 14 }),
]));
darkRow1.appendChild(stateGroup("Chips", true, [
  chip("Default", { dark: true }),
  chip("Hover", { dark: true, hover: true }),
  chip("Focus", { dark: true, focus: true }),
  chip("Selected", { dark: true, selected: true }),
]));
darkRow1.appendChild(stateGroup("Theme toggle", true, [
  themeToggle({ dark: true }),
  themeToggle({ dark: true, hover: true }),
  themeToggle({ dark: true, focus: true }),
]));
darkBand.appendChild(darkRow1);

const darkRow2 = al("HORIZONTAL", { name: "Dark Row 2", w: 1312, gap: 44, crossAlign: "MIN" });
darkRow2.appendChild(stateGroup("Links", true, [
  linkState("Default link", { dark: true }),
  linkState("Hover link", { dark: true, hover: true }),
  linkState("Focus link", { dark: true, focus: true }),
]));
darkRow2.appendChild(stateGroup("Inputs", true, [
  inputField("", "Default input", { dark: true, w: 220, h: 42 }),
  inputField("", "Focused input", { dark: true, w: 220, h: 42, focused: true }),
  inputField("", "Filled value", { dark: true, w: 220, h: 42, filled: true }),
]));
darkBand.appendChild(darkRow2);

// Mini Dark Theme Page Preview Strip (shows dark nav + hero typography & button contrast in context)
const darkPreview = al("VERTICAL", {
  name: "Dark Theme Page Preview",
  bg: C.darkSurface,
  radius: 16,
  stroke: C.plum,
  strokeWeight: 1,
  w: 1312,
  clip: true,
});
const dpNav = al("HORIZONTAL", {
  name: "Dark Nav Preview",
  bg: C.darkGround,
  pad: [16, 32],
  w: 1312,
  mainAlign: "SPACE_BETWEEN",
  crossAlign: "CENTER",
});
dpNav.appendChild(txt("Wrenhollow Photography", { style: "Semi Bold", size: 16, color: C.cream }));
const dpLinks = al("HORIZONTAL", { name: "Links", gap: 24, crossAlign: "CENTER" });
for (const l of ["Home", "Weddings", "Booking", "Contact"]) {
  dpLinks.appendChild(txt(l, { style: l === "Home" ? "Semi Bold" : "Medium", size: 14, color: l === "Home" ? C.cream : C.blush }));
}
dpNav.appendChild(dpLinks);
const dpRight = al("HORIZONTAL", { name: "Controls", gap: 12, crossAlign: "CENTER" });
dpRight.appendChild(themeToggle({ dark: true }));
dpRight.appendChild(button("Book a session", { variant: "darkPrimary", padV: 8, padH: 18, size: 13 }));
dpNav.appendChild(dpRight);
darkPreview.appendChild(dpNav);
darkPreview.appendChild(rule(1312, C.plum, 1));

const dpHero = al("HORIZONTAL", {
  name: "Dark Hero Preview",
  pad: [28, 32],
  w: 1312,
  mainAlign: "SPACE_BETWEEN",
  crossAlign: "CENTER",
});
const dpCopy = al("VERTICAL", { name: "Copy", gap: 10, w: 720 });
dpCopy.appendChild(txt("Hold on to the laugh nobody posed for.", {
  style: "Semi Bold",
  size: 28,
  lh: 34,
  ls: -1,
  color: C.cream,
}));
dpCopy.appendChild(txt(
  "Quiet, unhurried photography for weddings, family afternoons, and the gatherings you want to remember just as they felt.",
  { style: "Regular", size: 15, lh: 23, color: C.blush, w: 680 }
));
dpHero.appendChild(dpCopy);
const dpBtns = al("HORIZONTAL", { name: "Actions", gap: 16, crossAlign: "CENTER" });
dpBtns.appendChild(button("Book a session", { variant: "darkPrimary", padV: 12, padH: 22, size: 14 }));
dpBtns.appendChild(chip("Weddings", { dark: true, selected: true }));
dpBtns.appendChild(chip("Family", { dark: true }));
dpHero.appendChild(dpBtns);
darkPreview.appendChild(dpHero);
darkBand.appendChild(darkPreview);

statesFrame.appendChild(darkBand);

// Position states strip cleanly below the tallest top-row frame (zero overlap)
const maxBottom = Math.max(...topFrames.map((f) => f.y + f.height));
statesFrame.x = 0;
statesFrame.y = Math.ceil(maxBottom) + 120;
page.appendChild(statesFrame);
topFrames.push(statesFrame);

return {
  pageId: page.id,
  pageName: page.name,
  frames: topFrames.map((f) => ({
    name: f.name,
    id: f.id,
    x: f.x,
    y: f.y,
    width: Math.round(f.width),
    height: Math.round(f.height),
  })),
  imageSlots,
  imageSlotCount: imageSlots.length,
};
