const PAL = {
  ice:   { r: 0xE0/255, g: 0xF7/255, b: 0xFF/255 },
  sky:   { r: 0x7F/255, g: 0xD4/255, b: 0xF5/255 },
  ocean: { r: 0x2A/255, g: 0x8F/255, b: 0xD8/255 },
  cobalt:{ r: 0x14/255, g: 0x46/255, b: 0xA0/255 },
  navy:  { r: 0x0A/255, g: 0x1A/255, b: 0x4A/255 },
  white: { r: 1, g: 1, b: 1 }
};

const solid = (c, opacity = 1) => [{ type: "SOLID", color: c, opacity }];

for (const style of ["Regular", "Medium", "Semi Bold", "Bold"]) {
  await figma.loadFontAsync({ family: "Inter", style });
}

const page = figma.currentPage;
page.name = "Quandong Bookkeeping Co — Showcase";
for (const child of [...page.children]) child.remove();

function vBox(name, o = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = "VERTICAL";
  f.fills = o.fills !== undefined ? o.fills : [];
  if (o.width) {
    f.resize(o.width, o.fixedH || 100);
    f.counterAxisSizingMode = "FIXED";
  } else {
    f.counterAxisSizingMode = "AUTO";
  }
  f.primaryAxisSizingMode = o.fixedH ? "FIXED" : "AUTO";
  f.itemSpacing = o.gap ?? 0;
  f.paddingTop = o.pt ?? o.py ?? o.p ?? 0;
  f.paddingBottom = o.pb ?? o.py ?? o.p ?? 0;
  f.paddingLeft = o.pl ?? o.px ?? o.p ?? 0;
  f.paddingRight = o.pr ?? o.px ?? o.p ?? 0;
  if (o.align) f.counterAxisAlignItems = o.align;
  if (o.justify) f.primaryAxisAlignItems = o.justify;
  if (o.radius) f.cornerRadius = o.radius;
  if (o.stroke) {
    f.strokes = solid(o.stroke, o.strokeOpacity ?? 1);
    f.strokeWeight = o.strokeWeight ?? 1;
    f.strokeAlign = o.strokeWeight === 3 ? "OUTSIDE" : "INSIDE";
  }
  f.clipsContent = o.clip ?? false;
  return f;
}

function hBox(name, o = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = "HORIZONTAL";
  f.fills = o.fills !== undefined ? o.fills : [];
  if (o.width) {
    f.resize(o.width, o.fixedH || 40);
    f.primaryAxisSizingMode = "FIXED";
  } else {
    f.primaryAxisSizingMode = "AUTO";
  }
  f.counterAxisSizingMode = o.fixedH ? "FIXED" : "AUTO";
  if (o.wrap) {
    f.layoutWrap = "WRAP";
    f.counterAxisSpacing = o.rowGap ?? o.gap ?? 10;
  }
  f.itemSpacing = o.gap ?? 0;
  f.paddingTop = o.pt ?? o.py ?? o.p ?? 0;
  f.paddingBottom = o.pb ?? o.py ?? o.p ?? 0;
  f.paddingLeft = o.pl ?? o.px ?? o.p ?? 0;
  f.paddingRight = o.pr ?? o.px ?? o.p ?? 0;
  if (o.align) f.counterAxisAlignItems = o.align;
  if (o.justify) f.primaryAxisAlignItems = o.justify;
  if (o.radius) f.cornerRadius = o.radius;
  if (o.stroke) {
    f.strokes = solid(o.stroke, o.strokeOpacity ?? 1);
    f.strokeWeight = o.strokeWeight ?? 1;
    f.strokeAlign = o.strokeWeight === 3 ? "OUTSIDE" : "INSIDE";
  }
  f.clipsContent = o.clip ?? false;
  return f;
}

function label(text, o = {}) {
  const t = figma.createText();
  t.name = o.name || text.slice(0, 32);
  t.fontName = { family: "Inter", style: o.weight || "Regular" };
  t.fontSize = o.size || 16;
  if (o.lh) t.lineHeight = { value: o.lh, unit: "PIXELS" };
  if (o.ls) t.letterSpacing = { value: o.ls, unit: "PERCENT" };
  t.fills = solid(o.color || PAL.navy, o.opacity ?? 1);
  if (o.underline) t.textDecoration = "UNDERLINE";
  t.characters = text;
  t.textAutoResize = "WIDTH_AND_HEIGHT";
  return t;
}

function para(text, width, o = {}) {
  const t = figma.createText();
  t.name = o.name || text.slice(0, 32);
  t.fontName = { family: "Inter", style: o.weight || "Regular" };
  t.fontSize = o.size || 16;
  t.lineHeight = { value: o.lh || Math.round((o.size || 16) * 1.5), unit: "PIXELS" };
  if (o.ls) t.letterSpacing = { value: o.ls, unit: "PERCENT" };
  t.fills = solid(o.color || PAL.navy, o.opacity ?? 1);
  if (o.align) t.textAlignHorizontal = o.align;
  t.characters = text;
  t.resize(width, 10);
  t.textAutoResize = "HEIGHT";
  return t;
}

function addFill(p, c) {
  p.appendChild(c);
  c.layoutSizingHorizontal = "FILL";
  if (c.type === "TEXT") c.layoutSizingVertical = "HUG";
  return c;
}

function addHug(p, c) {
  p.appendChild(c);
  if (c.type === "TEXT") {
    c.layoutSizingHorizontal = "HUG";
    c.layoutSizingVertical = "HUG";
  }
  return c;
}

function divider(color = PAL.sky, weight = 1, opacity = 1) {
  const r = figma.createRectangle();
  r.name = "Divider";
  r.resize(100, weight);
  r.fills = solid(color, opacity);
  return r;
}

function rule(w, h = 3, color = PAL.ocean) {
  const r = figma.createRectangle();
  r.name = "Rule";
  r.resize(w, h);
  r.fills = solid(color);
  return r;
}

function moonIcon(color) {
  const b = figma.createFrame();
  b.name = "Moon Icon";
  b.resize(18, 18);
  b.fills = [];
  const v = figma.createVector();
  v.vectorPaths = [{
    windingRule: "NONZERO",
    data: "M 14.2 11.4 C 13.1 11.9 11.9 12.1 10.6 12.1 C 6.6 12.1 3.4 8.9 3.4 4.9 C 3.4 3.6 3.7 2.4 4.2 1.3 C 1.7 2.6 0.2 5.3 0.2 8.4 C 0.2 12.8 3.8 16.4 8.2 16.4 C 11.3 16.4 13.9 14.6 15.2 12.0 C 14.9 11.8 14.5 11.6 14.2 11.4 Z"
  }];
  v.fills = solid(color);
  v.strokes = [];
  v.x = 1; v.y = 1;
  b.appendChild(v);
  return b;
}

