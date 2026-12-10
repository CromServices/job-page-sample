// Larkmead Dairy — Figma wireframe & design builder (use_figma payload)
// Builds all views on one page: Home (Desktop, Mobile, Dark Desktop),
// Delivery & Payment (Desktop, Mobile, Dark Desktop), and Contact (Desktop).

await Promise.all([
  figma.loadFontAsync({ family: "Inter", style: "Regular" }),
  figma.loadFontAsync({ family: "Inter", style: "Medium" }),
  figma.loadFontAsync({ family: "Inter", style: "Semi Bold" }),
  figma.loadFontAsync({ family: "Inter", style: "Bold" }),
]);

const page = figma.currentPage;
page.name = "Larkmead Dairy — Wireframes";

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

page.backgrounds = solid("#E6E2D5");

const LIGHT = {
  id: "light",
  bg: "#F7F3E3",
  surface: "#FFFFFF",
  band: "#EFEAD4",
  accentBand: "#DCE6B8",
  slotFill: "#DCE6B8",
  slotStroke: "#A9C97A",
  border: "#C5D4A0",
  borderStrong: "#5E8F4A",
  text: "#24452C",
  textMuted: "#355C3E",
  actionBg: "#24452C",
  actionText: "#F7F3E3",
  chipBg: "#FFFFFF",
  chipBorder: "#5E8F4A",
  chipText: "#24452C",
  focusRing: "#5E8F4A",
  stepDoneBg: "#24452C",
  stepDoneText: "#F7F3E3",
  stepUpcomingBg: "#DCE6B8",
  stepUpcomingBorder: "#5E8F4A",
  inputBg: "#FFFFFF",
  iconBadgeBg: "#DCE6B8",
  toggleBg: "#EFEAD4",
};

const DARK = {
  id: "dark",
  bg: "#142619",
  surface: "#1C3422",
  band: "#182E1E",
  accentBand: "#24452C",
  slotFill: "#24452C",
  slotStroke: "#5E8F4A",
  border: "#34593C",
  borderStrong: "#A9C97A",
  text: "#F7F3E3",
  textMuted: "#DCE6B8",
  actionBg: "#A9C97A",
  actionText: "#142619",
  chipBg: "#1C3422",
  chipBorder: "#5E8F4A",
  chipText: "#F7F3E3",
  focusRing: "#DCE6B8",
  stepDoneBg: "#A9C97A",
  stepDoneText: "#142619",
  stepUpcomingBg: "#1C3422",
  stepUpcomingBorder: "#5E8F4A",
  inputBg: "#102015",
  iconBadgeBg: "#24452C",
  toggleBg: "#24452C",
};

const imageSlots = [];
const builtFrames = [];

function createVStack(name, opts = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = "VERTICAL";
  f.primaryAxisSizingMode = opts.fixedHeight ? "FIXED" : "AUTO";
  f.counterAxisSizingMode = opts.fixedWidth ? "FIXED" : "AUTO";
  f.itemSpacing = opts.gap ?? 0;
  f.paddingTop = opts.pt ?? opts.py ?? opts.p ?? 0;
  f.paddingBottom = opts.pb ?? opts.py ?? opts.p ?? 0;
  f.paddingLeft = opts.pl ?? opts.px ?? opts.p ?? 0;
  f.paddingRight = opts.pr ?? opts.px ?? opts.p ?? 0;
  f.primaryAxisAlignItems = opts.justify ?? "MIN";
  f.counterAxisAlignItems = opts.align ?? "MIN";
  f.fills = opts.bg ? solid(opts.bg) : [];
  if (opts.stroke) {
    f.strokes = solid(opts.stroke);
    f.strokeWeight = opts.strokeWeight ?? 1;
  }
  if (opts.radius) f.cornerRadius = opts.radius;
  if (opts.w) f.resize(opts.w, opts.h ?? 100);
  return f;
}

function createHStack(name, opts = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = "HORIZONTAL";
  f.primaryAxisSizingMode = opts.fixedWidth ? "FIXED" : "AUTO";
  f.counterAxisSizingMode = opts.fixedHeight ? "FIXED" : "AUTO";
  f.itemSpacing = opts.gap ?? 0;
  f.paddingTop = opts.pt ?? opts.py ?? opts.p ?? 0;
  f.paddingBottom = opts.pb ?? opts.py ?? opts.p ?? 0;
  f.paddingLeft = opts.pl ?? opts.px ?? opts.p ?? 0;
  f.paddingRight = opts.pr ?? opts.px ?? opts.p ?? 0;
  f.primaryAxisAlignItems = opts.justify ?? "MIN";
  f.counterAxisAlignItems = opts.align ?? "MIN";
  f.fills = opts.bg ? solid(opts.bg) : [];
  if (opts.wrap) {
    f.primaryAxisSizingMode = "FIXED";
    f.counterAxisSizingMode = "AUTO";
    f.layoutWrap = "WRAP";
    f.counterAxisSpacing = opts.rowGap ?? opts.gap ?? 10;
  }
  if (opts.stroke) {
    f.strokes = solid(opts.stroke);
    f.strokeWeight = opts.strokeWeight ?? 1;
  }
  if (opts.radius) f.cornerRadius = opts.radius;
  if (opts.w) f.resize(opts.w, opts.h ?? 40);
  return f;
}

function addText(parent, str, opts = {}) {
  const t = figma.createText();
  t.fontName = { family: "Inter", style: opts.style ?? "Regular" };
  t.fontSize = opts.size ?? 16;
  t.characters = str;
  t.fills = solid(opts.color ?? "#24452C");
  if (opts.lineHeight) {
    t.lineHeight = { value: opts.lineHeight, unit: "PIXELS" };
  }
  if (opts.letterSpacing) {
    t.letterSpacing = { value: opts.letterSpacing, unit: "PERCENT" };
  }
  if (opts.align) t.textAlignHorizontal = opts.align;
  parent.appendChild(t);
  if (opts.fill) {
    t.textAutoResize = "HEIGHT";
    t.layoutSizingHorizontal = "FILL";
  } else {
    t.textAutoResize = "WIDTH_AND_HEIGHT";
  }
  return t;
}

function addSvg(parent, svgStr, w, h, name) {
  const node = figma.createNodeFromSvg(svgStr);
  node.name = name || "icon";
  node.fills = [];
  node.resize(w, h);
  parent.appendChild(node);
  return node;
}

