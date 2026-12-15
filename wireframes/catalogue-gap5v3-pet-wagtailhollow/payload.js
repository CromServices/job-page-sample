// Wagtail Hollow Pet Lodge — Figma Plugin API payload
// Palette: Tropical Punch (#FFE14D, #FF9F1C, #FF4F79, #B5179E, #5A189A, #0A0A0A, #FFFFFF)
// Font: Inter (per Gate rules)

const C = {
  violet:  { r: 90/255,  g: 24/255,  b: 154/255 }, // #5A189A
  yellow:  { r: 255/255, g: 225/255, b: 77/255  }, // #FFE14D
  orange:  { r: 255/255, g: 159/255, b: 28/255  }, // #FF9F1C
  pink:    { r: 255/255, g: 79/255,  b: 121/255 }, // #FF4F79
  magenta: { r: 181/255, g: 23/255,  b: 158/255 }, // #B5179E
  black:   { r: 10/255,  g: 10/255,  b: 10/255  }, // #0A0A0A
  white:   { r: 1,       g: 1,       b: 1       }, // #FFFFFF
};

function solid(color, opacity = 1) {
  return [{ type: 'SOLID', color, opacity }];
}

async function loadFonts() {
  const styles = ['Regular', 'Medium', 'Semi Bold', 'Bold', 'Extra Bold'];
  const loaded = {};
  for (const s of styles) {
    try {
      await figma.loadFontAsync({ family: 'Inter', style: s });
      loaded[s] = { family: 'Inter', style: s };
    } catch (e) {
      // fallback to Bold or Regular if Extra Bold unavailable
    }
  }
  if (!loaded['Extra Bold']) loaded['Extra Bold'] = loaded['Bold'] || loaded['Regular'];
  if (!loaded['Semi Bold']) loaded['Semi Bold'] = loaded['Bold'] || loaded['Regular'];
  if (!loaded['Medium']) loaded['Medium'] = loaded['Regular'];
  return loaded;
}

function makeText(fonts, str, size, weight, color, width = null, lineHeightPx = null) {
  const t = figma.createText();
  t.fontName = fonts[weight] || fonts['Regular'];
  t.characters = str;
  t.fontSize = size;
  t.fills = solid(color);
  if (lineHeightPx) {
    t.lineHeight = { value: lineHeightPx, unit: 'PIXELS' };
  }
  if (width !== null) {
    t.resize(width, 40);
    t.textAutoResize = 'HEIGHT';
  } else {
    t.textAutoResize = 'WIDTH_AND_HEIGHT';
  }
  return t;
}

function makeAutoFrame(name, dir, padT, padR, padB, padL, gap, bgColor = null) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  f.primaryAxisSizingMode = 'AUTO';
  f.counterAxisSizingMode = 'AUTO';
  f.paddingTop = padT;
  f.paddingRight = padR;
  f.paddingBottom = padB;
  f.paddingLeft = padL;
  f.itemSpacing = gap;
  f.fills = bgColor ? solid(bgColor) : [];
  return f;
}

function makeButton(fonts, label, bgColor, textColor, borderColor = null, h = 56, px = 24) {
  const btn = makeAutoFrame('Btn/' + label, 'HORIZONTAL', 0, px, 0, px, 8, bgColor);
  btn.primaryAxisAlignItems = 'CENTER';
  btn.counterAxisAlignItems = 'CENTER';
  btn.primaryAxisSizingMode = 'AUTO';
  btn.counterAxisSizingMode = 'FIXED';
  btn.resize(120, h);
  btn.cornerRadius = 8;
  if (borderColor) {
    btn.strokes = solid(borderColor);
    btn.strokeWeight = 2;
  }
  const t = makeText(fonts, label, 16, 'Bold', textColor);
  btn.appendChild(t);
  return btn;
}

function makeChip(fonts, label, selected = false, onDark = false) {
  const bg = selected ? C.violet : C.white;
  const fg = selected ? C.white : C.black;
  const border = selected ? C.violet : (onDark ? C.yellow : C.violet);
  const chip = makeAutoFrame('Chip/' + label, 'HORIZONTAL', 10, 16, 10, 16, 6, bg);
  chip.cornerRadius = 8;
  chip.strokes = solid(border);
  chip.strokeWeight = 2;
  const t = makeText(fonts, label, 15, 'Bold', fg);
  chip.appendChild(t);
  return chip;
}

function makeImageSlot(fonts, name, w, h, label, bgColor = C.magenta, radiusTL = 0, radiusBL = 0) {
  const rect = figma.createFrame();
  rect.name = name;
  rect.resize(w, h);
  rect.fills = solid(bgColor, 0.25);
  rect.strokes = solid(C.violet);
  rect.strokeWeight = 2;
  rect.topLeftRadius = radiusTL;
  rect.bottomLeftRadius = radiusBL;
  rect.topRightRadius = 0;
  rect.bottomRightRadius = 0;
  rect.clipsContent = true;
  return rect;
}

function makeNavDesktop(fonts, activeLink = 'Home') {
  const nav = makeAutoFrame('Nav (Desktop)', 'HORIZONTAL', 20, 64, 20, 64, 32, C.violet);
  nav.counterAxisAlignItems = 'CENTER';
  nav.primaryAxisAlignItems = 'SPACE_BETWEEN';
  nav.primaryAxisSizingMode = 'FIXED';
  nav.counterAxisSizingMode = 'FIXED';
  nav.resize(1440, 88);

  const brand = makeText(fonts, 'Wagtail Hollow Pet Lodge', 22, 'Extra Bold', C.white);
  nav.appendChild(brand);

  const links = makeAutoFrame('NavLinks', 'HORIZONTAL', 0, 0, 0, 0, 24, null);
  links.counterAxisAlignItems = 'CENTER';
  const items = ['Boarding', 'Daycare & Grooming', 'Before You Arrive', 'A Day at the Lodge', 'Stay Updates', 'Staff'];
  for (const item of items) {
    const t = makeText(fonts, item, 15, item === activeLink ? 'Extra Bold' : 'Semi Bold', item === activeLink ? C.yellow : C.white);
    links.appendChild(t);
  }
  const themeBtn = makeAutoFrame('ThemeToggle', 'HORIZONTAL', 0, 0, 0, 0, 0, C.violet);
  themeBtn.primaryAxisSizingMode = 'FIXED';
  themeBtn.counterAxisSizingMode = 'FIXED';
  themeBtn.resize(44, 44);
  themeBtn.cornerRadius = 8;
  themeBtn.strokes = solid(C.yellow);
  themeBtn.strokeWeight = 2;
  themeBtn.primaryAxisAlignItems = 'CENTER';
  themeBtn.counterAxisAlignItems = 'CENTER';
  themeBtn.appendChild(makeText(fonts, '☀', 16, 'Bold', C.yellow));
  links.appendChild(themeBtn);

  const bookBtn = makeButton(fonts, 'Book', C.orange, C.black, null, 48, 24);
  links.appendChild(bookBtn);

  nav.appendChild(links);
  return nav;
}

