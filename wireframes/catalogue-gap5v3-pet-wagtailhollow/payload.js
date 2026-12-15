// Wagtail Hollow Pet Lodge (v2) — Figma Plugin API payload
// Palette: Tropical Punch (#FFE14D, #FF9F1C, #FF4F79, #B5179E, #5A189A)
// Text references: #0A0A0A and #FFFFFF only

const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.slice(0, 2), 16) / 255,
    g: parseInt(h.slice(2, 4), 16) / 255,
    b: parseInt(h.slice(4, 6), 16) / 255,
  };
};

const solid = (hex) => [{ type: 'SOLID', color: hexToRgb(hex) }];

const C = {
  yellow: '#FFE14D',
  orange: '#FF9F1C',
  pink: '#FF4F79',
  magenta: '#B5179E',
  violet: '#5A189A',
  ink: '#0A0A0A',
  white: '#FFFFFF',
};

const availableFonts = await figma.listAvailableFontsAsync();
const hasFamily = (fam) => availableFonts.some((f) => f.fontName.family === fam);

const pickFont = (preferred, fallbacks) => {
  for (const fam of [preferred, ...fallbacks]) {
    if (hasFamily(fam)) return fam;
  }
  return 'Inter';
};

const DISPLAY_FAM = pickFont('Rethink Sans', ['Plus Jakarta Sans', 'DM Sans', 'Inter']);
const BODY_FAM = pickFont('Mulish', ['DM Sans', 'Inter']);

const pickStyle = (fam, wanted) => {
  const styles = availableFonts.filter((f) => f.fontName.family === fam).map((f) => f.fontName.style);
  for (const w of wanted) {
    if (styles.includes(w)) return w;
  }
  return styles[0] || 'Regular';
};

const F = {
  display800: { family: DISPLAY_FAM, style: pickStyle(DISPLAY_FAM, ['ExtraBold', 'Extra Bold', 'Bold', 'Regular']) },
  display700: { family: DISPLAY_FAM, style: pickStyle(DISPLAY_FAM, ['Bold', 'SemiBold', 'Regular']) },
  body400: { family: BODY_FAM, style: pickStyle(BODY_FAM, ['Regular', 'Medium']) },
  body700: { family: BODY_FAM, style: pickStyle(BODY_FAM, ['Bold', 'SemiBold', 'Regular']) },
};

await figma.loadFontAsync(F.display800);
await figma.loadFontAsync(F.display700);
await figma.loadFontAsync(F.body400);
await figma.loadFontAsync(F.body700);

const page = figma.currentPage;
page.name = 'Wagtail Hollow Pet Lodge (v2)';
page.backgrounds = solid('#F5F5F5');

const rect = (parent, name, x, y, w, h, fillHex, opts = {}) => {
  const r = figma.createRectangle();
  r.name = name;
  r.resize(w, h);
  r.x = x;
  r.y = y;
  r.fills = fillHex ? solid(fillHex) : [];
  if (opts.radius !== undefined) r.cornerRadius = opts.radius;
  if (opts.tl !== undefined) r.topLeftRadius = opts.tl;
  if (opts.tr !== undefined) r.topRightRadius = opts.tr;
  if (opts.bl !== undefined) r.bottomLeftRadius = opts.bl;
  if (opts.br !== undefined) r.bottomRightRadius = opts.br;
  if (opts.stroke) {
    r.strokes = solid(opts.stroke);
    r.strokeWeight = opts.strokeWeight || 2;
  }
  if (opts.rotation) r.rotation = opts.rotation;
  parent.appendChild(r);
  return r;
};

const ellipse = (parent, name, x, y, w, h, fillHex, strokeHex, strokeWeight = 2) => {
  const e = figma.createEllipse();
  e.name = name;
  e.resize(w, h);
  e.x = x;
  e.y = y;
  e.fills = fillHex ? solid(fillHex) : [];
  if (strokeHex) {
    e.strokes = solid(strokeHex);
    e.strokeWeight = strokeWeight;
  }
  parent.appendChild(e);
  return e;
};

const txt = (parent, name, characters, x, y, width, size, font, colorHex, opts = {}) => {
  const t = figma.createText();
  t.name = name;
  t.fontName = font;
  t.fontSize = size;
  t.characters = characters;
  t.fills = solid(colorHex);
  if (opts.lineHeight) t.lineHeight = { value: opts.lineHeight, unit: 'PERCENT' };
  if (opts.align) t.textAlignHorizontal = opts.align;
  if (width) {
    t.resize(width, 40);
    t.textAutoResize = 'HEIGHT';
  } else {
    t.textAutoResize = 'WIDTH_AND_HEIGHT';
  }
  t.x = x;
  t.y = y;
  parent.appendChild(t);
  return t;
};

