// Ledger columns + 3D shoebox: blue-hour desk hero, shoebox sorter dropping paper slips into four peacock folders, ledger checklist, services ledger with fee column, book a call. Reads SPEC only.
const C = SPEC.palette;
const all = await figma.listAvailableFontsAsync();
const has = (f, s) => all.some((x) => x.fontName.family === f && x.fontName.style === s);
const FAM = has("Funnel Display", "Regular") && has("Funnel Display", "Bold") ? "Funnel Display" : "Inter";
const MONO = has("DM Mono", "Medium") ? { family: "DM Mono", style: "Medium" } : { family: FAM, style: "Regular" };
const FR = { family: FAM, style: "Regular" }, FB = { family: FAM, style: "Bold" };
const paint = (h) => [figma.util.solidPaint(h)];
function T(s, o) { const fs = o.size || 17; const p = { name: o.name || s.slice(0, 24), characters: s, fontName: o.w === "b" ? FB : (o.mono ? MONO : FR), fontSize: fs, fills: paint(o.color || C.ink), x: o.x, y: o.y, lineHeight: { unit: "PIXELS", value: Math.round(fs * (o.lh || 1.4)) } }; if (o.width) { p.width = o.width; p.textAutoResize = "HEIGHT"; } else p.textAutoResize = "WIDTH_AND_HEIGHT"; if (o.align) p.textAlignHorizontal = o.align; if (o.ls !== undefined) p.letterSpacing = { unit: "PERCENT", value: o.ls }; return $fig.text(p); }
function R(o) { const r = { name: o.name || "shape", x: o.x, y: o.y, width: o.w, height: o.h, fills: o.fill === "none" ? [] : paint(o.fill || "#FFFFFF"), cornerRadius: o.r || 0 }; if (o.stroke) { r.strokes = paint(o.stroke); r.strokeWeight = o.sw || 1; r.strokeAlign = "INSIDE"; } if (o.op !== undefined) r.opacity = o.op; if (o.rot) r.rotation = o.rot; return $fig.rectangle(r); }
const FOLD = [["Income", C.jade, "#FFFFFF"], ["Claims", C.cerulean, C.ink], ["Property", C.royal, "#FFFFFF"], ["Business and investments", C.emerald, "#FFFFFF"]];
const SLIPS = ["Income statement", "Bank interest summary", "Work expense receipts", "Rental income summary", "Loan interest statement", "Repairs invoices"];
function header(k, dark, W) { const fg = dark ? C.nightText : C.ink; k.push(T("Your Firm", { x: 56, y: 28, size: 24, w: "b", color: fg })); ["Sort", "Services", "Book a call", "Questions"].forEach((n, i) => k.push(T(n, { x: W - 700 + i * 120, y: 32, size: 16, color: fg }))); k.push(R({ name: "theme-toggle", x: W - 220, y: 22, w: 72, h: 40, fill: "none", stroke: fg, sw: 2, r: 8 })); k.push(R({ name: "btn call", x: W - 136, y: 20, w: 80, h: 44, fill: dark ? C.nightText : C.emerald, r: 8 })); k.push(T("Call", { x: W - 136, y: 32, width: 80, size: 16, w: "b", align: "CENTER", color: dark ? C.ink : "#FFFFFF" })); }
function ledger(k, x, y, w, rows, dark) { for (let i = 0; i < rows; i++) k.push(R({ name: "ledger rule", x, y: y + i * 48, w, h: 1, fill: dark ? "#173A30" : C.line })); k.push(R({ name: "double rule", x, y: y + rows * 48, w, h: 2, fill: dark ? C.nightText : C.ink })); k.push(R({ name: "double rule", x, y: y + rows * 48 + 5, w, h: 2, fill: dark ? C.nightText : C.ink })); }
function shoebox(k, x, y, dark) {
  k.push(R({ name: "shoebox back (3D)", x: x + 30, y: y, w: 380, h: 60, fill: dark ? "#16463A" : "#DCE7E2", r: 4 }));
  SLIPS.forEach((s, i) => { k.push(R({ name: "paper slip: " + s, x: x + 50 + (i % 3) * 110, y: y - 70 + Math.floor(i / 3) * 34, w: 120, h: 150, fill: C.paper, stroke: "#CBD5D1", r: 2, rot: [-8, 5, -3, 7, -6, 3][i] })); k.push(T(s, { x: x + 60 + (i % 3) * 110, y: y - 56 + Math.floor(i / 3) * 34, width: 100, size: 11, mono: true, color: "#1E2A26" })); });
  k.push(R({ name: "shoebox front", x: x, y: y + 40, w: 440, h: 170, fill: dark ? "#0F5A47" : C.emerald, r: 6 }));
  k.push(T("TAX " + "\u00b7" + " THIS YEAR", { x: x + 24, y: y + 70, size: 14, mono: true, color: "#FFFFFF", ls: 8 }));
  k.push(R({ name: "shoebox lid (tilted open)", x: x + 260, y: y - 140, w: 300, h: 70, fill: dark ? "#13684F" : C.jade, r: 6, rot: -28 }));
}
function folders(k, x, y, counts, dark) { FOLD.forEach((f, i) => { const fx = x + i * 160; k.push(R({ name: "folder tab", x: fx, y, w: 70, h: 18, fill: f[1], r: 4 })); k.push(R({ name: "folder (3D) " + f[0], x: fx, y: y + 14, w: 148, h: 110, fill: f[1], r: 6 })); k.push(T(f[0], { x: fx + 12, y: y + 28, width: 124, size: 15, w: "b", color: f[2] })); k.push(T(String(counts[i]), { x: fx + 12, y: y + 72, size: 30, w: "b", color: f[2] })); }); }
function desktop() {
  const W = 1440, H = 2300, k = []; k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: C.bg })); header(k, false, W);
  k.push(R({ name: "hero photo: calm white desk at blue hour, emerald folder, city lights, white space left", x: 0, y: 84, w: W, h: 720, fill: "#E9EEF2" }));
  k.push(R({ name: "window dusk", x: 900, y: 84, w: 540, h: 360, fill: "#3E4F8A" })); k.push(R({ name: "desk", x: 640, y: 520, w: 800, h: 24, fill: "#FFFFFF" })); k.push(R({ name: "emerald folder", x: 960, y: 500, w: 140, h: 18, fill: C.emerald, r: 2 })); k.push(R({ name: "emerald chair", x: 1060, y: 560, w: 220, h: 200, fill: C.emerald, r: 30 }));
  k.push(T("01", { x: 56, y: 230, size: 15, mono: true, color: C.jade }));
  k.push(T("Tax time, without the shoebox", { name: "hero-h1", x: 56, y: 260, width: 640, size: 84, w: "b", lh: 1.0, ls: -2 }));
  k.push(T(SPEC.lede, { x: 56, y: 470, width: 520, size: 20, color: C.muted }));
  k.push(R({ name: "btn", x: 56, y: 580, w: 210, h: 56, fill: C.emerald, r: 8 })); k.push(T(SPEC.primary, { x: 56, y: 597, width: 210, size: 17, w: "b", align: "CENTER", color: "#FFFFFF" }));
  k.push(R({ name: "btn ghost", x: 282, y: 580, w: 210, h: 56, fill: "none", stroke: C.ink, sw: 2, r: 8 })); k.push(T(SPEC.secondary, { x: 282, y: 597, width: 210, size: 17, w: "b", align: "CENTER" }));
  k.push(T("Individuals, sole traders and companies  ·  First call $0.00  ·  No reviews yet", { x: 56, y: 670, size: 15, color: C.muted }));
  k.push(T("02", { x: 56, y: 880, size: 15, mono: true, color: C.jade })); k.push(T("Tip out your shoebox", { name: "h2", x: 56, y: 904, size: 56, w: "b", ls: -1 }));
  k.push(T("Who are you this year?", { x: 56, y: 1000, size: 18, w: "b" }));
  ["Employee", "Sole trader", "Company owner", "Rental property", "Shares or crypto"].forEach((n, i) => { const on = i === 0 || i === 3; k.push(R({ name: "situation chip", x: 56 + (i % 2) * 190, y: 1036 + Math.floor(i / 2) * 56, w: 178, h: 46, fill: on ? C.emerald : "none", stroke: C.ink, r: 8 })); k.push(T(n, { x: 56 + (i % 2) * 190, y: 1048 + Math.floor(i / 2) * 56, width: 178, size: 15, w: "b", align: "CENTER", color: on ? "#FFFFFF" : C.ink })); });
  k.push(R({ name: "btn sort", x: 56, y: 1230, w: 230, h: 56, fill: C.emerald, r: 8 })); k.push(T("Sort my shoebox", { x: 56, y: 1247, width: 230, size: 17, w: "b", align: "CENTER", color: "#FFFFFF" }));
  shoebox(k, 720, 1100, false); folders(k, 640, 1360, [2, 2, 3, 0], false);
  k.push(T("03", { x: 56, y: 1560, size: 15, mono: true, color: C.jade })); k.push(T("What we look after", { name: "h2", x: 56, y: 1584, size: 48, w: "b", ls: -1 }));
  ["Individuals", "Sole traders", "Companies", "Property investors"].forEach((n, i) => { k.push(R({ name: "tab", x: 56 + i * 180, y: 1660, w: 168, h: 44, fill: i === 0 ? C.ink : "none", stroke: C.ink, r: 8 })); k.push(T(n, { x: 56 + i * 180, y: 1672, width: 168, size: 15, w: "b", align: "CENTER", color: i === 0 ? "#FFFFFF" : C.ink })); });
  k.push(T("Service", { x: 56, y: 1730, size: 13, mono: true, color: C.muted })); k.push(T("Fee", { x: 1180, y: 1730, size: 13, mono: true, color: C.muted }));
  ledger(k, 56, 1756, 1328, 5, false);
  [["Personal tax return", "Fee set by the firm"], ["Rental property schedule", "Fee set by the firm"], ["Shares and crypto gains", "Fee set by the firm"], ["Amend an earlier return", "Fee set by the firm"], ["First call, 15 minutes", "$0.00"]].forEach((r, i) => { k.push(T(r[0], { x: 56, y: 1768 + i * 48, size: 18, w: "b" })); k.push(T(r[1], { x: 1180, y: 1770 + i * 48, size: 16, mono: true, color: i === 4 ? C.jade : C.ink })); });
  k.push(T("Total to bring: a shoebox", { x: 56, y: 2030, size: 15, mono: true, color: C.muted }));
  return $fig.frame({ name: "Sort and services 1440 light", width: W, height: H, fills: paint(C.bg), clipsContent: true }, k);
}
function bookDark() {
  const W = 1440, H = 1400, k = []; k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: C.night })); header(k, true, W);
  k.push(T("02", { x: 56, y: 140, size: 15, mono: true, color: C.cerulean })); k.push(T("Sorted", { name: "h2", x: 56, y: 164, size: 52, w: "b", color: C.nightText, ls: -1 }));
  folders(k, 56, 260, [2, 2, 4, 0], true);
  k.push(T("Your checklist  ·  Ready 3 of 8", { x: 760, y: 170, size: 18, w: "b", color: C.nightText }));
  ledger(k, 760, 210, 624, 6, true);
  ["Income statement  ·  from myGov", "Bank interest summary  ·  your bank", "Work expense receipts  ·  your files", "Rental income summary  ·  your agent", "Loan interest statement  ·  your lender", "Repairs invoices  ·  your trades"].forEach((d, i) => { k.push(R({ name: "check", x: 760, y: 222 + i * 48, w: 22, h: 22, fill: i < 3 ? C.cerulean : "none", stroke: C.nightText, r: 4 })); k.push(T(d, { x: 796, y: 222 + i * 48, size: 15, mono: true, color: C.nightText })); });
  k.push(T("04", { x: 56, y: 600, size: 15, mono: true, color: C.cerulean })); k.push(T("Book a free first call", { name: "h2", x: 56, y: 624, size: 48, w: "b", color: C.nightText, ls: -1 }));
  k.push(R({ name: "booking ledger card", x: 56, y: 710, w: 1328, h: 620, fill: C.nightSurface, r: 12 }));
  ["Tax return", "BAS and bookkeeping", "Business set-up", "Property and investments", "Not sure yet"].forEach((n, i) => { k.push(R({ name: "topic", x: 96 + i * 252, y: 750, w: 240, h: 56, fill: i === 0 ? C.nightText : "none", stroke: C.nightText, r: 8 })); k.push(T(n, { x: 96 + i * 252, y: 767, width: 240, size: 15, w: "b", align: "CENTER", color: i === 0 ? C.ink : C.nightText })); });
  ["Phone", "Video", "In the office"].forEach((n, i) => { k.push(R({ name: "how", x: 96 + i * 170, y: 840, w: 158, h: 48, fill: i === 1 ? C.cerulean : "none", stroke: C.nightText, r: 8 })); k.push(T(n, { x: 96 + i * 170, y: 853, width: 158, size: 15, w: "b", align: "CENTER", color: i === 1 ? C.ink : C.nightText })); });
  ["Mon 14", "Tue 15", "Wed 16", "Thu 17", "Fri 18", "Mon 21", "Tue 22"].forEach((d, i) => { k.push(R({ name: i === 2 ? "day fully booked" : "day", x: 96 + i * 120, y: 920, w: 108, h: 72, fill: i === 1 ? C.nightText : "none", stroke: C.nightText, r: 8, op: i === 2 ? 0.45 : 1 })); k.push(T(d, { x: 96 + i * 120, y: 944, width: 108, size: 15, w: "b", align: "CENTER", color: i === 1 ? C.ink : C.nightText })); });
  ["9:00 am", "9:30 am", "10:00 am", "11:30 am", "1:00 pm", "2:30 pm", "4:00 pm"].forEach((t, i) => { k.push(R({ name: "time", x: 96 + i * 120, y: 1020, w: 108, h: 48, fill: i === 3 ? C.cerulean : "none", stroke: C.nightText, r: 8, op: i === 1 ? 0.45 : 1 })); k.push(T(t, { x: 96 + i * 120, y: 1033, width: 108, size: 14, mono: true, align: "CENTER", color: i === 3 ? C.ink : C.nightText })); });
  k.push(R({ name: "btn", x: 96, y: 1240, w: 240, h: 56, fill: C.nightText, r: 8 })); k.push(T("Continue", { x: 96, y: 1257, width: 240, size: 17, w: "b", align: "CENTER" }));
  return $fig.frame({ name: "Sorted and book 1440 dark", width: W, height: H, fills: paint(C.night), clipsContent: true }, k);
}
function phone() {
  const W = 390, H = 1500, k = []; k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: C.bg }));
  k.push(T("Your Firm", { x: 20, y: 26, size: 20, w: "b" })); k.push(R({ name: "menu", x: 290, y: 16, w: 80, h: 44, fill: "none", stroke: C.ink, sw: 2, r: 8 })); k.push(T("Menu", { x: 290, y: 28, width: 80, size: 16, w: "b", align: "CENTER" }));
  k.push(R({ name: "hero photo", x: 0, y: 76, w: W, h: 300, fill: "#E9EEF2" })); k.push(R({ name: "window", x: 200, y: 76, w: 190, h: 170, fill: "#3E4F8A" })); k.push(R({ name: "chair", x: 230, y: 280, w: 110, h: 96, fill: C.emerald, r: 20 }));
  k.push(T("Tax time, without the shoebox", { name: "hero-h1", x: 20, y: 400, width: 350, size: 42, w: "b", lh: 1.02, ls: -1 }));
  k.push(R({ name: "btn", x: 20, y: 560, w: 168, h: 52, fill: C.emerald, r: 8 })); k.push(T("Sort my shoebox", { x: 20, y: 576, width: 168, size: 15, w: "b", align: "CENTER", color: "#FFFFFF" }));
  k.push(R({ name: "btn ghost", x: 202, y: 560, w: 168, h: 52, fill: "none", stroke: C.ink, sw: 2, r: 8 })); k.push(T("Book a free call", { x: 202, y: 576, width: 168, size: 15, w: "b", align: "CENTER" }));
  k.push(T("Tip out your shoebox", { x: 20, y: 660, size: 30, w: "b" }));
  shoebox(k, -20, 860, false);
  FOLD.forEach((f, i) => { k.push(R({ name: "folder", x: 20 + (i % 2) * 180, y: 1100 + Math.floor(i / 2) * 120, w: 170, h: 104, fill: f[1], r: 6 })); k.push(T(f[0], { x: 32 + (i % 2) * 180, y: 1112 + Math.floor(i / 2) * 120, width: 146, size: 14, w: "b", color: f[2] })); });
  return $fig.frame({ name: "Sort 390 light", width: W, height: H, fills: paint(C.bg), clipsContent: true }, k);
}
const D = [desktop(), bookDark()], M = [phone()];
const rowD = $fig.autoLayout({ name: "Desktop row", layoutMode: "HORIZONTAL", itemSpacing: 72, fills: [], counterAxisAlignItems: "MIN" }, D);
const rowM = $fig.autoLayout({ name: "Phone row", layoutMode: "HORIZONTAL", itemSpacing: 72, fills: [], counterAxisAlignItems: "MIN" }, M);
const board = $fig.autoLayout({ name: SPEC.job + " board", layoutMode: "VERTICAL", itemSpacing: 96, paddingLeft: 72, paddingRight: 72, paddingTop: 72, paddingBottom: 72, fills: paint("#E7F0EC"), counterAxisAlignItems: "MIN" }, [rowD, rowM]);
const page = $fig.page({ name: SPEC.pageName }, [board]);
await $fig.done();
return { pageId: page.node && page.node.id, boardId: board.node && board.node.id, frames: [...D, ...M].map((f) => f.node && f.node.id), font: FAM };
