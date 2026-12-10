// Text-overlap fix: make every text node size to its content, AFTER any resize().
const page = figma.root.children[0];
if (!page) return { error: 'No page found' };
await figma.setCurrentPageAsync(page);
const texts = page.findAll(n => n.type === 'TEXT');

// 1. Load every font used on the page
const fonts = new Map();
for (const t of texts) {
  for (const s of t.getStyledTextSegments(['fontName'])) {
    fonts.set(s.fontName.family + '|' + s.fontName.style, s.fontName);
  }
}
for (const f of fonts.values()) await figma.loadFontAsync(f);

// 2. Fix every TEXT node that was reset to textAutoResize === 'NONE' by resize(),
//    and ensure auto-layout text children hug vertically.
const inAuto = (n) => n.parent && 'layoutMode' in n.parent && n.parent.layoutMode !== 'NONE';
let fixedNone = 0, hugged = 0;
const mutatedTextIds = [];
const report = [];
for (const t of texts) {
  const before = { ar: t.textAutoResize, h: Math.round(t.height), w: Math.round(t.width) };
  let mutated = false;
  if (t.textAutoResize === 'NONE') {
    t.textAutoResize = 'HEIGHT'; // keep fixed width, grow height to fit wrapped lines
    fixedNone++;
    mutated = true;
  }
  if (inAuto(t)) {
    try {
      if (t.layoutSizingVertical === 'FIXED') {
        t.layoutSizingVertical = 'HUG';
        hugged++;
        mutated = true;
      }
    } catch (e) {}
  }
  if (mutated) mutatedTextIds.push(t.id);
  if (before.ar === 'NONE') {
    report.push(
      t.id + ' ' + (t.name || '') + ' "' + t.characters.slice(0, 36).replace(/\n/g, ' ') + '" w:' + before.w + '->' + Math.round(t.width) + ' h:' + before.h + '->' + Math.round(t.height)
    );
  }
}

// 3. Let fixed-height auto-layout containers hug their content if they now overflow (bottom-up)
let framesHugged = 0;
const huggedFrames = [];
const frames = page.findAll(
  n => (n.type === 'FRAME' || n.type === 'COMPONENT' || n.type === 'INSTANCE') && n.layoutMode !== 'NONE'
);
for (let i = frames.length - 1; i >= 0; i--) {
  const f = frames[i];
  try {
    if (f.layoutSizingVertical === 'FIXED') {
      const kids = f.children.filter(c => c.visible !== false && c.layoutPositioning !== 'ABSOLUTE');
      const need = f.layoutMode === 'VERTICAL'
        ? kids.reduce((a, c) => a + c.height, 0) + f.paddingTop + f.paddingBottom + Math.max(0, kids.length - 1) * f.itemSpacing
        : (kids.length ? Math.max(...kids.map(c => c.height)) : 0) + f.paddingTop + f.paddingBottom;
      if (need > f.height + 1) {
        const oldH = Math.round(f.height);
        f.layoutSizingVertical = 'HUG';
        framesHugged++;
        huggedFrames.push({ id: f.id, name: f.name, height: oldH + '->' + Math.round(f.height) });
      }
    }
  } catch (e) {}
}

// 4. Reposition Row 2 top-level frames (Mobile screens + Interactive States & Light Theme Strip)
//    so expanded Row 1 desktop frames never overlap them.
const topFrames = page.children.filter(n => n.type === 'FRAME');
const row1Frames = topFrames.filter(f => f.y < 100);
const row2Frames = topFrames.filter(f => f.y >= 100);
const movedFrames = [];
if (row1Frames.length > 0 && row2Frames.length > 0) {
  const maxRow1Bottom = Math.max(...row1Frames.map(f => f.y + f.height));
  const newRow2Y = Math.ceil(maxRow1Bottom) + 160;
  for (const f of row2Frames) {
    if (f.y < newRow2Y) {
      const oldY = Math.round(f.y);
      f.y = newRow2Y;
      movedFrames.push({ id: f.id, name: f.name, y: oldY + '->' + newRow2Y });
    }
  }
}

// 5. Verification diagnostics (hero headline, autoResize counts, clipping, sibling overlaps)
const autoResizeCounts = { HEIGHT: 0, WIDTH_AND_HEIGHT: 0, NONE: 0, TRUNCATE: 0 };
for (const t of texts) {
  autoResizeCounts[t.textAutoResize] = (autoResizeCounts[t.textAutoResize] || 0) + 1;
}

const heroHeadlines = texts
  .filter(t => t.characters.includes('Walk in curious'))
  .map(t => ({
    id: t.id,
    characters: t.characters,
    w: Math.round(t.width),
    h: Math.round(t.height),
    ar: t.textAutoResize,
    vSize: inAuto(t) ? t.layoutSizingVertical : null,
  }));

const clippedChildren = [];
for (const f of frames) {
  if (!f.clipsContent) continue;
  for (const c of f.children) {
    if (c.visible === false) continue;
    if (c.x < -1 || c.y < -1 || c.x + c.width > f.width + 1 || c.y + c.height > f.height + 1) {
      clippedChildren.push({
        parent: f.id + ' ' + f.name,
        child: c.id + ' ' + c.name,
        parentSize: Math.round(f.width) + 'x' + Math.round(f.height),
        childBox: Math.round(c.x) + ',' + Math.round(c.y) + ' ' + Math.round(c.width) + 'x' + Math.round(c.height),
      });
    }
  }
}

const siblingOverlaps = [];
const containers = [page, ...frames];
for (const p of containers) {
  const kids = p.children.filter(c => c.visible !== false);
  for (let i = 0; i < kids.length; i++) {
    for (let j = i + 1; j < kids.length; j++) {
      const a = kids[i], b = kids[j];
      const ox = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
      const oy = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
      if (ox > 1 && oy > 1) {
        siblingOverlaps.push({
          parent: p.id + ' ' + p.name,
          a: a.id + ' ' + a.name,
          b: b.id + ' ' + b.name,
          overlap: Math.round(ox) + 'x' + Math.round(oy),
        });
      }
    }
  }
}

const topFrameBounds = topFrames.map(f => ({
  id: f.id,
  name: f.name,
  x: Math.round(f.x),
  y: Math.round(f.y),
  w: Math.round(f.width),
  h: Math.round(f.height),
}));

const mutatedNodeIds = Array.from(new Set([
  ...mutatedTextIds,
  ...huggedFrames.map(f => f.id),
  ...movedFrames.map(f => f.id),
]));

return {
  pageId: page.id,
  pageName: page.name,
  textNodes: texts.length,
  fixedNone,
  hugged,
  framesHugged,
  huggedFrames,
  movedFrames,
  autoResizeCounts,
  heroHeadlines,
  clippedChildrenCount: clippedChildren.length,
  clippedChildren: clippedChildren.slice(0, 20),
  siblingOverlapsCount: siblingOverlaps.length,
  siblingOverlaps: siblingOverlaps.slice(0, 20),
  topFrameBounds,
  mutatedTextIdsCount: mutatedTextIds.length,
  mutatedNodeIds,
  report,
};
