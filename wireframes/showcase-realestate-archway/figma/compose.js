// Archway gallery: arched hero window, filter rail, arched listing cards, listing dialog. Reads SPEC only.
const C = SPEC.palette;
const all = await figma.listAvailableFontsAsync();
const has = (f, s) => all.some((x) => x.fontName.family === f && x.fontName.style === s);
const FAM = has("Mona Sans", "Regular") && has("Mona Sans", "Bold") ? "Mona Sans" : "Inter";
const FR = { family: FAM, style: "Regular" }, FB = { family: FAM, style: FAM === "Inter" ? "Bold" : "Bold" };
const paint = (h) => [figma.util.solidPaint(h)];
function T(s, o) { const fs = o.size || 17; const p = { name: o.name || s.slice(0, 24), characters: s, fontName: o.w === "b" ? FB : FR, fontSize: fs, fills: paint(o.color || C.ink), x: o.x, y: o.y, lineHeight: { unit: "PIXELS", value: Math.round(fs * (o.lh || 1.4)) } }; if (o.width) { p.width = o.width; p.textAutoResize = "HEIGHT"; } else p.textAutoResize = "WIDTH_AND_HEIGHT"; if (o.align) p.textAlignHorizontal = o.align; if (o.ls !== undefined) p.letterSpacing = { unit: "PERCENT", value: o.ls }; return $fig.text(p); }
function R(o) { const r = { name: o.name || "shape", x: o.x, y: o.y, width: o.w, height: o.h, fills: o.fill === "none" ? [] : paint(o.fill || "#FFFFFF"), cornerRadius: o.r || 0 }; if (o.tl !== undefined) { r.topLeftRadius = o.tl; r.topRightRadius = o.tl; r.bottomLeftRadius = o.bl || 0; r.bottomRightRadius = o.bl || 0; delete r.cornerRadius; } if (o.stroke) { r.strokes = paint(o.stroke); r.strokeWeight = o.sw || 1; r.strokeAlign = "INSIDE"; } if (o.op !== undefined) r.opacity = o.op; return $fig.rectangle(r); }
function arch(k, x, y, w, h, fill, name) { k.push(R({ name: name || "arch photo", x, y, w, h, fill, tl: w / 2, bl: 8 })); }
function header(k, dark) { const fg = dark ? C.nightText : C.ink; k.push(T("Your Agency", { x: 56, y: 28, size: 22, w: "b", color: fg })); ["Buy", "Map", "Saved (2)", "Contact"].forEach((n, i) => k.push(T(n, { x: 760 + i * 110, y: 30, size: 16, color: fg }))); k.push(R({ name: "theme-toggle", x: 1200, y: 20, w: 72, h: 40, fill: "none", stroke: fg, sw: 2, r: 20 })); k.push(R({ name: "btn", x: 1288, y: 18, w: 104, h: 44, fill: C.bloom, r: 22 })); k.push(T("Enquire", { x: 1288, y: 30, width: 104, size: 16, w: "b", align: "CENTER" })); }
function desktop() {
  const W = 1440, H = 2000, k = []; k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: C.bg })); header(k, false);
  arch(k, 720, 96, 664, 720, "#C9D3E6", "hero arch: sunlit room through open doors");
  k.push(T(SPEC.headline, { name: "hero-h1", x: 56, y: 200, width: 600, size: 72, w: "b", lh: 1.02, ls: -2 })); k.push(T(SPEC.lede, { x: 56, y: 470, width: 540, size: 19, color: C.muted, lh: 1.55 }));
  k.push(R({ name: "quick search", x: 56, y: 600, w: 620, h: 72, fill: "#FFFFFF", stroke: C.line, r: 36 })); k.push(T("Area or suburb", { x: 92, y: 624, size: 16, color: C.muted })); k.push(T("Any price", { x: 330, y: 624, size: 16, color: C.muted })); k.push(R({ name: "btn", x: 506, y: 610, w: 160, h: 52, fill: C.bloom, r: 26 })); k.push(T(SPEC.primary, { x: 506, y: 626, width: 160, size: 16, w: "b", align: "CENTER" }));
  k.push(T("Homes for sale", { x: 56, y: 900, size: 44, w: "b", ls: -1 })); k.push(T("8 homes", { x: 56, y: 962, size: 17, color: C.muted }));
  k.push(R({ name: "filter rail", x: 56, y: 1010, w: 300, h: 860, fill: "#FFFFFF", stroke: C.line, r: 16 }));
  ["Area", "Price", "Bedrooms", "Bathrooms", "Type", "Sort"].forEach((n, i) => { k.push(T(n, { x: 80, y: 1036 + i * 130, size: 16, w: "b" })); k.push(R({ name: "control", x: 80, y: 1066 + i * 130, w: 252, h: 48, fill: "none", stroke: C.line, r: 10 })); });
  k.push(R({ name: "seg list", x: 1180, y: 960, w: 204, h: 44, fill: "none", stroke: C.ink, r: 22 })); k.push(R({ name: "seg on", x: 1182, y: 962, w: 100, h: 40, fill: C.ink, r: 20 })); k.push(T("List", { x: 1182, y: 972, width: 100, size: 15, w: "b", color: "#FFFFFF", align: "CENTER" })); k.push(T("Map", { x: 1284, y: 972, width: 100, size: 15, w: "b", align: "CENTER" }));
  const cols = ["#BFD0E8", "#C7C2DE", "#CBD8E0", "#D3CBE4"];
  for (let i = 0; i < 4; i++) { const x = 392 + (i % 2) * 500, y = 1010 + Math.floor(i / 2) * 470; arch(k, x, y, 468, 300, cols[i]); k.push(R({ name: "heart", x: x + 408, y: y + 16, w: 44, h: 44, fill: "#FFFFFF", r: 22 })); k.push(T(["$985,000", "$1,140,000", "$720,000", "$845,000"][i], { x, y: y + 320, size: 26, w: "b" })); k.push(T(["14 Wren Lane, Larkhill", "3/22 Harbour Row, Marlow Bay", "507/9 Linden Street, Marlow Bay", "31 Juniper Street, Fernvale"][i], { x, y: y + 358, size: 17, color: C.muted })); k.push(T("3 bed   2 bath   1 car", { x, y: y + 392, size: 16 })); }
  return $fig.frame({ name: "Search 1440 light", width: W, height: H, fills: paint(C.bg), clipsContent: true }, k);
}
function dialog() {
  const W = 1440, H = 1300, k = []; k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: C.night })); header(k, true);
  k.push(R({ name: "dialog", x: 120, y: 100, w: 1200, h: 1140, fill: C.nightSurface, r: 20 }));
  arch(k, 470, 150, 500, 420, "#3A3566", "gallery: current photo"); k.push(R({ name: "gallery prev (3D turned)", x: 200, y: 200, w: 240, h: 320, fill: "#2A2650", r: 12, op: 0.8 })); k.push(R({ name: "gallery next (3D turned)", x: 1000, y: 200, w: 240, h: 320, fill: "#2A2650", r: 12, op: 0.8 }));
  k.push(T("2 of 4", { x: 690, y: 590, size: 15, color: C.nightMuted }));
  k.push(T("$985,000", { x: 180, y: 650, size: 44, w: "b", color: C.nightText })); k.push(T("14 Wren Lane, Larkhill", { x: 180, y: 710, size: 20, color: C.nightMuted })); k.push(T("3 bed   2 bath   1 car   512 m²", { x: 180, y: 752, size: 18, color: C.nightText }));
  k.push(T("Book an inspection", { x: 820, y: 650, size: 26, w: "b", color: C.nightText }));
  ["Sat 12 Dec, 10:00 to 10:30", "Sat 12 Dec, 1:00 to 1:30", "Wed 16 Dec, 5:30 to 6:00"].forEach((s, i) => { k.push(R({ name: "time", x: 820, y: 700 + i * 64, w: 440, h: 52, fill: i === 0 ? C.bloom : "none", stroke: C.nightText, r: 12 })); k.push(T(s, { x: 840, y: 715 + i * 64, size: 16, w: "b", color: i === 0 ? C.ink : C.nightText })); });
  k.push(R({ name: "btn", x: 820, y: 900, w: 220, h: 52, fill: C.bloom, r: 26 })); k.push(T("Register", { x: 820, y: 916, width: 220, size: 16, w: "b", align: "CENTER" }));
  return $fig.frame({ name: "Listing 1440 dark", width: W, height: H, fills: paint(C.night), clipsContent: true }, k);
}
function phone() {
  const W = 390, H = 1600, k = []; k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: C.bg }));
  k.push(T("Your Agency", { x: 20, y: 26, size: 19, w: "b" })); k.push(R({ name: "menu", x: 290, y: 16, w: 80, h: 44, fill: "none", stroke: C.ink, sw: 2, r: 22 })); k.push(T("Menu", { x: 290, y: 28, width: 80, size: 16, w: "b", align: "CENTER" }));
  arch(k, 20, 80, 350, 360, "#C9D3E6", "hero arch"); k.push(T(SPEC.headline, { name: "hero-h1", x: 20, y: 460, width: 350, size: 36, w: "b", lh: 1.05, ls: -1 })); k.push(R({ name: "btn", x: 20, y: 640, w: 350, h: 52, fill: C.bloom, r: 26 })); k.push(T(SPEC.primary, { x: 20, y: 656, width: 350, size: 16, w: "b", align: "CENTER" }));
  k.push(R({ name: "filters btn", x: 20, y: 740, w: 168, h: 48, fill: "none", stroke: C.ink, r: 24 })); k.push(T("Filters (2)", { x: 20, y: 753, width: 168, size: 15, w: "b", align: "CENTER" }));
  arch(k, 20, 810, 350, 240, "#BFD0E8"); k.push(T("$985,000", { x: 20, y: 1066, size: 24, w: "b" })); k.push(T("14 Wren Lane, Larkhill", { x: 20, y: 1100, size: 16, color: C.muted }));
  arch(k, 20, 1160, 350, 240, "#C7C2DE");
  return $fig.frame({ name: "Search 390 light", width: W, height: H, fills: paint(C.bg), clipsContent: true }, k);
}
const D = [desktop(), dialog()], M = [phone()];
const rowD = $fig.autoLayout({ name: "Desktop row", layoutMode: "HORIZONTAL", itemSpacing: 72, fills: [], counterAxisAlignItems: "MIN" }, D);
const rowM = $fig.autoLayout({ name: "Phone row", layoutMode: "HORIZONTAL", itemSpacing: 72, fills: [], counterAxisAlignItems: "MIN" }, M);
const board = $fig.autoLayout({ name: SPEC.job + " board", layoutMode: "VERTICAL", itemSpacing: 96, paddingLeft: 72, paddingRight: 72, paddingTop: 72, paddingBottom: 72, fills: paint("#ECE8F5"), counterAxisAlignItems: "MIN" }, [rowD, rowM]);
const page = $fig.page({ name: SPEC.pageName }, [board]);
await $fig.done();
return { pageId: page.node && page.node.id, boardId: board.node && board.node.id, frames: [...D, ...M].map((f) => f.node && f.node.id), font: FAM };
