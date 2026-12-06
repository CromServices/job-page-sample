// Blueprint sheet with an exploded axonometric house and a booking picker. Reads SPEC only.
const C = SPEC.palette, INK = C.ink, MIST = C.mist, MINT = C.accent, BLUE = C.highlight, LINE = C.line, MUTED = C.muted, WHITE = "#FFFFFF", NIGHT = C.night, NS = C.nightSurface, NT = C.nightText;
const all = await figma.listAvailableFontsAsync();
const has = (f, s) => all.some((x) => x.fontName.family === f && x.fontName.style === s);
const EN = has("Encode Sans", "Regular") && has("Encode Sans", "ExtraBold");
const FR = EN ? { family: "Encode Sans", style: "Regular" } : { family: "Inter", style: "Regular" };
const FB = EN ? { family: "Encode Sans", style: "ExtraBold" } : { family: "Inter", style: "Extra Bold" };
const fontUsed = EN ? "Encode Sans" : "Inter (fallback)";
const paint = (h) => [figma.util.solidPaint(h)];
function T(s, o) { const fs = o.size || 18; const p = { name: o.name || s.slice(0, 24), characters: s, fontName: o.w === "b" ? FB : FR, fontSize: fs, fills: paint(o.color || INK), x: o.x, y: o.y, lineHeight: { unit: "PIXELS", value: Math.round(fs * (o.lh || 1.4)) } }; if (o.ls !== undefined) p.letterSpacing = { unit: "PERCENT", value: o.ls }; if (o.width) { p.width = o.width; p.textAutoResize = "HEIGHT"; } else p.textAutoResize = "WIDTH_AND_HEIGHT"; if (o.align) p.textAlignHorizontal = o.align; return $fig.text(p); }
function R(o) { const r = { name: o.name || "shape", x: o.x, y: o.y, width: o.w, height: o.h, fills: o.fill === "none" ? [] : paint(o.fill || WHITE), cornerRadius: o.r || 0 }; if (o.stroke) { r.strokes = paint(o.stroke); r.strokeWeight = o.sw || 1; r.strokeAlign = "INSIDE"; } if (o.op !== undefined) r.opacity = o.op; if (o.rot) r.rotation = o.rot; return $fig.rectangle(r); }
function grid(k, W, H, dark) { const c = dark ? "#1E2A66" : "#DCE5F3"; for (let x = 0; x < W; x += 48) k.push(R({ name: "grid-v", x, y: 0, w: 1, h: H, fill: c })); for (let y = 0; y < H; y += 48) k.push(R({ name: "grid-h", x: 0, y, w: W, h: 1, fill: c })); }
function btn(label, x, y, w, h, o, k) { o = o || {}; k.push(R({ name: "btn", x, y, w, h, fill: o.ghost ? "none" : MINT, stroke: o.ghost ? (o.dark ? NT : INK) : undefined, sw: 2, r: 6 })); k.push(T(label, { x, y: y + Math.round((h - 18 * 1.2) / 2), width: w, size: 17, w: "b", color: o.ghost && o.dark ? NT : INK, align: "CENTER", lh: 1.2 })); }
function house(k, cx, cy, s, dark) {
  // isometric exploded house: slab, four rooms, lifted roof (drawn as rhombus stacks)
  const iso = (x, y, z) => [cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s];
  const face = (pts, fill, name) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); const minx = Math.min(...xs), miny = Math.min(...ys); const d = "M " + pts.map((p) => (p[0] - minx).toFixed(1) + " " + (p[1] - miny).toFixed(1)).join(" L ") + " Z"; k.push($fig.vector({ name, x: minx, y: miny, vectorPaths: [{ windingRule: "NONZERO", data: d }], fills: paint(fill), strokes: paint(dark ? "#3A4A9A" : "#9FB3D6"), strokeWeight: 1 })); };
  const box = (x0, y0, w, d, h, top, l, r, name) => { face([iso(x0, y0 + d, 0), iso(x0 + w, y0 + d, 0), iso(x0 + w, y0 + d, h), iso(x0, y0 + d, h)], l, name + " front"); face([iso(x0 + w, y0, 0), iso(x0 + w, y0 + d, 0), iso(x0 + w, y0 + d, h), iso(x0 + w, y0, h)], r, name + " side"); face([iso(x0, y0, h), iso(x0 + w, y0, h), iso(x0 + w, y0 + d, h), iso(x0, y0 + d, h)], top, name + " top"); };
  const slabTop = dark ? "#1B2458" : "#E8EEF8", wallA = dark ? "#26317A" : "#C9D6EC", wallB = dark ? "#1F2866" : "#B5C6E3";
  box(0, 0, 4, 4, 0.2, slabTop, wallA, wallB, "slab");
  box(0.2, 0.2, 1.7, 1.7, 0.9, MINT, wallA, wallB, "kitchen");
  box(2.1, 0.2, 1.7, 1.7, 0.9, slabTop, wallA, wallB, "bathroom");
  box(0.2, 2.1, 1.7, 1.7, 0.9, slabTop, wallA, wallB, "garage");
  box(2.1, 2.1, 1.7, 1.7, 0.9, slabTop, wallA, wallB, "living");
  box(0, 0, 4, 4, 0.12, dark ? "#2E8BC0" : "#2E8BC0", wallA, wallB, "roof (lifted)");
}
function header(k, W, dark) { const fg = dark ? NT : INK; k.push(T("Your Business Name", { x: 56, y: 26, size: 20, w: "b", color: fg, lh: 1.2 })); ["Services", "How it works", "Book", "Contact"].forEach((n, i) => k.push(T(n, { x: 640 + i * 130, y: 28, size: 16, color: fg, lh: 1.2 }))); k.push(R({ name: "theme-toggle", x: 1180, y: 18, w: 76, h: 40, fill: "none", stroke: fg, sw: 2, r: 20 })); k.push(R({ name: "knob", x: dark ? 1220 : 1186, y: 24, w: 28, h: 28, fill: MINT, r: 14 })); btn("Book a job", 1272, 16, 120, 44, {}, k); }
function desktop(dark) {
  const W = 1440, H = 2400, k = []; const bg = dark ? NIGHT : MIST, fg = dark ? NT : INK, mu = dark ? "#B7C0E0" : MUTED, surf = dark ? NS : WHITE;
  k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: bg })); grid(k, W, H, dark); header(k, W, dark);
  k.push(R({ name: "hero-photo (house at blue hour)", x: 0, y: 76, w: W, h: 760, fill: "#141B4A" })); k.push(R({ name: "glow window", x: 860, y: 430, w: 120, h: 90, fill: "#F5C46B", op: 0.85 })); k.push(R({ name: "glow window", x: 1020, y: 430, w: 140, h: 90, fill: "#F5C46B", op: 0.85 })); k.push(R({ name: "aurora", x: 0, y: 540, w: 700, h: 40, fill: MINT, op: 0.25 }));
  k.push(T(SPEC.headline, { name: "hero-h1", x: 56, y: 220, width: 640, size: 76, w: "b", color: "#FFFFFF", lh: 1.0, ls: -2 })); k.push(T(SPEC.lede, { x: 56, y: 480, width: 560, size: 20, color: "#E6ECFF", lh: 1.5 })); btn(SPEC.primary, 56, 600, 200, 56, {}, k); btn(SPEC.secondary, 272, 600, 200, 56, { ghost: true, dark: true }, k);
  k.push(T("Tap the room that needs fixing", { x: 56, y: 900, size: 44, w: "b", color: fg, lh: 1.1, ls: -1 })); k.push(T("The roof lifts as you scroll. Choose a room and the booking opens with that job ready.", { x: 56, y: 970, width: 520, size: 19, color: mu, lh: 1.5 }));
  ["Kitchen and plumbing", "Bathrooms", "Electrical and switchboards", "Roofing and gutters"].forEach((n, i) => { k.push(R({ name: "legend", x: 56, y: 1080 + i * 64, w: 420, h: 52, fill: i === 0 ? MINT : "none", stroke: fg, sw: 1, r: 6 })); k.push(T(n, { x: 76, y: 1094 + i * 64, size: 18, w: "b", color: i === 0 ? INK : fg, lh: 1.2 })); });
  house(k, 980, 1020, 120, dark);
  k.push(R({ name: "booking panel", x: 56, y: 1500, w: 1328, h: 640, fill: surf, stroke: dark ? "#2A3780" : LINE, r: 10 })); k.push(T("Book a job", { x: 96, y: 1540, size: 40, w: "b", color: fg, lh: 1.1 }));
  ["Job", "When", "Time", "Details", "Confirm"].forEach((s, i) => { k.push(R({ name: "step", x: 96 + i * 250, y: 1610, w: 230, h: 6, fill: i <= 2 ? MINT : (dark ? "#2A3780" : LINE) })); k.push(T(s, { x: 96 + i * 250, y: 1626, size: 16, w: i === 2 ? "b" : "r", color: fg, lh: 1.2 })); });
  for (let d = 0; d < 7; d++) { const off = d === 3; k.push(R({ name: "day", x: 96 + d * 120, y: 1690, w: 108, h: 84, fill: d === 1 ? MINT : "none", stroke: fg, sw: 1, r: 6, op: off ? 0.45 : 1 })); k.push(T(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][d], { x: 96 + d * 120, y: 1704, width: 108, size: 16, color: d === 1 ? INK : fg, align: "CENTER", lh: 1.2 })); k.push(T(String(8 + d), { x: 96 + d * 120, y: 1730, width: 108, size: 24, w: "b", color: d === 1 ? INK : fg, align: "CENTER", lh: 1.2 })); }
  ["7:00 to 9:00", "9:00 to 11:00", "11:00 to 1:00", "1:00 to 3:00", "3:00 to 5:00"].forEach((t, i) => { k.push(R({ name: "slot", x: 96 + i * 170, y: 1810, w: 158, h: 52, fill: i === 1 ? MINT : "none", stroke: fg, sw: 1, r: 6, op: i === 3 ? 0.45 : 1 })); k.push(T(t, { x: 96 + i * 170, y: 1825, width: 158, size: 16, w: "b", color: i === 1 ? INK : fg, align: "CENTER", lh: 1.2 })); });
  k.push(R({ name: "summary", x: 1000, y: 1690, w: 344, h: 340, fill: dark ? "#0F1540" : MIST, r: 8 })); k.push(T("Your booking", { x: 1024, y: 1712, size: 22, w: "b", color: fg, lh: 1.2 })); k.push(T("Blocked drain\nTue 9\n9:00 to 11:00\nCall-out fee $0.00", { x: 1024, y: 1756, width: 300, size: 17, color: mu, lh: 1.7 }));
  btn("Next: your details", 96, 1940, 240, 56, {}, k);
  k.push(R({ name: "footer", x: 0, y: H - 200, w: W, h: 200, fill: dark ? "#070A24" : INK })); k.push(T("Your Business Name   Licence 0000   0000 000 000   No reviews yet", { x: 56, y: H - 130, size: 18, color: "#EEF3FF", lh: 1.4 }));
  return $fig.frame({ name: dark ? "Home 1440 dark" : "Home 1440 light", width: W, height: H, fills: paint(bg), clipsContent: true }, k);
}
function phone() {
  const W = 390, H = 1800, k = []; k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: MIST })); grid(k, W, H, false);
  k.push(T("Your Business Name", { x: 20, y: 24, size: 18, w: "b", lh: 1.2 })); k.push(R({ name: "menu", x: 290, y: 16, w: 80, h: 44, fill: "none", stroke: INK, sw: 2, r: 6 })); k.push(T("Menu", { x: 290, y: 28, width: 80, size: 16, w: "b", align: "CENTER", lh: 1.2 }));
  k.push(R({ name: "hero-photo", x: 0, y: 76, w: W, h: 560, fill: "#141B4A" })); k.push(R({ name: "glow", x: 220, y: 380, w: 60, h: 46, fill: "#F5C46B", op: 0.85 })); k.push(T(SPEC.headline, { name: "hero-h1", x: 20, y: 150, width: 350, size: 40, w: "b", color: "#FFFFFF", lh: 1.05, ls: -1 })); btn(SPEC.primary, 20, 560, 350, 56, {}, k);
  k.push(T("Tap the room that needs fixing", { x: 20, y: 680, width: 350, size: 28, w: "b", lh: 1.15 })); house(k, 195, 820, 52, false);
  k.push(R({ name: "booking", x: 12, y: 1100, w: 366, h: 560, fill: WHITE, stroke: LINE, r: 10 })); k.push(T("Book a job", { x: 32, y: 1124, size: 28, w: "b", lh: 1.1 })); ["7:00 to 9:00", "9:00 to 11:00", "11:00 to 1:00"].forEach((t, i) => { k.push(R({ name: "slot", x: 32, y: 1260 + i * 64, w: 326, h: 52, fill: i === 1 ? MINT : "none", stroke: INK, sw: 1, r: 6 })); k.push(T(t, { x: 32, y: 1275 + i * 64, width: 326, size: 16, w: "b", align: "CENTER", lh: 1.2 })); }); btn("Next: your details", 32, 1480, 326, 56, {}, k);
  return $fig.frame({ name: "Home 390 light", width: W, height: H, fills: paint(MIST), clipsContent: true }, k);
}
const D = [desktop(false), desktop(true)], M = [phone()];
const rowD = $fig.autoLayout({ name: "Desktop row", layoutMode: "HORIZONTAL", itemSpacing: 72, fills: [], counterAxisAlignItems: "MIN" }, D);
const rowM = $fig.autoLayout({ name: "Phone row", layoutMode: "HORIZONTAL", itemSpacing: 72, fills: [], counterAxisAlignItems: "MIN" }, M);
const board = $fig.autoLayout({ name: SPEC.job + " board", layoutMode: "VERTICAL", itemSpacing: 96, paddingLeft: 72, paddingRight: 72, paddingTop: 72, paddingBottom: 72, fills: paint("#E2E8F3"), counterAxisAlignItems: "MIN" }, [rowD, rowM]);
const page = $fig.page({ name: SPEC.pageName || SPEC.job }, [board]);
await $fig.done();
return { pageId: page.node && page.node.id, boardId: board.node && board.node.id, frames: [...D, ...M].map((f) => f.node && f.node.id), fontUsed };