function sunIcon(color) {
  const b = figma.createFrame();
  b.name = "Sun Icon";
  b.resize(18, 18);
  b.fills = [];
  const core = figma.createEllipse();
  core.resize(8, 8);
  core.x = 5; core.y = 5;
  core.fills = solid(color);
  b.appendChild(core);
  for (const [x, y, w, h] of [
    [8.25, 0.5, 1.5, 3], [8.25, 14.5, 1.5, 3],
    [0.5, 8.25, 3, 1.5], [14.5, 8.25, 3, 1.5],
    [2.6, 2.6, 2, 2], [13.4, 2.6, 2, 2],
    [2.6, 13.4, 2, 2], [13.4, 13.4, 2, 2]
  ]) {
    const ray = figma.createRectangle();
    ray.resize(w, h); ray.x = x; ray.y = y; ray.cornerRadius = 1;
    ray.fills = solid(color);
    b.appendChild(ray);
  }
  return b;
}

function themeToggle(mode = "light", state = "default") {
  const d = mode === "dark";
  let bg = d ? solid(PAL.cobalt, 0.35) : solid(PAL.white);
  let stroke = d ? PAL.sky : PAL.cobalt;
  let sw = 1.5;
  if (state === "hover") {
    bg = d ? solid(PAL.sky, 0.25) : solid(PAL.sky, 0.45);
    stroke = d ? PAL.ice : PAL.navy;
  } else if (state === "focus") {
    bg = d ? solid(PAL.cobalt, 0.45) : solid(PAL.white);
    stroke = d ? PAL.ice : PAL.ocean;
    sw = 3;
  }
  const btn = hBox("Theme Toggle", {
    width: 40, fixedH: 40, fills: bg, stroke, strokeWeight: sw,
    radius: 6, align: "CENTER", justify: "CENTER"
  });
  btn.appendChild(d ? sunIcon(PAL.ice) : moonIcon(PAL.navy));
  return btn;
}

function primaryBtn(text, o = {}) {
  const d = o.theme === "dark";
  const st = o.state || "default";
  let bg = solid(PAL.cobalt), txt = PAL.white, stroke = d ? PAL.sky : null, sw = d ? 1.5 : 0;
  if (!d) {
    if (st === "hover") bg = solid(PAL.navy);
    if (st === "focus") { stroke = PAL.ocean; sw = 3; }
  } else {
    if (st === "hover") { bg = solid(PAL.sky); txt = PAL.navy; stroke = PAL.sky; sw = 1.5; }
    if (st === "focus") { stroke = PAL.ice; sw = 3; }
  }
  const b = hBox(`Button — ${text}`, {
    fills: bg, stroke, strokeWeight: sw, radius: 6,
    px: o.px ?? 24, py: o.py ?? 13, align: "CENTER", justify: "CENTER",
    width: o.fullWidth
  });
  addHug(b, label(text, { size: 16, lh: 22, weight: "Semi Bold", color: txt }));
  return b;
}

function secondaryBtn(text, o = {}) {
  const d = o.theme === "dark";
  const st = o.state || "default";
  let bg = d ? solid(PAL.navy) : solid(PAL.white);
  let txt = d ? PAL.ice : PAL.cobalt;
  let stroke = d ? PAL.sky : PAL.cobalt, sw = 1.5;
  if (!d) {
    if (st === "hover") { bg = solid(PAL.sky, 0.35); txt = PAL.navy; stroke = PAL.navy; }
    if (st === "focus") { stroke = PAL.ocean; sw = 3; }
  } else {
    if (st === "hover") { bg = solid(PAL.cobalt, 0.5); txt = PAL.white; stroke = PAL.ice; }
    if (st === "focus") { stroke = PAL.ice; sw = 3; }
  }
  const b = hBox(`Secondary — ${text}`, {
    fills: bg, stroke, strokeWeight: sw, radius: 6,
    px: o.px ?? 22, py: o.py ?? 12, align: "CENTER", justify: "CENTER",
    width: o.fullWidth
  });
  addHug(b, label(text, { size: 16, lh: 22, weight: "Semi Bold", color: txt }));
  return b;
}

function choiceChip(text, o = {}) {
  const d = o.theme === "dark";
  const st = o.state || "default";
  let bg, txt, stroke, sw = 1.5;
  if (!d) {
    if (st === "selected") { bg = solid(PAL.cobalt); txt = PAL.white; stroke = PAL.cobalt; }
    else if (st === "hover") { bg = solid(PAL.sky, 0.45); txt = PAL.navy; stroke = PAL.navy; }
    else if (st === "focus") { bg = solid(PAL.white); txt = PAL.navy; stroke = PAL.ocean; sw = 3; }
    else { bg = solid(PAL.white); txt = PAL.navy; stroke = PAL.cobalt; }
  } else {
    if (st === "selected") { bg = solid(PAL.sky); txt = PAL.navy; stroke = PAL.sky; }
    else if (st === "hover") { bg = solid(PAL.cobalt, 0.5); txt = PAL.white; stroke = PAL.ice; }
    else if (st === "focus") { bg = solid(PAL.navy); txt = PAL.ice; stroke = PAL.ice; sw = 3; }
    else { bg = solid(PAL.navy); txt = PAL.ice; stroke = PAL.sky; }
  }
  const c = hBox(`Chip — ${text}`, {
    fills: bg, stroke, strokeWeight: sw, radius: 6,
    px: 16, py: 11, align: "CENTER", justify: "CENTER"
  });
  addHug(c, label(text, { size: 15, lh: 22, weight: st === "selected" ? "Semi Bold" : "Medium", color: txt }));
  return c;
}

function formField(fieldLabel, value, width, o = {}) {
  const d = o.theme === "dark";
  const st = o.state || "default";
  const wrap = vBox(`Field — ${fieldLabel}`, { width, gap: 6 });
  addHug(wrap, label(fieldLabel, { size: 14, lh: 20, weight: "Semi Bold", color: d ? PAL.ice : PAL.navy }));
  let bg = d ? solid(PAL.cobalt, 0.25) : solid(PAL.white);
  let stroke = d ? PAL.sky : PAL.cobalt, sw = 1.5;
  let txt = d ? PAL.sky : PAL.cobalt;
  if (st === "filled") txt = d ? PAL.ice : PAL.navy;
  else if (st === "focus") { stroke = d ? PAL.ice : PAL.ocean; sw = 3; txt = d ? PAL.ice : PAL.navy; }
  const box = vBox("Input Box", {
    width, fills: bg, stroke, strokeWeight: sw, radius: 6,
    px: 14, py: 12, fixedH: o.textarea ? 104 : undefined
  });
  addFill(box, para(value, width - 28, { size: 15, lh: 22, color: txt }));
  addFill(wrap, box);
  return wrap;
}

