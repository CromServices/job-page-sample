// use_figma payload executed on fileKey mkCvXendd7H729DfHKv3A7 (page 0:1)
const C = {
  lime: { r: 0xF4/255, g: 0xFF/255, b: 0x61/255 },
  chartreuse: { r: 0xB8/255, g: 0xF9/255, b: 0x4A/255 },
  mint: { r: 0x4F/255, g: 0xE0/255, b: 0x8A/255 },
  gridTeal: { r: 0x12/255, g: 0xB5/255, b: 0xA6/255 },
  teal: { r: 0x0A/255, g: 0x5C/255, b: 0x7A/255 },
  ink: { r: 0x0A/255, g: 0x0A/255, b: 0x0A/255 },
  white: { r: 1, g: 1, b: 1 }
};
const solid = (c, opacity = 1) => [{ type: 'SOLID', color: c, opacity }];

await Promise.all([
  figma.loadFontAsync({ family: 'Archivo', style: 'ExtraBold' }),
  figma.loadFontAsync({ family: 'Archivo', style: 'Bold' }),
  figma.loadFontAsync({ family: 'Source Sans 3', style: 'Regular' }),
  figma.loadFontAsync({ family: 'Source Sans 3', style: 'SemiBold' }),
  figma.loadFontAsync({ family: 'IBM Plex Mono', style: 'Regular' }),
  figma.loadFontAsync({ family: 'IBM Plex Mono', style: 'Medium' }),
  figma.loadFontAsync({ family: 'IBM Plex Mono', style: 'SemiBold' }),
  figma.loadFontAsync({ family: 'IBM Plex Mono', style: 'Bold' })
]);

function makeText(str, family, style, size, color, opts = {}) {
  const t = figma.createText();
  t.fontName = { family, style };
  t.fontSize = size;
  t.characters = str;
  t.fills = solid(color);
  if (opts.lineHeight) t.lineHeight = { unit: 'PIXELS', value: opts.lineHeight };
  if (opts.width) {
    t.resize(opts.width, 10);
    t.textAutoResize = 'HEIGHT';
  } else {
    t.textAutoResize = 'WIDTH_AND_HEIGHT';
  }
  return t;
}

function makeBox(name, w, h, fill, opts = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.resize(w, h);
  f.fills = fill ? solid(fill, opts.opacity ?? 1) : [];
  if (opts.stroke) {
    f.strokes = solid(opts.stroke, opts.strokeOpacity ?? 1);
    f.strokeWeight = opts.strokeWeight ?? 1;
  }
  if (opts.radius) f.cornerRadius = opts.radius;
  return f;
}

function makeStack(name, dir, gap, pad, fill, opts = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = dir;
  f.itemSpacing = gap;
  f.paddingTop = pad[0]; f.paddingRight = pad[1]; f.paddingBottom = pad[2]; f.paddingLeft = pad[3];
  f.primaryAxisSizingMode = opts.primary || 'AUTO';
  f.counterAxisSizingMode = opts.counter || 'AUTO';
  f.fills = fill ? solid(fill, opts.opacity ?? 1) : [];
  if (opts.stroke) {
    f.strokes = solid(opts.stroke);
    f.strokeWeight = opts.strokeWeight ?? 1;
  }
  if (opts.width) f.resize(opts.width, opts.height || 100);
  return f;
}

function makeChip(label, selected = false) {
  const c = makeStack(`Chip: ${label}`, 'HORIZONTAL', 8, [10, 14, 10, 14], selected ? C.chartreuse : C.white, {
    stroke: C.ink, strokeWeight: selected ? 2 : 1
  });
  c.appendChild(makeText(label, 'Source Sans 3', selected ? 'SemiBold' : 'Regular', 15, C.ink));
  return c;
}

