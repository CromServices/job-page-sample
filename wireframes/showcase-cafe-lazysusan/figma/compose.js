// Lazy susan: overhead brunch hero, 3D turning table of plates, menu rail with round plates, order ticket, table booking. Reads SPEC only.
const C = SPEC.palette;
const all = await figma.listAvailableFontsAsync();
const has = (f, s) => all.some((x) => x.fontName.family === f && x.fontName.style === s);
const FAM = has("Gabarito", "Regular") && has("Gabarito", "Bold") ? "Gabarito" : "Inter";
const FR = { family: FAM, style: "Regular" }, FB = { family: FAM, style: "Bold" };
const paint = (h) => [figma.util.solidPaint(h)];
function T(s, o) { const fs = o.size || 17; const p = { name: o.name || s.slice(0, 24), characters: s, fontName: o.w === "b" ? FB : FR, fontSize: fs, fills: paint(o.color || C.ink), x: o.x, y: o.y, lineHeight: { unit: "PIXELS", value: Math.round(fs * (o.lh || 1.4)) } }; if (o.width) { p.width = o.width; p.textAutoResize = "HEIGHT"; } else p.textAutoResize = "WIDTH_AND_HEIGHT"; if (o.align) p.textAlignHorizontal = o.align; if (o.ls !== undefined) p.letterSpacing = { unit: "PERCENT", value: o.ls }; return $fig.text(p); }
function R(o) { const r = { name: o.name || "shape", x: o.x, y: o.y, width: o.w, height: o.h, fills: o.fill === "none" ? [] : paint(o.fill || "#FFFFFF"), cornerRadius: o.r || 0 }; if (o.stroke) { r.strokes = paint(o.stroke); r.strokeWeight = o.sw || 1; r.strokeAlign = "INSIDE"; } if (o.op !== undefined) r.opacity = o.op; return $fig.rectangle(r); }
function E(o) { const e = { name: o.name || "plate", x: o.x, y: o.y, width: o.w, height: o.h, fills: paint(o.fill || "#FFFFFF") }; if (o.stroke) { e.strokes = paint(o.stroke); e.strokeWeight = o.sw || 1; } return $fig.ellipse(e); }
const PLATES = [["Smashed avocado", "$0.00", "#9CCB5A"], ["Shakshuka", "$0.00", "#E2482F"], ["Pancakes", "$0.00", "#F2B544"], ["Granola bowl", "$0.00", "#C2324F"], ["Flat white", "$0.00", "#C98A4A"], ["Iced matcha", "$0.00", "#86B94A"]];
function header(k, dark) { const fg = dark ? C.nightText : C.ink; k.push(T("Your Cafe", { x: 56, y: 28, size: 24, w: "b", color: fg })); ["Menu", "Book a table", "Find us"].forEach((n, i) => k.push(T(n, { x: 820 + i * 120, y: 32, size: 16, color: fg }))); k.push(R({ name: "theme-toggle", x: 1180, y: 22, w: 72, h: 40, fill: "none", stroke: fg, sw: 2, r: 12 })); k.push(R({ name: "btn order", x: 1268, y: 20, w: 124, h: 44, fill: C.mango, r: 12 })); k.push(T("Order (2)", { x: 1268, y: 32, width: 124, size: 16, w: "b", align: "CENTER" })); }
function desktop() {
  const W = 1440, H = 2300, k = []; k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: C.bg })); header(k, false);
  k.push(R({ name: "hero photo: overhead brunch table on pale terrazzo, plates to the right", x: 0, y: 84, w: W, h: 760, fill: "#E9EBEC" }));
  [[760, 150, 230], [1010, 260, 210], [820, 470, 200], [1150, 520, 190], [1240, 150, 130], [640, 640, 130]].forEach((p, i) => { k.push(E({ name: "hero plate", x: p[0], y: p[1], w: p[2], h: p[2], fill: "#FFFFFF" })); k.push(E({ name: "food", x: p[0] + p[2] * 0.18, y: p[1] + p[2] * 0.18, w: p[2] * 0.64, h: p[2] * 0.64, fill: PLATES[i][2] })); });
  k.push(T(SPEC.headline, { name: "hero-h1", x: 56, y: 250, width: 560, size: 84, w: "b", lh: 0.98, ls: -2 }));
  k.push(T(SPEC.lede, { x: 56, y: 520, width: 480, size: 20, color: C.muted }));
  k.push(R({ name: "btn", x: 56, y: 610, w: 190, h: 56, fill: C.mango, r: 14 })); k.push(T(SPEC.primary, { x: 56, y: 627, width: 190, size: 17, w: "b", align: "CENTER" }));
  k.push(R({ name: "btn ghost", x: 262, y: 610, w: 190, h: 56, fill: "none", stroke: C.ink, sw: 2, r: 14 })); k.push(T(SPEC.secondary, { x: 262, y: 627, width: 190, size: 17, w: "b", align: "CENTER" }));
  k.push(T("Open 7:00 to 3:00  ·  Your street address  ·  No reviews yet", { x: 56, y: 700, size: 15, color: C.muted }));
  k.push(T("Spin the table", { name: "h2", x: 56, y: 900, size: 52, w: "b", ls: -1 }));
  k.push(E({ name: "lazy susan (tilted 3D disk)", x: 320, y: 1000, w: 800, h: 300, fill: "#E9EBEC", stroke: C.line, sw: 2 }));
  PLATES.forEach((p, i) => { const a = (i / PLATES.length) * Math.PI * 2 + Math.PI / 2, cx = 720 + Math.cos(a) * 330, cy = 1150 + Math.sin(a) * 110, s = i === 0 ? 170 : 120; k.push(E({ name: "turntable plate", x: cx - s / 2, y: cy - s / 2 * 0.62, w: s, h: s * 0.62, fill: "#FFFFFF" })); k.push(E({ name: "food", x: cx - s * 0.32, y: cy - s * 0.2, w: s * 0.64, h: s * 0.4, fill: p[2] })); });
  k.push(T("Smashed avocado  $0.00", { x: 560, y: 1320, width: 320, size: 22, w: "b", align: "CENTER" }));
  k.push(T("The menu", { name: "h2", x: 56, y: 1440, size: 52, w: "b", ls: -1 }));
  ["Plates", "Bakery", "Drinks"].forEach((n, i) => { k.push(R({ name: "tab", x: 56 + i * 130, y: 1520, w: 118, h: 46, fill: i === 0 ? C.ink : "none", stroke: C.ink, r: 12 })); k.push(T(n, { x: 56 + i * 130, y: 1533, width: 118, size: 16, w: "b", align: "CENTER", color: i === 0 ? "#FFFFFF" : C.ink })); });
  ["Vegan", "Vegetarian", "Gluten-free", "Dairy-free"].forEach((n, i) => { k.push(R({ name: "diet chip", x: 470 + i * 132, y: 1520, w: 122, h: 46, fill: i === 0 ? C.saffron : "none", stroke: C.ink, r: 12 })); k.push(T(n, { x: 470 + i * 132, y: 1533, width: 122, size: 15, w: "b", align: "CENTER" })); });
  PLATES.slice(0, 4).forEach((p, i) => { const y = 1610 + i * 130; k.push(E({ name: "plate photo", x: 56, y, w: 100, h: 100, fill: "#FFFFFF", stroke: C.line })); k.push(E({ name: "food", x: 74, y: y + 18, w: 64, h: 64, fill: p[2] })); k.push(T(p[0], { x: 180, y: y + 18, size: 22, w: "b" })); k.push(T("Plain description of the dish  ·  VG  GF", { x: 180, y: y + 52, size: 16, color: C.muted })); k.push(T(p[1], { x: 760, y: y + 18, size: 20, w: "b" })); k.push(R({ name: "add", x: 840, y: y + 22, w: 48, h: 48, fill: C.mango, r: 12 })); k.push(T("+", { x: 840, y: y + 30, width: 48, size: 24, w: "b", align: "CENTER" })); k.push(R({ name: "rule", x: 180, y: y + 116, w: 708, h: 1, fill: C.line })); });
  k.push(R({ name: "order ticket (white paper, torn edge)", x: 980, y: 1520, w: 400, h: 600, fill: "#FFFFFF", stroke: C.line, r: 4 }));
  k.push(T("Your order", { x: 1010, y: 1550, size: 26, w: "b" }));
  [["1 × Flat white, oat, regular", "$0.00"], ["2 × Smashed avocado, add halloumi", "$0.00"]].forEach((l, i) => { k.push(T(l[0], { x: 1010, y: 1610 + i * 50, width: 260, size: 16 })); k.push(T(l[1], { x: 1300, y: 1610 + i * 50, size: 16, w: "b" })); });
  k.push(R({ name: "dashed rule", x: 1010, y: 1730, w: 340, h: 2, fill: C.line })); k.push(T("Pickup time", { x: 1010, y: 1750, size: 16, w: "b" }));
  ["As soon as possible", "8:15", "8:30", "8:45"].forEach((s, i) => { k.push(R({ name: "slot", x: 1010 + (i % 2) * 172, y: 1782 + Math.floor(i / 2) * 56, w: 162, h: 46, fill: i === 0 ? C.saffron : "none", stroke: C.ink, r: 10 })); k.push(T(s, { x: 1010 + (i % 2) * 172, y: 1795 + Math.floor(i / 2) * 56, width: 162, size: 15, w: "b", align: "CENTER" })); });
  k.push(R({ name: "btn", x: 1010, y: 2020, w: 340, h: 56, fill: C.mango, r: 14 })); k.push(T("Place order", { x: 1010, y: 2037, width: 340, size: 17, w: "b", align: "CENTER" }));
  return $fig.frame({ name: "Menu 1440 light", width: W, height: H, fills: paint(C.bg), clipsContent: true }, k);
}
function booking() {
  const W = 1440, H = 1100, k = []; k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: C.night })); header(k, true);
  k.push(R({ name: "photo: window table for four", x: 56, y: 140, w: 600, h: 460, fill: "#3A2A33", r: 20 }));
  k.push(T("Book a table", { name: "h2", x: 720, y: 140, size: 56, w: "b", color: C.nightText, ls: -1 }));
  k.push(T("How many?", { x: 720, y: 240, size: 18, w: "b", color: C.nightText })); [1, 2, 3, 4, 5, 6, 7, 8].forEach((n, i) => { k.push(R({ name: "size", x: 720 + i * 62, y: 274, w: 52, h: 52, fill: n === 4 ? C.saffron : "none", stroke: C.nightText, r: 12 })); k.push(T(String(n), { x: 720 + i * 62, y: 288, width: 52, size: 17, w: "b", align: "CENTER", color: n === 4 ? C.ink : C.nightText })); });
  k.push(T("Which day?", { x: 720, y: 356, size: 18, w: "b", color: C.nightText })); ["Sat 12", "Sun 13", "Mon 14", "Tue 15", "Wed 16", "Thu 17"].forEach((d, i) => { const closed = d.startsWith("Mon"); k.push(R({ name: "day", x: 720 + i * 104, y: 390, w: 94, h: 64, fill: i === 0 ? C.saffron : "none", stroke: closed ? C.nightMuted : C.nightText, r: 12, op: closed ? 0.5 : 1 })); k.push(T(closed ? d + "\nClosed" : d, { x: 720 + i * 104, y: 402, width: 94, size: 15, w: "b", align: "CENTER", color: i === 0 ? C.ink : C.nightText })); });
  k.push(T("Which time?", { x: 720, y: 486, size: 18, w: "b", color: C.nightText })); ["8:00", "8:30", "9:00", "9:30", "10:00", "10:30"].forEach((t, i) => { const taken = i === 2; k.push(R({ name: "time", x: 720 + (i % 6) * 104, y: 520, w: 94, h: 52, fill: i === 3 ? C.saffron : "none", stroke: C.nightText, r: 12, op: taken ? 0.45 : 1 })); k.push(T(taken ? "Full" : t, { x: 720 + (i % 6) * 104, y: 535, width: 94, size: 15, w: "b", align: "CENTER", color: i === 3 ? C.ink : C.nightText })); });
  k.push(R({ name: "summary", x: 720, y: 620, w: 620, h: 120, fill: C.nightSurface, r: 16 })); k.push(T("Table for 4, Saturday 12, 9:30", { x: 748, y: 650, size: 22, w: "b", color: C.nightText })); k.push(T("Held for 15 minutes after your time", { x: 748, y: 690, size: 16, color: C.nightMuted }));
  k.push(R({ name: "btn", x: 720, y: 780, w: 240, h: 56, fill: C.mango, r: 14 })); k.push(T("Confirm booking", { x: 720, y: 797, width: 240, size: 17, w: "b", align: "CENTER" }));
  return $fig.frame({ name: "Booking 1440 dark", width: W, height: H, fills: paint(C.night), clipsContent: true }, k);
}
function phone() {
  const W = 390, H = 1500, k = []; k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: C.bg }));
  k.push(T("Your Cafe", { x: 20, y: 26, size: 20, w: "b" })); k.push(R({ name: "menu", x: 290, y: 16, w: 80, h: 44, fill: "none", stroke: C.ink, sw: 2, r: 12 })); k.push(T("Menu", { x: 290, y: 28, width: 80, size: 16, w: "b", align: "CENTER" }));
  k.push(R({ name: "hero photo", x: 0, y: 76, w: W, h: 330, fill: "#E9EBEC" })); [[40, 110, 150], [200, 150, 160], [110, 270, 120]].forEach((p, i) => { k.push(E({ name: "hero plate", x: p[0], y: p[1], w: p[2], h: p[2] })); k.push(E({ name: "food", x: p[0] + p[2] * 0.18, y: p[1] + p[2] * 0.18, w: p[2] * 0.64, h: p[2] * 0.64, fill: PLATES[i][2] })); });
  k.push(T(SPEC.headline, { name: "hero-h1", x: 20, y: 430, width: 350, size: 42, w: "b", lh: 1.0, ls: -1 }));
  k.push(R({ name: "btn", x: 20, y: 580, w: 168, h: 52, fill: C.mango, r: 14 })); k.push(T(SPEC.primary, { x: 20, y: 596, width: 168, size: 16, w: "b", align: "CENTER" }));
  k.push(R({ name: "btn ghost", x: 202, y: 580, w: 168, h: 52, fill: "none", stroke: C.ink, sw: 2, r: 14 })); k.push(T(SPEC.secondary, { x: 202, y: 596, width: 168, size: 16, w: "b", align: "CENTER" }));
  k.push(T("The menu", { x: 20, y: 680, size: 34, w: "b" }));
  PLATES.slice(0, 4).forEach((p, i) => { const y = 740 + i * 120; k.push(E({ name: "plate photo", x: 20, y, w: 88, h: 88, stroke: C.line })); k.push(E({ name: "food", x: 36, y: y + 16, w: 56, h: 56, fill: p[2] })); k.push(T(p[0], { x: 124, y: y + 12, size: 19, w: "b" })); k.push(T(p[1] + "  ·  VG GF", { x: 124, y: y + 44, size: 15, color: C.muted })); k.push(R({ name: "add", x: 322, y: y + 20, w: 48, h: 48, fill: C.mango, r: 12 })); });
  k.push(R({ name: "order bar", x: 0, y: 1420, w: W, h: 80, fill: C.ink })); k.push(T("View order (3)  ·  $0.00", { x: 20, y: 1446, size: 17, w: "b", color: "#FFFFFF" }));
  return $fig.frame({ name: "Menu 390 light", width: W, height: H, fills: paint(C.bg), clipsContent: true }, k);
}
const D = [desktop(), booking()], M = [phone()];
const rowD = $fig.autoLayout({ name: "Desktop row", layoutMode: "HORIZONTAL", itemSpacing: 72, fills: [], counterAxisAlignItems: "MIN" }, D);
const rowM = $fig.autoLayout({ name: "Phone row", layoutMode: "HORIZONTAL", itemSpacing: 72, fills: [], counterAxisAlignItems: "MIN" }, M);
const board = $fig.autoLayout({ name: SPEC.job + " board", layoutMode: "VERTICAL", itemSpacing: 96, paddingLeft: 72, paddingRight: 72, paddingTop: 72, paddingBottom: 72, fills: paint("#FFF1D6"), counterAxisAlignItems: "MIN" }, [rowD, rowM]);
const page = $fig.page({ name: SPEC.pageName }, [board]);
await $fig.done();
return { pageId: page.node && page.node.id, boardId: board.node && board.node.id, frames: [...D, ...M].map((f) => f.node && f.node.id), font: FAM };