const btn = (parent, name, label, x, y, fillHex, textHex, strokeHex, padX = 22, padY = 12, fontSize = 16) => {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = 'HORIZONTAL';
  f.primaryAxisSizingMode = 'AUTO';
  f.counterAxisSizingMode = 'AUTO';
  f.primaryAxisAlignItems = 'CENTER';
  f.counterAxisAlignItems = 'CENTER';
  f.paddingLeft = padX;
  f.paddingRight = padX;
  f.paddingTop = padY;
  f.paddingBottom = padY;
  f.cornerRadius = 999;
  f.fills = solid(fillHex);
  if (strokeHex) {
    f.strokes = solid(strokeHex);
    f.strokeWeight = 2;
  }
  f.x = x;
  f.y = y;
  const labelNode = txt(f, 'Label', label, 0, 0, null, fontSize, F.body700, textHex);
  labelNode.textAutoResize = 'WIDTH_AND_HEIGHT';
  parent.appendChild(f);
  return f;
};

const frameBox = (parent, name, x, y, w, h, fillHex, opts = {}) => {
  const f = figma.createFrame();
  f.name = name;
  f.resize(w, h);
  f.x = x;
  f.y = y;
  f.fills = fillHex ? solid(fillHex) : [];
  f.clipsContent = opts.clip !== undefined ? opts.clip : true;
  if (opts.radius !== undefined) f.cornerRadius = opts.radius;
  if (opts.stroke) {
    f.strokes = solid(opts.stroke);
    f.strokeWeight = opts.strokeWeight || 2;
  }
  if (opts.rotation) f.rotation = opts.rotation;
  parent.appendChild(f);
  return f;
};

// ============================================================================
// 1. DESKTOP FRAME (1440px wide)
// ============================================================================
const desktop = frameBox(page, 'Desktop — Wagtail Hollow Pet Lodge', 0, 0, 1440, 5200, C.white, { clip: true });
let curY = 0;

// 1A. Nav (72px, #5A189A)
const nav = frameBox(desktop, 'Nav', 0, curY, 1440, 72, C.violet);
txt(nav, 'Wordmark', 'Wagtail Hollow Pet Lodge', 80, 22, null, 22, F.display800, C.white);
const navLinks = ['Stays', 'A day here', 'Suites', 'Book', 'Stay updates', 'Staff'];
let nx = 640;
for (const l of navLinks) {
  const lt = txt(nav, `Nav ${l}`, l, nx, 25, null, 16, F.body700, C.white);
  nx += lt.width + 28;
}
ellipse(nav, 'Theme Toggle', 1200, 18, 36, 36, C.violet, C.yellow, 2);
txt(nav, 'Theme Icon', '◐', 1210, 23, null, 18, F.body700, C.yellow);
btn(nav, 'Nav Book CTA', 'Book a stay', 1252, 14, C.orange, C.ink, null, 20, 11, 15);
curY += 72;

// 1B. Hero Band (828px below 72px nav = 900px total)
const hero = frameBox(desktop, 'Hero Band', 0, curY, 1440, 828, C.violet);
// Hero photo cols 6-12 extending to x=1440, left corners rounded 32px, right corners 0
const heroPhoto = rect(hero, 'hero-photo', 640, 0, 800, 828, C.magenta, { tl: 32, bl: 32, tr: 0, br: 0 });
// Headline left cols 1-5 (no overlap with photo or tag)
txt(hero, 'Hero H1', 'Known by name,\nfrom the first hello.', 80, 64, 500, 88, F.display800, C.white, { lineHeight: 100 });
txt(hero, 'Hero Lead', 'Leaving your dog for the first time takes trust. Tell us their name, their quirks, and how they take their meals so we know them before drop-off.', 80, 310, 460, 18, F.body400, C.white, { lineHeight: 150 });
// Pink rope from top of band centred on seam (x=640)
rect(hero, 'Hero Rope', 638, 0, 4, 456, C.pink);
// Hanging yellow tag overlapping photo left 48px (640..688)
const heroTag = frameBox(hero, 'Hero Hanging Tag', 348, 430, 340, 340, C.yellow, { radius: 24, stroke: C.violet, strokeWeight: 2 });
ellipse(heroTag, 'Tag Hole', 158, 16, 24, 24, C.violet);
txt(heroTag, 'Tag Label', "Tell us your dog's name", 28, 56, 284, 18, F.body700, C.violet);
const nameBox = frameBox(heroTag, 'Name Input', 28, 92, 284, 92, C.white, { radius: 14, stroke: C.violet, strokeWeight: 2 });
txt(nameBox, 'Typed Name', 'Pip', 20, 14, 244, 56, F.display800, C.violet);
btn(heroTag, 'Tag CTA', 'Start their profile', 28, 212, C.orange, C.ink, null, 24, 14, 16);
txt(heroTag, 'Tag Note', 'No account needed', 28, 276, 284, 16, F.body400, C.violet);
curY += 828;