function makeBtn(label, bg, fg, h = 52) {
  const b = makeStack(`Button: ${label}`, 'HORIZONTAL', 8, [14, 24, 14, 24], bg);
  b.counterAxisAlignItems = 'CENTER';
  b.appendChild(makeText(label, 'Archivo', 'Bold', 16, fg));
  return b;
}

const slots = {};
const page = figma.currentPage;

const desktop = makeStack('Ironwood Reach Solar — Desktop 1440', 'VERTICAL', 0, [0, 0, 0, 0], C.lime, { width: 1440 });
desktop.x = 0; desktop.y = 0;
desktop.counterAxisSizingMode = 'FIXED';
page.appendChild(desktop);

const hero = makeBox('Hero Band', 1440, 883, C.lime);
hero.clipsContent = true;
desktop.appendChild(hero);
hero.layoutSizingHorizontal = 'FILL';

const nav = makeBox('Desktop Nav', 1280, 76, C.lime);
nav.x = 80; nav.y = 0;
hero.appendChild(nav);
const wm = makeText('IRONWOOD REACH SOLAR', 'Archivo', 'ExtraBold', 20, C.ink);
wm.x = 0; wm.y = 26; nav.appendChild(wm);
const navItems = ['Estimator', 'Battery', 'Compare quote', 'Install day', 'Office'];
let nx = 680;
for (const item of navItems) {
  const nt = makeText(item, 'Source Sans 3', 'SemiBold', 16, C.ink);
  nt.x = nx; nt.y = 28; nav.appendChild(nt);
  nx += nt.width + 28;
}
const themeBtn = makeBox('Theme Toggle', 36, 36, C.ink, { radius: 18 });
themeBtn.x = 1244; themeBtn.y = 20;
const sunIcon = makeText('☀', 'IBM Plex Mono', 'Bold', 16, C.lime);
sunIcon.x = 10; sunIcon.y = 8; themeBtn.appendChild(sunIcon);
nav.appendChild(themeBtn);
const navRule = makeBox('Nav Rule', 1280, 1, C.ink);
navRule.x = 80; navRule.y = 76; hero.appendChild(navRule);

const heroPhoto = makeBox('slot:hero-desktop', 827, 806, C.teal);
heroPhoto.x = 613; heroPhoto.y = 77;
hero.appendChild(heroPhoto);
slots['slot:hero-desktop'] = heroPhoto.id;

const sunDisc = figma.createEllipse();
sunDisc.name = 'Sun Disc (420px)';
sunDisc.resize(420, 420);
sunDisc.x = 613 - 210; sunDisc.y = 107;
sunDisc.fills = solid(C.lime);
hero.appendChild(sunDisc);

const heroCopy = makeStack('Hero Copy', 'VERTICAL', 28, [0, 0, 0, 0], null, { width: 490 });
heroCopy.x = 80; heroCopy.y = 176;
hero.appendChild(heroCopy);
heroCopy.appendChild(makeText('Work out your own numbers first.', 'Archivo', 'ExtraBold', 96, C.ink, { width: 490, lineHeight: 91 }));
heroCopy.appendChild(makeText('Honest solar and battery estimates for Perth roofs. See every assumption before you talk to anyone.', 'Source Sans 3', 'Regular', 24, C.ink, { width: 470, lineHeight: 34 }));
heroCopy.appendChild(makeBtn('Start your estimate', C.ink, C.lime));

const estBand = makeStack('Estimator Band', 'VERTICAL', 32, [120, 80, 120, 80], C.teal, { width: 1440 });
desktop.appendChild(estBand);
estBand.layoutSizingHorizontal = 'FILL';

const estCard = makeStack('Estimator Instrument Card', 'HORIZONTAL', 48, [48, 48, 48, 48], C.white, { width: 1280 });
estBand.appendChild(estCard);
estCard.layoutSizingHorizontal = 'FILL';