function svgMoon(c) {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function svgSun(c) {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="4" stroke="${c}" stroke-width="2"/><path d="M12 2V4M12 20V22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M2 12H4M20 12H22M4.93 19.07L6.34 17.66M17.66 6.34L19.07 4.93" stroke="${c}" stroke-width="2" stroke-linecap="round"/></svg>`;
}

function svgDrop(c) {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.5C12 2.5 5.5 10.2 5.5 14.8C5.5 18.5 8.4 21.5 12 21.5C15.6 21.5 18.5 18.5 18.5 14.8C18.5 10.2 12 2.5 12 2.5Z" fill="${c}"/></svg>`;
}

function svgCard(c) {
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="5" width="20" height="14" rx="2.5" stroke="${c}" stroke-width="1.8"/><path d="M2 10H22" stroke="${c}" stroke-width="1.8"/><path d="M6 15H10" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
}

function svgWallet(c) {
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="6" width="18" height="13" rx="2.5" stroke="${c}" stroke-width="1.8"/><path d="M16 12.5H21" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/><path d="M5 6V5C5 4.17 5.67 3.5 6.5 3.5H17.5C18.33 3.5 19 4.17 19 5V6" stroke="${c}" stroke-width="1.8"/></svg>`;
}

function svgCash(c) {
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="6" width="20" height="12" rx="2" stroke="${c}" stroke-width="1.8"/><circle cx="12" cy="12" r="3" stroke="${c}" stroke-width="1.8"/><path d="M6 12H6.01M18 12H18.01" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/></svg>`;
}

function svgCheck(c) {
  return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 13L9.5 17.5L19 7" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function addButton(parent, label, T, variant = "primary", fullWidth = false) {
  const isPrimary = variant === "primary";
  const btn = createHStack(`btn-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, {
    px: 22,
    py: 13,
    radius: 10,
    align: "CENTER",
    justify: "CENTER",
    bg: isPrimary ? T.actionBg : undefined,
    stroke: isPrimary ? undefined : T.borderStrong,
    strokeWeight: isPrimary ? 0 : 1.5,
  });
  parent.appendChild(btn);
  if (fullWidth) {
    btn.layoutSizingHorizontal = "FILL";
  }
  addText(btn, label, {
    style: "Semi Bold",
    size: 15,
    lineHeight: 20,
    color: isPrimary ? T.actionText : T.text,
  });
  return btn;
}

function addImageSlot(parent, slotName, w, h, T, frameLabel) {
  const rect = figma.createRectangle();
  rect.name = slotName;
  rect.resize(w, h);
  rect.cornerRadius = 16;
  rect.fills = solid(T.slotFill);
  rect.strokes = solid(T.slotStroke);
  rect.strokeWeight = 1;
  parent.appendChild(rect);
  imageSlots.push({
    name: slotName,
    nodeId: rect.id,
    frame: frameLabel,
    width: w,
    height: h,
  });
  return rect;
}

function addInput(parent, label, placeholder, T, opts = {}) {
  const wrap = createVStack(`field-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, {
    gap: 8,
  });
  parent.appendChild(wrap);
  wrap.layoutSizingHorizontal = "FILL";

  addText(wrap, label, {
    style: "Semi Bold",
    size: 15,
    lineHeight: 20,
    color: T.text,
    fill: true,
  });

  if (opts.helper) {
    addText(wrap, opts.helper, {
      style: "Regular",
      size: 14,
      lineHeight: 20,
      color: T.textMuted,
      fill: true,
    });
  }

  const box = createHStack("input-box", {
    px: 14,
    py: opts.multiline ? 14 : 13,
    radius: 10,
    bg: T.inputBg,
    stroke: opts.focused ? T.focusRing : T.borderStrong,
    strokeWeight: opts.focused ? 2 : 1.5,
    align: opts.multiline ? "MIN" : "CENTER",
  });
  wrap.appendChild(box);
  if (opts.multiline) {
    box.resize(100, 108);
    box.layoutSizingVertical = "FIXED";
  }
  box.layoutSizingHorizontal = "FILL";
  addText(box, placeholder, {
    style: "Regular",
    size: 15,
    lineHeight: 22,
    color: T.textMuted,
    fill: true,
  });
  return wrap;
}

function addRadioChip(parent, label, T, selected, focused, isMobile) {
  const chip = createHStack(`chip-${label.toLowerCase().slice(0, 18).replace(/[^a-z0-9]+/g, "-")}`, {
    gap: 10,
    px: 15,
    py: 11,
    radius: 999,
    align: "CENTER",
    bg: selected ? T.actionBg : T.chipBg,
    stroke: selected ? T.actionBg : T.chipBorder,
    strokeWeight: 1.5,
  });

  let targetParent = parent;
  if (focused) {
    const ring = createHStack("chip-focus-ring", {
      p: 3,
      radius: 999,
      stroke: T.focusRing,
      strokeWeight: 2,
    });
    parent.appendChild(ring);
    if (isMobile) ring.layoutSizingHorizontal = "FILL";
    targetParent = ring;
  }

  targetParent.appendChild(chip);
  if (isMobile) {
    chip.layoutSizingHorizontal = "FILL";
  }

  const dotOuter = createHStack("radio-indicator", {
    w: 16,
    h: 16,
    fixedWidth: true,
    fixedHeight: true,
    radius: 999,
    align: "CENTER",
    justify: "CENTER",
    stroke: selected ? T.actionText : T.chipBorder,
    strokeWeight: 1.5,
  });
  chip.appendChild(dotOuter);

  if (selected) {
    const dotInner = figma.createEllipse();
    dotInner.name = "radio-dot";
    dotInner.resize(7, 7);
    dotInner.fills = solid(T.actionText);
    dotOuter.appendChild(dotInner);
  }

  addText(chip, label, {
    style: selected ? "Semi Bold" : "Medium",
    size: 14,
    lineHeight: 20,
    color: selected ? T.actionText : T.chipText,
    fill: isMobile,
  });

  return chip;
}

function addNav(root, T, activeView, isMobile) {
  const navOuter = createVStack("site-nav", {
    bg: T.bg,
  });
  root.appendChild(navOuter);
  navOuter.layoutSizingHorizontal = "FILL";

  if (!isMobile) {
    const row = createHStack("nav-inner", {
      w: 1200,
      h: 76,
      fixedWidth: true,
      fixedHeight: true,
      justify: "SPACE_BETWEEN",
      align: "CENTER",
    });
    const center = createHStack("nav-container", {
      px: 120,
      justify: "CENTER",
    });
    navOuter.appendChild(center);
    center.layoutSizingHorizontal = "FILL";
    center.appendChild(row);

    const brand = createHStack("brand", { gap: 10, align: "CENTER" });
    row.appendChild(brand);
    addSvg(brand, svgDrop(T.actionBg), 18, 18, "brand-mark");
    addText(brand, "Larkmead Dairy", {
      style: "Bold",
      size: 19,
      lineHeight: 24,
      color: T.text,
      letterSpacing: -1,
    });

    const right = createHStack("nav-right", { gap: 28, align: "CENTER" });
    row.appendChild(right);

    const links = [
      { id: "home", label: "Home" },
      { id: "services", label: "Delivery & payment" },
      { id: "contact", label: "Contact" },
    ];
    for (const l of links) {
      const isAct = l.id === activeView;
      const item = createVStack(`nav-link-${l.id}`, { gap: 4, align: "CENTER" });
      right.appendChild(item);
      addText(item, l.label, {
        style: isAct ? "Semi Bold" : "Medium",
        size: 15,
        lineHeight: 20,
        color: isAct ? T.text : T.textMuted,
      });
      const bar = figma.createRectangle();
      bar.name = "active-underline";
      bar.resize(28, 2);
      bar.cornerRadius = 2;
      bar.fills = isAct ? solid(T.actionBg) : [];
      item.appendChild(bar);
    }

    const toggle = createHStack("theme-toggle", {
      w: 36,
      h: 36,
      fixedWidth: true,
      fixedHeight: true,
      radius: 999,
      align: "CENTER",
      justify: "CENTER",
      bg: T.toggleBg,
      stroke: T.border,
      strokeWeight: 1,
    });
    right.appendChild(toggle);
    addSvg(
      toggle,
      T.id === "light" ? svgMoon(T.text) : svgSun(T.text),
      18,
      18,
      T.id === "light" ? "icon-moon" : "icon-sun"
    );
  } else {
    const topRow = createHStack("nav-top", {
      px: 20,
      py: 12,
      justify: "SPACE_BETWEEN",
      align: "CENTER",
    });
    navOuter.appendChild(topRow);
    topRow.layoutSizingHorizontal = "FILL";

    const brand = createHStack("brand", { gap: 8, align: "CENTER" });
    topRow.appendChild(brand);
    addSvg(brand, svgDrop(T.actionBg), 16, 16, "brand-mark");
    addText(brand, "Larkmead Dairy", {
      style: "Bold",
      size: 17,
      lineHeight: 22,
      color: T.text,
      letterSpacing: -1,
    });

    const toggle = createHStack("theme-toggle", {
      w: 34,
      h: 34,
      fixedWidth: true,
      fixedHeight: true,
      radius: 999,
      align: "CENTER",
      justify: "CENTER",
      bg: T.toggleBg,
      stroke: T.border,
      strokeWeight: 1,
    });
    topRow.appendChild(toggle);
    addSvg(
      toggle,
      T.id === "light" ? svgMoon(T.text) : svgSun(T.text),
      16,
      16,
      T.id === "light" ? "icon-moon" : "icon-sun"
    );

    const linkRow = createHStack("nav-links", {
      px: 20,
      pb: 12,
      gap: 20,
      align: "CENTER",
    });
    navOuter.appendChild(linkRow);
    linkRow.layoutSizingHorizontal = "FILL";

    const links = [
      { id: "home", label: "Home" },
      { id: "services", label: "Delivery & payment" },
      { id: "contact", label: "Contact" },
    ];
    for (const l of links) {
      const isAct = l.id === activeView;
      const item = createVStack(`nav-link-${l.id}`, { gap: 3, align: "MIN" });
      linkRow.appendChild(item);
      addText(item, l.label, {
        style: isAct ? "Semi Bold" : "Medium",
        size: 14,
        lineHeight: 20,
        color: isAct ? T.text : T.textMuted,
      });
      const bar = figma.createRectangle();
      bar.name = "active-underline";
      bar.resize(24, 2);
      bar.cornerRadius = 2;
      bar.fills = isAct ? solid(T.actionBg) : [];
      item.appendChild(bar);
    }
  }

  const divider = figma.createRectangle();
  divider.name = "nav-divider";
  divider.resize(isMobile ? 390 : 1440, 1);
  divider.fills = solid(T.border);
  navOuter.appendChild(divider);
  divider.layoutSizingHorizontal = "FILL";
}

function addFooter(root, T, isMobile) {
  const foot = createVStack("site-footer", {
    bg: T.band,
    px: isMobile ? 20 : 120,
    py: isMobile ? 28 : 36,
    gap: 14,
  });
  root.appendChild(foot);
  foot.layoutSizingHorizontal = "FILL";

  const divider = figma.createRectangle();
  divider.name = "footer-top-rule";
  divider.resize(isMobile ? 350 : 1200, 1);
  divider.fills = solid(T.border);
  foot.appendChild(divider);
  divider.layoutSizingHorizontal = "FILL";

  const inner = isMobile
    ? createVStack("footer-inner", { gap: 14 })
    : createHStack("footer-inner", { justify: "SPACE_BETWEEN", align: "CENTER" });
  foot.appendChild(inner);
  inner.layoutSizingHorizontal = "FILL";

  const left = createVStack("footer-brand", { gap: 4 });
  inner.appendChild(left);
  if (isMobile) left.layoutSizingHorizontal = "FILL";
  addText(left, "Larkmead Dairy", {
    style: "Bold",
    size: 16,
    lineHeight: 22,
    color: T.text,
    fill: isMobile,
  });
  addText(left, "Chilled milk, butter and yoghurt packed cold for your doorstep.", {
    style: "Regular",
    size: 14,
    lineHeight: 20,
    color: T.textMuted,
    fill: isMobile,
  });

  const nav = createHStack("footer-links", {
    gap: isMobile ? 16 : 20,
    align: "CENTER",
    wrap: isMobile,
  });
  inner.appendChild(nav);
  if (isMobile) nav.layoutSizingHorizontal = "FILL";
  for (const label of ["Home", "Delivery & payment", "Contact"]) {
    addText(nav, label, {
      style: "Medium",
      size: 14,
      lineHeight: 20,
      color: T.text,
    });
  }
}

function buildHomeFrame(T, isMobile) {
  const frameName = `Home — ${T.id === "dark" ? "Dark " : ""}${isMobile ? "Mobile (390)" : "Desktop (1440)"}`;
  const W = isMobile ? 390 : 1440;
  const padX = isMobile ? 20 : 120;

  const root = createVStack(frameName, {
    w: W,
    fixedWidth: true,
    bg: T.bg,
  });
  page.appendChild(root);

  addNav(root, T, "home", isMobile);

  // Band 1: Split Hero
  const heroBand = createVStack("hero-band", {
    px: padX,
    py: isMobile ? 24 : 60,
    bg: T.bg,
  });
  root.appendChild(heroBand);
  heroBand.layoutSizingHorizontal = "FILL";

  if (!isMobile) {
    const heroRow = createHStack("hero-split", {
      gap: 48,
      align: "CENTER",
    });
    heroBand.appendChild(heroRow);
    heroRow.layoutSizingHorizontal = "FILL";

    const heroCopy = createVStack("hero-copy", { gap: 20 });
    heroRow.appendChild(heroCopy);
    heroCopy.layoutSizingHorizontal = "FILL";

    addText(heroCopy, "Open the door to milk that still tastes like morning.", {
      style: "Bold",
      size: 46,
      lineHeight: 54,
      letterSpacing: -2,
      color: T.text,
      fill: true,
    });
    addText(
      heroCopy,
      "Whole milk, cultured butter and set natural yoghurt chilled straight from bottling and packed in wool-lined crates. Check how delivery works for your postcode, choose how you pay and follow every crate to your doorstep.",
      {
        style: "Regular",
        size: 18,
        lineHeight: 28,
        color: T.textMuted,
        fill: true,
      }
    );

    const ctaRow = createHStack("hero-cta-row", { gap: 12, pt: 8 });
    heroCopy.appendChild(ctaRow);
    addButton(ctaRow, "Check delivery & payment", T, "primary");
    addButton(ctaRow, "Track an order", T, "secondary");

    addImageSlot(heroRow, "img-hero", 624, 468, T, frameName);
  } else {
    const heroCol = createVStack("hero-stacked", { gap: 20 });
    heroBand.appendChild(heroCol);
    heroCol.layoutSizingHorizontal = "FILL";

    addImageSlot(heroCol, "img-hero", 350, 262, T, frameName);

    addText(heroCol, "Open the door to milk that still tastes like morning.", {
      style: "Bold",
      size: 30,
      lineHeight: 36,
      letterSpacing: -1.5,
      color: T.text,
      fill: true,
    });
    addText(
      heroCol,
      "Whole milk, cultured butter and set natural yoghurt chilled straight from bottling and packed in wool-lined crates for your doorstep.",
      {
        style: "Regular",
        size: 16,
        lineHeight: 24,
        color: T.textMuted,
        fill: true,
      }
    );

    const ctaCol = createVStack("hero-cta-col", { gap: 10, pt: 4 });
    heroCol.appendChild(ctaCol);
    ctaCol.layoutSizingHorizontal = "FILL";
    addButton(ctaCol, "Check delivery & payment", T, "primary", true);
    addButton(ctaCol, "Track an order", T, "secondary", true);
  }

  // Band 2: Dairy Range Strip (accentBand)
  const rangeBand = createVStack("dairy-range-band", {
    px: padX,
    py: isMobile ? 32 : 56,
    gap: isMobile ? 20 : 28,
    bg: T.accentBand,
  });
  root.appendChild(rangeBand);
  rangeBand.layoutSizingHorizontal = "FILL";

  const rangeHead = createVStack("range-header", { gap: 8 });
  rangeBand.appendChild(rangeHead);
  rangeHead.layoutSizingHorizontal = "FILL";
  addText(rangeHead, "Bottled and packed cold from the dairy", {
    style: "Semi Bold",
    size: isMobile ? 24 : 30,
    lineHeight: isMobile ? 30 : 36,
    letterSpacing: -1,
    color: T.text,
    fill: true,
  });
  addText(
    rangeHead,
    "Every bottle, block and jar is kept chilled from the cool room through transit so it reaches your kitchen table fresh.",
    {
      style: "Regular",
      size: 16,
      lineHeight: 24,
      color: T.textMuted,
      fill: true,
    }
  );

  const rangeGrid = isMobile
    ? createVStack("range-cards", { gap: 14 })
    : createHStack("range-cards", { gap: 24 });
  rangeBand.appendChild(rangeGrid);
  rangeGrid.layoutSizingHorizontal = "FILL";

  const products = [
    {
      title: "Whole and skimmed milk",
      desc: "Glass-bottled fresh milk sealed cold right after milking, with a rich cream line on the whole milk and a crisp finish on the skimmed.",
    },
    {
      title: "Cultured butter and cream",
      desc: "Slow-cultured salted butter wrapped in waxed paper beside thick pouring cream suited to warm toast, porridge and weekend baking.",
    },
    {
      title: "Set natural yoghurt",
      desc: "Spoon-thick natural yoghurt cultured gently in reusable glass jars with a clean, mild taste and nothing extra stirred in.",
    },
  ];
  for (const p of products) {
    const card = createVStack(`card-${p.title.toLowerCase().slice(0, 12)}`, {
      p: isMobile ? 20 : 24,
      gap: 10,
      radius: 14,
      bg: T.surface,
      stroke: T.border,
      strokeWeight: 1,
    });
    rangeGrid.appendChild(card);
    card.layoutSizingHorizontal = "FILL";
    addText(card, p.title, {
      style: "Semi Bold",
      size: 19,
      lineHeight: 25,
      color: T.text,
      fill: true,
    });
    addText(card, p.desc, {
      style: "Regular",
      size: 15,
      lineHeight: 23,
      color: T.textMuted,
      fill: true,
    });
  }

  // Band 3: Chilled Doorstep Delivery (with img-doorstep)
  const delivBand = createVStack("doorstep-band", {
    px: padX,
    py: isMobile ? 36 : 64,
    bg: T.bg,
  });
  root.appendChild(delivBand);
  delivBand.layoutSizingHorizontal = "FILL";

  const delivGrid = isMobile
    ? createVStack("doorstep-split", { gap: 24 })
    : createHStack("doorstep-split", { gap: 48, align: "CENTER" });
  delivBand.appendChild(delivGrid);
  delivGrid.layoutSizingHorizontal = "FILL";

  addImageSlot(
    delivGrid,
    "img-doorstep",
    isMobile ? 350 : 560,
    isMobile ? 262 : 420,
    T,
    frameName
  );

  const delivCopy = createVStack("doorstep-copy", { gap: 18 });
  delivGrid.appendChild(delivCopy);
  delivCopy.layoutSizingHorizontal = "FILL";

  addText(delivCopy, "Chilled crates packed for your doorstep", {
    style: "Semi Bold",
    size: isMobile ? 24 : 32,
    lineHeight: isMobile ? 30 : 38,
    letterSpacing: -1,
    color: T.text,
    fill: true,
  });
  addText(
    delivCopy,
    "We pack every order in an insulated wool-lined box sized to what you choose, with cold packs that keep dairy chilled all the way to your front door.",
    {
      style: "Regular",
      size: 16,
      lineHeight: 25,
      color: T.textMuted,
      fill: true,
    }
  );

  const bullets = [
    "Account order tracking lets you follow your crate from packing to doorstep drop-off.",
    "Pay online by card or digital wallet, or choose cash on delivery when your crate arrives.",
    "Delivery cost is calculated plainly from your location and the crate size you pick.",
  ];
  const bulletList = createVStack("doorstep-points", { gap: 12 });
  delivCopy.appendChild(bulletList);
  bulletList.layoutSizingHorizontal = "FILL";

  for (const b of bullets) {
    const row = createHStack("point-row", { gap: 12, align: "MIN" });
    bulletList.appendChild(row);
    row.layoutSizingHorizontal = "FILL";

    const badge = createHStack("check-dot", {
      w: 22,
      h: 22,
      fixedWidth: true,
      fixedHeight: true,
      radius: 999,
      bg: T.actionBg,
      align: "CENTER",
      justify: "CENTER",
    });
    row.appendChild(badge);
    addSvg(badge, svgCheck(T.actionText), 13, 13, "icon-check");

    addText(row, b, {
      style: "Regular",
      size: 15,
      lineHeight: 22,
      color: T.text,
      fill: true,
    });
  }

  const delivCta = createHStack("doorstep-cta", { pt: 6 });
  delivCopy.appendChild(delivCta);
  if (isMobile) delivCta.layoutSizingHorizontal = "FILL";
  addButton(delivCta, "Estimate delivery & payment", T, "primary", isMobile);

  addFooter(root, T, isMobile);

  builtFrames.push({
    name: frameName,
    nodeId: root.id,
    width: W,
    height: Math.round(root.height),
    node: root,
  });
  return root;
}

function buildDeliveryFrame(T, isMobile) {
  const frameName = `Delivery & Payment — ${T.id === "dark" ? "Dark " : ""}${isMobile ? "Mobile (390)" : "Desktop (1440)"}`;
  const W = isMobile ? 390 : 1440;
  const padX = isMobile ? 20 : 120;

  const root = createVStack(frameName, {
    w: W,
    fixedWidth: true,
    bg: T.bg,
  });
  page.appendChild(root);

  addNav(root, T, "services", isMobile);

  // Band 1: Intro Split with img-doorstep
  const introBand = createVStack("services-intro-band", {
    px: padX,
    py: isMobile ? 24 : 52,
    bg: T.bg,
  });
  root.appendChild(introBand);
  introBand.layoutSizingHorizontal = "FILL";

  const introGrid = isMobile
    ? createVStack("services-intro-grid", { gap: 20 })
    : createHStack("services-intro-grid", { gap: 48, align: "CENTER" });
  introBand.appendChild(introGrid);
  introGrid.layoutSizingHorizontal = "FILL";

  if (isMobile) {
    addImageSlot(introGrid, "img-doorstep", 350, 262, T, frameName);
  }

  const introCopy = createVStack("services-intro-copy", { gap: 16 });
  introGrid.appendChild(introCopy);
  introCopy.layoutSizingHorizontal = "FILL";

  addText(introCopy, "Cold from our dairy to your doorstep, paid your way.", {
    style: "Bold",
    size: isMobile ? 28 : 42,
    lineHeight: isMobile ? 34 : 50,
    letterSpacing: -1.5,
    color: T.text,
    fill: true,
  });
  addText(
    introCopy,
    "Work out how shipping is calculated for your town and crate size, review online and doorstep payment options, and sign in to your account to follow an active crate.",
    {
      style: "Regular",
      size: isMobile ? 16 : 18,
      lineHeight: isMobile ? 24 : 28,
      color: T.textMuted,
      fill: true,
    }
  );

  if (!isMobile) {
    addImageSlot(introGrid, "img-doorstep", 540, 405, T, frameName);
  }

  // Band 2: Delivery Cost Estimator
  const estBand = createVStack("estimator-band", {
    px: padX,
    py: isMobile ? 28 : 52,
    bg: T.band,
  });
  root.appendChild(estBand);
  estBand.layoutSizingHorizontal = "FILL";

  const estCard = createVStack("estimator-card", {
    p: isMobile ? 20 : 36,
    gap: isMobile ? 22 : 28,
    radius: 18,
    bg: T.surface,
    stroke: T.border,
    strokeWeight: 1,
  });
  estBand.appendChild(estCard);
  estCard.layoutSizingHorizontal = "FILL";

  const estHead = createVStack("estimator-head", { gap: 8 });
  estCard.appendChild(estHead);
  estHead.layoutSizingHorizontal = "FILL";

  addText(estHead, "Delivery cost estimator", {
    style: "Semi Bold",
    size: isMobile ? 22 : 28,
    lineHeight: isMobile ? 28 : 34,
    letterSpacing: -0.8,
    color: T.text,
    fill: true,
  });
  addText(
    estHead,
    "Enter your location and choose a chilled crate size to see how your delivery cost is put together.",
    {
      style: "Regular",
      size: 16,
      lineHeight: 24,
      color: T.textMuted,
      fill: true,
    }
  );

  const estBody = isMobile
    ? createVStack("estimator-columns", { gap: 24 })
    : createHStack("estimator-columns", { gap: 36, align: "MIN" });
  estCard.appendChild(estBody);
  estBody.layoutSizingHorizontal = "FILL";

  // Left: Location + Custom Chip Selector
  const estForm = createVStack("estimator-form", { gap: 22 });
  estBody.appendChild(estForm);
  estForm.layoutSizingHorizontal = "FILL";

  addInput(estForm, "Delivery town or postcode", "Town or postcode", T, {
    helper: "Used to match your doorstep with the nearest chilled courier zone.",
    focused: true,
  });

  const chipSection = createVStack("crate-size-group", { gap: 10 });
  estForm.appendChild(chipSection);
  chipSection.layoutSizingHorizontal = "FILL";

  addText(chipSection, "Package size", {
    style: "Semi Bold",
    size: 15,
    lineHeight: 20,
    color: T.text,
    fill: true,
  });
  addText(chipSection, "Select the insulated crate size for your order.", {
    style: "Regular",
    size: 14,
    lineHeight: 20,
    color: T.textMuted,
    fill: true,
  });

  const chipsWrap = isMobile
    ? createVStack("crate-chips", { gap: 10 })
    : createHStack("crate-chips", { gap: 10, rowGap: 10, wrap: true, align: "CENTER" });
  chipSection.appendChild(chipsWrap);
  chipsWrap.layoutSizingHorizontal = "FILL";

  addRadioChip(chipsWrap, "Small crate (four bottles)", T, true, true, isMobile);
  addRadioChip(chipsWrap, "Family crate (eight bottles)", T, false, false, isMobile);
  addRadioChip(chipsWrap, "Pantry crate (milk, butter and yoghurt)", T, false, false, isMobile);

  const formAction = createHStack("estimator-cta", { pt: 4 });
  estForm.appendChild(formAction);
  if (isMobile) formAction.layoutSizingHorizontal = "FILL";
  addButton(formAction, "Show how delivery is calculated", T, "primary", isMobile);

  // Right: Plain-words Calculation Explanation (NO invented price!)
  const estExplain = createVStack("estimator-explanation", {
    p: isMobile ? 20 : 28,
    gap: 14,
    radius: 14,
    bg: T.accentBand,
    stroke: T.border,
    strokeWeight: 1,
  });
  estBody.appendChild(estExplain);
  estExplain.layoutSizingHorizontal = "FILL";

  addText(estExplain, "How your shipping cost is worked out", {
    style: "Semi Bold",
    size: 19,
    lineHeight: 25,
    color: T.text,
    fill: true,
  });
  addText(
    estExplain,
    "Shipping is calculated from two details: the chilled delivery zone for your town or postcode, and the size of the insulated crate you select.",
    {
      style: "Regular",
      size: 15,
      lineHeight: 23,
      color: T.text,
      fill: true,
    }
  );
  addText(
    estExplain,
    "A Small crate uses a compact wool liner and light ice pack. Choosing a Family or Pantry crate adds insulated box volume and cold-pack weight so milk and butter stay cold over longer routes.",
    {
      style: "Regular",
      size: 15,
      lineHeight: 23,
      color: T.textMuted,
      fill: true,
    }
  );
  addText(
    estExplain,
    "Your exact delivery charge appears in your basket once you enter your full delivery details at checkout, before you choose how to pay.",
    {
      style: "Medium",
      size: 15,
      lineHeight: 23,
      color: T.text,
      fill: true,
    }
  );

  // Band 3: Payment Choices
  const payBand = createVStack("payment-band", {
    px: padX,
    py: isMobile ? 32 : 56,
    gap: isMobile ? 20 : 28,
    bg: T.bg,
  });
  root.appendChild(payBand);
  payBand.layoutSizingHorizontal = "FILL";

  const payHead = createVStack("payment-head", { gap: 8 });
  payBand.appendChild(payHead);
  payHead.layoutSizingHorizontal = "FILL";
  addText(payHead, "Payment choices", {
    style: "Semi Bold",
    size: isMobile ? 24 : 30,
    lineHeight: isMobile ? 30 : 36,
    letterSpacing: -0.8,
    color: T.text,
    fill: true,
  });
  addText(
    payHead,
    "Choose the payment method that suits you at checkout. Every option works for both one-off crates and regular customer accounts.",
    {
      style: "Regular",
      size: 16,
      lineHeight: 24,
      color: T.textMuted,
      fill: true,
    }
  );

  const payGrid = isMobile
    ? createVStack("payment-cards", { gap: 14 })
    : createHStack("payment-cards", { gap: 24 });
  payBand.appendChild(payGrid);
  payGrid.layoutSizingHorizontal = "FILL";

  const payMethods = [
    {
      name: "Card",
      icon: svgCard(T.text),
      desc: "Pay online with a debit or credit card at checkout. Payment is processed securely and your crate joins the next chilled packing run.",
    },
    {
      name: "Digital wallet",
      icon: svgWallet(T.text),
      desc: "Check out in a tap with Apple Pay or Google Pay on your phone or browser without typing card details.",
    },
    {
      name: "Cash on delivery",
      icon: svgCash(T.text),
      desc: "Place your order online and hand cash directly to the driver when your chilled crate arrives at your doorstep.",
    },
  ];
  for (const m of payMethods) {
    const card = createVStack(`pay-${m.name.toLowerCase().replace(/\s+/g, "-")}`, {
      p: isMobile ? 20 : 24,
      gap: 14,
      radius: 14,
      bg: T.surface,
      stroke: T.border,
      strokeWeight: 1,
    });
    payGrid.appendChild(card);
    card.layoutSizingHorizontal = "FILL";

    const badge = createHStack("pay-icon-badge", {
      w: 44,
      h: 44,
      fixedWidth: true,
      fixedHeight: true,
      radius: 12,
      bg: T.iconBadgeBg,
      align: "CENTER",
      justify: "CENTER",
    });
    card.appendChild(badge);
    addSvg(badge, m.icon, 22, 22, `icon-${m.name.toLowerCase()}`);

    addText(card, m.name, {
      style: "Semi Bold",
      size: 19,
      lineHeight: 25,
      color: T.text,
      fill: true,
    });
    addText(card, m.desc, {
      style: "Regular",
      size: 15,
      lineHeight: 23,
      color: T.textMuted,
      fill: true,
    });
  }

  // Band 4: Customer Accounts & Order Tracking
  const acctBand = createVStack("account-tracking-band", {
    px: padX,
    py: isMobile ? 32 : 56,
    gap: isMobile ? 20 : 28,
    bg: T.accentBand,
  });
  root.appendChild(acctBand);
  acctBand.layoutSizingHorizontal = "FILL";

  const acctHead = createVStack("account-head", { gap: 8 });
  acctBand.appendChild(acctHead);
  acctHead.layoutSizingHorizontal = "FILL";
  addText(acctHead, "Customer account and order tracking", {
    style: "Semi Bold",
    size: isMobile ? 24 : 30,
    lineHeight: isMobile ? 30 : 36,
    letterSpacing: -0.8,
    color: T.text,
    fill: true,
  });
  addText(
    acctHead,
    "Create an account to save your delivery instructions, keep past orders handy and follow each chilled crate from packing to your doorstep.",
    {
      style: "Regular",
      size: 16,
      lineHeight: 24,
      color: T.textMuted,
      fill: true,
    }
  );

  const acctGrid = isMobile
    ? createVStack("account-columns", { gap: 20 })
    : createHStack("account-columns", { gap: 28, align: "MIN" });
  acctBand.appendChild(acctGrid);
  acctGrid.layoutSizingHorizontal = "FILL";

  // Left Card: Sign in / Create Account
  const authCard = createVStack("account-signin-card", {
    p: isMobile ? 20 : 28,
    gap: 18,
    radius: 16,
    bg: T.surface,
    stroke: T.border,
    strokeWeight: 1,
  });
  acctGrid.appendChild(authCard);
  authCard.layoutSizingHorizontal = "FILL";

  addText(authCard, "Sign in or create an account", {
    style: "Semi Bold",
    size: 20,
    lineHeight: 26,
    color: T.text,
    fill: true,
  });
  addInput(authCard, "Email address", "Email address", T);
  addInput(authCard, "Password", "Password", T);

  const authBtns = isMobile
    ? createVStack("auth-buttons", { gap: 10, pt: 4 })
    : createHStack("auth-buttons", { gap: 12, pt: 4 });
  authCard.appendChild(authBtns);
  if (isMobile) authBtns.layoutSizingHorizontal = "FILL";
  addButton(authBtns, "Sign in", T, "primary", isMobile);
  addButton(authBtns, "Create account", T, "secondary", isMobile);

  addText(
    authCard,
    "Signed-in customers can save a shaded doorstep drop spot, pause a regular delivery and check live dispatch progress.",
    {
      style: "Regular",
      size: 14,
      lineHeight: 21,
      color: T.textMuted,
      fill: true,
    }
  );

  // Right Card: Live Order Tracking View
  const trackCard = createVStack("order-tracking-card", {
    p: isMobile ? 20 : 28,
    gap: 18,
    radius: 16,
    bg: T.surface,
    stroke: T.border,
    strokeWeight: 1,
  });
  acctGrid.appendChild(trackCard);
  trackCard.layoutSizingHorizontal = "FILL";

  const trackTop = isMobile
    ? createVStack("tracking-header", { gap: 10 })
    : createHStack("tracking-header", { justify: "SPACE_BETWEEN", align: "CENTER" });
  trackCard.appendChild(trackTop);
  trackTop.layoutSizingHorizontal = "FILL";

  addText(trackTop, "Active order status", {
    style: "Semi Bold",
    size: 20,
    lineHeight: 26,
    color: T.text,
  });

  const statusPill = createHStack("status-pill", {
    px: 12,
    py: 6,
    radius: 999,
    bg: T.actionBg,
    align: "CENTER",
  });
  trackTop.appendChild(statusPill);
  addText(statusPill, "Packed in chilled crate", {
    style: "Semi Bold",
    size: 13,
    lineHeight: 18,
    color: T.actionText,
  });

  addText(
    trackCard,
    "Small crate · Cash on delivery · Held in cold storage for the morning chilled run.",
    {
      style: "Regular",
      size: 14,
      lineHeight: 21,
      color: T.textMuted,
      fill: true,
    }
  );

  const steps = [
    {
      title: "Order confirmed",
      detail: "Received by the dairy and assigned to the chilled bottling list.",
      state: "done",
    },
    {
      title: "Packed in chilled crate",
      detail: "Sealed in a wool-lined box with fresh ice packs.",
      state: "current",
    },
    {
      title: "Out on the chilled van",
      detail: "Loaded onto the refrigerated morning delivery route.",
      state: "upcoming",
    },
    {
      title: "Left at your doorstep",
      detail: "Placed in the shaded spot saved on your customer account.",
      state: "upcoming",
    },
  ];

  const stepList = createVStack("tracking-steps", { gap: 14 });
  trackCard.appendChild(stepList);
  stepList.layoutSizingHorizontal = "FILL";

  for (const s of steps) {
    const row = createHStack(`step-${s.state}`, { gap: 14, align: "MIN" });
    stepList.appendChild(row);
    row.layoutSizingHorizontal = "FILL";

    const circle = createHStack("step-circle", {
      w: 24,
      h: 24,
      fixedWidth: true,
      fixedHeight: true,
      radius: 999,
      align: "CENTER",
      justify: "CENTER",
      bg: s.state === "upcoming" ? T.stepUpcomingBg : T.stepDoneBg,
      stroke: s.state === "current" ? T.focusRing : (s.state === "upcoming" ? T.stepUpcomingBorder : undefined),
      strokeWeight: s.state === "current" ? 2 : (s.state === "upcoming" ? 1.5 : 0),
    });
    row.appendChild(circle);

    if (s.state === "done") {
      addSvg(circle, svgCheck(T.stepDoneText), 13, 13, "step-check");
    } else if (s.state === "current") {
      const inner = figma.createEllipse();
      inner.resize(8, 8);
      inner.fills = solid(T.stepDoneText);
      circle.appendChild(inner);
    }

    const col = createVStack("step-copy", { gap: 2 });
    row.appendChild(col);
    col.layoutSizingHorizontal = "FILL";
    addText(col, s.title, {
      style: s.state === "upcoming" ? "Medium" : "Semi Bold",
      size: 15,
      lineHeight: 21,
      color: T.text,
      fill: true,
    });
    addText(col, s.detail, {
      style: "Regular",
      size: 14,
      lineHeight: 20,
      color: T.textMuted,
      fill: true,
    });
  }

  const trackFooter = createHStack("tracking-action", { pt: 4 });
  trackCard.appendChild(trackFooter);
  if (isMobile) trackFooter.layoutSizingHorizontal = "FILL";
  addButton(trackFooter, "Update doorstep note", T, "secondary", isMobile);

  addFooter(root, T, isMobile);

  builtFrames.push({
    name: frameName,
    nodeId: root.id,
    width: W,
    height: Math.round(root.height),
    node: root,
  });
  return root;
}

function buildContactFrame(T) {
  const frameName = `Contact — Desktop (1440)`;
  const W = 1440;
  const root = createVStack(frameName, {
    w: W,
    fixedWidth: true,
    bg: T.bg,
  });
  page.appendChild(root);

  addNav(root, T, "contact", false);

  const band = createVStack("contact-band", {
    px: 120,
    py: 60,
    bg: T.bg,
  });
  root.appendChild(band);
  band.layoutSizingHorizontal = "FILL";

  const split = createHStack("contact-split", { gap: 56, align: "MIN" });
  band.appendChild(split);
  split.layoutSizingHorizontal = "FILL";

  const left = createVStack("contact-info", { gap: 22 });
  split.appendChild(left);
  left.layoutSizingHorizontal = "FILL";

  addText(left, "Ask us about a delivery round, a crate or an order.", {
    style: "Bold",
    size: 40,
    lineHeight: 48,
    letterSpacing: -1.5,
    color: T.text,
    fill: true,
  });
  addText(
    left,
    "Write to our dairy team if you want to check chilled coverage for your town, ask about bottle returns, or update instructions for an upcoming doorstep drop.",
    {
      style: "Regular",
      size: 17,
      lineHeight: 27,
      color: T.textMuted,
      fill: true,
    }
  );

  const infoCards = [
    {
      title: "Checking a delivery area",
      body: "Mention your town or postcode and the crate size you are considering so we can confirm the chilled courier band.",
    },
    {
      title: "Changes to an active order",
      body: "Signed-in customers can track their crate and update doorstep notes directly on the Delivery & payment page.",
    },
  ];
  for (const c of infoCards) {
    const box = createVStack(`info-${c.title.toLowerCase().slice(0, 10)}`, {
      p: 22,
      gap: 8,
      radius: 14,
      bg: T.accentBand,
      stroke: T.border,
      strokeWeight: 1,
    });
    left.appendChild(box);
    box.layoutSizingHorizontal = "FILL";
    addText(box, c.title, {
      style: "Semi Bold",
      size: 17,
      lineHeight: 23,
      color: T.text,
      fill: true,
    });
    addText(box, c.body, {
      style: "Regular",
      size: 15,
      lineHeight: 22,
      color: T.textMuted,
      fill: true,
    });
  }

  const formCard = createVStack("contact-form-card", {
    p: 32,
    gap: 20,
    radius: 18,
    bg: T.surface,
    stroke: T.border,
    strokeWeight: 1,
  });
  split.appendChild(formCard);
  formCard.layoutSizingHorizontal = "FILL";

  addText(formCard, "Send a message", {
    style: "Semi Bold",
    size: 24,
    lineHeight: 30,
    color: T.text,
    fill: true,
  });
  addInput(formCard, "Your name", "Full name", T);
  addInput(formCard, "Email address", "Email address", T);

  const topicWrap = createVStack("topic-group", { gap: 10 });
  formCard.appendChild(topicWrap);
  topicWrap.layoutSizingHorizontal = "FILL";
  addText(topicWrap, "What is your question about?", {
    style: "Semi Bold",
    size: 15,
    lineHeight: 20,
    color: T.text,
    fill: true,
  });
  const topicChips = createHStack("topic-chips", {
    gap: 10,
    rowGap: 10,
    wrap: true,
    align: "CENTER",
  });
  topicWrap.appendChild(topicChips);
  topicChips.layoutSizingHorizontal = "FILL";
  addRadioChip(topicChips, "Delivery area", T, true, false, false);
  addRadioChip(topicChips, "Active order", T, false, false, false);
  addRadioChip(topicChips, "Payment options", T, false, false, false);
  addRadioChip(topicChips, "Dairy products", T, false, false, false);

  addInput(formCard, "Message", "Write your question", T, { multiline: true });

  const submitRow = createHStack("contact-submit", { pt: 4 });
  formCard.appendChild(submitRow);
  addButton(submitRow, "Send message", T, "primary");

  addFooter(root, T, false);

  builtFrames.push({
    name: frameName,
    nodeId: root.id,
    width: W,
    height: Math.round(root.height),
    node: root,
  });
  return root;
}

// Build Row 1 (Light Theme)
const homeDesktop = buildHomeFrame(LIGHT, false);
const homeMobile = buildHomeFrame(LIGHT, true);
const delivDesktop = buildDeliveryFrame(LIGHT, false);
const delivMobile = buildDeliveryFrame(LIGHT, true);
const contactDesktop = buildContactFrame(LIGHT);

// Build Row 2 (Dark Theme)
const homeDark = buildHomeFrame(DARK, false);
const delivDark = buildDeliveryFrame(DARK, false);

// Position frames cleanly on the canvas with generous gutters
const GAP_X = 80;
const GAP_Y = 140;

homeDesktop.x = 0;
homeDesktop.y = 0;

homeMobile.x = homeDesktop.x + homeDesktop.width + GAP_X;
homeMobile.y = 0;

delivDesktop.x = homeMobile.x + homeMobile.width + GAP_X;
delivDesktop.y = 0;

delivMobile.x = delivDesktop.x + delivDesktop.width + GAP_X;
delivMobile.y = 0;

contactDesktop.x = delivMobile.x + delivMobile.width + GAP_X;
contactDesktop.y = 0;

const row1MaxH = Math.max(
  homeDesktop.height,
  homeMobile.height,
  delivDesktop.height,
  delivMobile.height,
  contactDesktop.height
);

homeDark.x = 0;
homeDark.y = row1MaxH + GAP_Y;

delivDark.x = delivDesktop.x;
delivDark.y = row1MaxH + GAP_Y;

figma.viewport.scrollAndZoomIntoView([
  homeDesktop,
  homeMobile,
  delivDesktop,
  delivMobile,
  contactDesktop,
  homeDark,
  delivDark,
]);

return {
  pageId: page.id,
  frames: builtFrames.map((f) => ({
    name: f.name,
    nodeId: f.nodeId,
    width: f.width,
    height: Math.round(f.node.height),
  })),
  imageSlots,
};