// 1C. Three Stays Band (#FFE14D)
const staysBand = frameBox(desktop, 'Three Stays Band', 0, curY, 1440, 620, C.yellow);
txt(staysBand, 'Stays Heading', 'Stays built around one dog', 80, 96, 700, 48, F.display800, C.violet);
const stayCards = [
  { title: 'Boarding', body: 'Quiet suites with raised beds, your own food routine, and a trial day before the first night.', offset: 24 },
  { title: 'Daycare', body: 'Small-group yard play matched by temperament, with shaded rest breaks in the afternoon.', offset: 0 },
  { title: 'Grooming', body: 'Warm wash, brush-out and nail trim in a calm single-dog room, or a bath before pick-up.', offset: 48 },
];
stayCards.forEach((sc, i) => {
  const cx = 80 + i * 434;
  const cy = 190 + sc.offset;
  const card = frameBox(staysBand, `Stay Card ${sc.title}`, cx, cy, 410, 320, C.white, { radius: 16 });
  rect(card, 'Violet Top Rule', 0, 0, 410, 4, C.violet);
  txt(card, 'Card Title', sc.title, 32, 32, 346, 40, F.display800, C.violet);
  txt(card, 'Card Body', sc.body, 32, 92, 346, 18, F.body400, C.ink, { lineHeight: 150 });
  txt(card, 'Quote Line', 'Get a quote', 32, 200, 346, 18, F.body700, C.violet);
  btn(card, `Choose ${sc.title}`, `Choose ${sc.title}`, 32, 242, C.orange, C.ink, null, 20, 12, 16);
});
curY += 620;

// 1D. First-Time Path Band (full-bleed #FFE14D)
const pathBand = frameBox(desktop, 'First-Time Path Band', 0, curY, 1440, 420, C.yellow);
rect(pathBand, 'Band Divider', 80, 0, 1280, 2, C.violet);
txt(pathBand, 'Path Heading', 'First time staying with us?', 80, 64, 720, 48, F.display800, C.violet);
rect(pathBand, 'Pink Rope Line', 120, 200, 1080, 4, C.pink);
const steps = [
  { n: '1', t: 'Tell us', d: 'Share their habits, food, tablets and what makes them nervous.' },
  { n: '2', t: 'Trial day', d: 'A short daytime visit so they know the yard and carers before an overnight stay.' },
  { n: '3', t: 'Your stay', d: 'Drop off in your chosen window and follow their day with stay updates.' },
];
steps.forEach((st, i) => {
  const sx = 80 + i * 434;
  ellipse(pathBand, `Step Dot ${st.n}`, sx, 182, 40, 40, C.yellow, C.pink, 4);
  txt(pathBand, `Step Num ${st.n}`, st.n, sx, 162, 80, 72, F.display800, C.violet);
  txt(pathBand, `Step Title ${st.n}`, st.t, sx + 72, 178, 300, 32, F.display800, C.violet);
  txt(pathBand, `Step Desc ${st.n}`, st.d, sx, 256, 380, 18, F.body400, C.violet, { lineHeight: 150 });
});
curY += 420;

// 1E. A Day at the Lodge Band (#5A189A)
const dayBand = frameBox(desktop, 'A Day at the Lodge Band', 0, curY, 1440, 920, C.violet);
txt(dayBand, 'Day Heading', 'A day at the lodge', 80, 96, 600, 48, F.display800, C.white);
// Draggable timeline bar
rect(dayBand, 'Timeline Track', 80, 186, 1280, 18, C.yellow, { radius: 9 });
ellipse(dayBand, 'Timeline Handle', 280, 173, 44, 44, C.white, C.violet, 4);
txt(dayBand, 'Timeline Activity', '07:30 — Breakfast', 80, 240, 1200, 72, F.display800, C.white);
txt(dayBand, 'Timeline Detail', 'Measured kibble and any morning tablets from your dog’s own tub.', 80, 336, 680, 18, F.body400, C.white);
// Prep photo flush left, square corners, 3:2 crop (760 x 506), packing-list card overlapping right 64px
const prepPhoto = rect(dayBand, 'prep-photo', 0, 388, 760, 506, C.magenta, { radius: 0 });
const packCard = frameBox(dayBand, 'Packing List Card', 696, 424, 520, 420, C.white, { radius: 12 });
rect(packCard, 'Card Top Rule', 0, 0, 520, 4, C.violet);
txt(packCard, 'Pack Title', 'Before you arrive', 32, 32, 456, 32, F.display800, C.violet);
const packItems = [
  'Current vaccination record checked against stay dates',
  'Measured food in labelled tubs for each meal',
  'Tablets in original pack with written dose times',
  'One unwashed blanket or tee that smells like home',
  'Emergency contact who can collect in Australia',
];
packItems.forEach((pi, idx) => {
  rect(packCard, `Check ${idx}`, 32, 92 + idx * 58, 22, 22, C.yellow, { radius: 6, stroke: C.violet, strokeWeight: 2 });
  txt(packCard, `Pack Item ${idx}`, pi, 68, 90 + idx * 58, 420, 18, F.body400, C.ink);
});
curY += 920;

