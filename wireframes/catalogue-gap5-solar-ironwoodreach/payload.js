// Figma Plugin API payload executed via use_figma on file uISCXcke7Hv9cBy0vEDFvw
// Palette: mango-tango / cherry-cola-ink
// Font: Inter only

const fonts = [
  { family: 'Inter', style: 'Regular' },
  { family: 'Inter', style: 'Medium' },
  { family: 'Inter', style: 'Semi Bold' },
  { family: 'Inter', style: 'Bold' },
];
for (const f of fonts) {
  await figma.loadFontAsync(f);
}

const page = figma.currentPage;
page.name = 'Ironwood Reach Solar';

for (const child of [...page.children]) {
  child.remove();
}

function hex(h) {
  const s = h.replace('#', '');
  return {
    r: parseInt(s.slice(0, 2), 16) / 255,
    g: parseInt(s.slice(2, 4), 16) / 255,
    b: parseInt(s.slice(4, 6), 16) / 255,
  };
}

function solid(h, opacity = 1) {
  return [{ type: 'SOLID', color: hex(h), opacity }];
}

function addFill(parent, child) {
  parent.appendChild(child);
  child.layoutSizingHorizontal = 'FILL';
  return child;
}

function makeFrame(name, opts = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.fills = opts.fills || [];
  if (opts.stroke) {
    f.strokes = solid(opts.stroke, opts.strokeOpacity ?? 1);
    f.strokeWeight = opts.strokeWeight || 1;
  }
  if (opts.radius) f.cornerRadius = opts.radius;
  if (opts.layout) {
    f.layoutMode = opts.layout;
    f.primaryAxisSizingMode = opts.primarySizing || 'AUTO';
    f.counterAxisSizingMode = opts.counterSizing || 'AUTO';
    f.itemSpacing = opts.gap ?? 0;
    f.paddingTop = opts.pt ?? opts.py ?? opts.p ?? 0;
    f.paddingBottom = opts.pb ?? opts.py ?? opts.p ?? 0;
    f.paddingLeft = opts.pl ?? opts.px ?? opts.p ?? 0;
    f.paddingRight = opts.pr ?? opts.px ?? opts.p ?? 0;
    if (opts.align) f.counterAxisAlignItems = opts.align;
    if (opts.justify) f.primaryAxisAlignItems = opts.justify;
    if (opts.wrap) f.layoutWrap = 'WRAP';
  }
  if (opts.w && opts.h) f.resize(opts.w, opts.h);
  else if (opts.w) f.resize(opts.w, f.height);
  return f;
}

function makeText(str, opts = {}) {
  const t = figma.createText();
  t.fontName = { family: 'Inter', style: opts.style || 'Regular' };
  t.fontSize = opts.size || 18;
  t.characters = str;
  t.fills = solid(opts.color || '#2A0A0D', opts.opacity ?? 1);
  if (opts.lineHeight) t.lineHeight = { value: opts.lineHeight, unit: 'PIXELS' };
  if (opts.w) {
    t.resize(opts.w, t.height);
    t.textAutoResize = 'HEIGHT';
  } else {
    t.textAutoResize = 'WIDTH_AND_HEIGHT';
  }
  return t;
}

function makeChip(label, selected, theme, opts = {}) {
  const isDark = theme === 'dark';
  const fill = selected
    ? (isDark ? '#FFC24B' : '#8E1F4A')
    : (isDark ? '#2A0A0D' : '#FFFFFF');
  const txt = selected
    ? (isDark ? '#2A0A0D' : '#FFFFFF')
    : (isDark ? '#FFF1B8' : '#2A0A0D');
  const stroke = selected
    ? (isDark ? '#FFC24B' : '#8E1F4A')
    : (isDark ? '#8E1F4A' : '#FFC24B');
  const chip = makeFrame('Chip: ' + label, {
    layout: 'HORIZONTAL',
    px: 14,
    py: 8,
    gap: 6,
    radius: 6,
    fills: solid(fill),
    stroke,
    strokeWeight: opts.focus ? 2 : 1,
    align: 'CENTER',
  });
  chip.appendChild(makeText(label, { size: 14, style: selected ? 'Semi Bold' : 'Medium', color: txt }));
  return chip;
}