function chipGroup(title, options, selected, width, theme = "light") {
  const grp = vBox(`Chips — ${title}`, { width, gap: 10 });
  addFill(grp, para(title, width, { size: 15, lh: 22, weight: "Semi Bold", color: theme === "dark" ? PAL.ice : PAL.navy }));
  const row = hBox("Chips Wrap", { width, gap: 10, rowGap: 10, wrap: true });
  for (const opt of options) {
    row.appendChild(choiceChip(opt, { theme, state: opt === selected ? "selected" : "default" }));
  }
  grp.appendChild(row);
  return grp;
}

function desktopNav(active) {
  const bar = vBox("Navigation Bar", { width: 1440, fills: solid(PAL.ice) });
  const inner = hBox("Nav Container", { width: 1440, px: 80, py: 18, align: "CENTER", justify: "SPACE_BETWEEN" });
  const brand = hBox("Wordmark", { gap: 10, align: "CENTER" });
  const mark = figma.createRectangle();
  mark.name = "Brand Mark"; mark.resize(10, 22); mark.cornerRadius = 3; mark.fills = solid(PAL.cobalt);
  brand.appendChild(mark);
  addHug(brand, label("Quandong Bookkeeping Co", { size: 18, lh: 24, weight: "Bold", color: PAL.navy }));
  inner.appendChild(brand);

  const right = hBox("Nav Actions", { gap: 32, align: "CENTER" });
  for (const item of ["Home", "Services", "Contact"]) {
    const on = item === active;
    const w = vBox(`Nav — ${item}`, { gap: 4 });
    addHug(w, label(item, { size: 16, lh: 22, weight: on ? "Semi Bold" : "Medium", color: on ? PAL.cobalt : PAL.navy }));
    if (on) {
      const u = rule(24, 2, PAL.cobalt);
      w.appendChild(u);
      u.layoutSizingHorizontal = "FILL";
    }
    right.appendChild(w);
  }
  right.appendChild(themeToggle("light", "default"));
  inner.appendChild(right);
  addFill(bar, inner);
  addFill(bar, divider(PAL.sky, 1, 0.9));
  return bar;
}

function mobileNav(rightText = "Menu") {
  const bar = vBox("Mobile Navigation", { width: 390, fills: solid(PAL.ice) });
  const inner = hBox("Mobile Nav Inner", { width: 390, px: 20, py: 14, align: "CENTER", justify: "SPACE_BETWEEN" });
  addHug(inner, label("Quandong Bookkeeping Co", { size: 15, lh: 20, weight: "Bold", color: PAL.navy }));
  const controls = hBox("Mobile Controls", { gap: 8, align: "CENTER" });
  controls.appendChild(themeToggle("light", "default"));
  const m = hBox("Menu Button", {
    fills: solid(PAL.white), stroke: PAL.cobalt, strokeWeight: 1.5,
    radius: 6, px: 12, py: 9, align: "CENTER", justify: "CENTER"
  });
  addHug(m, label(rightText, { size: 14, lh: 20, weight: "Semi Bold", color: PAL.navy }));
  controls.appendChild(m);
  inner.appendChild(controls);
  addFill(bar, inner);
  addFill(bar, divider(PAL.sky, 1, 0.9));
  return bar;
}

function desktopFooter() {
  const foot = vBox("Footer", { width: 1440, fills: solid(PAL.navy), px: 80, py: 56, gap: 32 });
  const top = hBox("Footer Top", { width: 1280, justify: "SPACE_BETWEEN", align: "MIN" });
  const left = vBox("Footer Brand", { width: 520, gap: 12 });
  addHug(left, label("Quandong Bookkeeping Co", { size: 20, lh: 26, weight: "Bold", color: PAL.ice }));
  addFill(left, para(
    "Ongoing bookkeeping, BAS preparation, and payroll administration for small businesses. Enquiries answered by email.",
    520, { size: 15, lh: 24, color: PAL.sky }
  ));
  top.appendChild(left);
  const links = hBox("Footer Links", { gap: 36, align: "CENTER" });
  for (const item of ["Home", "Services", "Contact"]) {
    addHug(links, label(item, { size: 15, lh: 22, weight: "Medium", color: PAL.ice }));
  }
  top.appendChild(links);
  addFill(foot, top);
  addFill(foot, divider(PAL.cobalt, 1, 0.8));
  const bot = hBox("Footer Bottom", { width: 1280, justify: "SPACE_BETWEEN", align: "CENTER" });
  addHug(bot, label("Quandong Bookkeeping Co — Bookkeeping and payroll administration only. No tax advice provided.", { size: 14, lh: 20, color: PAL.sky }));
  addHug(bot, label("Book a chat", { size: 14, lh: 20, weight: "Semi Bold", color: PAL.ice, underline: true }));
  addFill(foot, bot);
  return foot;
}

function mobileFooter() {
  const foot = vBox("Mobile Footer", { width: 390, fills: solid(PAL.navy), px: 24, py: 40, gap: 20 });
  addHug(foot, label("Quandong Bookkeeping Co", { size: 18, lh: 24, weight: "Bold", color: PAL.ice }));
  addFill(foot, para("Ongoing bookkeeping, BAS preparation, and payroll administration for small businesses.", 342, { size: 14, lh: 22, color: PAL.sky }));
  const links = hBox("Mobile Footer Links", { gap: 24 });
  for (const item of ["Home", "Services", "Contact"]) {
    addHug(links, label(item, { size: 14, lh: 20, weight: "Medium", color: PAL.ice }));
  }
  foot.appendChild(links);
  addFill(foot, divider(PAL.cobalt, 1, 0.8));
  addFill(foot, para("Bookkeeping and payroll administration only. No tax advice provided.", 342, { size: 13, lh: 20, color: PAL.sky }));
  return foot;
}

const servicesData = [
  {
    title: "Bookkeeping",
    body: "Weekly bank and card reconciliation, supplier bill tracking, and clean document filing so your accounts always match what actually happened in the business.",
    link: "Read what bookkeeping covers"
  },
  {
    title: "BAS and reporting",
    body: "Activity statement figures prepared ahead of schedule, alongside a plain monthly profit and cash summary you can review without digging through spreadsheets.",
    link: null
  },
  {
    title: "Payroll",
    body: "Regular pay runs, leave tracking, and superannuation records handled carefully so your staff are paid accurately and on time every pay cycle.",
    link: null
  }
];

const stepsData = [
  {
    step: "Step 1",
    title: "Look over your current file",
    body: "We begin with a quiet chat about how your accounts are currently kept, what software you use, and anything that has fallen behind."
  },
  {
    step: "Step 2",
    title: "Set a steady weekly rhythm",
    body: "We agree on a clear handover and regular weekly processing day, so bank feeds, bills, and receipts never sit untouched."
  },
  {
    step: "Step 3",
    title: "Review plain monthly summaries",
    body: "Once a month you receive a clear note showing where income, expenses, and cash sit, with tidy records ready for your accountant."
  }
];