// 1F. Boarding Suites Band (#FFE14D)
const suiteBand = frameBox(desktop, 'Boarding Suites Band', 0, curY, 1440, 760, C.yellow);
// Suite photo flush right cols 5-12 (x: 580..1440, 860 x 645 = 4:3)
const suitePhoto = rect(suiteBand, 'suite-photo', 580, 58, 860, 645, C.magenta, { radius: 0 });
txt(suiteBand, 'Suite Heading', 'What is in a suite', 80, 96, 440, 48, F.display800, C.violet);
txt(suiteBand, 'Suite Body', 'A raised bed sized to your dog, folded blanket, enamel water bowl, and their own hanging tag on the door.', 80, 174, 440, 18, F.body400, C.ink, { lineHeight: 150 });
const weights = ['Under 10 kg', '10 to 25 kg', '25 to 40 kg', 'Over 40 kg'];
weights.forEach((w, idx) => {
  const wx = 80 + (idx % 2) * 210;
  const wy = 290 + Math.floor(idx / 2) * 58;
  const sel = idx === 1;
  btn(suiteBand, `Weight ${w}`, w, wx, wy, sel ? C.violet : C.white, sel ? C.white : C.violet, sel ? null : C.violet, 18, 10, 16);
});
// Resizable suite illustration box
const suiteDiag = frameBox(suiteBand, 'Suite Size Diagram', 80, 430, 420, 170, C.white, { radius: 12, stroke: C.violet, strokeWeight: 2 });
txt(suiteDiag, 'Suite Size Label', 'Standard suite · 10 to 25 kg', 24, 24, 372, 22, F.display800, C.violet);
rect(suiteDiag, 'Bed Illustration', 24, 72, 180, 70, C.yellow, { radius: 8, stroke: C.violet, strokeWeight: 2 });
ellipse(suiteDiag, 'Bowl Illustration', 228, 96, 44, 44, C.yellow, C.violet, 2);
txt(suiteBand, 'Suite Quote', 'Get a quote · Final cost confirmed once we have seen your dog’s profile.', 80, 628, 440, 18, F.body700, C.violet);
curY += 760;

// 1G. Book & Profile Builder Band (#FFFFFF)
const bookBand = frameBox(desktop, 'Book & Profile Band', 0, curY, 1440, 960, C.white);
txt(bookBand, 'Book Heading', 'Tell us about your dog, then pick your dates', 80, 80, 740, 48, F.display800, C.violet);
txt(bookBand, 'Book Sub', 'We need a current record before the first stay. First-time overnight stays start with a trial day.', 80, 152, 720, 18, F.body400, C.ink);