const estInputs = makeStack('Estimator Inputs', 'VERTICAL', 20, [0, 0, 0, 0], null, { width: 540 });
estCard.appendChild(estInputs);
estInputs.appendChild(makeText('Your roof and power', 'Archivo', 'ExtraBold', 32, C.ink, { width: 540 }));
estInputs.appendChild(makeText('Suburb or postcode (WA)', 'Source Sans 3', 'SemiBold', 15, C.ink));
const subInput = makeStack('Input: Suburb', 'HORIZONTAL', 8, [12, 14, 12, 14], C.white, { stroke: C.ink, width: 540 });
subInput.appendChild(makeText('Fremantle 6160', 'IBM Plex Mono', 'Medium', 16, C.ink));
estInputs.appendChild(subInput);

estInputs.appendChild(makeText('Roof direction', 'Source Sans 3', 'SemiBold', 15, C.ink));
const dirRow = makeStack('Direction Chips', 'HORIZONTAL', 8, [0, 0, 0, 0], null);
for (const [lbl, sel] of [['N', false], ['NE', false], ['NW', true], ['E', false], ['W', false], ['S', false], ['Flat', false]]) {
  dirRow.appendChild(makeChip(lbl, sel));
}
estInputs.appendChild(dirRow);

estInputs.appendChild(makeText('Pitch & shading', 'Source Sans 3', 'SemiBold', 15, C.ink));
const pitchRow = makeStack('Pitch & Shading Chips', 'HORIZONTAL', 8, [0, 0, 0, 0], null);
for (const [lbl, sel] of [['Low', false], ['Medium', true], ['Steep', false], ['No shade', true], ['Afternoon', false]]) {
  pitchRow.appendChild(makeChip(lbl, sel));
}
estInputs.appendChild(pitchRow);

estInputs.appendChild(makeText('Usage pattern & battery', 'Source Sans 3', 'SemiBold', 15, C.ink));
const batRow = makeStack('Battery Chips', 'HORIZONTAL', 8, [0, 0, 0, 0], null);
for (const [lbl, sel] of [['Mixed 50%', true], ['No battery', false], ['5 kWh', false], ['10 kWh', true], ['13 kWh', false]]) {
  batRow.appendChild(makeChip(lbl, sel));
}
estInputs.appendChild(batRow);

const estOut = makeStack('Estimator Readout', 'VERTICAL', 24, [24, 24, 24, 24], C.white, { stroke: C.gridTeal, width: 600 });
estCard.appendChild(estOut);
estOut.appendChild(makeText('ESTIMATED YEARLY GENERATION', 'IBM Plex Mono', 'SemiBold', 13, C.ink));
estOut.appendChild(makeText('9,220 to 11,270 kWh', 'IBM Plex Mono', 'Bold', 56, C.ink, { width: 550, lineHeight: 62 }));
estOut.appendChild(makeText('Used at home: 6,910 to 8,450 kWh · Exported: 2,310 to 2,820 kWh · Estimated bill offset: A$2,280 to A$2,790/yr', 'IBM Plex Mono', 'Regular', 15, C.ink, { width: 550, lineHeight: 22 }));
estOut.appendChild(makeBtn('Show my workings', C.ink, C.lime));
estOut.appendChild(makeText('Starting assumptions you can change, not measured results for your roof: 1,600 kWh/kW/yr · NW 0.97 · Medium 1.00 · A$0.32/kWh paid · A$0.03/kWh exported · 0.5%/yr degradation.', 'Source Sans 3', 'Regular', 15, C.ink, { width: 550, lineHeight: 22 }));

const paths = makeStack('Two Paths Band', 'HORIZONTAL', 0, [0, 0, 0, 0], null, { width: 1440 });
desktop.appendChild(paths);
paths.layoutSizingHorizontal = 'FILL';