// 1. HOME — DESKTOP (1440)
const homeDesktop = vBox("Home — Desktop (1440)", { width: 1440, fills: solid(PAL.ice), clip: true });
homeDesktop.appendChild(desktopNav("Home"));

const heroWrap = hBox("Hero Section", { width: 1440, px: 80, pt: 56, pb: 64, gap: 56, align: "CENTER" });
const heroText = vBox("Hero Copy", { width: 584, gap: 24 });
addFill(heroText, para("Your books kept in order, so you can get on with the business.", 584, { size: 48, lh: 56, weight: "Bold", ls: -2.5, color: PAL.navy }));
addFill(heroText, para("Steady, careful bookkeeping for small businesses that want clear accounts, tidy payroll, and calm reporting periods without chasing paperwork at night.", 560, { size: 18, lh: 28, color: PAL.navy }));
const heroActions = hBox("Hero Actions", { gap: 24, align: "CENTER" });
heroActions.appendChild(primaryBtn("Book a chat"));
addHug(heroActions, label("See what bookkeeping covers", { size: 16, lh: 22, weight: "Semi Bold", color: PAL.cobalt, underline: true }));
heroText.appendChild(heroActions);
heroWrap.appendChild(heroText);

const heroImgDesktop = figma.createRectangle();
heroImgDesktop.name = "img-hero";
heroImgDesktop.resize(640, 440);
heroImgDesktop.cornerRadius = 8;
heroImgDesktop.fills = solid(PAL.sky, 0.45);
heroWrap.appendChild(heroImgDesktop);
addFill(homeDesktop, heroWrap);
addFill(homeDesktop, divider(PAL.sky, 1, 0.8));

const svcSec = vBox("Services Overview", { width: 1440, px: 80, py: 72, gap: 40 });
const svcHead = vBox("Services Heading", { width: 720, gap: 12 });
addFill(svcHead, para("What we look after each week", 720, { size: 32, lh: 40, weight: "Semi Bold", ls: -1.5, color: PAL.navy }));
addFill(svcHead, para("Each part of your accounts is kept current on a predictable schedule, so figures stay accurate whenever you need to make a decision.", 680, { size: 16, lh: 26, color: PAL.navy }));
svcSec.appendChild(svcHead);

const svcCols = hBox("Service Columns", { width: 1280, gap: 48, align: "MIN" });
for (const s of servicesData) {
  const col = vBox(`Service — ${s.title}`, { width: 394, gap: 16 });
  col.appendChild(rule(394, 3, PAL.ocean));
  addFill(col, para(s.title, 394, { size: 22, lh: 30, weight: "Semi Bold", color: PAL.navy }));
  addFill(col, para(s.body, 394, { size: 16, lh: 26, color: PAL.navy }));
  if (s.link) addHug(col, label(s.link, { size: 15, lh: 22, weight: "Semi Bold", color: PAL.cobalt, underline: true }));
  svcCols.appendChild(col);
}
addFill(svcSec, svcCols);
addFill(homeDesktop, svcSec);

const startBand = vBox("How We Start Band", { width: 1440, fills: solid(PAL.sky, 0.28), px: 80, py: 68, gap: 36 });
addFill(startBand, para("How we start", 1280, { size: 32, lh: 40, weight: "Semi Bold", ls: -1.5, color: PAL.navy }));
const stepsRow = hBox("Three Steps", { width: 1280, gap: 48, align: "MIN" });
for (const st of stepsData) {
  const sc = vBox(st.step, { width: 394, gap: 10 });
  addHug(sc, label(st.step, { size: 14, lh: 20, weight: "Semi Bold", color: PAL.cobalt }));
  addFill(sc, para(st.title, 394, { size: 20, lh: 28, weight: "Semi Bold", color: PAL.navy }));
  addFill(sc, para(st.body, 394, { size: 16, lh: 26, color: PAL.navy }));
  stepsRow.appendChild(sc);
}
addFill(startBand, stepsRow);
addFill(homeDesktop, startBand);

const whoSec = hBox("Who We Help Section", { width: 1440, px: 80, py: 76, gap: 64, align: "MIN" });
const whoLeft = vBox("Who We Help Prose", { width: 680, gap: 18 });
addFill(whoLeft, para("Who we help", 680, { size: 32, lh: 40, weight: "Semi Bold", ls: -1.5, color: PAL.navy }));
addFill(whoLeft, para("Quandong Bookkeeping Co works with sole traders, local trades, studios, and small teams who would rather spend their energy serving customers than untangling receipts late on a Sunday evening.", 680, { size: 18, lh: 28, color: PAL.navy }));
addFill(whoLeft, para("Whether your file is clean and simply needs a steady pair of hands, or a few quarters have built up during a busy spell, we take care of the day-to-day bookkeeping and hand tidy records to your external accountant at year end. We focus strictly on bookkeeping and payroll administration, and leave formal tax advice to your registered tax agent.", 680, { size: 16, lh: 26, color: PAL.navy }));
whoSec.appendChild(whoLeft);

const whoRight = vBox("Quiet Chat Panel", { width: 536, fills: solid(PAL.navy), radius: 8, p: 40, gap: 18 });
addFill(whoRight, para("Ready for calmer accounts?", 456, { size: 24, lh: 32, weight: "Semi Bold", color: PAL.ice }));
addFill(whoRight, para("Send a short note about your business and what you would like taken off your plate. We reply by email to arrange a brief conversation at a time that suits you.", 456, { size: 16, lh: 26, color: PAL.sky }));
whoRight.appendChild(primaryBtn("Book a chat", { theme: "dark" }));
whoSec.appendChild(whoRight);
addFill(homeDesktop, whoSec);
homeDesktop.appendChild(desktopFooter());
page.appendChild(homeDesktop);

// 2. HOME — MOBILE (390)
const homeMobile = vBox("Home — Mobile (390)", { width: 390, fills: solid(PAL.ice), clip: true });
homeMobile.appendChild(mobileNav("Menu"));

const heroImgMobile = figma.createRectangle();
heroImgMobile.name = "img-hero-mobile";
heroImgMobile.resize(390, 224);
heroImgMobile.fills = solid(PAL.sky, 0.45);
homeMobile.appendChild(heroImgMobile);

