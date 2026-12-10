// Bottlebrush Marketing Co — Final use_figma Plugin API Payloads
// File: catalogue gap marketing Bottlebrush Marketing Co (kZZn8soX0LF4PeD1SggzjC)
// Page: 0:1 ("Bottlebrush Marketing Co")
// Palette: steel-sky (#F1F5F9, #CBD5E1, #94A3B8, #475569, #0F172A) + #FFFFFF
// Font: Inter (Regular, Medium, Semi Bold, Bold) only
// Executed in three batched use_figma calls (Call 1: Desktop 1440 frames,
// Call 2: Mobile 390 frames + Interactive States strip, Call 3: Post-screenshot polish).

// =========================================================================
// CALL 1 — Desktop 1440 frames (Home Light, Services, Contact, Home Dark)
// =========================================================================
async function call1_buildDesktopFrames() {
  for (const s of ["Regular", "Medium", "Semi Bold", "Bold"]) {
    await figma.loadFontAsync({ family: "Inter", style: s });
  }
  const page = figma.currentPage;
  page.name = "Bottlebrush Marketing Co";
  for (const child of [...page.children]) child.remove();

  const PAL = { s0: "#F1F5F9", s25: "#CBD5E1", s50: "#94A3B8", s75: "#475569", s100: "#0F172A", white: "#FFFFFF" };
  const hex = h => { const n = parseInt(h.slice(1), 16); return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 }; };
  const solid = (h, opacity = 1) => [{ type: "SOLID", color: hex(h), opacity }];

  function themeTokens(mode) {
    if (mode === "dark") {
      return {
        mode: "dark", bg: PAL.s100, bandBg: PAL.s75, bandOp: 0.24, cardBg: PAL.s75, cardOp: 0.22,
        inputBg: PAL.s75, inputOp: 0.22, ink: PAL.s0, muted: PAL.s25, border: PAL.s75, borderStrong: PAL.s50,
        actionBg: PAL.s75, actionText: PAL.white, secBg: PAL.s100, secText: PAL.s0, secBorder: PAL.s50,
        chipBg: PAL.s75, chipOp: 0.22, chipText: PAL.s0, chipBorder: PAL.s50, chipSelBg: PAL.s75, chipSelText: PAL.white, chipSelBorder: PAL.s0,
        focusRing: PAL.s0, slotBg: PAL.s75, slotOp: 0.4, slotBorder: PAL.s50, footerBg: PAL.s100,
        navIcon: PAL.s0, mark1: PAL.s0, mark2: PAL.s50,
      };
    }
    return {
      mode: "light", bg: PAL.s0, bandBg: PAL.s25, bandOp: 0.35, cardBg: PAL.white, cardOp: 1,
      inputBg: PAL.white, inputOp: 1, ink: PAL.s100, muted: PAL.s75, border: PAL.s25, borderStrong: PAL.s50,
      actionBg: PAL.s75, actionText: PAL.white, secBg: PAL.s0, secText: PAL.s100, secBorder: PAL.s75,
      chipBg: PAL.white, chipOp: 1, chipText: PAL.s100, chipBorder: PAL.s50, chipSelBg: PAL.s75, chipSelText: PAL.white, chipSelBorder: PAL.s75,
      focusRing: PAL.s100, slotBg: PAL.s25, slotOp: 1, slotBorder: PAL.s50, footerBg: PAL.s100,
      navIcon: PAL.s100, mark1: PAL.s100, mark2: PAL.s75,
    };
  }

  function stack(dir, name, o = {}) {
    const f = figma.createAutoLayout(dir, { name });
    f.fills = o.fills ?? [];
    f.itemSpacing = o.gap ?? 0;
    f.paddingTop = o.pt ?? o.py ?? o.p ?? 0;
    f.paddingBottom = o.pb ?? o.py ?? o.p ?? 0;
    f.paddingLeft = o.pl ?? o.px ?? o.p ?? 0;
    f.paddingRight = o.pr ?? o.px ?? o.p ?? 0;
    if (o.align) f.counterAxisAlignItems = o.align;
    if (o.justify) f.primaryAxisAlignItems = o.justify;
    if (o.radius) f.cornerRadius = o.radius;
    if (o.stroke) { f.strokes = solid(o.stroke, o.strokeOp ?? 1); f.strokeWeight = o.strokeW ?? 1; }
    f.clipsContent = o.clip ?? false;
    return f;
  }
  const vStack = (n, o) => stack("VERTICAL", n, o);
  const hStack = (n, o) => stack("HORIZONTAL", n, o);
  const addFillH = (p, c) => { p.appendChild(c); c.layoutSizingHorizontal = "FILL"; return c; };

  function label(str, o = {}) {
    const t = figma.createText();
    t.fontName = { family: "Inter", style: o.weight ?? "Regular" };
    t.fontSize = o.size ?? 15;
    t.lineHeight = { unit: "PIXELS", value: o.lh ?? Math.round((o.size ?? 15) * 1.45) };
    if (o.ls !== undefined) t.letterSpacing = { unit: "PIXELS", value: o.ls };
    t.characters = str;
    t.fills = solid(o.color ?? PAL.s100);
    if (o.underline) t.textDecoration = "UNDERLINE";
    t.textAutoResize = "WIDTH_AND_HEIGHT";
    if (o.name) t.name = o.name;
    return t;
  }

  function para(parent, str, w, o = {}) {
    const t = figma.createText();
    t.fontName = { family: "Inter", style: o.weight ?? "Regular" };
    t.fontSize = o.size ?? 16;
    t.lineHeight = { unit: "PIXELS", value: o.lh ?? Math.round((o.size ?? 16) * 1.55) };
    if (o.ls !== undefined) t.letterSpacing = { unit: "PIXELS", value: o.ls };
    t.characters = str;
    t.fills = solid(o.color ?? PAL.s100);
    if (o.name) t.name = o.name;
    t.resize(w, 20);
    t.textAutoResize = "HEIGHT";
    parent.appendChild(t);
    t.layoutSizingHorizontal = o.fixedWidth ? "FIXED" : "FILL";
    t.layoutSizingVertical = "HUG";
    t.textAutoResize = "HEIGHT";
    return t;
  }

  function divider(parent, color, h = 1) {
    const r = figma.createRectangle();
    r.name = "Rule";
    r.resize(100, h);
    r.fills = solid(color);
    parent.appendChild(r);
    r.layoutSizingHorizontal = "FILL";
    r.layoutSizingVertical = "FIXED";
    return r;
  }

  function svgIcon(name, svg, sz) {
    const s = figma.createNodeFromSvg(svg);
    s.name = name;
    s.resize(sz, sz);
    return s;
  }
  const brandMark = (c1, c2, sz = 18) => svgIcon("Brand Mark",
    `<svg width="${sz}" height="${sz}" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="7" height="16" rx="2" fill="${c1}"/><rect x="11" y="2" width="7" height="7" rx="2" fill="${c2}"/><rect x="11" y="11" width="7" height="7" rx="2" fill="${c1}"/></svg>`, sz);
  const moonIcon = (c, sz = 18) => svgIcon("Icon / Moon",
    `<svg width="${sz}" height="${sz}" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.5 11.8A6.8 6.8 0 0 1 8.2 3.5a6.8 6.8 0 1 0 8.3 8.3Z" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`, sz);
  const sunIcon = (c, sz = 18) => svgIcon("Icon / Sun",
    `<svg width="${sz}" height="${sz}" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="3.5" stroke="${c}" stroke-width="1.6"/><path d="M10 2.5V4.2M10 15.8V17.5M2.5 10H4.2M15.8 10H17.5M4.7 4.7L5.9 5.9M14.1 14.1L15.3 15.3M15.3 4.7L14.1 5.9M5.9 14.1L4.7 15.3" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/></svg>`, sz);

  function primaryBtn(text, T, o = {}) {
    const useSubtle = o.subtleBorder || T.mode === "dark";
    const b = hStack(`Button / ${text}`, {
      fills: solid(T.actionBg), px: o.px ?? 26, py: o.py ?? 13, radius: 6, align: "CENTER", justify: "CENTER",
      stroke: useSubtle ? T.borderStrong : undefined, strokeOp: T.mode === "dark" && !o.subtleBorder ? 0.65 : 1, strokeW: 1,
    });
    b.appendChild(label(text, { size: o.size ?? 15, weight: "Semi Bold", color: T.actionText }));
    return b;
  }

  function secondaryBtn(text, T) {
    const b = hStack(`Secondary Button / ${text}`, {
      fills: solid(T.secBg), px: 22, py: 13, radius: 6, align: "CENTER", justify: "CENTER",
      stroke: T.secBorder, strokeW: 1,
    });
    b.appendChild(label(text, { size: 15, weight: "Medium", color: T.secText }));
    return b;
  }

  function themeToggle(T) {
    const b = hStack("Theme Toggle", {
      fills: solid(T.mode === "dark" ? PAL.s75 : PAL.white, T.mode === "dark" ? 0.28 : 1),
      radius: 6, align: "CENTER", justify: "CENTER", stroke: T.borderStrong, strokeW: 1,
    });
    b.resize(38, 38);
    b.layoutSizingHorizontal = "FIXED";
    b.layoutSizingVertical = "FIXED";
    b.appendChild(T.mode === "dark" ? sunIcon(T.navIcon, 18) : moonIcon(T.navIcon, 18));
    return b;
  }

  function chipBtn(text, T, sel = false) {
    const c = hStack(`Chip / ${text}`, {
      fills: sel ? solid(T.chipSelBg) : solid(T.chipBg, T.chipOp),
      px: 15, py: 11, radius: 6, align: "CENTER", justify: "CENTER",
      stroke: sel ? T.chipSelBorder : T.chipBorder, strokeW: sel && T.mode === "dark" ? 1.5 : 1,
    });
    c.appendChild(label(text, { size: 14, weight: sel ? "Semi Bold" : "Medium", color: sel ? T.chipSelText : T.chipText }));
    return c;
  }

  function addInputBox(parent, text, T, o = {}) {
    const isFoc = o.state === "focus";
    const isFill = o.state === "filled";
    const ml = o.multiline ?? false;
    const w = o.width ?? 320;
    const box = vStack(o.name ?? "Input", {
      fills: solid(T.inputBg, T.inputOp), px: 14, py: 12, radius: 6,
      stroke: isFoc ? T.focusRing : T.borderStrong, strokeW: isFoc ? 2 : 1,
    });
    box.resize(w, ml ? 104 : 46);
    parent.appendChild(box);
    box.layoutSizingHorizontal = o.fill ? "FILL" : "FIXED";
    box.layoutSizingVertical = "FIXED";
    if (ml) {
      para(box, text, w - 28, { size: 15, lh: 22, color: isFill ? T.ink : T.muted });
    } else {
      box.primaryAxisAlignItems = "CENTER";
      box.appendChild(label(text, { size: 15, lh: 22, color: isFill || isFoc ? T.ink : T.muted }));
    }
    return box;
  }

  function buildNav(parent, T, active) {
    const outer = vStack("Header", { fills: solid(T.bg) });
    addFillH(parent, outer);
    const row = hStack("Nav Container", { px: 80, py: 18, align: "CENTER", justify: "SPACE_BETWEEN" });
    addFillH(outer, row);
    const brand = hStack("Brand", { gap: 10, align: "CENTER" });
    brand.appendChild(brandMark(T.mark1, T.mark2, 18));
    brand.appendChild(label("Bottlebrush Marketing Co", { size: 16, weight: "Semi Bold", color: T.ink, ls: -0.2 }));
    row.appendChild(brand);
    const right = hStack("Nav Actions", { gap: 28, align: "CENTER" });
    for (const [k, txt] of [["services", "Services"], ["how", "How we work"], ["contact", "Contact"]]) {
      right.appendChild(label(txt, { size: 15, weight: active === k ? "Semi Bold" : "Medium", color: T.ink, underline: active === k }));
    }
    right.appendChild(primaryBtn("Book a call", T, { px: 20, py: 10, size: 14 }));
    right.appendChild(themeToggle(T));
    row.appendChild(right);
    divider(outer, T.border, 1);
  }

  function buildFooter(parent, T) {
    const wrap = vStack("Footer", { fills: solid(T.footerBg) });
    addFillH(parent, wrap);
    if (T.mode === "dark") divider(wrap, T.border, 1);
    const inner = hStack("Footer Inner", { px: 80, py: 48, align: "CENTER", justify: "SPACE_BETWEEN" });
    addFillH(wrap, inner);
    const left = vStack("Footer Brand", { gap: 8 });
    left.appendChild(label("Bottlebrush Marketing Co", { size: 16, weight: "Semi Bold", color: PAL.s0 }));
    left.appendChild(label("Plain-spoken marketing strategy, websites, and campaigns for local businesses.", { size: 14, color: PAL.s25 }));
    inner.appendChild(left);
    const right = hStack("Footer Links", { gap: 28, align: "CENTER" });
    for (const txt of ["Home", "Services", "Contact", "Book a call"]) {
      right.appendChild(label(txt, { size: 14, weight: "Medium", color: PAL.s0 }));
    }
    inner.appendChild(right);
  }

  const imageSlots = [];
  function imgSlot(name, w, h, T, screenLabel) {
    const slot = figma.createFrame();
    slot.name = name;
    slot.resize(w, h);
    slot.cornerRadius = 8;
    slot.fills = solid(T.slotBg, T.slotOp);
    slot.strokes = solid(T.slotBorder, 0.7);
    slot.strokeWeight = 1;
    slot.clipsContent = true;
    imageSlots.push({ id: slot.id, name, screen: screenLabel, width: w, height: h });
    return slot;
  }

  function buildHome(x, mode, title) {
    const T = themeTokens(mode);
    const scr = vStack(title, { fills: solid(T.bg) });
    scr.x = x; scr.y = 0; scr.resize(1440, 100);
    scr.layoutSizingHorizontal = "FIXED"; scr.layoutSizingVertical = "HUG";
    page.appendChild(scr);

    buildNav(scr, T, "home");

    const hero = hStack("Hero", { px: 80, pt: 56, pb: 64, gap: 56, align: "CENTER" });
    addFillH(scr, hero);
    const copy = vStack("Hero Copy", { gap: 22 });
    copy.resize(560, 100); hero.appendChild(copy);
    copy.layoutSizingHorizontal = "FIXED"; copy.layoutSizingVertical = "HUG";
    para(copy, "Marketing that makes sense, and brings the right people to your door.", 560,
      { size: 46, lh: 54, weight: "Bold", color: T.ink, ls: -1.1, name: "H1" });
    para(copy, "We work alongside local businesses to clarify what you offer, tidy up how you show up online, and run steady campaigns you can actually follow.", 540,
      { size: 18, lh: 28, color: T.muted, name: "Hero Lead" });
    const ctas = hStack("Hero Actions", { gap: 16, pt: 6, align: "CENTER" });
    ctas.appendChild(primaryBtn("Book a call", T));
    ctas.appendChild(secondaryBtn("See how we help", T));
    copy.appendChild(ctas);

    const slot = imgSlot("img-hero", 664, 430, T, title);
    hero.appendChild(slot); slot.layoutSizingHorizontal = "FIXED"; slot.layoutSizingVertical = "FIXED";

    divider(scr, T.border, 1);

    const svc = vStack("Services Section", { px: 80, py: 72, gap: 40 });
    addFillH(scr, svc);
    const svcHead = vStack("Services Header", { gap: 12 });
    svcHead.resize(680, 100); svc.appendChild(svcHead);
    svcHead.layoutSizingHorizontal = "FIXED"; svcHead.layoutSizingVertical = "HUG";
    para(svcHead, "Where we focus our work", 680, { size: 32, lh: 40, weight: "Semi Bold", color: T.ink, ls: -0.5 });
    para(svcHead, "Three practical areas that cover how people find your business, understand what you do, and decide to get in touch.", 640, { size: 16, lh: 26, color: T.muted });

    const svcGrid = hStack("Services Columns", { gap: 44, align: "MIN" });
    addFillH(svc, svcGrid);
    const services = [
      ["Strategy and planning", "We look at who your best customers are, how they currently search for you, and which channels deserve your time first. You leave with a plain-English plan for the quarter ahead.", "Plan your priorities", mode === "dark" ? PAL.s25 : T.actionBg],
      ["Websites and landing pages", "Clear structure, direct writing, and fast pages built around real enquiries. We strip out clutter so visitors immediately see what you do and how to reach you.", "Review your site", T.borderStrong],
      ["Campaigns and content", "Search ads, local visibility, and regular updates written in your own voice. Every campaign is tracked plainly so you know which work brings genuine leads.", "Read about campaigns", T.borderStrong],
    ];
    for (const [st, sb, sl, rc] of services) {
      const col = vStack(`Service / ${st}`, { gap: 16 });
      col.resize(397, 100); svcGrid.appendChild(col);
      col.layoutSizingHorizontal = "FILL"; col.layoutSizingVertical = "HUG";
      divider(col, rc, 2);
      para(col, st, 397, { size: 20, lh: 28, weight: "Semi Bold", color: T.ink });
      para(col, sb, 397, { size: 16, lh: 26, color: T.muted });
      col.appendChild(label(sl, { size: 15, weight: "Semi Bold", color: T.ink, underline: true }));
    }

    const howBand = vStack("How We Work Band", { fills: solid(T.bandBg, T.bandOp), px: 80, py: 68, gap: 36 });
    addFillH(scr, howBand);
    para(howBand, "How we work", 680, { size: 32, lh: 40, weight: "Semi Bold", color: T.ink, ls: -0.5 });
    const howRow = hStack("How We Work Steps", { gap: 48, align: "MIN" });
    addFillH(howBand, howRow);
    for (const [st, sb] of [
      ["A clear first conversation", "We listen to how your business wins work today, what has felt messy or unclear, and what kind of enquiries you want more of."],
      ["A written plan in plain English", "Before anything goes live, we lay out the priorities, the pages or campaigns we will build, and what we will measure together."],
      ["Steady delivery and open reporting", "We build, launch, and share short written check-ins that explain what changed, what people responded to, and what comes next."],
    ]) {
      const col = vStack(`Step / ${st}`, { gap: 10 });
      col.resize(394, 100); howRow.appendChild(col);
      col.layoutSizingHorizontal = "FILL"; col.layoutSizingVertical = "HUG";
      para(col, st, 394, { size: 19, lh: 26, weight: "Semi Bold", color: T.ink });
      para(col, sb, 394, { size: 16, lh: 25, color: T.muted });
    }

    const who = hStack("Who We Help", { px: 80, py: 72, gap: 64, align: "MIN" });
    addFillH(scr, who);
    const wL = vStack("Who Heading", { gap: 12 });
    wL.resize(460, 100); who.appendChild(wL);
    wL.layoutSizingHorizontal = "FIXED"; wL.layoutSizingVertical = "HUG";
    para(wL, "Built for local owners who want straight answers", 460, { size: 32, lh: 40, weight: "Semi Bold", color: T.ink, ls: -0.5 });
    const wR = vStack("Who Prose", { gap: 20 });
    wR.resize(756, 100); who.appendChild(wR);
    wR.layoutSizingHorizontal = "FILL"; wR.layoutSizingVertical = "HUG";
    para(wR, "Bottlebrush Marketing Co works with independent trades, clinics, studios, and local service businesses that have outgrown word of mouth alone but do not want agency jargon or locked-in guesswork.", 756, { size: 17, lh: 28, color: T.ink });
    para(wR, "You talk directly with the people planning your campaigns and writing your pages. Everything we build stays in your own accounts, and every decision is explained before it is made.", 756, { size: 16, lh: 26, color: T.muted });
    const wCta = hStack("Who CTA", { pt: 6 });
    wCta.appendChild(primaryBtn("Book a call", T));
    wR.appendChild(wCta);

    buildFooter(scr, T);
    return scr;
  }

  function buildServices(x) {
    const T = themeTokens("light");
    const title = "Services — Desktop 1440";
    const scr = vStack(title, { fills: solid(T.bg) });
    scr.x = x; scr.y = 0; scr.resize(1440, 100);
    scr.layoutSizingHorizontal = "FIXED"; scr.layoutSizingVertical = "HUG";
    page.appendChild(scr);

    buildNav(scr, T, "services");

    const hero = hStack("Service Hero", { px: 80, pt: 52, pb: 60, gap: 56, align: "CENTER" });
    addFillH(scr, hero);
    const left = vStack("Service Hero Copy", { gap: 20 });
    left.resize(560, 100); hero.appendChild(left);
    left.layoutSizingHorizontal = "FIXED"; left.layoutSizingVertical = "HUG";
    left.appendChild(label("Services  /  Campaigns and content", { size: 14, weight: "Medium", color: T.muted }));
    para(left, "Campaigns and content that keep steady enquiries coming in", 560, { size: 42, lh: 50, weight: "Bold", color: T.ink, ls: -0.9, name: "H1" });
    para(left, "Consistent visibility works better than short bursts of ad spend. We write, set up, and manage local campaigns in plain language so your ideal customers understand what you do before they reach out.", 540, { size: 17, lh: 27, color: T.muted });
    const ctas = hStack("Service Actions", { pt: 6 });
    ctas.appendChild(primaryBtn("Enquire about campaigns", T));
    left.appendChild(ctas);

    const slot = imgSlot("img-hero", 664, 400, T, title);
    hero.appendChild(slot); slot.layoutSizingHorizontal = "FIXED"; slot.layoutSizingVertical = "FIXED";

    divider(scr, T.border, 1);

    const inc = hStack("What Is Included", { px: 80, py: 68, gap: 64, align: "MIN" });
    addFillH(scr, inc);
    const iL = vStack("Included Intro", { gap: 14 });
    iL.resize(400, 100); inc.appendChild(iL);
    iL.layoutSizingHorizontal = "FIXED"; iL.layoutSizingVertical = "HUG";
    para(iL, "What is included", 400, { size: 32, lh: 40, weight: "Semi Bold", color: T.ink, ls: -0.5 });
    para(iL, "Every campaign and piece of writing stays inside accounts you own, with clear notes explaining what was built and why.", 400, { size: 16, lh: 26, color: T.muted });

    const iR = vStack("Included List", { gap: 24 });
    iR.resize(816, 100); inc.appendChild(iR);
    iR.layoutSizingHorizontal = "FILL"; iR.layoutSizingVertical = "HUG";
    const items = [
      ["Local search and profile visibility", "Keeping your core service pages and local listings accurate, clear, and matched to the terms nearby customers actually type."],
      ["Focused search and social campaigns", "Structured ad campaigns built around the specific services and suburbs you want more work from, avoiding broad wasted reach."],
      ["Written articles, guides, and updates", "Straightforward explanations, service pages, and seasonal updates written in your own tone rather than agency filler."],
      ["Plain-English review notes", "Regular written check-ins covering what ran, which enquiries came through, and the small refinements planned next."],
    ];
    for (let i = 0; i < items.length; i++) {
      const row = vStack(`Included / ${items[i][0]}`, { gap: 8, pb: i < items.length - 1 ? 24 : 0 });
      addFillH(iR, row);
      para(row, items[i][0], 816, { size: 19, lh: 26, weight: "Semi Bold", color: T.ink });
      para(row, items[i][1], 816, { size: 16, lh: 25, color: T.muted });
      if (i < items.length - 1) divider(iR, T.border, 1);
    }

    const startBand = vStack("How A Project Starts", { fills: solid(T.bandBg, T.bandOp), px: 80, py: 68, gap: 36 });
    addFillH(scr, startBand);
    para(startBand, "How a project starts", 680, { size: 32, lh: 40, weight: "Semi Bold", color: T.ink, ls: -0.5 });
    const sCols = hStack("Start Steps", { gap: 48, align: "MIN" });
    addFillH(startBand, sCols);
    for (const [st, sd] of [
      ["Review what is already working", "We read through your existing site, listings, and any earlier campaigns so we keep what already earns enquiries."],
      ["Agree a sensible first scope", "We match the channels, topics, and pace to the work your team actually wants to take on over the next few months."],
      ["Launch and refine from real leads", "Once campaigns go live, we adjust wording and targeting based on the real enquiries landing in your inbox."],
    ]) {
      const col = vStack(`Start / ${st}`, { gap: 10 });
      col.resize(394, 100); sCols.appendChild(col);
      col.layoutSizingHorizontal = "FILL"; col.layoutSizingVertical = "HUG";
      para(col, st, 394, { size: 19, lh: 26, weight: "Semi Bold", color: T.ink });
      para(col, sd, 394, { size: 16, lh: 25, color: T.muted });
    }

    const ctaWrap = vStack("Service Enquiry Wrap", { px: 80, py: 64 });
    addFillH(scr, ctaWrap);
    const ctaPanel = hStack("Service Enquiry Panel", { fills: solid(PAL.s100), px: 52, py: 44, radius: 8, align: "CENTER", justify: "SPACE_BETWEEN", gap: 40 });
    addFillH(ctaWrap, ctaPanel);
    const ctaCopy = vStack("CTA Copy", { gap: 10 });
    ctaCopy.resize(740, 100); ctaPanel.appendChild(ctaCopy);
    ctaCopy.layoutSizingHorizontal = "FIXED"; ctaCopy.layoutSizingVertical = "HUG";
    para(ctaCopy, "Want to talk through your current campaigns?", 740, { size: 28, lh: 36, weight: "Semi Bold", color: PAL.s0, ls: -0.4 });
    para(ctaCopy, "Share a quick note about your business and what you want help with, and we will come back by email with practical next steps.", 700, { size: 16, lh: 25, color: PAL.s25 });
    ctaPanel.appendChild(primaryBtn("Start an enquiry", themeTokens("dark"), { subtleBorder: true }));

    buildFooter(scr, T);
    return scr;
  }

  function buildContact(x) {
    const T = themeTokens("light");
    const title = "Contact — Desktop 1440";
    const scr = vStack(title, { fills: solid(T.bg) });
    scr.x = x; scr.y = 0; scr.resize(1440, 100);
    scr.layoutSizingHorizontal = "FIXED"; scr.layoutSizingVertical = "HUG";
    page.appendChild(scr);

    buildNav(scr, T, "contact");

    const body = hStack("Contact Content", { px: 80, pt: 60, pb: 80, gap: 72, align: "MIN" });
    addFillH(scr, body);

    const left = vStack("Contact Intro", { gap: 22 });
    left.resize(460, 100); body.appendChild(left);
    left.layoutSizingHorizontal = "FIXED"; left.layoutSizingVertical = "HUG";
    para(left, "Start a plain conversation", 460, { size: 42, lh: 50, weight: "Bold", color: T.ink, ls: -0.9, name: "H1" });
    para(left, "Whether you need a fresh plan, a clearer website, or steady campaign support, tell us where things stand right now. There is no sales pitch and no pressure to commit.", 440, { size: 17, lh: 28, color: T.muted });
    divider(left, T.border, 1);
    const note = vStack("How We Reply", { gap: 10 });
    addFillH(left, note);
    para(note, "How we reply", 440, { size: 18, lh: 26, weight: "Semi Bold", color: T.ink });
    para(note, "Every enquiry goes straight to the people who plan and run the work. We read through what you share and reply by email with honest thoughts on whether we are the right fit.", 440, { size: 15, lh: 24, color: T.muted });

    const form = vStack("Enquiry Form Card", { fills: solid(T.cardBg), p: 40, gap: 24, radius: 8, stroke: T.border, strokeW: 1 });
    form.resize(748, 100); body.appendChild(form);
    form.layoutSizingHorizontal = "FILL"; form.layoutSizingVertical = "HUG";

    const f1 = vStack("Field / Business Type", { gap: 10 }); addFillH(form, f1);
    f1.appendChild(label("Business type", { size: 14, weight: "Semi Bold", color: T.ink }));
    const r1a = hStack("Row 1", { gap: 10 });
    r1a.appendChild(chipBtn("Local trade", T, true)); r1a.appendChild(chipBtn("Clinic or practice", T)); r1a.appendChild(chipBtn("Retail or hospitality", T));
    f1.appendChild(r1a);
    const r1b = hStack("Row 2", { gap: 10 });
    r1b.appendChild(chipBtn("Professional service", T)); r1b.appendChild(chipBtn("Other", T));
    f1.appendChild(r1b);

    const f2 = vStack("Field / Help Needed", { gap: 10 }); addFillH(form, f2);
    const f2H = hStack("Label Row", { gap: 10, align: "CENTER" });
    f2H.appendChild(label("What do you need help with?", { size: 14, weight: "Semi Bold", color: T.ink }));
    f2H.appendChild(label("Choose one or more", { size: 13, color: T.muted }));
    f2.appendChild(f2H);
    const r2 = hStack("Help Chips", { gap: 10 });
    r2.appendChild(chipBtn("Strategy", T, true)); r2.appendChild(chipBtn("Website", T)); r2.appendChild(chipBtn("Campaigns", T, true)); r2.appendChild(chipBtn("Content", T));
    f2.appendChild(r2);

    const f3 = vStack("Field / Budget", { gap: 10 }); addFillH(form, f3);
    f3.appendChild(label("Where are you at with budget?", { size: 14, weight: "Semi Bold", color: T.ink }));
    const r3 = hStack("Budget Chips", { gap: 10 });
    r3.appendChild(chipBtn("Not sure yet", T, true)); r3.appendChild(chipBtn("Starting small", T)); r3.appendChild(chipBtn("Monthly support", T)); r3.appendChild(chipBtn("Full project", T));
    f3.appendChild(r3);

    const f4 = vStack("Field / Note", { gap: 8 }); addFillH(form, f4);
    f4.appendChild(label("Short note", { size: 14, weight: "Semi Bold", color: T.ink }));
    addInputBox(f4, "A few lines about what your business does and what you would like marketing to achieve.", T, { multiline: true, width: 668, fill: true });

    const f5 = hStack("Field / Name & Email", { gap: 16 }); addFillH(form, f5);
    const cN = vStack("Name", { gap: 8 }); cN.resize(326, 100); f5.appendChild(cN); cN.layoutSizingHorizontal = "FILL"; cN.layoutSizingVertical = "HUG";
    cN.appendChild(label("Your name", { size: 14, weight: "Semi Bold", color: T.ink }));
    addInputBox(cN, "Enter your name", T, { width: 326, fill: true, state: "default" });
    const cE = vStack("Email", { gap: 8 }); cE.resize(326, 100); f5.appendChild(cE); cE.layoutSizingHorizontal = "FILL"; cE.layoutSizingVertical = "HUG";
    cE.appendChild(label("Email address", { size: 14, weight: "Semi Bold", color: T.ink }));
    addInputBox(cE, "Enter your email address", T, { width: 326, fill: true, state: "focus" });

    const f6 = vStack("Field / Business Name", { gap: 8 }); addFillH(form, f6);
    f6.appendChild(label("Business name (optional)", { size: 14, weight: "Semi Bold", color: T.ink }));
    addInputBox(f6, "Your business name", T, { width: 668, fill: true });

    const sRow = hStack("Submit Row", { pt: 4, align: "CENTER", justify: "SPACE_BETWEEN" }); addFillH(form, sRow);
    sRow.appendChild(primaryBtn("Send enquiry", T));
    sRow.appendChild(label("We reply by email only.", { size: 14, color: T.muted }));

    buildFooter(scr, T);
    return scr;
  }

  const f1 = buildHome(0, "light", "Home — Desktop 1440");
  const f2 = buildServices(1540);
  const f3 = buildContact(3080);
  const f4 = buildHome(4620, "dark", "Home — Desktop 1440 (Dark)");

  return {
    pageId: page.id,
    pageName: page.name,
    frames: [f1, f2, f3, f4].map(f => ({ id: f.id, name: f.name, x: Math.round(f.x), y: Math.round(f.y), width: Math.round(f.width), height: Math.round(f.height) })),
    imageSlots,
    maxBottom: Math.max(f1.height, f2.height, f3.height, f4.height),
  };
}