// Left form summary panel
const formCol = frameBox(bookBand, 'Profile Form', 80, 210, 740, 660, C.white, { radius: 16, stroke: C.violet, strokeWeight: 2 });
txt(formCol, 'Breed Label', 'Breed (type-ahead or mixed)', 32, 28, 320, 16, F.body700, C.violet);
const breedInput = frameBox(formCol, 'Breed Input', 32, 58, 320, 48, C.white, { radius: 10, stroke: C.violet, strokeWeight: 2 });
txt(breedInput, 'Breed Val', 'Border Collie', 16, 12, 200, 18, F.body400, C.ink);
btn(formCol, 'Mixed Chip', 'Mixed or not sure', 368, 60, C.white, C.violet, C.violet, 16, 10, 15);
txt(formCol, 'Vacc Label', 'Vaccination record expiry checked against stay dates', 32, 134, 670, 18, F.body700, C.violet);
// Calendar preview
txt(formCol, 'Cal Title', 'Availability — Two-month calendar', 32, 186, 400, 22, F.display800, C.violet);
const calStates = [
  { l: 'Open', bg: C.white, tx: C.ink, st: C.violet },
  { l: 'Few left', bg: C.pink, tx: C.ink, st: C.violet },
  { l: 'Full', bg: C.violet, tx: C.white, st: C.violet },
];
calStates.forEach((cs, idx) => {
  const bx = 32 + idx * 140;
  rect(formCol, `Cal ${cs.l}`, bx, 230, 120, 44, cs.bg, { radius: 8, stroke: cs.st, strokeWeight: 2 });
  txt(formCol, `Cal Txt ${cs.l}`, cs.l, bx + 16, 242, 90, 16, F.body700, cs.tx);
});
// Windows + Add-ons
txt(formCol, 'Win Title', 'Drop-off & pick-up windows', 32, 306, 400, 20, F.display800, C.violet);
['Morning', 'Midday', 'Late afternoon'].forEach((w, idx) => {
  btn(formCol, `Win ${w}`, w, 32 + idx * 164, 344, idx === 0 ? C.violet : C.white, idx === 0 ? C.white : C.violet, C.violet, 18, 10, 15);
});
txt(formCol, 'Addon Title', 'Add-ons (Fees on request)', 32, 418, 400, 20, F.display800, C.violet);
['A daily walk', 'Extra play session', 'Bath before pick-up', 'Cuddle time'].forEach((a, idx) => {
  const ax = 32 + (idx % 2) * 340;
  const ay = 456 + Math.floor(idx / 2) * 64;
  const ac = frameBox(formCol, `Addon ${a}`, ax, ay, 320, 50, C.white, { radius: 10, stroke: C.violet, strokeWeight: 2 });
  txt(ac, `Addon Txt ${a}`, `${a} · Fees on request`, 16, 14, 288, 16, F.body400, C.ink);
});
btn(formCol, 'Confirm Booking', 'Confirm booking request', 32, 594, C.orange, C.ink, null, 28, 14, 18);

// Right sticky live tag
const liveTag = frameBox(bookBand, 'Live Profile Tag', 880, 210, 480, 560, C.yellow, { radius: 24, stroke: C.violet, strokeWeight: 2 });
ellipse(liveTag, 'Tag Hole', 226, 20, 28, 28, C.white, C.violet, 2);
txt(liveTag, 'Tag Dog Name', 'Pip', 36, 72, 408, 64, F.display800, C.violet);
txt(liveTag, 'Tag Meta', 'Border Collie · 10 to 25 kg · Adult · Desexed\nBoarding (Trial day booked first)\nMorning drop-off · Late afternoon pick-up', 36, 166, 408, 18, F.body400, C.violet, { lineHeight: 160 });
txt(liveTag, 'Tag Quirk', '“A little shy at front doors, loves a quiet corner after lunch.”', 36, 290, 408, 18, F.body700, C.ink, { lineHeight: 150 });
txt(liveTag, 'Tag Cost', 'Final cost confirmed once we have seen your dog’s profile.', 36, 460, 408, 18, F.body700, C.violet);
curY += 960;

// 1H. Visit & FAQ + Footer (#FFFFFF then #5A189A)
const faqBand = frameBox(desktop, 'Visit & FAQ Band', 0, curY, 1440, 380, C.white);
txt(faqBand, 'FAQ Heading', 'Before you book', 80, 40, 500, 40, F.display800, C.violet);
const faqs = [
  'Why do overnight stays start with a trial day?',
  'Can you give twice-daily tablets and our own food?',
  'What vaccination record do you check?',
];
faqs.forEach((q, idx) => {
  const qy = 112 + idx * 80;
  rect(faqBand, `FAQ Rule ${idx}`, 80, qy, 1280, 2, C.violet);
  txt(faqBand, `FAQ Q ${idx}`, q, 80, qy + 22, 1100, 20, F.body700, C.ink);
  frameBox(faqBand, `FAQ Plus ${idx}`, 1324, qy + 18, 36, 36, C.yellow, { radius: 8, stroke: C.violet, strokeWeight: 2 });
  txt(faqBand, `FAQ + ${idx}`, '+', 1335, qy + 22, null, 22, F.display800, C.violet);
});
curY += 380;

const footer = frameBox(desktop, 'Footer', 0, curY, 1440, 260, C.violet);
txt(footer, 'Footer Brand', 'Wagtail Hollow Pet Lodge', 80, 64, null, 28, F.display800, C.white);
txt(footer, 'Footer Loc', 'Australia · Dog boarding, daycare and grooming', 80, 112, 500, 18, F.body400, C.white);
txt(footer, 'Footer Links', 'Stays    A day here    Suites    Book    Stay updates    Staff', 760, 72, 600, 18, F.body700, C.white);
txt(footer, 'Footer Closing', 'The look and the features can all change to suit you.', 80, 188, 700, 16, F.body400, C.yellow);
curY += 260;
desktop.resize(1440, curY);

