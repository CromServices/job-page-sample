// Ostler Lane Recruitment — Figma Plugin API Payload
// Palette: Cherry Cola (#FFE4E1, #F28B82, #C0262E, #6E0F1A, #2A0A0D, #FFFFFF, #0A0A0A)
// Fonts: Archivo (800), Hanken Grotesk, Martian Mono (with Inter fallback if unavailable in Figma)

(async () => {
  const C = {
    blush: { r: 1, g: 228 / 255, b: 225 / 255 },       // #FFE4E1
    softRed: { r: 242 / 255, g: 139 / 255, b: 130 / 255 }, // #F28B82
    red: { r: 192 / 255, g: 38 / 255, b: 46 / 255 },    // #C0262E
    wine: { r: 110 / 255, g: 15 / 255, b: 26 / 255 },   // #6E0F1A
    ink: { r: 42 / 255, g: 10 / 255, b: 13 / 255 },     // #2A0A0D
    white: { r: 1, g: 1, b: 1 },                        // #FFFFFF
    black: { r: 10 / 255, g: 10 / 255, b: 10 / 255 }    // #0A0A0A
  };

  const solid = (color, opacity = 1) => [{ type: "SOLID", color, opacity }];
  const hardShadow = (color = C.ink, y = 6) => [{
    type: "DROP_SHADOW",
    color: { r: color.r, g: color.g, b: color.b, a: 1 },
    offset: { x: 0, y },
    radius: 0,
    spread: 0,
    visible: true,
    blendMode: "NORMAL"
  }];

  // Font resolution
  const available = await figma.listAvailableFontsAsync();
  const hasFont = (fam, style) => available.some(f => f.fontName.family === fam && f.fontName.style === style);
  const pickFont = (prefs) => {
    for (const [fam, style] of prefs) {
      if (hasFont(fam, style)) return { family: fam, style };
    }
    return { family: "Inter", style: "Regular" };
  };

  const F = {
    display: pickFont([["Archivo", "ExtraBold"], ["Archivo", "Bold"], ["Inter", "Extra Bold"], ["Inter", "Bold"]]),
    displayBold: pickFont([["Archivo", "Bold"], ["Inter", "Bold"]]),
    body: pickFont([["Hanken Grotesk", "Regular"], ["Inter", "Regular"]]),
    bodyMed: pickFont([["Hanken Grotesk", "Medium"], ["Inter", "Medium"]]),
    bodyBold: pickFont([["Hanken Grotesk", "Bold"], ["Inter", "Bold"]]),
    mono: pickFont([["Martian Mono", "Regular"], ["Inter", "Regular"]]),
    monoBold: pickFont([["Martian Mono", "Bold"], ["Inter", "Bold"]])
  };

  for (const font of Object.values(F)) {
    await figma.loadFontAsync(font);
  }

  const page = figma.currentPage;
  page.name = "Ostler Lane Recruitment (Cherry Cola)";
  // Clear existing children if re-running
  for (const child of [...page.children]) child.remove();

  const imageSlots = {};
  const frameIds = {};

  function addRect(parent, name, x, y, w, h, fill, opts = {}) {
    const r = figma.createRectangle();
    r.name = name;
    r.resize(w, h);
    r.x = x;
    r.y = y;
    r.fills = fill ? solid(fill, opts.opacity ?? 1) : [];
    r.cornerRadius = 0;
    if (opts.stroke) {
      r.strokes = solid(opts.stroke, opts.strokeOpacity ?? 1);
      r.strokeWeight = opts.strokeWeight ?? 2;
    }
    if (opts.shadow) r.effects = hardShadow(opts.shadowColor ?? C.ink, opts.shadowY ?? 6);
    if (opts.rotation) r.rotation = opts.rotation;
    parent.appendChild(r);
    return r;
  }

  function addImageSlot(parent, slotName, x, y, w, h) {
    const r = addRect(parent, slotName, x, y, w, h, C.ink);
    imageSlots[slotName] = r.id;
    return r;
  }

  function addText(parent, str, x, y, size, font, color, opts = {}) {
    const t = figma.createText();
    t.fontName = font;
    t.fontSize = size;
    t.characters = str;
    t.fills = solid(color, opts.opacity ?? 1);
    if (opts.lineHeight) t.lineHeight = { value: opts.lineHeight, unit: "PIXELS" };
    if (opts.letterSpacing) t.letterSpacing = { value: opts.letterSpacing, unit: "PERCENT" };
    if (opts.align) t.textAlignHorizontal = opts.align;
    if (opts.width) {
      t.resize(opts.width, 40);
      t.textAutoResize = "HEIGHT";
    } else {
      t.textAutoResize = "WIDTH_AND_HEIGHT";
    }
    t.x = x;
    t.y = y;
    parent.appendChild(t);
    return t;
  }

  function addButton(parent, label, x, y, bg, fg, opts = {}) {
    const w = opts.w ?? 180;
    const h = opts.h ?? 56;
    const f = figma.createFrame();
    f.name = `Btn / ${label}`;
    f.resize(w, h);
    f.x = x;
    f.y = y;
    f.fills = bg ? solid(bg) : [];
    f.cornerRadius = 0;
    if (opts.stroke) {
      f.strokes = solid(opts.stroke);
      f.strokeWeight = opts.strokeWeight ?? 2;
    }
    if (opts.shadow) f.effects = hardShadow(opts.shadowColor ?? C.ink, 4);
    const t = addText(f, label, 0, 0, opts.size ?? 16, F.bodyBold, fg);
    t.x = Math.round((w - t.width) / 2);
    t.y = Math.round((h - t.height) / 2);
    parent.appendChild(f);
    return f;
  }

  function addStamp(parent, label, x, y, opts = {}) {
    const w = opts.w ?? 156;
    const h = opts.h ?? 40;
    const f = figma.createFrame();
    f.name = `Stamp / ${label}`;
    f.resize(w, h);
    f.x = x;
    f.y = y;
    f.fills = solid(C.blush, 0.92);
    f.strokes = solid(C.wine);
    f.strokeWeight = 2;
    f.cornerRadius = 0;
    f.rotation = opts.rotation ?? -5;
    if (opts.shadow) f.effects = hardShadow(C.wine, 4);
    addRect(f, "Inner Rule", 4, 4, w - 8, h - 8, null, { stroke: C.wine, strokeWeight: 1 });
    const t = addText(f, label.toUpperCase(), 0, 0, opts.size ?? 12, F.monoBold, C.wine, { letterSpacing: 6 });
    t.x = Math.round((w - t.width) / 2);
    t.y = Math.round((h - t.height) / 2);
    parent.appendChild(f);
    return f;
  }

  function addIndexCard(parent, data, x, y, w, h, opts = {}) {
    const f = figma.createFrame();
    f.name = `Card / ${data.ref || data.title}`;
    f.resize(w, h);
    f.x = x;
    f.y = y;
    f.fills = solid(C.blush);
    f.cornerRadius = 0;
    f.clipsContent = false;
    f.effects = hardShadow(opts.shadowColor ?? C.ink, opts.shadowY ?? 6);
    if (opts.rotation) f.rotation = opts.rotation;

    // Top thick wine rule
    addRect(f, "Top Wine Rule", 0, 0, w, 5, C.wine);
    // White corner clip stroke
    addRect(f, "Clip", 10, -8, 12, 18, null, { stroke: C.white, strokeWeight: 2 });
    // Subtle ruled lines
    for (let ly = 56; ly < h - 24; ly += 34) {
      addRect(f, "Rule", 20, ly, w - 40, 1, C.ink, { opacity: 0.12 });
    }

    let cy = 20;
    if (data.ref) {
      addText(f, data.ref, 20, cy, 12, F.monoBold, C.wine);
      cy += 22;
    }
    const titleNode = addText(f, data.title, 20, cy, opts.titleSize ?? 22, F.display, C.ink, { width: w - 40, lineHeight: (opts.titleSize ?? 22) + 4 });
    cy += titleNode.height + 8;
    if (data.sector) {
      const sec = addText(f, data.sector, 20, cy, 15, F.bodyBold, C.ink, { width: w - 40 });
      cy += sec.height + 4;
    }
    if (data.meta) {
      addText(f, data.meta, 20, cy, 14, F.body, C.wine, { width: w - 40 });
    }
    if (data.stamp) {
      addStamp(f, data.stamp, w - 138, h - 46, { w: 124, h: 32, size: 10, rotation: -3 });
    }
    parent.appendChild(f);
    return f;
  }

  function addNav(parent, isMobile = false) {
    const w = isMobile ? 390 : 1440;
    const h = 72;
    const nav = figma.createFrame();
    nav.name = "Top Nav";
    nav.resize(w, h);
    nav.x = 0;
    nav.y = 0;
    nav.fills = solid(C.ink);
    nav.cornerRadius = 0;

    if (!isMobile) {
      addText(nav, "OSTLER LANE RECRUITMENT", 48, 24, 18, F.display, C.white, { letterSpacing: 2 });
      const links = ["Jobs", "Candidates", "Employers", "Consultants", "Guides"];
      let lx = 680;
      for (const l of links) {
        const lt = addText(nav, l, lx, 26, 16, F.bodyMed, C.blush);
        lx += lt.width + 32;
      }
      // Sun/Moon theme toggle (square, 44x44)
      addButton(nav, "◐", 1188, 14, C.wine, C.blush, { w: 44, h: 44, size: 18 });
      // Red Sign in button (44px tall)
      addButton(nav, "Sign in", 1248, 14, C.red, C.white, { w: 144, h: 44, size: 15 });
    } else {
      addText(nav, "OSTLER LANE", 20, 24, 17, F.display, C.white, { letterSpacing: 1 });
      addButton(nav, "◐", 268, 14, C.wine, C.blush, { w: 44, h: 44, size: 16 });
      addButton(nav, "Menu", 320, 14, C.red, C.white, { w: 54, h: 44, size: 14 });
    }
    parent.appendChild(nav);
    return nav;
  }

  function addFooter(parent, y, isMobile = false) {
    const w = isMobile ? 390 : 1440;
    const h = isMobile ? 300 : 220;
    const ft = figma.createFrame();
    ft.name = "Footer";
    ft.resize(w, h);
    ft.x = 0;
    ft.y = y;
    ft.fills = solid(C.ink);
    ft.cornerRadius = 0;
    if (!isMobile) {
      addText(ft, "OSTLER LANE RECRUITMENT", 48, 40, 20, F.display, C.white);
      addText(ft, "Technology and digital roles across Australia. Perth base.", 48, 74, 16, F.body, C.blush, { width: 420 });
      addText(ft, "The look and the features can all change to suit you.", 48, 152, 15, F.body, C.softRed, { width: 460 });
      const cols = ["Jobs", "Candidates", "Employers", "Consultants", "Guides", "About", "Contact", "Privacy & Terms", "Desk"];
      let cx = 640;
      let cy = 44;
      cols.forEach((c, i) => {
        addText(ft, c, cx, cy, 16, F.bodyMed, C.blush);
        cy += 34;
        if (i === 4) { cx = 860; cy = 44; }
      });
    } else {
      addText(ft, "OSTLER LANE RECRUITMENT", 20, 32, 18, F.display, C.white);
      addText(ft, "Australia · Perth base", 20, 62, 15, F.body, C.blush);
      addText(ft, "Jobs · Candidates · Employers · Consultants · Guides · Desk · Privacy & Terms", 20, 102, 15, F.bodyMed, C.blush, { width: 350, lineHeight: 24 });
      addText(ft, "The look and the features can all change to suit you.", 20, 210, 14, F.body, C.softRed, { width: 350 });
    }
    parent.appendChild(ft);
    return ft;
  }

  function makeScreenFrame(name, x, y, w, h, bg = C.white) {
    const f = figma.createFrame();
    f.name = name;
    f.resize(w, h);
    f.x = x;
    f.y = y;
    f.fills = solid(bg);
    f.cornerRadius = 0;
    f.clipsContent = true;
    page.appendChild(f);
    frameIds[name] = f.id;
    return f;
  }

  // =========================================================================
  // 0. INTERACTIVE STATES STRIP (Gate requirement)
  // =========================================================================
  {
    const s = makeScreenFrame("States Strip — Interactive & Dark Theme", 0, -280, 1440, 220, C.ink);
    addText(s, "INTERACTIVE STATES & DARK THEME (CHERRY COLA)", 48, 20, 14, F.monoBold, C.blush);
    addButton(s, "Primary Default", 48, 56, C.red, C.white, { w: 170, h: 48 });
    addButton(s, "Primary Hover", 234, 56, C.wine, C.white, { w: 170, h: 48, stroke: C.softRed, strokeWeight: 2 });
    addButton(s, "Focus Ring (3px)", 420, 56, C.red, C.white, { w: 170, h: 48, stroke: C.softRed, strokeWeight: 3 });
    addButton(s, "Chip Default", 606, 60, C.blush, C.ink, { w: 140, h: 40, size: 14 });
    addButton(s, "Chip Selected", 762, 60, C.wine, C.white, { w: 140, h: 40, size: 14, stroke: C.softRed, strokeWeight: 2 });
    addButton(s, "Dark Theme CTA", 918, 56, C.softRed, C.ink, { w: 170, h: 48 });
    // Input states
    const inp = addRect(s, "Input Default", 48, 128, 300, 48, C.blush, { stroke: C.ink, strokeWeight: 2 });
    addText(s, "Search keyword (Blush field)", 64, 142, 15, F.body, C.ink);
    addRect(s, "Input Focus", 370, 128, 300, 48, C.blush, { stroke: C.softRed, strokeWeight: 3 });
    addText(s, "Focused input (3px Soft Red)", 386, 142, 15, F.bodyBold, C.ink);
    addButton(s, "◐ Theme Toggle", 692, 128, C.wine, C.blush, { w: 160, h: 48, size: 14 });
    addStamp(s, "RECEIVED", 880, 130, { w: 140, h: 42, rotation: -3 });
  }

  // =========================================================================
  // 1A. HOME — DESKTOP (1440)
  // =========================================================================
  {
    const f = makeScreenFrame("Home — Desktop (1440)", 0, 0, 1440, 3260, C.white);
    addNav(f, false);

    // Cherry-red hero slab (72 to 820)
    addRect(f, "Hero Red Slab", 0, 72, 1440, 748, C.red);
    // Soft elliptical lamp pool under headline
    const pool = figma.createEllipse();
    pool.name = "Lamp Light Pool";
    pool.resize(620, 260);
    pool.x = 20;
    pool.y = 140;
    pool.fills = solid(C.white, 0.08);
    f.appendChild(pool);

    // Hero photo at right, hanging slightly below red slab onto white
    addImageSlot(f, "home-desktop-hero-photo", 900, 96, 510, 760);

    // Left column headline (3 lines, clear 30px+ gap before pinned cards)
    addText(f, "Know\nwhere you\nstand", 48, 124, 82, F.display, C.white, { width: 640, lineHeight: 84, letterSpacing: -2 });
    addText(f, "Every application gets a tracker, and a person reads it.", 48, 404, 24, F.body, C.white, { width: 620, lineHeight: 32 });

    // Three pinned index cards overlapping photo's left edge (x = 760..1040)
    addIndexCard(f, {
      ref: "OL-2409",
      title: "Front-end engineer",
      sector: "Retail platform team",
      meta: "Perth CBD · Hybrid",
      stamp: "RECEIVED"
    }, 760, 118, 290, 168, { rotation: -1.6, titleSize: 20 });

    addIndexCard(f, {
      ref: "OL-2412",
      title: "Cloud engineer",
      sector: "Software business",
      meta: "Subiaco · Hybrid",
      stamp: "WITH A CONSULTANT"
    }, 784, 308, 290, 168, { rotation: 1.4, titleSize: 20 });

    addIndexCard(f, {
      ref: "OL-2415",
      title: "Data analyst",
      sector: "Logistics business",
      meta: "Osborne Park · On site",
      stamp: "INTERVIEW"
    }, 754, 498, 290, 168, { rotation: -1.1, titleSize: 20 });

    // Search card straddling bottom edge of red slab (left column only, ends before x=754, sits below 3rd card)
    const sc = figma.createFrame();
    sc.name = "Hero Search Card";
    sc.resize(680, 210);
    sc.x = 48;
    sc.y = 696;
    sc.fills = solid(C.white);
    sc.strokes = solid(C.ink);
    sc.strokeWeight = 2;
    sc.effects = hardShadow(C.ink, 8);
    sc.cornerRadius = 0;
    addRect(sc, "Keyword Field", 24, 24, 420, 56, C.blush, { stroke: C.ink, strokeWeight: 2 });
    addText(sc, "Role, skill or reference (e.g. React, Cloud)", 40, 42, 16, F.body, C.ink);
    addButton(sc, "Search roles", 460, 24, C.red, C.white, { w: 196, h: 56 });
    // Location & Work type chips (no native select)
    const locs = ["Perth CBD", "Subiaco", "Fremantle", "Remote within Australia", "Full time", "Contract"];
    let cx = 24;
    let cy = 98;
    locs.forEach((loc, idx) => {
      const cw = loc.length * 8 + 28;
      if (cx + cw > 656) { cx = 24; cy += 44; }
      addButton(sc, loc, cx, cy, idx === 0 ? C.wine : C.blush, idx === 0 ? C.white : C.ink, { w: cw, h: 36, size: 13 });
      cx += cw + 10;
    });
    f.appendChild(sc);

    // Latest roles (White ground, 6 index cards in 2x3)
    addText(f, "Latest roles", 48, 960, 44, F.display, C.ink);
    addText(f, "Twelve live technology and digital roles across Australia.", 48, 1016, 18, F.body, C.wine);

    const latest = [
      { ref: "OL-2409", title: "Front-end engineer", sector: "Retail platform team", meta: "Perth CBD · Hybrid · Full time", stamp: "RECEIVED" },
      { ref: "OL-2412", title: "Cloud engineer", sector: "Software business", meta: "Subiaco · Hybrid · Full time", stamp: "WITH A CONSULTANT" },
      { ref: "OL-2415", title: "Data analyst", sector: "Logistics business", meta: "Osborne Park · On site · Full time", stamp: "INTERVIEW" },
      { ref: "OL-2418", title: "Security analyst", sector: "Services business", meta: "Remote within Australia · Contract", stamp: "RECEIVED" },
      { ref: "OL-2421", title: "Project coordinator", sector: "Health services business", meta: "Fremantle · Hybrid · Part time", stamp: "RECEIVED" },
      { ref: "OL-2424", title: "Product designer", sector: "Retail platform team", meta: "Perth CBD · Hybrid · Full time", stamp: "WITH A CONSULTANT" }
    ];
    latest.forEach((r, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const rot = i % 2 === 0 ? -0.8 : 0.7;
      addIndexCard(f, r, 48 + col * 456, 1072 + row * 236, 432, 204, { rotation: rot, titleSize: 24 });
    });

    // Two Paths (side-by-side slabs)
    addRect(f, "Path Left Red", 0, 1580, 720, 260, C.red);
    addText(f, "Looking\nfor a role", 48, 1624, 52, F.display, C.white, { width: 520, lineHeight: 56 });
    addButton(f, "Browse all roles", 48, 1756, C.white, C.ink, { w: 210, h: 52 });

    addRect(f, "Path Right Ink", 720, 1580, 720, 260, C.ink);
    addText(f, "Hiring", 768, 1624, 52, F.display, C.blush);
    addText(f, "Shortlist without the CV dump.", 768, 1692, 20, F.body, C.blush);
    addButton(f, "Brief us on a role", 768, 1756, C.softRed, C.ink, { w: 220, h: 52 });

    // Employer Band (Ink, full-width, desk photo overlapping top-right)
    addRect(f, "Employer Ink Band", 0, 1880, 1440, 500, C.ink);
    addImageSlot(f, "home-desktop-employer-desk", 780, 1844, 660, 495);
    addText(f, "For employers who want\nthe right five people", 48, 1932, 40, F.display, C.white, { width: 620, lineHeight: 46 });
    const empSteps = [
      "1. Send a plain brief — no padded job spec needed.",
      "2. Speak with one consultant who knows the stack.",
      "3. Review shortlisted candidates with skill counts, not CV piles.",
      "4. Move candidates between stages and watch their tracker update."
    ];
    empSteps.forEach((st, idx) => {
      addText(f, st, 48, 2056 + idx * 54, 18, F.body, C.blush, { width: 640 });
    });
    addButton(f, "Brief us on a role", 48, 2292, C.red, C.white, { w: 220, h: 56 });

    // 3 index cards overlapping pinboard on desk photo
    addIndexCard(f, { ref: "STAGE", title: "Shortlisted", meta: "2 candidates ready" }, 860, 1888, 210, 116, { rotation: -1.5, titleSize: 18 });
    addIndexCard(f, { ref: "STAGE", title: "Interview", meta: "1 scheduled" }, 1090, 1906, 210, 116, { rotation: 1.8, titleSize: 18 });
    addIndexCard(f, { ref: "STAGE", title: "Put forward", meta: "Details shared" }, 970, 2024, 210, 116, { rotation: -1.0, titleSize: 18 });

    // Four Steps for Candidates (digits 1-4 on red tiles joined by ink line)
    addText(f, "How every application moves", 48, 2436, 38, F.display, C.ink);
    addRect(f, "Connector Line", 120, 2556, 1120, 4, C.ink);
    const candSteps = [
      { n: "1", t: "Apply in two minutes", d: "No 40-field portal. Upload or link your work." },
      { n: "2", t: "Stamped on arrival", d: "Your tracker opens immediately with a mono reference." },
      { n: "3", t: "Read by a consultant", d: "A specialist reviews your skills within two business days." },
      { n: "4", t: "Clear stage updates", d: "See every move from consultant review to outcome." }
    ];
    candSteps.forEach((cs, i) => {
      const sx = 48 + i * 342;
      addRect(f, `Tile ${cs.n}`, sx, 2504, 104, 104, C.red, { shadow: true });
      addText(f, cs.n, sx + 34, 2514, 64, F.display, C.white);
      addText(f, cs.t, sx, 2628, 20, F.display, C.ink, { width: 310 });
      addText(f, cs.d, sx, 2662, 16, F.body, C.wine, { width: 310, lineHeight: 24 });
    });

    // FAQ (4 rows with wine + sign)
    addText(f, "Common questions", 48, 2756, 32, F.display, C.ink);
    const faqs = [
      "How quickly will a person read my application?",
      "Why isn't a salary band printed on every role?",
      "When are my contact details shared with an employer?",
      "Can I withdraw an application after it is stamped?"
    ];
    faqs.forEach((q, i) => {
      const fy = 2816 + i * 54;
      addRect(f, "FAQ Rule", 48, fy + 44, 1344, 1, C.ink, { opacity: 0.2 });
      addText(f, "+", 48, fy, 24, F.display, C.wine);
      addText(f, q, 88, fy + 4, 18, F.bodyBold, C.ink);
    });

    addFooter(f, 3040, false);
  }

  // =========================================================================
  // 1B. HOME — PHONE (390)
  // =========================================================================
  {
    const f = makeScreenFrame("Home — Phone (390)", 1520, 0, 390, 2980, C.white);
    addNav(f, true);
    // Photo first on mobile, tall band bleeding off both sides
    addImageSlot(f, "home-phone-hero-photo", 0, 72, 390, 340);
    // Red slab beneath photo
    addRect(f, "Hero Red Slab", 0, 412, 390, 310, C.red);
    addText(f, "Know where\nyou stand", 20, 434, 44, F.display, C.white, { width: 350, lineHeight: 48 });
    addText(f, "Every application gets a tracker, and a person reads it.", 20, 548, 17, F.body, C.white, { width: 350, lineHeight: 24 });

    // Search card overlapping bottom of red slab
    const sc = figma.createFrame();
    sc.name = "Phone Search Card";
    sc.resize(350, 196);
    sc.x = 20;
    sc.y = 626;
    sc.fills = solid(C.white);
    sc.strokes = solid(C.ink);
    sc.strokeWeight = 2;
    sc.effects = hardShadow(C.ink, 6);
    addRect(sc, "Input", 16, 16, 318, 48, C.blush, { stroke: C.ink, strokeWeight: 2 });
    addText(sc, "Role or skill", 28, 30, 15, F.body, C.ink);
    addButton(sc, "Perth CBD", 16, 76, C.wine, C.white, { w: 100, h: 34, size: 12 });
    addButton(sc, "Remote", 124, 76, C.blush, C.ink, { w: 86, h: 34, size: 12 });
    addButton(sc, "Full time", 218, 76, C.blush, C.ink, { w: 94, h: 34, size: 12 });
    addButton(sc, "Search roles", 16, 124, C.red, C.white, { w: 318, h: 52 });
    f.appendChild(sc);

    // Swipe row of pinned cards
    addText(f, "Latest roles", 20, 860, 30, F.display, C.ink);
    addIndexCard(f, { ref: "OL-2409", title: "Front-end engineer", sector: "Retail platform", meta: "Perth CBD · Hybrid", stamp: "RECEIVED" }, 20, 912, 310, 178, { rotation: -1, titleSize: 20 });
    addIndexCard(f, { ref: "OL-2412", title: "Cloud engineer", sector: "Software business", meta: "Subiaco · Hybrid" }, 346, 918, 310, 178, { rotation: 1, titleSize: 20 });

    // Two paths stacked
    addRect(f, "Path Red", 0, 1130, 390, 160, C.red);
    addText(f, "Looking for a role", 20, 1154, 30, F.display, C.white);
    addButton(f, "Browse roles", 20, 1212, C.white, C.ink, { w: 170, h: 48 });

    addRect(f, "Path Ink", 0, 1290, 390, 160, C.ink);
    addText(f, "Hiring", 20, 1314, 30, F.display, C.blush);
    addButton(f, "Brief us on a role", 20, 1372, C.softRed, C.ink, { w: 200, h: 48 });

    // Employer band + desk photo
    addRect(f, "Employer Ink Band", 0, 1480, 390, 560, C.ink);
    addImageSlot(f, "home-phone-employer-desk", 0, 1480, 390, 240);
    addText(f, "For employers who want the right five people", 20, 1740, 28, F.display, C.white, { width: 350, lineHeight: 34 });
    addText(f, "1. Plain brief.\n2. One specialist consultant.\n3. Skill-counted shortlist.\n4. Live applicant board.", 20, 1824, 17, F.body, C.blush, { width: 350, lineHeight: 26 });
    addButton(f, "Brief us on a role", 20, 1958, C.red, C.white, { w: 210, h: 52 });

    // 4 steps
    addText(f, "Four steps", 20, 2076, 28, F.display, C.ink);
    ["1. Apply in two minutes", "2. Stamped on arrival", "3. Read by a consultant", "4. Clear stage updates"].forEach((s, idx) => {
      const sy = 2124 + idx * 72;
      addRect(f, "Tile", 20, sy, 48, 48, C.red);
      addText(f, String(idx + 1), 36, sy + 6, 28, F.display, C.white);
      addText(f, s.slice(3), 84, sy + 12, 17, F.bodyBold, C.ink, { width: 280 });
    });

    // FAQ
    addText(f, "Common questions", 20, 2436, 26, F.display, C.ink);
    ["How quickly is it read?", "Why no printed salary?", "When are details shared?"].forEach((q, idx) => {
      addText(f, `+  ${q}`, 20, 2484 + idx * 46, 17, F.bodyBold, C.ink);
    });

    addFooter(f, 2680, true);
  }

  // =========================================================================
  // 2A. JOBS BOARD — DESKTOP (1440)
  // =========================================================================
  {
    const f = makeScreenFrame("Jobs Board — Desktop (1440)", 2000, 0, 1440, 1780, C.white);
    addNav(f, false);
    addRect(f, "Red Header Band", 0, 72, 1440, 260, C.red);
    addImageSlot(f, "jobs-desktop-header-photo", 720, 72, 720, 280);
    addText(f, "Roles", 48, 128, 72, F.display, C.white);
    addText(f, "Twelve open roles across seven technology specialisms in Australia.", 48, 224, 20, F.body, C.white, { width: 580 });

    // Left filter panel
    const fp = figma.createFrame();
    fp.name = "Filter Panel";
    fp.resize(320, 960);
    fp.x = 48;
    fp.y = 380;
    fp.fills = solid(C.blush);
    fp.strokes = solid(C.ink);
    fp.strokeWeight = 2;
    addText(fp, "Filter roles", 20, 24, 22, F.display, C.ink);
    addText(fp, "SPECIALISM", 20, 72, 12, F.monoBold, C.wine);
    ["Software engineering", "Data and analytics", "Cloud and infrastructure", "Cyber security", "Product and project", "IT support", "Design and UX"].forEach((sp, i) => {
      addButton(fp, sp, 20, 98 + i * 44, i === 0 ? C.wine : C.white, i === 0 ? C.white : C.ink, { w: 280, h: 36, size: 14 });
    });
    addText(fp, "LOCATION", 20, 430, 12, F.monoBold, C.wine);
    ["Perth CBD", "Subiaco", "Fremantle", "Remote within Australia"].forEach((loc, i) => {
      addButton(fp, loc, 20, 456 + i * 44, C.white, C.ink, { w: 280, h: 36, size: 14 });
    });
    addText(fp, "WORK TYPE & LEVEL", 20, 650, 12, F.monoBold, C.wine);
    ["Full time", "Contract", "Mid", "Senior"].forEach((wt, i) => {
      addButton(fp, wt, 20 + (i % 2) * 144, 676 + Math.floor(i / 2) * 44, C.white, C.ink, { w: 136, h: 36, size: 13 });
    });
    // Wine ticket for alert
    addRect(fp, "Alert Ticket", 20, 796, 280, 120, C.wine);
    addText(fp, "Create an alert from this search", 36, 816, 18, F.display, C.white, { width: 248 });
    addButton(fp, "Save search alert", 36, 868, C.softRed, C.ink, { w: 248, h: 36, size: 14 });
    f.appendChild(fp);

    // Right: count + active filter chips + 2-col role cards
    addText(f, "Showing 12 roles", 408, 380, 22, F.display, C.ink);
    addButton(f, "Software engineering ×", 620, 376, C.wine, C.white, { w: 210, h: 36, size: 13 });
    addButton(f, "Sort: Newest", 1232, 376, C.blush, C.ink, { w: 160, h: 36, size: 13, stroke: C.ink, strokeWeight: 1 });

    const roles = [
      { ref: "OL-2409", title: "Front-end engineer", sector: "Retail platform team", meta: "Perth CBD · Hybrid · ♥ Save", stamp: "RECEIVED" },
      { ref: "OL-2412", title: "Cloud engineer", sector: "Software business", meta: "Subiaco · Hybrid · ♥ Save", stamp: "WITH A CONSULTANT" },
      { ref: "OL-2415", title: "Data analyst", sector: "Logistics business", meta: "Osborne Park · On site · ♥ Save", stamp: "INTERVIEW" },
      { ref: "OL-2418", title: "Security analyst", sector: "Services business", meta: "Remote within Australia · ♥ Save", stamp: "RECEIVED" },
      { ref: "OL-2421", title: "Project coordinator", sector: "Health services business", meta: "Fremantle · Hybrid · ♥ Save", stamp: "RECEIVED" },
      { ref: "OL-2424", title: "Product designer", sector: "Retail platform team", meta: "Perth CBD · Hybrid · ♥ Save", stamp: "WITH A CONSULTANT" },
      { ref: "OL-2427", title: "IT support analyst", sector: "Education business", meta: "Joondalup · On site · ♥ Save", stamp: "RECEIVED" },
      { ref: "OL-2430", title: "Platform engineer", sector: "Logistics business", meta: "Remote within Australia · ♥ Save", stamp: "RECEIVED" }
    ];
    roles.forEach((r, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      addIndexCard(f, r, 408 + col * 500, 440 + row * 240, 480, 210, { titleSize: 24 });
    });

    addFooter(f, 1560, false);
  }

  // =========================================================================
  // 2B. JOBS BOARD — PHONE (390)
  // =========================================================================
  {
    const f = makeScreenFrame("Jobs Board — Phone (390)", 3520, 0, 390, 1840, C.white);
    addNav(f, true);
    addImageSlot(f, "jobs-phone-header-photo", 0, 72, 390, 180);
    addRect(f, "Red Header", 0, 252, 390, 120, C.red);
    addText(f, "Roles", 20, 272, 40, F.display, C.white);
    addText(f, "12 open roles across Australia.", 20, 326, 17, F.body, C.white);

    addButton(f, "Filter roles (bottom sheet)", 20, 392, C.blush, C.ink, { w: 220, h: 44, size: 14, stroke: C.ink, strokeWeight: 2 });
    addButton(f, "Alert ticket", 252, 392, C.wine, C.white, { w: 118, h: 44, size: 14 });

    [
      { ref: "OL-2409", title: "Front-end engineer", sector: "Retail platform team", meta: "Perth CBD · Hybrid", stamp: "RECEIVED" },
      { ref: "OL-2412", title: "Cloud engineer", sector: "Software business", meta: "Subiaco · Hybrid", stamp: "WITH A CONSULTANT" },
      { ref: "OL-2415", title: "Data analyst", sector: "Logistics business", meta: "Osborne Park · On site", stamp: "INTERVIEW" },
      { ref: "OL-2418", title: "Security analyst", sector: "Services business", meta: "Remote within Australia", stamp: "RECEIVED" }
    ].forEach((r, i) => {
      addIndexCard(f, r, 20, 460 + i * 240, 350, 210, { titleSize: 22 });
    });
    addFooter(f, 1540, true);
  }

  // =========================================================================
  // 3A. JOB DETAIL — DESKTOP (1440)
  // =========================================================================
  {
    const f = makeScreenFrame("Job Detail — Desktop (1440)", 4000, 0, 1440, 1460, C.white);
    addNav(f, false);
    addRect(f, "Red Top Band", 0, 72, 1440, 240, C.red);
    addText(f, "OL-2409 · SOFTWARE ENGINEERING", 48, 108, 14, F.monoBold, C.blush);
    addText(f, "Front-end engineer", 48, 140, 56, F.display, C.white);
    addText(f, "Retail platform team · Perth CBD · Hybrid · Full time · Pay: range shared at first conversation", 48, 224, 18, F.body, C.white, { width: 920 });

    // Left reading column
    addText(f, "About the role", 48, 360, 28, F.display, C.ink);
    addText(f, "You will work directly inside a small product engineering group maintaining the customer checkout, account portal and inventory views. The codebase is React 18 and TypeScript with strict accessibility checks and zero external UI kits.", 48, 408, 18, F.body, C.ink, { width: 760, lineHeight: 28 });
    addText(f, "What the team needs", 48, 536, 24, F.display, C.ink);
    addText(f, "• Production experience with React, TypeScript and semantic HTML\n• Comfort owning component state, keyboard navigation and form validation\n• Clear written handoffs with designers and back-end engineers", 48, 580, 18, F.body, C.ink, { width: 760, lineHeight: 30 });
    addText(f, "How we handle your application", 48, 720, 24, F.display, C.ink);
    addText(f, "When you apply, your application is stamped with a reference and read by consultant Tessa Reid. Your contact details are shared only once a consultant puts you forward.", 48, 764, 18, F.body, C.wine, { width: 760, lineHeight: 28 });

    // Sticky Match Panel (Ink card with blush type)
    const mp = figma.createFrame();
    mp.name = "Sticky Match Panel";
    mp.resize(440, 520);
    mp.x = 952;
    mp.y = 360;
    mp.fills = solid(C.ink);
    mp.effects = hardShadow(C.wine, 8);
    addText(mp, "SKILL TAG COUNT", 28, 28, 12, F.monoBold, C.softRed);
    addText(mp, "You match 7 of 9 listed skills", 28, 56, 28, F.display, C.blush, { width: 384, lineHeight: 34 });
    addText(mp, "Count of matching tags from your profile (never an automated score).", 28, 134, 15, F.body, C.blush, { width: 384 });
    const skills = ["✓ React", "✓ TypeScript", "✓ Semantic HTML", "✓ CSS Grid", "✓ Accessibility", "✓ REST APIs", "✓ Git", "○ GraphQL", "○ Playwright"];
    skills.forEach((sk, i) => {
      addText(mp, sk, 28 + (i % 2) * 195, 200 + Math.floor(i / 2) * 36, 15, F.bodyMed, sk.startsWith("✓") ? C.softRed : C.blush);
    });
    addButton(mp, "Apply for this role", 28, 424, C.red, C.white, { w: 384, h: 56 });
    f.appendChild(mp);

    addFooter(f, 1240, false);
  }

  // =========================================================================
  // 3B. JOB DETAIL — PHONE (390)
  // =========================================================================
  {
    const f = makeScreenFrame("Job Detail — Phone (390)", 5520, 0, 390, 1460, C.white);
    addNav(f, true);
    addRect(f, "Red Header", 0, 72, 390, 210, C.red);
    addText(f, "OL-2409", 20, 96, 13, F.monoBold, C.blush);
    addText(f, "Front-end engineer", 20, 120, 34, F.display, C.white, { width: 350 });
    addText(f, "Perth CBD · Hybrid · Range shared at first conversation", 20, 174, 16, F.body, C.white, { width: 350 });

    const mp = figma.createFrame();
    mp.name = "Match Panel";
    mp.resize(350, 310);
    mp.x = 20;
    mp.y = 304;
    mp.fills = solid(C.ink);
    addText(mp, "You match 7 of 9 listed skills", 20, 20, 22, F.display, C.blush, { width: 310 });
    addText(mp, "Count of tags: React, TypeScript, HTML, CSS, Accessibility, REST, Git.", 20, 88, 16, F.body, C.softRed, { width: 310 });
    addButton(mp, "Apply for this role", 20, 228, C.red, C.white, { w: 310, h: 52 });
    f.appendChild(mp);

    addText(f, "About the role", 20, 650, 24, F.display, C.ink);
    addText(f, "Maintain customer checkout and account portal in React 18 and TypeScript. Every application gets a tracker and is read by Tessa Reid.", 20, 692, 17, F.body, C.ink, { width: 350, lineHeight: 26 });
    addFooter(f, 1160, true);
  }

  // =========================================================================
  // 4A. APPLICATION CONFIRMATION (THE STAMP) — DESKTOP (1440)
  // =========================================================================
  {
    const f = makeScreenFrame("Application Confirmation — Desktop (1440)", 0, 3400, 1440, 1180, C.red);
    addNav(f, false);
    // Square hero photo on red field
    addImageSlot(f, "confirmation-desktop-hero-photo", 48, 128, 440, 440);

    // Big blush index card overlapping right edge of photo
    const card = addIndexCard(f, {
      ref: "OL-2409 · APPLICATION TRACKER OPEN",
      title: "Front-end engineer",
      sector: "Retail platform team",
      meta: "Perth CBD · Hybrid · Full time"
    }, 390, 160, 740, 320, { titleSize: 44, shadowY: 10 });

    // Dashed wine landing zone + overhanging RECEIVED stamp at top-right corner
    addRect(card, "Stamp Target", 520, -18, 240, 72, null, { stroke: C.wine, strokeWeight: 2 });
    addStamp(card, "RECEIVED", 532, -26, { w: 232, h: 68, size: 22, rotation: -6, shadow: true });

    // Tracker row beneath card (6 statuses in mono, first filled in wine)
    const tr = figma.createFrame();
    tr.name = "Tracker Row";
    tr.resize(1344, 140);
    tr.x = 48;
    tr.y = 608;
    tr.fills = solid(C.ink);
    const statuses = [
      ["RECEIVED", "15 Dec"],
      ["WITH A CONSULTANT", "—"],
      ["PUT TO THE CLIENT", "—"],
      ["INTERVIEW", "—"],
      ["OUTCOME", "—"],
      ["CLOSED", "—"]
    ];
    statuses.forEach(([st, dt], i) => {
      const sx = 24 + i * 218;
      addRect(tr, `Stage ${i}`, sx, 24, 204, 92, i === 0 ? C.wine : C.ink, { stroke: i === 0 ? C.softRed : C.wine, strokeWeight: 2 });
      addText(tr, st, sx + 14, 40, 12, F.monoBold, C.blush, { width: 176 });
      addText(tr, dt, sx + 14, 82, 13, F.mono, i === 0 ? C.white : C.softRed);
    });
    f.appendChild(tr);

    addText(f, "What happens next", 48, 784, 30, F.display, C.white);
    addText(f, "Consultant Tessa Reid reads your application within two business days. Your contact details stay private until she puts you forward.", 48, 832, 20, F.body, C.white, { width: 820, lineHeight: 28 });
    addButton(f, "View my tracker", 48, 916, C.white, C.ink, { w: 210, h: 52 });
    addFooter(f, 960, false);
  }

  // =========================================================================
  // 4B. APPLICATION CONFIRMATION — PHONE (390)
  // =========================================================================
  {
    const f = makeScreenFrame("Application Confirmation — Phone (390)", 1520, 3400, 390, 1240, C.red);
    addNav(f, true);
    addImageSlot(f, "confirmation-phone-hero-photo", 20, 96, 350, 220);
    const card = addIndexCard(f, {
      ref: "OL-2409",
      title: "Front-end engineer",
      sector: "Retail platform team",
      meta: "Perth CBD · Hybrid"
    }, 20, 276, 350, 220, { titleSize: 28 });
    addStamp(card, "RECEIVED", 196, -14, { w: 148, h: 42, size: 14, rotation: -5, shadow: true });

    addText(f, "Tracker: Received (15 Dec)", 20, 524, 18, F.monoBold, C.white);
    addText(f, "What happens next", 20, 572, 24, F.display, C.white);
    addText(f, "Tessa Reid reads your application within two business days. You can withdraw at any time from Candidates.", 20, 612, 17, F.body, C.white, { width: 350, lineHeight: 24 });
    addButton(f, "View tracker", 20, 710, C.white, C.ink, { w: 200, h: 52 });
    addFooter(f, 940, true);
  }

  // =========================================================================
  // 5A. EMPLOYERS — DESKTOP (1440)
  // =========================================================================
  {
    const f = makeScreenFrame("Employers — Desktop (1440)", 2000, 3400, 1440, 1520, C.white);
    addNav(f, false);
    addRect(f, "Employers Red Hero", 0, 72, 1440, 380, C.red);
    addImageSlot(f, "employers-desktop-hero-photo", 820, 72, 620, 420);
    addText(f, "Brief us\non a role", 48, 120, 64, F.display, C.white, { width: 640, lineHeight: 68 });
    addText(f, "No CV dumps. Fees agreed on the brief call.", 48, 274, 22, F.body, C.white);
    addButton(f, "Brief us on a role", 48, 344, C.white, C.ink, { w: 220, h: 56 });
    addButton(f, "Employer sign-in", 288, 344, C.ink, C.blush, { w: 210, h: 56 });

    // Staggered diagonal of 4 index cards
    addText(f, "Four steps from brief to offer", 48, 520, 36, F.display, C.ink);
    [
      { ref: "1", title: "Send a short brief", meta: "Five minutes, plain language" },
      { ref: "2", title: "Fifteen-minute brief call", meta: "Agree scope and fees" },
      { ref: "3", title: "Skill-counted shortlist", meta: "No padded CVs" },
      { ref: "4", title: "Live applicant board", meta: "Syncs candidate trackers" }
    ].forEach((c, i) => {
      addIndexCard(f, c, 48 + i * 336, 590 + i * 32, 316, 176, { titleSize: 22 });
    });

    // What the employer provides (blush panel)
    addRect(f, "Provides Panel", 48, 920, 1344, 300, C.blush, { stroke: C.ink, strokeWeight: 2 });
    addText(f, "What the employer provides", 80, 956, 28, F.display, C.ink);
    addText(f, "• The real problem the hire will own in their first ninety days\n• Must-have technical tags (used for transparent candidate tag counts)\n• Work arrangement, location and interview availability\n• Fees are agreed on the brief call — never hidden percentages", 80, 1008, 18, F.body, C.ink, { width: 1180, lineHeight: 32 });

    addFooter(f, 1300, false);
  }

  // =========================================================================
  // 5B. EMPLOYERS — PHONE (390)
  // =========================================================================
  {
    const f = makeScreenFrame("Employers — Phone (390)", 3520, 3400, 390, 1520, C.white);
    addNav(f, true);
    addImageSlot(f, "employers-phone-hero-photo", 0, 72, 390, 220);
    addRect(f, "Red Hero", 0, 292, 390, 240, C.red);
    addText(f, "Brief us on a role", 20, 316, 36, F.display, C.white);
    addText(f, "Fees agreed on the brief call.", 20, 368, 17, F.body, C.white);
    addButton(f, "Brief us on a role", 20, 412, C.white, C.ink, { w: 200, h: 48 });
    addButton(f, "Employer sign-in", 20, 470, C.ink, C.blush, { w: 200, h: 48 });

    addText(f, "Four steps", 20, 560, 26, F.display, C.ink);
    ["1. Short brief", "2. Brief call & fees", "3. Skill-counted shortlist", "4. Live applicant board"].forEach((s, i) => {
      addIndexCard(f, { ref: String(i + 1), title: s.slice(3), meta: "Direct with your consultant" }, 20, 608 + i * 140, 350, 120, { titleSize: 20 });
    });
    addFooter(f, 1220, true);
  }

  // =========================================================================
  // 6A. EMPLOYER AREA & APPLICANT BOARD — DESKTOP (1440)
  // =========================================================================
  {
    const f = makeScreenFrame("Employer Area & Applicant Board — Desktop (1440)", 4000, 3400, 1440, 1020, C.ink);
    addNav(f, false);
    addText(f, "EMPLOYER AREA · OL-2409", 48, 100, 13, F.monoBold, C.softRed);
    addText(f, "Front-end engineer — Applicant board", 48, 124, 38, F.display, C.white);

    // 5 columns on left (x=48..1030)
    const cols = ["New", "Shortlisted", "Interview", "Offer", "Closed"];
    cols.forEach((col, idx) => {
      const cx = 48 + idx * 196;
      addRect(f, `Tab ${col}`, cx, 196, 184, 44, C.red);
      addText(f, col, cx + 16, 208, 16, F.display, C.white);
      addRect(f, `Track ${col}`, cx, 240, 184, 620, C.ink, { stroke: C.wine, strokeWeight: 1 });
    });

    // Blush candidate cards
    addIndexCard(f, { ref: "CANDIDATE 0419", title: "5 yrs React, TS", meta: "Matches 8 of 9 skills" }, 56, 256, 168, 136, { titleSize: 15 });
    addIndexCard(f, { ref: "CANDIDATE 0423", title: "4 yrs Vue & React", meta: "Matches 6 of 9 skills" }, 56, 408, 168, 136, { titleSize: 15 });
    addIndexCard(f, { ref: "CANDIDATE 0408", title: "7 yrs Front-end", meta: "Matches 8 of 9 skills" }, 252, 256, 168, 136, { titleSize: 15 });
    addIndexCard(f, { ref: "CANDIDATE 0394", title: "6 yrs Design sys", meta: "Matches 7 of 9 skills" }, 448, 256, 168, 136, { titleSize: 15 });
    // Card mid-drag lifted over gap between Shortlisted & Interview
    addIndexCard(f, { ref: "CANDIDATE 0412", title: "6 yrs React, TS", meta: "Matches 7 of 9 skills" }, 372, 430, 176, 144, { titleSize: 15, rotation: 2.5, shadowColor: C.wine, shadowY: 14 });
    // Offer empty drop zone
    addRect(f, "Offer Drop", 644, 256, 168, 136, null, { stroke: C.softRed, strokeWeight: 2 });
    addText(f, "Drop a candidate here", 660, 310, 14, F.body, C.softRed, { width: 136 });

    // Mirrored candidate tracker at right in wine
    const tp = figma.createFrame();
    tp.name = "Mirrored Candidate Tracker";
    tp.resize(344, 664);
    tp.x = 1048;
    tp.y = 196;
    tp.fills = solid(C.wine);
    addText(tp, "MIRRORED TRACKER", 24, 24, 12, F.monoBold, C.softRed);
    addText(tp, "Candidate 0412", 24, 50, 26, F.display, C.blush);
    ["Received · 3 Dec", "With a consultant · 4 Dec", "Put to the client · 15 Dec", "Interview · —", "Outcome · —", "Closed · —"].forEach((st, i) => {
      addRect(tp, "Sq", 24, 114 + i * 48, 16, 16, i < 3 ? C.blush : null, { stroke: C.blush, strokeWeight: 2 });
      addText(tp, st, 52, 112 + i * 48, 14, F.mono, C.blush);
    });
    addText(tp, "Contact details are shared once a consultant puts a candidate forward.", 24, 440, 15, F.body, C.blush, { width: 296, lineHeight: 22 });
    f.appendChild(tp);
  }

  // =========================================================================
  // 6B. EMPLOYER AREA — PHONE (390)
  // =========================================================================
  {
    const f = makeScreenFrame("Employer Area & Applicant Board — Phone (390)", 5520, 3400, 390, 1020, C.ink);
    addNav(f, true);
    addText(f, "Front-end engineer", 20, 96, 26, F.display, C.white);
    addButton(f, "New", 20, 142, C.red, C.white, { w: 80, h: 38, size: 13 });
    addButton(f, "Shortlisted", 108, 142, C.wine, C.blush, { w: 110, h: 38, size: 13 });
    addButton(f, "Interview", 226, 142, C.wine, C.blush, { w: 100, h: 38, size: 13 });

    addIndexCard(f, { ref: "CANDIDATE 0412", title: "6 yrs React & TS", meta: "Matches 7 of 9 listed skills" }, 20, 204, 350, 156, { titleSize: 20 });
    addIndexCard(f, { ref: "CANDIDATE 0419", title: "5 yrs React & TS", meta: "Matches 8 of 9 listed skills" }, 20, 380, 350, 156, { titleSize: 20 });

    addRect(f, "Mirrored Tracker", 20, 566, 350, 240, C.wine);
    addText(f, "Candidate 0412 Tracker", 36, 588, 20, F.display, C.blush);
    addText(f, "■ Received 3 Dec\n■ With a consultant 4 Dec\n□ Put to the client", 36, 632, 14, F.mono, C.blush, { width: 318, lineHeight: 26 });
    addFooter(f, 840, true);
  }

  // =========================================================================
  // 7. POTENTIAL A — THE STAMP WALL (1440, standalone)
  // =========================================================================
  {
    const f = makeScreenFrame("Potential A — The Stamp Wall (1440)", 0, 6000, 1440, 900, C.red);
    addNav(f, false);
    addImageSlot(f, "potential-a-stamp-wall-photo", 860, 72, 580, 828);

    addText(f, "Stamped\non arrival", 48, 180, 92, F.display, C.white, { width: 520, lineHeight: 90, letterSpacing: -2 });
    addText(f, "Every application gets a tracker, and a person reads it.", 48, 388, 24, F.body, C.white, { width: 460, lineHeight: 32 });
    addButton(f, "Search roles", 48, 488, C.white, C.ink, { w: 196, h: 56 });
    addButton(f, "Brief us on a role", 260, 488, null, C.white, { w: 216, h: 56, stroke: C.white, strokeWeight: 2 });

    // 3 depths of pinned cards
    const near = [
      { title: "Front-end engineer", sector: "Retail platform team", meta: "Perth CBD · Hybrid" },
      { title: "Data analyst", sector: "Logistics business", meta: "Osborne Park · On site" },
      { title: "Cloud engineer", sector: "Software business", meta: "Subiaco · Hybrid" }
    ];
    near.forEach((c, i) => {
      addIndexCard(f, c, 580, 112 + i * 246, 300, 210, { rotation: i % 2 === 0 ? -1.4 : 1.2, titleSize: 24 });
    });
    const mid = [
      { title: "Security analyst", sector: "Services business", meta: "Remote within Australia" },
      { title: "Project coordinator", sector: "Health services", meta: "Fremantle · Hybrid" },
      { title: "IT support analyst", sector: "Education business", meta: "Joondalup · On site" }
    ];
    mid.forEach((c, i) => {
      addIndexCard(f, c, 910, 144 + i * 224, 250, 180, { rotation: i % 2 === 0 ? 1.5 : -1.2, titleSize: 19 });
    });
    const far = [
      { title: "Product designer", sector: "Retail platform", meta: "Perth CBD" },
      { title: "Platform engineer", sector: "Logistics", meta: "Remote" },
      { title: "Data engineer", sector: "Software", meta: "Subiaco" }
    ];
    far.forEach((c, i) => {
      addIndexCard(f, c, 1190, 176 + i * 200, 220, 156, { rotation: -1, titleSize: 17 });
    });

    // Poster-scale RECEIVED stamp across middle and lower cards of near column
    addStamp(f, "RECEIVED", 630, 520, { w: 340, h: 98, size: 36, rotation: -8, shadow: true });
  }

  // =========================================================================
  // 8. POTENTIAL B — EMPLOYER PIPELINE (1440, standalone)
  // =========================================================================
  {
    const f = makeScreenFrame("Potential B — Employer Pipeline (1440)", 1520, 6000, 1440, 900, C.ink);
    // Top bar
    addText(f, "Front-end engineer", 48, 36, 44, F.display, C.white);
    addButton(f, "LIVE", 460, 42, null, C.softRed, { w: 80, h: 36, size: 13, stroke: C.softRed, strokeWeight: 2 });

    const cols = ["New", "Shortlisted", "Interview", "Offer", "Closed"];
    cols.forEach((col, i) => {
      const cx = 48 + i * 194;
      addRect(f, `Tab ${col}`, cx, 116, 182, 42, C.red);
      addText(f, col, cx + 14, 128, 16, F.display, C.white);
      addRect(f, `Col ${col}`, cx, 158, 182, 690, C.ink, { stroke: C.wine, strokeWeight: 1 });
    });

    // Cards
    addIndexCard(f, { ref: "CANDIDATE 0419", title: "5 yrs React, TS", meta: "Full work rights" }, 56, 174, 166, 148, { titleSize: 15 });
    addIndexCard(f, { ref: "CANDIDATE 0423", title: "4 yrs React", meta: "2 wks notice" }, 56, 338, 166, 148, { titleSize: 15 });
    addIndexCard(f, { ref: "CANDIDATE 0428", title: "3 yrs Next.js", meta: "Full work rights" }, 56, 502, 166, 148, { titleSize: 15 });
    addIndexCard(f, { ref: "CANDIDATE 0408", title: "7 yrs Front-end", meta: "Matches 8/9" }, 250, 174, 166, 148, { titleSize: 15 });
    addIndexCard(f, { ref: "CANDIDATE 0394", title: "6 yrs UI eng", meta: "Matches 7/9" }, 444, 174, 166, 148, { titleSize: 15 });
    addIndexCard(f, { ref: "CANDIDATE 0381", title: "8 yrs Lead", meta: "Withdrawn" }, 832, 174, 166, 148, { titleSize: 15 });

    // Mid-drag Candidate 0412
    addIndexCard(f, {
      ref: "CANDIDATE 0412",
      title: "6 yrs React, TypeScript",
      sector: "Full work rights · 4 wks notice",
      meta: "Matches 7 of 9 listed skills"
    }, 356, 420, 210, 172, { titleSize: 16, rotation: 2.2, shadowColor: C.wine, shadowY: 16 });

    // Offer empty dashed outline
    addRect(f, "Offer Drop Zone", 638, 174, 166, 148, null, { stroke: C.softRed, strokeWeight: 2 });
    addText(f, "Drop a candidate here", 652, 232, 14, F.body, C.softRed, { width: 138 });

    // Right: Wine tracker panel + desk photo at foot
    const tp = figma.createFrame();
    tp.name = "Tracker Panel";
    tp.resize(372, 732);
    tp.x = 1020;
    tp.y = 116;
    tp.fills = solid(C.wine);
    addText(tp, "Candidate tracker", 24, 24, 14, F.monoBold, C.softRed);
    addText(tp, "Candidate 0412", 24, 52, 28, F.display, C.blush);
    [
      "Received · 3 Dec",
      "With a consultant · 4 Dec",
      "Put to the client · —",
      "Interview · —",
      "Outcome · —",
      "Closed · —"
    ].forEach((st, i) => {
      addRect(tp, "Marker", 24, 114 + i * 44, 16, 16, i < 2 ? C.blush : null, { stroke: C.blush, strokeWeight: 2 });
      addText(tp, st, 52, 112 + i * 44, 14, F.mono, C.blush);
    });
    addText(tp, "Contact details are shared once a consultant puts a candidate forward.", 24, 396, 15, F.body, C.blush, { width: 324, lineHeight: 22 });
    addImageSlot(tp, "potential-b-pipeline-desk-photo", 0, 492, 372, 240);
    f.appendChild(tp);
  }

  return JSON.stringify({
    pageId: page.id,
    frameIds,
    imageSlots,
    fontsResolved: F
  });
})();