function makeButton(label, primary, theme, opts = {}) {
  const isDark = theme === 'dark';
  const fill = primary
    ? (isDark ? '#FFC24B' : '#8E1F4A')
    : (isDark ? '#2A0A0D' : '#FFFFFF');
  const txt = primary
    ? (isDark ? '#2A0A0D' : '#FFFFFF')
    : (isDark ? '#FFF1B8' : '#8E1F4A');
  const stroke = primary
    ? (isDark ? '#FFC24B' : '#8E1F4A')
    : (isDark ? '#8E1F4A' : '#8E1F4A');
  const btn = makeFrame('Btn: ' + label, {
    layout: 'HORIZONTAL',
    px: 18,
    py: 12,
    radius: 6,
    fills: solid(fill),
    stroke: opts.focus ? '#8E1F4A' : stroke,
    strokeWeight: opts.focus ? 2 : 1,
    align: 'CENTER',
    justify: 'CENTER',
  });
  btn.appendChild(makeText(label, { size: 15, style: 'Semi Bold', color: txt }));
  return btn;
}

function makeImageSlot(name, w, h, captionTitle, theme) {
  const isDark = theme === 'dark';
  const slot = makeFrame(name, {
    layout: 'VERTICAL',
    w,
    h,
    primarySizing: 'FIXED',
    counterSizing: 'FIXED',
    p: 20,
    justify: 'MAX',
    fills: solid(isDark ? '#3B1217' : '#FF8A3D', isDark ? 1 : 0.28),
    stroke: '#FFC24B',
    strokeWeight: 1,
    radius: 6,
  });
  slot.appendChild(makeText(captionTitle, { size: 14, style: 'Medium', color: isDark ? '#FFF1B8' : '#2A0A0D', w: w - 40 }));
  return slot;
}

const slotIds = {};

