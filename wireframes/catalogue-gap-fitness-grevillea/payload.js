// Grevillea Fitness Co — Catalogue gap wireframe (fitness / gym)
// Palette: coral-reef (#FFE5D9, #FFB4A2, #FF6F61, #E63E6D, #6B1E4F + dark ground #2B0A20)
// Font: Inter only (Regular, Medium, Semi Bold, Bold)
// Frames on one page:
//   1. Home — Desktop (1440)
//   2. Home — Mobile (390)
//   3. Classes — Desktop (1440)
//   4. Booking Form — Mobile (390)
//   5. Confirmation — Mobile (390)
//   6. Contact — Desktop (1440)
//   7. Interactive States & Theme Strip (1440)

(async () => {
  await Promise.all([
    figma.loadFontAsync({ family: "Inter", style: "Regular" }),
    figma.loadFontAsync({ family: "Inter", style: "Medium" }),
    figma.loadFontAsync({ family: "Inter", style: "Semi Bold" }),
    figma.loadFontAsync({ family: "Inter", style: "Bold" }),
  ]);

  const page = figma.root.children[0];
  page.name = "Grevillea Fitness Co — Wireframes";
  await figma.setCurrentPageAsync(page);

  for (const n of [...page.children]) {
    n.remove();
  }

  const hex = (h) => {
    const c = h.replace("#", "");
    return {
      r: parseInt(c.slice(0, 2), 16) / 255,
      g: parseInt(c.slice(2, 4), 16) / 255,
      b: parseInt(c.slice(4, 6), 16) / 255,
    };
  };
  const solid = (h, opacity = 1) => [{ type: "SOLID", color: hex(h), opacity }];

  // Coral-reef library tokens
  const C = {
    peach: "#FFE5D9",      // 0% light ground
    coralSoft: "#FFB4A2",  // 25% warm band & soft accents
    coralMid: "#FF6F61",   // 50% accent rule / dark focus ring
    rose: "#E63E6D",       // 75% accent rule / light focus ring (not white-text btn bg)
    plum: "#6B1E4F",       // 100% light text, primary btn, footer, dark elevated band
    plumHover: "#4E1439",  // deeper plum hover state
    plumMuted: "#7A2A5B",  // secondary text on light (>= 6.2:1 on #FFE5D9, >= 7.7:1 on #FFFFFF)
    white: "#FFFFFF",      // crisp form & chip surface
    darkGround: "#2B0A20", // dark theme ground derived from #6B1E4F
    darkSurface: "#421132",// dark theme elevated surface
    darkBorder: "#8E3568", // dark theme crisp border
  };

  const makeFrame = (name, opts = {}) => {
    const f = figma.createFrame();
    f.name = name;
    f.fills = opts.fill ? solid(opts.fill, opts.fillOpacity ?? 1) : [];
    if (opts.stroke) {
      f.strokes = solid(opts.stroke, opts.strokeOpacity ?? 1);
      f.strokeWeight = opts.strokeWeight ?? 1;
      f.strokeAlign = opts.strokeAlign ?? "INSIDE";
    }
    if (opts.radius !== undefined) f.cornerRadius = opts.radius;
    if (opts.w !== undefined && opts.h !== undefined) {
      f.resize(opts.w, opts.h);
    } else if (opts.w !== undefined) {
      f.resize(opts.w, f.height);
    }
    if (opts.layout) {
      f.layoutMode = opts.layout;
      f.itemSpacing = opts.gap ?? 0;
      f.paddingTop = opts.pt ?? opts.py ?? opts.p ?? 0;
      f.paddingBottom = opts.pb ?? opts.py ?? opts.p ?? 0;
      f.paddingLeft = opts.pl ?? opts.px ?? opts.p ?? 0;
      f.paddingRight = opts.pr ?? opts.px ?? opts.p ?? 0;
      f.primaryAxisAlignItems = opts.mainAlign ?? "MIN";
      f.counterAxisAlignItems = opts.crossAlign ?? "MIN";
      f.primaryAxisSizingMode = opts.mainSizing ?? "AUTO";
      f.counterAxisSizingMode = opts.crossSizing ?? "AUTO";
      if (opts.wrap) {
        f.layoutWrap = "WRAP";
        f.counterAxisSpacing = opts.rowGap ?? opts.gap ?? 8;
      }
    }
    if (opts.clips !== undefined) f.clipsContent = opts.clips;
    return f;
  };

  // Text helper: ALWAYS sets textAutoResize AFTER resize()
  const addText = (parent, str, opts = {}) => {
    const t = figma.createText();
    t.name = opts.name || str.slice(0, 32);
    t.fontName = { family: "Inter", style: opts.weight || "Regular" };
    t.fontSize = opts.size || 16;
    if (opts.lh) t.lineHeight = { value: opts.lh, unit: "PIXELS" };
    if (opts.ls) t.letterSpacing = { value: opts.ls, unit: "PERCENT" };
    t.fills = solid(opts.color || C.plum, opts.opacity ?? 1);
    if (opts.underline) t.textDecoration = "UNDERLINE";
    if (opts.align) t.textAlignHorizontal = opts.align;
    t.characters = str;

    if (opts.wrapWidth) {
      t.resize(opts.wrapWidth, 20);
      t.textAutoResize = "HEIGHT";
    } else {
      t.textAutoResize = "WIDTH_AND_HEIGHT";
    }

    parent.appendChild(t);
    if (opts.fillWidth && parent.layoutMode && parent.layoutMode !== "NONE") {
      t.layoutSizingHorizontal = "FILL";
      t.layoutSizingVertical = "HUG";
    }
    return t;
  };

  const addAccentBar = (parent, width, height, color) => {
    const r = figma.createRectangle();
    r.name = "Accent Rule";
    r.resize(width, height);
    r.fills = solid(color);
    r.cornerRadius = 2;
    parent.appendChild(r);
    return r;
  };

  const addDivider = (parent, color, width = 1280) => {
    const r = figma.createRectangle();
    r.name = "Divider";
    r.resize(width, 1);
    r.fills = solid(color);
    parent.appendChild(r);
    if (parent.layoutMode === "VERTICAL") {
      r.layoutSizingHorizontal = "FILL";
    }
    return r;
  };

  const addWordmark = (parent, isDark = false, isMobile = false) => {
    const row = makeFrame("Wordmark", {
      layout: "HORIZONTAL",
      gap: 10,
      crossAlign: "CENTER",
    });
    const mark = makeFrame("Brand Mark", {
      w: isMobile ? 18 : 22,
      h: isMobile ? 18 : 22,
      fill: isDark ? C.coralMid : C.rose,
      radius: 4,
      layout: "HORIZONTAL",
      mainAlign: "CENTER",
      crossAlign: "CENTER",
      mainSizing: "FIXED",
      crossSizing: "FIXED",
    });
    const inner = figma.createRectangle();
    inner.resize(isMobile ? 6 : 8, isMobile ? 6 : 8);
    inner.cornerRadius = 2;
    inner.fills = solid(isDark ? C.darkGround : C.peach);
    mark.appendChild(inner);
    row.appendChild(mark);
    addText(row, "Grevillea Fitness Co", {
      weight: "Bold",
      size: isMobile ? 16 : 19,
      lh: isMobile ? 22 : 24,
      ls: -1.5,
      color: isDark ? C.peach : C.plum,
    });
    parent.appendChild(row);
    return row;
  };

  const addThemeToggle = (parent, isDark = false, focused = false) => {
    const btn = makeFrame("Theme Toggle", {
      w: 44,
      h: 44,
      fill: isDark ? C.darkSurface : C.white,
      stroke: focused ? (isDark ? C.coralMid : C.rose) : (isDark ? C.coralSoft : C.plum),
      strokeWeight: focused ? 3 : 1.5,
      radius: 6,
      layout: "HORIZONTAL",
      mainAlign: "CENTER",
      crossAlign: "CENTER",
      mainSizing: "FIXED",
      crossSizing: "FIXED",
    });
    if (isDark) {
      // Sun icon (switches dark -> light)
      const sun = figma.createEllipse();
      sun.name = "Sun Icon";
      sun.resize(14, 14);
      sun.fills = solid(C.peach);
      btn.appendChild(sun);
    } else {
      // Crescent moon icon (switches light -> dark)
      const moon = figma.createVector();
      moon.name = "Moon Icon";
      moon.vectorPaths = [{
        windingRule: "EVENODD",
        data: "M 13.5 11.2 C 12.1 11.8 10.5 11.9 8.9 11.3 C 6.1 10.2 4.7 7.1 5.8 4.3 C 6.3 3.0 7.2 2.0 8.3 1.3 C 4.7 1.4 1.8 4.4 1.8 8.0 C 1.8 11.7 4.8 14.7 8.5 14.7 C 11.0 14.7 13.2 13.3 14.3 11.2 Z",
      }];
      moon.fills = solid(C.plum);
      moon.resize(16, 16);
      btn.appendChild(moon);
    }
    parent.appendChild(btn);
    return btn;
  };

  const addButton = (parent, label, opts = {}) => {
    const isDark = !!opts.dark;
    const variant = opts.variant || "primary"; // primary | hover | focus | secondary
    let fill = isDark ? C.coralSoft : C.plum;
    let textColor = isDark ? C.darkGround : C.white;
    let stroke = null;
    let strokeW = 1.5;

    if (variant === "hover") {
      fill = isDark ? C.peach : C.plumHover;
    } else if (variant === "focus") {
      stroke = isDark ? C.coralMid : C.rose;
      strokeW = 3;
    } else if (variant === "secondary") {
      fill = isDark ? C.darkSurface : C.white;
      textColor = isDark ? C.peach : C.plum;
      stroke = isDark ? C.coralSoft : C.plum;
      strokeW = 1.5;
    }

    const btn = makeFrame(`Button — ${label}`, {
      layout: "HORIZONTAL",
      px: opts.px ?? 24,
      py: opts.py ?? 12,
      fill,
      stroke,
      strokeWeight: strokeW,
      radius: 6,
      mainAlign: "CENTER",
      crossAlign: "CENTER",
      mainSizing: opts.fullWidth ? "FIXED" : "AUTO",
      crossSizing: "FIXED",
      w: opts.fullWidth ? (opts.width || 358) : undefined,
      h: opts.h ?? 48,
    });
    addText(btn, label, {
      weight: "Semi Bold",
      size: opts.size || 16,
      lh: 22,
      color: textColor,
    });
    parent.appendChild(btn);
    if (opts.fullWidth && parent.layoutMode === "VERTICAL") {
      btn.layoutSizingHorizontal = "FILL";
    }
    return btn;
  };

  const addChip = (parent, label, state = "default", isDark = false) => {
    let fill = isDark ? C.darkSurface : C.white;
    let textColor = isDark ? C.peach : C.plum;
    let stroke = isDark ? C.coralSoft : C.plum;
    let strokeW = 1.5;

    if (state === "selected") {
      fill = isDark ? C.coralSoft : C.plum;
      textColor = isDark ? C.darkGround : C.white;
      stroke = fill;
    } else if (state === "hover") {
      fill = isDark ? C.plum : C.coralSoft;
      textColor = isDark ? C.peach : C.plum;
      stroke = isDark ? C.peach : C.plum;
    } else if (state === "focus") {
      stroke = isDark ? C.coralMid : C.rose;
      strokeW = 3;
    }

    const chip = makeFrame(`Chip — ${label}`, {
      layout: "HORIZONTAL",
      px: 16,
      py: 10,
      fill,
      stroke,
      strokeWeight: strokeW,
      radius: 6,
      mainAlign: "CENTER",
      crossAlign: "CENTER",
      mainSizing: "AUTO",
      crossSizing: "FIXED",
      h: 44,
    });
    addText(chip, label, {
      weight: state === "selected" ? "Semi Bold" : "Medium",
      size: 15,
      lh: 20,
      color: textColor,
    });
    parent.appendChild(chip);
    return chip;
  };

  const addInput = (parent, label, value, opts = {}) => {
    const isDark = !!opts.dark;
    const wrap = makeFrame(`Field — ${label}`, {
      layout: "VERTICAL",
      gap: 8,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
      w: opts.w || 358,
    });
    addText(wrap, label, {
      weight: "Semi Bold",
      size: 15,
      lh: 20,
      color: isDark ? C.peach : C.plum,
      wrapWidth: opts.w || 358,
      fillWidth: true,
    });
    const isFocused = opts.state === "focus";
    const isFilled = opts.state === "filled";
    const box = makeFrame(`Input — ${label}`, {
      layout: "HORIZONTAL",
      px: 14,
      py: opts.multiline ? 14 : 12,
      fill: isDark ? C.darkSurface : C.white,
      stroke: isFocused ? (isDark ? C.coralMid : C.rose) : (isDark ? C.coralSoft : C.plum),
      strokeWeight: isFocused ? 3 : 1.5,
      radius: 6,
      mainAlign: "MIN",
      crossAlign: opts.multiline ? "MIN" : "CENTER",
      mainSizing: "FIXED",
      crossSizing: "FIXED",
      w: opts.w || 358,
      h: opts.multiline ? (opts.h || 108) : 48,
    });
    addText(box, value, {
      weight: isFilled ? "Medium" : "Regular",
      size: 15,
      lh: 22,
      color: isFilled ? (isDark ? C.peach : C.plum) : (isDark ? C.coralSoft : C.plumMuted),
      wrapWidth: (opts.w || 358) - 28,
      fillWidth: true,
    });
    wrap.appendChild(box);
    box.layoutSizingHorizontal = "FILL";
    parent.appendChild(wrap);
    if (parent.layoutMode === "VERTICAL") {
      wrap.layoutSizingHorizontal = "FILL";
    }
    return wrap;
  };

  const addDesktopNav = (parent, active = "Home") => {
    const bar = makeFrame("Navigation", {
      layout: "HORIZONTAL",
      w: 1440,
      h: 76,
      px: 80,
      fill: C.peach,
      mainAlign: "SPACE_BETWEEN",
      crossAlign: "CENTER",
      mainSizing: "FIXED",
      crossSizing: "FIXED",
    });
    addWordmark(bar, false, false);

    const right = makeFrame("Nav Actions", {
      layout: "HORIZONTAL",
      gap: 28,
      crossAlign: "CENTER",
    });
    for (const item of ["Home", "Classes", "Contact"]) {
      addText(right, item, {
        weight: item === active ? "Bold" : "Medium",
        size: 16,
        lh: 22,
        color: C.plum,
        underline: item === active,
      });
    }
    addThemeToggle(right, false, false);
    addButton(right, "Book a first session", { h: 44, px: 20, py: 10, size: 15 });
    bar.appendChild(right);
    parent.appendChild(bar);
    bar.layoutSizingHorizontal = "FILL";

    addDivider(parent, C.coralSoft, 1440);
    return bar;
  };

  const addMobileNav = (parent) => {
    const bar = makeFrame("Navigation", {
      layout: "HORIZONTAL",
      w: 390,
      h: 68,
      px: 16,
      fill: C.peach,
      mainAlign: "SPACE_BETWEEN",
      crossAlign: "CENTER",
      mainSizing: "FIXED",
      crossSizing: "FIXED",
    });
    addWordmark(bar, false, true);

    const right = makeFrame("Mobile Actions", {
      layout: "HORIZONTAL",
      gap: 8,
      crossAlign: "CENTER",
    });
    addThemeToggle(right, false, false);
    const menuBtn = makeFrame("Menu Button", {
      layout: "HORIZONTAL",
      px: 14,
      h: 44,
      fill: C.white,
      stroke: C.plum,
      strokeWeight: 1.5,
      radius: 6,
      mainAlign: "CENTER",
      crossAlign: "CENTER",
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addText(menuBtn, "Menu", { weight: "Semi Bold", size: 15, lh: 20, color: C.plum });
    right.appendChild(menuBtn);
    bar.appendChild(right);
    parent.appendChild(bar);
    bar.layoutSizingHorizontal = "FILL";

    addDivider(parent, C.coralSoft, 390);
    return bar;
  };

  const addDesktopFooter = (parent) => {
    const foot = makeFrame("Footer", {
      layout: "VERTICAL",
      w: 1440,
      px: 80,
      py: 56,
      gap: 32,
      fill: C.plum,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    const top = makeFrame("Footer Top", {
      layout: "HORIZONTAL",
      w: 1280,
      mainAlign: "SPACE_BETWEEN",
      crossAlign: "MIN",
      mainSizing: "FIXED",
      crossSizing: "AUTO",
    });
    const left = makeFrame("Footer Brand", {
      layout: "VERTICAL",
      gap: 14,
      w: 480,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addWordmark(left, true, false);
    addText(
      left,
      "A neighbourhood gym and small-group training studio built around steady coaching, warm encouragement, and room to move at your own pace.",
      { size: 16, lh: 26, color: C.peach, wrapWidth: 480, fillWidth: true }
    );
    top.appendChild(left);

    const links = makeFrame("Footer Links", {
      layout: "HORIZONTAL",
      gap: 32,
      crossAlign: "CENTER",
    });
    for (const item of ["Home", "Classes", "Book a first session", "Contact"]) {
      addText(links, item, { weight: "Medium", size: 16, lh: 24, color: C.peach });
    }
    top.appendChild(links);
    foot.appendChild(top);
    top.layoutSizingHorizontal = "FILL";

    addDivider(foot, C.coralSoft, 1280);

    const bottom = makeFrame("Footer Note", {
      layout: "HORIZONTAL",
      w: 1280,
      mainAlign: "SPACE_BETWEEN",
      crossAlign: "CENTER",
      mainSizing: "FIXED",
      crossSizing: "AUTO",
    });
    addText(bottom, "Grevillea Fitness Co", { weight: "Semi Bold", size: 14, lh: 20, color: C.coralSoft });
    addText(bottom, "Enquiries and booking requests are answered by email.", { size: 14, lh: 20, color: C.coralSoft });
    foot.appendChild(bottom);
    bottom.layoutSizingHorizontal = "FILL";

    parent.appendChild(foot);
    foot.layoutSizingHorizontal = "FILL";
    return foot;
  };

  const addMobileFooter = (parent) => {
    const foot = makeFrame("Footer", {
      layout: "VERTICAL",
      w: 390,
      px: 16,
      py: 40,
      gap: 24,
      fill: C.plum,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addWordmark(foot, true, true);
    addText(
      foot,
      "A neighbourhood gym and small-group training studio where the coaches know your name.",
      { size: 15, lh: 24, color: C.peach, wrapWidth: 358, fillWidth: true }
    );
    const links = makeFrame("Footer Links", {
      layout: "HORIZONTAL",
      gap: 18,
      wrap: true,
      w: 358,
      mainSizing: "FIXED",
      crossSizing: "AUTO",
    });
    for (const item of ["Home", "Classes", "Book a first session", "Contact"]) {
      addText(links, item, { weight: "Medium", size: 15, lh: 22, color: C.peach });
    }
    foot.appendChild(links);
    links.layoutSizingHorizontal = "FILL";
    addDivider(foot, C.coralSoft, 358);
    addText(foot, "Grevillea Fitness Co — Replies by email.", {
      size: 14,
      lh: 20,
      color: C.coralSoft,
      wrapWidth: 358,
      fillWidth: true,
    });
    parent.appendChild(foot);
    foot.layoutSizingHorizontal = "FILL";
    return foot;
  };

  const makeImageSlot = (parent, name, w, h) => {
    const r = figma.createRectangle();
    r.name = name;
    r.resize(w, h);
    r.cornerRadius = 8;
    r.fills = solid(C.coralSoft, 0.55);
    r.strokes = solid(C.coralSoft, 1);
    r.strokeWeight = 1;
    parent.appendChild(r);
    return r;
  };

  const imageSlots = {};
  const frames = {};

  // =========================================================================
  // 1. HOME — DESKTOP (1440)
  // =========================================================================
  const homeDesktop = makeFrame("Home — Desktop 1440", {
    layout: "VERTICAL",
    w: 1440,
    fill: C.peach,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
    clips: true,
  });
  homeDesktop.x = 0;
  homeDesktop.y = 0;
  page.appendChild(homeDesktop);
  frames.homeDesktop = homeDesktop.id;

  addDesktopNav(homeDesktop, "Home");

  // Hero (split layout, 1280px container, fits comfortably in 1440x900)
  const heroD = makeFrame("Hero Section", {
    layout: "HORIZONTAL",
    w: 1440,
    px: 80,
    py: 64,
    gap: 56,
    fill: C.peach,
    mainAlign: "SPACE_BETWEEN",
    crossAlign: "CENTER",
    mainSizing: "FIXED",
    crossSizing: "AUTO",
  });
  const heroDText = makeFrame("Hero Copy", {
    layout: "VERTICAL",
    w: 564,
    gap: 24,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addAccentBar(heroDText, 64, 4, C.rose);
  addText(heroDText, "Train with people who cheer you on, at a pace that suits you.", {
    weight: "Bold",
    size: 46,
    lh: 54,
    ls: -2,
    color: C.plum,
    wrapWidth: 564,
    fillWidth: true,
  });
  addText(
    heroDText,
    "Walk into a sunlit studio with timber floors, wall bars, and coaches who know your name and help you leave stronger than you came in.",
    { size: 18, lh: 28, color: C.plum, wrapWidth: 540, fillWidth: true }
  );
  const heroDActions = makeFrame("Hero Actions", {
    layout: "HORIZONTAL",
    gap: 24,
    crossAlign: "CENTER",
  });
  addButton(heroDActions, "Book a first session", { h: 50, px: 28 });
  addText(heroDActions, "See our classes", {
    weight: "Semi Bold",
    size: 16,
    lh: 22,
    color: C.plum,
    underline: true,
  });
  heroDText.appendChild(heroDActions);
  heroD.appendChild(heroDText);

  const heroDSlot = makeImageSlot(heroD, "slot-img-studio-home-desktop", 660, 480);
  imageSlots.homeDesktopHero = { id: heroDSlot.id, name: heroDSlot.name, photo: "img-studio.webp" };
  homeDesktop.appendChild(heroD);
  heroD.layoutSizingHorizontal = "FILL";

  // Three class columns (open editorial columns, NOT boxed cards)
  const classesD = makeFrame("Classes Section", {
    layout: "VERTICAL",
    w: 1440,
    px: 80,
    py: 72,
    gap: 40,
    fill: C.white,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  const classesDHead = makeFrame("Classes Header", {
    layout: "VERTICAL",
    w: 720,
    gap: 12,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addText(classesDHead, "Three ways to train in our studio", {
    weight: "Bold",
    size: 32,
    lh: 40,
    ls: -1,
    color: C.plum,
    wrapWidth: 720,
    fillWidth: true,
  });
  addText(
    classesDHead,
    "Every class stays small enough for personal attention, steady pacing, and clear coaching from warm-up to cool-down.",
    { size: 18, lh: 28, color: C.plumMuted, wrapWidth: 720, fillWidth: true }
  );
  classesD.appendChild(classesDHead);

  const classesColsD = makeFrame("Class Columns", {
    layout: "HORIZONTAL",
    w: 1280,
    gap: 48,
    mainSizing: "FIXED",
    crossSizing: "AUTO",
  });
  const homeClassList = [
    [
      "Small-group training",
      "Train alongside a friendly neighbourhood group while your coach adapts each movement to where you feel comfortable that day.",
    ],
    [
      "Strength",
      "Build steady lifting habits with free weights and timber wall bars, taking proper rests and focusing on clean, confident movement.",
    ],
    [
      "Mobility and stretching",
      "Slow down in morning light with unhurried floor work, gentle joint movement, and plenty of room to stretch out and reset.",
    ],
  ];
  for (const [title, desc] of homeClassList) {
    const col = makeFrame(`Class — ${title}`, {
      layout: "VERTICAL",
      w: 394,
      gap: 14,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addAccentBar(col, 48, 3, C.rose);
    addText(col, title, { weight: "Bold", size: 22, lh: 30, color: C.plum, wrapWidth: 394, fillWidth: true });
    addText(col, desc, { size: 16, lh: 26, color: C.plum, wrapWidth: 394, fillWidth: true });
    classesColsD.appendChild(col);
  }
  classesD.appendChild(classesColsD);
  classesColsD.layoutSizingHorizontal = "FILL";
  homeDesktop.appendChild(classesD);
  classesD.layoutSizingHorizontal = "FILL";

  // "Your first visit" strip in three plain steps (warm coral band #FFB4A2, no 01/02/03)
  const visitD = makeFrame("Your First Visit Section", {
    layout: "VERTICAL",
    w: 1440,
    px: 80,
    py: 68,
    gap: 36,
    fill: C.coralSoft,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addText(visitD, "Your first visit", {
    weight: "Bold",
    size: 32,
    lh: 40,
    ls: -1,
    color: C.plum,
    wrapWidth: 640,
  });
  const visitColsD = makeFrame("First Visit Steps", {
    layout: "HORIZONTAL",
    w: 1280,
    gap: 48,
    mainSizing: "FIXED",
    crossSizing: "AUTO",
  });
  const visitSteps = [
    [
      "Say hello at reception",
      "Arrive a few minutes early, meet your coach, and tell us what feels good and what you want to take slowly.",
    ],
    [
      "Walk through the studio",
      "Get comfortable with the timber floor, wall bars, and simple kit before anyone picks up a weight.",
    ],
    [
      "Move at your own pace",
      "Join the group with lighter or stronger options throughout, then stay for a relaxed stretch before heading home.",
    ],
  ];
  for (const [stepTitle, stepBody] of visitSteps) {
    const col = makeFrame(`Step — ${stepTitle}`, {
      layout: "VERTICAL",
      w: 394,
      gap: 10,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addAccentBar(col, 394, 2, C.plum);
    addText(col, stepTitle, { weight: "Bold", size: 20, lh: 28, color: C.plum, wrapWidth: 394, fillWidth: true });
    addText(col, stepBody, { size: 16, lh: 26, color: C.plum, wrapWidth: 394, fillWidth: true });
    visitColsD.appendChild(col);
  }
  visitD.appendChild(visitColsD);
  visitColsD.layoutSizingHorizontal = "FILL";
  homeDesktop.appendChild(visitD);
  visitD.layoutSizingHorizontal = "FILL";

  // Coaches note + reception photo split
  const coachesD = makeFrame("Coaches Section", {
    layout: "HORIZONTAL",
    w: 1440,
    px: 80,
    py: 76,
    gap: 64,
    fill: C.peach,
    crossAlign: "CENTER",
    mainSizing: "FIXED",
    crossSizing: "AUTO",
  });
  const welcomeDSlot = makeImageSlot(coachesD, "slot-img-welcome-home-desktop", 560, 380);
  imageSlots.homeDesktopWelcome = { id: welcomeDSlot.id, name: welcomeDSlot.name, photo: "img-welcome.webp" };

  const coachesDText = makeFrame("Coaches Copy", {
    layout: "VERTICAL",
    w: 656,
    gap: 20,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addText(coachesDText, "Coaches who know your name and remember how you like to train", {
    weight: "Bold",
    size: 32,
    lh: 40,
    ls: -1,
    color: C.plum,
    wrapWidth: 656,
    fillWidth: true,
  });
  addText(
    coachesDText,
    "Our coaches keep sessions welcoming, clear, and unhurried. Whether you are walking into a gym for the first time in years or keeping a weekly habit going, someone is always nearby to check your set-up and offer encouragement.",
    { size: 17, lh: 28, color: C.plum, wrapWidth: 656, fillWidth: true }
  );
  addText(
    coachesDText,
    "There is no loud shouting or pressure to keep up with the person next to you—just honest coaching, good company, and steady progress.",
    { size: 17, lh: 28, color: C.plum, wrapWidth: 656, fillWidth: true }
  );
  addButton(coachesDText, "Book a first session", { h: 48, px: 28 });
  coachesD.appendChild(coachesDText);
  homeDesktop.appendChild(coachesD);
  coachesD.layoutSizingHorizontal = "FILL";

  addDesktopFooter(homeDesktop);

  // =========================================================================
  // 2. HOME — MOBILE (390)
  // =========================================================================
  const homeMobile = makeFrame("Home — Mobile 390", {
    layout: "VERTICAL",
    w: 390,
    fill: C.peach,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
    clips: true,
  });
  homeMobile.x = 1520;
  homeMobile.y = 0;
  page.appendChild(homeMobile);
  frames.homeMobile = homeMobile.id;

  addMobileNav(homeMobile);

  // Mobile Hero: photo first, headline + line + CTA all inside first 844px
  const heroM = makeFrame("Hero Section", {
    layout: "VERTICAL",
    w: 390,
    px: 16,
    pt: 20,
    pb: 36,
    gap: 20,
    fill: C.peach,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  const heroMSlot = makeImageSlot(heroM, "slot-img-studio-home-mobile", 358, 224);
  imageSlots.homeMobileHero = { id: heroMSlot.id, name: heroMSlot.name, photo: "img-studio.webp" };

  addText(heroM, "Train with people who cheer you on, at a pace that suits you.", {
    weight: "Bold",
    size: 30,
    lh: 36,
    ls: -1.5,
    color: C.plum,
    wrapWidth: 358,
    fillWidth: true,
  });
  addText(
    heroM,
    "A bright studio with timber floors, wall bars, and coaches who know your name from day one.",
    { size: 16, lh: 25, color: C.plum, wrapWidth: 358, fillWidth: true }
  );
  addButton(heroM, "Book a first session", { fullWidth: true, width: 358, h: 48 });
  addText(heroM, "See our classes", {
    weight: "Semi Bold",
    size: 16,
    lh: 22,
    color: C.plum,
    underline: true,
  });
  homeMobile.appendChild(heroM);
  heroM.layoutSizingHorizontal = "FILL";

  // Mobile Classes (open stacked rows, not boxed cards)
  const classesM = makeFrame("Classes Section", {
    layout: "VERTICAL",
    w: 390,
    px: 16,
    py: 40,
    gap: 28,
    fill: C.white,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addText(classesM, "Three ways to train in our studio", {
    weight: "Bold",
    size: 24,
    lh: 31,
    ls: -1,
    color: C.plum,
    wrapWidth: 358,
    fillWidth: true,
  });
  for (const [title, desc] of homeClassList) {
    const item = makeFrame(`Class — ${title}`, {
      layout: "VERTICAL",
      w: 358,
      gap: 10,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addAccentBar(item, 44, 3, C.rose);
    addText(item, title, { weight: "Bold", size: 20, lh: 26, color: C.plum, wrapWidth: 358, fillWidth: true });
    addText(item, desc, { size: 16, lh: 25, color: C.plum, wrapWidth: 358, fillWidth: true });
    classesM.appendChild(item);
    item.layoutSizingHorizontal = "FILL";
  }
  homeMobile.appendChild(classesM);
  classesM.layoutSizingHorizontal = "FILL";

  // Mobile "Your first visit"
  const visitM = makeFrame("Your First Visit Section", {
    layout: "VERTICAL",
    w: 390,
    px: 16,
    py: 40,
    gap: 24,
    fill: C.coralSoft,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addText(visitM, "Your first visit", {
    weight: "Bold",
    size: 24,
    lh: 31,
    color: C.plum,
    wrapWidth: 358,
    fillWidth: true,
  });
  for (const [stepTitle, stepBody] of visitSteps) {
    const item = makeFrame(`Step — ${stepTitle}`, {
      layout: "VERTICAL",
      w: 358,
      gap: 8,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addAccentBar(item, 358, 2, C.plum);
    addText(item, stepTitle, { weight: "Bold", size: 18, lh: 24, color: C.plum, wrapWidth: 358, fillWidth: true });
    addText(item, stepBody, { size: 16, lh: 24, color: C.plum, wrapWidth: 358, fillWidth: true });
    visitM.appendChild(item);
    item.layoutSizingHorizontal = "FILL";
  }
  homeMobile.appendChild(visitM);
  visitM.layoutSizingHorizontal = "FILL";

  // Mobile Coaches section
  const coachesM = makeFrame("Coaches Section", {
    layout: "VERTICAL",
    w: 390,
    px: 16,
    py: 40,
    gap: 20,
    fill: C.peach,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  const welcomeMSlot = makeImageSlot(coachesM, "slot-img-welcome-home-mobile", 358, 232);
  imageSlots.homeMobileWelcome = { id: welcomeMSlot.id, name: welcomeMSlot.name, photo: "img-welcome.webp" };
  addText(coachesM, "Coaches who know your name", {
    weight: "Bold",
    size: 24,
    lh: 31,
    color: C.plum,
    wrapWidth: 358,
    fillWidth: true,
  });
  addText(
    coachesM,
    "We keep groups small so our coaches have time to greet you, check in on how your week is going, and adapt movements to suit your pace.",
    { size: 16, lh: 25, color: C.plum, wrapWidth: 358, fillWidth: true }
  );
  addButton(coachesM, "Book a first session", { fullWidth: true, width: 358, h: 48 });
  homeMobile.appendChild(coachesM);
  coachesM.layoutSizingHorizontal = "FILL";

  addMobileFooter(homeMobile);

  // =========================================================================
  // 3. CLASSES — DESKTOP (1440)
  // =========================================================================
  const classesPage = makeFrame("Classes — Desktop 1440", {
    layout: "VERTICAL",
    w: 1440,
    fill: C.peach,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
    clips: true,
  });
  classesPage.x = 1990;
  classesPage.y = 0;
  page.appendChild(classesPage);
  frames.classesDesktop = classesPage.id;

  addDesktopNav(classesPage, "Classes");

  // Intro split (text-led + warm callout panel, zero empty half)
  const cHero = makeFrame("Classes Intro", {
    layout: "HORIZONTAL",
    w: 1440,
    px: 80,
    py: 60,
    gap: 56,
    fill: C.peach,
    crossAlign: "CENTER",
    mainSizing: "FIXED",
    crossSizing: "AUTO",
  });
  const cHeroLeft = makeFrame("Intro Copy", {
    layout: "VERTICAL",
    w: 744,
    gap: 18,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addAccentBar(cHeroLeft, 64, 4, C.rose);
  addText(cHeroLeft, "Classes built for steady progress", {
    weight: "Bold",
    size: 44,
    lh: 52,
    ls: -2,
    color: C.plum,
    wrapWidth: 744,
    fillWidth: true,
  });
  addText(
    cHeroLeft,
    "Every session runs in a small group inside our sunlit studio. Your coach walks through each movement first and helps you pick weights and options that feel right on the day.",
    { size: 18, lh: 28, color: C.plum, wrapWidth: 720, fillWidth: true }
  );
  cHero.appendChild(cHeroLeft);

  const cHeroBox = makeFrame("New Visitor Callout", {
    layout: "VERTICAL",
    w: 480,
    p: 32,
    gap: 16,
    fill: C.coralSoft,
    radius: 8,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addText(cHeroBox, "Not sure where to start?", {
    weight: "Bold",
    size: 22,
    lh: 28,
    color: C.plum,
    wrapWidth: 416,
    fillWidth: true,
  });
  addText(
    cHeroBox,
    "Start with any class that sounds enjoyable. Tell us how you like to train when you book and your coach will meet you at reception.",
    { size: 16, lh: 25, color: C.plum, wrapWidth: 416, fillWidth: true }
  );
  addButton(cHeroBox, "Book a first session", { h: 48, px: 24 });
  cHero.appendChild(cHeroBox);
  classesPage.appendChild(cHero);
  cHero.layoutSizingHorizontal = "FILL";

  // Open editorial rows describing each class in plain prose
  const cDetails = makeFrame("Class Descriptions", {
    layout: "VERTICAL",
    w: 1440,
    px: 80,
    py: 64,
    gap: 36,
    fill: C.white,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addText(cDetails, "What each class is like", {
    weight: "Bold",
    size: 32,
    lh: 40,
    ls: -1,
    color: C.plum,
    wrapWidth: 640,
  });

  const classProse = [
    [
      "Small-group training",
      "Supportive full-body coaching with familiar faces",
      "A balanced session mixing simple strength work, steady movement, and warm encouragement from the people training alongside you. Your coach demonstrates each station clearly, keeps the room relaxed, and offers lighter or stronger variations whenever you want them.",
    ],
    [
      "Strength",
      "Unhurried focus on technique and steady lifting",
      "Centred on foundational strength patterns using dumbbells, kettlebells, and our timber wall bars. You take proper rests between sets, get direct feedback on form, and build familiarity with every piece of kit at a pace that feels sustainable.",
    ],
    [
      "Mobility and stretching",
      "Calm floor work and room to breathe",
      "A slower session focused on easy movement across the timber floor, gentle stretching, and feeling comfortable in your body. It pairs neatly with strength days or stands on its own whenever you want a quieter hour in morning light.",
    ],
  ];

  classProse.forEach(([title, sub, prose], idx) => {
    if (idx > 0) addDivider(cDetails, C.coralSoft, 1280);
    const row = makeFrame(`Class Row — ${title}`, {
      layout: "HORIZONTAL",
      w: 1280,
      gap: 56,
      crossAlign: "MIN",
      mainSizing: "FIXED",
      crossSizing: "AUTO",
    });
    const left = makeFrame("Class Title Col", {
      layout: "VERTICAL",
      w: 400,
      gap: 10,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addAccentBar(left, 48, 3, C.rose);
    addText(left, title, { weight: "Bold", size: 24, lh: 32, color: C.plum, wrapWidth: 400, fillWidth: true });
    addText(left, sub, { weight: "Medium", size: 16, lh: 24, color: C.plumMuted, wrapWidth: 400, fillWidth: true });
    row.appendChild(left);

    const right = makeFrame("Class Prose Col", {
      layout: "VERTICAL",
      w: 824,
      gap: 12,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addText(right, prose, { size: 17, lh: 28, color: C.plum, wrapWidth: 824, fillWidth: true });
    row.appendChild(right);
    cDetails.appendChild(row);
    row.layoutSizingHorizontal = "FILL";
  });
  classesPage.appendChild(cDetails);
  cDetails.layoutSizingHorizontal = "FILL";

  // Simple Weekly Timetable (day chips + class names only, no invented schedule times)
  const timetable = makeFrame("Weekly Timetable Section", {
    layout: "VERTICAL",
    w: 1440,
    px: 80,
    py: 68,
    gap: 28,
    fill: C.peach,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addText(timetable, "Weekly timetable", {
    weight: "Bold",
    size: 32,
    lh: 40,
    ls: -1,
    color: C.plum,
    wrapWidth: 640,
  });
  addText(
    timetable,
    "Select a day to see which classes run in the studio. Choose your preferred day and time of day when you request your first session.",
    { size: 17, lh: 27, color: C.plum, wrapWidth: 820 }
  );

  const dayChips = makeFrame("Day Chips", {
    layout: "HORIZONTAL",
    gap: 12,
    wrap: true,
    w: 1280,
    mainSizing: "FIXED",
    crossSizing: "AUTO",
  });
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  days.forEach((d, i) => addChip(dayChips, d, i === 0 ? "selected" : "default", false));
  timetable.appendChild(dayChips);
  dayChips.layoutSizingHorizontal = "FILL";

  // Clean open timetable list (class names only — no invented times)
  const daySchedule = makeFrame("Selected Day Classes", {
    layout: "VERTICAL",
    w: 1280,
    p: 32,
    gap: 20,
    fill: C.white,
    stroke: C.coralSoft,
    strokeWeight: 1.5,
    radius: 8,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addText(daySchedule, "Monday classes", { weight: "Bold", size: 22, lh: 28, color: C.plum, wrapWidth: 1216 });
  const monRows = [
    ["Small-group training", "Full-body coached group session"],
    ["Strength", "Free weights and timber wall bars"],
    ["Mobility and stretching", "Unhurried floor work and stretching"],
  ];
  monRows.forEach(([cname, cnote], i) => {
    if (i > 0) addDivider(daySchedule, C.peach, 1216);
    const r = makeFrame(`Schedule Row — ${cname}`, {
      layout: "HORIZONTAL",
      w: 1216,
      mainAlign: "SPACE_BETWEEN",
      crossAlign: "CENTER",
      mainSizing: "FIXED",
      crossSizing: "AUTO",
    });
    addText(r, cname, { weight: "Semi Bold", size: 18, lh: 26, color: C.plum });
    addText(r, cnote, { size: 16, lh: 24, color: C.plumMuted });
    daySchedule.appendChild(r);
    r.layoutSizingHorizontal = "FILL";
  });
  timetable.appendChild(daySchedule);
  daySchedule.layoutSizingHorizontal = "FILL";

  // Compact full-week overview strip (class names only)
  const weekOverview = makeFrame("Full Week Overview", {
    layout: "HORIZONTAL",
    w: 1280,
    gap: 20,
    mainSizing: "FIXED",
    crossSizing: "AUTO",
  });
  const weekData = [
    ["Monday", "Small-group training\nStrength\nMobility and stretching"],
    ["Tuesday", "Strength\nSmall-group training"],
    ["Wednesday", "Small-group training\nMobility and stretching"],
    ["Thursday", "Strength\nSmall-group training"],
    ["Friday", "Small-group training\nMobility and stretching"],
    ["Saturday", "Small-group training\nStrength"],
  ];
  for (const [dayName, classesText] of weekData) {
    const col = makeFrame(`Day — ${dayName}`, {
      layout: "VERTICAL",
      w: 196,
      gap: 8,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addAccentBar(col, 196, 2, C.coralMid);
    addText(col, dayName, { weight: "Bold", size: 15, lh: 22, color: C.plum, wrapWidth: 196, fillWidth: true });
    addText(col, classesText, { size: 14, lh: 22, color: C.plum, wrapWidth: 196, fillWidth: true });
    weekOverview.appendChild(col);
  }
  timetable.appendChild(weekOverview);
  weekOverview.layoutSizingHorizontal = "FILL";

  // Booking bar
  const cCtaBar = makeFrame("Booking Callout", {
    layout: "HORIZONTAL",
    w: 1280,
    pt: 12,
    mainAlign: "SPACE_BETWEEN",
    crossAlign: "CENTER",
    mainSizing: "FIXED",
    crossSizing: "AUTO",
  });
  addText(cCtaBar, "Ready to try a session in the studio?", {
    weight: "Bold",
    size: 24,
    lh: 32,
    color: C.plum,
  });
  addButton(cCtaBar, "Book a first session", { h: 50, px: 28 });
  timetable.appendChild(cCtaBar);
  cCtaBar.layoutSizingHorizontal = "FILL";

  classesPage.appendChild(timetable);
  timetable.layoutSizingHorizontal = "FILL";

  addDesktopFooter(classesPage);

  // =========================================================================
  // 4. BOOKING FORM — MOBILE (390)
  // =========================================================================
  const bookingMobile = makeFrame("Booking Form — Mobile 390", {
    layout: "VERTICAL",
    w: 390,
    fill: C.peach,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
    clips: true,
  });
  bookingMobile.x = 3510;
  bookingMobile.y = 0;
  page.appendChild(bookingMobile);
  frames.bookingMobile = bookingMobile.id;

  addMobileNav(bookingMobile);

  const bookBody = makeFrame("Booking Form Body", {
    layout: "VERTICAL",
    w: 390,
    px: 16,
    py: 28,
    gap: 24,
    fill: C.peach,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });

  const bookIntro = makeFrame("Booking Header", {
    layout: "VERTICAL",
    w: 358,
    gap: 10,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addAccentBar(bookIntro, 48, 3, C.rose);
  addText(bookIntro, "Book a first session", {
    weight: "Bold",
    size: 28,
    lh: 34,
    ls: -1,
    color: C.plum,
    wrapWidth: 358,
    fillWidth: true,
  });
  addText(
    bookIntro,
    "Choose what fits your week. A coach will reply by email to confirm your spot.",
    { size: 16, lh: 24, color: C.plum, wrapWidth: 358, fillWidth: true }
  );
  bookBody.appendChild(bookIntro);
  bookIntro.layoutSizingHorizontal = "FILL";

  const addChipGroup = (parent, heading, options, selectedIdx, width = 358) => {
    const g = makeFrame(`Group — ${heading}`, {
      layout: "VERTICAL",
      w: width,
      gap: 10,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addText(g, heading, {
      weight: "Semi Bold",
      size: 16,
      lh: 22,
      color: C.plum,
      wrapWidth: width,
      fillWidth: true,
    });
    const row = makeFrame("Chip Wrap", {
      layout: "HORIZONTAL",
      gap: 8,
      rowGap: 8,
      wrap: true,
      w: width,
      mainSizing: "FIXED",
      crossSizing: "AUTO",
    });
    options.forEach((opt, i) => addChip(row, opt, i === selectedIdx ? "selected" : "default", false));
    g.appendChild(row);
    row.layoutSizingHorizontal = "FILL";
    parent.appendChild(g);
    g.layoutSizingHorizontal = "FILL";
    return g;
  };

  addChipGroup(
    bookBody,
    "Which class would you like to try?",
    ["Small-group training", "Strength", "Mobility and stretching"],
    0,
    358
  );
  addChipGroup(
    bookBody,
    "Are you new or returning?",
    ["New to the studio", "Returning member"],
    0,
    358
  );
  addChipGroup(
    bookBody,
    "Preferred day",
    ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    1,
    358
  );
  addChipGroup(
    bookBody,
    "Preferred time of day",
    ["Morning", "Midday", "Evening"],
    0,
    358
  );

  addInput(bookBody, "A short note for your coach", "Tell us about your pace or anything helpful to know.", {
    w: 358,
    multiline: true,
    h: 96,
  });

  addDivider(bookBody, C.coralSoft, 358);

  addText(bookBody, "Your contact details", {
    weight: "Bold",
    size: 20,
    lh: 26,
    color: C.plum,
    wrapWidth: 358,
    fillWidth: true,
  });
  addInput(bookBody, "Your name", "Enter your name", { w: 358 });
  addInput(bookBody, "Email address", "Enter your email address", { w: 358 });

  addButton(bookBody, "Send session request", { fullWidth: true, width: 358, h: 50 });
  addText(
    bookBody,
    "One of our coaches will reply by email to confirm your session.",
    { size: 14, lh: 21, color: C.plumMuted, wrapWidth: 358, fillWidth: true }
  );

  bookingMobile.appendChild(bookBody);
  bookBody.layoutSizingHorizontal = "FILL";

  addMobileFooter(bookingMobile);

  // =========================================================================
  // 5. CONFIRMATION — MOBILE (390)
  // =========================================================================
  const confirmMobile = makeFrame("Confirmation — Mobile 390", {
    layout: "VERTICAL",
    w: 390,
    fill: C.peach,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
    clips: true,
  });
  confirmMobile.x = 3980;
  confirmMobile.y = 0;
  page.appendChild(confirmMobile);
  frames.confirmMobile = confirmMobile.id;

  addMobileNav(confirmMobile);

  const confWrap = makeFrame("Confirmation Container", {
    layout: "VERTICAL",
    w: 390,
    px: 16,
    py: 36,
    gap: 24,
    fill: C.peach,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });

  const confCard = makeFrame("Thank You Card", {
    layout: "VERTICAL",
    w: 358,
    p: 24,
    gap: 20,
    fill: C.white,
    stroke: C.coralSoft,
    strokeWeight: 1.5,
    radius: 8,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addAccentBar(confCard, 56, 4, C.rose);
  addText(confCard, "We have received your request", {
    weight: "Bold",
    size: 26,
    lh: 33,
    ls: -1,
    color: C.plum,
    wrapWidth: 310,
    fillWidth: true,
  });
  addText(
    confCard,
    "Thank you for getting in touch with Grevillea Fitness Co. One of our coaches will reply by email to confirm your session and answer any notes you shared.",
    { size: 16, lh: 25, color: C.plum, wrapWidth: 310, fillWidth: true }
  );

  addDivider(confCard, C.peach, 310);

  const summaryRows = [
    ["Class", "Small-group training"],
    ["Visit", "New to the studio"],
    ["Preferred day", "Tuesday"],
    ["Time of day", "Morning"],
  ];
  for (const [k, v] of summaryRows) {
    const sr = makeFrame(`Summary — ${k}`, {
      layout: "HORIZONTAL",
      w: 310,
      mainAlign: "SPACE_BETWEEN",
      crossAlign: "CENTER",
      mainSizing: "FIXED",
      crossSizing: "AUTO",
    });
    addText(sr, k, { weight: "Medium", size: 15, lh: 22, color: C.plumMuted });
    addText(sr, v, { weight: "Semi Bold", size: 15, lh: 22, color: C.plum });
    confCard.appendChild(sr);
    sr.layoutSizingHorizontal = "FILL";
  }

  addButton(confCard, "Return to home", { fullWidth: true, width: 310, h: 48 });
  addText(confCard, "Explore our classes", {
    weight: "Semi Bold",
    size: 16,
    lh: 22,
    color: C.plum,
    underline: true,
  });

  confWrap.appendChild(confCard);
  confCard.layoutSizingHorizontal = "FILL";
  confirmMobile.appendChild(confWrap);
  confWrap.layoutSizingHorizontal = "FILL";

  addMobileFooter(confirmMobile);

  // =========================================================================
  // 6. CONTACT — DESKTOP (1440)
  // =========================================================================
  const contactDesktop = makeFrame("Contact — Desktop 1440", {
    layout: "VERTICAL",
    w: 1440,
    fill: C.peach,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
    clips: true,
  });
  contactDesktop.x = 4450;
  contactDesktop.y = 0;
  page.appendChild(contactDesktop);
  frames.contactDesktop = contactDesktop.id;

  addDesktopNav(contactDesktop, "Contact");

  const contactBody = makeFrame("Contact Main", {
    layout: "HORIZONTAL",
    w: 1440,
    px: 80,
    py: 68,
    gap: 64,
    fill: C.peach,
    crossAlign: "MIN",
    mainSizing: "FIXED",
    crossSizing: "AUTO",
  });

  const contactLeft = makeFrame("Contact Info Column", {
    layout: "VERTICAL",
    w: 540,
    gap: 24,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addAccentBar(contactLeft, 64, 4, C.rose);
  addText(contactLeft, "Ask us anything before you visit", {
    weight: "Bold",
    size: 42,
    lh: 50,
    ls: -2,
    color: C.plum,
    wrapWidth: 540,
    fillWidth: true,
  });
  addText(
    contactLeft,
    "If you want to check which class suits your pace, ask about returning after a break, or simply say hello before booking, send us a short note here. A coach reads every enquiry and replies by email.",
    { size: 17, lh: 28, color: C.plum, wrapWidth: 540, fillWidth: true }
  );
  const welcomeContactSlot = makeImageSlot(contactLeft, "slot-img-welcome-contact-desktop", 540, 340);
  imageSlots.contactDesktopWelcome = {
    id: welcomeContactSlot.id,
    name: welcomeContactSlot.name,
    photo: "img-welcome.webp",
  };
  addText(contactLeft, "Already know which class you want to try?", {
    weight: "Semi Bold",
    size: 16,
    lh: 24,
    color: C.plum,
    wrapWidth: 540,
    fillWidth: true,
  });
  addText(contactLeft, "Go straight to booking a first session", {
    weight: "Semi Bold",
    size: 16,
    lh: 24,
    color: C.plum,
    underline: true,
  });
  contactBody.appendChild(contactLeft);

  const contactForm = makeFrame("Enquiry Form Card", {
    layout: "VERTICAL",
    w: 676,
    p: 40,
    gap: 22,
    fill: C.white,
    stroke: C.coralSoft,
    strokeWeight: 1.5,
    radius: 8,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
  });
  addText(contactForm, "Send an enquiry", {
    weight: "Bold",
    size: 26,
    lh: 34,
    color: C.plum,
    wrapWidth: 596,
    fillWidth: true,
  });
  addChipGroup(
    contactForm,
    "What can we help with?",
    ["First visit", "Classes", "Pace and support", "General question"],
    0,
    596
  );
  addInput(contactForm, "Your name", "Enter your name", { w: 596 });
  addInput(contactForm, "Email address", "Enter your email address", { w: 596 });
  addInput(contactForm, "Your message", "Write your question or tell us what you are looking for.", {
    w: 596,
    multiline: true,
    h: 132,
  });
  addButton(contactForm, "Send enquiry", { h: 50, px: 32 });
  addText(contactForm, "We reply by email without automated sales calls.", {
    size: 14,
    lh: 21,
    color: C.plumMuted,
    wrapWidth: 596,
    fillWidth: true,
  });
  contactBody.appendChild(contactForm);

  contactDesktop.appendChild(contactBody);
  contactBody.layoutSizingHorizontal = "FILL";

  addDesktopFooter(contactDesktop);

  // =========================================================================
  // 7. INTERACTIVE STATES & THEME STRIP (1440)
  // =========================================================================
  const statesStrip = makeFrame("Interactive States & Theme Strip", {
    layout: "VERTICAL",
    w: 1440,
    fill: C.white,
    mainSizing: "AUTO",
    crossSizing: "FIXED",
    clips: true,
  });
  statesStrip.x = 0;
  statesStrip.y = 2250;
  page.appendChild(statesStrip);
  frames.statesStrip = statesStrip.id;

  const stripTop = makeFrame("Strip Header", {
    layout: "HORIZONTAL",
    w: 1440,
    px: 48,
    py: 28,
    fill: C.peach,
    mainAlign: "SPACE_BETWEEN",
    crossAlign: "CENTER",
    mainSizing: "FIXED",
    crossSizing: "AUTO",
  });
  addText(stripTop, "Interactive states and matching themes — coral-reef", {
    weight: "Bold",
    size: 24,
    lh: 32,
    color: C.plum,
  });
  const swatches = makeFrame("Palette Swatches", {
    layout: "HORIZONTAL",
    gap: 10,
    crossAlign: "CENTER",
  });
  for (const sw of [C.peach, C.coralSoft, C.coralMid, C.rose, C.plum, C.darkGround]) {
    const item = makeFrame(`Swatch ${sw}`, {
      layout: "HORIZONTAL",
      gap: 6,
      px: 8,
      h: 32,
      fill: C.white,
      stroke: C.coralSoft,
      strokeWeight: 1,
      radius: 4,
      mainAlign: "CENTER",
      crossAlign: "CENTER",
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    const dot = figma.createRectangle();
    dot.resize(16, 16);
    dot.cornerRadius = 3;
    dot.fills = solid(sw);
    dot.strokes = solid(C.plum, 0.25);
    dot.strokeWeight = 1;
    item.appendChild(dot);
    addText(item, sw, {
      weight: "Semi Bold",
      size: 13,
      lh: 18,
      color: C.plum,
    });
    swatches.appendChild(item);
  }
  stripTop.appendChild(swatches);
  statesStrip.appendChild(stripTop);
  stripTop.layoutSizingHorizontal = "FILL";

  const themesRow = makeFrame("Light and Dark Theme Panels", {
    layout: "HORIZONTAL",
    w: 1440,
    mainSizing: "FIXED",
    crossSizing: "AUTO",
  });

  const buildThemePanel = (isDark) => {
    const panel = makeFrame(isDark ? "Dark Theme Panel" : "Light Theme Panel", {
      layout: "VERTICAL",
      w: 720,
      p: 40,
      gap: 28,
      fill: isDark ? C.darkGround : C.peach,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });

    // Mini nav bar demonstrating wordmark + single sun/moon toggle
    const miniNav = makeFrame("Mini Nav Bar", {
      layout: "HORIZONTAL",
      w: 640,
      px: 20,
      py: 12,
      fill: isDark ? C.darkSurface : C.white,
      stroke: isDark ? C.darkBorder : C.coralSoft,
      strokeWeight: 1,
      radius: 8,
      mainAlign: "SPACE_BETWEEN",
      crossAlign: "CENTER",
      mainSizing: "FIXED",
      crossSizing: "AUTO",
    });
    addWordmark(miniNav, isDark, true);
    const navRight = makeFrame("Toggle Row", {
      layout: "HORIZONTAL",
      gap: 12,
      crossAlign: "CENTER",
    });
    addText(navRight, isDark ? "Dark theme" : "Light theme", {
      weight: "Semi Bold",
      size: 14,
      lh: 20,
      color: isDark ? C.coralSoft : C.plum,
    });
    addThemeToggle(navRight, isDark, false);
    addThemeToggle(navRight, isDark, true);
    miniNav.appendChild(navRight);
    panel.appendChild(miniNav);
    miniNav.layoutSizingHorizontal = "FILL";

    // Buttons row
    const btnSection = makeFrame("Button States", {
      layout: "VERTICAL",
      w: 640,
      gap: 12,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addText(btnSection, "Buttons — Default, Hover, Focus, Secondary", {
      weight: "Semi Bold",
      size: 15,
      lh: 20,
      color: isDark ? C.coralSoft : C.plum,
    });
    const btnRow = makeFrame("Buttons Row", {
      layout: "HORIZONTAL",
      gap: 12,
      wrap: true,
      w: 640,
      mainSizing: "FIXED",
      crossSizing: "AUTO",
    });
    addButton(btnRow, "Default", { dark: isDark, variant: "primary", h: 44, px: 18, size: 15 });
    addButton(btnRow, "Hover", { dark: isDark, variant: "hover", h: 44, px: 18, size: 15 });
    addButton(btnRow, "Focus", { dark: isDark, variant: "focus", h: 44, px: 18, size: 15 });
    addButton(btnRow, "Secondary", { dark: isDark, variant: "secondary", h: 44, px: 18, size: 15 });
    btnSection.appendChild(btnRow);
    btnRow.layoutSizingHorizontal = "FILL";
    panel.appendChild(btnSection);
    btnSection.layoutSizingHorizontal = "FILL";

    // Chips row
    const chipSection = makeFrame("Chip States", {
      layout: "VERTICAL",
      w: 640,
      gap: 12,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addText(chipSection, "Choice chips — Default, Hover, Selected, Focus", {
      weight: "Semi Bold",
      size: 15,
      lh: 20,
      color: isDark ? C.coralSoft : C.plum,
    });
    const chipRow = makeFrame("Chips Row", {
      layout: "HORIZONTAL",
      gap: 12,
      wrap: true,
      w: 640,
      mainSizing: "FIXED",
      crossSizing: "AUTO",
    });
    addChip(chipRow, "Strength", "default", isDark);
    addChip(chipRow, "Hover", "hover", isDark);
    addChip(chipRow, "Selected", "selected", isDark);
    addChip(chipRow, "Focus", "focus", isDark);
    chipSection.appendChild(chipRow);
    chipRow.layoutSizingHorizontal = "FILL";
    panel.appendChild(chipSection);
    chipSection.layoutSizingHorizontal = "FILL";

    // Links row
    const linkSection = makeFrame("Link States", {
      layout: "VERTICAL",
      w: 640,
      gap: 12,
      mainSizing: "AUTO",
      crossSizing: "FIXED",
    });
    addText(linkSection, "Links — Default, Hover, Focus", {
      weight: "Semi Bold",
      size: 15,
      lh: 20,
      color: isDark ? C.coralSoft : C.plum,
    });
    const linkRow = makeFrame("Links Row", {
      layout: "HORIZONTAL",
      gap: 24,
      crossAlign: "CENTER",
    });
    addText(linkRow, "Explore classes", {
      weight: "Semi Bold",
      size: 16,
      lh: 22,
      color: isDark ? C.peach : C.plum,
      underline: true,
    });
    addText(linkRow, "Hover link", {
      weight: "Bold",
      size: 16,
      lh: 22,
      color: isDark ? C.coralSoft : C.plumHover,
      underline: true,
    });
    const linkFocus = makeFrame("Focus Link", {
      layout: "HORIZONTAL",
      px: 8,
      py: 4,
      stroke: isDark ? C.coralMid : C.rose,
      strokeWeight: 3,
      radius: 4,
      crossAlign: "CENTER",
    });
    addText(linkFocus, "Focused link", {
      weight: "Semi Bold",
      size: 16,
      lh: 22,
      color: isDark ? C.peach : C.plum,
      underline: true,
    });
    linkRow.appendChild(linkFocus);
    linkSection.appendChild(linkRow);
    panel.appendChild(linkSection);
    linkSection.layoutSizingHorizontal = "FILL";

    // Inputs row
    const inputSection = makeFrame("Input States", {
      layout: "HORIZONTAL",
      w: 640,
      gap: 16,
      mainSizing: "FIXED",
      crossSizing: "AUTO",
    });
    addInput(inputSection, "Default input", "Enter your name", { w: 202, dark: isDark, state: "default" });
    addInput(inputSection, "Focused input", "Enter your email", { w: 202, dark: isDark, state: "focus" });
    addInput(inputSection, "Filled input", "Morning session", { w: 204, dark: isDark, state: "filled" });
    panel.appendChild(inputSection);
    inputSection.layoutSizingHorizontal = "FILL";

    return panel;
  };

  themesRow.appendChild(buildThemePanel(false));
  themesRow.appendChild(buildThemePanel(true));
  statesStrip.appendChild(themesRow);
  themesRow.layoutSizingHorizontal = "FILL";

  return {
    pageId: page.id,
    pageName: page.name,
    frames,
    imageSlots,
  };
})();