const mHero = vBox("Mobile Hero Copy", { width: 390, px: 24, pt: 24, pb: 36, gap: 16 });
addFill(mHero, para("Your books kept in order, so you can get on with the business.", 342, { size: 30, lh: 36, weight: "Bold", ls: -2, color: PAL.navy }));
addFill(mHero, para("Steady, careful bookkeeping for small businesses that want clear accounts, tidy payroll, and calm reporting periods.", 342, { size: 16, lh: 24, color: PAL.navy }));
mHero.appendChild(primaryBtn("Book a chat", { fullWidth: 342 }));
addHug(mHero, label("See what bookkeeping covers", { size: 15, lh: 22, weight: "Semi Bold", color: PAL.cobalt, underline: true }));
addFill(homeMobile, mHero);
addFill(homeMobile, divider(PAL.sky, 1, 0.8));

const mSvc = vBox("Mobile Services", { width: 390, px: 24, py: 40, gap: 28 });
addFill(mSvc, para("What we look after each week", 342, { size: 24, lh: 30, weight: "Semi Bold", ls: -1, color: PAL.navy }));
for (const s of servicesData) {
  const item = vBox(`Mobile Service — ${s.title}`, { width: 342, gap: 10 });
  item.appendChild(rule(342, 3, PAL.ocean));
  addFill(item, para(s.title, 342, { size: 20, lh: 26, weight: "Semi Bold", color: PAL.navy }));
  addFill(item, para(s.body, 342, { size: 15, lh: 24, color: PAL.navy }));
  if (s.link) addHug(item, label(s.link, { size: 15, lh: 22, weight: "Semi Bold", color: PAL.cobalt, underline: true }));
  mSvc.appendChild(item);
}
addFill(homeMobile, mSvc);

const mStart = vBox("Mobile How We Start", { width: 390, fills: solid(PAL.sky, 0.28), px: 24, py: 40, gap: 24 });
addFill(mStart, para("How we start", 342, { size: 24, lh: 30, weight: "Semi Bold", ls: -1, color: PAL.navy }));
for (const st of stepsData) {
  const sc = vBox(`Mobile ${st.step}`, { width: 342, gap: 6 });
  addHug(sc, label(st.step, { size: 14, lh: 20, weight: "Semi Bold", color: PAL.cobalt }));
  addFill(sc, para(st.title, 342, { size: 18, lh: 24, weight: "Semi Bold", color: PAL.navy }));
  addFill(sc, para(st.body, 342, { size: 15, lh: 24, color: PAL.navy }));
  mStart.appendChild(sc);
}
addFill(homeMobile, mStart);

const mWho = vBox("Mobile Who We Help", { width: 390, px: 24, py: 40, gap: 14 });
addFill(mWho, para("Who we help", 342, { size: 24, lh: 30, weight: "Semi Bold", ls: -1, color: PAL.navy }));
addFill(mWho, para("Quandong Bookkeeping Co works with sole traders, local trades, studios, and small teams who want their day-to-day accounts kept tidy without weekend catch-ups. We handle bookkeeping and payroll administration and work smoothly alongside your external accountant.", 342, { size: 15, lh: 24, color: PAL.navy }));
addFill(homeMobile, mWho);
homeMobile.appendChild(mobileFooter());
page.appendChild(homeMobile);

// 3. SERVICES — DESKTOP (1440)
const servicesDesktop = vBox("Services — Desktop (1440)", { width: 1440, fills: solid(PAL.ice), clip: true });
servicesDesktop.appendChild(desktopNav("Services"));

const svcHero = hBox("Bookkeeping Hero", { width: 1440, px: 80, pt: 56, pb: 64, gap: 64, align: "MIN" });
const svcHeroLeft = vBox("Bookkeeping Intro", { width: 716, gap: 20 });
addFill(svcHeroLeft, para("Ongoing bookkeeping that stays current every week", 716, { size: 44, lh: 52, weight: "Bold", ls: -2, color: PAL.navy }));
addFill(svcHeroLeft, para("Good bookkeeping should feel quiet. Rather than scrambling when a quarter closes, we reconcile transactions on a regular weekly rhythm, match bills and receipts as they arrive, and flag missing paperwork early so your accounts always make sense.", 680, { size: 18, lh: 28, color: PAL.navy }));
svcHeroLeft.appendChild(primaryBtn("Enquire about bookkeeping"));
svcHero.appendChild(svcHeroLeft);

const svcAside = vBox("Accountant Handover Note", { width: 500, fills: solid(PAL.sky, 0.28), radius: 8, p: 32, gap: 14 });
svcAside.appendChild(rule(48, 3, PAL.cobalt));
addFill(svcAside, para("Built to work alongside your accountant", 436, { size: 20, lh: 28, weight: "Semi Bold", color: PAL.navy }));
addFill(svcAside, para("We keep your ledgers, reconciliations, and supporting records cleanly filed throughout the year so your accountant receives a reliable file at year end. We do not give tax advice and always coordinate with your registered tax agent where needed.", 436, { size: 15, lh: 24, color: PAL.navy }));
svcHero.appendChild(svcAside);
addFill(servicesDesktop, svcHero);
addFill(servicesDesktop, divider(PAL.sky, 1, 0.8));

const svcBody = hBox("Bookkeeping Details", { width: 1440, px: 80, py: 72, gap: 64, align: "MIN" });
const svcProse = vBox("Ongoing Bookkeeping Prose", { width: 540, gap: 18 });
addFill(svcProse, para("What ongoing bookkeeping covers", 540, { size: 32, lh: 40, weight: "Semi Bold", ls: -1.5, color: PAL.navy }));
addFill(svcProse, para("Small business accounts usually slip behind for one simple reason: there is never a spare half-day in the middle of a busy week. We step in on a fixed schedule so transactions are coded while you still remember what they were for.", 540, { size: 16, lh: 26, color: PAL.navy }));
addFill(svcProse, para("Each week we reconcile bank and credit card feeds, enter supplier invoices, check that customer payments match issued invoices, and keep digital copies of receipts attached to the right entries. If a receipt is missing or an expense looks unusual, we send one short, clear list of questions rather than dripping emails all week.", 540, { size: 16, lh: 26, color: PAL.navy }));
addFill(svcProse, para("At the end of each month we close off the period and send a brief plain-language summary of profit, cash movement, and upcoming bills so you always know where the business stands.", 540, { size: 16, lh: 26, color: PAL.navy }));
svcBody.appendChild(svcProse);