function buildDesktop(theme) {
  const isDark = theme === 'dark';
  const bg = isDark ? '#2A0A0D' : '#FFFFFF';
  const panelBg = isDark ? '#2A0A0D' : '#FFF1B8';
  const cardBg = isDark ? '#2A0A0D' : '#FFFFFF';
  const ink = isDark ? '#FFF1B8' : '#2A0A0D';
  const accent = isDark ? '#FFC24B' : '#8E1F4A';
  const rule = isDark ? '#8E1F4A' : '#FFC24B';
  const ruleOp = isDark ? 1 : 0.4;

  const root = makeFrame(isDark ? 'Desktop — Dark (1440)' : 'Desktop — Light (1440)', {
    layout: 'VERTICAL',
    w: 1440,
    counterSizing: 'FIXED',
    primarySizing: 'AUTO',
    fills: solid(bg),
    gap: 0,
  });

  const nav = makeFrame('Nav', {
    layout: 'HORIZONTAL',
    px: 80,
    py: 18,
    justify: 'SPACE_BETWEEN',
    align: 'CENTER',
    fills: solid(bg),
    stroke: rule,
    strokeOpacity: ruleOp,
  });
  addFill(root, nav);
  nav.appendChild(makeText('Ironwood Reach Solar', { size: 20, style: 'Bold', color: ink }));

  const navLinks = makeFrame('Nav Links', { layout: 'HORIZONTAL', gap: 24, align: 'CENTER' });
  for (const item of ['Estimator', 'Batteries', 'Business & Farms', 'Compare a quote', 'Install day', 'Installer view']) {
    navLinks.appendChild(makeText(item, { size: 15, style: item === 'Estimator' ? 'Semi Bold' : 'Medium', color: item === 'Estimator' ? accent : ink }));
  }
  const themeBtn = makeFrame('Theme Toggle', {
    layout: 'HORIZONTAL',
    w: 36,
    h: 36,
    primarySizing: 'FIXED',
    counterSizing: 'FIXED',
    radius: 6,
    align: 'CENTER',
    justify: 'CENTER',
    fills: solid(isDark ? '#2A0A0D' : '#FFF1B8'),
    stroke: isDark ? '#8E1F4A' : '#FFC24B',
  });
  themeBtn.appendChild(makeText(isDark ? 'Sun' : 'Moon', { size: 11, style: 'Semi Bold', color: ink }));
  navLinks.appendChild(themeBtn);
  nav.appendChild(navLinks);

  const heroWrap = makeFrame('Hero Letterbox Wrap', {
    layout: 'VERTICAL',
    px: 80,
    pt: 24,
    pb: 24,
    align: 'CENTER',
    fills: solid(bg),
  });
  addFill(root, heroWrap);
  const heroSlot = makeImageSlot('slot:solar-hero', 1280, 426, 'Suburban tiled roof with a row of solar panels and a ladder at the gutter', theme);
  slotIds['hero_' + theme] = heroSlot.id;
  heroWrap.appendChild(heroSlot);

  const estField = makeFrame('Estimator Field', {
    layout: 'VERTICAL',
    px: 80,
    py: 40,
    gap: 24,
    fills: solid(panelBg),
    stroke: isDark ? '#8E1F4A' : '#FFC24B',
    strokeOpacity: isDark ? 1 : 0.4,
  });
  addFill(root, estField);

  estField.appendChild(makeText('Work out your own solar numbers before you speak to anyone', {
    size: 38,
    style: 'Bold',
    color: ink,
    lineHeight: 46,
    w: 1080,
  }));
  estField.appendChild(makeText('Enter your roof details and last power bill to see a clear yearly range, what we assumed, and whether a battery changes the picture.', {
    size: 18,
    style: 'Regular',
    color: ink,
    lineHeight: 27,
    w: 920,
  }));

  const modeRow = makeFrame('Arrival Paths', { layout: 'HORIZONTAL', gap: 12 });
  modeRow.appendChild(makeChip('Panels and battery', true, theme));
  modeRow.appendChild(makeChip('Business and farms', false, theme));
  estField.appendChild(modeRow);

  const twoCol = makeFrame('Estimator Card', {
    layout: 'HORIZONTAL',
    gap: 24,
    fills: solid(cardBg),
    stroke: isDark ? '#8E1F4A' : '#FFC24B',
    p: 28,
    radius: 8,
  });
  addFill(estField, twoCol);

  const leftCol = makeFrame('Estimator Inputs', { layout: 'VERTICAL', gap: 18, w: 600, counterSizing: 'FIXED' });
  twoCol.appendChild(leftCol);
  leftCol.appendChild(makeText('Your roof and power use', { size: 22, style: 'Bold', color: ink }));

  const q1 = makeFrame('Q1 Suburb', { layout: 'VERTICAL', gap: 8 });
  addFill(leftCol, q1);
  q1.appendChild(makeText('1. Suburb or postcode', { size: 15, style: 'Semi Bold', color: ink }));
  const inp1 = makeFrame('Input Suburb', { layout: 'HORIZONTAL', px: 14, py: 10, radius: 6, fills: solid(bg), stroke: isDark ? '#8E1F4A' : '#FFC24B' });
  addFill(q1, inp1);
  inp1.appendChild(makeText('Fremantle 6160', { size: 16, style: 'Medium', color: ink }));

  const q2 = makeFrame('Q2 Direction', { layout: 'VERTICAL', gap: 8 });
  addFill(leftCol, q2);
  q2.appendChild(makeText('2. Roof direction (Sun marker: North)', { size: 15, style: 'Semi Bold', color: ink }));
  const dirChips = makeFrame('Direction Chips', { layout: 'HORIZONTAL', gap: 8, wrap: true, w: 580, counterSizing: 'FIXED' });
  for (const d of ['North', 'NE or NW', 'East or West', 'South', 'Flat']) {
    dirChips.appendChild(makeChip(d, d === 'North', theme));
  }
  q2.appendChild(dirChips);

  const q3 = makeFrame('Q3 Pitch', { layout: 'VERTICAL', gap: 8 });
  addFill(leftCol, q3);
  q3.appendChild(makeText('3. Roof pitch', { size: 15, style: 'Semi Bold', color: ink }));
  const pitchChips = makeFrame('Pitch Chips', { layout: 'HORIZONTAL', gap: 8 });
  for (const p of ['Low', 'Medium', 'Steep']) pitchChips.appendChild(makeChip(p, p === 'Medium', theme));
  q3.appendChild(pitchChips);

  const q4 = makeFrame('Q4 Shading', { layout: 'VERTICAL', gap: 8 });
  addFill(leftCol, q4);
  q4.appendChild(makeText('4. Shading', { size: 15, style: 'Semi Bold', color: ink }));
  const shadeChips = makeFrame('Shade Chips', { layout: 'HORIZONTAL', gap: 8 });
  for (const s of ['None', 'Some in the afternoon', 'A lot']) shadeChips.appendChild(makeChip(s, s === 'None', theme));
  q4.appendChild(shadeChips);

  const q5 = makeFrame('Q5 Usage', { layout: 'VERTICAL', gap: 8 });
  addFill(leftCol, q5);
  q5.appendChild(makeText('5. When you use power', { size: 15, style: 'Semi Bold', color: ink }));
  const useChips = makeFrame('Usage Chips', { layout: 'HORIZONTAL', gap: 8, wrap: true, w: 580, counterSizing: 'FIXED' });
  for (const u of ['Out all day', 'Mixed', 'Home most of the day']) useChips.appendChild(makeChip(u, u === 'Mixed', theme));
  q5.appendChild(useChips);

  const q67 = makeFrame('Q6-7 Bill and Size', { layout: 'HORIZONTAL', gap: 16 });
  leftCol.appendChild(q67);
  const billBox = makeFrame('Bill Box', { layout: 'VERTICAL', gap: 6, w: 280, counterSizing: 'FIXED' });
  q67.appendChild(billBox);
  billBox.appendChild(makeText('6. Last quarterly bill (A$)', { size: 15, style: 'Semi Bold', color: ink }));
  const billInp = makeFrame('Bill Input', { layout: 'HORIZONTAL', px: 14, py: 10, radius: 6, fills: solid(bg), stroke: isDark ? '#8E1F4A' : '#FFC24B' });
  addFill(billBox, billInp);
  billInp.appendChild(makeText('A$580', { size: 16, style: 'Semi Bold', color: ink }));

  const kwBox = makeFrame('kW Box', { layout: 'VERTICAL', gap: 6, w: 280, counterSizing: 'FIXED' });
  q67.appendChild(kwBox);
  kwBox.appendChild(makeText('7. System size (kW)', { size: 15, style: 'Semi Bold', color: ink }));
  const kwInp = makeFrame('kW Input', { layout: 'HORIZONTAL', px: 14, py: 10, radius: 6, fills: solid(bg), stroke: isDark ? '#8E1F4A' : '#FFC24B', justify: 'SPACE_BETWEEN' });
  addFill(kwBox, kwInp);
  kwInp.appendChild(makeText('6.6 kW', { size: 16, style: 'Semi Bold', color: ink }));
  kwInp.appendChild(makeText('Auto-size', { size: 13, style: 'Semi Bold', color: accent }));

  const q8 = makeFrame('Q8 Battery', { layout: 'VERTICAL', gap: 8 });
  addFill(leftCol, q8);
  q8.appendChild(makeText('8. Battery size', { size: 15, style: 'Semi Bold', color: ink }));
  const batChips = makeFrame('Battery Chips', { layout: 'HORIZONTAL', gap: 8 });
  for (const b of ['None', '5 kWh', '10 kWh', '13 kWh']) batChips.appendChild(makeChip(b, b === '10 kWh', theme));
  q8.appendChild(batChips);

  const q9 = makeFrame('Q9 Quote Price', { layout: 'VERTICAL', gap: 6 });
  addFill(leftCol, q9);
  q9.appendChild(makeText('9. Quote price to test payback (optional, A$)', { size: 15, style: 'Semi Bold', color: ink }));
  const q9Inp = makeFrame('Quote Input', { layout: 'HORIZONTAL', px: 14, py: 10, radius: 6, fills: solid(bg), stroke: isDark ? '#8E1F4A' : '#FFC24B' });
  addFill(q9, q9Inp);
  q9Inp.appendChild(makeText('Leave blank or type a quote total', { size: 15, style: 'Regular', color: ink, opacity: 0.7 }));

  const rightCol = makeFrame('Estimator Results & Assumptions', { layout: 'VERTICAL', gap: 18, w: 600, counterSizing: 'FIXED' });
  twoCol.appendChild(rightCol);
  const resCard = makeFrame('Live Result Card', {
    layout: 'VERTICAL',
    gap: 12,
    p: 20,
    radius: 6,
    fills: solid(isDark ? '#2A0A0D' : '#FFF1B8'),
    stroke: isDark ? '#8E1F4A' : '#FFC24B',
  });
  addFill(rightCol, resCard);
  resCard.appendChild(makeText('Estimated range for 6.6 kW + 10 kWh battery', { size: 18, style: 'Bold', color: ink, w: 560 }));

  const metrics = [
    ['Yearly generation', '9,504 – 11,616 kWh'],
    ['Used at home (75%)', '7,128 – 8,712 kWh'],
    ['Exported to grid (25%)', '2,376 – 2,904 kWh'],
    ['Indicative yearly bill offset', 'A$2,352 – A$2,875 / yr'],
    ['Estimated payback', 'Type a quote price on the left'],
  ];
  for (const [k, v] of metrics) {
    const row = makeFrame('Metric: ' + k, { layout: 'HORIZONTAL', justify: 'SPACE_BETWEEN', align: 'CENTER' });
    addFill(resCard, row);
    row.appendChild(makeText(k, { size: 15, style: 'Medium', color: ink }));
    row.appendChild(makeText(v, { size: 16, style: 'Bold', color: accent }));
  }

  const actionRow = makeFrame('Result Actions', { layout: 'HORIZONTAL', gap: 10, pt: 6, wrap: true, w: 560, counterSizing: 'FIXED' });
  actionRow.appendChild(makeButton('Show my workings', true, theme));
  actionRow.appendChild(makeButton('Print summary', false, theme));
  actionRow.appendChild(makeButton('Request a roof check', false, theme));
  resCard.appendChild(actionRow);

  const assumpCard = makeFrame('Always-Open Assumptions', {
    layout: 'VERTICAL',
    gap: 8,
    p: 20,
    radius: 6,
    fills: solid(cardBg),
    stroke: isDark ? '#8E1F4A' : '#FFC24B',
  });
  addFill(rightCol, assumpCard);
  assumpCard.appendChild(makeText('Starting assumptions you can change (not measured results for your roof)', { size: 15, style: 'Bold', color: ink, w: 560 }));
  const assumpRows = [
    ['Yearly yield per kW', '1,600 kWh — round figure for a well-placed Perth roof'],
    ['Direction factor', 'N 1.00 · NE/NW 0.97 · E/W 0.88 · S 0.68 · Flat 0.90'],
    ['Pitch & shading', 'Medium 1.00 · None 1.00 (shade cuts output)'],
    ['Home use share', 'Out 35% · Mixed 50% · Home 65% (+25 pts for 10 kWh)'],
    ['Power rates', 'Paid A$0.32/kWh · Export A$0.03/kWh (check your bill)'],
    ['Panel degradation', '0.5% per year'],
  ];
  for (const [ak, av] of assumpRows) {
    const ar = makeFrame('Assump: ' + ak, { layout: 'VERTICAL', gap: 2 });
    addFill(assumpCard, ar);
    ar.appendChild(makeText(ak + ': ' + av, { size: 13, style: 'Regular', color: ink, w: 560 }));
  }
  assumpCard.appendChild(makeButton('Reset to our starting assumptions', false, theme));

  const chartsSec = makeFrame('Drawing-Sheet Charts', {
    layout: 'HORIZONTAL',
    px: 80,
    py: 40,
    gap: 24,
    fills: solid(bg),
  });
  addFill(root, chartsSec);

  const chart1 = makeFrame('12-Month Chart Sheet', {
    layout: 'VERTICAL',
    gap: 14,
    p: 24,
    w: 628,
    counterSizing: 'FIXED',
    fills: solid(cardBg),
    stroke: isDark ? '#8E1F4A' : '#FFC24B',
    radius: 6,
  });
  chartsSec.appendChild(chart1);
  chart1.appendChild(makeText('12-month output by southern-hemisphere season', { size: 20, style: 'Bold', color: ink, w: 580 }));
  chart1.appendChild(makeText('Summer (Dec–Feb) peaks with long days; Winter (Jun–Aug) dips.', { size: 15, style: 'Regular', color: ink, w: 580 }));
  const barsRow = makeFrame('Monthly Bars', { layout: 'HORIZONTAL', gap: 8, align: 'MAX', h: 140, primarySizing: 'FIXED', counterSizing: 'FIXED', w: 580 });
  const heights = [125, 118, 102, 84, 66, 56, 60, 76, 94, 112, 122, 130];
  const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  for (let i = 0; i < 12; i++) {
    const col = makeFrame('Bar ' + months[i], { layout: 'VERTICAL', gap: 4, align: 'CENTER', w: 40, counterSizing: 'FIXED' });
    const bar = makeFrame('Fill ' + months[i], { w: 28, h: heights[i], fills: solid(i >= 5 && i <= 7 ? '#FF8A3D' : '#FFC24B'), radius: 3 });
    col.appendChild(bar);
    col.appendChild(makeText(months[i], { size: 12, style: 'Semi Bold', color: ink }));
    barsRow.appendChild(col);
  }
  chart1.appendChild(barsRow);

  const chart2 = makeFrame('One-Day Chart Sheet', {
    layout: 'VERTICAL',
    gap: 14,
    p: 24,
    w: 628,
    counterSizing: 'FIXED',
    fills: solid(cardBg),
    stroke: isDark ? '#8E1F4A' : '#FFC24B',
    radius: 6,
  });
  chartsSec.appendChild(chart2);
  chart2.appendChild(makeText('One-day solar generation and battery fill', { size: 20, style: 'Bold', color: ink, w: 580 }));
  chart2.appendChild(makeText('Midday generation stores into the 10 kWh battery to cover the evening peak.', { size: 15, style: 'Regular', color: ink, w: 580 }));
  const dayBox = makeFrame('Day Curve Box', {
    layout: 'HORIZONTAL',
    gap: 12,
    p: 16,
    w: 580,
    h: 140,
    primarySizing: 'FIXED',
    counterSizing: 'FIXED',
    fills: solid(isDark ? '#2A0A0D' : '#FFF1B8'),
    stroke: isDark ? '#8E1F4A' : '#FFC24B',
    radius: 4,
    align: 'MAX',
  });
  dayBox.appendChild(makeChip('Generation curve', false, theme));
  dayBox.appendChild(makeChip('Evening battery fill', true, theme));
  chart2.appendChild(dayBox);

  const storySec = makeFrame('Battery and Install Day', {
    layout: 'HORIZONTAL',
    px: 80,
    py: 32,
    gap: 24,
    fills: solid(bg),
  });
  addFill(root, storySec);

  const batCard = makeFrame('Battery Card', {
    layout: 'VERTICAL',
    gap: 14,
    p: 24,
    w: 628,
    counterSizing: 'FIXED',
    fills: solid(panelBg),
    stroke: isDark ? '#8E1F4A' : '#FFC24B',
    radius: 6,
  });
  storySec.appendChild(batCard);
  const batSlot = makeImageSlot('slot:solar-battery', 580, 320, 'White wall-mounted battery next to an open switchboard', theme);
  slotIds['battery_' + theme] = batSlot.id;
  batCard.appendChild(batSlot);
  batCard.appendChild(makeText('What a battery stores and when it gives back', { size: 22, style: 'Bold', color: ink, w: 580 }));
  batCard.appendChild(makeText('A battery captures excess midday solar and discharges it between 4 pm and 10 pm, lifting home use without promising zero bills.', { size: 16, style: 'Regular', color: ink, lineHeight: 24, w: 580 }));

  const railCard = makeFrame('Install Day Card', {
    layout: 'VERTICAL',
    gap: 14,
    p: 24,
    w: 628,
    counterSizing: 'FIXED',
    fills: solid(panelBg),
    stroke: isDark ? '#8E1F4A' : '#FFC24B',
    radius: 6,
  });
  storySec.appendChild(railCard);
  const railSlot = makeImageSlot('slot:solar-rails', 580, 320, 'Mounting rails and clamps on a metal roof with a drill and level', theme);
  slotIds['rails_' + theme] = railSlot.id;
  railCard.appendChild(railSlot);
  railCard.appendChild(makeText('What an install day looks like', { size: 22, style: 'Bold', color: ink, w: 580 }));
  railCard.appendChild(makeText('Scaffold or ladder day · Mounting · Inverter · Test · Handover walk-through', { size: 16, style: 'Medium', color: ink, lineHeight: 24, w: 580 }));

  const utilSec = makeFrame('Quote Compare and Incentives', {
    layout: 'HORIZONTAL',
    px: 80,
    py: 24,
    gap: 24,
    fills: solid(bg),
  });
  addFill(root, utilSec);

  const qc = makeFrame('Compare a Quote', { layout: 'VERTICAL', gap: 10, p: 24, w: 628, counterSizing: 'FIXED', fills: solid(cardBg), stroke: isDark ? '#8E1F4A' : '#FFC24B', radius: 6 });
  utilSec.appendChild(qc);
  qc.appendChild(makeText('Compare a quote you have received', { size: 20, style: 'Bold', color: ink, w: 580 }));
  qc.appendChild(makeText('Enter the quote price, kW, and battery size to see the plain price per watt and per kWh of storage. We never label a quote good or bad.', { size: 15, style: 'Regular', color: ink, lineHeight: 22, w: 580 }));

  const inc = makeFrame('Incentives Panel', { layout: 'VERTICAL', gap: 10, p: 24, w: 628, counterSizing: 'FIXED', fills: solid(cardBg), stroke: isDark ? '#8E1F4A' : '#FFC24B', radius: 6 });
  utilSec.appendChild(inc);
  inc.appendChild(makeText('Incentives and rebates', { size: 20, style: 'Bold', color: ink, w: 580 }));
  inc.appendChild(makeText('Federal Small-scale Technology Certificates (STCs) and state battery schemes change over time. Always check the official government pages for current eligibility.', { size: 15, style: 'Regular', color: ink, lineHeight: 22, w: 580 }));

  const footer = makeFrame('Footer', {
    layout: 'HORIZONTAL',
    px: 80,
    py: 28,
    justify: 'SPACE_BETWEEN',
    align: 'CENTER',
    fills: solid(panelBg),
    stroke: isDark ? '#8E1F4A' : '#FFC24B',
  });
  addFill(root, footer);
  footer.appendChild(makeText('Ironwood Reach Solar — Australia', { size: 16, style: 'Bold', color: ink }));
  footer.appendChild(makeText('The look and the features can all change to suit you.', { size: 15, style: 'Regular', color: ink }));

  return root;
}