// =========================================================================
// CALL 2 — Mobile 390 frames (Home, Enquiry, Confirmation) + Interactive States
// =========================================================================
async function call2_buildMobileAndStates() {
  for (const s of ["Regular", "Medium", "Semi Bold", "Bold"]) {
    await figma.loadFontAsync({ family: "Inter", style: s });
  }
  const page = figma.currentPage;
  const row2Y = 2220;

  const PAL = { s0: "#F1F5F9", s25: "#CBD5E1", s50: "#94A3B8", s75: "#475569", s100: "#0F172A", white: "#FFFFFF" };
  const hex = h => { const n = parseInt(h.slice(1), 16); return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 }; };
  const solid = (h, opacity = 1) => [{ type: "SOLID", color: hex(h), opacity }];

  function themeTokens(mode) {
    if (mode === "dark") {
      return {
        mode: "dark", bg: PAL.s100, bandBg: PAL.s75, bandOp: 0.24, cardBg: PAL.s75, cardOp: 0.22,
        inputBg: PAL.s75, inputOp: 0.22, ink: PAL.s0, muted: PAL.s25, border: PAL.s75, borderStrong: PAL.s50,
        actionBg: PAL.s75, actionText: PAL.white, actionHoverBg: PAL.s50, actionHoverText: PAL.s100,
        secBg: PAL.s100, secText: PAL.s0, secBorder: PAL.s50, secHoverBg: PAL.s75, secHoverOp: 0.42,
        chipBg: PAL.s75, chipOp: 0.22, chipText: PAL.s0, chipBorder: PAL.s50, chipHoverOp: 0.5,
        chipSelBg: PAL.s75, chipSelText: PAL.white, chipSelBorder: PAL.s0,
        focusRing: PAL.s0, slotBg: PAL.s75, slotOp: 0.4, slotBorder: PAL.s50, footerBg: PAL.s100,
        navIcon: PAL.s0, mark1: PAL.s0, mark2: PAL.s50,
      };
    }
    return {
      mode: "light", bg: PAL.s0, bandBg: PAL.s25, bandOp: 0.35, cardBg: PAL.white, cardOp: 1,
      inputBg: PAL.white, inputOp: 1, ink: PAL.s100, muted: PAL.s75, border: PAL.s25, borderStrong: PAL.s50,
      actionBg: PAL.s75, actionText: PAL.white, actionHoverBg: PAL.s100, actionHoverText: PAL.white,
      secBg: PAL.s0, secText: PAL.s100, secBorder: PAL.s75, secHoverBg: PAL.s25, secHoverOp: 0.65,
      chipBg: PAL.white, chipOp: 1, chipText: PAL.s100, chipBorder: PAL.s50, chipHoverOp: 0.55,
      chipSelBg: PAL.s75, chipSelText: PAL.white, chipSelBorder: PAL.s75,
      focusRing: PAL.s100, slotBg: PAL.s25, slotOp: 1, slotBorder: PAL.s50, footerBg: PAL.s100,
      navIcon: PAL.s100, mark1: PAL.s100, mark2: PAL.s75,
    };
  }

  function stack(dir, name, o = {}) {
    const f = figma.createAutoLayout(dir, { name });
    f.fills = o.fills ?? [];
    f.itemSpacing = o.gap ?? 0;
    f.paddingTop = o.pt ?? o.py ?? o.p ?? 0;
    f.paddingBottom = o.pb ?? o.py ?? o.p ?? 0;
    f.paddingLeft = o.pl ?? o.px ?? o.p ?? 0;
    f.paddingRight = o.pr ?? o.px ?? o.p ?? 0;
    if (o.align) f.counterAxisAlignItems = o.align;
    if (o.justify) f.primaryAxisAlignItems = o.justify;
    if (o.radius) f.cornerRadius = o.radius;
    if (o.stroke) { f.strokes = solid(o.stroke, o.strokeOp ?? 1); f.strokeWeight = o.strokeW ?? 1; }
    f.clipsContent = o.clip ?? false;
    return f;
  }
  const vStack = (n, o) => stack("VERTICAL", n, o);
  const hStack = (n, o) => stack("HORIZONTAL", n, o);
  const addFillH = (p, c) => { p.appendChild(c); c.layoutSizingHorizontal = "FILL"; return c; };

  function label(str, o = {}) {
    const t = figma.createText();
    t.fontName = { family: "Inter", style: o.weight ?? "Regular" };
    t.fontSize = o.size ?? 15;
    t.lineHeight = { unit: "PIXELS", value: o.lh ?? Math.round((o.size ?? 15) * 1.45) };
    if (o.ls !== undefined) t.letterSpacing = { unit: "PIXELS", value: o.ls };
    t.characters = str;
    t.fills = solid(o.color ?? PAL.s100);
    if (o.underline) t.textDecoration = "UNDERLINE";
    t.textAutoResize = "WIDTH_AND_HEIGHT";
    if (o.name) t.name = o.name;
    return t;
  }

  function para(parent, str, w, o = {}) {
    const t = figma.createText();
    t.fontName = { family: "Inter", style: o.weight ?? "Regular" };
    t.fontSize = o.size ?? 16;
    t.lineHeight = { unit: "PIXELS", value: o.lh ?? Math.round((o.size ?? 16) * 1.5) };
    if (o.ls !== undefined) t.letterSpacing = { unit: "PIXELS", value: o.ls };
    t.characters = str;
    t.fills = solid(o.color ?? PAL.s100);
    if (o.name) t.name = o.name;
    t.resize(w, 20);
    t.textAutoResize = "HEIGHT";
    parent.appendChild(t);
    t.layoutSizingHorizontal = o.fixedWidth ? "FIXED" : "FILL";
    t.layoutSizingVertical = "HUG";
    t.textAutoResize = "HEIGHT";
    return t;
  }

  function divider(parent, color, h = 1) {
    const r = figma.createRectangle();
    r.name = "Rule";
    r.resize(100, h);
    r.fills = solid(color);
    parent.appendChild(r);
    r.layoutSizingHorizontal = "FILL";
    r.layoutSizingVertical = "FIXED";
    return r;
  }

  function svgIcon(name, svg, sz) {
    const s = figma.createNodeFromSvg(svg);
    s.name = name;
    s.resize(sz, sz);
    return s;
  }
  const brandMark = (c1, c2, sz = 16) => svgIcon("Brand Mark",
    `<svg width="${sz}" height="${sz}" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="7" height="16" rx="2" fill="${c1}"/><rect x="11" y="2" width="7" height="7" rx="2" fill="${c2}"/><rect x="11" y="11" width="7" height="7" rx="2" fill="${c1}"/></svg>`, sz);
  const moonIcon = (c, sz = 18) => svgIcon("Icon / Moon",
    `<svg width="${sz}" height="${sz}" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.5 11.8A6.8 6.8 0 0 1 8.2 3.5a6.8 6.8 0 1 0 8.3 8.3Z" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`, sz);
  const sunIcon = (c, sz = 18) => svgIcon("Icon / Sun",
    `<svg width="${sz}" height="${sz}" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="3.5" stroke="${c}" stroke-width="1.6"/><path d="M10 2.5V4.2M10 15.8V17.5M2.5 10H4.2M15.8 10H17.5M4.7 4.7L5.9 5.9M14.1 14.1L15.3 15.3M15.3 4.7L14.1 5.9M5.9 14.1L4.7 15.3" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/></svg>`, sz);
  const menuIcon = (c, sz = 18) => svgIcon("Icon / Menu",
    `<svg width="${sz}" height="${sz}" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6H17M3 10H17M3 14H17" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/></svg>`, sz);
  const checkCircleIcon = (c, sz = 38) => svgIcon("Icon / Confirmed",
    `<svg width="${sz}" height="${sz}" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="18" cy="18" r="15" stroke="${c}" stroke-width="2"/><path d="M12 18.5L16 22.5L24.5 14" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`, sz);

  function primaryBtn(text, T, o = {}) {
    const st = o.state ?? "default";
    const isH = st === "hover";
    const isF = st === "focus";
    const b = hStack(`Button / ${text}`, {
      fills: solid(isH ? T.actionHoverBg : T.actionBg), px: o.px ?? 22, py: o.py ?? 13, radius: 6, align: "CENTER", justify: "CENTER",
      stroke: isF ? T.focusRing : (!isH && T.mode === "dark" ? PAL.s50 : undefined),
      strokeOp: !isF && !isH && T.mode === "dark" ? 0.65 : 1,
      strokeW: isF ? 2.5 : 1,
    });
    if (isF) b.strokeAlign = "OUTSIDE";
    if (isH) b.effects = [{ type: "DROP_SHADOW", color: { r: 0.06, g: 0.09, b: 0.16, a: 0.22 }, offset: { x: 0, y: 4 }, radius: 10, spread: 0, visible: true, blendMode: "NORMAL" }];
    b.appendChild(label(text, { size: o.size ?? 15, weight: "Semi Bold", color: isH ? T.actionHoverText : T.actionText }));
    return b;
  }

  function secondaryBtn(text, T, o = {}) {
    const st = o.state ?? "default";
    const isH = st === "hover";
    const isF = st === "focus";
    const b = hStack(`Secondary Button / ${text}`, {
      fills: isH ? solid(T.secHoverBg, T.secHoverOp) : solid(T.secBg), px: o.px ?? 20, py: o.py ?? 12, radius: 6, align: "CENTER", justify: "CENTER",
      stroke: isF ? T.focusRing : T.secBorder, strokeW: isF ? 2.5 : 1,
    });
    if (isF) b.strokeAlign = "OUTSIDE";
    b.appendChild(label(text, { size: o.size ?? 14, weight: "Medium", color: T.secText }));
    return b;
  }

  function themeToggle(T, o = {}) {
    const st = o.state ?? "default";
    const isH = st === "hover";
    const isF = st === "focus";
    const sz = o.size ?? 36;
    const b = hStack("Theme Toggle", {
      fills: isH
        ? solid(T.mode === "dark" ? PAL.s75 : PAL.s25, T.mode === "dark" ? 0.55 : 0.6)
        : solid(T.mode === "dark" ? PAL.s75 : PAL.white, T.mode === "dark" ? 0.28 : 1),
      radius: 6, align: "CENTER", justify: "CENTER", stroke: isF ? T.focusRing : T.borderStrong, strokeW: isF ? 2 : 1,
    });
    b.resize(sz, sz); b.layoutSizingHorizontal = "FIXED"; b.layoutSizingVertical = "FIXED";
    if (isF) b.strokeAlign = "OUTSIDE";
    b.appendChild(T.mode === "dark" ? sunIcon(T.navIcon, 18) : moonIcon(T.navIcon, 18));
    return b;
  }

  function chipBtn(text, T, o = {}) {
    const st = o.state ?? "default";
    const isSel = st === "selected";
    const isH = st === "hover";
    const isF = st === "focus";
    let fills = solid(T.chipBg, T.chipOp);
    let stroke = T.chipBorder;
    let strokeW = 1;
    let color = T.chipText;
    if (isSel) {
      fills = solid(T.chipSelBg); stroke = T.chipSelBorder; strokeW = T.mode === "dark" ? 1.5 : 1; color = T.chipSelText;
    } else if (isH) {
      fills = solid(T.mode === "dark" ? PAL.s75 : PAL.s25, T.chipHoverOp);
      stroke = T.mode === "dark" ? PAL.s25 : PAL.s75;
      color = T.ink;
    } else if (isF) {
      stroke = T.focusRing; strokeW = 2;
    }
    const c = hStack(`Chip / ${text}`, {
      fills, px: o.px ?? 14, py: o.py ?? 10, radius: 6, align: "CENTER", justify: "CENTER", stroke, strokeW,
    });
    if (isF) c.strokeAlign = "OUTSIDE";
    c.appendChild(label(text, { size: 14, weight: isSel ? "Semi Bold" : "Medium", color }));
    return c;
  }

  function addInputBox(parent, text, T, o = {}) {
    const isF = o.state === "focus";
    const isFill = o.state === "filled";
    const ml = o.multiline ?? false;
    const w = o.width ?? 350;
    const box = vStack(o.name ?? "Input", {
      fills: solid(T.inputBg, T.inputOp), px: 14, py: 12, radius: 6,
      stroke: isF ? T.focusRing : T.borderStrong, strokeW: isF ? 2 : 1,
    });
    box.resize(w, ml ? 104 : 46);
    parent.appendChild(box);
    box.layoutSizingHorizontal = o.fill ? "FILL" : "FIXED";
    box.layoutSizingVertical = "FIXED";
    if (ml) {
      para(box, text, w - 28, { size: 15, lh: 22, color: isFill ? T.ink : T.muted });
    } else {
      box.primaryAxisAlignItems = "CENTER";
      box.appendChild(label(text, { size: 15, lh: 22, color: isFill || isF ? T.ink : T.muted }));
    }
    return box;
  }

  function buildMobileNav(parent, T) {
    const outer = vStack("Mobile Header", { fills: solid(T.bg) });
    addFillH(parent, outer);
    const row = hStack("Mobile Nav Row", { px: 20, py: 14, align: "CENTER", justify: "SPACE_BETWEEN" });
    addFillH(outer, row);
    const brand = hStack("Brand", { gap: 8, align: "CENTER" });
    brand.appendChild(brandMark(T.mark1, T.mark2, 16));
    brand.appendChild(label("Bottlebrush Marketing Co", { size: 15, weight: "Semi Bold", color: T.ink, ls: -0.2 }));
    row.appendChild(brand);
    const ctrls = hStack("Nav Controls", { gap: 8, align: "CENTER" });
    ctrls.appendChild(themeToggle(T, { size: 36 }));
    const menu = hStack("Menu Button", { fills: solid(PAL.white), radius: 6, align: "CENTER", justify: "CENTER", stroke: T.borderStrong, strokeW: 1 });
    menu.resize(36, 36); menu.layoutSizingHorizontal = "FIXED"; menu.layoutSizingVertical = "FIXED";
    menu.appendChild(menuIcon(T.navIcon, 18));
    ctrls.appendChild(menu);
    row.appendChild(ctrls);
    divider(outer, T.border, 1);
  }

  function buildMobileFooter(parent, T) {
    const wrap = vStack("Mobile Footer", { fills: solid(T.footerBg), px: 20, py: 32, gap: 14 });
    addFillH(parent, wrap);
    wrap.appendChild(label("Bottlebrush Marketing Co", { size: 15, weight: "Semi Bold", color: PAL.s0 }));
    para(wrap, "Plain-spoken marketing strategy, websites, and campaigns for local businesses.", 350, { size: 14, lh: 21, color: PAL.s25 });
    const links = hStack("Footer Links", { gap: 20, align: "CENTER" });
    for (const txt of ["Home", "Services", "Contact"]) links.appendChild(label(txt, { size: 14, weight: "Medium", color: PAL.s0 }));
    wrap.appendChild(links);
  }

  const imageSlots = [];
  function buildHomeMobile(x, y) {
    const T = themeTokens("light");
    const title = "Home — Mobile 390";
    const scr = vStack(title, { fills: solid(T.bg) });
    scr.x = x; scr.y = y; scr.resize(390, 100);
    scr.layoutSizingHorizontal = "FIXED"; scr.layoutSizingVertical = "HUG";
    page.appendChild(scr);

    buildMobileNav(scr, T);

    const hero = vStack("Mobile Hero", { px: 20, pt: 20, pb: 32, gap: 18 });
    addFillH(scr, hero);
    const slot = figma.createFrame();
    slot.name = "img-hero"; slot.resize(350, 216); slot.cornerRadius = 8;
    slot.fills = solid(T.slotBg, T.slotOp); slot.strokes = solid(T.slotBorder, 0.7); slot.strokeWeight = 1; slot.clipsContent = true;
    hero.appendChild(slot); slot.layoutSizingHorizontal = "FILL"; slot.layoutSizingVertical = "FIXED";
    imageSlots.push({ id: slot.id, name: "img-hero", screen: title, width: 350, height: 216 });

    para(hero, "Marketing that makes sense, and brings the right people to your door.", 350, { size: 30, lh: 37, weight: "Bold", color: T.ink, ls: -0.6, name: "H1" });
    para(hero, "We help local businesses clarify what they offer and run steady campaigns they can actually follow.", 350, { size: 16, lh: 24, color: T.muted });
    addFillH(hero, primaryBtn("Book a call", T, { py: 14 }));

    divider(scr, T.border, 1);

    const svc = vStack("Mobile Services", { px: 20, py: 36, gap: 26 });
    addFillH(scr, svc);
    para(svc, "Where we focus our work", 350, { size: 24, lh: 32, weight: "Semi Bold", color: T.ink, ls: -0.4 });
    for (const [st, sd, sl] of [
      ["Strategy and planning", "We look at who your best customers are, how they find you, and which channels deserve your time first.", "Plan your priorities"],
      ["Websites and landing pages", "Clear structure, direct writing, and fast pages built around real enquiries.", "Review your site"],
      ["Campaigns and content", "Search ads, local visibility, and regular updates written in your own voice.", "Read about campaigns"],
    ]) {
      const col = vStack(`Service / ${st}`, { gap: 10 }); addFillH(svc, col);
      divider(col, T.borderStrong, 1.5);
      para(col, st, 350, { size: 18, lh: 26, weight: "Semi Bold", color: T.ink });
      para(col, sd, 350, { size: 15, lh: 23, color: T.muted });
      col.appendChild(label(sl, { size: 15, weight: "Semi Bold", color: T.ink, underline: true }));
    }

    const how = vStack("Mobile How We Work", { fills: solid(T.bandBg, T.bandOp), px: 20, py: 36, gap: 22 });
    addFillH(scr, how);
    para(how, "How we work", 350, { size: 24, lh: 32, weight: "Semi Bold", color: T.ink, ls: -0.4 });
    for (const [st, sd] of [
      ["A clear first conversation", "We listen to how you win work today and what enquiries you want more of."],
      ["A written plan in plain English", "We set out priorities, pages or campaigns to build, and what we will track."],
      ["Steady delivery and open reporting", "We build, launch, and share short written check-ins as enquiries come in."],
    ]) {
      const b = vStack(`Step / ${st}`, { gap: 6 }); addFillH(how, b);
      para(b, st, 350, { size: 17, lh: 24, weight: "Semi Bold", color: T.ink });
      para(b, sd, 350, { size: 15, lh: 23, color: T.muted });
    }

    const who = vStack("Mobile Who We Help", { px: 20, py: 36, gap: 14 });
    addFillH(scr, who);
    para(who, "Built for local owners who want straight answers", 350, { size: 24, lh: 32, weight: "Semi Bold", color: T.ink, ls: -0.4 });
    para(who, "Bottlebrush Marketing Co works with independent trades, clinics, studios, and local service businesses. You talk directly with the people planning and running your work, and everything stays in your own accounts.", 350, { size: 15, lh: 24, color: T.muted });
    addFillH(who, primaryBtn("Book a call", T, { py: 14 }));

    buildMobileFooter(scr, T);
    return scr;
  }

  function buildEnquiryMobile(x, y) {
    const T = themeTokens("light");
    const title = "Enquiry form — Mobile 390";
    const scr = vStack(title, { fills: solid(T.bg) });
    scr.x = x; scr.y = y; scr.resize(390, 100);
    scr.layoutSizingHorizontal = "FIXED"; scr.layoutSizingVertical = "HUG";
    page.appendChild(scr);

    buildMobileNav(scr, T);

    const main = vStack("Mobile Enquiry Content", { px: 20, pt: 28, pb: 40, gap: 24 });
    addFillH(scr, main);
    const head = vStack("Form Intro", { gap: 8 }); addFillH(main, head);
    para(head, "Tell us about your business", 350, { size: 28, lh: 35, weight: "Bold", color: T.ink, ls: -0.5, name: "H1" });
    para(head, "Pick the options that fit best and leave a short note. We read every enquiry ourselves and reply by email.", 350, { size: 15, lh: 23, color: T.muted });

    const b1 = vStack("Field / Business Type", { gap: 10 }); addFillH(main, b1);
    b1.appendChild(label("Business type", { size: 14, weight: "Semi Bold", color: T.ink }));
    const b1r1 = hStack("Row 1", { gap: 8 }); b1r1.appendChild(chipBtn("Local trade", T, { state: "selected" })); b1r1.appendChild(chipBtn("Clinic or practice", T)); b1.appendChild(b1r1);
    const b1r2 = hStack("Row 2", { gap: 8 }); b1r2.appendChild(chipBtn("Professional service", T)); b1r2.appendChild(chipBtn("Other", T)); b1.appendChild(b1r2);
    const b1r3 = hStack("Row 3", { gap: 8 }); b1r3.appendChild(chipBtn("Retail or hospitality", T)); b1.appendChild(b1r3);

    const b2 = vStack("Field / Help Needed", { gap: 8 }); addFillH(main, b2);
    b2.appendChild(label("What do you need help with?", { size: 14, weight: "Semi Bold", color: T.ink }));
    b2.appendChild(label("Choose as many as you like", { size: 13, color: T.muted }));
    const b2r1 = hStack("Row 1", { gap: 8 }); b2r1.appendChild(chipBtn("Strategy", T, { state: "selected", px: 16 })); b2r1.appendChild(chipBtn("Website", T, { px: 16 })); b2.appendChild(b2r1);
    const b2r2 = hStack("Row 2", { gap: 8 }); b2r2.appendChild(chipBtn("Campaigns", T, { state: "selected", px: 16 })); b2r2.appendChild(chipBtn("Content", T, { px: 16 })); b2.appendChild(b2r2);

    const b3 = vStack("Field / Budget", { gap: 10 }); addFillH(main, b3);
    b3.appendChild(label("Where are you at with budget?", { size: 14, weight: "Semi Bold", color: T.ink }));
    const b3r1 = hStack("Row 1", { gap: 8 }); b3r1.appendChild(chipBtn("Not sure yet", T, { state: "selected" })); b3r1.appendChild(chipBtn("Starting small", T)); b3.appendChild(b3r1);
    const b3r2 = hStack("Row 2", { gap: 8 }); b3r2.appendChild(chipBtn("Monthly support", T)); b3r2.appendChild(chipBtn("Full project", T)); b3.appendChild(b3r2);

    const b4 = vStack("Field / Note", { gap: 8 }); addFillH(main, b4);
    b4.appendChild(label("Short note", { size: 14, weight: "Semi Bold", color: T.ink }));
    addInputBox(b4, "A few lines about what you do and what you want marketing to achieve.", T, { multiline: true, width: 350, fill: true });

    const b5 = vStack("Field / Contact Details", { gap: 14 }); addFillH(main, b5);
    for (const [lbl, val, st] of [
      ["Your name", "Enter your name", "default"],
      ["Email address", "Enter your email address", "focus"],
      ["Business name (optional)", "Your business name", "default"],
    ]) {
      const grp = vStack(lbl, { gap: 6 }); addFillH(b5, grp);
      grp.appendChild(label(lbl, { size: 14, weight: "Semi Bold", color: T.ink }));
      addInputBox(grp, val, T, { width: 350, fill: true, state: st });
    }

    addFillH(main, primaryBtn("Send enquiry", T, { py: 14 }));

    buildMobileFooter(scr, T);
    return scr;
  }

  function buildConfirmationMobile(x, y) {
    const T = themeTokens("light");
    const title = "Confirmation — Mobile 390";
    const scr = vStack(title, { fills: solid(T.bg) });
    scr.x = x; scr.y = y; scr.resize(390, 100);
    scr.layoutSizingHorizontal = "FIXED"; scr.layoutSizingVertical = "HUG";
    page.appendChild(scr);

    buildMobileNav(scr, T);

    const area = vStack("Confirmation Area", { px: 20, pt: 36, pb: 64 }); addFillH(scr, area);
    const card = vStack("Thank You Card", { fills: solid(T.cardBg), p: 24, gap: 18, radius: 8, stroke: T.border, strokeW: 1 });
    addFillH(area, card);

    card.appendChild(checkCircleIcon(T.actionBg, 38));
    para(card, "Thanks, we have your enquiry", 302, { size: 26, lh: 33, weight: "Bold", color: T.ink, ls: -0.5, name: "H1" });
    para(card, "Your note has come through to the team at Bottlebrush Marketing Co. We will read through what you shared and reply by email with clear thoughts and practical next steps.", 302, { size: 16, lh: 25, color: T.muted });
    divider(card, T.border, 1);
    const next = vStack("What Happens Next", { gap: 6 }); addFillH(card, next);
    para(next, "What happens next", 302, { size: 15, lh: 22, weight: "Semi Bold", color: T.ink });
    para(next, "Keep an eye on your inbox. If anything else comes to mind, you can reply directly once our email arrives.", 302, { size: 14, lh: 22, color: T.muted });
    addFillH(card, primaryBtn("Return to home", T, { py: 14 }));

    buildMobileFooter(scr, T);
    return scr;
  }

  function buildStatesStrip(x, y) {
    const strip = vStack("Interactive States & Steel Sky Palette", { fills: solid(PAL.white), p: 44, gap: 36, stroke: PAL.s25, strokeW: 1, radius: 12 });
    strip.x = x; strip.y = y; strip.resize(1440, 100);
    strip.layoutSizingHorizontal = "FIXED"; strip.layoutSizingVertical = "HUG";
    page.appendChild(strip);

    const hdr = vStack("Strip Header", { gap: 8 }); addFillH(strip, hdr);
    para(hdr, "Bottlebrush Marketing Co — Interactive states and Steel Sky palette", 1352, { size: 24, lh: 32, weight: "Bold", color: PAL.s100, ls: -0.4 });
    para(hdr, "All interactive controls across light and dark themes using the five Steel Sky stops (#F1F5F9, #CBD5E1, #94A3B8, #475569, #0F172A).", 1100, { size: 15, lh: 22, color: PAL.s75 });

    const swRow = hStack("Steel Sky Swatches", { gap: 16 }); addFillH(strip, swRow);
    for (const [h, role, ink] of [
      ["#F1F5F9", "Light ground / Dark heading", PAL.s100],
      ["#CBD5E1", "Subtle band / Dark body", PAL.s100],
      ["#94A3B8", "Borders / Dark muted", PAL.s100],
      ["#475569", "Primary action / Light body", PAL.white],
      ["#0F172A", "Light ink / Dark ground", PAL.s0],
    ]) {
      const sw = vStack(`Swatch / ${h}`, { fills: solid(h), p: 16, gap: 4, radius: 6, stroke: PAL.s50, strokeW: 1 });
      sw.resize(250, 76); swRow.appendChild(sw); sw.layoutSizingHorizontal = "FILL"; sw.layoutSizingVertical = "HUG";
      sw.appendChild(label(h, { size: 15, weight: "Bold", color: ink }));
      sw.appendChild(label(role, { size: 13, weight: "Medium", color: ink }));
    }

    for (const [mode, heading] of [
      ["light", "Light theme (#F1F5F9 ground, #0F172A ink, #475569 action)"],
      ["dark", "Dark theme (#0F172A ground, #F1F5F9 ink, #475569 action)"],
    ]) {
      const T = themeTokens(mode);
      const panel = vStack(`States / ${mode}`, { fills: solid(T.bg), p: 32, gap: 28, radius: 8, stroke: T.border, strokeW: 1 });
      addFillH(strip, panel);
      panel.appendChild(label(heading, { size: 17, weight: "Semi Bold", color: T.ink }));

      const rowA = hStack("Row A", { gap: 36, align: "MIN" }); addFillH(panel, rowA);

      const g1 = vStack("Primary Button", { gap: 10 });
      g1.appendChild(label("Primary button", { size: 13, weight: "Semi Bold", color: T.muted }));
      const g1r = hStack("States", { gap: 12, align: "CENTER" });
      g1r.appendChild(primaryBtn("Default", T, { state: "default", px: 18, py: 10, size: 14 }));
      g1r.appendChild(primaryBtn("Hover", T, { state: "hover", px: 18, py: 10, size: 14 }));
      g1r.appendChild(primaryBtn("Focus", T, { state: "focus", px: 18, py: 10, size: 14 }));
      g1.appendChild(g1r); rowA.appendChild(g1);

      const g2 = vStack("Secondary Button", { gap: 10 });
      g2.appendChild(label("Secondary button", { size: 13, weight: "Semi Bold", color: T.muted }));
      const g2r = hStack("States", { gap: 12, align: "CENTER" });
      g2r.appendChild(secondaryBtn("Default", T, { state: "default", px: 18, py: 10, size: 14 }));
      g2r.appendChild(secondaryBtn("Hover", T, { state: "hover", px: 18, py: 10, size: 14 }));
      g2r.appendChild(secondaryBtn("Focus", T, { state: "focus", px: 18, py: 10, size: 14 }));
      g2.appendChild(g2r); rowA.appendChild(g2);

      const g3 = vStack("Text Link", { gap: 10 });
      g3.appendChild(label("Text link", { size: 13, weight: "Semi Bold", color: T.muted }));
      const g3r = hStack("States", { gap: 18, align: "CENTER", py: 8 });
      g3r.appendChild(label("Default link", { size: 15, weight: "Medium", color: T.ink }));
      g3r.appendChild(label("Hover link", { size: 15, weight: "Semi Bold", color: T.ink, underline: true }));
      const fL = hStack("Focus Link", { px: 8, py: 4, radius: 4, stroke: T.focusRing, strokeW: 2 });
      fL.appendChild(label("Focus link", { size: 15, weight: "Semi Bold", color: T.ink, underline: true }));
      g3r.appendChild(fL); g3.appendChild(g3r); rowA.appendChild(g3);

      const g4 = vStack("Theme Toggle", { gap: 10 });
      g4.appendChild(label("Theme toggle", { size: 13, weight: "Semi Bold", color: T.muted }));
      const g4r = hStack("States", { gap: 12, align: "CENTER" });
      g4r.appendChild(themeToggle(T, { state: "default", size: 38 }));
      g4r.appendChild(themeToggle(T, { state: "hover", size: 38 }));
      g4r.appendChild(themeToggle(T, { state: "focus", size: 38 }));
      g4.appendChild(g4r); rowA.appendChild(g4);

      const rowB = hStack("Row B", { gap: 40, align: "MIN" }); addFillH(panel, rowB);
      const g5 = vStack("Custom Chips", { gap: 10 });
      g5.appendChild(label("Custom selection chips", { size: 13, weight: "Semi Bold", color: T.muted }));
      const g5r = hStack("States", { gap: 12, align: "CENTER" });
      g5r.appendChild(chipBtn("Default", T, { state: "default" }));
      g5r.appendChild(chipBtn("Hover", T, { state: "hover" }));
      g5r.appendChild(chipBtn("Selected", T, { state: "selected" }));
      g5r.appendChild(chipBtn("Focus", T, { state: "focus" }));
      g5.appendChild(g5r); rowB.appendChild(g5);

      const g6 = vStack("Text Inputs", { gap: 10 });
      g6.appendChild(label("Text inputs", { size: 13, weight: "Semi Bold", color: T.muted }));
      const g6r = hStack("States", { gap: 14, align: "CENTER" });
      addInputBox(g6r, "Default input", T, { width: 210, state: "default" });
      addInputBox(g6r, "Focused input", T, { width: 210, state: "focus" });
      addInputBox(g6r, "Filled value", T, { width: 210, state: "filled" });
      g6.appendChild(g6r); rowB.appendChild(g6);
    }

    return strip;
  }

  const f5 = buildHomeMobile(0, row2Y);
  const f6 = buildEnquiryMobile(470, row2Y);
  const f7 = buildConfirmationMobile(940, row2Y);
  const f8 = buildStatesStrip(1410, row2Y);

  const allTexts = page.findAllWithCriteria({ types: ["TEXT"] });
  const nonInter = allTexts.filter(t => t.fontName === figma.mixed || t.fontName.family !== "Inter").map(t => ({ id: t.id, name: t.name }));

  return {
    pageId: page.id,
    frames: [f5, f6, f7, f8].map(f => ({ id: f.id, name: f.name, x: Math.round(f.x), y: Math.round(f.y), width: Math.round(f.width), height: Math.round(f.height) })),
    imageSlots,
    totalTextNodesOnPage: allTexts.length,
    nonInterCount: nonInter.length,
  };
}