const svcListWrap = vBox("Included In Bookkeeping", { width: 676, gap: 16 });
addFill(svcListWrap, para("What is included", 676, { size: 24, lh: 32, weight: "Semi Bold", color: PAL.navy }));
const inclusions = [
  "Weekly bank and credit card reconciliation across your operating accounts",
  "Supplier bill entry, coding, and payment tracking for accounts payable",
  "Customer invoice matching and a clear weekly view of overdue accounts",
  "Digital receipt capture and tidy document filing inside your accounting software",
  "One concise weekly query list for any missing receipts or unclear transactions",
  "Month-end close with a plain-language profit, loss, and cash summary",
  "Activity statement figure preparation in good time before each period closes",
  "Clean year-end workpapers prepared and handed over to your external accountant"
];
for (let i = 0; i < inclusions.length; i++) {
  const row = vBox(`Inclusion ${i + 1}`, { width: 676, gap: 14 });
  addFill(row, divider(PAL.sky, 1, 0.9));
  addFill(row, para(inclusions[i], 676, { size: 16, lh: 24, color: PAL.navy }));
  svcListWrap.appendChild(row);
}
addFill(svcListWrap, divider(PAL.sky, 1, 0.9));
svcBody.appendChild(svcListWrap);
addFill(servicesDesktop, svcBody);

const compBand = vBox("Companion Services", { width: 1440, fills: solid(PAL.sky, 0.25), px: 80, py: 64, gap: 32 });
addFill(compBand, para("Available alongside ongoing bookkeeping", 1280, { size: 28, lh: 36, weight: "Semi Bold", ls: -1, color: PAL.navy }));
const compRow = hBox("Companion Columns", { width: 1280, gap: 64, align: "MIN" });
for (const c of [
  { title: "BAS and reporting", body: "We reconcile the accounts that feed your activity statements and prepare clear figures ahead of each reporting date, alongside plain monthly reports." },
  { title: "Payroll administration", body: "Regular pay runs, leave balance tracking, and superannuation records kept accurate for small teams so staff are paid reliably each cycle." }
]) {
  const col = vBox(c.title, { width: 608, gap: 12 });
  col.appendChild(rule(608, 3, PAL.ocean));
  addFill(col, para(c.title, 608, { size: 20, lh: 28, weight: "Semi Bold", color: PAL.navy }));
  addFill(col, para(c.body, 608, { size: 16, lh: 26, color: PAL.navy }));
  compRow.appendChild(col);
}
addFill(compBand, compRow);
addFill(servicesDesktop, compBand);

const svcClose = hBox("Services Closing Band", { width: 1440, px: 80, py: 64, justify: "SPACE_BETWEEN", align: "CENTER" });
const svcCloseCopy = vBox("Closing Copy", { width: 760, gap: 10 });
addFill(svcCloseCopy, para("Tell us how your accounts are set up today", 760, { size: 28, lh: 36, weight: "Semi Bold", ls: -1, color: PAL.navy }));
addFill(svcCloseCopy, para("Share a few details about your business and how often you would like support. We will reply by email to arrange a short, no-obligation chat.", 760, { size: 16, lh: 26, color: PAL.navy }));
svcClose.appendChild(svcCloseCopy);
svcClose.appendChild(primaryBtn("Enquire about bookkeeping"));
addFill(servicesDesktop, svcClose);
servicesDesktop.appendChild(desktopFooter());
page.appendChild(servicesDesktop);

// 4. ENQUIRY FORM — MOBILE (390)
const enquiryMobile = vBox("Enquiry Form — Mobile (390)", { width: 390, fills: solid(PAL.ice), clip: true });
enquiryMobile.appendChild(mobileNav("Close"));

const mFormBody = vBox("Enquiry Form Body", { width: 390, px: 24, pt: 28, pb: 44, gap: 24 });
const mFormIntro = vBox("Form Intro", { width: 342, gap: 8 });
addFill(mFormIntro, para("Tell us about your books", 342, { size: 28, lh: 34, weight: "Bold", ls: -1.5, color: PAL.navy }));
addFill(mFormIntro, para("Pick the options that fit your business below and we will reply by email to suggest a time for a brief chat.", 342, { size: 15, lh: 23, color: PAL.navy }));
mFormBody.appendChild(mFormIntro);

mFormBody.appendChild(chipGroup("What would you like help with?", ["Bookkeeping", "BAS", "Payroll", "Not sure"], "Bookkeeping", 342));
mFormBody.appendChild(chipGroup("Type of business", ["Sole trader", "Small team", "Trades or field", "Studio or retail"], "Sole trader", 342));
mFormBody.appendChild(chipGroup("How often do you need support?", ["Weekly", "Fortnightly", "Monthly", "Catch-up first"], "Weekly", 342));
mFormBody.appendChild(formField("A short note about your accounts", "For example, what software you currently use or anything that has built up", 342, { textarea: true }));
addFill(mFormBody, divider(PAL.sky, 1, 0.9));
addFill(mFormBody, para("Your contact details", 342, { size: 18, lh: 24, weight: "Semi Bold", color: PAL.navy }));
mFormBody.appendChild(formField("Your name", "Your full name", 342, { state: "default" }));
mFormBody.appendChild(formField("Email address", "you@yourbusiness.com.au", 342, { state: "focus" }));
mFormBody.appendChild(formField("Business name (optional)", "Optional", 342, { state: "default" }));
mFormBody.appendChild(primaryBtn("Send enquiry", { fullWidth: 342 }));
addFill(mFormBody, para("We reply by email. Bookkeeping and payroll administration only; no tax advice provided.", 342, { size: 13, lh: 20, color: PAL.cobalt }));
addFill(enquiryMobile, mFormBody);
page.appendChild(enquiryMobile);

// 5. CONFIRMATION — MOBILE (390)
const confirmMobile = vBox("Confirmation — Mobile (390)", { width: 390, fills: solid(PAL.ice), clip: true });
confirmMobile.appendChild(mobileNav("Menu"));

const confWrap = vBox("Confirmation Container", { width: 390, px: 24, pt: 36, pb: 56, gap: 24 });
const confCard = vBox("Thank You Card", { width: 342, fills: solid(PAL.white), stroke: PAL.ocean, strokeWeight: 1.5, radius: 8, p: 28, gap: 18 });
confCard.appendChild(rule(56, 4, PAL.cobalt));
addFill(confCard, para("Enquiry received", 286, { size: 28, lh: 34, weight: "Bold", ls: -1.5, color: PAL.navy }));
addFill(confCard, para("Thank you for getting in touch with Quandong Bookkeeping Co. We have your note and will reply by email to suggest a time for a brief conversation.", 286, { size: 16, lh: 24, color: PAL.navy }));
addFill(confCard, divider(PAL.sky, 1, 0.9));
for (const [k, v] of [["Service", "Bookkeeping"], ["Business type", "Sole trader"], ["Support rhythm", "Weekly"]]) {
  const r = hBox(`Summary — ${k}`, { width: 286, justify: "SPACE_BETWEEN", align: "CENTER" });
  addHug(r, label(k, { size: 14, lh: 20, weight: "Medium", color: PAL.cobalt }));
  addHug(r, label(v, { size: 15, lh: 22, weight: "Semi Bold", color: PAL.navy }));
  confCard.appendChild(r);
}
addFill(confCard, divider(PAL.sky, 1, 0.9));
addFill(confCard, para("There is nothing you need to send right now. If anything else comes to mind, simply reply once our email arrives.", 286, { size: 14, lh: 22, color: PAL.navy }));
confCard.appendChild(secondaryBtn("Return to home", { fullWidth: 286 }));
confWrap.appendChild(confCard);
addFill(confirmMobile, confWrap);
confirmMobile.appendChild(mobileFooter());
page.appendChild(confirmMobile);