const pathLeft = makeStack('Path: Panels and battery', 'VERTICAL', 16, [96, 80, 96, 80], C.lime, { width: 720 });
pathLeft.appendChild(makeText('Panels and battery', 'Archivo', 'ExtraBold', 72, C.ink, { width: 560, lineHeight: 74 }));
pathLeft.appendChild(makeText('For Perth homes weighing up panels alone or adding evening storage.', 'Source Sans 3', 'Regular', 20, C.ink, { width: 520, lineHeight: 28 }));
paths.appendChild(pathLeft);

const pathRight = makeStack('Path: Business and farms', 'VERTICAL', 16, [96, 80, 96, 80], C.mint, { width: 720 });
pathRight.appendChild(makeText('Business and farms', 'Archivo', 'ExtraBold', 72, C.ink, { width: 560, lineHeight: 74 }));
pathRight.appendChild(makeText('Daytime loads, three-phase roofs and shed arrays sized for operating hours.', 'Source Sans 3', 'Regular', 20, C.ink, { width: 520, lineHeight: 28 }));
paths.appendChild(pathRight);

const batBand = makeStack('Battery Band', 'HORIZONTAL', 0, [0, 0, 0, 0], C.teal, { width: 1440 });
desktop.appendChild(batBand);
batBand.layoutSizingHorizontal = 'FILL';

const batPhoto = makeBox('slot:battery-desktop', 720, 620, C.gridTeal);
batBand.appendChild(batPhoto);
slots['slot:battery-desktop'] = batPhoto.id;

const batCopy = makeStack('Battery Copy', 'VERTICAL', 24, [80, 80, 80, 64], C.teal, { width: 720 });
batBand.appendChild(batCopy);
batCopy.appendChild(makeText('What a battery actually changes', 'Archivo', 'ExtraBold', 56, C.white, { width: 560, lineHeight: 60 }));
batCopy.appendChild(makeText('Midday solar often exports for A$0.03/kWh while evening power costs A$0.32/kWh. Dragging storage shifts midday surplus into the evening peak.', 'Source Sans 3', 'Regular', 18, C.white, { width: 560, lineHeight: 27 }));
const dayChart = makeStack('One-Day Chart Preview', 'VERTICAL', 12, [20, 20, 20, 20], C.teal, { stroke: C.gridTeal, width: 560 });
dayChart.appendChild(makeText('ONE-DAY PROFILE · 10 kWh BATTERY', 'IBM Plex Mono', 'SemiBold', 13, C.lime));
dayChart.appendChild(makeText('Generation (#F4FF61) · Home use (#4FE08A) · Battery shift (#B8F94A)', 'IBM Plex Mono', 'Regular', 13, C.white, { width: 520 }));
batCopy.appendChild(dayChart);

const quoteBand = makeStack('Compare Quote Band', 'VERTICAL', 28, [120, 80, 120, 80], C.lime, { width: 1440 });
desktop.appendChild(quoteBand);
quoteBand.layoutSizingHorizontal = 'FILL';
quoteBand.appendChild(makeText('Compare a quote', 'Archivo', 'ExtraBold', 56, C.ink, { width: 1280 }));
const quoteStrip = makeStack('Quote Strip', 'HORIZONTAL', 24, [28, 32, 28, 32], C.white, { stroke: C.ink, width: 1280 });
quoteStrip.appendChild(makeText('System: 6.6 kW   |   Battery: 10 kWh   |   Quote: A$12,400', 'IBM Plex Mono', 'Medium', 18, C.ink));
quoteStrip.appendChild(makeBtn('Work out unit rates', C.ink, C.lime));
quoteBand.appendChild(quoteStrip);
quoteBand.appendChild(makeText('From your numbers: A$1.88 per watt (panels only equivalent) or A$0.75 per Wh with storage — we never label a quote good or bad.', 'IBM Plex Mono', 'Regular', 16, C.ink, { width: 1280 }));

