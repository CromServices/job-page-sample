// Merrowby Counselling — Figma Plugin API payload (L-135 / L-141)
// Palette: Lilac Haze (light #F6F0FF / #DCC8FF / #B49CFF / #3B2E9E / #0A0A1F; dark #1A1447 / #2B2468 / #F6F0FF / #DCC8FF / #B49CFF)
// Font: Inter only

const run = async () => {
  const fonts = [
    { family: "Inter", style: "Regular" },
    { family: "Inter", style: "Medium" },
    { family: "Inter", style: "Semi Bold" },
    { family: "Inter", style: "Bold" }
  ];
  for (const f of fonts) {
    await figma.loadFontAsync(f);
  }

  const page = figma.createPage();
  page.name = "Merrowby Counselling";
  await figma.setCurrentPageAsync(page);

  const hex = (h) => {
    const c = h.replace("#", "");
    return {
      r: parseInt(c.slice(0, 2), 16) / 255,
      g: parseInt(c.slice(2, 4), 16) / 255,
      b: parseInt(c.slice(4, 6), 16) / 255
    };
  };
  const solid = (h, opacity = 1) => [{ type: "SOLID", color: hex(h), opacity }];
  const stroke = (h, weight = 1, opacity = 1) => [{ type: "SOLID", color: hex(h), opacity }];

  const LIGHT = {
    bg: "#F6F0FF",
    card: "#FFFFFF",
    edge: "#DCC8FF",
    chipBg: "#DCC8FF",
    chipText: "#0A0A1F",
    primary: "#3B2E9E",
    primaryText: "#FFFFFF",
    text: "#0A0A1F",
    muted: "#3B2E9E",
    midAccent: "#B49CFF",
    fadeBg: "#DCC8FF"
  };

  const DARK = {
    bg: "#1A1447",
    card: "#2B2468",
    edge: "#B49CFF",
    chipBg: "#DCC8FF",
    chipText: "#1A1447",
    primary: "#B49CFF",
    primaryText: "#1A1447",
    text: "#F6F0FF",
    muted: "#DCC8FF",
    midAccent: "#B49CFF",
    fadeBg: "#2B2468"
  };

  const makeAutoFrame = (name, dir, opts = {}) => {
    const f = figma.createFrame();
    f.name = name;
    f.layoutMode = dir;
    f.primaryAxisSizingMode = opts.primarySizing || "AUTO";
    f.counterAxisSizingMode = opts.counterSizing || "AUTO";
    f.itemSpacing = opts.gap ?? 0;
    f.paddingTop = opts.pt ?? opts.py ?? opts.p ?? 0;
    f.paddingBottom = opts.pb ?? opts.py ?? opts.p ?? 0;
    f.paddingLeft = opts.pl ?? opts.px ?? opts.p ?? 0;
    f.paddingRight = opts.pr ?? opts.px ?? opts.p ?? 0;
    f.fills = opts.fill ? solid(opts.fill, opts.fillOpacity ?? 1) : [];
    if (opts.stroke) {
      f.strokes = stroke(opts.stroke, opts.strokeWeight ?? 1, opts.strokeOpacity ?? 1);
      f.strokeWeight = opts.strokeWeight ?? 1;
    }
    if (opts.radius !== undefined) f.cornerRadius = opts.radius;
    if (opts.align) f.counterAxisAlignItems = opts.align;
    if (opts.justify) f.primaryAxisAlignItems = opts.justify;
    if (opts.wrap) f.layoutWrap = "WRAP";
    if (opts.counterGap !== undefined) f.counterAxisSpacing = opts.counterGap;
    if (opts.shadow) {
      f.effects = [{
        type: "DROP_SHADOW",
        color: { r: 0.04, g: 0.04, b: 0.12, a: 0.08 },
        offset: { x: 0, y: 8 },
        radius: 24,
        spread: 0,
        visible: true,
        blendMode: "NORMAL"
      }];
    }
    return f;
  };

  const addText = (parent, content, opts = {}) => {
    const t = figma.createText();
    const weight = opts.weight || "Regular";
    t.fontName = { family: "Inter", style: weight };
    t.fontSize = opts.size || 18;
    t.characters = content;
    t.fills = solid(opts.color || LIGHT.text, opts.opacity ?? 1);
    if (opts.lineHeight) t.lineHeight = { value: opts.lineHeight, unit: "PIXELS" };
    if (opts.letterSpacing) t.letterSpacing = { value: opts.letterSpacing, unit: "PERCENT" };
    parent.appendChild(t);
    if (opts.width) {
      t.resize(opts.width, t.height);
      t.textAutoResize = "HEIGHT";
    } else {
      t.textAutoResize = "WIDTH_AND_HEIGHT";
    }
    if (opts.align) t.textAlignHorizontal = opts.align;
    return t;
  };

  const makeButton = (parent, label, T, opts = {}) => {
    const isSecondary = opts.variant === "secondary";
    const isChip = opts.variant === "chip";
    const isSelected = opts.selected === true;
    const isFocus = opts.focus === true;
    let bg = T.primary;
    let fg = T.primaryText;
    let border = null;
    if (isChip && !isSelected) {
      bg = T.chipBg;
      fg = T.chipText;
    } else if (isSecondary) {
      bg = T.card;
      fg = T.primary === "#B49CFF" ? T.text : T.primary;
      border = T.edge;
    }
    if (isFocus) {
      border = T === LIGHT ? "#3B2E9E" : "#DCC8FF";
    }
    const b = makeAutoFrame(opts.name || `Btn: ${label}`, "HORIZONTAL", {
      px: opts.px ?? 18,
      py: opts.py ?? 12,
      radius: opts.radius ?? 10,
      fill: bg,
      stroke: border,
      strokeWeight: isFocus ? 2 : 1,
      align: "CENTER",
      justify: "CENTER",
      gap: 8
    });
    if (opts.minHeight) b.minHeight = opts.minHeight;
    addText(b, label, {
      size: opts.size ?? 15,
      weight: isSelected || !isChip ? "Semi Bold" : "Medium",
      color: fg
    });
    parent.appendChild(b);
    return b;
  };

  const makeSlot = (parent, name, w, h, radius, T, label) => {
    const r = figma.createFrame();
    r.name = name;
    r.resize(w, h);
    r.cornerRadius = radius;
    r.fills = solid(T.edge, 0.55);
    r.strokes = stroke(T.edge, 1);
    r.strokeWeight = 1;
    r.clipsContent = true;
    parent.appendChild(r);
    return r;
  };

  const slots = {};

  // =========================================================================
  // 1. DESKTOP LIGHT (1440px)
  // =========================================================================
  const desktop = makeAutoFrame("Desktop — Light (1440)", "VERTICAL", {
    fill: LIGHT.bg,
    counterSizing: "FIXED",
    primarySizing: "AUTO",
    align: "CENTER",
    gap: 0
  });
  desktop.resize(1440, 100);
  desktop.x = 0;
  desktop.y = 0;

  // Nav bar (1280px inner)
  const navWrap = makeAutoFrame("Nav Wrapper", "HORIZONTAL", {
    px: 80,
    py: 20,
    fill: LIGHT.bg,
    counterSizing: "AUTO",
    primarySizing: "FIXED",
    justify: "SPACE_BETWEEN",
    align: "CENTER"
  });
  desktop.appendChild(navWrap);
  navWrap.layoutSizingHorizontal = "FILL";

  addText(navWrap, "Merrowby Counselling", { size: 20, weight: "Semi Bold", color: LIGHT.primary });

  const navRight = makeAutoFrame("Nav Links & Actions", "HORIZONTAL", { gap: 20, align: "CENTER" });
  navWrap.appendChild(navRight);
  for (const item of ["Book", "Practitioners", "Fees", "Privacy", "FAQ", "Sign in"]) {
    addText(navRight, item, { size: 15, weight: "Medium", color: LIGHT.text });
  }
  makeButton(navRight, "Quick exit", LIGHT, { variant: "secondary", px: 14, py: 8, size: 14, radius: 8 });
  const themeBtn = makeAutoFrame("Theme Toggle", "HORIZONTAL", {
    fill: LIGHT.card,
    stroke: LIGHT.edge,
    radius: 18,
    align: "CENTER",
    justify: "CENTER",
    primarySizing: "FIXED",
    counterSizing: "FIXED"
  });
  themeBtn.resize(36, 36);
  addText(themeBtn, "☾", { size: 16, weight: "Medium", color: LIGHT.primary });
  navRight.appendChild(themeBtn);

  // Hero container (1280px max, staggered off-centre)
  const heroContainer = makeAutoFrame("Hero Section (1280)", "VERTICAL", {
    px: 80,
    pt: 28,
    pb: 48,
    gap: 36,
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  desktop.appendChild(heroContainer);
  heroContainer.layoutSizingHorizontal = "FILL";

  const heroRow = makeAutoFrame("Hero Staggered Row", "HORIZONTAL", {
    gap: 64,
    align: "MIN",
    primarySizing: "FIXED",
    counterSizing: "AUTO"
  });
  heroContainer.appendChild(heroRow);
  heroRow.resize(1280, 100);

  const heroLeft = makeAutoFrame("Hero Copy Column", "VERTICAL", {
    gap: 20,
    pt: 8,
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  heroRow.appendChild(heroLeft);
  heroLeft.resize(620, 100);

  addText(heroLeft, "A quiet room, and a time that is yours.", {
    size: 52,
    weight: "Medium",
    color: LIGHT.text,
    lineHeight: 60,
    width: 600
  });
  addText(heroLeft, "Unhurried psychology and counselling sessions in the room, by video, or by phone — booked online without a phone call.", {
    size: 18,
    weight: "Regular",
    color: LIGHT.text,
    lineHeight: 28,
    width: 560
  });
  const heroCtaRow = makeAutoFrame("Hero CTA Row", "HORIZONTAL", { gap: 14, pt: 8, align: "CENTER" });
  heroLeft.appendChild(heroCtaRow);
  makeButton(heroCtaRow, "See the next openings", LIGHT, { px: 22, py: 14, size: 16, radius: 10 });
  makeButton(heroCtaRow, "Free 15-min phone call", LIGHT, { variant: "secondary", px: 18, py: 14, size: 16, radius: 10 });

  // Staggered right column dropped ~80px below headline
  const heroRight = makeAutoFrame("Hero Window Photo Column", "VERTICAL", {
    pt: 76,
    primarySizing: "AUTO",
    counterSizing: "AUTO"
  });
  heroRow.appendChild(heroRight);
  const heroPhoto = makeSlot(heroRight, "slot-hero-photo", 520, 400, 28, LIGHT, "Hero room photo");
  slots["slot-hero-photo"] = heroPhoto.id;

  // Next-openings band (full 1280px width below both)
  const openingsBand = makeAutoFrame("Next Openings Band", "VERTICAL", {
    p: 24,
    gap: 14,
    fill: LIGHT.card,
    stroke: LIGHT.edge,
    radius: 16,
    shadow: true,
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  heroContainer.appendChild(openingsBand);
  openingsBand.resize(1280, 100);

  const openTop = makeAutoFrame("Openings Header", "HORIZONTAL", {
    justify: "SPACE_BETWEEN",
    align: "CENTER",
    primarySizing: "FIXED",
    counterSizing: "AUTO"
  });
  openingsBand.appendChild(openTop);
  openTop.resize(1232, 28);
  addText(openTop, "Next openings this week", { size: 18, weight: "Semi Bold", color: LIGHT.text });
  addText(openTop, "All times in local practice time · Slot held 10 minutes once chosen", { size: 14, weight: "Regular", color: LIGHT.muted });

  const openChips = makeAutoFrame("Opening Time Chips", "HORIZONTAL", { gap: 12, wrap: true, counterGap: 10 });
  openingsBand.appendChild(openChips);
  const chipTimes = [
    { label: "Tue 10:00 am · Hannah", sel: true },
    { label: "Tue 2:30 pm · David", sel: false },
    { label: "Wed 9:15 am · Mei-Ling", sel: false },
    { label: "Wed 4:00 pm · Hannah", sel: false },
    { label: "Thu 11:30 am · David", sel: false },
    { label: "Fri 1:00 pm · Mei-Ling", sel: false }
  ];
  for (const c of chipTimes) {
    makeButton(openChips, c.label, LIGHT, { variant: "chip", selected: c.sel, px: 16, py: 11, size: 15, radius: 10 });
  }

  // Practitioners Section (3 quiet cards)
  const pracSection = makeAutoFrame("Practitioners Section", "VERTICAL", {
    px: 80,
    py: 48,
    gap: 24,
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  desktop.appendChild(pracSection);
  pracSection.layoutSizingHorizontal = "FILL";

  addText(pracSection, "Three practitioners, one quiet practice", { size: 32, weight: "Medium", color: LIGHT.text });
  addText(pracSection, "Choose whoever feels like the right fit. Every practitioner works on a clear weekly schedule with no surprise handoffs.", {
    size: 18,
    weight: "Regular",
    color: LIGHT.text,
    lineHeight: 28,
    width: 680
  });

  const pracGrid = makeAutoFrame("Practitioners Row", "HORIZONTAL", { gap: 24, primarySizing: "FIXED", counterSizing: "AUTO" });
  pracSection.appendChild(pracGrid);
  pracGrid.resize(1280, 100);

  const practitioners = [
    {
      name: "Hannah Reid",
      title: "Psychologist",
      days: "Works Tue, Wed, Fri",
      bio: "Works with adults navigating life transitions, grief, and long-standing worry at an unhurried pace."
    },
    {
      name: "David Chen",
      title: "Counsellor",
      days: "Works Mon, Tue, Thu",
      bio: "Supports individuals and couples looking for practical, steady conversations without judgement."
    },
    {
      name: "Mei-Ling Tan",
      title: "Psychologist",
      days: "Works Wed, Thu, Fri",
      bio: "Sees adults and teenagers (12–17) in a calm, collaborative space with room to go at your own pace."
    }
  ];

  for (const p of practitioners) {
    const card = makeAutoFrame(`Card: ${p.name}`, "VERTICAL", {
      p: 24,
      gap: 10,
      fill: LIGHT.card,
      stroke: LIGHT.edge,
      radius: 16,
      shadow: true,
      primarySizing: "AUTO",
      counterSizing: "FIXED"
    });
    pracGrid.appendChild(card);
    card.resize(410, 100);
    addText(card, p.name, { size: 22, weight: "Semi Bold", color: LIGHT.text });
    addText(card, p.title, { size: 15, weight: "Medium", color: LIGHT.primary });
    addText(card, p.bio, { size: 16, weight: "Regular", color: LIGHT.text, lineHeight: 24, width: 362 });
    const dayPill = makeAutoFrame("Schedule Pill", "HORIZONTAL", { px: 12, py: 6, radius: 8, fill: LIGHT.bg, stroke: LIGHT.edge });
    card.appendChild(dayPill);
    addText(dayPill, p.days, { size: 13, weight: "Medium", color: LIGHT.primary });
  }

  // Services & Fees + How a first session goes (with detail photo)
  const servicesSection = makeAutoFrame("Services & Fees Section", "HORIZONTAL", {
    px: 80,
    py: 48,
    gap: 48,
    align: "MIN",
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  desktop.appendChild(servicesSection);
  servicesSection.layoutSizingHorizontal = "FILL";

  const feesPanel = makeAutoFrame("Fees & Services Panel", "VERTICAL", {
    p: 28,
    gap: 18,
    fill: LIGHT.card,
    stroke: LIGHT.edge,
    radius: 16,
    shadow: true,
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  servicesSection.appendChild(feesPanel);
  feesPanel.resize(680, 100);

  addText(feesPanel, "Sessions and fees", { size: 28, weight: "Medium", color: LIGHT.text });
  addText(feesPanel, "Session lengths are shown upfront. Fees are shared on request before you confirm anything.", {
    size: 17,
    weight: "Regular",
    color: LIGHT.text,
    lineHeight: 26,
    width: 620
  });

  const feeRows = [
    ["First session (longer)", "60 min", "Fees on request"],
    ["Follow-up session", "50 min", "Fees on request"],
    ["Couples session", "60 min", "Fees on request"],
    ["Meet your practitioner phone call", "15 min", "Free"]
  ];
  for (const [svc, dur, fee] of feeRows) {
    const row = makeAutoFrame(`Fee Row: ${svc}`, "HORIZONTAL", {
      py: 12,
      px: 16,
      fill: LIGHT.bg,
      stroke: LIGHT.edge,
      radius: 10,
      justify: "SPACE_BETWEEN",
      align: "CENTER",
      primarySizing: "FIXED",
      counterSizing: "AUTO"
    });
    feesPanel.appendChild(row);
    row.resize(624, 44);
    addText(row, svc, { size: 16, weight: "Semi Bold", color: LIGHT.text });
    const rightMeta = makeAutoFrame("Meta", "HORIZONTAL", { gap: 18, align: "CENTER" });
    row.appendChild(rightMeta);
    addText(rightMeta, dur, { size: 15, weight: "Medium", color: LIGHT.muted });
    addText(rightMeta, fee, { size: 15, weight: "Semi Bold", color: LIGHT.text });
  }

  addText(feesPanel, "Medicare rebates may apply for psychology sessions with a current GP Mental Health Treatment Plan. Private health extras may also apply depending on your cover.", {
    size: 15,
    weight: "Regular",
    color: LIGHT.text,
    lineHeight: 23,
    width: 624
  });

  const stepsCol = makeAutoFrame("First Session Steps Column", "VERTICAL", {
    gap: 20,
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  servicesSection.appendChild(stepsCol);
  stepsCol.resize(552, 100);

  const detailPhoto = makeSlot(stepsCol, "slot-detail-photo", 552, 260, 20, LIGHT, "Detail table photo");
  slots["slot-detail-photo"] = detailPhoto.id;

  addText(stepsCol, "How a first session goes in four plain steps", { size: 24, weight: "Medium", color: LIGHT.text, width: 552 });
  const steps = [
    "1. Choose a time online — pick your session type, how you'll attend, and a time without a phone call.",
    "2. Arrive and settle — step into our quiet waiting area five minutes early, or join by video or phone.",
    "3. Talk at your own pace — a sentence is plenty to begin. There is no script.",
    "4. Decide what comes next — leave with a clear plan for whether and when you'd like to return."
  ];
  for (const s of steps) {
    addText(stepsCol, s, { size: 16, weight: "Regular", color: LIGHT.text, lineHeight: 24, width: 552 });
  }

  // Booking Panel (Folded appointment card) + Discreet Reminder Wow Moment
  const bookingSection = makeAutoFrame("Booking Flow Section", "VERTICAL", {
    px: 80,
    py: 48,
    gap: 24,
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  desktop.appendChild(bookingSection);
  bookingSection.layoutSizingHorizontal = "FILL";

  addText(bookingSection, "Book a time", { size: 32, weight: "Medium", color: LIGHT.text });

  const bookingCard = makeAutoFrame("Folded Appointment Card", "HORIZONTAL", {
    p: 32,
    gap: 40,
    fill: LIGHT.card,
    stroke: LIGHT.edge,
    radius: 20,
    shadow: true,
    align: "MIN",
    primarySizing: "FIXED",
    counterSizing: "AUTO"
  });
  bookingSection.appendChild(bookingCard);
  bookingCard.resize(1280, 100);

  const bookLeft = makeAutoFrame("Booking Choices", "VERTICAL", { gap: 22, primarySizing: "AUTO", counterSizing: "FIXED" });
  bookingCard.appendChild(bookLeft);
  bookLeft.resize(600, 100);

  addText(bookLeft, "1. Session type", { size: 16, weight: "Semi Bold", color: LIGHT.text });
  const typeChips = makeAutoFrame("Session Type Chips", "HORIZONTAL", { gap: 10, wrap: true, counterGap: 10 });
  bookLeft.appendChild(typeChips);
  makeButton(typeChips, "First session (60 min)", LIGHT, { variant: "chip", selected: true, px: 14, py: 10, size: 14 });
  makeButton(typeChips, "Follow-up (50 min)", LIGHT, { variant: "chip", px: 14, py: 10, size: 14 });
  makeButton(typeChips, "Couples (60 min)", LIGHT, { variant: "chip", px: 14, py: 10, size: 14 });
  makeButton(typeChips, "Meet your practitioner (15 min)", LIGHT, { variant: "chip", px: 14, py: 10, size: 14 });

  addText(bookLeft, "2. How you will attend", { size: 16, weight: "Semi Bold", color: LIGHT.text });
  const attendRow = makeAutoFrame("Attend Cards", "HORIZONTAL", { gap: 12 });
  bookLeft.appendChild(attendRow);
  makeButton(attendRow, "In the room", LIGHT, { variant: "chip", selected: true, px: 18, py: 14, size: 15 });
  makeButton(attendRow, "Video", LIGHT, { variant: "chip", px: 18, py: 14, size: 15 });
  makeButton(attendRow, "Phone", LIGHT, { variant: "chip", px: 18, py: 14, size: 15 });

  addText(bookLeft, "3. Practitioner & day (non-working days faded)", { size: 16, weight: "Semi Bold", color: LIGHT.text });
  const dayRow = makeAutoFrame("Day Strip", "HORIZONTAL", { gap: 8 });
  bookLeft.appendChild(dayRow);
  const days = [
    { d: "Mon 16", off: true },
    { d: "Tue 17", sel: true },
    { d: "Wed 18", off: false },
    { d: "Thu 19", off: true },
    { d: "Fri 20", off: false }
  ];
  for (const dy of days) {
    if (dy.off) {
      const f = makeAutoFrame(`Day Off: ${dy.d}`, "HORIZONTAL", { px: 14, py: 10, radius: 10, fill: LIGHT.fadeBg, fillOpacity: 0.4 });
      addText(f, dy.d, { size: 14, weight: "Regular", color: LIGHT.text, opacity: 0.45 });
      dayRow.appendChild(f);
    } else {
      makeButton(dayRow, dy.d, LIGHT, { variant: "chip", selected: dy.sel, px: 14, py: 10, size: 14 });
    }
  }

  const holdBanner = makeAutoFrame("Slot Hold Notice", "HORIZONTAL", {
    px: 14,
    py: 10,
    radius: 10,
    fill: LIGHT.bg,
    stroke: LIGHT.edge
  });
  bookLeft.appendChild(holdBanner);
  addText(holdBanner, "Tue 10:00 am with Hannah Reid held for 09:59", { size: 14, weight: "Medium", color: LIGHT.primary });

  // Right column: Intake + Discreet Reminder Toggle
  const bookRight = makeAutoFrame("Intake & Discreet Reminder", "VERTICAL", { gap: 16, primarySizing: "AUTO", counterSizing: "FIXED" });
  bookingCard.appendChild(bookRight);
  bookRight.resize(576, 100);

  addText(bookRight, "4. Your details (nothing pre-ticked)", { size: 16, weight: "Semi Bold", color: LIGHT.text });

  const inputBox = makeAutoFrame("Reason Input", "VERTICAL", {
    p: 14,
    gap: 8,
    fill: LIGHT.bg,
    stroke: LIGHT.edge,
    radius: 10,
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  bookRight.appendChild(inputBox);
  inputBox.resize(576, 80);
  addText(inputBox, "Optional note: Looking for support with work stress and sleep.", { size: 15, weight: "Regular", color: LIGHT.text, width: 548 });
  addText(inputBox, "A sentence is plenty. You can tell us the rest in the room. (56 / 300)", { size: 13, weight: "Regular", color: LIGHT.muted, width: 548 });

  const discreetCard = makeAutoFrame("Discreet Reminder Live Preview", "VERTICAL", {
    p: 18,
    gap: 12,
    fill: LIGHT.bg,
    stroke: LIGHT.primary,
    strokeWeight: 1,
    radius: 12,
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  bookRight.appendChild(discreetCard);
  discreetCard.resize(576, 100);
  addText(discreetCard, "[x] Keep my reminders discreet", { size: 15, weight: "Semi Bold", color: LIGHT.primary });
  addText(discreetCard, "SMS preview (24 hours before): \"Appointment reminder\"", { size: 15, weight: "Medium", color: LIGHT.text, width: 540 });
  addText(discreetCard, "Unticked shows: \"Merrowby Counselling: Reminder for your session with Hannah Reid tomorrow at 10:00 am.\"", {
    size: 13,
    weight: "Regular",
    color: LIGHT.muted,
    width: 540
  });

  makeButton(bookRight, "Confirm booking", LIGHT, { px: 22, py: 14, size: 16, radius: 10 });

  // Visit Block (In the room)
  const visitSection = makeAutoFrame("Visit Block", "HORIZONTAL", {
    px: 80,
    py: 48,
    gap: 48,
    align: "CENTER",
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  desktop.appendChild(visitSection);
  visitSection.layoutSizingHorizontal = "FILL";

  const waitingPhoto = makeSlot(visitSection, "slot-waiting-photo", 520, 320, 20, LIGHT, "Waiting area photo");
  slots["slot-waiting-photo"] = waitingPhoto.id;

  const visitCopy = makeAutoFrame("Visit Copy", "VERTICAL", { gap: 14, primarySizing: "AUTO", counterSizing: "FIXED" });
  visitSection.appendChild(visitCopy);
  visitCopy.resize(712, 100);
  addText(visitCopy, "Visiting in the room", { size: 28, weight: "Medium", color: LIGHT.text });
  addText(visitCopy, "The entrance is on a quiet ground-floor corridor with step-free access and a small waiting bench. Please arrive five minutes early so you have time to settle with a glass of water before we begin.", {
    size: 18,
    weight: "Regular",
    color: LIGHT.text,
    lineHeight: 28,
    width: 680
  });
  addText(visitCopy, "Cancellations: please give 48 hours' notice where possible. Automated reminders are sent 24 hours before your session.", {
    size: 15,
    weight: "Regular",
    color: LIGHT.muted,
    lineHeight: 23,
    width: 680
  });

  // Calm Crisis Panel & Footer
  const footer = makeAutoFrame("Footer & Crisis Panel", "VERTICAL", {
    px: 80,
    py: 40,
    gap: 24,
    fill: LIGHT.card,
    stroke: LIGHT.edge,
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  desktop.appendChild(footer);
  footer.layoutSizingHorizontal = "FILL";

  const crisisBox = makeAutoFrame("Calm Crisis Panel", "VERTICAL", {
    p: 20,
    gap: 6,
    fill: LIGHT.bg,
    stroke: LIGHT.edge,
    radius: 12,
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  footer.appendChild(crisisBox);
  crisisBox.resize(1280, 100);
  addText(crisisBox, "This practice is not an emergency or crisis service. If life is in danger, call Triple Zero (000). For crisis support at any hour, call Lifeline on 13 11 14, available 24/7.", {
    size: 15,
    weight: "Medium",
    color: LIGHT.text,
    lineHeight: 23,
    width: 1240
  });

  const footerRow = makeAutoFrame("Footer Bottom", "HORIZONTAL", {
    justify: "SPACE_BETWEEN",
    align: "CENTER",
    primarySizing: "FIXED",
    counterSizing: "AUTO"
  });
  footer.appendChild(footerRow);
  footerRow.resize(1280, 28);
  addText(footerRow, "Merrowby Counselling · Australia", { size: 15, weight: "Semi Bold", color: LIGHT.primary });
  addText(footerRow, "The look and the features can all change to suit you.", { size: 14, weight: "Regular", color: LIGHT.muted });

  // =========================================================================
  // 2. DESKTOP DARK (1440px) — Key view + Interactive States Strip
  // =========================================================================
  const darkFrame = makeAutoFrame("Desktop — Dark (1440) & States Strip", "VERTICAL", {
    fill: DARK.bg,
    counterSizing: "FIXED",
    primarySizing: "AUTO",
    gap: 32,
    px: 80,
    py: 40
  });
  darkFrame.resize(1440, 100);
  darkFrame.x = 1540;
  darkFrame.y = 0;

  const darkNav = makeAutoFrame("Dark Nav", "HORIZONTAL", {
    justify: "SPACE_BETWEEN",
    align: "CENTER",
    primarySizing: "FIXED",
    counterSizing: "AUTO"
  });
  darkFrame.appendChild(darkNav);
  darkNav.resize(1280, 40);
  addText(darkNav, "Merrowby Counselling", { size: 20, weight: "Semi Bold", color: DARK.text });
  const darkNavRight = makeAutoFrame("Dark Nav Actions", "HORIZONTAL", { gap: 16, align: "CENTER" });
  darkNav.appendChild(darkNavRight);
  makeButton(darkNavRight, "Quick exit", DARK, { variant: "secondary", px: 14, py: 8, size: 14, radius: 8 });
  const darkToggle = makeAutoFrame("Dark Theme Toggle", "HORIZONTAL", {
    fill: DARK.card,
    stroke: DARK.edge,
    radius: 18,
    align: "CENTER",
    justify: "CENTER",
    primarySizing: "FIXED",
    counterSizing: "FIXED"
  });
  darkToggle.resize(36, 36);
  addText(darkToggle, "☀", { size: 16, weight: "Medium", color: DARK.text });
  darkNavRight.appendChild(darkToggle);

  const darkCard = makeAutoFrame("Dark Theme Booking Preview", "VERTICAL", {
    p: 28,
    gap: 18,
    fill: DARK.card,
    stroke: DARK.edge,
    radius: 16,
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  darkFrame.appendChild(darkCard);
  darkCard.resize(1280, 100);
  addText(darkCard, "A quiet room, and a time that is yours.", { size: 36, weight: "Medium", color: DARK.text });
  addText(darkCard, "Dark theme uses derived Lilac Haze stops (#1A1447 / #2B2468) with #F6F0FF text (12.11:1) and #B49CFF primary actions (7.40:1).", {
    size: 16,
    weight: "Regular",
    color: DARK.text,
    width: 780
  });
  const darkChips = makeAutoFrame("Dark Chips", "HORIZONTAL", { gap: 12 });
  darkCard.appendChild(darkChips);
  makeButton(darkChips, "Tue 10:00 am · Hannah", DARK, { variant: "chip", selected: true, px: 16, py: 11, size: 15 });
  makeButton(darkChips, "Tue 2:30 pm · David", DARK, { variant: "chip", px: 16, py: 11, size: 15 });
  makeButton(darkChips, "Confirm booking", DARK, { px: 20, py: 11, size: 15 });

  // Interactive States Strip
  const statesStrip = makeAutoFrame("Interactive States Strip (Light & Dark)", "VERTICAL", {
    p: 24,
    gap: 16,
    fill: DARK.card,
    stroke: DARK.edge,
    radius: 16,
    primarySizing: "AUTO",
    counterSizing: "FIXED"
  });
  darkFrame.appendChild(statesStrip);
  statesStrip.resize(1280, 100);
  addText(statesStrip, "Interactive States — Default / Hover / Focus (2px ring) / Selected", { size: 18, weight: "Semi Bold", color: DARK.text });
  const statesRow = makeAutoFrame("States Row", "HORIZONTAL", { gap: 14, wrap: true, counterGap: 12 });
  statesStrip.appendChild(statesRow);
  makeButton(statesRow, "Primary Default", LIGHT, { px: 16, py: 10, size: 14 });
  makeButton(statesRow, "Primary Focus (2px ring)", LIGHT, { px: 16, py: 10, size: 14, focus: true });
  makeButton(statesRow, "Chip Default", LIGHT, { variant: "chip", px: 16, py: 10, size: 14 });
  makeButton(statesRow, "Chip Selected", LIGHT, { variant: "chip", selected: true, px: 16, py: 10, size: 14 });
  makeButton(statesRow, "Dark Chip Default", DARK, { variant: "chip", px: 16, py: 10, size: 14 });
  makeButton(statesRow, "Dark Primary Focus", DARK, { px: 16, py: 10, size: 14, focus: true });

  // =========================================================================
  // 3. MOBILE LIGHT (390px)
  // =========================================================================
  const mobile = makeAutoFrame("Mobile — Light (390)", "VERTICAL", {
    fill: LIGHT.bg,
    counterSizing: "FIXED",
    primarySizing: "AUTO",
    gap: 20,
    px: 20,
    py: 20
  });
  mobile.resize(390, 100);
  mobile.x = 1540;
  mobile.y = 620;

  const mobNav = makeAutoFrame("Mobile Nav", "HORIZONTAL", {
    justify: "SPACE_BETWEEN",
    align: "CENTER",
    primarySizing: "FIXED",
    counterSizing: "AUTO"
  });
  mobile.appendChild(mobNav);
  mobNav.resize(350, 40);
  addText(mobNav, "Merrowby Counselling", { size: 16, weight: "Semi Bold", color: LIGHT.primary });
  const mobActions = makeAutoFrame("Mob Actions", "HORIZONTAL", { gap: 8, align: "CENTER" });
  mobNav.appendChild(mobActions);
  makeButton(mobActions, "Exit", LIGHT, { variant: "secondary", px: 10, py: 6, size: 13, radius: 8 });
  const mobToggle = makeAutoFrame("Mob Toggle", "HORIZONTAL", {
    fill: LIGHT.card,
    stroke: LIGHT.edge,
    radius: 18,
    align: "CENTER",
    justify: "CENTER",
    primarySizing: "FIXED",
    counterSizing: "FIXED"
  });
  mobToggle.resize(34, 34);
  addText(mobToggle, "☾", { size: 14, weight: "Medium", color: LIGHT.primary });
  mobActions.appendChild(mobToggle);

  addText(mobile, "A quiet room, and a time that is yours.", { size: 32, weight: "Medium", color: LIGHT.text, lineHeight: 38, width: 350 });
  addText(mobile, "Unhurried sessions in the room, by video, or by phone — booked online without a phone call.", {
    size: 17,
    weight: "Regular",
    color: LIGHT.text,
    lineHeight: 25,
    width: 350
  });

  const mobHeroPhoto = makeSlot(mobile, "slot-mobile-hero-photo", 350, 262, 16, LIGHT, "Mobile 4:3 hero photo");
  slots["slot-mobile-hero-photo"] = mobHeroPhoto.id;

  addText(mobile, "Next openings (44px targets)", { size: 16, weight: "Semi Bold", color: LIGHT.text });
  const mobChips = makeAutoFrame("Mobile Time Chips", "HORIZONTAL", { gap: 8, wrap: true, counterGap: 8, primarySizing: "FIXED", counterSizing: "AUTO" });
  mobile.appendChild(mobChips);
  mobChips.resize(350, 100);
  for (const t of ["Tue 10:00", "Tue 2:30", "Wed 9:15", "Wed 4:00", "Thu 11:30", "Fri 1:00"]) {
    makeButton(mobChips, t, LIGHT, { variant: "chip", selected: t === "Tue 10:00", px: 12, py: 12, size: 14, minHeight: 44 });
  }

  return {
    pageId: page.id,
    frames: {
      desktopLight: desktop.id,
      desktopDark: darkFrame.id,
      mobileLight: mobile.id
    },
    slots
  };
};

return await run();