// 6. CONTACT — DESKTOP (1440)
const contactDesktop = vBox("Contact — Desktop (1440)", { width: 1440, fills: solid(PAL.ice), clip: true });
contactDesktop.appendChild(desktopNav("Contact"));

const contactMain = hBox("Contact Split", { width: 1440, px: 80, pt: 56, pb: 80, gap: 64, align: "MIN" });
const contactLeft = vBox("Contact Intro Column", { width: 496, gap: 24 });
addFill(contactLeft, para("Start a quiet conversation about your books", 496, { size: 42, lh: 50, weight: "Bold", ls: -2, color: PAL.navy }));
addFill(contactLeft, para("Send a short note about your business and what you would like looked after. Every enquiry is read personally and answered by email, so you can reply when it suits your week.", 480, { size: 17, lh: 27, color: PAL.navy }));

const n1 = vBox("How We Reply", { width: 480, gap: 10, pt: 12 });
n1.appendChild(rule(480, 2, PAL.ocean));
addFill(n1, para("Replies by email first", 480, { size: 18, lh: 26, weight: "Semi Bold", color: PAL.navy }));
addFill(n1, para("We follow up by email to confirm a straightforward time to talk through your accounts, without unexpected sales calls.", 480, { size: 15, lh: 24, color: PAL.navy }));
contactLeft.appendChild(n1);

const n2 = vBox("Scope Note", { width: 480, gap: 10, pt: 8 });
n2.appendChild(rule(480, 2, PAL.ocean));
addFill(n2, para("Bookkeeping and payroll administration", 480, { size: 18, lh: 26, weight: "Semi Bold", color: PAL.navy }));
addFill(n2, para("Quandong Bookkeeping Co handles ongoing bookkeeping, BAS figure preparation, and payroll records. We do not provide formal tax advice and work neatly alongside your external accountant.", 480, { size: 15, lh: 24, color: PAL.navy }));
contactLeft.appendChild(n2);
contactMain.appendChild(contactLeft);

const contactCard = vBox("Contact Form Card", { width: 720, fills: solid(PAL.white), stroke: PAL.sky, strokeWeight: 1.5, radius: 8, p: 40, gap: 24 });
contactCard.appendChild(chipGroup("What would you like help with?", ["Bookkeeping", "BAS", "Payroll", "Not sure"], "Bookkeeping", 640));
contactCard.appendChild(chipGroup("Type of business", ["Sole trader", "Small team", "Trades or field", "Studio or retail"], "Small team", 640));
contactCard.appendChild(chipGroup("How often do you need support?", ["Weekly", "Fortnightly", "Monthly", "Catch-up first"], "Weekly", 640));

const nameEmailRow = hBox("Name And Email Row", { width: 640, gap: 20, align: "MIN" });
nameEmailRow.appendChild(formField("Your name", "Your full name", 310, { state: "default" }));
nameEmailRow.appendChild(formField("Email address", "you@yourbusiness.com.au", 310, { state: "focus" }));
contactCard.appendChild(nameEmailRow);
contactCard.appendChild(formField("Business name (optional)", "Optional", 640, { state: "default" }));
contactCard.appendChild(formField("A short note about where things stand", "Tell us briefly about your current accounting software or what you would like help tidying up", 640, { textarea: true }));

const submitRow = hBox("Submit Row", { width: 640, gap: 20, align: "CENTER" });
submitRow.appendChild(primaryBtn("Send enquiry"));
addFill(submitRow, para("Answered by email. No obligation.", 380, { size: 14, lh: 20, color: PAL.cobalt }));
contactCard.appendChild(submitRow);
contactMain.appendChild(contactCard);
addFill(contactDesktop, contactMain);
contactDesktop.appendChild(desktopFooter());
page.appendChild(contactDesktop);

// 7. INTERACTIVE STATES — LIGHT & DARK (1440)
const statesFrame = vBox("Interactive States — Light & Dark", { width: 1440, fills: solid(PAL.white), clip: true });