function makeFooterDesktop(fonts) {
  const footer = makeAutoFrame('Footer', 'VERTICAL', 48, 64, 48, 64, 24, C.violet);
  footer.primaryAxisSizingMode = 'AUTO';
  footer.counterAxisSizingMode = 'FIXED';
  footer.resize(1440, 220);

  const topRow = makeAutoFrame('FooterTop', 'HORIZONTAL', 0, 0, 0, 0, 32, null);
  topRow.primaryAxisSizingMode = 'FIXED';
  topRow.counterAxisSizingMode = 'AUTO';
  topRow.resize(1312, 40);
  topRow.primaryAxisAlignItems = 'SPACE_BETWEEN';
  topRow.counterAxisAlignItems = 'CENTER';

  const brandBlock = makeAutoFrame('FooterBrand', 'VERTICAL', 0, 0, 0, 0, 6, null);
  brandBlock.appendChild(makeText(fonts, 'Wagtail Hollow Pet Lodge', 22, 'Extra Bold', C.white));
  brandBlock.appendChild(makeText(fonts, 'Australia · Known by name, from the first hello.', 15, 'Regular', C.yellow));
  topRow.appendChild(brandBlock);

  const fLinks = makeAutoFrame('FooterLinks', 'HORIZONTAL', 0, 0, 0, 0, 24, null);
  for (const lbl of ['Boarding', 'Daycare & Grooming', 'Before You Arrive', 'A Day at the Lodge', 'Book', 'Stay Updates', 'Staff']) {
    fLinks.appendChild(makeText(fonts, lbl, 15, 'Semi Bold', C.white));
  }
  topRow.appendChild(fLinks);
  footer.appendChild(topRow);

  const rule = figma.createRectangle();
  rule.name = 'FooterRule';
  rule.resize(1312, 2);
  rule.fills = solid(C.yellow);
  footer.appendChild(rule);

  footer.appendChild(makeText(fonts, 'The look and the features can all change to suit you.', 15, 'Regular', C.white, 1312));
  return footer;
}

function buildLuggageTag(fonts, dogName = 'Pepper', showInput = true) {
  const wrap = figma.createFrame();
  wrap.name = 'HangingLuggageTag';
  wrap.resize(360, 420);
  wrap.fills = [];
  wrap.clipsContent = false;

  // Pink rope from top
  const rope = figma.createRectangle();
  rope.name = 'PinkRope';
  rope.resize(8, 72);
  rope.x = 176;
  rope.y = 0;
  rope.fills = solid(C.pink);
  wrap.appendChild(rope);

  // Yellow tag body
  const tag = makeAutoFrame('TagCard', 'VERTICAL', 36, 28, 28, 28, 16, C.yellow);
  tag.x = 0;
  tag.y = 56;
  tag.primaryAxisSizingMode = 'AUTO';
  tag.counterAxisSizingMode = 'FIXED';
  tag.resize(360, 340);
  tag.cornerRadius = 16;
  tag.strokes = solid(C.violet);
  tag.strokeWeight = 2;

  // Punched hole
  const hole = figma.createEllipse();
  hole.name = 'PunchedHole';
  hole.resize(20, 20);
  hole.x = 170;
  hole.y = 66;
  hole.fills = solid(C.violet);
  hole.strokes = solid(C.pink);
  hole.strokeWeight = 3;

  tag.appendChild(makeText(fonts, 'LUGGAGE TAG · FIRST HELLO', 12, 'Bold', C.violet, 304));
  tag.appendChild(makeText(fonts, dogName, 44, 'Extra Bold', C.violet, 304, 50));

  if (showInput) {
    tag.appendChild(makeText(fonts, "Tell us your dog's name", 15, 'Semi Bold', C.black, 304));
    const inputBox = makeAutoFrame('NameInput', 'HORIZONTAL', 14, 16, 14, 16, 8, C.white);
    inputBox.primaryAxisSizingMode = 'FIXED';
    inputBox.counterAxisSizingMode = 'AUTO';
    inputBox.resize(304, 48);
    inputBox.cornerRadius = 8;
    inputBox.strokes = solid(C.violet);
    inputBox.strokeWeight = 2;
    inputBox.appendChild(makeText(fonts, dogName, 18, 'Bold', C.black));
    tag.appendChild(inputBox);
    const cta = makeButton(fonts, 'Start profile', C.orange, C.black, null, 52, 24);
    cta.primaryAxisSizingMode = 'FIXED';
    cta.resize(304, 52);
    tag.appendChild(cta);
  }

  wrap.appendChild(tag);
  wrap.appendChild(hole);
  return wrap;
}

