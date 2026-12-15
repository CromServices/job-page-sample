// Corvane Pest Control — Deep Ocean v3 (Figma Plugin API payload)
// Palette: Deep Ocean (#E0F7FF, #7FD4F5, #2A8FD8, #1446A0, #0A1A4A)

const C = {
  ice:   { r: 224/255, g: 247/255, b: 255/255 }, // #E0F7FF
  sky:   { r: 127/255, g: 212/255, b: 245/255 }, // #7FD4F5
  mid:   { r: 42/255,  g: 143/255, b: 216/255 }, // #2A8FD8
  royal: { r: 20/255,  g: 70/255,  b: 160/255 }, // #1446A0
  navy:  { r: 10/255,  g: 26/255,  b: 74/255  }, // #0A1A4A
  white: { r: 1,       g: 1,       b: 1       }, // #FFFFFF
  dark:  { r: 10/255,  g: 10/255,  b: 10/255  }, // #0A0A0A
};

function solid(color, opacity = 1) {
  return [{ type: 'SOLID', color, opacity }];
}

async function resolveFonts() {
  const avail = await figma.listAvailableFontsAsync();
  const has = (fam, style) => avail.some(f => f.fontName.family === fam && f.fontName.style === style);
  const pick = (prefs) => {
    for (const [fam, style] of prefs) {
      if (has(fam, style)) return { family: fam, style };
    }
    return { family: 'Inter', style: 'Regular' };
  };
  const fonts = {
    display: pick([['Familjen Grotesk', 'Bold'], ['Inter', 'Bold']]),
    body:    pick([['IBM Plex Sans', 'Regular'], ['Inter', 'Regular']]),
    bodyMed: pick([['IBM Plex Sans', 'Medium'], ['IBM Plex Sans', 'SemiBold'], ['Inter', 'Medium']]),
    bodyBold:pick([['IBM Plex Sans', 'Bold'], ['Inter', 'Bold']]),
    mono:    pick([['JetBrains Mono', 'Regular'], ['Inter', 'Regular']]),
    monoBold:pick([['JetBrains Mono', 'Bold'], ['Inter', 'Bold']]),
  };
  const loaded = new Set();
  for (const fn of Object.values(fonts)) {
    const key = fn.family + '::' + fn.style;
    if (!loaded.has(key)) {
      await figma.loadFontAsync(fn);
      loaded.add(key);
    }
  }
  return fonts;
}

function makeText(fonts, str, size, color, opts = {}) {
  const t = figma.createText();
  const fontKey = opts.font || 'body';
  t.fontName = fonts[fontKey];
  t.fontSize = size;
  t.characters = str;
  t.fills = solid(color);
  if (opts.lineHeight) t.lineHeight = { value: opts.lineHeight, unit: 'PIXELS' };
  if (opts.letterSpacing) t.letterSpacing = { value: opts.letterSpacing, unit: 'PERCENT' };
  if (opts.width) {
    t.resize(opts.width, t.height);
    t.textAutoResize = 'HEIGHT';
  } else {
    t.textAutoResize = 'WIDTH_AND_HEIGHT';
  }
  if (opts.align) t.textAlignHorizontal = opts.align;
  return t;
}

function makeFrame(name, w, h, fill, opts = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.resize(w, h);
  f.fills = fill ? solid(fill) : [];
  f.clipsContent = opts.clip !== undefined ? opts.clip : false;
  if (opts.layout) {
    f.layoutMode = opts.layout;
    f.primaryAxisSizingMode = opts.primarySizing || 'AUTO';
    f.counterAxisSizingMode = opts.counterSizing || 'FIXED';
    f.itemSpacing = opts.gap || 0;
    f.paddingTop = opts.pt || 0;
    f.paddingBottom = opts.pb || 0;
    f.paddingLeft = opts.pl || 0;
    f.paddingRight = opts.pr || 0;
    if (opts.primaryAlign) f.primaryAxisAlignItems = opts.primaryAlign;
    if (opts.counterAlign) f.counterAxisAlignItems = opts.counterAlign;
  }
  if (opts.stroke) {
    f.strokes = solid(opts.stroke);
    f.strokeWeight = opts.strokeWeight || 2;
  }
  return f;
}

function makeRect(name, w, h, fill, opts = {}) {
  const r = figma.createRectangle();
  r.name = name;
  r.resize(w, h);
  r.fills = fill ? solid(fill) : [];
  if (opts.stroke) {
    r.strokes = solid(opts.stroke);
    r.strokeWeight = opts.strokeWeight || 2;
  }
  if (opts.radius) r.cornerRadius = opts.radius;
  return r;
}

function addPunchedCorner(parent, slabColor, size = 24) {
  const c = figma.createEllipse();
  c.name = 'punched-corner';
  c.resize(size, size);
  c.x = -size / 2;
  c.y = -size / 2;
  c.fills = solid(slabColor);
  parent.appendChild(c);
}

function makeButton(fonts, label, bg, fg, w, h, outlineColor = null) {
  const btn = makeFrame('btn-' + label.toLowerCase().replace(/\s+/g, '-'), w, h, bg, {
    layout: 'HORIZONTAL',
    primarySizing: 'FIXED',
    counterSizing: 'FIXED',
    primaryAlign: 'CENTER',
    counterAlign: 'CENTER',
    stroke: outlineColor,
    strokeWeight: outlineColor ? 2 : 0,
  });
  const t = makeText(fonts, label, 18, fg, { font: 'bodyBold' });
  btn.appendChild(t);
  return btn;
}