const instBand = makeStack('Install Day Band', 'HORIZONTAL', 0, [0, 0, 0, 0], C.teal, { width: 1440 });
desktop.appendChild(instBand);
instBand.layoutSizingHorizontal = 'FILL';
const railsPhoto = makeBox('slot:rails-desktop', 520, 650, C.gridTeal);
instBand.appendChild(railsPhoto);
slots['slot:rails-desktop'] = railsPhoto.id;

const instCopy = makeStack('Install Steps', 'VERTICAL', 24, [80, 80, 80, 64], C.teal, { width: 920 });
instBand.appendChild(instCopy);
instCopy.appendChild(makeText('Install day, step by step', 'Archivo', 'ExtraBold', 56, C.white, { width: 760, lineHeight: 60 }));
for (const step of ['1. Ladder or scaffold day', '2. Mounting', '3. Inverter', '4. Test', '5. Handover walk-through']) {
  const row = makeStack(step, 'HORIZONTAL', 16, [16, 0, 16, 0], null, { width: 760 });
  row.appendChild(makeText(step, 'IBM Plex Mono', 'SemiBold', 20, C.lime));
  instCopy.appendChild(row);
}

const incBand = makeStack('Incentives & Roof Check Band', 'VERTICAL', 28, [120, 80, 120, 80], C.lime, { width: 1440 });
desktop.appendChild(incBand);
incBand.layoutSizingHorizontal = 'FILL';
incBand.appendChild(makeText('Incentives and roof check', 'Archivo', 'ExtraBold', 56, C.ink, { width: 1280 }));
incBand.appendChild(makeText('Small-scale Technology Certificates (STCs) and WA battery schemes change by postcode and date. Check official Australian Government Clean Energy Regulator and WA Government pages for current rules.', 'Source Sans 3', 'Regular', 18, C.ink, { width: 820, lineHeight: 27 }));
const rcCard = makeStack('Roof Check Card', 'VERTICAL', 20, [32, 32, 32, 32], C.white, { stroke: C.ink, width: 1280 });
const rcChips = makeStack('Roof Check Chips', 'HORIZONTAL', 10, [0, 0, 0, 0], null);
for (const [lbl, sel] of [['Metal roof', true], ['Tile roof', false], ['One storey', true], ['Two storeys', false], ['Panels + battery', true]]) {
  rcChips.appendChild(makeChip(lbl, sel));
}
rcCard.appendChild(rcChips);
rcCard.appendChild(makeBtn('Request a roof check', C.ink, C.lime));
incBand.appendChild(rcCard);

const footer = makeStack('Footer', 'VERTICAL', 20, [64, 80, 64, 80], C.teal, { width: 1440 });
desktop.appendChild(footer);
footer.layoutSizingHorizontal = 'FILL';
footer.appendChild(makeText('IRONWOOD REACH SOLAR', 'Archivo', 'ExtraBold', 24, C.lime));
footer.appendChild(makeText('Estimator · Battery · Compare quote · Install day · Office · Australia', 'Source Sans 3', 'Regular', 16, C.white));
footer.appendChild(makeText('The look and the features can all change to suit you.', 'Source Sans 3', 'Regular', 15, C.white));

const mobile = makeStack('Ironwood Reach Solar — Mobile 390', 'VERTICAL', 0, [0, 0, 0, 0], C.lime, { width: 390 });
mobile.x = 1520; mobile.y = 0;
mobile.counterAxisSizingMode = 'FIXED';
page.appendChild(mobile);

const mNav = makeBox('Mobile Nav (72px)', 390, 72, C.lime);
mobile.appendChild(mNav);
const mWm = makeText('IRONWOOD REACH', 'Archivo', 'ExtraBold', 16, C.ink);
mWm.x = 20; mWm.y = 26; mNav.appendChild(mWm);
const mTheme = makeBox('Mobile Theme Toggle', 36, 36, C.ink, { radius: 18 });
mTheme.x = 282; mTheme.y = 18; mNav.appendChild(mTheme);
const mMenu = makeBox('Mobile Menu Button (48x48)', 48, 48, C.ink);
mMenu.x = 326; mMenu.y = 12; mNav.appendChild(mMenu);
const mMenuTxt = makeText('≡', 'IBM Plex Mono', 'Bold', 22, C.lime);
mMenuTxt.x = 17; mMenuTxt.y = 10; mMenu.appendChild(mMenuTxt);