function buildStatesPanel(theme) {
  const d = theme === "dark";
  const panel = vBox(d ? "Dark Theme States" : "Light Theme States", { width: 1440, fills: solid(d ? PAL.navy : PAL.ice), px: 64, py: 48, gap: 32 });
  const head = hBox("Theme Strip Header", { width: 1312, justify: "SPACE_BETWEEN", align: "CENTER" });
  addHug(head, label(d ? "Dark theme interactive states" : "Light theme interactive states", { size: 24, lh: 32, weight: "Bold", color: d ? PAL.ice : PAL.navy }));
  addHug(head, label(d ? "Ground #0A1A4A · Text #E0F7FF · Action #1446A0 / #7FD4F5" : "Ground #E0F7FF · Text #0A1A4A · Action #1446A0", { size: 14, lh: 20, weight: "Medium", color: d ? PAL.sky : PAL.cobalt }));
  panel.appendChild(head);
  addFill(panel, divider(d ? PAL.cobalt : PAL.sky, 1, 0.9));

  const row1 = hBox("Buttons Row", { width: 1312, gap: 48, align: "MIN" });
  const pg = vBox("Primary Buttons", { width: 632, gap: 14 });
  addHug(pg, label("Primary button", { size: 15, lh: 20, weight: "Semi Bold", color: d ? PAL.sky : PAL.cobalt }));
  const ps = hBox("Primary States", { gap: 16, align: "CENTER" });
  for (const [st, lbl] of [["default", "Default"], ["hover", "Hover"], ["focus", "Focus"]]) {
    const col = vBox(lbl, { gap: 6 });
    col.appendChild(primaryBtn("Book a chat", { theme, state: st }));
    addHug(col, label(lbl, { size: 13, lh: 18, color: d ? PAL.sky : PAL.navy }));
    ps.appendChild(col);
  }
  pg.appendChild(ps);
  row1.appendChild(pg);

  const sg = vBox("Secondary Buttons", { width: 632, gap: 14 });
  addHug(sg, label("Secondary button", { size: 15, lh: 20, weight: "Semi Bold", color: d ? PAL.sky : PAL.cobalt }));
  const ss = hBox("Secondary States", { gap: 16, align: "CENTER" });
  for (const [st, lbl] of [["default", "Default"], ["hover", "Hover"], ["focus", "Focus"]]) {
    const col = vBox(lbl, { gap: 6 });
    col.appendChild(secondaryBtn("Return to home", { theme, state: st }));
    addHug(col, label(lbl, { size: 13, lh: 18, color: d ? PAL.sky : PAL.navy }));
    ss.appendChild(col);
  }
  sg.appendChild(ss);
  row1.appendChild(sg);
  panel.appendChild(row1);

  const row2 = hBox("Chips Links Toggle Row", { width: 1312, gap: 48, align: "MIN" });
  const cg = vBox("Choice Chips", { width: 540, gap: 14 });
  addHug(cg, label("Choice chips", { size: 15, lh: 20, weight: "Semi Bold", color: d ? PAL.sky : PAL.cobalt }));
  const cs = hBox("Chip States", { gap: 14, align: "CENTER" });
  for (const [st, txt, cap] of [["default", "BAS", "Default"], ["hover", "Payroll", "Hover"], ["focus", "Not sure", "Focus"], ["selected", "Bookkeeping", "Selected"]]) {
    const col = vBox(cap, { gap: 6 });
    col.appendChild(choiceChip(txt, { theme, state: st }));
    addHug(col, label(cap, { size: 13, lh: 18, color: d ? PAL.sky : PAL.navy }));
    cs.appendChild(col);
  }
  cg.appendChild(cs);
  row2.appendChild(cg);

  const lg = vBox("Text Links", { width: 416, gap: 14 });
  addHug(lg, label("Text links", { size: 15, lh: 20, weight: "Semi Bold", color: d ? PAL.sky : PAL.cobalt }));
  const lsRow = hBox("Link States", { gap: 20, align: "CENTER" });

  const lDef = vBox("Link Default", { gap: 6, pt: 2 });
  addHug(lDef, label("Services", { size: 16, lh: 24, weight: "Semi Bold", color: d ? PAL.ice : PAL.cobalt, underline: true }));
  addHug(lDef, label("Default", { size: 13, lh: 18, color: d ? PAL.sky : PAL.navy }));
  lsRow.appendChild(lDef);

  const lHov = vBox("Link Hover", { gap: 6 });
  const hp = hBox("Hover Link", { fills: solid(d ? PAL.cobalt : PAL.sky, d ? 0.45 : 0.4), radius: 4, px: 6, py: 2 });
  addHug(hp, label("Services", { size: 16, lh: 24, weight: "Semi Bold", color: d ? PAL.white : PAL.navy, underline: true }));
  lHov.appendChild(hp);
  addHug(lHov, label("Hover", { size: 13, lh: 18, color: d ? PAL.sky : PAL.navy }));
  lsRow.appendChild(lHov);

  const lFoc = vBox("Link Focus", { gap: 6 });
  const fp = hBox("Focus Link", { fills: solid(d ? PAL.navy : PAL.white), stroke: d ? PAL.ice : PAL.ocean, strokeWeight: 3, radius: 4, px: 8, py: 2 });
  addHug(fp, label("Services", { size: 16, lh: 24, weight: "Semi Bold", color: d ? PAL.ice : PAL.navy, underline: true }));
  lFoc.appendChild(fp);
  addHug(lFoc, label("Focus", { size: 13, lh: 18, color: d ? PAL.sky : PAL.navy }));
  lsRow.appendChild(lFoc);
  lg.appendChild(lsRow);
  row2.appendChild(lg);

  const tg = vBox("Theme Toggle States", { width: 260, gap: 14 });
  addHug(tg, label("Theme toggle (sun / moon)", { size: 15, lh: 20, weight: "Semi Bold", color: d ? PAL.sky : PAL.cobalt }));
  const ts = hBox("Toggle Row", { gap: 16, align: "CENTER" });
  for (const [st, cap] of [["default", "Default"], ["hover", "Hover"], ["focus", "Focus"]]) {
    const col = vBox(cap, { gap: 6, align: "CENTER" });
    col.appendChild(themeToggle(theme, st));
    addHug(col, label(cap, { size: 13, lh: 18, color: d ? PAL.sky : PAL.navy }));
    ts.appendChild(col);
  }
  tg.appendChild(ts);
  row2.appendChild(tg);
  panel.appendChild(row2);

  const row3 = vBox("Inputs Row", { width: 1312, gap: 14 });
  addHug(row3, label("Form inputs", { size: 15, lh: 20, weight: "Semi Bold", color: d ? PAL.sky : PAL.cobalt }));
  const ic = hBox("Input States", { width: 1312, gap: 24, align: "MIN" });
  ic.appendChild(formField("Email address — Default", "you@yourbusiness.com.au", 420, { theme, state: "default" }));
  ic.appendChild(formField("Email address — Focus", "you@yourbusiness.com.au", 420, { theme, state: "focus" }));
  ic.appendChild(formField("Your name — Filled", "Jordan Lee", 420, { theme, state: "filled" }));
  row3.appendChild(ic);
  panel.appendChild(row3);

  return panel;
}

statesFrame.appendChild(buildStatesPanel("light"));
statesFrame.appendChild(buildStatesPanel("dark"));
page.appendChild(statesFrame);

homeDesktop.x = 0; homeDesktop.y = 0;
homeMobile.x = 1560; homeMobile.y = 0;
servicesDesktop.x = 2080; servicesDesktop.y = 0;

const row2Y = Math.max(homeDesktop.height, homeMobile.height, servicesDesktop.height) + 160;
contactDesktop.x = 0; contactDesktop.y = row2Y;
enquiryMobile.x = 1560; enquiryMobile.y = row2Y;
confirmMobile.x = 2080; confirmMobile.y = row2Y;

const row3Y = row2Y + Math.max(contactDesktop.height, enquiryMobile.height, confirmMobile.height) + 160;
statesFrame.x = 0; statesFrame.y = row3Y;

return {
  pageId: page.id,
  frames: {
    homeDesktop: { id: homeDesktop.id, w: Math.round(homeDesktop.width), h: Math.round(homeDesktop.height) },
    homeMobile: { id: homeMobile.id, w: Math.round(homeMobile.width), h: Math.round(homeMobile.height) },
    servicesDesktop: { id: servicesDesktop.id, w: Math.round(servicesDesktop.width), h: Math.round(servicesDesktop.height) },
    enquiryMobile: { id: enquiryMobile.id, w: Math.round(enquiryMobile.width), h: Math.round(enquiryMobile.height) },
    confirmMobile: { id: confirmMobile.id, w: Math.round(confirmMobile.width), h: Math.round(confirmMobile.height) },
    contactDesktop: { id: contactDesktop.id, w: Math.round(contactDesktop.width), h: Math.round(contactDesktop.height) },
    statesFrame: { id: statesFrame.id, w: Math.round(statesFrame.width), h: Math.round(statesFrame.height) }
  },
  imageSlots: {
    heroDesktop: heroImgDesktop.id,
    heroMobile: heroImgMobile.id
  }
};