return (async () => {
  const fonts = await loadFonts();
  const page = figma.currentPage;
  page.name = 'Wagtail Hollow Pet Lodge';
  const imageSlots = {};

  // =========================================================================
  // 1. HOME (DESKTOP 1440)
  // =========================================================================
  const homeD = makeAutoFrame('Home (Desktop 1440)', 'VERTICAL', 0, 0, 0, 0, 0, C.white);
  homeD.x = 0;
  homeD.y = 0;
  homeD.primaryAxisSizingMode = 'AUTO';
  homeD.counterAxisSizingMode = 'FIXED';
  homeD.resize(1440, 100);
  page.appendChild(homeD);

  homeD.appendChild(makeNavDesktop(fonts, 'Home'));

  // Hero band (absolute positioning inside fixed 1440x780 frame for photo bleed & hanging tag)
  const heroBand = figma.createFrame();
  heroBand.name = 'HeroBand (Violet)';
  heroBand.resize(1440, 780);
  heroBand.fills = solid(C.violet);
  heroBand.clipsContent = true;

  // Left text stack
  const heroLeft = makeAutoFrame('HeroCopy', 'VERTICAL', 0, 0, 0, 0, 48, null);
  heroLeft.x = 64;
  heroLeft.y = 110;
  heroLeft.primaryAxisSizingMode = 'AUTO';
  heroLeft.counterAxisSizingMode = 'FIXED';
  heroLeft.resize(580, 420);

  const h1 = makeText(fonts, 'Known by name,\nfrom the first\nhello.', 72, 'Extra Bold', C.white, 580, 78);
  heroLeft.appendChild(h1);

  const intro = makeText(
    fonts,
    'Every dog has a quirk: anxious at doors, fussy about food, tablets twice a day. Tell us their name and what makes them feel at home before you even pick a date.',
    18,
    'Regular',
    C.white,
    540,
    28
  );
  heroLeft.appendChild(intro);

  const heroBtns = makeAutoFrame('HeroActions', 'HORIZONTAL', 0, 0, 0, 0, 16, null);
  heroBtns.appendChild(makeButton(fonts, 'Book a stay', C.orange, C.black, null, 56, 28));
  heroBtns.appendChild(makeButton(fonts, 'A day at the lodge', C.violet, C.white, C.yellow, 56, 24));
  heroLeft.appendChild(heroBtns);

  heroBand.appendChild(heroLeft);

  // Right 2/5 photo (576px wide, flush top/right/bottom, left corners rounded 24px)
  const heroPhoto = makeImageSlot(fonts, 'HERO_IMAGE (pet-hero.jpg)', 576, 780, 'pet-hero.jpg', C.yellow, 24, 24);
  heroPhoto.x = 864;
  heroPhoto.y = 0;
  heroBand.appendChild(heroPhoto);
  imageSlots['pet-hero.jpg (Home Desktop)'] = heroPhoto.id;

  // Hanging yellow luggage tag beside seam (clear of H1 and intro, overlapping empty lawn on left of photo)
  const heroTag = buildLuggageTag(fonts, 'Pepper', true);
  heroTag.x = 668;
  heroTag.y = 0;
  heroBand.appendChild(heroTag);

  homeD.appendChild(heroBand);

  // Band 2: Three stays on Yellow (#FFE14D)
  const staysBand = makeAutoFrame('ThreeStaysBand (Yellow)', 'VERTICAL', 80, 64, 80, 64, 40, C.yellow);
  staysBand.primaryAxisSizingMode = 'AUTO';
  staysBand.counterAxisSizingMode = 'FIXED';
  staysBand.resize(1440, 520);

  staysBand.appendChild(makeText(fonts, 'Three stays, built around one dog at a time', 44, 'Extra Bold', C.violet, 900, 50));
  const staysRow = makeAutoFrame('StaysRow', 'HORIZONTAL', 0, 0, 0, 0, 32, null);
  staysRow.primaryAxisSizingMode = 'FIXED';
  staysRow.counterAxisSizingMode = 'AUTO';
  staysRow.resize(1312, 340);
  staysRow.counterAxisAlignItems = 'MIN';

  const stayData = [
    { title: 'Boarding', padB: 56, body: 'Quiet painted-timber suites with raised beds, your dog’s own food schedule and a first-time trial day so overnight stays never feel strange.' },
    { title: 'Daycare', padB: 32, body: 'Small-group lawn play behind sunny violet slats, shaded paddling pools and unhurried rest periods matched to your dog’s pace.' },
    { title: 'Grooming', padB: 72, body: 'Warm bath, gentle blow-dry and tidy-up at the end of a stay or as a standalone visit, with one carer from start to finish.' },
  ];
  for (const s of stayData) {
    const card = makeAutoFrame('StayCard/' + s.title, 'VERTICAL', 0, 0, s.padB, 0, 0, C.white);
    card.primaryAxisSizingMode = 'AUTO';
    card.counterAxisSizingMode = 'FIXED';
    card.resize(416, 280);
    card.cornerRadius = 8;

    const topRule = figma.createRectangle();
    topRule.name = 'VioletTopRule';
    topRule.resize(416, 6);
    topRule.fills = solid(C.violet);
    card.appendChild(topRule);

    const inner = makeAutoFrame('CardInner', 'VERTICAL', 28, 28, 0, 28, 16, null);
    inner.primaryAxisSizingMode = 'AUTO';
    inner.counterAxisSizingMode = 'FIXED';
    inner.resize(416, 200);
    inner.appendChild(makeText(fonts, s.title, 32, 'Extra Bold', C.violet, 360));
    inner.appendChild(makeText(fonts, s.body, 18, 'Regular', C.black, 360, 27));
    inner.appendChild(makeText(fonts, 'Get a quote →', 16, 'Extra Bold', C.violet, 360));
    card.appendChild(inner);
    staysRow.appendChild(card);
  }
  staysBand.appendChild(staysRow);
  homeD.appendChild(staysBand);

  // Band 3: First time staying with us? (Yellow with pink rope connecting 1, 2, 3)
  const firstBand = makeAutoFrame('FirstTimeBand (Yellow)', 'VERTICAL', 64, 64, 80, 64, 32, C.yellow);
  firstBand.primaryAxisSizingMode = 'AUTO';
  firstBand.counterAxisSizingMode = 'FIXED';
  firstBand.resize(1440, 360);
  firstBand.appendChild(makeText(fonts, 'First time staying with us?', 40, 'Extra Bold', C.violet, 900, 46));

  const ropeLine = figma.createRectangle();
  ropeLine.name = 'PinkRopeConnector';
  ropeLine.resize(1312, 8);
  ropeLine.fills = solid(C.pink);
  firstBand.appendChild(ropeLine);

  const stepsRow = makeAutoFrame('StepsRow', 'HORIZONTAL', 0, 0, 0, 0, 40, null);
  stepsRow.primaryAxisSizingMode = 'FIXED';
  stepsRow.counterAxisSizingMode = 'AUTO';
  stepsRow.resize(1312, 180);
  const steps = [
    { n: '1', t: 'Tell us', d: 'Share your dog’s name, weight band, nervous triggers, food and tablets.' },
    { n: '2', t: 'Trial day', d: 'First-time boarders come for a relaxed daytime visit before their first night.' },
    { n: '3', t: 'Your stay', d: 'Drop off in your chosen window, get timed updates and a calm pick-up.' },
  ];
  for (const st of steps) {
    const col = makeAutoFrame('Step/' + st.n, 'VERTICAL', 0, 0, 0, 0, 10, null);
    col.primaryAxisSizingMode = 'AUTO';
    col.counterAxisSizingMode = 'FIXED';
    col.resize(410, 160);
    col.appendChild(makeText(fonts, st.n, 64, 'Extra Bold', C.violet));
    col.appendChild(makeText(fonts, st.t, 24, 'Extra Bold', C.violet, 410));
    col.appendChild(makeText(fonts, st.d, 18, 'Regular', C.black, 410, 27));
    stepsRow.appendChild(col);
  }
  firstBand.appendChild(stepsRow);
  homeD.appendChild(firstBand);

  // Band 4: A day at the lodge (Violet) with timeline + pet-prep.jpg + overlapping packing card
  const dayBand = figma.createFrame();
  dayBand.name = 'DayAtLodgeBand (Violet)';
  dayBand.resize(1440, 760);
  dayBand.fills = solid(C.violet);

  const dayHeader = makeAutoFrame('DayHeader', 'VERTICAL', 0, 0, 0, 0, 16, null);
  dayHeader.x = 64;
  dayHeader.y = 64;
  dayHeader.primaryAxisSizingMode = 'AUTO';
  dayHeader.counterAxisSizingMode = 'FIXED';
  dayHeader.resize(1312, 120);
  dayHeader.appendChild(makeText(fonts, 'A day at the lodge', 44, 'Extra Bold', C.white, 800, 50));
  dayHeader.appendChild(makeText(fonts, 'Drag the handle to see how the day flows from breakfast prep to evening quiet time.', 18, 'Regular', C.white, 700));
  dayBand.appendChild(dayHeader);

  // Thick yellow timeline bar + white handle
  const track = figma.createRectangle();
  track.name = 'TimelineTrack';
  track.x = 64;
  track.y = 196;
  track.resize(1312, 16);
  track.cornerRadius = 8;
  track.fills = solid(C.yellow);
  dayBand.appendChild(track);

  const handle = figma.createEllipse();
  handle.name = 'TimelineHandle';
  handle.x = 180;
  handle.y = 184;
  handle.resize(40, 40);
  handle.fills = solid(C.white);
  handle.strokes = solid(C.pink);
  handle.strokeWeight = 4;
  dayBand.appendChild(handle);

  const timeReadout = makeText(fonts, '7:30 am — Breakfast & morning tablets', 32, 'Extra Bold', C.white, 1312);
  timeReadout.x = 64;
  timeReadout.y = 244;
  dayBand.appendChild(timeReadout);

  // pet-prep.jpg flush left, 3:2 crop (840x560 -> scaled 660x440 at y=310)
  const prepPhoto = makeImageSlot(fonts, 'PREP_IMAGE (pet-prep.jpg)', 660, 440, 'pet-prep.jpg', C.yellow);
  prepPhoto.x = 0;
  prepPhoto.y = 320;
  dayBand.appendChild(prepPhoto);
  imageSlots['pet-prep.jpg (Home Desktop)'] = prepPhoto.id;

  // White packing-list card overlapping right edge of prepPhoto (empty steel bench, never over tubs)
  const packCard = makeAutoFrame('PackingListCard', 'VERTICAL', 0, 0, 28, 0, 0, C.white);
  packCard.x = 560;
  packCard.y = 360;
  packCard.primaryAxisSizingMode = 'AUTO';
  packCard.counterAxisSizingMode = 'FIXED';
  packCard.resize(816, 320);
  packCard.cornerRadius = 8;

  const packRule = figma.createRectangle();
  packRule.resize(816, 6);
  packRule.fills = solid(C.violet);
  packCard.appendChild(packRule);

  const packInner = makeAutoFrame('PackInner', 'VERTICAL', 28, 32, 0, 32, 14, null);
  packInner.primaryAxisSizingMode = 'AUTO';
  packInner.counterAxisSizingMode = 'FIXED';
  packInner.resize(816, 260);
  packInner.appendChild(makeText(fonts, 'Before you arrive — laminated prep & checklist', 26, 'Extra Bold', C.violet, 752));
  packInner.appendChild(makeText(fonts, 'We need a current vaccination record before the first stay. Every dog gets their own labelled food tubs and laminated feed chart on the prep bench.', 18, 'Regular', C.black, 752, 27));
  const packChips = makeAutoFrame('PackItems', 'HORIZONTAL', 0, 0, 0, 0, 12, null);
  for (const it of ['Current C5 record', 'Labelled food tubs', 'Tablet dose chart', 'Own blanket']) {
    packChips.appendChild(makeChip(fonts, it, false));
  }
  packInner.appendChild(packChips);
  packCard.appendChild(packInner);
  dayBand.appendChild(packCard);

  homeD.appendChild(dayBand);

  // Band 5: Boarding suites (Yellow) — copy lined up with photo door tag + flush-right suite photo
  const suiteBand = figma.createFrame();
  suiteBand.name = 'BoardingSuitesBand (Yellow)';
  suiteBand.resize(1440, 580);
  suiteBand.fills = solid(C.yellow);

  const suiteCopy = makeAutoFrame('SuiteCopy', 'VERTICAL', 0, 0, 0, 0, 20, null);
  suiteCopy.x = 64;
  suiteCopy.y = 96; // aligned with door tag height
  suiteCopy.primaryAxisSizingMode = 'AUTO';
  suiteCopy.counterAxisSizingMode = 'FIXED';
  suiteCopy.resize(640, 400);
  suiteCopy.appendChild(makeText(fonts, 'Boarding suites sized for your dog', 40, 'Extra Bold', C.violet, 640, 46));
  suiteCopy.appendChild(makeText(fonts, 'Painted violet timber slats, a raised yellow bed with a folded blanket, an enamel bowl and your dog’s name tag on the door.', 18, 'Regular', C.black, 600, 27));
  suiteCopy.appendChild(makeText(fonts, 'Select your dog’s weight band', 16, 'Extra Bold', C.violet, 600));

  const weightRow = makeAutoFrame('WeightBands', 'HORIZONTAL', 0, 0, 0, 0, 12, null);
  weightRow.appendChild(makeChip(fonts, 'Under 10 kg', false));
  weightRow.appendChild(makeChip(fonts, '10–25 kg', true));
  weightRow.appendChild(makeChip(fonts, '25–40 kg', false));
  weightRow.appendChild(makeChip(fonts, 'Over 40 kg', false));
  suiteCopy.appendChild(weightRow);

  const suitePreview = makeAutoFrame('SuiteSizeBox', 'VERTICAL', 16, 20, 16, 20, 6, C.white);
  suitePreview.cornerRadius = 8;
  suitePreview.strokes = solid(C.violet);
  suitePreview.strokeWeight = 2;
  suitePreview.appendChild(makeText(fonts, 'Standard Suite · 10–25 kg', 18, 'Extra Bold', C.violet));
  suitePreview.appendChild(makeText(fonts, '2.4 m × 2.8 m indoor timber suite + private shaded yard · Fees on request', 16, 'Regular', C.black));
  suiteCopy.appendChild(suitePreview);

  suiteBand.appendChild(suiteCopy);

  const suitePhoto = makeImageSlot(fonts, 'SUITE_IMAGE (pet-suite.jpg)', 640, 580, 'pet-suite.jpg', C.violet);
  suitePhoto.x = 800;
  suitePhoto.y = 0;
  suiteBand.appendChild(suitePhoto);
  imageSlots['pet-suite.jpg (Home Desktop)'] = suitePhoto.id;

  homeD.appendChild(suiteBand);

  // Band 6: Visit & FAQ (White)
  const faqBand = makeAutoFrame('FAQBand (White)', 'VERTICAL', 72, 64, 72, 64, 24, C.white);
  faqBand.primaryAxisSizingMode = 'AUTO';
  faqBand.counterAxisSizingMode = 'FIXED';
  faqBand.resize(1440, 420);
  faqBand.appendChild(makeText(fonts, 'Visit & common questions', 40, 'Extra Bold', C.violet, 800, 46));

  const faqs = [
    'Why do first-time boarders start with a trial day?',
    'How do you handle tablets, special diets and anxious dogs?',
    'What vaccination record do we need before arrival?',
    'How are fees confirmed after I build my dog’s profile?',
  ];
  for (const q of faqs) {
    const row = makeAutoFrame('FAQRow', 'HORIZONTAL', 20, 0, 20, 0, 16, C.white);
    row.primaryAxisSizingMode = 'FIXED';
    row.counterAxisSizingMode = 'AUTO';
    row.resize(1312, 64);
    row.primaryAxisAlignItems = 'SPACE_BETWEEN';
    row.counterAxisAlignItems = 'CENTER';
    row.strokes = solid(C.violet);
    row.strokeBottomWeight = 2;
    row.strokeTopWeight = 0;
    row.strokeLeftWeight = 0;
    row.strokeRightWeight = 0;
    row.appendChild(makeText(fonts, q, 20, 'Bold', C.black, 1180));
    const plus = makeAutoFrame('PlusMarker', 'HORIZONTAL', 0, 0, 0, 0, 0, C.yellow);
    plus.primaryAxisSizingMode = 'FIXED';
    plus.counterAxisSizingMode = 'FIXED';
    plus.resize(36, 36);
    plus.cornerRadius = 8;
    plus.primaryAxisAlignItems = 'CENTER';
    plus.counterAxisAlignItems = 'CENTER';
    plus.appendChild(makeText(fonts, '+', 22, 'Extra Bold', C.violet));
    row.appendChild(plus);
    faqBand.appendChild(row);
  }
  homeD.appendChild(faqBand);

  homeD.appendChild(makeFooterDesktop(fonts));

  // =========================================================================
  // 2. HOME (MOBILE 390)
  // =========================================================================
  const homeM = makeAutoFrame('Home (Mobile 390)', 'VERTICAL', 0, 0, 0, 0, 0, C.violet);
  homeM.x = 1520;
  homeM.y = 0;
  homeM.primaryAxisSizingMode = 'AUTO';
  homeM.counterAxisSizingMode = 'FIXED';
  homeM.resize(390, 100);
  page.appendChild(homeM);

  // Mobile Nav (1 row)
  const mNav = makeAutoFrame('Nav (Mobile 390)', 'HORIZONTAL', 14, 16, 14, 16, 12, C.violet);
  mNav.primaryAxisSizingMode = 'FIXED';
  mNav.counterAxisSizingMode = 'FIXED';
  mNav.resize(390, 68);
  mNav.primaryAxisAlignItems = 'SPACE_BETWEEN';
  mNav.counterAxisAlignItems = 'CENTER';
  mNav.appendChild(makeText(fonts, 'Wagtail Hollow Pet Lodge', 17, 'Extra Bold', C.white));
  const mActions = makeAutoFrame('MobileNavBtns', 'HORIZONTAL', 0, 0, 0, 0, 8, null);
  const mTheme = makeAutoFrame('ThemeBtnM', 'HORIZONTAL', 0, 0, 0, 0, 0, C.violet);
  mTheme.primaryAxisSizingMode = 'FIXED';
  mTheme.counterAxisSizingMode = 'FIXED';
  mTheme.resize(40, 40);
  mTheme.cornerRadius = 8;
  mTheme.strokes = solid(C.yellow);
  mTheme.strokeWeight = 2;
  mTheme.primaryAxisAlignItems = 'CENTER';
  mTheme.counterAxisAlignItems = 'CENTER';
  mTheme.appendChild(makeText(fonts, '☀', 14, 'Bold', C.yellow));
  mActions.appendChild(mTheme);
  const mMenu = makeButton(fonts, 'Menu', C.orange, C.black, null, 40, 14);
  mActions.appendChild(mMenu);
  mNav.appendChild(mActions);
  homeM.appendChild(mNav);

  // Mobile Hero Photo 4:3 full-bleed (390x292)
  const mHeroPhoto = makeImageSlot(fonts, 'HERO_IMAGE_MOBILE (pet-hero.jpg)', 390, 292, 'pet-hero.jpg', C.yellow);
  homeM.appendChild(mHeroPhoto);
  imageSlots['pet-hero.jpg (Home Mobile)'] = mHeroPhoto.id;

  // Mobile Tag + Headline
  const mHeroBody = makeAutoFrame('MobileHeroBody', 'VERTICAL', 20, 16, 36, 16, 20, C.violet);
  mHeroBody.primaryAxisSizingMode = 'AUTO';
  mHeroBody.counterAxisSizingMode = 'FIXED';
  mHeroBody.resize(390, 400);

  const mTag = makeAutoFrame('MobileTag', 'VERTICAL', 20, 20, 20, 20, 12, C.yellow);
  mTag.primaryAxisSizingMode = 'AUTO';
  mTag.counterAxisSizingMode = 'FIXED';
  mTag.resize(358, 180);
  mTag.cornerRadius = 12;
  mTag.strokes = solid(C.pink);
  mTag.strokeWeight = 3;
  mTag.appendChild(makeText(fonts, 'Pepper', 32, 'Extra Bold', C.violet, 318));
  mTag.appendChild(makeText(fonts, "Tell us your dog's name", 15, 'Semi Bold', C.black, 318));
  const mBtn = makeButton(fonts, 'Start profile', C.orange, C.black, null, 52, 20);
  mBtn.primaryAxisSizingMode = 'FIXED';
  mBtn.resize(318, 52);
  mTag.appendChild(mBtn);
  mHeroBody.appendChild(mTag);

  mHeroBody.appendChild(makeText(fonts, 'Known by name, from the first hello.', 38, 'Extra Bold', C.white, 358, 42));
  mHeroBody.appendChild(makeText(fonts, 'Every dog has a quirk. Tell us their name and what makes them feel at home before you even pick a date.', 17, 'Regular', C.white, 358, 25));
  homeM.appendChild(mHeroBody);

  // Mobile Stays
  const mStays = makeAutoFrame('MobileStays (Yellow)', 'VERTICAL', 36, 16, 36, 16, 16, C.yellow);
  mStays.primaryAxisSizingMode = 'AUTO';
  mStays.counterAxisSizingMode = 'FIXED';
  mStays.resize(390, 300);
  mStays.appendChild(makeText(fonts, 'Three stays', 28, 'Extra Bold', C.violet, 358));
  for (const st of ['Boarding', 'Daycare', 'Grooming']) {
    const mc = makeAutoFrame('MStay/' + st, 'VERTICAL', 20, 20, 20, 20, 8, C.white);
    mc.primaryAxisSizingMode = 'AUTO';
    mc.counterAxisSizingMode = 'FIXED';
    mc.resize(358, 100);
    mc.cornerRadius = 8;
    mc.strokes = solid(C.violet);
    mc.strokeTopWeight = 4;
    mc.appendChild(makeText(fonts, st, 22, 'Extra Bold', C.violet, 318));
    mc.appendChild(makeText(fonts, 'Get a quote →', 16, 'Bold', C.black, 318));
    mStays.appendChild(mc);
  }
  homeM.appendChild(mStays);

  // Mobile Suite Photo on top, then copy
  const mSuitePhoto = makeImageSlot(fonts, 'SUITE_IMAGE_MOBILE (pet-suite.jpg)', 390, 260, 'pet-suite.jpg', C.violet);
  homeM.appendChild(mSuitePhoto);
  imageSlots['pet-suite.jpg (Home Mobile)'] = mSuitePhoto.id;

  const mSuiteCopy = makeAutoFrame('MobileSuiteCopy', 'VERTICAL', 24, 16, 32, 16, 12, C.yellow);
  mSuiteCopy.primaryAxisSizingMode = 'AUTO';
  mSuiteCopy.counterAxisSizingMode = 'FIXED';
  mSuiteCopy.resize(390, 180);
  mSuiteCopy.appendChild(makeText(fonts, 'Boarding suites sized for your dog', 28, 'Extra Bold', C.violet, 358));
  mSuiteCopy.appendChild(makeText(fonts, 'Painted violet timber slats, raised bed and your dog’s name tag on the door.', 17, 'Regular', C.black, 358, 25));
  homeM.appendChild(mSuiteCopy);

  // =========================================================================
  // 3. BOOK & CONFIRMATION (DESKTOP 1440)
  // =========================================================================
  const bookD = makeAutoFrame('Book & Confirmation (Desktop 1440)', 'VERTICAL', 0, 0, 0, 0, 0, C.white);
  bookD.x = 2000;
  bookD.y = 0;
  bookD.primaryAxisSizingMode = 'AUTO';
  bookD.counterAxisSizingMode = 'FIXED';
  bookD.resize(1440, 100);
  page.appendChild(bookD);

  bookD.appendChild(makeNavDesktop(fonts, 'Book'));

  const bookBody = makeAutoFrame('BookColumns', 'HORIZONTAL', 64, 64, 64, 64, 48, C.white);
  bookBody.primaryAxisSizingMode = 'FIXED';
  bookBody.counterAxisSizingMode = 'AUTO';
  bookBody.resize(1440, 720);

  // Left: Profile & Booking Form
  const formCol = makeAutoFrame('ProfileBuilderForm', 'VERTICAL', 0, 0, 0, 0, 24, C.white);
  formCol.primaryAxisSizingMode = 'AUTO';
  formCol.counterAxisSizingMode = 'FIXED';
  formCol.resize(840, 680);
  formCol.appendChild(makeText(fonts, 'Tell us about your dog & pick dates', 40, 'Extra Bold', C.violet, 840, 46));
  formCol.appendChild(makeText(fonts, 'We need a current record before the first stay. Final cost confirmed once we have seen your dog’s profile.', 18, 'Regular', C.black, 840, 27));

  formCol.appendChild(makeText(fonts, 'Stay type', 16, 'Extra Bold', C.violet));
  const stayChips = makeAutoFrame('StayTypeChips', 'HORIZONTAL', 0, 0, 0, 0, 12, null);
  stayChips.appendChild(makeChip(fonts, 'Boarding (includes trial day)', true));
  stayChips.appendChild(makeChip(fonts, 'Daycare', false));
  stayChips.appendChild(makeChip(fonts, 'Grooming', false));
  formCol.appendChild(stayChips);

  formCol.appendChild(makeText(fonts, 'Weight band & temperament', 16, 'Extra Bold', C.violet));
  const tempChips = makeAutoFrame('TempChips', 'HORIZONTAL', 0, 0, 0, 0, 12, null);
  tempChips.appendChild(makeChip(fonts, '10–25 kg', true));
  tempChips.appendChild(makeChip(fonts, 'Desexed: Yes', true));
  tempChips.appendChild(makeChip(fonts, 'Good with dogs', true));
  tempChips.appendChild(makeChip(fonts, 'Shy with strangers', false));
  formCol.appendChild(tempChips);

  // Calendar legend
  const calLegend = makeAutoFrame('CalendarLegend', 'HORIZONTAL', 16, 20, 16, 20, 24, C.yellow);
  calLegend.cornerRadius = 8;
  calLegend.appendChild(makeText(fonts, 'Calendar: White = Open · Pink hatch = Few left · Violet = Full', 16, 'Bold', C.violet));
  formCol.appendChild(calLegend);

  // Add-ons
  const addRow = makeAutoFrame('AddOnsRow', 'HORIZONTAL', 0, 0, 0, 0, 16, null);
  for (const ad of ['Daily walk', 'Extra play session', 'Bath before pick-up', 'Cuddle time']) {
    const ac = makeAutoFrame('Addon/' + ad, 'VERTICAL', 16, 16, 16, 16, 8, C.white);
    ac.cornerRadius = 8;
    ac.strokes = solid(C.violet);
    ac.strokeWeight = 2;
    ac.appendChild(makeText(fonts, ad, 16, 'Bold', C.black));
    ac.appendChild(makeText(fonts, 'Fees on request', 14, 'Regular', C.violet));
    addRow.appendChild(ac);
  }
  formCol.appendChild(addRow);
  formCol.appendChild(makeButton(fonts, 'Confirm booking request', C.orange, C.black, null, 56, 28));
  bookBody.appendChild(formCol);

  // Right: Sticky live tag
  const stickyCol = makeAutoFrame('StickyTagCol', 'VERTICAL', 0, 0, 0, 0, 16, null);
  stickyCol.appendChild(buildLuggageTag(fonts, 'Pepper', false));
  bookBody.appendChild(stickyCol);
  bookD.appendChild(bookBody);

  // Confirmation Wow Band (Yellow) with 5 laminated packing-list cards
  const confBand = makeAutoFrame('ConfirmationWowBand (Yellow)', 'VERTICAL', 64, 64, 72, 64, 28, C.yellow);
  confBand.primaryAxisSizingMode = 'AUTO';
  confBand.counterAxisSizingMode = 'FIXED';
  confBand.resize(1440, 380);
  confBand.appendChild(makeText(fonts, 'Confirmed: Pepper’s luggage tag is on the hook', 36, 'Extra Bold', C.violet, 1000));
  confBand.appendChild(makeText(fonts, 'Packing list — five laminated cards for drop-off', 18, 'Bold', C.black, 800));

  const packCardsRow = makeAutoFrame('FiveLaminatedCards', 'HORIZONTAL', 0, 0, 0, 0, 16, null);
  const packTitles = ['1. C5 vaccination record', '2. Labelled food tubs', '3. Tablets & dose chart', '4. Own blanket or toy', '5. Emergency vet contact'];
  for (const pt of packTitles) {
    const lc = makeAutoFrame('LamCard', 'VERTICAL', 20, 20, 20, 20, 10, C.white);
    lc.primaryAxisSizingMode = 'AUTO';
    lc.counterAxisSizingMode = 'FIXED';
    lc.resize(248, 140);
    lc.cornerRadius = 8;
    lc.strokes = solid(C.violet);
    lc.strokeWeight = 2;
    lc.appendChild(makeText(fonts, pt, 17, 'Extra Bold', C.violet, 208));
    lc.appendChild(makeText(fonts, '✓ Ready for drop-off', 15, 'Semi Bold', C.black, 208));
    packCardsRow.appendChild(lc);
  }
  confBand.appendChild(packCardsRow);
  bookD.appendChild(confBand);
  bookD.appendChild(makeFooterDesktop(fonts));

  // =========================================================================
  // 4. STAY UPDATES & STAFF (DESKTOP 1440)
  // =========================================================================
  const staffD = makeAutoFrame('Stay Updates & Staff (Desktop 1440)', 'VERTICAL', 0, 0, 0, 0, 0, C.violet);
  staffD.x = 3520;
  staffD.y = 0;
  staffD.primaryAxisSizingMode = 'AUTO';
  staffD.counterAxisSizingMode = 'FIXED';
  staffD.resize(1440, 100);
  page.appendChild(staffD);

  staffD.appendChild(makeNavDesktop(fonts, 'Staff'));
  const staffInner = makeAutoFrame('StaffBoard', 'VERTICAL', 56, 64, 72, 64, 28, C.violet);
  staffInner.primaryAxisSizingMode = 'AUTO';
  staffInner.counterAxisSizingMode = 'FIXED';
  staffInner.resize(1440, 620);
  staffInner.appendChild(makeText(fonts, 'Staff Kennel Board — Today', 40, 'Extra Bold', C.white, 900));
  staffInner.appendChild(makeText(fonts, 'Every suite shows the dog’s name, weight band, feed chart status and carer notes.', 18, 'Regular', C.yellow, 900));

  const suiteGrid = makeAutoFrame('KennelGrid', 'HORIZONTAL', 0, 0, 0, 0, 24, null);
  const kennels = [
    { name: 'Pepper', suite: 'Standard Suite 04', note: '10–25 kg · Breakfast finished · Tablet at 7:30 am · Loves the paddling pool' },
    { name: 'Barnaby', suite: 'Small Suite 02', note: 'Under 10 kg · Trial day · Quiet at doors · Own blanket in bed' },
    { name: 'Scout', suite: 'Large Suite 01', note: '25–40 kg · Morning walk done · Two-dog stay with Rosie' },
  ];
  for (const k of kennels) {
    const kc = makeAutoFrame('Kennel/' + k.name, 'VERTICAL', 24, 24, 24, 24, 12, C.white);
    kc.primaryAxisSizingMode = 'AUTO';
    kc.counterAxisSizingMode = 'FIXED';
    kc.resize(420, 200);
    kc.cornerRadius = 8;
    kc.appendChild(makeText(fonts, k.name, 28, 'Extra Bold', C.violet, 372));
    kc.appendChild(makeText(fonts, k.suite, 16, 'Bold', C.magenta, 372));
    kc.appendChild(makeText(fonts, k.note, 17, 'Regular', C.black, 372, 25));
    suiteGrid.appendChild(kc);
  }
  staffInner.appendChild(suiteGrid);
  staffD.appendChild(staffInner);
  staffD.appendChild(makeFooterDesktop(fonts));

  // =========================================================================
  // 5. POTENTIAL A: TAG STACK IN DEPTH (1440)
  // =========================================================================
  const potA = figma.createFrame();
  potA.name = 'Potential A: Tag stack in depth (1440)';
  potA.x = 0;
  potA.y = 4600;
  potA.resize(1440, 900);
  potA.fills = solid(C.violet);
  page.appendChild(potA);

  // Standalone nav (not linked from main nav)
  const potANav = makeAutoFrame('PotANav', 'HORIZONTAL', 24, 64, 24, 64, 32, C.violet);
  potANav.primaryAxisSizingMode = 'FIXED';
  potANav.counterAxisSizingMode = 'FIXED';
  potANav.resize(1440, 80);
  potANav.primaryAxisAlignItems = 'SPACE_BETWEEN';
  potANav.counterAxisAlignItems = 'CENTER';
  potANav.appendChild(makeText(fonts, 'Wagtail Hollow Pet Lodge', 22, 'Extra Bold', C.white));
  const potALinks = makeAutoFrame('PotALinks', 'HORIZONTAL', 0, 0, 0, 0, 24, null);
  for (const l of ['Boarding', 'Daycare', 'Grooming', 'Book', 'Menu']) {
    potALinks.appendChild(makeText(fonts, l, 16, 'Semi Bold', C.white));
  }
  potANav.appendChild(potALinks);
  potA.appendChild(potANav);

  // Back layer tags
  function makeBackTag(label, bg, fg, x, y) {
    const bt = makeAutoFrame('BackTag/' + label, 'HORIZONTAL', 18, 28, 18, 28, 12, bg);
    bt.x = x;
    bt.y = y;
    bt.cornerRadius = 12;
    bt.strokes = solid(C.pink);
    bt.strokeWeight = 3;
    bt.appendChild(makeText(fonts, '○  ' + label, 22, 'Extra Bold', fg));
    return bt;
  }
  potA.appendChild(makeBackTag('Daycare', C.yellow, C.violet, 620, 140));
  potA.appendChild(makeBackTag('Grooming', C.yellow, C.violet, 1140, 120));
  potA.appendChild(makeBackTag('Boarding', C.magenta, C.white, 560, 740));
  potA.appendChild(makeBackTag('Trial day', C.orange, C.black, 1140, 720));

  // Middle layer photo
  const potAPhoto = makeImageSlot(fonts, 'POTENTIAL_A_HERO (pet-hero.jpg)', 540, 700, 'pet-hero.jpg', C.yellow, 24, 24);
  potAPhoto.x = 780;
  potAPhoto.y = 120;
  potA.appendChild(potAPhoto);
  imageSlots['pet-hero.jpg (Potential A)'] = potAPhoto.id;

  // Pink rope across
  const potARope = figma.createRectangle();
  potARope.name = 'PotARope';
  potARope.x = 340;
  potARope.y = 0;
  potARope.resize(10, 180);
  potARope.fills = solid(C.pink);
  potA.appendChild(potARope);

  // Front layer giant yellow tag
  const frontTag = makeAutoFrame('FrontHeadlineTag', 'VERTICAL', 44, 40, 40, 40, 24, C.yellow);
  frontTag.x = 80;
  frontTag.y = 160;
  frontTag.primaryAxisSizingMode = 'AUTO';
  frontTag.counterAxisSizingMode = 'FIXED';
  frontTag.resize(580, 480);
  frontTag.cornerRadius = 20;
  frontTag.strokes = solid(C.violet);
  frontTag.strokeWeight = 3;
  frontTag.appendChild(makeText(fonts, 'Known by name, from the first hello.', 56, 'Extra Bold', C.violet, 500, 62));
  frontTag.appendChild(makeText(fonts, 'Tell us your dog’s name and we will start the profile.', 20, 'Regular', C.black, 500, 28));
  frontTag.appendChild(makeButton(fonts, "Start your dog's profile", C.orange, C.black, null, 56, 28));
  potA.appendChild(frontTag);

  // =========================================================================
  // 6. POTENTIAL B: OWNER STAY UPDATES (1440)
  // =========================================================================
  const potB = makeAutoFrame('Potential B: Owner stay updates (1440)', 'VERTICAL', 0, 0, 0, 0, 0, C.white);
  potB.x = 1520;
  potB.y = 4600;
  potB.primaryAxisSizingMode = 'AUTO';
  potB.counterAxisSizingMode = 'FIXED';
  potB.resize(1440, 900);
  page.appendChild(potB);

  const potBHead = makeAutoFrame('PotBHeader', 'HORIZONTAL', 20, 64, 20, 64, 32, C.violet);
  potBHead.primaryAxisSizingMode = 'FIXED';
  potBHead.counterAxisSizingMode = 'FIXED';
  potBHead.resize(1440, 80);
  potBHead.primaryAxisAlignItems = 'SPACE_BETWEEN';
  potBHead.counterAxisAlignItems = 'CENTER';
  potBHead.appendChild(makeText(fonts, 'Wagtail Hollow Pet Lodge', 22, 'Extra Bold', C.white));
  potBHead.appendChild(makeText(fonts, 'Stay updates · Today', 18, 'Bold', C.yellow));
  potB.appendChild(potBHead);

  const potBCols = makeAutoFrame('PotBColumns', 'HORIZONTAL', 0, 0, 0, 0, 0, C.white);
  potBCols.primaryAxisSizingMode = 'FIXED';
  potBCols.counterAxisSizingMode = 'AUTO';
  potBCols.resize(1440, 820);

  // Left: Violet
  const colL = makeAutoFrame('LeftCol (Violet)', 'VERTICAL', 32, 32, 32, 32, 24, C.violet);
  colL.primaryAxisSizingMode = 'AUTO';
  colL.counterAxisSizingMode = 'FIXED';
  colL.resize(440, 820);
  colL.appendChild(buildLuggageTag(fonts, 'Pepper', false));
  const carerNote = makeAutoFrame('FromTheCarer', 'VERTICAL', 20, 20, 20, 20, 10, C.white);
  carerNote.primaryAxisSizingMode = 'AUTO';
  carerNote.counterAxisSizingMode = 'FIXED';
  carerNote.resize(376, 160);
  carerNote.cornerRadius = 8;
  carerNote.appendChild(makeText(fonts, 'From the carer', 18, 'Extra Bold', C.violet, 336));
  carerNote.appendChild(makeText(fonts, 'Pepper settled in well and had a good rest after lunch. She is happy with the yard and the paddling pool.', 17, 'Regular', C.black, 336, 25));
  colL.appendChild(carerNote);
  potBCols.appendChild(colL);

  // Centre: Yellow
  const colC = makeAutoFrame('CentreCol (Yellow)', 'VERTICAL', 32, 32, 32, 32, 16, C.yellow);
  colC.primaryAxisSizingMode = 'AUTO';
  colC.counterAxisSizingMode = 'FIXED';
  colC.resize(560, 820);
  colC.appendChild(makeText(fonts, 'Today at the lodge', 32, 'Extra Bold', C.violet, 496));

  const logItems = [
    ['7:30 am', 'Breakfast, ate everything'],
    ['8:30 am', 'Settle in the suite'],
    ['10:00 am', 'Play yard session'],
    ['12:00 pm', 'Lunch'],
    ['1:00 pm', 'Rest and quiet time'],
    ['3:00 pm', 'Walk (Today · current)'],
    ['4:30 pm', 'Cuddle time'],
    ['5:30 pm', 'Evening feed'],
  ];
  for (const [tm, act] of logItems) {
    const isNow = tm === '3:00 pm';
    const entry = makeAutoFrame('LogEntry', 'HORIZONTAL', 12, 16, 12, 16, 16, C.white);
    entry.primaryAxisSizingMode = 'FIXED';
    entry.counterAxisSizingMode = 'AUTO';
    entry.resize(496, 48);
    entry.cornerRadius = 8;
    if (isNow) {
      entry.strokes = solid(C.magenta);
      entry.strokeLeftWeight = 8;
      entry.strokeTopWeight = 0;
      entry.strokeRightWeight = 0;
      entry.strokeBottomWeight = 0;
    }
    entry.appendChild(makeText(fonts, tm, 15, 'Extra Bold', isNow ? C.magenta : C.violet));
    entry.appendChild(makeText(fonts, act, 15, 'Semi Bold', C.black));
    colC.appendChild(entry);
  }
  const msgStrip = makeAutoFrame('MessageStrip', 'HORIZONTAL', 12, 12, 12, 12, 12, C.white);
  msgStrip.primaryAxisSizingMode = 'FIXED';
  msgStrip.counterAxisSizingMode = 'AUTO';
  msgStrip.resize(496, 64);
  msgStrip.cornerRadius = 8;
  msgStrip.primaryAxisAlignItems = 'SPACE_BETWEEN';
  msgStrip.counterAxisAlignItems = 'CENTER';
  msgStrip.appendChild(makeText(fonts, 'Send a message to the lodge…', 15, 'Regular', C.black));
  msgStrip.appendChild(makeButton(fonts, 'Send', C.orange, C.black, null, 44, 20));
  colC.appendChild(msgStrip);
  potBCols.appendChild(colC);

  // Right: White photos
  const colR = makeAutoFrame('RightCol (White)', 'VERTICAL', 32, 32, 32, 32, 16, C.white);
  colR.primaryAxisSizingMode = 'AUTO';
  colR.counterAxisSizingMode = 'FIXED';
  colR.resize(440, 820);
  colR.appendChild(makeText(fonts, "Today's photos", 28, 'Extra Bold', C.violet, 376));
  const pb1 = makeImageSlot(fonts, 'POTENTIAL_B_HERO (pet-hero.jpg)', 376, 220, 'pet-hero.jpg', C.yellow);
  const pb2 = makeImageSlot(fonts, 'POTENTIAL_B_SUITE (pet-suite.jpg)', 376, 220, 'pet-suite.jpg', C.violet);
  const pb3 = makeImageSlot(fonts, 'POTENTIAL_B_PREP (pet-prep.jpg)', 376, 220, 'pet-prep.jpg', C.pink);
  colR.appendChild(pb1);
  colR.appendChild(pb2);
  colR.appendChild(pb3);
  imageSlots['pet-hero.jpg (Potential B)'] = pb1.id;
  imageSlots['pet-suite.jpg (Potential B)'] = pb2.id;
  imageSlots['pet-prep.jpg (Potential B)'] = pb3.id;
  potBCols.appendChild(colR);
  potB.appendChild(potBCols);

  // =========================================================================
  // 7. INTERACTIVE STATES & PALETTE STRIP
  // =========================================================================
  const statesFrame = makeAutoFrame('Interactive States & Palette Strip', 'VERTICAL', 40, 40, 40, 40, 28, C.white);
  statesFrame.x = 3040;
  statesFrame.y = 4600;
  statesFrame.primaryAxisSizingMode = 'AUTO';
  statesFrame.counterAxisSizingMode = 'AUTO';
  page.appendChild(statesFrame);

  statesFrame.appendChild(makeText(fonts, 'Tropical Punch Palette & Interactive States', 32, 'Extra Bold', C.violet));

  const swatchRow = makeAutoFrame('PaletteSwatches', 'HORIZONTAL', 0, 0, 0, 0, 16, null);
  const swatches = [
    ['#FFE14D Yellow', C.yellow, C.black],
    ['#FF9F1C Orange', C.orange, C.black],
    ['#FF4F79 Pink', C.pink, C.black],
    ['#B5179E Magenta', C.magenta, C.white],
    ['#5A189A Violet', C.violet, C.white],
  ];
  for (const [lbl, bg, fg] of swatches) {
    const sw = makeAutoFrame('Swatch/' + lbl, 'HORIZONTAL', 16, 20, 16, 20, 8, bg);
    sw.cornerRadius = 8;
    sw.appendChild(makeText(fonts, lbl, 15, 'Bold', fg));
    swatchRow.appendChild(sw);
  }
  statesFrame.appendChild(swatchRow);

  const btnStates = makeAutoFrame('ButtonChipStates', 'HORIZONTAL', 0, 0, 0, 0, 16, null);
  btnStates.appendChild(makeButton(fonts, 'Default', C.orange, C.black, null, 56, 24));
  const hoverBtn = makeButton(fonts, 'Hover', C.orange, C.black, C.violet, 56, 24);
  hoverBtn.strokeWeight = 3;
  btnStates.appendChild(hoverBtn);
  const focusBtn = makeButton(fonts, 'Focus (3px)', C.orange, C.black, C.violet, 56, 24);
  focusBtn.strokeWeight = 3;
  btnStates.appendChild(focusBtn);
  btnStates.appendChild(makeChip(fonts, 'Chip Default', false));
  btnStates.appendChild(makeChip(fonts, 'Chip Selected', true));
  statesFrame.appendChild(btnStates);

  return {
    pageId: page.id,
    frames: {
      homeDesktop: homeD.id,
      homeMobile: homeM.id,
      bookDesktop: bookD.id,
      staffDesktop: staffD.id,
      potentialA: potA.id,
      potentialB: potB.id,
      statesStrip: statesFrame.id,
    },
    imageSlots,
  };
})();