const mHeroWrap = makeBox('Mobile Hero Photo Wrap', 390, 390, C.teal);
mHeroWrap.clipsContent = true;
mobile.appendChild(mHeroWrap);
const mHeroPhoto = makeBox('slot:hero-mobile', 390, 390, C.teal);
mHeroWrap.appendChild(mHeroPhoto);
slots['slot:hero-mobile'] = mHeroPhoto.id;
const mSun = figma.createEllipse();
mSun.name = 'Mobile Sun Disc (220px)';
mSun.resize(220, 220);
mSun.x = -110; mSun.y = -110;
mSun.fills = solid(C.lime);
mHeroWrap.appendChild(mSun);

const mHeroCopy = makeStack('Mobile Hero Copy', 'VERTICAL', 20, [32, 20, 48, 20], C.lime, { width: 390 });
mobile.appendChild(mHeroCopy);
mHeroCopy.appendChild(makeText('Work out your own numbers first.', 'Archivo', 'ExtraBold', 56, C.ink, { width: 350, lineHeight: 54 }));
mHeroCopy.appendChild(makeText('Honest solar and battery estimates for Perth roofs.', 'Source Sans 3', 'Regular', 17, C.ink, { width: 350, lineHeight: 24 }));
mHeroCopy.appendChild(makeBtn('Start your estimate', C.ink, C.lime));

const mEst = makeStack('Mobile Estimator Stepper', 'VERTICAL', 16, [48, 20, 48, 20], C.teal, { width: 390 });
mobile.appendChild(mEst);
const mEstCard = makeStack('Mobile Stepper Card', 'VERTICAL', 16, [20, 20, 20, 20], C.white, { width: 350 });
mEstCard.appendChild(makeText('Step 1 of 3 · Your roof', 'IBM Plex Mono', 'SemiBold', 13, C.ink));
mEstCard.appendChild(makeText('9,220 – 11,270 kWh/yr', 'IBM Plex Mono', 'Bold', 32, C.ink, { width: 310 }));
mEstCard.appendChild(makeBtn('Show my workings', C.ink, C.lime));
mEst.appendChild(mEstCard);

const mBatPhoto = makeBox('slot:battery-mobile', 390, 293, C.gridTeal);
mobile.appendChild(mBatPhoto);
slots['slot:battery-mobile'] = mBatPhoto.id;
const mBatCopy = makeStack('Mobile Battery Copy', 'VERTICAL', 16, [32, 20, 48, 20], C.teal, { width: 390 });
mBatCopy.appendChild(makeText('What a battery actually changes', 'Archivo', 'ExtraBold', 36, C.white, { width: 350, lineHeight: 40 }));
mobile.appendChild(mBatCopy);

const mRailsPhoto = makeBox('slot:rails-mobile', 390, 260, C.gridTeal);
mobile.appendChild(mRailsPhoto);
slots['slot:rails-mobile'] = mRailsPhoto.id;
const mFooter = makeStack('Mobile Footer', 'VERTICAL', 12, [40, 20, 40, 20], C.teal, { width: 390 });
mFooter.appendChild(makeText('IRONWOOD REACH SOLAR', 'Archivo', 'ExtraBold', 18, C.lime));
mFooter.appendChild(makeText('The look and the features can all change to suit you.', 'Source Sans 3', 'Regular', 15, C.white, { width: 350 }));
mobile.appendChild(mFooter);

const potA = makeStack('Potential: sun across the roof', 'VERTICAL', 0, [0, 0, 0, 0], C.lime, { width: 1440 });
potA.x = 2000; potA.y = 0;
potA.counterAxisSizingMode = 'FIXED';
page.appendChild(potA);

