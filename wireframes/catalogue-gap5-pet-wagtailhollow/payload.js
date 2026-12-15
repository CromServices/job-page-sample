// Figma Plugin API payload for Wagtail Hollow Pet Lodge
// Palette: tropical-punch (light) + cherry-cola #2A0A0D (dark)
// Font: Inter only

const run = async () => {
  const fonts = ["Regular", "Medium", "Semi Bold", "Bold"];
  for (const style of fonts) {
    await figma.loadFontAsync({ family: "Inter", style });
  }

  const page = figma.currentPage;
  page.name = "Wagtail Hollow Pet Lodge";

  const hex = (h) => {
    const clean = h.replace("#", "");
    const n = parseInt(clean, 16);
    return {
      r: ((n >> 16) & 255) / 255,
      g: ((n >> 8) & 255) / 255,
      b: (n & 255) / 255,
    };
  };

  const solid = (h, opacity = 1) => [{ type: "SOLID", color: hex(h), opacity }];

  const L = {
    bg: "#FFFFFF",
    surface: "#FFFDF5",
    yellow: "#FFE14D",
    orange: "#FF9F1C",
    pink: "#FF4F79",
    purple: "#5A189A",
    ink: "#2A0A0D",
    black: "#0A0A0A",
    white: "#FFFFFF",
    border: "#E5DEC9",
    mutedBg: "#F8F5EC",
  };

  const D = {
    bg: "#2A0A0D",
    card: "#5A189A",
    yellow: "#FFE14D",
    orange: "#FF9F1C",
    pink: "#FF4F79",
    white: "#FFFFFF",
    ink: "#2A0A0D",
  };

  const makeFrame = (name, dir = "VERTICAL", gap = 16, pad = 0) => {
    const f = figma.createFrame();
    f.name = name;
    f.layoutMode = dir;
    f.primaryAxisSizingMode = "AUTO";
    f.counterAxisSizingMode = "AUTO";
    f.itemSpacing = gap;
    f.paddingTop = typeof pad === "number" ? pad : pad.t || 0;
    f.paddingBottom = typeof pad === "number" ? pad : pad.b || 0;
    f.paddingLeft = typeof pad === "number" ? pad : pad.l || 0;
    f.paddingRight = typeof pad === "number" ? pad : pad.r || 0;
    f.fills = [];
    return f;
  };

  const makeText = (str, size = 18, weight = "Regular", colorHex = L.ink, width = null, lineH = null) => {
    const t = figma.createText();
    t.fontName = { family: "Inter", style: weight };
    t.fontSize = size;
    if (lineH) t.lineHeight = { value: lineH, unit: "PIXELS" };
    t.fills = solid(colorHex);
    t.characters = str;
    if (width !== null) {
      t.resize(width, t.height);
      t.textAutoResize = "HEIGHT";
    } else {
      t.textAutoResize = "WIDTH_AND_HEIGHT";
    }
    return t;
  };

  const makeButton = (label, bgHex, fgHex, borderHex = null, radius = 12, padX = 22, padY = 14) => {
    const b = makeFrame("btn-" + label.slice(0, 16), "HORIZONTAL", 8, { t: padY, b: padY, l: padX, r: padX });
    b.primaryAxisAlignItems = "CENTER";
    b.counterAxisAlignItems = "CENTER";
    b.cornerRadius = radius;
    b.fills = solid(bgHex);
    if (borderHex) {
      b.strokes = solid(borderHex);
      b.strokeWeight = 2;
    }
    b.appendChild(makeText(label, 16, "Bold", fgHex));
    return b;
  };

  const makeChip = (label, selected = false, dark = false) => {
    const bg = selected ? (dark ? L.yellow : L.purple) : (dark ? D.card : L.white);
    const fg = selected ? (dark ? L.black : L.white) : (dark ? L.white : L.ink);
    const border = selected ? bg : (dark ? L.yellow : L.purple);
    const c = makeFrame("chip-" + label, "HORIZONTAL", 6, { t: 8, b: 8, l: 14, r: 14 });
    c.cornerRadius = 999;
    c.fills = solid(bg);
    c.strokes = solid(border);
    c.strokeWeight = 1.5;
    c.appendChild(makeText(label, 15, selected ? "Bold" : "Medium", fg));
    return c;
  };

  const makeNav = (w = 1440, dark = false) => {
    const outer = makeFrame("Nav", "HORIZONTAL", 0, { t: 18, b: 18, l: w === 390 ? 20 : 80, r: w === 390 ? 20 : 80 });
    outer.resize(w, 72);
    outer.primaryAxisSizingMode = "FIXED";
    outer.counterAxisSizingMode = "AUTO";
    outer.primaryAxisAlignItems = "SPACE_BETWEEN";
    outer.counterAxisAlignItems = "CENTER";
    outer.fills = solid(dark ? D.bg : L.bg);
    outer.strokes = solid(dark ? D.yellow : L.border);
    outer.strokeBottomWeight = 1;
    outer.strokeTopWeight = 0;
    outer.strokeLeftWeight = 0;
    outer.strokeRightWeight = 0;

    outer.appendChild(
      makeText("Wagtail Hollow Pet Lodge", w === 390 ? 18 : 22, "Bold", dark ? L.yellow : L.purple)
    );

    if (w > 390) {
      const links = makeFrame("NavLinks", "HORIZONTAL", 28, 0);
      links.counterAxisAlignItems = "CENTER";
      for (const lbl of ["Stays", "Book a stay", "Day timeline", "Stay updates", "Staff board"]) {
        links.appendChild(makeText(lbl, 16, "Medium", dark ? L.white : L.ink));
      }
      const toggle = makeFrame("ThemeToggle", "HORIZONTAL", 0, 0);
      toggle.resize(36, 36);
      toggle.primaryAxisSizingMode = "FIXED";
      toggle.counterAxisSizingMode = "FIXED";
      toggle.primaryAxisAlignItems = "CENTER";
      toggle.counterAxisAlignItems = "CENTER";
      toggle.cornerRadius = 18;
      toggle.fills = solid(dark ? L.yellow : L.purple);
      toggle.appendChild(makeText(dark ? "Sun" : "Moon", 11, "Bold", dark ? L.black : L.white));
      links.appendChild(toggle);
      outer.appendChild(links);
    } else {
      const toggle = makeFrame("ThemeToggle", "HORIZONTAL", 0, 0);
      toggle.resize(36, 36);
      toggle.primaryAxisSizingMode = "FIXED";
      toggle.counterAxisSizingMode = "FIXED";
      toggle.primaryAxisAlignItems = "CENTER";
      toggle.counterAxisAlignItems = "CENTER";
      toggle.cornerRadius = 18;
      toggle.fills = solid(dark ? L.yellow : L.purple);
      toggle.appendChild(makeText(dark ? "Sun" : "Moon", 11, "Bold", dark ? L.black : L.white));
      outer.appendChild(toggle);
    }
    return outer;
  };

  const makeFooter = (w = 1440, dark = false) => {
    const f = makeFrame("Footer", "VERTICAL", 12, { t: 40, b: 40, l: w === 390 ? 20 : 80, r: w === 390 ? 20 : 80 });
    f.resize(w, 120);
    f.primaryAxisSizingMode = "AUTO";
    f.counterAxisSizingMode = "FIXED";
    f.fills = solid(dark ? D.card : L.yellow);
    if (dark) {
      f.strokes = solid(L.yellow);
      f.strokeTopWeight = 1;
      f.strokeBottomWeight = 0;
      f.strokeLeftWeight = 0;
      f.strokeRightWeight = 0;
    }
    const row = makeFrame("FooterRow", "HORIZONTAL", 16, 0);
    row.primaryAxisAlignItems = "SPACE_BETWEEN";
    row.counterAxisAlignItems = "CENTER";
    row.appendChild(makeText("Wagtail Hollow Pet Lodge", 20, "Bold", dark ? L.yellow : L.purple));
    row.appendChild(makeText("Australia", 16, "Medium", dark ? L.white : L.ink));
    f.appendChild(row);
    row.layoutSizingHorizontal = "FILL";
    f.appendChild(
      makeText(
        "The look and the features can all change to suit you.",
        15,
        "Regular",
        dark ? L.white : L.ink,
        w === 390 ? 350 : 1280
      )
    );
    return f;
  };

  const makeImageSlot = (name, w, h, radius, bgHex = "#E8DFC5") => {
    const rect = figma.createRectangle();
    rect.name = name;
    rect.resize(w, h);
    rect.cornerRadius = radius;
    rect.fills = solid(bgHex);
    return rect;
  };

  const makeLuggageTag = (dogName, subtitle, w = 440, dark = false) => {
    const tag = makeFrame("LuggageTag", "VERTICAL", 14, 24);
    tag.resize(w, 260);
    tag.primaryAxisSizingMode = "AUTO";
    tag.counterAxisSizingMode = "FIXED";
    tag.cornerRadius = 20;
    tag.fills = solid(L.white);
    tag.strokes = solid(L.purple);
    tag.strokeWeight = 2;

    const topRow = makeFrame("TagHeader", "HORIZONTAL", 12, 0);
    topRow.counterAxisAlignItems = "CENTER";
    const hole = figma.createEllipse();
    hole.name = "TagHole";
    hole.resize(18, 18);
    hole.fills = solid(L.yellow);
    hole.strokes = solid(L.purple);
    hole.strokeWeight = 2;
    topRow.appendChild(hole);
    topRow.appendChild(makeText("HELLO, MY NAME IS", 13, "Bold", L.purple));
    tag.appendChild(topRow);

    tag.appendChild(makeText(dogName, 36, "Bold", L.ink, w - 48, 42));
    tag.appendChild(makeText(subtitle, 16, "Medium", L.purple, w - 48, 22));

    const input = makeFrame("NameInput", "HORIZONTAL", 8, { t: 14, b: 14, l: 16, r: 16 });
    input.resize(w - 48, 52);
    input.primaryAxisSizingMode = "FIXED";
    input.counterAxisSizingMode = "AUTO";
    input.cornerRadius = 10;
    input.fills = solid(L.mutedBg);
    input.strokes = solid(L.purple);
    input.strokeWeight = 2;
    input.appendChild(makeText("Tell us your dog's name", 16, "Medium", L.ink));
    tag.appendChild(input);

    tag.appendChild(makeButton(`Start ${dogName}'s profile`, L.orange, L.black, null, 12, 22, 14));
    return tag;
  };

  const slots = {};

  // 1. DESKTOP 1440 — HOME (LIGHT)
  const homeLight = makeFrame("Desktop 1440 - Home (Light)", "VERTICAL", 0, 0);
  homeLight.resize(1440, 1800);
  homeLight.primaryAxisSizingMode = "AUTO";
  homeLight.counterAxisSizingMode = "FIXED";
  homeLight.fills = solid(L.bg);
  homeLight.x = 0;
  homeLight.y = 0;

  homeLight.appendChild(makeNav(1440, false));

  const heroWrap = makeFrame("HeroSection", "HORIZONTAL", 24, { t: 32, b: 48, l: 80, r: 80 });
  heroWrap.resize(1440, 620);
  heroWrap.primaryAxisSizingMode = "FIXED";
  heroWrap.counterAxisSizingMode = "AUTO";

  const heroPhoto = makeImageSlot("img-pet-hero-desktop", 740, 555, 32);
  slots.heroDesktop = heroPhoto.id;
  heroWrap.appendChild(heroPhoto);

  const heroField = makeFrame("HeroTagField", "VERTICAL", 16, { t: 0, b: 28, l: 28, r: 28 });
  heroField.resize(516, 555);
  heroField.primaryAxisSizingMode = "AUTO";
  heroField.counterAxisSizingMode = "FIXED";
  heroField.cornerRadius = 32;
  heroField.fills = solid(L.yellow);

  const rope = figma.createRectangle();
  rope.name = "TagRopeLine";
  rope.resize(4, 34);
  rope.fills = solid(L.pink);
  const ropeWrap = makeFrame("RopeAlign", "HORIZONTAL", 0, 0);
  ropeWrap.resize(460, 34);
  ropeWrap.primaryAxisSizingMode = "FIXED";
  ropeWrap.counterAxisSizingMode = "FIXED";
  ropeWrap.primaryAxisAlignItems = "CENTER";
  ropeWrap.appendChild(rope);
  heroField.appendChild(ropeWrap);

  heroField.appendChild(
    makeText("Your dog, known by name from the first hello.", 34, "Bold", L.purple, 460, 40)
  );
  heroField.appendChild(
    makeText(
      "Calm suites, shaded grass yards, and unhurried days for dogs who prefer a familiar routine.",
      18,
      "Regular",
      L.ink,
      460,
      26
    )
  );
  heroField.appendChild(makeLuggageTag("Barnaby", "First stay profile · Weight & routine", 460, false));
  heroWrap.appendChild(heroField);
  homeLight.appendChild(heroWrap);

  const staysSec = makeFrame("StaysSection", "VERTICAL", 24, { t: 32, b: 48, l: 80, r: 80 });
  staysSec.resize(1440, 500);
  staysSec.primaryAxisSizingMode = "AUTO";
  staysSec.counterAxisSizingMode = "FIXED";
  staysSec.appendChild(makeText("Stays built around your dog's pace", 30, "Bold", L.purple, 1280, 36));

  const stayRow = makeFrame("StayCardsRow", "HORIZONTAL", 24, 0);
  stayRow.resize(1280, 380);
  stayRow.primaryAxisSizingMode = "FIXED";
  stayRow.counterAxisSizingMode = "AUTO";

  const stayData = [
    {
      title: "Boarding in a suite",
      copy: "An inside suite with a raised bed, folded blanket, enamel bowl and a hanging tag on the door. Small, standard, and large suites.",
      quote: "Get a quote — Final cost confirmed once we have seen your dog's profile.",
      hasImg: "suite",
    },
    {
      title: "Daycare",
      copy: "Shaded grass yards, paddling pool play, and a quiet midday rest. First-time boarding dogs start with a trial day first.",
      quote: "Get a quote — Final cost confirmed once we have seen your dog's profile.",
      hasImg: null,
    },
    {
      title: "Grooming slot",
      copy: "Warm bath before pick-up, gentle brush-out, and unhurried towel drying with one person at a time.",
      quote: "Get a quote — Final cost confirmed once we have seen your dog's profile.",
      hasImg: null,
    },
  ];

  for (const s of stayData) {
    const card = makeFrame("StayCard-" + s.title, "VERTICAL", 14, 24);
    card.resize(410, 340);
    card.primaryAxisSizingMode = "AUTO";
    card.counterAxisSizingMode = "FIXED";
    card.cornerRadius = 16;
    card.fills = solid(L.surface);
    card.strokes = solid(L.border);
    card.strokeWeight = 1.5;

    if (s.hasImg === "suite") {
      const suiteImg = makeImageSlot("img-pet-suite-home", 362, 180, 12);
      slots.suiteHome = suiteImg.id;
      card.appendChild(suiteImg);
    } else {
      const band = makeFrame("CardBand", "HORIZONTAL", 8, { t: 10, b: 10, l: 14, r: 14 });
      band.cornerRadius = 10;
      band.fills = solid(L.yellow);
      band.appendChild(makeText(s.title === "Daycare" ? "TRIAL DAY READY" : "QUIET GROOMING", 13, "Bold", L.purple));
      card.appendChild(band);
    }

    card.appendChild(makeText(s.title, 22, "Bold", L.purple, 362, 28));
    card.appendChild(makeText(s.copy, 17, "Regular", L.ink, 362, 24));
    card.appendChild(makeText(s.quote, 15, "Medium", L.purple, 362, 22));
    card.appendChild(makeButton("Get a quote", L.orange, L.black, null, 10, 18, 12));
    stayRow.appendChild(card);
  }
  staysSec.appendChild(stayRow);
  homeLight.appendChild(staysSec);

  const pathSec = makeFrame("FirstTimePath", "VERTICAL", 24, { t: 40, b: 48, l: 80, r: 80 });
  pathSec.resize(1440, 320);
  pathSec.primaryAxisSizingMode = "AUTO";
  pathSec.counterAxisSizingMode = "FIXED";
  pathSec.fills = solid(L.yellow);
  pathSec.appendChild(makeText("How a first stay works", 30, "Bold", L.purple, 1280, 36));

  const stepRow = makeFrame("StepsRow", "HORIZONTAL", 24, 0);
  stepRow.resize(1280, 200);
  stepRow.primaryAxisSizingMode = "FIXED";
  stepRow.counterAxisSizingMode = "AUTO";

  const steps = [
    ["1. Build their tag", "Share weight band, nervous triggers, food, and tablets so nothing is guessed."],
    ["2. Come for a trial day", "First-time boarding dogs spend a calm day in the yard before their first overnight stay."],
    ["3. Check vaccination & pack", "We need a current record before the first stay. Then your packing list prints with the tag."],
  ];
  for (const [stTitle, stBody] of steps) {
    const sc = makeFrame("StepCard", "VERTICAL", 10, 22);
    sc.resize(410, 160);
    sc.primaryAxisSizingMode = "AUTO";
    sc.counterAxisSizingMode = "FIXED";
    sc.cornerRadius = 16;
    sc.fills = solid(L.white);
    sc.strokes = solid(L.purple);
    sc.strokeWeight = 1.5;
    sc.appendChild(makeText(stTitle, 20, "Bold", L.purple, 366, 26));
    sc.appendChild(makeText(stBody, 17, "Regular", L.ink, 366, 24));
    stepRow.appendChild(sc);
  }
  pathSec.appendChild(stepRow);
  homeLight.appendChild(pathSec);

  const timeSec = makeFrame("DayTimelineSection", "VERTICAL", 24, { t: 48, b: 48, l: 80, r: 80 });
  timeSec.resize(1440, 420);
  timeSec.primaryAxisSizingMode = "AUTO";
  timeSec.counterAxisSizingMode = "FIXED";
  timeSec.appendChild(makeText("A day at Wagtail Hollow", 30, "Bold", L.purple, 1280, 36));

  const timeCard = makeFrame("TimelineCard", "HORIZONTAL", 32, 28);
  timeCard.resize(1280, 300);
  timeCard.primaryAxisSizingMode = "FIXED";
  timeCard.counterAxisSizingMode = "AUTO";
  timeCard.cornerRadius = 20;
  timeCard.fills = solid(L.surface);
  timeCard.strokes = solid(L.border);
  timeCard.strokeWeight = 1.5;

  const prepImg = makeImageSlot("img-pet-prep-timeline", 420, 260, 16);
  slots.prepTimeline = prepImg.id;
  timeCard.appendChild(prepImg);

  const timeRight = makeFrame("TimelineControls", "VERTICAL", 16, 0);
  timeRight.resize(770, 240);
  timeRight.primaryAxisSizingMode = "AUTO";
  timeRight.counterAxisSizingMode = "FIXED";
  timeRight.appendChild(makeText("08:30 · Breakfast in labelled containers", 24, "Bold", L.purple, 770, 30));
  timeRight.appendChild(
    makeText(
      "Each dog's food is portioned into labelled tubs on the prep bench, with morning tablets checked off before bowls go out.",
      18,
      "Regular",
      L.ink,
      770,
      26
    )
  );
  const track = makeFrame("TimelineScrubber", "HORIZONTAL", 10, 6);
  track.resize(770, 48);
  track.primaryAxisSizingMode = "FIXED";
  track.counterAxisSizingMode = "AUTO";
  track.cornerRadius = 999;
  track.fills = solid(L.yellow);
  for (const [idx, tLbl] of ["07:00 Arrival", "08:30 Breakfast", "10:30 Yard", "13:00 Rest", "15:30 Stroll", "17:30 Dinner"].entries()) {
    track.appendChild(makeChip(tLbl, idx === 1, false));
  }
  timeRight.appendChild(track);
  timeCard.appendChild(timeRight);
  timeSec.appendChild(timeCard);
  homeLight.appendChild(timeSec);

  homeLight.appendChild(makeFooter(1440, false));
  page.appendChild(homeLight);

  // 2. DESKTOP 1440 — BOOKING & LIVE TAG PROFILE (LIGHT)
  const bookFrame = makeFrame("Desktop 1440 - Booking & Profile (Light)", "VERTICAL", 0, 0);
  bookFrame.resize(1440, 1500);
  bookFrame.primaryAxisSizingMode = "AUTO";
  bookFrame.counterAxisSizingMode = "FIXED";
  bookFrame.fills = solid(L.bg);
  bookFrame.x = 1520;
  bookFrame.y = 0;

  bookFrame.appendChild(makeNav(1440, false));

  const bookCols = makeFrame("BookingColumns", "HORIZONTAL", 32, { t: 40, b: 48, l: 80, r: 80 });
  bookCols.resize(1440, 1200);
  bookCols.primaryAxisSizingMode = "FIXED";
  bookCols.counterAxisSizingMode = "AUTO";

  const formCol = makeFrame("ProfileBuilderCol", "VERTICAL", 24, 0);
  formCol.resize(760, 1100);
  formCol.primaryAxisSizingMode = "AUTO";
  formCol.counterAxisSizingMode = "FIXED";

  formCol.appendChild(makeText("Build your dog's stay profile", 32, "Bold", L.purple, 760, 38));

  const stepperRow = makeFrame("TwoDogStepper", "HORIZONTAL", 12, 0);
  stepperRow.appendChild(makeChip("Dog 1: Barnaby", true, false));
  stepperRow.appendChild(makeChip("+ Add second dog", false, false));
  formCol.appendChild(stepperRow);

  const breedBox = makeFrame("BreedAndWeight", "VERTICAL", 14, 24);
  breedBox.resize(760, 260);
  breedBox.primaryAxisSizingMode = "AUTO";
  breedBox.counterAxisSizingMode = "FIXED";
  breedBox.cornerRadius = 16;
  breedBox.fills = solid(L.surface);
  breedBox.strokes = solid(L.border);
  breedBox.strokeWeight = 1.5;

  breedBox.appendChild(makeText("Breed (type-ahead or pick)", 18, "Bold", L.purple, 712, 24));
  const breedChips = makeFrame("BreedChips", "HORIZONTAL", 10, 0);
  for (const [i, br] of ["Australian Kelpie", "Labrador", "Cavoodle", "Greyhound", "Mixed or not sure"].entries()) {
    breedChips.appendChild(makeChip(br, i === 0, false));
  }
  breedBox.appendChild(breedChips);

  breedBox.appendChild(makeText("Weight band (resizes suite preview)", 18, "Bold", L.purple, 712, 24));
  const weightChips = makeFrame("WeightChips", "HORIZONTAL", 10, 0);
  for (const [i, wt] of ["Under 10 kg", "10 to 25 kg", "25 to 40 kg", "Over 40 kg"].entries()) {
    weightChips.appendChild(makeChip(wt, i === 1, false));
  }
  breedBox.appendChild(weightChips);

  breedBox.appendChild(makeText("Nervous triggers & routine", 18, "Bold", L.purple, 712, 24));
  const trigChips = makeFrame("TriggerChips", "HORIZONTAL", 10, 0);
  for (const [i, tr] of ["Doors & gates", "Loud noises", "Nail trims", "Mealtime", "Tablets twice daily"].entries()) {
    trigChips.appendChild(makeChip(tr, i === 0 || i === 4, false));
  }
  breedBox.appendChild(trigChips);
  formCol.appendChild(breedBox);

  const vaxBox = makeFrame("VaccinationCheck", "VERTICAL", 12, 24);
  vaxBox.resize(760, 160);
  vaxBox.primaryAxisSizingMode = "AUTO";
  vaxBox.counterAxisSizingMode = "FIXED";
  vaxBox.cornerRadius = 16;
  vaxBox.fills = solid(L.yellow);
  vaxBox.appendChild(makeText("Vaccination record check", 20, "Bold", L.purple, 712, 26));
  vaxBox.appendChild(makeText("We need a current record before the first stay.", 17, "Bold", L.ink, 712, 24));
  vaxBox.appendChild(makeText("Checked against your stay dates · C5 certificate uploaded: valid through Nov.", 16, "Regular", L.ink, 712, 22));
  formCol.appendChild(vaxBox);

  const calBox = makeFrame("CalendarAndAddons", "VERTICAL", 16, 24);
  calBox.resize(760, 400);
  calBox.primaryAxisSizingMode = "AUTO";
  calBox.counterAxisSizingMode = "FIXED";
  calBox.cornerRadius = 16;
  calBox.fills = solid(L.surface);
  calBox.strokes = solid(L.border);
  calBox.strokeWeight = 1.5;

  calBox.appendChild(makeText("Stay type & two-month availability", 20, "Bold", L.purple, 712, 26));
  const stayChips = makeFrame("StayTypeChips", "HORIZONTAL", 10, 0);
  for (const [i, st] of ["Trial day (first-time)", "Boarding in a suite", "Daycare", "Grooming slot"].entries()) {
    stayChips.appendChild(makeChip(st, i === 1, false));
  }
  calBox.appendChild(stayChips);

  const winChips = makeFrame("WindowChips", "HORIZONTAL", 10, 0);
  for (const [i, wn] of ["Morning window", "Midday window", "Late afternoon window"].entries()) {
    winChips.appendChild(makeChip(wn, i === 0, false));
  }
  calBox.appendChild(winChips);

  calBox.appendChild(makeText("Optional add-ons (4)", 18, "Bold", L.purple, 712, 24));
  const addonChips = makeFrame("AddonChips", "HORIZONTAL", 10, 0);
  for (const [i, ad] of ["A daily walk", "An extra play session", "A bath before pick-up", "Cuddle time"].entries()) {
    addonChips.appendChild(makeChip(ad, i === 0 || i === 2, false));
  }
  calBox.appendChild(addonChips);
  formCol.appendChild(calBox);

  bookCols.appendChild(formCol);

  const tagCol = makeFrame("LiveTagCol", "VERTICAL", 16, 24);
  tagCol.resize(488, 620);
  tagCol.primaryAxisSizingMode = "AUTO";
  tagCol.counterAxisSizingMode = "FIXED";
  tagCol.cornerRadius = 24;
  tagCol.fills = solid(L.yellow);

  tagCol.appendChild(makeLuggageTag("Barnaby", "10 to 25 kg · Standard Suite · Trial day booked", 440, false));
  const suitePreview = makeImageSlot("img-pet-suite-booking", 440, 220, 16);
  slots.suiteBooking = suitePreview.id;
  tagCol.appendChild(suitePreview);
  tagCol.appendChild(makeText("Final cost confirmed once we have seen your dog's profile.", 16, "Medium", L.ink, 440, 22));
  bookCols.appendChild(tagCol);

  bookFrame.appendChild(bookCols);
  bookFrame.appendChild(makeFooter(1440, false));
  page.appendChild(bookFrame);

  // 3. DESKTOP 1440 — CONFIRMATION, STAY UPDATES & STAFF BOARD (LIGHT)
  const confFrame = makeFrame("Desktop 1440 - Confirmation & Staff Board (Light)", "VERTICAL", 0, 0);
  confFrame.resize(1440, 1200);
  confFrame.primaryAxisSizingMode = "AUTO";
  confFrame.counterAxisSizingMode = "FIXED";
  confFrame.fills = solid(L.bg);
  confFrame.x = 3040;
  confFrame.y = 0;

  confFrame.appendChild(makeNav(1440, false));

  const confBody = makeFrame("ConfirmationBody", "VERTICAL", 32, { t: 40, b: 48, l: 80, r: 80 });
  confBody.resize(1440, 960);
  confBody.primaryAxisSizingMode = "AUTO";
  confBody.counterAxisSizingMode = "FIXED";

  const stampCard = makeFrame("ConfirmationStampCard", "VERTICAL", 16, 28);
  stampCard.resize(1280, 320);
  stampCard.primaryAxisSizingMode = "AUTO";
  stampCard.counterAxisSizingMode = "FIXED";
  stampCard.cornerRadius = 24;
  stampCard.fills = solid(L.yellow);
  stampCard.strokes = solid(L.purple);
  stampCard.strokeWeight = 2;

  stampCard.appendChild(makeText("STAY REQUEST STAMPED · REF WH-2048", 14, "Bold", L.purple, 1224, 20));
  stampCard.appendChild(makeText("Barnaby · Standard Suite · Morning drop-off", 32, "Bold", L.ink, 1224, 38));
  stampCard.appendChild(
    makeText(
      "Packing list: Food in labelled containers for each day · Tablets in original packaging · Current vaccination record · Familiar blanket.",
      18,
      "Medium",
      L.ink,
      1224,
      26
    )
  );
  confBody.appendChild(stampCard);

  const viewsRow = makeFrame("OwnerAndStaffRow", "HORIZONTAL", 24, 0);
  viewsRow.resize(1280, 420);
  viewsRow.primaryAxisSizingMode = "FIXED";
  viewsRow.counterAxisSizingMode = "AUTO";

  const ownerCard = makeFrame("OwnerUpdatesCard", "VERTICAL", 12, 24);
  ownerCard.resize(628, 360);
  ownerCard.primaryAxisSizingMode = "AUTO";
  ownerCard.counterAxisSizingMode = "FIXED";
  ownerCard.cornerRadius = 16;
  ownerCard.fills = solid(L.surface);
  ownerCard.strokes = solid(L.border);
  ownerCard.strokeWeight = 1.5;
  ownerCard.appendChild(makeText("Stay updates (Owner view)", 22, "Bold", L.purple, 580, 28));
  for (const upd of [
    "08:40 · Finished breakfast from his labelled container and took morning tablet.",
    "10:45 · Paddling pool & rope toy session in the shaded grass yard.",
    "13:15 · Settled on raised bed in Standard Suite 4 for midday rest.",
  ]) {
    ownerCard.appendChild(makeText(upd, 17, "Regular", L.ink, 580, 24));
  }
  viewsRow.appendChild(ownerCard);

  const staffCard = makeFrame("StaffBoardCard", "VERTICAL", 12, 24);
  staffCard.resize(628, 360);
  staffCard.primaryAxisSizingMode = "AUTO";
  staffCard.counterAxisSizingMode = "FIXED";
  staffCard.cornerRadius = 16;
  staffCard.fills = solid(L.surface);
  staffCard.strokes = solid(L.border);
  staffCard.strokeWeight = 1.5;
  staffCard.appendChild(makeText("Staff kennel board", 22, "Bold", L.purple, 580, 28));
  for (const stf of [
    "Suite 4 · Barnaby (Kelpie, 10–25 kg) · Caution at gates · Tablets AM/PM",
    "Suite 2 · Pippa (Cavoodle, Under 10 kg) · Trial day · Quiet greeting",
    "Suite 7 · Milo (Greyhound, 25–40 kg) · Bath before pick-up · Afternoon window",
  ]) {
    staffCard.appendChild(makeText(stf, 17, "Regular", L.ink, 580, 24));
  }
  viewsRow.appendChild(staffCard);

  confBody.appendChild(viewsRow);
  confFrame.appendChild(confBody);
  confFrame.appendChild(makeFooter(1440, false));
  page.appendChild(confFrame);

  // 4. DESKTOP 1440 — HOME (DARK: CHERRY COLA #2A0A0D)
  const homeDark = makeFrame("Desktop 1440 - Home (Dark)", "VERTICAL", 0, 0);
  homeDark.resize(1440, 960);
  homeDark.primaryAxisSizingMode = "AUTO";
  homeDark.counterAxisSizingMode = "FIXED";
  homeDark.fills = solid(D.bg);
  homeDark.x = 0;
  homeDark.y = 1900;

  homeDark.appendChild(makeNav(1440, true));

  const heroDarkWrap = makeFrame("HeroDarkSection", "HORIZONTAL", 24, { t: 32, b: 48, l: 80, r: 80 });
  heroDarkWrap.resize(1440, 620);
  heroDarkWrap.primaryAxisSizingMode = "FIXED";
  heroDarkWrap.counterAxisSizingMode = "AUTO";

  const heroDarkPhoto = makeImageSlot("img-pet-hero-dark", 740, 555, 32, "#42141A");
  slots.heroDark = heroDarkPhoto.id;
  heroDarkWrap.appendChild(heroDarkPhoto);

  const heroDarkField = makeFrame("HeroDarkTagField", "VERTICAL", 16, 28);
  heroDarkField.resize(516, 555);
  heroDarkField.primaryAxisSizingMode = "AUTO";
  heroDarkField.counterAxisSizingMode = "FIXED";
  heroDarkField.cornerRadius = 32;
  heroDarkField.fills = solid(D.card);
  heroDarkField.strokes = solid(D.yellow);
  heroDarkField.strokeWeight = 1.5;

  heroDarkField.appendChild(makeText("Your dog, known by name from the first hello.", 34, "Bold", D.yellow, 460, 40));
  heroDarkField.appendChild(
    makeText(
      "Calm suites, shaded grass yards, and unhurried days for dogs who prefer a familiar routine.",
      18,
      "Regular",
      D.white,
      460,
      26
    )
  );
  heroDarkField.appendChild(makeLuggageTag("Barnaby", "First stay profile · Weight & routine", 460, true));
  heroDarkWrap.appendChild(heroDarkField);
  homeDark.appendChild(heroDarkWrap);
  homeDark.appendChild(makeFooter(1440, true));
  page.appendChild(homeDark);

  // 5. MOBILE 390 — HOME (LIGHT)
  const mobileLight = makeFrame("Mobile 390 - Home (Light)", "VERTICAL", 0, 0);
  mobileLight.resize(390, 1400);
  mobileLight.primaryAxisSizingMode = "AUTO";
  mobileLight.counterAxisSizingMode = "FIXED";
  mobileLight.fills = solid(L.bg);
  mobileLight.x = 1520;
  mobileLight.y = 1900;

  mobileLight.appendChild(makeNav(390, false));

  const mobHero = makeFrame("MobileHero", "VERTICAL", 16, { t: 16, b: 28, l: 20, r: 20 });
  mobHero.resize(390, 740);
  mobHero.primaryAxisSizingMode = "AUTO";
  mobHero.counterAxisSizingMode = "FIXED";

  const mobPhoto = makeImageSlot("img-pet-hero-mobile", 350, 262, 24);
  slots.heroMobile = mobPhoto.id;
  mobHero.appendChild(mobPhoto);

  const mobField = makeFrame("MobileTagField", "VERTICAL", 14, 20);
  mobField.resize(350, 400);
  mobField.primaryAxisSizingMode = "AUTO";
  mobField.counterAxisSizingMode = "FIXED";
  mobField.cornerRadius = 24;
  mobField.fills = solid(L.yellow);

  mobField.appendChild(makeText("Your dog, known by name from the first hello.", 26, "Bold", L.purple, 310, 32));
  mobField.appendChild(makeText("Tell us your dog's name to start their stay tag.", 17, "Regular", L.ink, 310, 24));
  mobField.appendChild(makeLuggageTag("Barnaby", "Weight & routine tag", 310, false));
  mobHero.appendChild(mobField);

  mobileLight.appendChild(mobHero);
  mobileLight.appendChild(makeFooter(390, false));
  page.appendChild(mobileLight);

  // 6. INTERACTIVE STATES STRIP
  const statesFrame = makeFrame("Interactive States Strip", "VERTICAL", 20, 32);
  statesFrame.resize(1440, 300);
  statesFrame.primaryAxisSizingMode = "AUTO";
  statesFrame.counterAxisSizingMode = "FIXED";
  statesFrame.fills = solid(L.bg);
  statesFrame.strokes = solid(L.border);
  statesFrame.strokeWeight = 1;
  statesFrame.x = 2000;
  statesFrame.y = 1900;

  statesFrame.appendChild(makeText("Interactive States Strip (Hover · Focus · Selected · Calendar)", 24, "Bold", L.purple, 1376, 30));

  const row1 = makeFrame("StatesRow1", "HORIZONTAL", 16, 0);
  row1.counterAxisAlignItems = "CENTER";
  row1.appendChild(makeButton("Primary Default", L.orange, L.black));
  row1.appendChild(makeButton("Primary Hover", "#E58B10", L.black));
  row1.appendChild(makeButton("Primary Focus", L.orange, L.black, L.purple));
  row1.appendChild(makeChip("Chip Default", false, false));
  row1.appendChild(makeChip("Chip Selected", true, false));
  const focusChip = makeChip("Chip Focus", false, false);
  focusChip.strokes = solid(L.purple);
  focusChip.strokeWeight = 3;
  row1.appendChild(focusChip);
  statesFrame.appendChild(row1);

  const row2 = makeFrame("StatesRow2", "HORIZONTAL", 16, 0);
  row2.counterAxisAlignItems = "CENTER";
  row2.appendChild(makeChip("Calendar Open", false, false));
  const fewLeft = makeChip("Calendar Few Left", false, false);
  fewLeft.strokes = solid(L.pink);
  fewLeft.strokeWeight = 2;
  row2.appendChild(fewLeft);
  row2.appendChild(makeChip("Calendar Selected", true, false));
  const fullDay = makeChip("Calendar Full", false, false);
  fullDay.opacity = 0.5;
  row2.appendChild(fullDay);
  statesFrame.appendChild(row2);
  page.appendChild(statesFrame);

  return {
    pageId: page.id,
    frames: {
      homeLight: homeLight.id,
      bookFrame: bookFrame.id,
      confFrame: confFrame.id,
      homeDark: homeDark.id,
      mobileLight: mobileLight.id,
      statesFrame: statesFrame.id,
    },
    slots,
  };
};

return await run();
