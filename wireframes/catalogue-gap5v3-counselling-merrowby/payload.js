// Merrowby Counselling v3 — use_figma Plugin API payload
// File key: o54W1709gQLyrf2pfebMik | Page: 0:1
// Palette: Lilac Haze (#F6F0FF, #DCC8FF, #B49CFF, #7C6CF2, #3B2E9E)
// Fonts: Albert Sans (SemiBold, Regular) + Nunito Sans (Regular, SemiBold, Bold)

const C = {
  lilacLight: { r: 0xF6/255, g: 0xF0/255, b: 0xFF/255 }, // #F6F0FF
  lilacSoft:  { r: 0xDC/255, g: 0xC8/255, b: 0xFF/255 }, // #DCC8FF
  lilacMid:   { r: 0xB4/255, g: 0x9C/255, b: 0xFF/255 }, // #B49CFF
  violet:     { r: 0x7C/255, g: 0x6C/255, b: 0xF2/255 }, // #7C6CF2 (graphic only)
  indigo:     { r: 0x3B/255, g: 0x2E/255, b: 0x9E/255 }, // #3B2E9E (lead)
};

const solid = (color, opacity = 1) => [{ type: 'SOLID', color, opacity }];

await Promise.all([
  figma.loadFontAsync({ family: 'Albert Sans', style: 'SemiBold' }),
  figma.loadFontAsync({ family: 'Albert Sans', style: 'Regular' }),
  figma.loadFontAsync({ family: 'Nunito Sans', style: 'Regular' }),
  figma.loadFontAsync({ family: 'Nunito Sans', style: 'SemiBold' }),
  figma.loadFontAsync({ family: 'Nunito Sans', style: 'Bold' }),
]);

function makeRect(parent, name, x, y, w, h, fill, opts = {}) {
  const r = figma.createRectangle();
  r.name = name;
  r.resize(w, h);
  r.x = x;
  r.y = y;
  r.fills = fill ? solid(fill, opts.opacity ?? 1) : [];
  if (opts.stroke) {
    r.strokes = solid(opts.stroke, opts.strokeOpacity ?? 1);
    r.strokeWeight = opts.strokeWeight ?? 2;
  }
  if (opts.radius !== undefined) r.cornerRadius = opts.radius;
  if (opts.topRightRadius !== undefined) {
    r.topLeftRadius = 0; r.bottomLeftRadius = 0; r.bottomRightRadius = 0;
    r.topRightRadius = opts.topRightRadius;
  }
  if (opts.rotation !== undefined) r.rotation = opts.rotation;
  parent.appendChild(r);
  return r;
}

function makeText(parent, name, str, x, y, opts = {}) {
  const t = figma.createText();
  t.name = name;
  t.fontName = { family: opts.family || 'Nunito Sans', style: opts.style || 'Regular' };
  t.fontSize = opts.size || 18;
  t.fills = solid(opts.color || C.indigo, opts.opacity ?? 1);
  if (opts.lineHeight) t.lineHeight = { unit: 'PIXELS', value: opts.lineHeight };
  if (opts.letterSpacing !== undefined) t.letterSpacing = { unit: 'PERCENT', value: opts.letterSpacing };
  t.characters = str;
  if (opts.width) {
    t.resize(opts.width, 40);
    t.textAutoResize = 'HEIGHT';
  } else {
    t.textAutoResize = 'WIDTH_AND_HEIGHT';
  }
  t.x = x;
  t.y = y;
  parent.appendChild(t);
  return t;
}

function makeButton(parent, name, label, x, y, w, h, bg, fg, strokeColor = null, radius = 8) {
  const f = figma.createFrame();
  f.name = name;
  f.resize(w, h);
  f.x = x;
  f.y = y;
  f.fills = bg ? solid(bg) : [];
  f.cornerRadius = radius;
  if (strokeColor) {
    f.strokes = solid(strokeColor);
    f.strokeWeight = 2;
  }
  const t = makeText(f, label, label, 16, Math.round((h - 20) / 2), {
    family: 'Nunito Sans', style: 'SemiBold', size: 16, color: fg
  });
  t.x = Math.round((w - t.width) / 2);
  t.y = Math.round((h - t.height) / 2);
  parent.appendChild(f);
  return f;
}

function makeCardWithOffset(parent, name, x, y, w, h, fill, stroke = C.indigo, offset = 12, radius = 0) {
  const off = makeRect(parent, `${name} Offset`, x + offset, y + offset, w, h, C.lilacMid, { radius });
  const card = figma.createFrame();
  card.name = name;
  card.resize(w, h);
  card.x = x;
  card.y = y;
  card.fills = solid(fill);
  card.cornerRadius = radius;
  if (stroke) {
    card.strokes = solid(stroke);
    card.strokeWeight = 2;
  }
  parent.appendChild(card);
  return { off, card };
}

// Builds Desktop 1440 (2:2), Mobile 390 (2:233), Interactive States Strip (2:275),
// Potential: the quiet room (2:302), and Potential: client portal (2:316).
// Followed by upload_assets into all 10 image slots and a fix pass for Hero Headline,
// Fees Table Row 3, and Frame A State 2 spacing.