// ============================================================================
// 2. MOBILE FRAME (390px wide)
// ============================================================================
const mobile = frameBox(page, 'Mobile — 390px', 1540, 0, 390, 2200, C.violet, { clip: true });
const mNav = frameBox(mobile, 'Mobile Nav', 0, 0, 390, 56, C.violet);
txt(mNav, 'Mobile Wordmark', 'Wagtail Hollow', 16, 16, null, 18, F.display800, C.white);
ellipse(mNav, 'Mobile Theme', 266, 12, 32, 32, C.violet, C.yellow, 2);
btn(mNav, 'Mobile Menu', 'Menu', 308, 10, C.yellow, C.violet, null, 14, 7, 14);

const mHeroPhoto = rect(mobile, 'mobile-hero-photo', 0, 56, 390, 293, C.magenta);
rect(mobile, 'Mobile Rope', 193, 349, 4, 36, C.pink);
const mTag = frameBox(mobile, 'Mobile Tag', 20, 375, 350, 210, C.yellow, { radius: 20, stroke: C.violet, strokeWeight: 2 });
ellipse(mTag, 'M Tag Hole', 165, 12, 20, 20, C.violet);
txt(mTag, 'M Tag Label', "Tell us your dog's name", 20, 42, 310, 16, F.body700, C.violet);
const mInput = frameBox(mTag, 'M Input', 20, 72, 310, 68, C.white, { radius: 12, stroke: C.violet, strokeWeight: 2 });
txt(mInput, 'M Name', 'Pip', 16, 8, 278, 44, F.display800, C.violet);
btn(mTag, 'M Tag CTA', 'Start profile', 20, 152, C.orange, C.ink, null, 18, 10, 15);
txt(mobile, 'Mobile H1', 'Known by name,\nfrom the first hello.', 20, 612, 350, 52, F.display800, C.white, { lineHeight: 100 });

const mStays = frameBox(mobile, 'Mobile Stays', 0, 760, 390, 480, C.yellow);
txt(mStays, 'M Stays H', 'Stays built around one dog', 20, 32, 350, 32, F.display800, C.violet);
const mCard = frameBox(mStays, 'M Boarding Card', 20, 96, 350, 190, C.white, { radius: 14 });
rect(mCard, 'M Rule', 0, 0, 350, 4, C.violet);
txt(mCard, 'M Card T', 'Boarding', 20, 20, 310, 28, F.display800, C.violet);
txt(mCard, 'M Card B', 'Quiet suites with raised beds and your own food routine. Get a quote.', 20, 60, 310, 17, F.body400, C.ink);
btn(mCard, 'M Card CTA', 'Choose Boarding', 20, 124, C.orange, C.ink, null, 18, 10, 15);
const mSuitePhoto = rect(mStays, 'mobile-suite-photo', 0, 310, 390, 170, C.magenta);

// ============================================================================
// 3. INTERACTIVE STATES & DARK THEME STRIP
// ============================================================================
const statesFrame = frameBox(page, 'Interactive States & Dark Theme', 2030, 0, 1440, 960, C.white);
txt(statesFrame, 'States Title', 'Interactive States & Dark Theme (Tropical Punch)', 64, 48, 900, 36, F.display800, C.violet);
btn(statesFrame, 'Btn Default', 'Book a stay', 64, 120, C.orange, C.ink, null, 22, 12, 16);
btn(statesFrame, 'Btn Focus', 'Book (Focus 3px)', 240, 120, C.orange, C.ink, C.violet, 22, 12, 16);
btn(statesFrame, 'Chip Unselected', '10 to 25 kg', 460, 120, C.white, C.violet, C.violet, 18, 12, 16);
btn(statesFrame, 'Chip Selected', '10 to 25 kg (Selected)', 640, 120, C.violet, C.white, null, 18, 12, 16);

const darkPanel = frameBox(statesFrame, 'Dark Theme Preview', 64, 220, 1312, 640, C.violet, { radius: 24 });
rect(darkPanel, 'Dark Top Rule', 0, 0, 1312, 2, C.yellow);
txt(darkPanel, 'Dark H', 'Dark Theme — #5A189A Ground & #B5179E Cards', 48, 48, 900, 36, F.display800, C.white);
const darkCard = frameBox(darkPanel, 'Dark Card', 48, 128, 560, 280, C.magenta, { radius: 16 });
txt(darkCard, 'Dark Card T', 'Boarding Suite', 32, 32, 496, 32, F.display800, C.white);
txt(darkCard, 'Dark Card B', 'White text on #B5179E at 18px+ (5.86:1 WCAG AA). Raised bed, folded blanket, and your own food routine.', 32, 84, 496, 18, F.body400, C.white, { lineHeight: 150 });
btn(darkCard, 'Dark Card CTA', 'Get a quote', 32, 200, C.orange, C.ink, null, 20, 12, 16);
const darkTag = frameBox(darkPanel, 'Dark Tag', 656, 128, 420, 280, C.yellow, { radius: 20, stroke: C.white, strokeWeight: 2 });
txt(darkTag, 'Dark Tag T', 'Pip', 32, 32, 356, 56, F.display800, C.violet);
txt(darkTag, 'Dark Tag B', 'Yellow tag with #5A189A text (7.94:1).', 32, 110, 356, 18, F.body700, C.violet);