const PESTS = [
  { name: 'Termites', ref: 'CPC-01', icon: 'skirting' },
  { name: 'Rodents', ref: 'CPC-02', icon: 'shelf' },
  { name: 'Cockroaches', ref: 'CPC-03', icon: 'sink' },
  { name: 'Ants', ref: 'CPC-04', icon: 'sill' },
  { name: 'Spiders', ref: 'CPC-05', icon: 'window' },
  { name: 'Bed bugs', ref: 'CPC-06', icon: 'bed' },
  { name: 'Wasps & bees', ref: 'CPC-07', icon: 'eave' },
  { name: 'Fleas', ref: 'CPC-08', icon: 'rug' },
  { name: 'Not sure', ref: 'CPC-09', icon: 'question' },
];

function addPictogram(parent, type, color) {
  const g = makeFrame('icon-' + type, 28, 28, null, { clip: false });
  const line = (x, y, w, h) => {
    const r = makeRect('l', w, h, color);
    r.x = x; r.y = y;
    g.appendChild(r);
  };
  if (type === 'skirting') { line(2, 22, 24, 2); line(2, 14, 24, 2); line(6, 4, 2, 10); }
  else if (type === 'shelf') { line(2, 10, 24, 2); line(2, 20, 24, 2); line(6, 12, 2, 8); line(20, 12, 2, 8); }
  else if (type === 'sink') { line(4, 14, 20, 2); line(6, 16, 16, 8); line(13, 6, 2, 8); line(13, 6, 6, 2); }
  else if (type === 'sill') { line(2, 22, 24, 2); line(6, 4, 2, 18); line(20, 4, 2, 18); line(6, 4, 16, 2); }
  else if (type === 'window') { line(4, 4, 20, 2); line(4, 4, 2, 20); line(22, 4, 2, 20); line(4, 22, 20, 2); line(13, 4, 2, 20); }
  else if (type === 'bed') { line(2, 16, 24, 2); line(2, 10, 2, 14); line(24, 14, 2, 10); line(4, 12, 8, 4); }
  else if (type === 'eave') { line(2, 8, 24, 2); line(6, 10, 2, 14); line(2, 8, 12, 6); }
  else if (type === 'rug') { line(2, 8, 24, 12, null); const r = makeRect('rug', 24, 12, null, { stroke: color, strokeWeight: 2 }); r.x = 2; r.y = 8; g.appendChild(r); }
  else {
    const c = figma.createEllipse();
    c.resize(22, 22); c.x = 3; c.y = 3;
    c.fills = []; c.strokes = solid(color); c.strokeWeight = 2;
    g.appendChild(c);
  }
  parent.appendChild(g);
}

