// Figma Plugin API payload for Ironwood Reach Solar (v2, Neon Citrus)
// Palette: #F4FF61 (sun-lime), #B8F94A, #4FE08A, #12B5A6, #0A5C7A (deep teal), #0A0A0A, #FFFFFF
// Font: Inter only (per hard gate rule)

await Promise.all([
  figma.loadFontAsync({ family: "Inter", style: "Regular" }),
  figma.loadFontAsync({ family: "Inter", style: "Medium" }),
  figma.loadFontAsync({ family: "Inter", style: "Semi Bold" }),
  figma.loadFontAsync({ family: "Inter", style: "Bold" }),
  figma.loadFontAsync({ family: "Inter", style: "Extra Bold" }),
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
  return [{ type: "SOLID", color: hex(h), opacity }];
}

function makeFrame(name, opts = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.fills = opts.fill ? solid(opts.fill, opts.opacity ?? 1) : [];
  if (opts.stroke) {
    f.strokes = solid(opts.stroke);
    f.strokeWeight = opts.strokeWeight ?? 1;
  }
  if (opts.radius !== undefined) f.cornerRadius = opts.radius;
  if (opts.w && opts.h) f.resize(opts.w, opts.h);
  else if (opts.w) f.resize(opts.w, 100);
  if (opts.layout) {
    f.layoutMode = opts.layout;
    f.primaryAxisSizingMode = opts.primarySizing ?? "AUTO";
    f.counterAxisSizingMode = opts.counterSizing ?? "FIXED";
    f.itemSpacing = opts.gap ?? 0;
    f.paddingTop = opts.pt ?? opts.py ?? opts.p ?? 0;
    f.paddingBottom = opts.pb ?? opts.py ?? opts.p ?? 0;
    f.paddingLeft = opts.pl ?? opts.px ?? opts.p ?? 0;
    f.paddingRight = opts.pr ?? opts.px ?? opts.p ?? 0;
    if (opts.align) f.counterAxisAlignItems = opts.align;
    if (opts.justify) f.primaryAxisAlignItems = opts.justify;
  }
  if (opts.clips !== undefined) f.clipsContent = opts.clips;
  return f;
}

function makeText(str, size, weight, color, width = null, lineHeight = null) {
  const t = figma.createText();
  t.fontName = { family: "Inter", style: weight };
  t.fontSize = size;
  t.fills = solid(color);
  t.characters = str;
  if (lineHeight) t.lineHeight = { value: lineHeight, unit: "PIXELS" };
  if (width) {
    t.resize(width, 20);
    t.textAutoResize = "HEIGHT";
  } else {
    t.textAutoResize = "WIDTH_AND_HEIGHT";
  }
  return t;
}

function makeButton(label, bg, fg, focusRing = null) {
  const btn = makeFrame("Button: " + label, {
    fill: bg,
    layout: "HORIZONTAL",
    primarySizing: "AUTO",
    counterSizing: "AUTO",
    px: 24,
    py: 14,
    align: "CENTER",
    justify: "CENTER",
    radius: 0,
  });
  if (focusRing) {
    btn.strokes = solid(focusRing);
    btn.strokeWeight = 3;
  }
  btn.appendChild(makeText(label, 16, "Bold", fg));
  return btn;
}

function makeChip(label, selected = false, dark = false) {
  const bg = selected ? "#B8F94A" : dark ? "#0A5C7A" : "#FFFFFF";
  const fg = selected ? "#0A0A0A" : dark ? "#FFFFFF" : "#0A0A0A";
  const border = selected ? "#0A0A0A" : dark ? "#12B5A6" : "#0A0A0A";
  const c = makeFrame("Chip: " + label, {
    fill: bg,
    stroke: border,
    strokeWeight: selected ? 2 : 1,
    layout: "HORIZONTAL",
    primarySizing: "AUTO",
    counterSizing: "AUTO",
    px: 14,
    py: 8,
    radius: 0,
  });
  c.appendChild(makeText(label, 14, selected ? "Bold" : "Medium", fg));
  return c;
}

function makeSlot(name, w, h, bg = "#0A5C7A") {
  const slot = makeFrame("IMAGE_SLOT:" + name, {
    fill: bg,
    w,
    h,
    clips: true,
  });
  const bar = figma.createRectangle();
  bar.name = "Photo framing guide";
  bar.resize(w, 6);
  bar.y = h - 6;
  bar.fills = solid("#4FE08A");
  slot.appendChild(bar);
  return slot;
}

const page = figma.currentPage;
page.name = "Ironwood Reach Solar — v2 Neon Citrus";
for (const child of [...page.children]) {
  child.remove();
}

const imageSlots = {};

function buildDesktop(isDark) {
  const bgPage = isDark ? "#0A5C7A" : "#F4FF61";
  const heroBg = isDark ? "#0A5C7A" : "#F4FF61";
  const heroInk = isDark ? "#F4FF61" : "#0A0A0A";
  const heroBody = isDark ? "#FFFFFF" : "#0A0A0A";
  const btnBg = isDark ? "#F4FF61" : "#0A0A0A";
  const btnFg = isDark ? "#0A0A0A" : "#F4FF61";

  const root = makeFrame(isDark ? "Desktop — Dark (1440)" : "Desktop — Light (1440)", {
    fill: bgPage,
    layout: "VERTICAL",
    w: 1440,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    gap: 0,
  });

  // 1. NAV + HERO BAND
  const heroBand = makeFrame("Band: Hero", {
    fill: heroBg,
    layout: "VERTICAL",
    w: 1440,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    px: 80,
    pt: 24,
    pb: 96,
    gap: 48,
  });

  const nav = makeFrame("Nav", {
    layout: "HORIZONTAL",
    w: 1280,
    primarySizing: "FIXED",
    counterSizing: "AUTO",
    align: "CENTER",
    justify: "SPACE_BETWEEN",
    pb: 20,
  });
  nav.appendChild(makeText("Ironwood Reach Solar", 20, "Extra Bold", heroInk));

  const navRight = makeFrame("Nav Links", {
    layout: "HORIZONTAL",
    primarySizing: "AUTO",
    counterSizing: "AUTO",
    gap: 28,
    align: "CENTER",
  });
  for (const item of ["Estimator", "Battery", "Compare quote", "Install day", "Office"]) {
    navRight.appendChild(makeText(item, 15, "Semi Bold", heroBody));
  }
  const themeBtn = makeFrame("Theme Toggle (36px)", {
    fill: isDark ? "#F4FF61" : "#0A0A0A",
    w: 36,
    h: 36,
    radius: 18,
    layout: "HORIZONTAL",
    primarySizing: "FIXED",
    counterSizing: "FIXED",
    align: "CENTER",
    justify: "CENTER",
  });
  themeBtn.appendChild(makeText(isDark ? "S" : "M", 14, "Bold", isDark ? "#0A0A0A" : "#F4FF61"));
  navRight.appendChild(themeBtn);
  nav.appendChild(navRight);
  heroBand.appendChild(nav);

  const navRule = figma.createRectangle();
  navRule.name = "Nav Rule";
  navRule.resize(1280, 1);
  navRule.fills = solid(isDark ? "#4FE08A" : "#0A0A0A");
  heroBand.appendChild(navRule);

  // Hero split container (1280 x 640)
  const heroSplit = makeFrame("Hero Split (1280)", {
    w: 1280,
    h: 640,
    clips: true,
  });

  // Photo cols 6-12: 750x640 at x=530
  const heroSlot = makeSlot("solar-hero.jpg", 750, 640, "#0A5C7A");
  heroSlot.x = 530;
  heroSlot.y = 0;
  heroSplit.appendChild(heroSlot);
  if (!isDark) imageSlots["solar-hero.jpg (desktop)"] = heroSlot.id;

  // Sun disc 420px centred on photo's left edge (x=530), upper-left sky
  const sunDisc = figma.createEllipse();
  sunDisc.name = "Sun Disc (420px)";
  sunDisc.resize(420, 420);
  sunDisc.x = 320;
  sunDisc.y = -70;
  sunDisc.fills = solid("#F4FF61");
  heroSplit.appendChild(sunDisc);

  // Left text column (cols 1-5, width 480)
  const heroCopy = makeFrame("Hero Copy (cols 1-5)", {
    layout: "VERTICAL",
    w: 480,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    gap: 28,
  });
  heroCopy.x = 0;
  heroCopy.y = 48;
  heroCopy.appendChild(makeText("Work out your own numbers first.", 88, "Extra Bold", heroInk, 480, 86));
  heroCopy.appendChild(
    makeText(
      "See what panels or a home battery would do for your roof and bills in Australia, with every assumption open to change before you ever talk to anyone.",
      22,
      "Regular",
      heroBody,
      460,
      32
    )
  );
  heroCopy.appendChild(makeButton("Start your estimate", btnBg, btnFg));
  heroSplit.appendChild(heroCopy);
  heroBand.appendChild(heroSplit);
  root.appendChild(heroBand);

  // 2. ESTIMATOR BAND (teal #0A5C7A full-bleed)
  const estBand = makeFrame("Band: Estimator", {
    fill: "#0A5C7A",
    layout: "VERTICAL",
    w: 1440,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    px: 80,
    py: 120,
    gap: 40,
  });
  estBand.appendChild(makeText("Your roof, your bill, your numbers", 56, "Extra Bold", "#F4FF61", 1280, 60));

  const estCard = makeFrame("Estimator Instrument Card", {
    fill: "#FFFFFF",
    stroke: "#0A0A0A",
    strokeWeight: 2,
    layout: "HORIZONTAL",
    w: 1280,
    primarySizing: "FIXED",
    counterSizing: "AUTO",
    p: 48,
    gap: 48,
  });

  const estLeft = makeFrame("Estimator Inputs", {
    layout: "VERTICAL",
    w: 560,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    gap: 24,
  });
  estLeft.appendChild(makeText("Suburb or postcode", 16, "Bold", "#0A0A0A"));
  const subInput = makeFrame("Input: Suburb", {
    fill: "#FFFFFF",
    stroke: "#0A0A0A",
    strokeWeight: 1,
    layout: "HORIZONTAL",
    w: 560,
    primarySizing: "FIXED",
    counterSizing: "AUTO",
    px: 16,
    py: 12,
  });
  subInput.appendChild(makeText("Fremantle 6160", 16, "Medium", "#0A0A0A"));
  estLeft.appendChild(subInput);

  estLeft.appendChild(makeText("Roof direction", 16, "Bold", "#0A0A0A"));
  const dirRow = makeFrame("Direction Chips", {
    layout: "HORIZONTAL",
    w: 560,
    primarySizing: "FIXED",
    counterSizing: "AUTO",
    gap: 8,
  });
  dirRow.appendChild(makeChip("North 1.00", false));
  dirRow.appendChild(makeChip("NW / NE 0.97", true));
  dirRow.appendChild(makeChip("E / W 0.88", false));
  dirRow.appendChild(makeChip("Flat 0.90", false));
  estLeft.appendChild(dirRow);

  estLeft.appendChild(makeText("Roof pitch & shading", 16, "Bold", "#0A0A0A"));
  const pitchRow = makeFrame("Pitch & Shade Chips", {
    layout: "HORIZONTAL",
    w: 560,
    primarySizing: "FIXED",
    counterSizing: "AUTO",
    gap: 8,
  });
  pitchRow.appendChild(makeChip("Medium pitch 1.00", true));
  pitchRow.appendChild(makeChip("No shade 1.00", true));
  pitchRow.appendChild(makeChip("Some afternoon 0.90", false));
  estLeft.appendChild(pitchRow);

  estLeft.appendChild(makeText("When power is used & last quarterly bill", 16, "Bold", "#0A0A0A"));
  const useRow = makeFrame("Usage Chips", {
    layout: "HORIZONTAL",
    w: 560,
    primarySizing: "FIXED",
    counterSizing: "AUTO",
    gap: 8,
  });
  useRow.appendChild(makeChip("Out all day 35%", false));
  useRow.appendChild(makeChip("Mixed 50%", true));
  useRow.appendChild(makeChip("Home most day 65%", false));
  estLeft.appendChild(useRow);

  estLeft.appendChild(makeText("System size (kW) & battery", 16, "Bold", "#0A0A0A"));
  const sysRow = makeFrame("System Chips", {
    layout: "HORIZONTAL",
    w: 560,
    primarySizing: "FIXED",
    counterSizing: "AUTO",
    gap: 8,
  });
  sysRow.appendChild(makeChip("6.6 kW", true));
  sysRow.appendChild(makeChip("10.0 kW", false));
  sysRow.appendChild(makeChip("Battery: 10 kWh", true));
  estLeft.appendChild(sysRow);
  estCard.appendChild(estLeft);

  const estRight = makeFrame("Estimator Readout", {
    fill: "#FFFFFF",
    stroke: "#12B5A6",
    strokeWeight: 1,
    layout: "VERTICAL",
    w: 576,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    p: 32,
    gap: 20,
  });
  estRight.appendChild(makeText("Estimated yearly generation (range)", 15, "Bold", "#0A5C7A"));
  estRight.appendChild(makeText("9,210 to 11,260 kWh", 64, "Extra Bold", "#0A0A0A", 512, 68));
  estRight.appendChild(makeText("Estimated bill offset: A$2,270 to A$2,770 a year (75% used at home)", 18, "Semi Bold", "#0A0A0A", 512, 26));

  const actionRow = makeFrame("Readout Actions", {
    layout: "HORIZONTAL",
    primarySizing: "AUTO",
    counterSizing: "AUTO",
    gap: 12,
  });
  actionRow.appendChild(makeButton("Show my workings", "#0A0A0A", "#F4FF61"));
  actionRow.appendChild(makeButton("Print summary", "#F4FF61", "#0A0A0A"));
  estRight.appendChild(actionRow);

  estRight.appendChild(
    makeText(
      "Starting assumptions you can change, not measured results for your roof: 1,600 kWh/kW/yr, A$0.32/kWh paid, A$0.03/kWh exported, 0.5%/yr degradation.",
      14,
      "Regular",
      "#0A0A0A",
      512,
      20
    )
  );
  estCard.appendChild(estRight);
  estBand.appendChild(estCard);
  root.appendChild(estBand);

  // 3. TWO PATHS (split full-bleed: left lime #F4FF61, right #4FE08A)
  const pathsBand = makeFrame("Band: Two Paths", {
    layout: "HORIZONTAL",
    w: 1440,
    primarySizing: "FIXED",
    counterSizing: "AUTO",
    gap: 0,
  });
  const pathLeft = makeFrame("Path: Panels and battery", {
    fill: "#F4FF61",
    layout: "VERTICAL",
    w: 720,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    px: 80,
    py: 96,
    gap: 16,
  });
  pathLeft.appendChild(makeText("Panels and battery", 64, "Extra Bold", "#0A0A0A", 560, 68));
  pathLeft.appendChild(makeText("For homeowners comparing panels alone against panels plus storage.", 18, "Regular", "#0A0A0A", 560, 26));
  pathsBand.appendChild(pathLeft);

  const pathRight = makeFrame("Path: Business and farms", {
    fill: "#4FE08A",
    layout: "VERTICAL",
    w: 720,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    px: 80,
    py: 96,
    gap: 16,
  });
  pathRight.appendChild(makeText("Business and farms", 64, "Extra Bold", "#0A0A0A", 560, 68));
  pathRight.appendChild(makeText("For bigger roofs and daytime equipment loads from 15 kW to 50 kW.", 18, "Regular", "#0A0A0A", 560, 26));
  pathsBand.appendChild(pathRight);
  root.appendChild(pathsBand);

  // 4. BATTERY BAND (teal #0A5C7A, photo cols 1-7, copy cols 8-12)
  const batBand = makeFrame("Band: Battery", {
    fill: "#0A5C7A",
    layout: "VERTICAL",
    w: 1440,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    py: 120,
    pr: 80,
    gap: 48,
  });
  const batTop = makeFrame("Battery Split", {
    layout: "HORIZONTAL",
    w: 1360,
    primarySizing: "FIXED",
    counterSizing: "AUTO",
    gap: 48,
    align: "MIN",
  });
  const batSlot = makeSlot("solar-battery.jpg", 760, 570, "#12B5A6");
  batTop.appendChild(batSlot);
  if (!isDark) imageSlots["solar-battery.jpg (desktop)"] = batSlot.id;

  const batCopy = makeFrame("Battery Copy", {
    layout: "VERTICAL",
    w: 552,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    gap: 24,
  });
  batCopy.appendChild(makeText("When a battery earns its keep", 56, "Extra Bold", "#F4FF61", 552, 60));
  batCopy.appendChild(
    makeText(
      "Panels make most power at midday. If your house is empty until dusk, a battery shifts that midday surplus into the evening instead of exporting it for A$0.03 per kWh.",
      18,
      "Regular",
      "#FFFFFF",
      552,
      28
    )
  );
  batCopy.appendChild(makeChip("Battery slider: 10 kWh (+25 points)", true));
  batTop.appendChild(batCopy);
  batBand.appendChild(batTop);
  root.appendChild(batBand);

  // 5. COMPARE A QUOTE (lime #F4FF61)
  const quoteBand = makeFrame("Band: Compare a quote", {
    fill: isDark ? "#0A5C7A" : "#F4FF61",
    layout: "VERTICAL",
    w: 1440,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    px: 80,
    py: 120,
    gap: 32,
  });
  quoteBand.appendChild(makeText("Compare a quote by its plain numbers", 56, "Extra Bold", heroInk, 1280, 60));
  const quoteStrip = makeFrame("Quote Strip", {
    fill: "#FFFFFF",
    stroke: "#0A0A0A",
    strokeWeight: 2,
    layout: "HORIZONTAL",
    w: 1280,
    primarySizing: "FIXED",
    counterSizing: "AUTO",
    p: 32,
    gap: 24,
    align: "CENTER",
  });
  quoteStrip.appendChild(makeText("Quote total: A$8,200  |  Panels: 6.6 kW  |  Battery: 0 kWh  ->  A$1.24 per watt of panels", 18, "Bold", "#0A0A0A", 1216, 26));
  quoteBand.appendChild(quoteStrip);
  root.appendChild(quoteBand);

  // 6. INSTALL DAY (teal #0A5C7A, rails photo cols 1-5, 5-step timeline cols 6-12)
  const instBand = makeFrame("Band: Install day", {
    fill: "#0A5C7A",
    layout: "HORIZONTAL",
    w: 1440,
    primarySizing: "FIXED",
    counterSizing: "AUTO",
    py: 120,
    pr: 80,
    gap: 48,
    align: "MAX",
  });
  const railsSlot = makeSlot("solar-rails.jpg", 520, 650, "#12B5A6");
  instBand.appendChild(railsSlot);
  if (!isDark) imageSlots["solar-rails.jpg (desktop)"] = railsSlot.id;

  const instRight = makeFrame("Install Timeline", {
    layout: "VERTICAL",
    w: 792,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    gap: 28,
  });
  instRight.appendChild(makeText("What happens on install day", 56, "Extra Bold", "#F4FF61", 792, 60));
  for (const step of [
    "1. Ladder or scaffold day",
    "2. Mounting — rails, clamps and earthing",
    "3. Inverter and switchboard connection",
    "4. Test and export check",
    "5. Handover walk-through",
  ]) {
    instRight.appendChild(makeText(step, 20, "Semi Bold", "#FFFFFF", 792, 28));
  }
  instBand.appendChild(instRight);
  root.appendChild(instBand);

  // 7. INCENTIVES & ROOF CHECK (lime #F4FF61)
  const roofBand = makeFrame("Band: Incentives and Roof Check", {
    fill: isDark ? "#0A5C7A" : "#F4FF61",
    layout: "VERTICAL",
    w: 1440,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    px: 80,
    py: 120,
    gap: 28,
  });
  roofBand.appendChild(makeText("Incentives and roof check", 56, "Extra Bold", heroInk, 1280, 60));
  roofBand.appendChild(
    makeText(
      "Rebates and feed-in rules change by state and scheme. Check official Australian Government Clean Energy Regulator and Energy Policy WA pages for current eligibility before deciding.",
      18,
      "Regular",
      heroBody,
      820,
      28
    )
  );
  const roofChips = makeFrame("Qualifying Chips", {
    layout: "HORIZONTAL",
    w: 1280,
    primarySizing: "FIXED",
    counterSizing: "AUTO",
    gap: 10,
  });
  roofChips.appendChild(makeChip("Tile roof", true));
  roofChips.appendChild(makeChip("Tin / Colorbond", false));
  roofChips.appendChild(makeChip("Single storey", true));
  roofChips.appendChild(makeChip("Three-phase power", false));
  roofBand.appendChild(roofChips);
  roofBand.appendChild(makeButton("Request a roof check", btnBg, btnFg));
  root.appendChild(roofBand);

  // 8. FOOTER (teal #0A5C7A)
  const footer = makeFrame("Band: Footer", {
    fill: "#0A5C7A",
    layout: "VERTICAL",
    w: 1440,
    primarySizing: "AUTO",
    counterSizing: "FIXED",
    px: 80,
    py: 64,
    gap: 20,
  });
  footer.appendChild(makeText("Ironwood Reach Solar — Australia", 20, "Extra Bold", "#F4FF61"));
  footer.appendChild(makeText("The look and the features can all change to suit you.", 16, "Regular", "#FFFFFF"));
  root.appendChild(footer);

  return root;
}

const desktopLight = buildDesktop(false);
desktopLight.x = 0;
desktopLight.y = 0;
page.appendChild(desktopLight);

const desktopDark = buildDesktop(true);
desktopDark.x = 1520;
desktopDark.y = 0;
page.appendChild(desktopDark);

// MOBILE 390 FRAME
const mobile = makeFrame("Mobile — Light (390)", {
  fill: "#F4FF61",
  layout: "VERTICAL",
  w: 390,
  primarySizing: "AUTO",
  counterSizing: "FIXED",
  gap: 0,
});

const mNav = makeFrame("Mobile Nav", {
  fill: "#F4FF61",
  layout: "HORIZONTAL",
  w: 390,
  primarySizing: "FIXED",
  counterSizing: "AUTO",
  px: 20,
  py: 16,
  align: "CENTER",
  justify: "SPACE_BETWEEN",
});
mNav.appendChild(makeText("Ironwood Reach Solar", 17, "Extra Bold", "#0A0A0A"));
const mTheme = makeFrame("Mobile Theme Toggle", {
  fill: "#0A0A0A",
  w: 36,
  h: 36,
  radius: 18,
  layout: "HORIZONTAL",
  primarySizing: "FIXED",
  counterSizing: "FIXED",
  align: "CENTER",
  justify: "CENTER",
});
mTheme.appendChild(makeText("M", 14, "Bold", "#F4FF61"));
mNav.appendChild(mTheme);
mobile.appendChild(mNav);

const mHeroPhotoWrap = makeFrame("Mobile Hero Photo (1:1)", {
  w: 390,
  h: 390,
  clips: true,
});
const mHeroSlot = makeSlot("solar-hero.jpg", 390, 390, "#0A5C7A");
mHeroPhotoWrap.appendChild(mHeroSlot);
imageSlots["solar-hero.jpg (mobile)"] = mHeroSlot.id;

const mSun = figma.createEllipse();
mSun.name = "Mobile Sun Disc (220px)";
mSun.resize(220, 220);
mSun.x = -110;
mSun.y = -110;
mSun.fills = solid("#F4FF61");
mHeroPhotoWrap.appendChild(mSun);
mobile.appendChild(mHeroPhotoWrap);

const mHeroCopy = makeFrame("Mobile Hero Copy", {
  fill: "#F4FF61",
  layout: "VERTICAL",
  w: 390,
  primarySizing: "AUTO",
  counterSizing: "FIXED",
  px: 20,
  py: 32,
  gap: 20,
});
mHeroCopy.appendChild(makeText("Work out your own numbers first.", 56, "Extra Bold", "#0A0A0A", 350, 56));
mHeroCopy.appendChild(makeButton("Start your estimate", "#0A0A0A", "#F4FF61"));
mobile.appendChild(mHeroCopy);

const mEst = makeFrame("Mobile Estimator Stepper", {
  fill: "#0A5C7A",
  layout: "VERTICAL",
  w: 390,
  primarySizing: "AUTO",
  counterSizing: "FIXED",
  px: 20,
  py: 48,
  gap: 20,
});
mEst.appendChild(makeText("Step 1 of 3: Roof & bill", 24, "Extra Bold", "#F4FF61", 350, 28));
const mSticky = makeFrame("Sticky Bottom Summary", {
  fill: "#FFFFFF",
  stroke: "#0A0A0A",
  strokeWeight: 2,
  layout: "VERTICAL",
  w: 350,
  primarySizing: "AUTO",
  counterSizing: "FIXED",
  p: 20,
  gap: 8,
});
mSticky.appendChild(makeText("9,210 to 11,260 kWh a year", 28, "Extra Bold", "#0A0A0A", 310, 32));
mSticky.appendChild(makeText("A$2,270 to A$2,770 estimated offset", 15, "Semi Bold", "#0A5C7A", 310, 22));
mEst.appendChild(mSticky);
mobile.appendChild(mEst);

const mBatSlot = makeSlot("solar-battery.jpg", 390, 292, "#12B5A6");
mobile.appendChild(mBatSlot);
imageSlots["solar-battery.jpg (mobile)"] = mBatSlot.id;

const mRailsSlot = makeSlot("solar-rails.jpg", 390, 260, "#12B5A6");
mobile.appendChild(mRailsSlot);
imageSlots["solar-rails.jpg (mobile)"] = mRailsSlot.id;

mobile.x = 3040;
mobile.y = 0;
page.appendChild(mobile);

// INTERACTIVE STATES STRIP
const states = makeFrame("Interactive States Strip", {
  fill: "#F4FF61",
  layout: "VERTICAL",
  w: 1280,
  primarySizing: "AUTO",
  counterSizing: "FIXED",
  p: 48,
  gap: 28,
});
states.appendChild(makeText("Interactive States Strip (Default, Hover, Focus, Selected)", 32, "Extra Bold", "#0A0A0A"));
const stateRow = makeFrame("States Row", {
  layout: "HORIZONTAL",
  w: 1184,
  primarySizing: "FIXED",
  counterSizing: "AUTO",
  gap: 16,
  align: "CENTER",
});
stateRow.appendChild(makeButton("Default (Lime)", "#0A0A0A", "#F4FF61"));
stateRow.appendChild(makeButton("Hover (Lime)", "#0A5C7A", "#FFFFFF"));
stateRow.appendChild(makeButton("Focus (Lime)", "#0A0A0A", "#F4FF61", "#0A0A0A"));
stateRow.appendChild(makeButton("Default (Teal)", "#F4FF61", "#0A0A0A"));
stateRow.appendChild(makeButton("Focus (Teal)", "#F4FF61", "#0A0A0A", "#F4FF61"));
stateRow.appendChild(makeChip("Chip Default", false));
stateRow.appendChild(makeChip("Chip Selected", true));
states.appendChild(stateRow);
states.x = 0;
states.y = 4200;
page.appendChild(states);

// WORKINGS SHEET & OFFICE VIEW
const sheet = makeFrame("Workings Drawer & Office View", {
  fill: "#0A5C7A",
  layout: "VERTICAL",
  w: 1280,
  primarySizing: "AUTO",
  counterSizing: "FIXED",
  p: 48,
  gap: 24,
});
sheet.appendChild(makeText("Show my workings — calculation worksheet", 36, "Extra Bold", "#F4FF61"));
const line1 = makeFrame("Highlighter Line", {
  fill: "#F4FF61",
  layout: "HORIZONTAL",
  primarySizing: "AUTO",
  counterSizing: "AUTO",
  px: 12,
  py: 6,
});
line1.appendChild(makeText("Your roof: 6.6 kW x 1,600 kWh x 0.97 NW x 1.00 pitch x 1.00 shade = 10,243 kWh/yr (9,219 to 11,267 kWh)", 16, "Bold", "#0A0A0A"));
sheet.appendChild(line1);
sheet.appendChild(makeText("Office Installer View: default assumptions editable (1,600 kWh/kW, A$0.32 paid, A$0.03 export, 0.5% degradation).", 16, "Medium", "#FFFFFF"));
sheet.x = 1520;
sheet.y = 4200;
page.appendChild(sheet);

return JSON.stringify({
  pageId: page.id,
  frames: {
    desktopLight: desktopLight.id,
    desktopDark: desktopDark.id,
    mobile: mobile.id,
    states: states.id,
    workingsAndOffice: sheet.id,
  },
  imageSlots,
});