// ============================================================================
// 4. POTENTIAL FRAME A: "Potential: tag stack in depth" (1440 x 900)
// ============================================================================
const potA = frameBox(page, 'Potential: tag stack in depth', 3570, 0, 1440, 900, C.violet, { clip: true });
const potANav = frameBox(potA, 'Pot A Nav', 0, 0, 1440, 72, C.violet);
txt(potANav, 'Pot A Brand', 'Wagtail Hollow Pet Lodge', 80, 22, null, 22, F.display800, C.white);
btn(potANav, 'Pot A CTA', 'Book a stay', 1240, 14, C.orange, C.ink, null, 20, 11, 15);
// Back tags behind photo
const backT1 = frameBox(potA, 'Back Tag Boarding', 60, 180, 300, 190, C.yellow, { radius: 20, stroke: C.violet, strokeWeight: 2, rotation: 6 });
txt(backT1, 'BT1 T', 'Boarding', 24, 32, 252, 40, F.display800, C.violet);
txt(backT1, 'BT1 Q', 'Get a quote', 24, 100, 252, 18, F.body700, C.violet);
const backT2 = frameBox(potA, 'Back Tag Daycare', 40, 440, 300, 190, C.yellow, { radius: 20, stroke: C.violet, strokeWeight: 2, rotation: -8 });
txt(backT2, 'BT2 T', 'Daycare', 24, 32, 252, 40, F.display800, C.violet);
txt(backT2, 'BT2 Q', 'Get a quote', 24, 100, 252, 18, F.body700, C.violet);
const backT3 = frameBox(potA, 'Back Tag Grooming', 1080, 70, 280, 160, C.orange, { radius: 20, rotation: 5 });
txt(backT3, 'BT3 T', 'Grooming', 24, 24, 232, 40, F.display800, C.ink);
txt(backT3, 'BT3 Q', 'Get a quote', 24, 90, 232, 18, F.body700, C.ink);
const backT4 = frameBox(potA, 'Back Tag Trial', 1140, 220, 260, 160, C.magenta, { radius: 20, rotation: -4 });
txt(backT4, 'BT4 T', 'Trial day', 24, 24, 212, 40, F.display800, C.white);
txt(backT4, 'BT4 Q', 'Get a quote', 24, 90, 212, 18, F.body700, C.white);
// Hero photo panel 1280 x 760 centred, left corners 32px
const potAPhoto = rect(potA, 'potential-a-hero', 80, 96, 1280, 760, C.magenta, { tl: 32, bl: 32, tr: 0, br: 0 });
// Pink rope from top
rect(potA, 'Pot A Rope', 356, 0, 4, 260, C.pink);
// Front tag 560 x 360 rotated -4 deg
const frontTag = frameBox(potA, 'Front Tag', 120, 230, 560, 360, C.yellow, { radius: 28, stroke: C.violet, strokeWeight: 3, rotation: -4 });
ellipse(frontTag, 'FT Hole', 268, 16, 24, 24, C.violet);
txt(frontTag, 'FT H1', 'Known by name,\nfrom the first hello.', 36, 60, 488, 64, F.display800, C.violet, { lineHeight: 105 });
txt(frontTag, 'FT Sub', 'Wagtail Hollow Pet Lodge · Australia', 36, 250, 488, 18, F.body700, C.violet);

// ============================================================================
// 5. POTENTIAL FRAME B: "Potential: owner stay updates" (1440 x 1024)
// ============================================================================
const potB = frameBox(page, 'Potential: owner stay updates', 5110, 0, 1440, 1024, C.white, { clip: true });
const potBNav = frameBox(potB, 'Pot B Header', 0, 0, 1440, 72, C.violet);
txt(potBNav, 'Pot B Brand', 'Wagtail Hollow Pet Lodge', 40, 22, null, 22, F.display800, C.white);
txt(potBNav, 'Pot B Title', 'Stay updates', 1240, 24, null, 20, F.display800, C.yellow);