function buildMobile() {
  const root = makeFrame('Mobile — Light (390)', {
    layout: 'VERTICAL',
    w: 390,
    counterSizing: 'FIXED',
    primarySizing: 'AUTO',
    fills: solid('#FFFFFF'),
    gap: 0,
  });

  const nav = makeFrame('Mobile Nav', {
    layout: 'HORIZONTAL',
    px: 16,
    py: 14,
    justify: 'SPACE_BETWEEN',
    align: 'CENTER',
    fills: solid('#FFFFFF'),
    stroke: '#FFC24B',
    strokeOpacity: 0.4,
  });
  addFill(root, nav);
  nav.appendChild(makeText('Ironwood Reach Solar', { size: 18, style: 'Bold', color: '#2A0A0D' }));
  const tBtn = makeFrame('Mobile Theme Toggle', {
    layout: 'HORIZONTAL',
    w: 36,
    h: 36,
    primarySizing: 'FIXED',
    counterSizing: 'FIXED',
    radius: 6,
    align: 'CENTER',
    justify: 'CENTER',
    fills: solid('#FFF1B8'),
    stroke: '#FFC24B',
  });
  tBtn.appendChild(makeText('Moon', { size: 10, style: 'Semi Bold', color: '#2A0A0D' }));
  nav.appendChild(tBtn);

  const heroWrap = makeFrame('Mobile Hero Wrap', { layout: 'VERTICAL', p: 16, fills: solid('#FFFFFF') });
  addFill(root, heroWrap);
  const mHero = makeImageSlot('slot:solar-hero-mobile', 358, 201, 'Suburban tiled roof with a row of solar panels and a ladder at the gutter', 'light');
  slotIds['hero_mobile'] = mHero.id;
  heroWrap.appendChild(mHero);

  const field = makeFrame('Mobile Estimator Stepper', {
    layout: 'VERTICAL',
    p: 16,
    gap: 16,
    fills: solid('#FFF1B8'),
  });
  addFill(root, field);
  field.appendChild(makeText('Work out your own solar numbers before you speak to anyone', { size: 26, style: 'Bold', color: '#2A0A0D', lineHeight: 32, w: 358 }));
  field.appendChild(makeText('Step 1 of 3 — Roof & location', { size: 14, style: 'Semi Bold', color: '#8E1F4A', w: 358 }));

  const stepCard = makeFrame('Stepper Card', { layout: 'VERTICAL', p: 16, gap: 12, fills: solid('#FFFFFF'), stroke: '#FFC24B', radius: 6 });
  addFill(field, stepCard);
  stepCard.appendChild(makeText('Roof direction', { size: 15, style: 'Semi Bold', color: '#2A0A0D' }));
  const mChips = makeFrame('Mobile Dir Chips', { layout: 'HORIZONTAL', gap: 8, wrap: true, w: 326, counterSizing: 'FIXED' });
  for (const d of ['North', 'NE or NW', 'East or West', 'South', 'Flat']) mChips.appendChild(makeChip(d, d === 'North', 'light'));
  stepCard.appendChild(mChips);
  stepCard.appendChild(makeButton('Assumptions (bottom sheet)', false, 'light'));

  const sticky = makeFrame('Sticky Bottom Summary', {
    layout: 'HORIZONTAL',
    p: 16,
    justify: 'SPACE_BETWEEN',
    align: 'CENTER',
    fills: solid('#8E1F4A'),
  });
  addFill(root, sticky);
  sticky.appendChild(makeText('9,504 – 11,616 kWh / yr', { size: 15, style: 'Bold', color: '#FFFFFF' }));
  sticky.appendChild(makeText('Workings', { size: 14, style: 'Semi Bold', color: '#FFF1B8' }));

  return root;
}