for (const [idx, label, sunX, hl] of [
  [1, 'Morning', 80, 'From first light'],
  [2, 'Midday', 460, 'Across the peak'],
  [3, 'Late afternoon', 860, 'to the last gold hour']
]) {
  const scene = makeBox(`Scene ${idx}: ${label}`, 1440, 900, C.lime);
  scene.clipsContent = true;
  potA.appendChild(scene);

  const pNav = makeBox(`Nav ${idx}`, 1440, 72, C.lime);
  scene.appendChild(pNav);
  const pWm = makeText('IRONWOOD REACH SOLAR', 'Archivo', 'ExtraBold', 20, C.ink);
  pWm.x = 80; pWm.y = 24; pNav.appendChild(pWm);

  const pPhoto = makeBox(`slot:potential-a-${idx}`, 1040, 720, C.teal);
  pPhoto.x = 80; pPhoto.y = 90;
  scene.appendChild(pPhoto);
  slots[`slot:potential-a-${idx}`] = pPhoto.id;

  const pSun = figma.createEllipse();
  pSun.name = `Sun Disc ${label}`;
  pSun.resize(520, 520);
  pSun.x = sunX; pSun.y = 40;
  pSun.fills = solid(C.lime);
  scene.appendChild(pSun);

  if (idx === 3) {
    const pRails = makeBox('slot:potential-a-rails', 320, 400, C.gridTeal);
    pRails.x = 80; pRails.y = 410;
    scene.appendChild(pRails);
    slots['slot:potential-a-rails'] = pRails.id;
  }

  const pRail = makeStack(`Rail ${label}`, 'VERTICAL', 20, [96, 28, 40, 28], C.teal, { width: 320 });
  pRail.x = 1120; pRail.y = 0; pRail.resize(320, 900);
  pRail.appendChild(makeText(label.toUpperCase(), 'IBM Plex Mono', 'Bold', 20, C.lime));
  pRail.appendChild(makeText('Starting assumption you can change: 1,600 kWh/kW/yr', 'Source Sans 3', 'Regular', 18, C.white, { width: 264, lineHeight: 26 }));
  scene.appendChild(pRail);

  const pHl = makeText(hl, 'Archivo', 'ExtraBold', 110, C.ink, { width: 1000, lineHeight: 100 });
  pHl.x = 80; pHl.y = 740;
  scene.appendChild(pHl);
}

const potB = makeBox('Potential: install tracker', 1440, 1024, C.lime);
potB.x = 3520; potB.y = 0;
page.appendChild(potB);

const pbNav = makeBox('Tracker Header', 1440, 72, C.lime);
potB.appendChild(pbNav);
const pbWm = makeText('IRONWOOD REACH SOLAR', 'Archivo', 'ExtraBold', 20, C.ink);
pbWm.x = 40; pbWm.y = 24; pbNav.appendChild(pbWm);
const pbTitleR = makeText('Your install', 'Source Sans 3', 'SemiBold', 18, C.ink);
pbTitleR.x = 1310; pbTitleR.y = 24; pbNav.appendChild(pbTitleR);

const pbLeft = makeStack('Left Column', 'VERTICAL', 20, [32, 28, 28, 28], C.teal, { width: 400 });
pbLeft.x = 0; pbLeft.y = 72; pbLeft.resize(400, 952);
potB.appendChild(pbLeft);
pbLeft.appendChild(makeText('REF IR-2026-041', 'IBM Plex Mono', 'Bold', 24, C.lime));
pbLeft.appendChild(makeText('Roof type: Metal\nStoreys: One\nInterest: Panels + battery', 'IBM Plex Mono', 'Regular', 16, C.white, { width: 344, lineHeight: 26 }));
const pbPhoto = makeBox('slot:potential-b-battery', 344, 258, C.gridTeal);
pbLeft.appendChild(pbPhoto);
slots['slot:potential-b-battery'] = pbPhoto.id;