// Left 420px #5A189A
const potBLeft = frameBox(potB, 'Left Column', 0, 72, 420, 952, C.violet);
rect(potBLeft, 'Pot B Rope', 208, 0, 4, 60, C.pink);
const potBTag = frameBox(potBLeft, 'Owner Dog Tag', 30, 50, 360, 440, C.yellow, { radius: 24, stroke: C.violet, strokeWeight: 2 });
ellipse(potBTag, 'OB Hole', 168, 16, 24, 24, C.violet);
txt(potBTag, 'OB Name', 'Pip', 28, 64, 304, 64, F.display800, C.violet);
txt(potBTag, 'OB Stay', 'Boarding · Suite 4', 28, 152, 304, 20, F.body700, C.violet);
btn(potBTag, 'OB Win 1', 'Morning', 28, 210, C.violet, C.white, null, 14, 8, 15);
btn(potBTag, 'OB Win 2', 'Midday', 142, 210, C.white, C.violet, C.violet, 14, 8, 15);
btn(potBTag, 'OB Win 3', 'Late afternoon', 28, 264, C.white, C.violet, C.violet, 14, 8, 15);

// Centre 640px #FFE14D
const potBCentre = frameBox(potB, 'Centre Log Band', 420, 72, 640, 952, C.yellow);
txt(potBCentre, 'Centre H', 'Today at the lodge', 36, 36, 400, 40, F.display800, C.violet);
btn(potBCentre, 'Today Chip', 'Today', 490, 40, C.magenta, C.white, null, 18, 8, 18);
rect(potBCentre, 'Centre Rope', 64, 110, 4, 640, C.pink);
const logEntries = [
  ['07:00', 'Settle in'],
  ['07:30', 'Breakfast'],
  ['09:30', 'Quiet time'],
  ['10:30', 'Play yard session'],
  ['12:30', 'Lunch'],
  ['14:00', 'Rest'],
];
logEntries.forEach(([tm, act], idx) => {
  const ly = 116 + idx * 96;
  ellipse(potBCentre, `Log Dot ${idx}`, 56, ly + 22, 20, 20, C.white, C.pink, 4);
  const lc = frameBox(potBCentre, `Log Card ${idx}`, 96, ly, 508, 76, C.white, { radius: 12 });
  txt(lc, `Log Time ${idx}`, tm, 20, 24, 90, 24, F.display800, C.violet);
  txt(lc, `Log Act ${idx}`, act, 128, 26, 350, 18, F.body700, C.ink);
});
const carerCard = frameBox(potBCentre, 'Carer Message Card', 36, 720, 568, 160, C.white, { radius: 12 });
rect(carerCard, 'Carer Top Rule', 0, 0, 568, 4, C.violet);
txt(carerCard, 'Carer Label', 'Note from your carer', 24, 24, 520, 18, F.body700, C.violet);
txt(carerCard, 'Carer Msg', 'Settled in and had a good rest after lunch.', 24, 64, 520, 22, F.body400, C.ink);

// Right 380px #FFFFFF
const potBRight = frameBox(potB, 'Right Column', 1060, 72, 380, 952, C.white);
txt(potBRight, 'Photos H', 'Today’s photos', 28, 36, 324, 32, F.display800, C.violet);
rect(potBRight, 'potential-b-hero', 28, 96, 100, 100, C.magenta, { radius: 12 });
rect(potBRight, 'potential-b-suite', 140, 96, 100, 100, C.magenta, { radius: 12 });
rect(potBRight, 'potential-b-prep', 252, 96, 100, 100, C.magenta, { radius: 12 });
txt(potBRight, 'Msg H', 'Send a message to the lodge', 28, 240, 324, 24, F.display800, C.violet);
const msgBox = frameBox(potBRight, 'Msg Box', 28, 290, 324, 160, C.white, { radius: 12, stroke: C.violet, strokeWeight: 2 });
txt(msgBox, 'Msg Txt', 'Could Pip have an extra brush before pick-up tomorrow?', 16, 16, 292, 18, F.body400, C.ink);
btn(potBRight, 'Send Msg CTA', 'Send', 28, 474, C.orange, C.ink, null, 28, 14, 18);

return JSON.stringify({
  pageId: page.id,
  fontUsed: { display: DISPLAY_FAM, body: BODY_FAM },
  frames: {
    desktop: desktop.id,
    mobile: mobile.id,
    states: statesFrame.id,
    potentialA: potA.id,
    potentialB: potB.id,
  },
  imageSlots: {
    'hero-photo': heroPhoto.id,
    'prep-photo': prepPhoto.id,
    'suite-photo': suitePhoto.id,
    'mobile-hero-photo': mHeroPhoto.id,
    'mobile-suite-photo': mSuitePhoto.id,
    'potential-a-hero': potAPhoto.id,
    'potential-b-hero': potBRight.children.find((n) => n.name === 'potential-b-hero').id,
    'potential-b-suite': potBRight.children.find((n) => n.name === 'potential-b-suite').id,
    'potential-b-prep': potBRight.children.find((n) => n.name === 'potential-b-prep').id,
  },
});
