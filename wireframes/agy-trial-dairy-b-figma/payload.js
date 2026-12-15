const C = {
  cream: "#F7F3E3",
  sage: "#DCE6B8",
  meadow: "#A9C97A",
  pasture: "#5E8F4A",
  forest: "#24452C"
};

function rgb(h) {
  const n = parseInt(h.slice(1), 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}
function solid(h, opacity = 1) {
  return { type: "SOLID", color: rgb(h), opacity };
}

await Promise.all([
  figma.loadFontAsync({ family: "Inter", style: "Regular" }),
  figma.loadFontAsync({ family: "Inter", style: "Medium" }),
  figma.loadFontAsync({ family: "Inter", style: "Semi Bold" }),
  figma.loadFontAsync({ family: "Inter", style: "Bold" })
]);

const page = figma.currentPage;
page.name = "Aldervale Creamery (sample)";
await figma.setCurrentPageAsync(page);
for (const child of [...page.children]) child.remove();

const slots = {};

function frame(name, opts = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = opts.dir || "VERTICAL";
  f.itemSpacing = opts.gap ?? 0;
  f.paddingTop = opts.pt ?? opts.py ?? opts.p ?? 0;
  f.paddingBottom = opts.pb ?? opts.py ?? opts.p ?? 0;
  f.paddingLeft = opts.pl ?? opts.px ?? opts.p ?? 0;
  f.paddingRight = opts.pr ?? opts.px ?? opts.p ?? 0;
  f.primaryAxisSizingMode = opts.mainSizing || "AUTO";
  f.counterAxisSizingMode = opts.crossSizing || "AUTO";
  if (opts.mainAlign) f.primaryAxisAlignItems = opts.mainAlign;
  if (opts.crossAlign) f.counterAxisAlignItems = opts.crossAlign;
  if (opts.wrap) {
    f.layoutWrap = "WRAP";
    f.counterAxisSpacing = opts.rowGap ?? opts.gap ?? 8;
  }
  f.fills = opts.fill ? [solid(opts.fill, opts.fillOpacity ?? 1)] : [];
  if (opts.stroke) {
    f.strokes = [solid(opts.stroke)];
    f.strokeWeight = opts.sw ?? 1.5;
  }
  if (opts.bottomBorder) {
    f.strokes = [solid(opts.bottomBorder)];
    f.strokeTopWeight = 0;
    f.strokeLeftWeight = 0;
    f.strokeRightWeight = 0;
    f.strokeBottomWeight = opts.sw ?? 1;
  }
  if (opts.r) f.cornerRadius = opts.r;
  if (opts.w) f.resize(opts.w, opts.h || 100);
  return f;
}

function add(parent, child, wMode, hMode) {
  parent.appendChild(child);
  if (wMode) child.layoutSizingHorizontal = wMode;
  if (hMode) child.layoutSizingVertical = hMode;
  return child;
}

function txt(parent, str, opts = {}) {
  const t = figma.createText();
  t.name = opts.name || str.slice(0, 28);
  t.fontName = { family: "Inter", style: opts.weight || "Regular" };
  t.fontSize = opts.size || 16;
  t.lineHeight = { value: opts.lh || Math.round((opts.size || 16) * 1.45), unit: "PIXELS" };
  if (opts.ls) t.letterSpacing = { value: opts.ls, unit: "PIXELS" };
  t.fills = [solid(opts.color || C.forest)];
  t.characters = str;
  if (opts.underline) t.textDecoration = "UNDERLINE";
  parent.appendChild(t);
  if (opts.fill) {
    t.textAutoResize = "HEIGHT";
    t.layoutSizingHorizontal = "FILL";
    t.layoutSizingVertical = "HUG";
  } else {
    t.textAutoResize = "WIDTH_AND_HEIGHT";
  }
  return t;
}

function imgSlot(parent, name, w, h, r, fillW) {
  const rect = figma.createRectangle();
  rect.name = name;
  rect.resize(w, h);
  rect.cornerRadius = r;
  rect.fills = [solid(C.sage)];
  rect.strokes = [solid(C.meadow)];
  rect.strokeWeight = 1.5;
  parent.appendChild(rect);
  if (fillW) rect.layoutSizingHorizontal = "FILL";
  else rect.layoutSizingHorizontal = "FIXED";
  rect.layoutSizingVertical = "FIXED";
  return rect;
}

function dot(parent, size, fillHex, strokeHex) {
  const e = figma.createEllipse();
  e.name = "dot";
  e.resize(size, size);
  e.fills = fillHex ? [solid(fillHex)] : [];
  if (strokeHex) {
    e.strokes = [solid(strokeHex)];
    e.strokeWeight = 2;
  }
  parent.appendChild(e);
  e.layoutSizingHorizontal = "FIXED";
  e.layoutSizingVertical = "FIXED";
  return e;
}

function moonButton(parent, compact) {
  const sz = compact ? 34 : 36;
  const b = frame("theme-toggle", {
    dir: "HORIZONTAL",
    mainAlign: "CENTER",
    crossAlign: "CENTER",
    fill: C.cream,
    stroke: C.pasture,
    sw: 1.5,
    r: 999,
    w: sz,
    h: sz,
    mainSizing: "FIXED",
    crossSizing: "FIXED"
  });
  const v = figma.createVector();
  v.name = "icon-moon";
  v.vectorPaths = [{
    windingRule: "NONZERO",
    data: "M 13.5 9.8 C 12.6 10.2 11.6 10.4 10.5 10.4 C 6.9 10.4 4.0 7.5 4.0 3.9 C 4.0 2.8 4.2 1.8 4.6 0.9 C 2.2 1.9 0.5 4.3 0.5 7.1 C 0.5 10.8 3.5 13.8 7.2 13.8 C 10.0 13.8 12.4 12.1 13.5 9.8 Z"
  }];
  v.resize(15, 15);
  v.fills = [solid(C.forest)];
  v.strokes = [];
  b.appendChild(v);
  add(parent, b, "FIXED", "FIXED");
  return b;
}

function button(parent, label, style = "primary", fullW = false) {
  const isPrimary = style === "primary";
  const isAccent = style === "accent";
  const bg = isPrimary ? C.forest : isAccent ? C.meadow : C.cream;
  const fg = isPrimary ? C.cream : C.forest;
  const stroke = isPrimary || isAccent ? null : C.forest;
  const b = frame("btn-" + label.toLowerCase().replace(/\s+/g, "-"), {
    dir: "HORIZONTAL",
    px: 20,
    py: 12,
    mainAlign: "CENTER",
    crossAlign: "CENTER",
    fill: bg,
    stroke,
    sw: 1.5,
    r: 10
  });
  txt(b, label, { size: 15, lh: 20, weight: "Semi Bold", color: fg });
  add(parent, b, fullW ? "FILL" : "HUG", "HUG");
  return b;
}

function pill(parent, label, active = false) {
  const p = frame("chip-" + label.toLowerCase().replace(/\s+/g, "-"), {
    dir: "HORIZONTAL",
    px: 14,
    py: 9,
    mainAlign: "CENTER",
    crossAlign: "CENTER",
    fill: active ? C.forest : C.cream,
    stroke: active ? C.meadow : C.pasture,
    sw: active ? 2 : 1.5,
    r: 999
  });
  txt(p, label, { size: 13, lh: 18, weight: active ? "Semi Bold" : "Medium", color: active ? C.cream : C.forest });
  add(parent, p, "HUG", "HUG");
  return p;
}

function inputBox(parent, label, hint, dark = false) {
  const wrap = frame("field-" + label.toLowerCase().replace(/\s+/g, "-"), { dir: "VERTICAL", gap: 6 });
  add(parent, wrap, "FILL", "HUG");
  txt(wrap, label, { size: 14, lh: 20, weight: "Semi Bold", color: dark ? C.cream : C.forest, fill: true });
  const box = frame("input-box", {
    dir: "HORIZONTAL",
    px: 14,
    py: 12,
    crossAlign: "CENTER",
    fill: C.cream,
    stroke: dark ? C.meadow : C.pasture,
    sw: 1.5,
    r: 10
  });
  add(wrap, box, "FILL", "HUG");
  txt(box, hint, { size: 14, lh: 20, weight: "Regular", color: C.forest, fill: true });
  return wrap;
}

function navBar(parent, activeView, mobile) {
  const outer = frame("site-nav", {
    dir: "HORIZONTAL",
    px: mobile ? 20 : 120,
    py: mobile ? 14 : 18,
    mainAlign: "SPACE_BETWEEN",
    crossAlign: "CENTER",
    fill: C.cream,
    bottomBorder: C.pasture,
    sw: 1
  });
  add(parent, outer, "FILL", "HUG");
  txt(outer, "Aldervale Creamery", {
    name: "brand",
    size: mobile ? 15 : 18,
    lh: mobile ? 20 : 24,
    weight: "Bold",
    color: C.forest
  });
  const right = frame("nav-right", {
    dir: "HORIZONTAL",
    gap: mobile ? 12 : 24,
    crossAlign: "CENTER"
  });
  add(outer, right, "HUG", "HUG");
  const links = mobile
    ? [["Home", "home"], ["Delivery", "delivery"]]
    : [["Home", "home"], ["Delivery & payment", "delivery"], ["Account", "account"]];
  for (const [label, key] of links) {
    txt(right, label, {
      name: "nav-" + key,
      size: mobile ? 13 : 15,
      lh: 20,
      weight: activeView === key ? "Bold" : "Medium",
      color: C.forest,
      underline: activeView === key
    });
  }
  moonButton(right, mobile);
  return outer;
}

function footerBar(parent, mobile) {
  const f = frame("site-footer", {
    dir: mobile ? "VERTICAL" : "HORIZONTAL",
    px: mobile ? 20 : 120,
    py: 24,
    gap: mobile ? 10 : 24,
    mainAlign: mobile ? "MIN" : "SPACE_BETWEEN",
    crossAlign: mobile ? "MIN" : "CENTER",
    fill: C.sage,
    stroke: C.pasture,
    sw: 0
  });
  f.strokes = [solid(C.pasture)];
  f.strokeTopWeight = 1;
  f.strokeBottomWeight = 0;
  f.strokeLeftWeight = 0;
  f.strokeRightWeight = 0;
  add(parent, f, "FILL", "HUG");
  txt(f, "Aldervale Creamery — Cold-packed pasture dairy shipped to your door", {
    size: 14,
    lh: 20,
    weight: "Medium",
    color: C.forest,
    fill: mobile
  });
  txt(f, "Home  ·  Delivery & payment  ·  Account", {
    size: 14,
    lh: 20,
    weight: "Semi Bold",
    color: C.forest
  });
}

function buildHome(mobile) {
  const W = mobile ? 390 : 1440;
  const screen = frame(mobile ? "Home — Mobile (390)" : "Home — Desktop (1440)", {
    dir: "VERTICAL",
    fill: C.cream,
    stroke: C.pasture,
    sw: 1,
    w: W,
    mainSizing: "AUTO",
    crossSizing: "FIXED"
  });
  screen.clipsContent = true;

  navBar(screen, "home", mobile);

  const canvas = frame("canvas", {
    dir: "VERTICAL",
    px: mobile ? 20 : 120,
    pt: mobile ? 24 : 44,
    pb: mobile ? 32 : 56,
    gap: mobile ? 32 : 52
  });
  add(screen, canvas, "FILL", "HUG");

  // Split Hero
  const hero = frame("hero", {
    dir: mobile ? "VERTICAL" : "HORIZONTAL",
    gap: mobile ? 20 : 44,
    crossAlign: mobile ? "MIN" : "CENTER"
  });
  add(canvas, hero, "FILL", "HUG");

  const heroImg = imgSlot(
    hero,
    "img-hero",
    mobile ? 350 : 620,
    mobile ? 230 : 440,
    mobile ? 12 : 16,
    mobile
  );
  slots[mobile ? "homeMobileHero" : "homeDesktopHero"] = heroImg.id;

  const heroCopy = frame("hero-copy", { dir: "VERTICAL", gap: mobile ? 16 : 20 });
  add(hero, heroCopy, "FILL", "HUG");

  txt(heroCopy, "Keep your fridge stocked with cold-shipped creamery dairy.", {
    name: "headline",
    size: mobile ? 30 : 42,
    lh: mobile ? 36 : 50,
    weight: "Bold",
    color: C.forest,
    fill: true
  });
  txt(
    heroCopy,
    "Order pasture-raised milk, cultured butter, thick yoghurt, and farmhouse cheeses sealed in insulated liners with ice packs. Check shipping by postcode and box size before checkout, pay online or at the door, and follow every delivery from your account.",
    { name: "lede", size: mobile ? 15 : 17, lh: mobile ? 23 : 26, weight: "Regular", color: C.forest, fill: true }
  );

  const ctaRow = frame("cta-row", {
    dir: mobile ? "VERTICAL" : "HORIZONTAL",
    gap: 12
  });
  add(heroCopy, ctaRow, mobile ? "FILL" : "HUG", "HUG");
  button(ctaRow, "Estimate delivery", "primary", mobile);
  button(ctaRow, "Track an order", "secondary", mobile);

  const highlights = frame("hero-highlights", {
    dir: "VERTICAL",
    gap: 8,
    pt: 12
  });
  add(heroCopy, highlights, "FILL", "HUG");
  const pts = [
    "Shipping calculated from your postcode and insulated box size",
    "Pay by card, digital wallet, or cash on delivery",
    "Account order history with live cold-chain tracking"
  ];
  for (const p of pts) {
    const row = frame("point", { dir: "HORIZONTAL", gap: 10, crossAlign: "CENTER" });
    add(highlights, row, "FILL", "HUG");
    dot(row, 8, C.pasture);
    txt(row, p, { size: 14, lh: 20, weight: "Medium", color: C.forest, fill: true });
  }

  // Two-column section (structure from skeleton)
  const split = frame("section-split", {
    dir: mobile ? "VERTICAL" : "HORIZONTAL",
    gap: mobile ? 24 : 32
  });
  add(canvas, split, "FILL", "HUG");

  // Column A: Creamery range
  const colA = frame("column-a-range", {
    dir: "VERTICAL",
    gap: 16,
    p: mobile ? 20 : 28,
    fill: C.sage,
    stroke: C.pasture,
    sw: 1.5,
    r: 16
  });
  add(split, colA, "FILL", "HUG");
  txt(colA, "What travels in every chilled box", {
    size: mobile ? 21 : 24,
    lh: mobile ? 28 : 30,
    weight: "Bold",
    color: C.forest,
    fill: true
  });
  txt(
    colA,
    "Small-batch staples bottled and churned to travel cold. Combine any items to fill a small chill box, family crate, or weekly pantry hamper.",
    { size: 15, lh: 22, color: C.forest, fill: true }
  );

  const items = [
    ["Whole Jersey milk", "Cream-top glass or recyclable bottle, sealed cold at the creamery."],
    ["Cultured salted butter", "Slow-fermented pasture cream wrapped in waxed parchment."],
    ["Pot-set natural yoghurt", "Thick, mild natural yoghurt packed upright in padded sleeves."],
    ["Aged clothbound cheddar", "Matured wheel wedges vacuum-sealed for cool transit."]
  ];
  const list = frame("dairy-list", { dir: "VERTICAL", gap: 10 });
  add(colA, list, "FILL", "HUG");
  for (const [title, desc] of items) {
    const card = frame("item-" + title.toLowerCase().split(" ")[0], {
      dir: "VERTICAL",
      gap: 4,
      px: 16,
      py: 12,
      fill: C.cream,
      stroke: C.meadow,
      sw: 1.5,
      r: 10
    });
    add(list, card, "FILL", "HUG");
    txt(card, title, { size: 15, lh: 20, weight: "Bold", color: C.forest, fill: true });
    txt(card, desc, { size: 14, lh: 20, color: C.forest, fill: true });
  }

  // Column B: Ordering, shipping & account overview
  const colB = frame("column-b-ordering", {
    dir: "VERTICAL",
    gap: 16,
    p: mobile ? 20 : 28,
    fill: C.cream,
    stroke: C.pasture,
    sw: 1.5,
    r: 16
  });
  add(split, colB, "FILL", "HUG");
  txt(colB, "Built for cold delivery from checkout to porch", {
    size: mobile ? 21 : 24,
    lh: mobile ? 28 : 30,
    weight: "Bold",
    color: C.forest,
    fill: true
  });
  txt(
    colB,
    "Dairy needs honest shipping estimates and clear handoff updates. Every step of the shop is shaped around keeping your order cold and predictable.",
    { size: 15, lh: 22, color: C.forest, fill: true }
  );

  const steps = [
    [
      "Location and box-size shipping calculator",
      "Pick your insulated box size with quick chip controls and enter your postcode so chilled freight is calculated accurately for your route."
    ],
    [
      "Flexible payment at checkout or at your door",
      "Check out online with debit or credit card, tap through with Apple Pay or Google Pay, or choose cash on delivery when the driver arrives."
    ],
    [
      "Customer account with live order tracking",
      "Save your delivery notes, review past creamery orders, and watch each parcel move from packing room to chilled transit and doorstep drop-off."
    ]
  ];
  for (const [h, b] of steps) {
    const row = frame("feature", {
      dir: "VERTICAL",
      gap: 6,
      px: 16,
      py: 14,
      fill: C.sage,
      r: 12
    });
    add(colB, row, "FILL", "HUG");
    txt(row, h, { size: 15, lh: 21, weight: "Bold", color: C.forest, fill: true });
    txt(row, b, { size: 14, lh: 20, color: C.forest, fill: true });
  }

  // Dark band CTA
  const band = frame("band-dark-cta", {
    dir: mobile ? "VERTICAL" : "HORIZONTAL",
    p: mobile ? 22 : 36,
    gap: mobile ? 18 : 32,
    mainAlign: mobile ? "MIN" : "SPACE_BETWEEN",
    crossAlign: mobile ? "MIN" : "CENTER",
    fill: C.forest,
    r: 16
  });
  add(canvas, band, "FILL", "HUG");

  const bandCopy = frame("band-copy", { dir: "VERTICAL", gap: 8 });
  add(band, bandCopy, "FILL", "HUG");
  txt(bandCopy, "See your chilled route before you fill a box.", {
    size: mobile ? 22 : 26,
    lh: mobile ? 28 : 32,
    weight: "Bold",
    color: C.cream,
    fill: true
  });
  txt(
    bandCopy,
    "Open the delivery and payment screen to test box sizes, compare payment methods, and create an account for order tracking.",
    { size: 15, lh: 22, color: C.sage, fill: true }
  );

  const bandActions = frame("band-actions", {
    dir: mobile ? "VERTICAL" : "HORIZONTAL",
    gap: 12
  });
  add(band, bandActions, mobile ? "FILL" : "HUG", "HUG");
  button(bandActions, "Open delivery & payment", "accent", mobile);

  footerBar(screen, mobile);
  return screen;
}

function buildDelivery(mobile) {
  const W = mobile ? 390 : 1440;
  const screen = frame(
    mobile ? "Delivery & Payment — Mobile (390)" : "Delivery & Payment — Desktop (1440)",
    {
      dir: "VERTICAL",
      fill: C.cream,
      stroke: C.pasture,
      sw: 1,
      w: W,
      mainSizing: "AUTO",
      crossSizing: "FIXED"
    }
  );
  screen.clipsContent = true;

  navBar(screen, "delivery", mobile);

  const canvas = frame("canvas", {
    dir: "VERTICAL",
    px: mobile ? 20 : 120,
    pt: mobile ? 24 : 36,
    pb: mobile ? 32 : 52,
    gap: mobile ? 28 : 40
  });
  add(screen, canvas, "FILL", "HUG");

  // Top split header with img-doorstep
  const header = frame("delivery-hero", {
    dir: mobile ? "VERTICAL" : "HORIZONTAL",
    gap: mobile ? 18 : 40,
    crossAlign: mobile ? "MIN" : "CENTER"
  });
  add(canvas, header, "FILL", "HUG");

  const doorImg = imgSlot(
    header,
    "img-doorstep",
    mobile ? 350 : 480,
    mobile ? 190 : 250,
    mobile ? 12 : 16,
    mobile
  );
  slots[mobile ? "deliveryMobileDoorstep" : "deliveryDesktopDoorstep"] = doorImg.id;

  const hCopy = frame("delivery-hero-copy", { dir: "VERTICAL", gap: 14 });
  add(header, hCopy, "FILL", "HUG");
  txt(hCopy, "Check delivery, choose how to pay, and follow your box.", {
    name: "services-headline",
    size: mobile ? 28 : 38,
    lh: mobile ? 34 : 44,
    weight: "Bold",
    color: C.forest,
    fill: true
  });
  txt(
    hCopy,
    "Shipping is calculated from your postcode and insulated box size rather than a flat guess. Pick your preferred payment option and sign in to follow every chilled dispatch.",
    { name: "services-lede", size: mobile ? 15 : 17, lh: mobile ? 22 : 25, color: C.forest, fill: true }
  );

  // Main 2-column row: Delivery Cost Estimator + Payment Choices
  const row1 = frame("estimator-and-payment", {
    dir: mobile ? "VERTICAL" : "HORIZONTAL",
    gap: mobile ? 24 : 28
  });
  add(canvas, row1, "FILL", "HUG");

  // Card 1: Delivery Cost Estimator
  const est = frame("card-delivery-estimator", {
    dir: "VERTICAL",
    gap: 18,
    p: mobile ? 20 : 28,
    fill: C.sage,
    stroke: C.pasture,
    sw: 1.5,
    r: 16
  });
  add(row1, est, "FILL", "HUG");

  txt(est, "Delivery cost estimator", {
    size: mobile ? 21 : 24,
    lh: mobile ? 27 : 30,
    weight: "Bold",
    color: C.forest,
    fill: true
  });
  txt(
    est,
    "Enter your destination and select an insulated box size. Cold-chain courier rates update from route distance and packed weight.",
    { size: 14, lh: 21, color: C.forest, fill: true }
  );

  inputBox(est, "Delivery postcode or suburb", "Enter postcode or town", false);

  // Delivery zone chips
  const zoneWrap = frame("zone-selector", { dir: "VERTICAL", gap: 8 });
  add(est, zoneWrap, "FILL", "HUG");
  txt(zoneWrap, "Delivery zone", { size: 14, lh: 20, weight: "Semi Bold", color: C.forest, fill: true });
  const zoneRow = frame("zone-chips", { dir: "HORIZONTAL", gap: 8, wrap: true, rowGap: 8 });
  add(zoneWrap, zoneRow, "FILL", "HUG");
  pill(zoneRow, "Metro cold run", true);
  pill(zoneRow, "Regional next-day", false);
  pill(zoneRow, "Rural depot", false);

  // Package size custom chip buttons (NOT native select)
  const sizeWrap = frame("package-size-selector", { dir: "VERTICAL", gap: 8 });
  add(est, sizeWrap, "FILL", "HUG");
  txt(sizeWrap, "Insulated package size", { size: 14, lh: 20, weight: "Semi Bold", color: C.forest, fill: true });

  const sizeRow = frame("package-size-chips", {
    dir: mobile ? "VERTICAL" : "HORIZONTAL",
    gap: 10
  });
  add(sizeWrap, sizeRow, "FILL", "HUG");

  const pkgOptions = [
    ["Small chill box", "Milk & cultured butter", true],
    ["Family crate", "Milk, yoghurt & cheese", false],
    ["Pantry hamper", "Full weekly dairy pack", false]
  ];
  for (const [title, sub, active] of pkgOptions) {
    const chip = frame("size-chip-" + title.toLowerCase().split(" ")[0], {
      dir: "VERTICAL",
      gap: 4,
      px: 14,
      py: 12,
      fill: active ? C.forest : C.cream,
      stroke: active ? C.meadow : C.pasture,
      sw: active ? 2 : 1.5,
      r: 12
    });
    add(sizeRow, chip, "FILL", "HUG");
    txt(chip, title, { size: 14, lh: 19, weight: "Bold", color: active ? C.cream : C.forest, fill: true });
    txt(chip, sub, { size: 13, lh: 18, weight: "Regular", color: active ? C.sage : C.forest, fill: true });
  }

  // Estimator live summary box (NO invented price!)
  const summary = frame("estimator-result", {
    dir: "VERTICAL",
    gap: 10,
    p: 18,
    fill: C.forest,
    r: 12
  });
  add(est, summary, "FILL", "HUG");
  txt(summary, "Selected route: Metro cold run · Small chill box", {
    size: 14,
    lh: 20,
    weight: "Semi Bold",
    color: C.meadow,
    fill: true
  });
  txt(
    summary,
    "Shipping cost is calculated live from your postcode and box size before you confirm payment.",
    { size: 15, lh: 22, weight: "Medium", color: C.cream, fill: true }
  );
  txt(
    summary,
    "Includes sealed wool thermal liner, chilled gel packs, and courier handoff tracking.",
    { size: 13, lh: 19, color: C.sage, fill: true }
  );
  button(summary, "Calculate for my postcode", "accent", true);

  // Card 2: Payment Choices
  const pay = frame("card-payment-choices", {
    dir: "VERTICAL",
    gap: 16,
    p: mobile ? 20 : 28,
    fill: C.cream,
    stroke: C.pasture,
    sw: 1.5,
    r: 16
  });
  add(row1, pay, "FILL", "HUG");

  txt(pay, "Payment choices", {
    size: mobile ? 21 : 24,
    lh: mobile ? 27 : 30,
    weight: "Bold",
    color: C.forest,
    fill: true
  });
  txt(
    pay,
    "Pay online by card or digital wallet when you place your order, or pay cash directly on delivery.",
    { size: 14, lh: 21, color: C.forest, fill: true }
  );

  // Payment option 1: Card (Selected)
  const optCard = frame("pay-option-card", {
    dir: "VERTICAL",
    gap: 12,
    p: 16,
    fill: C.sage,
    stroke: C.forest,
    sw: 2,
    r: 12
  });
  add(pay, optCard, "FILL", "HUG");
  const optCardHead = frame("head", { dir: "HORIZONTAL", gap: 10, crossAlign: "CENTER" });
  add(optCard, optCardHead, "FILL", "HUG");
  dot(optCardHead, 16, C.forest, C.forest);
  txt(optCardHead, "Credit or debit card", { size: 15, lh: 20, weight: "Bold", color: C.forest, fill: true });
  txt(optCard, "Encrypted online checkout supporting Visa and Mastercard.", {
    size: 13,
    lh: 19,
    color: C.forest,
    fill: true
  });
  inputBox(optCard, "Name on card", "Full name", false);
  const cardSub = frame("card-row-fields", {
    dir: mobile ? "VERTICAL" : "HORIZONTAL",
    gap: 10
  });
  add(optCard, cardSub, "FILL", "HUG");
  inputBox(cardSub, "Card number", "Enter card number", false);
  inputBox(cardSub, "Expiry & security code", "MM / YY · CVC", false);

  // Payment option 2: Digital wallet
  const optWallet = frame("pay-option-wallet", {
    dir: "VERTICAL",
    gap: 10,
    p: 16,
    fill: C.cream,
    stroke: C.pasture,
    sw: 1.5,
    r: 12
  });
  add(pay, optWallet, "FILL", "HUG");
  const optWalletHead = frame("head", { dir: "HORIZONTAL", gap: 10, crossAlign: "CENTER" });
  add(optWallet, optWalletHead, "FILL", "HUG");
  dot(optWalletHead, 16, C.cream, C.forest);
  txt(optWalletHead, "Digital wallet", { size: 15, lh: 20, weight: "Bold", color: C.forest, fill: true });
  txt(optWallet, "Express one-tap checkout on supported phones and browsers.", {
    size: 13,
    lh: 19,
    color: C.forest,
    fill: true
  });
  const walletBadges = frame("wallet-badges", { dir: "HORIZONTAL", gap: 8, wrap: true, rowGap: 8 });
  add(optWallet, walletBadges, "FILL", "HUG");
  for (const wName of ["Apple Pay", "Google Pay"]) {
    const b = frame("badge-" + wName.toLowerCase().replace(/\s+/g, "-"), {
      dir: "HORIZONTAL",
      px: 12,
      py: 6,
      fill: C.meadow,
      r: 8
    });
    txt(b, wName, { size: 13, lh: 18, weight: "Semi Bold", color: C.forest });
    add(walletBadges, b, "HUG", "HUG");
  }

  // Payment option 3: Cash on delivery
  const optCod = frame("pay-option-cod", {
    dir: "VERTICAL",
    gap: 8,
    p: 16,
    fill: C.cream,
    stroke: C.pasture,
    sw: 1.5,
    r: 12
  });
  add(pay, optCod, "FILL", "HUG");
  const optCodHead = frame("head", { dir: "HORIZONTAL", gap: 10, crossAlign: "CENTER" });
  add(optCod, optCodHead, "FILL", "HUG");
  dot(optCodHead, 16, C.cream, C.forest);
  txt(optCodHead, "Cash on delivery", { size: 15, lh: 20, weight: "Bold", color: C.forest, fill: true });
  txt(
    optCod,
    "Pay the courier directly in cash when your chilled box is handed over at your door. Delivery confirmation is sent before dispatch.",
    { size: 13, lh: 19, color: C.forest, fill: true }
  );

  // Row 2: Account & Live Order Tracking (Dark band from ramp)
  const acctBand = frame("account-and-tracking", {
    dir: mobile ? "VERTICAL" : "HORIZONTAL",
    p: mobile ? 20 : 32,
    gap: mobile ? 28 : 36,
    fill: C.forest,
    r: 16
  });
  add(canvas, acctBand, "FILL", "HUG");

  // Account creation / sign-in column
  const acctCol = frame("account-panel", { dir: "VERTICAL", gap: 14 });
  add(acctBand, acctCol, "FILL", "HUG");
  txt(acctCol, "Create an account to track orders", {
    size: mobile ? 21 : 24,
    lh: mobile ? 27 : 30,
    weight: "Bold",
    color: C.cream,
    fill: true
  });
  txt(
    acctCol,
    "Save your delivery postcode, chilled drop-off instructions, and past orders in one place.",
    { size: 14, lh: 21, color: C.sage, fill: true }
  );
  inputBox(acctCol, "Email address", "Enter your email", true);
  inputBox(acctCol, "Password", "Choose a password", true);
  button(acctCol, "Create account", "accent", true);
  txt(acctCol, "Already have an account? Sign in to view active orders.", {
    size: 13,
    lh: 19,
    weight: "Medium",
    color: C.sage,
    underline: true,
    fill: true
  });

  // Order tracking column
  const trackCol = frame("tracking-panel", {
    dir: "VERTICAL",
    gap: 14,
    p: mobile ? 16 : 22,
    fill: C.cream,
    r: 12
  });
  add(acctBand, trackCol, "FILL", "HUG");
  txt(trackCol, "Order tracking", {
    size: mobile ? 19 : 21,
    lh: mobile ? 25 : 27,
    weight: "Bold",
    color: C.forest,
    fill: true
  });
  txt(
    trackCol,
    "Follow every cold-packed stage once your order is placed.",
    { size: 14, lh: 20, color: C.forest, fill: true }
  );

  const stages = [
    ["Order confirmed", "Items reserved for your scheduled chilled dispatch.", "done"],
    ["Packed with ice packs", "Sealed in a wool-lined thermal box at the creamery.", "done"],
    ["In chilled transit", "Loaded on the refrigerated run heading to your zone.", "current"],
    ["Delivered to your door", "Handed over directly or placed in your shaded drop spot.", "next"]
  ];
  const timeline = frame("tracking-steps", { dir: "VERTICAL", gap: 12 });
  add(trackCol, timeline, "FILL", "HUG");

  for (const [stTitle, stDesc, stState] of stages) {
    const row = frame("stage-" + stTitle.toLowerCase().split(" ")[0], {
      dir: "HORIZONTAL",
      gap: 12,
      p: stState === "current" ? 12 : 6,
      crossAlign: "MIN",
      fill: stState === "current" ? C.sage : null,
      stroke: stState === "current" ? C.pasture : null,
      sw: 1.5,
      r: 10
    });
    add(timeline, row, "FILL", "HUG");
    dot(
      row,
      14,
      stState === "next" ? C.cream : C.forest,
      stState === "current" ? C.pasture : C.forest
    );
    const col = frame("stage-copy", { dir: "VERTICAL", gap: 2 });
    add(row, col, "FILL", "HUG");
    const titleRow = frame("stage-title-row", { dir: "HORIZONTAL", gap: 8, crossAlign: "CENTER", wrap: true });
    add(col, titleRow, "FILL", "HUG");
    txt(titleRow, stTitle, { size: 14, lh: 20, weight: "Bold", color: C.forest });
    if (stState === "current") {
      const tag = frame("current-badge", {
        dir: "HORIZONTAL",
        px: 8,
        py: 2,
        fill: C.forest,
        r: 999
      });
      txt(tag, "Current stage", { size: 11, lh: 16, weight: "Semi Bold", color: C.cream });
      add(titleRow, tag, "HUG", "HUG");
    }
    txt(col, stDesc, { size: 13, lh: 18, color: C.forest, fill: true });
  }

  footerBar(screen, mobile);
  return screen;
}

const homeDesktop = buildHome(false);
const homeMobile = buildHome(true);
const delDesktop = buildDelivery(false);
const delMobile = buildDelivery(true);

// Layout cleanly inside a Section for easy single-call inspection
const pad = 80;
const gapX = 80;
const gapY = 100;

homeDesktop.x = pad;
homeDesktop.y = pad;
homeMobile.x = pad + 1440 + gapX;
homeMobile.y = pad;

const row2Y = pad + Math.max(homeDesktop.height, homeMobile.height) + gapY;
delDesktop.x = pad;
delDesktop.y = row2Y;
delMobile.x = pad + 1440 + gapX;
delMobile.y = row2Y;

const totalW = pad * 2 + 1440 + gapX + 390;
const totalH = row2Y + Math.max(delDesktop.height, delMobile.height) + pad;

let containerId = page.id;
if (typeof figma.createSection === "function") {
  const sec = figma.createSection();
  sec.name = "Aldervale Creamery — Desktop & Mobile";
  sec.x = 0;
  sec.y = 0;
  sec.fills = [solid(C.cream, 0.35)];
  sec.resizeWithoutConstraints(totalW, totalH);
  sec.appendChild(homeDesktop);
  sec.appendChild(homeMobile);
  sec.appendChild(delDesktop);
  sec.appendChild(delMobile);
  page.appendChild(sec);
  containerId = sec.id;
} else {
  page.appendChild(homeDesktop);
  page.appendChild(homeMobile);
  page.appendChild(delDesktop);
  page.appendChild(delMobile);
}

figma.viewport.scrollAndZoomIntoView([homeDesktop, homeMobile, delDesktop, delMobile]);

return {
  pageId: page.id,
  sectionId: containerId,
  frames: {
    homeDesktop: { id: homeDesktop.id, w: Math.round(homeDesktop.width), h: Math.round(homeDesktop.height) },
    homeMobile: { id: homeMobile.id, w: Math.round(homeMobile.width), h: Math.round(homeMobile.height) },
    deliveryDesktop: { id: delDesktop.id, w: Math.round(delDesktop.width), h: Math.round(delDesktop.height) },
    deliveryMobile: { id: delMobile.id, w: Math.round(delMobile.width), h: Math.round(delMobile.height) }
  },
  imageSlots: slots
};