(async () => {
  const fonts = await resolveFonts();
  const page = figma.currentPage;
  page.name = 'Corvane Pest Control — Deep Ocean v3';

  const imageSlots = {};

  // =========================================================
  // FRAME 1: DESKTOP (1440px)
  // =========================================================
  const desktop = makeFrame('Desktop — Corvane Pest Control (1440)', 1440, 100, C.royal, {
    layout: 'VERTICAL',
    primarySizing: 'AUTO',
    counterSizing: 'FIXED',
    clip: true,
  });
  desktop.x = 0; desktop.y = 0;

  // 1.1 Header (72px, #0A1A4A)
  const header = makeFrame('Header', 1440, 72, C.navy, { clip: true });
  const hContainer = makeFrame('Header-Inner', 1280, 72, null, {
    layout: 'HORIZONTAL',
    primarySizing: 'FIXED',
    counterSizing: 'FIXED',
    primaryAlign: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
  });
  hContainer.x = 80; hContainer.y = 0;
  hContainer.appendChild(makeText(fonts, 'Corvane Pest Control', 22, C.ice, { font: 'display' }));
  const navRow = makeFrame('Nav-Links', 100, 36, null, {
    layout: 'HORIZONTAL',
    primarySizing: 'AUTO',
    counterSizing: 'FIXED',
    gap: 24,
    counterAlign: 'CENTER',
  });
  for (const nl of ['The pests', 'How a visit works', 'Termites', 'Get a quote', 'Prepare', 'Service area', 'Office']) {
    navRow.appendChild(makeText(fonts, nl, 15, C.ice, { font: 'bodyMed' }));
  }
  const themeBtn = makeFrame('Theme-Toggle', 36, 36, C.royal, {
    layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
    primaryAlign: 'CENTER', counterAlign: 'CENTER', stroke: C.sky, strokeWeight: 2
  });
  themeBtn.appendChild(makeText(fonts, '◐', 16, C.ice, { font: 'bodyBold' }));
  navRow.appendChild(themeBtn);
  hContainer.appendChild(navRow);
  header.appendChild(hContainer);
  const hEdge = makeRect('Galvanised-Edge', 1440, 2, C.sky);
  hEdge.x = 0; hEdge.y = 70;
  header.appendChild(hEdge);
  desktop.appendChild(header);

  // 1.2 Hero (756px high so Header 72 + Hero 756 + Drawer 72 = 900px exact first view!)
  const hero = makeFrame('Hero-Slab', 1440, 756, C.royal, { clip: true });
  const heroContainer = makeFrame('Hero-1280', 1280, 756, null, { clip: false });
  heroContainer.x = 80; heroContainer.y = 0;

  // Headline top-left (2 lines, 96px/92px)
  const h1 = makeText(fonts, 'Tell us what you found.\nSee what happens next.', 84, C.ice, {
    font: 'display', width: 760, lineHeight: 86, letterSpacing: -2
  });
  h1.x = 0; h1.y = 28;
  heroContainer.appendChild(h1);

  // 3x3 Picker Grid (224 x 132 cards, 16px gaps => width 704, height 428)
  const pickerGrid = makeFrame('Pest-Picker-Grid', 704, 428, null, { clip: false });
  pickerGrid.x = 0; pickerGrid.y = 220;
  PESTS.forEach((p, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const px = col * (224 + 16);
    const py = row * (132 + 16);
    const isSel = i === 0;
    if (isSel) {
      const offset = makeRect('Selected-Offset', 224, 132, C.mid);
      offset.x = px + 8; offset.y = py + 8;
      pickerGrid.appendChild(offset);
    }
    const card = makeFrame('Picker-' + p.name, 224, 132, isSel ? C.sky : C.ice, {
      layout: 'VERTICAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
      primaryAlign: 'SPACE_BETWEEN', pt: 16, pb: 16, pl: 18, pr: 18, clip: true
    });
    card.x = px; card.y = py;
    addPictogram(card, p.icon, C.navy);
    card.appendChild(makeText(fonts, p.name, 26, C.navy, { font: 'display', width: 188 }));
    pickerGrid.appendChild(card);
  });
  heroContainer.appendChild(pickerGrid);

  // Buttons under picker (y = 670, fits inside 756!)
  const btnQuote = makeButton(fonts, 'Get a quote', C.sky, C.navy, 240, 64);
  btnQuote.x = 0; btnQuote.y = 668;
  heroContainer.appendChild(btnQuote);

  const btnCall = makeButton(fonts, 'Call now', C.royal, C.ice, 160, 64, C.ice);
  btnCall.x = 256; btnCall.y = 668;
  heroContainer.appendChild(btnCall);

  // Hero Photo Strip (480 x 756 flush top & right of 1280 container; 800px in full scroll)
  const heroPhoto = makeRect('IMAGE_SLOT_HERO', 480, 740, C.navy);
  heroPhoto.x = 800; heroPhoto.y = 0;
  heroContainer.appendChild(heroPhoto);
  imageSlots['IMAGE_SLOT_HERO'] = heroPhoto.id;

  // Quote tab overlapping hero photo's lower-left corner by 48px
  const quoteTab = makeButton(fonts, 'Get a quote', C.sky, C.navy, 240, 64);
  quoteTab.name = 'Hero-Quote-Tab-Overlap';
  quoteTab.x = 608; // 800 - 240 + 48 = 608 (overlaps photo left edge by 48px!)
  quoteTab.y = 640; // within first 900px!
  heroContainer.appendChild(quoteTab);

  hero.appendChild(heroContainer);
  desktop.appendChild(hero);

  // 1.3 How a visit works (Sky #7FD4F5 band, 96px top/bottom)
  const visitBand = makeFrame('How-A-Visit-Works', 1440, 100, C.sky, {
    layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED',
    pt: 96, pb: 96, pl: 80, pr: 80, gap: 48
  });
  visitBand.appendChild(makeText(fonts, 'How a visit works', 56, C.navy, { font: 'display', width: 1280 }));
  const stepsRow = makeFrame('Steps-Row', 1280, 320, null, {
    layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'AUTO', gap: 24
  });
  const STEPS = [
    ['01', 'Tell us what you saw', 'Pick the pest or describe the sign in under a minute.'],
    ['02', 'Confirm suburb & time', 'Choose a two-hour arrival window that suits your week.'],
    ['03', 'Measured inspection', 'The technician checks access points, moisture and harbourage.'],
    ['04', 'Clear written report', 'You get plain notes on what was found and what comes next.'],
  ];
  for (const [num, title, desc] of STEPS) {
    const col = makeFrame('Step-' + num, 302, 100, null, {
      layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED', gap: 12
    });
    col.appendChild(makeText(fonts, num, 160, C.navy, { font: 'display', lineHeight: 150 }));
    col.appendChild(makeText(fonts, title, 28, C.navy, { font: 'display', width: 302 }));
    col.appendChild(makeText(fonts, desc, 18, C.navy, { font: 'body', width: 302, lineHeight: 28 }));
    stepsRow.appendChild(col);
  }
  visitBand.appendChild(stepsRow);
  const chalkLine = makeRect('Chalk-Divider', 1280, 4, C.navy);
  visitBand.appendChild(chalkLine);
  desktop.appendChild(visitBand);

  // 1.4 The pests (Royal #1446A0 slab, accordion of 9 job-sheet rows)
  const pestsBand = makeFrame('The-Pests-Slab', 1440, 100, C.royal, {
    layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED',
    pt: 128, pb: 128, pl: 80, pr: 80, gap: 32
  });
  pestsBand.appendChild(makeText(fonts, 'The pests', 56, C.ice, { font: 'display', width: 1280 }));

  // Open row 1 (Termites) as #E0F7FF job sheet with punched corner
  const openSheet = makeFrame('Job-Sheet-Termites-Open', 1280, 100, C.ice, {
    layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED',
    pt: 32, pb: 32, pl: 40, pr: 40, gap: 24, clip: true
  });
  const sheetHead = makeFrame('Sheet-Header', 1200, 40, null, {
    layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'AUTO', primaryAlign: 'SPACE_BETWEEN', counterAlign: 'CENTER'
  });
  sheetHead.appendChild(makeText(fonts, 'Termites', 32, C.navy, { font: 'display' }));
  sheetHead.appendChild(makeText(fonts, 'REF // CPC-01', 16, C.royal, { font: 'monoBold' }));
  openSheet.appendChild(sheetHead);
  openSheet.appendChild(makeRect('Ruled-Line', 1200, 1, C.mid));
  const cols3 = makeFrame('Sheet-3-Cols', 1200, 100, null, {
    layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'AUTO', gap: 32
  });
  const TCOLS = [
    ['What it usually means', 'Mud leads on brick piers, hollow-sounding skirting or discarded wings near window sills point to active foraging.'],
    ['The next hour (do and do not)', 'Do keep the area undisturbed and take a clear photo. Do not spray surface fly spray or break open mud tubes.'],
    ['What the technician will look at', 'Subfloor piers, skirting boards with a moisture meter, roof void timbers, wet areas and external perimeter.'],
  ];
  for (const [ct, cb] of TCOLS) {
    const c = makeFrame('Col', 378, 100, null, { layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED', gap: 8 });
    c.appendChild(makeText(fonts, ct, 18, C.navy, { font: 'bodyBold', width: 378 }));
    c.appendChild(makeText(fonts, cb, 18, C.navy, { font: 'body', width: 378, lineHeight: 28 }));
    cols3.appendChild(c);
  }
  openSheet.appendChild(cols3);
  pestsBand.appendChild(openSheet);

  // Remaining 8 closed rows
  for (let i = 1; i < PESTS.length; i++) {
    const row = makeFrame('Accordion-' + PESTS[i].name, 1280, 64, C.royal, {
      layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
      primaryAlign: 'SPACE_BETWEEN', counterAlign: 'CENTER', pb: 12
    });
    row.appendChild(makeText(fonts, PESTS[i].name, 28, C.ice, { font: 'display' }));
    row.appendChild(makeText(fonts, PESTS[i].ref + '  +', 16, C.sky, { font: 'mono' }));
    pestsBand.appendChild(row);
    pestsBand.appendChild(makeRect('Rule-' + i, 1280, 2, C.sky));
  }
  desktop.appendChild(pestsBand);

  // 1.5 Termite inspection (Mid blue #2A8FD8 band — dark text #0A1A4A ONLY!)
  const inspBand = makeFrame('Termite-Inspection-Band', 1440, 720, C.mid, { clip: false });
  const inspLeft = makeFrame('Insp-Left', 760, 100, null, {
    layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED', gap: 24
  });
  inspLeft.x = 80; inspLeft.y = 96;
  inspLeft.appendChild(makeText(fonts, 'Termite inspection', 56, C.navy, { font: 'display', width: 760 }));
  inspLeft.appendChild(makeText(fonts, 'Two-hour arrival windows. Final price confirmed after the technician sees the property — Get a quote.', 18, C.navy, { font: 'body', width: 700, lineHeight: 28 }));

  // Day strip
  const dayStrip = makeFrame('Day-Strip', 700, 56, null, { layout: 'HORIZONTAL', primarySizing: 'AUTO', counterSizing: 'FIXED', gap: 12 });
  for (const [d, full] of [['Mon 15', false], ['Tue 16', false], ['Wed 17 (Full)', true], ['Thu 18', false], ['Fri 19', false]]) {
    const chip = makeFrame('Day-' + d, 128, 52, full ? C.mid : C.ice, {
      layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
      primaryAlign: 'CENTER', counterAlign: 'CENTER', stroke: C.navy, strokeWeight: 2
    });
    chip.appendChild(makeText(fonts, d, 15, C.navy, { font: 'bodyBold' }));
    dayStrip.appendChild(chip);
  }
  inspLeft.appendChild(dayStrip);

  const reportSheet = makeFrame('Written-Report-Sheet', 700, 100, C.ice, {
    layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED', pt: 24, pb: 24, pl: 28, pr: 28, gap: 10
  });
  reportSheet.appendChild(makeText(fonts, 'How to prepare & written report', 24, C.navy, { font: 'display', width: 644 }));
  reportSheet.appendChild(makeText(fonts, 'Clear access to the roof void manhole, subfloor trap and perimeter walls. Includes a plain-language written report with moisture readings.', 18, C.navy, { font: 'body', width: 644, lineHeight: 28 }));
  inspLeft.appendChild(reportSheet);
  inspBand.appendChild(inspLeft);

  // Inspection photo (420 x 560, bleeds 64px off top of mid-blue slab)
  const inspPhoto = makeRect('IMAGE_SLOT_INSPECTION', 420, 560, C.navy);
  inspPhoto.x = 940; inspPhoto.y = -64;
  inspBand.appendChild(inspPhoto);
  imageSlots['IMAGE_SLOT_INSPECTION'] = inspPhoto.id;

  // #0A1A4A job-sheet label overlapping lower-left corner by 48px
  const inspLabel = makeFrame('Insp-Overlap-Label', 300, 88, C.navy, {
    layout: 'VERTICAL', primarySizing: 'FIXED', counterSizing: 'FIXED', pt: 16, pb: 16, pl: 20, pr: 20, gap: 4
  });
  inspLabel.x = 892; inspLabel.y = 408;
  inspLabel.appendChild(makeText(fonts, 'REF // INS-01', 14, C.sky, { font: 'mono' }));
  inspLabel.appendChild(makeText(fonts, 'What the inspector checks', 20, C.ice, { font: 'display' }));
  inspBand.appendChild(inspLabel);
  desktop.appendChild(inspBand);

  // 1.6 Quote builder (Royal #1446A0 slab)
  const quoteBand = makeFrame('Quote-Builder-Slab', 1440, 100, C.royal, {
    layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED',
    pt: 128, pb: 128, pl: 80, pr: 80, gap: 40
  });
  quoteBand.appendChild(makeText(fonts, 'Build your quote', 56, C.ice, { font: 'display', width: 1280 }));
  const quoteRow = makeFrame('Quote-Row', 1280, 100, null, {
    layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'AUTO', gap: 32
  });
  const quoteForm = makeFrame('Quote-Job-Sheet', 880, 100, C.ice, {
    layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED', pt: 36, pb: 36, pl: 40, pr: 40, gap: 20
  });
  quoteForm.appendChild(makeText(fonts, 'Step 1 of 3 — What you found & access', 28, C.navy, { font: 'display', width: 800 }));
  quoteForm.appendChild(makeText(fonts, 'Selected pest: Termites · Roof void or subfloor access?', 18, C.navy, { font: 'body', width: 800 }));
  const inputBox = makeFrame('Styled-Input', 800, 52, C.ice, {
    layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
    counterAlign: 'CENTER', pl: 16, pr: 16, stroke: C.royal, strokeWeight: 2
  });
  inputBox.appendChild(makeText(fonts, 'Suburb & 4-digit postcode (e.g. Fremantle 6160)', 18, C.navy, { font: 'body' }));
  quoteForm.appendChild(inputBox);
  quoteForm.appendChild(makeText(fonts, 'Final price confirmed after the technician sees the property.', 16, C.royal, { font: 'bodyMed', width: 800 }));
  quoteForm.appendChild(makeButton(fonts, 'Get a quote', C.sky, C.navy, 240, 56));
  quoteRow.appendChild(quoteForm);

  const stepSummary = makeFrame('Step-Summary-Column', 368, 100, C.navy, {
    layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED', pt: 32, pb: 32, pl: 28, pr: 28, gap: 16,
    stroke: C.sky, strokeWeight: 2
  });
  stepSummary.appendChild(makeText(fonts, 'JOB SUMMARY', 16, C.sky, { font: 'monoBold' }));
  stepSummary.appendChild(makeText(fonts, 'Pest: Termites\nProperty: House\nWindow: Morning\nFee: Get a quote', 18, C.ice, { font: 'body', width: 312, lineHeight: 30 }));
  quoteRow.appendChild(stepSummary);
  quoteBand.appendChild(quoteRow);
  desktop.appendChild(quoteBand);

  // 1.7 Prepare for your visit (Mid blue #2A8FD8 band)
  const prepBand = makeFrame('Prepare-Band', 1440, 720, C.mid, { clip: false });
  prepBand.appendChild((() => { const t = makeText(fonts, 'Prepare for your visit', 56, C.navy, { font: 'display', width: 1280 }); t.x = 80; t.y = 72; return t; })());
  const kitchenPhoto = makeRect('IMAGE_SLOT_KITCHEN', 640, 480, C.navy);
  kitchenPhoto.x = 80; kitchenPhoto.y = 168;
  prepBand.appendChild(kitchenPhoto);
  imageSlots['IMAGE_SLOT_KITCHEN'] = kitchenPhoto.id;

  const prepOverlap = makeFrame('Kitchen-Overlap-Sheet', 400, 260, C.ice, {
    layout: 'VERTICAL', primarySizing: 'FIXED', counterSizing: 'FIXED', pt: 24, pb: 24, pl: 28, pr: 28, gap: 12,
    stroke: C.mid, strokeWeight: 1
  });
  prepOverlap.x = 640; prepOverlap.y = 340;
  prepOverlap.appendChild(makeText(fonts, 'REF // PREP-03', 14, C.royal, { font: 'monoBold' }));
  prepOverlap.appendChild(makeText(fonts, 'Cockroaches: clear under the sink', 24, C.navy, { font: 'display', width: 344 }));
  prepOverlap.appendChild(makeText(fonts, 'Empty the cupboard under the kitchen sink, wipe benchtops dry and leave fridge kickboards accessible.', 18, C.navy, { font: 'body', width: 344, lineHeight: 26 }));
  prepBand.appendChild(prepOverlap);
  desktop.appendChild(prepBand);

  // 1.8 Service area & Footer (Royal #1446A0 + Navy #0A1A4A)
  const areaBand = makeFrame('Service-Area-Slab', 1440, 100, C.royal, {
    layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED', pt: 96, pb: 96, pl: 80, pr: 80, gap: 24
  });
  areaBand.appendChild(makeText(fonts, 'Where we work across Perth', 56, C.ice, { font: 'display', width: 1280 }));
  areaBand.appendChild(makeText(fonts, 'Fremantle · Subiaco · Joondalup · Midland · Armadale · Rockingham · Cottesloe · Morley · Canning Vale', 20, C.sky, { font: 'bodyMed', width: 1280, lineHeight: 32 }));
  desktop.appendChild(areaBand);

  const footer = makeFrame('Footer', 1440, 100, C.navy, {
    layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED', pt: 48, pb: 96, pl: 80, pr: 80, gap: 16
  });
  footer.appendChild(makeRect('Footer-Galvanised-Edge', 1280, 2, C.sky));
  footer.appendChild(makeText(fonts, 'Corvane Pest Control — Australia', 24, C.ice, { font: 'display' }));
  footer.appendChild(makeText(fonts, 'Mon–Fri 7:00 am – 6:00 pm · Sat 8:00 am – 2:00 pm · Office view · Privacy · Access', 18, C.ice, { font: 'body', width: 1280 }));
  footer.appendChild(makeText(fonts, 'The look and the features can all change to suit you.', 16, C.sky, { font: 'body', width: 1280 }));
  desktop.appendChild(footer);

  // Pinned 72px Office Drawer overlay note at bottom of Desktop first view (y=828)
  const pinnedDrawer = makeFrame('Pinned-Office-Drawer-72px', 1440, 72, C.navy, {
    layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
    primaryAlign: 'SPACE_BETWEEN', counterAlign: 'CENTER', pl: 80, pr: 80, stroke: C.sky, strokeWeight: 2
  });
  pinnedDrawer.x = 0; pinnedDrawer.y = 828;
  pinnedDrawer.appendChild(makeText(fonts, 'Office  //  Live enquiries & tracking', 16, C.ice, { font: 'monoBold' }));
  pinnedDrawer.appendChild(makeText(fonts, '● Ready for quote_submit', 15, C.sky, { font: 'mono' }));
  desktop.appendChild(pinnedDrawer);
  pinnedDrawer.layoutPositioning = 'ABSOLUTE';
  pinnedDrawer.x = 0; pinnedDrawer.y = 828;

  // =========================================================
  // FRAME 2: MOBILE (390px)
  // =========================================================
  const mobile = makeFrame('Mobile — Corvane Pest Control (390)', 390, 100, C.royal, {
    layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED', clip: true
  });
  mobile.x = 1520; mobile.y = 0;

  const mHeader = makeFrame('Mobile-Header', 390, 64, C.navy, {
    layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
    primaryAlign: 'SPACE_BETWEEN', counterAlign: 'CENTER', pl: 16, pr: 16
  });
  mHeader.appendChild(makeText(fonts, 'Corvane Pest Control', 18, C.ice, { font: 'display' }));
  mHeader.appendChild(makeText(fonts, '◐', 18, C.sky, { font: 'bodyBold' }));
  mobile.appendChild(mHeader);

  const mHero = makeFrame('Mobile-Hero', 390, 100, C.royal, {
    layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED', pt: 24, pb: 24, pl: 16, pr: 16, gap: 16
  });
  mHero.appendChild(makeText(fonts, 'Tell us what you found.\nSee what happens next.', 48, C.ice, { font: 'display', width: 358, lineHeight: 50 }));
  // 2-col picker
  for (let r = 0; r < 4; r++) {
    const row = makeFrame('M-Picker-Row-' + r, 358, 88, null, { layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED', gap: 12 });
    for (let c = 0; c < 2; c++) {
      const p = PESTS[r * 2 + c];
      const card = makeFrame('M-' + p.name, 173, 88, (r === 0 && c === 0) ? C.sky : C.ice, {
        layout: 'VERTICAL', primarySizing: 'FIXED', counterSizing: 'FIXED', pt: 12, pb: 12, pl: 12, pr: 12, gap: 6
      });
      card.appendChild(makeText(fonts, p.ref, 12, C.royal, { font: 'mono' }));
      card.appendChild(makeText(fonts, p.name, 20, C.navy, { font: 'display', width: 149 }));
      row.appendChild(card);
    }
    mHero.appendChild(row);
  }
  mobile.appendChild(mHero);

  // 390 x 220 hero photo bleeding off both sides
  const mHeroPhoto = makeRect('IMAGE_SLOT_MOBILE_HERO', 390, 220, C.navy);
  mobile.appendChild(mHeroPhoto);
  imageSlots['IMAGE_SLOT_MOBILE_HERO'] = mHeroPhoto.id;

  const mSticky = makeFrame('Mobile-Sticky-Bar', 390, 68, C.navy, {
    layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
    primaryAlign: 'SPACE_BETWEEN', counterAlign: 'CENTER', pl: 16, pr: 16, gap: 12
  });
  mSticky.appendChild(makeButton(fonts, 'Call now', C.navy, C.ice, 168, 48, C.ice));
  mSticky.appendChild(makeButton(fonts, 'Get a quote', C.sky, C.navy, 178, 48));
  mobile.appendChild(mSticky);

  // =========================================================
  // FRAME 3: INTERACTIVE STATES & PALETTE STRIP
  // =========================================================
  const states = makeFrame('Interactive States & Deep Ocean Palette', 1440, 420, C.navy, {
    layout: 'VERTICAL', primarySizing: 'AUTO', counterSizing: 'FIXED', pt: 48, pb: 48, pl: 80, pr: 80, gap: 32
  });
  states.x = 0; states.y = 3800;
  states.appendChild(makeText(fonts, 'Deep Ocean Palette & Interactive States', 36, C.ice, { font: 'display' }));
  const swatches = makeFrame('Palette-Swatches', 1280, 88, null, { layout: 'HORIZONTAL', primarySizing: 'AUTO', counterSizing: 'FIXED', gap: 16 });
  for (const [hex, col, tc] of [
    ['#E0F7FF Ice', C.ice, C.navy],
    ['#7FD4F5 Sky', C.sky, C.navy],
    ['#2A8FD8 Mid', C.mid, C.navy],
    ['#1446A0 Royal', C.royal, C.ice],
    ['#0A1A4A Navy', C.navy, C.ice],
  ]) {
    const sw = makeFrame(hex, 240, 80, col, {
      layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
      primaryAlign: 'CENTER', counterAlign: 'CENTER', stroke: C.ice, strokeWeight: 1
    });
    sw.appendChild(makeText(fonts, hex, 16, tc, { font: 'monoBold' }));
    swatches.appendChild(sw);
  }
  states.appendChild(swatches);
  const stateRow = makeFrame('State-Chips', 1280, 64, null, { layout: 'HORIZONTAL', primarySizing: 'AUTO', counterSizing: 'FIXED', gap: 16 });
  stateRow.appendChild(makeButton(fonts, 'Default CTA', C.sky, C.navy, 180, 52));
  stateRow.appendChild(makeButton(fonts, 'Focus (3px ring)', C.sky, C.navy, 200, 52, C.ice));
  stateRow.appendChild(makeButton(fonts, 'Selected Chip', C.ice, C.navy, 180, 52, C.mid));
  stateRow.appendChild(makeButton(fonts, 'Outlined Action', C.royal, C.ice, 180, 52, C.ice));
  states.appendChild(stateRow);

  // =========================================================
  // FRAME 4: POTENTIAL: INSPECTION IN LAYERS (1440 x 900)
  // =========================================================
  const potA = makeFrame('Potential: inspection in layers', 1440, 900, C.navy, { clip: true });
  potA.x = 2000; potA.y = 0;

  const pAHead = makeFrame('PotA-Header', 1440, 72, C.navy, {
    layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
    primaryAlign: 'SPACE_BETWEEN', counterAlign: 'CENTER', pl: 80, pr: 80
  });
  pAHead.appendChild(makeText(fonts, 'Corvane Pest Control', 22, C.ice, { font: 'display' }));
  pAHead.appendChild(makeText(fonts, 'Potential: inspection in layers', 16, C.sky, { font: 'mono' }));
  potA.appendChild(pAHead);

  const pAH1 = makeText(fonts, 'Every layer\nchecked.', 92, C.ice, { font: 'display', width: 420, lineHeight: 90, letterSpacing: -2 });
  pAH1.x = 80; pAH1.y = 140;
  potA.appendChild(pAH1);

  const pABtn = makeButton(fonts, 'Book an inspection', C.sky, C.navy, 240, 64);
  pABtn.x = 80; pABtn.y = 360;
  potA.appendChild(pABtn);

  // Isometric cut-away planes in centre
  const roofPlane = makeRect('Iso-Roof-Plane', 340, 140, C.mid, { stroke: C.ice, strokeWeight: 2 });
  roofPlane.x = 520; roofPlane.y = 140;
  potA.appendChild(roofPlane);

  const wallPlane = makeRect('Iso-Wall-Plane', 340, 220, C.royal, { stroke: C.ice, strokeWeight: 2 });
  wallPlane.x = 520; wallPlane.y = 310;
  potA.appendChild(wallPlane);

  const floorPlane = makeRect('Iso-Floor-Plane', 340, 80, C.sky, { stroke: C.ice, strokeWeight: 2 });
  floorPlane.x = 520; floorPlane.y = 560;
  potA.appendChild(floorPlane);

  // 4 floating job sheets
  const LAYERS = [
    ['Roof void', 'Clear access to the roof void', 460, 180],
    ['Skirting', 'What the inspector checks', 760, 320],
    ['Subfloor', 'Clear access to the subfloor', 440, 580],
    ['Outside walls', 'Inspection fee: Get a quote', 760, 620],
  ];
  for (const [lt, ld, lx, ly] of LAYERS) {
    const sh = makeFrame('Layer-' + lt, 230, 96, C.ice, {
      layout: 'VERTICAL', primarySizing: 'FIXED', counterSizing: 'FIXED', pt: 12, pb: 12, pl: 16, pr: 16, gap: 4
    });
    sh.x = lx; sh.y = ly;
    sh.appendChild(makeText(fonts, lt, 20, C.navy, { font: 'display' }));
    sh.appendChild(makeText(fonts, ld, 15, C.navy, { font: 'body', width: 198 }));
    potA.appendChild(sh);
  }

  // Right edge: 360 x 640 inspection photo strip
  const potAPhoto = makeRect('IMAGE_SLOT_POTENTIAL_INSPECTION', 360, 640, C.royal);
  potAPhoto.x = 1000; potAPhoto.y = 130;
  potA.appendChild(potAPhoto);
  imageSlots['IMAGE_SLOT_POTENTIAL_INSPECTION'] = potAPhoto.id;

  // =========================================================
  // FRAME 5: POTENTIAL: OFFICE DASHBOARD (1440 x 1024)
  // =========================================================
  const potB = makeFrame('Potential: Office dashboard', 1440, 1024, C.royal, { clip: true });
  potB.x = 3520; potB.y = 0;

  const pBHead = makeFrame('PotB-Header', 1440, 72, C.navy, {
    layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
    primaryAlign: 'SPACE_BETWEEN', counterAlign: 'CENTER', pl: 80, pr: 80
  });
  pBHead.appendChild(makeText(fonts, 'Office', 22, C.sky, { font: 'monoBold' }));
  pBHead.appendChild(makeText(fonts, 'Corvane Pest Control', 18, C.ice, { font: 'display' }));
  potB.appendChild(pBHead);

  // Left 880px Inbox on #1446A0
  const inbox = makeFrame('Inbox-Left', 880, 792, C.royal, {
    layout: 'VERTICAL', primarySizing: 'FIXED', counterSizing: 'FIXED', pt: 36, pb: 36, pl: 80, pr: 32, gap: 16
  });
  inbox.x = 0; inbox.y = 72;
  inbox.appendChild(makeText(fonts, 'Enquiries inbox', 44, C.ice, { font: 'display' }));
  const ROWS = [
    ['08:14', 'Termites', 'Fremantle 6160', 'Today if possible', 'quote_submit', 'new', C.sky, C.navy],
    ['09:02', 'Cockroaches', 'Subiaco 6008', 'This week', 'inspection_book', 'called', C.ice, C.navy],
    ['10:35', 'Rodents', 'Joondalup 6027', 'Just planning', 'call_click', 'booked', C.royal, C.ice],
  ];
  for (const [tm, pst, sub, urg, src, st, sbg, sfg] of ROWS) {
    const r = makeFrame('Row-' + pst, 768, 84, C.ice, {
      layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
      primaryAlign: 'SPACE_BETWEEN', counterAlign: 'CENTER', pl: 20, pr: 20
    });
    r.appendChild(makeText(fonts, `${tm}  ·  ${pst}  ·  ${sub}  ·  ${urg}`, 18, C.navy, { font: 'bodyMed' }));
    const chip = makeFrame('Status-' + st, 96, 36, sbg, {
      layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
      primaryAlign: 'CENTER', counterAlign: 'CENTER', stroke: C.royal, strokeWeight: 2
    });
    chip.appendChild(makeText(fonts, st, 15, sfg, { font: 'monoBold' }));
    r.appendChild(chip);
    inbox.appendChild(r);
  }
  potB.appendChild(inbox);

  // Right 560px Tracking Panel on #0A1A4A
  const track = makeFrame('Tracking-Panel-Right', 560, 792, C.navy, {
    layout: 'VERTICAL', primarySizing: 'FIXED', counterSizing: 'FIXED', pt: 36, pb: 36, pl: 32, pr: 80, gap: 16
  });
  track.x = 880; track.y = 72;
  track.appendChild(makeText(fonts, 'Live tracking', 32, C.ice, { font: 'display' }));
  for (const ev of ['page_view', 'pest_chosen', 'suburb_check', 'quote_start', 'quote_submit', 'inspection_book', 'call_click']) {
    track.appendChild(makeText(fonts, '●  ' + ev, 16, C.sky, { font: 'mono' }));
  }
  const potBPhoto = makeRect('IMAGE_SLOT_POTENTIAL_KITCHEN', 240, 180, C.royal);
  track.appendChild(potBPhoto);
  imageSlots['IMAGE_SLOT_POTENTIAL_KITCHEN'] = potBPhoto.id;
  potB.appendChild(track);

  // Bottom 160px band #2A8FD8 (dark text #0A1A4A only!)
  const potBBottom = makeFrame('Todays-Windows-Band', 1440, 160, C.mid, {
    layout: 'HORIZONTAL', primarySizing: 'FIXED', counterSizing: 'FIXED',
    primaryAlign: 'SPACE_BETWEEN', counterAlign: 'CENTER', pl: 80, pr: 80
  });
  potBBottom.x = 0; potBBottom.y = 864;
  potBBottom.appendChild(makeText(fonts, "Today's inspection windows: 8–10 am (Booked) · 10 am–12 pm (Open) · 1–3 pm (Open)", 22, C.navy, { font: 'display' }));
  potB.appendChild(potBBottom);

  return {
    pageId: page.id,
    frames: {
      desktop: desktop.id,
      mobile: mobile.id,
      states: states.id,
      potentialA: potA.id,
      potentialB: potB.id,
    },
    imageSlots,
  };
})();