function buildStatesStrip() {
  const strip = makeFrame('Interactive States Strip', {
    layout: 'VERTICAL',
    w: 1440,
    counterSizing: 'FIXED',
    primarySizing: 'AUTO',
    p: 40,
    gap: 20,
    fills: solid('#FFFFFF'),
    stroke: '#FFC24B',
  });
  strip.appendChild(makeText('Interactive States — Light & Dark', { size: 22, style: 'Bold', color: '#2A0A0D' }));
  const lightRow = makeFrame('Light States', { layout: 'HORIZONTAL', gap: 16, p: 20, fills: solid('#FFF1B8'), radius: 6, align: 'CENTER' });
  addFill(strip, lightRow);
  lightRow.appendChild(makeButton('Primary Default', true, 'light'));
  lightRow.appendChild(makeButton('Primary Focus', true, 'light', { focus: true }));
  lightRow.appendChild(makeChip('Chip Default', false, 'light'));
  lightRow.appendChild(makeChip('Chip Selected', true, 'light'));
  lightRow.appendChild(makeChip('Chip Focus', false, 'light', { focus: true }));

  const darkRow = makeFrame('Dark States', { layout: 'HORIZONTAL', gap: 16, p: 20, fills: solid('#2A0A0D'), radius: 6, align: 'CENTER' });
  addFill(strip, darkRow);
  darkRow.appendChild(makeButton('Primary Default', true, 'dark'));
  darkRow.appendChild(makeButton('Primary Focus', true, 'dark', { focus: true }));
  darkRow.appendChild(makeChip('Chip Default', false, 'dark'));
  darkRow.appendChild(makeChip('Chip Selected', true, 'dark'));
  darkRow.appendChild(makeChip('Chip Focus', false, 'dark', { focus: true }));
  return strip;
}

const dLight = buildDesktop('light');
dLight.x = 0; dLight.y = 0;
page.appendChild(dLight);

const dDark = buildDesktop('dark');
dDark.x = 1520; dDark.y = 0;
page.appendChild(dDark);

const mLight = buildMobile();
mLight.x = 3040; mLight.y = 0;
page.appendChild(mLight);

const states = buildStatesStrip();
states.x = 0; states.y = dLight.height + 100;
page.appendChild(states);

return {
  pageId: page.id,
  frames: {
    desktopLight: dLight.id,
    desktopDark: dDark.id,
    mobileLight: mLight.id,
    statesStrip: states.id,
  },
  slots: slotIds,
};