const pbCenter = makeStack('Centre Timeline', 'VERTICAL', 18, [36, 40, 36, 40], C.lime, { width: 720 });
pbCenter.x = 400; pbCenter.y = 72; pbCenter.resize(720, 952);
potB.appendChild(pbCenter);
pbCenter.appendChild(makeText('Your install', 'Archivo', 'ExtraBold', 64, C.ink));
for (const [st, state] of [
  ['Roof check', 'done'], ['Design', 'done'], ['Paperwork', 'done'],
  ['Scaffold or ladder day', 'current'], ['Mounting', 'next'],
  ['Inverter', 'next'], ['Test', 'next'], ['Handover walk-through', 'next']
]) {
  const bg = state === 'current' ? C.teal : (state === 'done' ? C.chartreuse : C.white);
  const fg = state === 'current' ? C.white : C.ink;
  const row = makeStack(`Step: ${st}`, 'HORIZONTAL', 14, [12, 16, 12, 16], bg, { stroke: C.ink, width: 640 });
  row.appendChild(makeText(state === 'done' ? '✓' : (state === 'current' ? '●' : '○'), 'IBM Plex Mono', 'Bold', 18, fg));
  row.appendChild(makeText(st, 'Archivo', 'ExtraBold', 24, fg));
  pbCenter.appendChild(row);
}

const pbRight = makeStack('Right Column', 'VERTICAL', 20, [32, 24, 32, 24], C.mint, { width: 320 });
pbRight.x = 1120; pbRight.y = 72; pbRight.resize(320, 952);
potB.appendChild(pbRight);
const estMini = makeStack('Your Estimate Card', 'VERTICAL', 12, [20, 20, 20, 20], C.white, { stroke: C.ink, width: 272 });
estMini.appendChild(makeText('Your estimate', 'Archivo', 'Bold', 20, C.ink));
estMini.appendChild(makeText('9,220 to 11,270 kWh/yr', 'IBM Plex Mono', 'Bold', 20, C.ink, { width: 232 }));
estMini.appendChild(makeText('Show my workings →', 'Source Sans 3', 'SemiBold', 16, C.ink));
pbRight.appendChild(estMini);
pbRight.appendChild(makeText('Questions for your installer', 'Archivo', 'Bold', 18, C.ink));

const states = makeStack('Interactive States Strip', 'VERTICAL', 24, [40, 48, 40, 48], C.lime, { width: 1440 });
states.x = 0; states.y = desktop.height + 120;
page.appendChild(states);
states.appendChild(makeText('Interactive states — Neon Citrus (hover, focus 3px, selected)', 'Archivo', 'ExtraBold', 28, C.ink));
const stRow = makeStack('States Row', 'HORIZONTAL', 24, [0, 0, 0, 0], null);
stRow.appendChild(makeBtn('Default CTA', C.ink, C.lime));
const focusBtn = makeBtn('Focus CTA (3px)', C.ink, C.lime);
focusBtn.strokes = solid(C.ink); focusBtn.strokeWeight = 3;
stRow.appendChild(focusBtn);
stRow.appendChild(makeChip('Chip default', false));
stRow.appendChild(makeChip('Chip selected', true));
const tealChip = makeStack('Teal CTA Focus', 'HORIZONTAL', 8, [14, 24, 14, 24], C.teal);
tealChip.strokes = solid(C.lime); tealChip.strokeWeight = 3;
tealChip.appendChild(makeText('Teal focus (3px #F4FF61)', 'Archivo', 'Bold', 16, C.lime));
stRow.appendChild(tealChip);
states.appendChild(stRow);

return {
  pageId: page.id,
  frames: {
    desktop: desktop.id,
    mobile: mobile.id,
    potentialA: potA.id,
    potentialB: potB.id,
    states: states.id
  },
  slots
};
