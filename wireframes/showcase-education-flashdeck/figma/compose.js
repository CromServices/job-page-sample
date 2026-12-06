// Flashcard deck + index tabs: graph-paper hero with floating study objects, 3D flashcard level quiz, catalogue with binder-tab subject rail, course detail with syllabus accordion and enrolment. Reads SPEC only.
const C = SPEC.palette;
const all = await figma.listAvailableFontsAsync();
const has = (f, s) => all.some((x) => x.fontName.family === f && x.fontName.style === s);
const FAM = has("Atkinson Hyperlegible Next", "Regular") && has("Atkinson Hyperlegible Next", "Bold") ? "Atkinson Hyperlegible Next" : (has("Atkinson Hyperlegible", "Bold") ? "Atkinson Hyperlegible" : "Inter");
const FR = { family: FAM, style: "Regular" }, FB = { family: FAM, style: "Bold" };
const paint = (h) => [figma.util.solidPaint(h)];
function T(s, o) { const fs = o.size || 17; const p = { name: o.name || s.slice(0, 24), characters: s, fontName: o.w === "b" ? FB : FR, fontSize: fs, fills: paint(o.color || C.ink), x: o.x, y: o.y, lineHeight: { unit: "PIXELS", value: Math.round(fs * (o.lh || 1.4)) } }; if (o.width) { p.width = o.width; p.textAutoResize = "HEIGHT"; } else p.textAutoResize = "WIDTH_AND_HEIGHT"; if (o.align) p.textAlignHorizontal = o.align; if (o.ls !== undefined) p.letterSpacing = { unit: "PERCENT", value: o.ls }; return $fig.text(p); }
function R(o) { const r = { name: o.name || "shape", x: o.x, y: o.y, width: o.w, height: o.h, fills: o.fill === "none" ? [] : paint(o.fill || "#FFFFFF"), cornerRadius: o.r || 0 }; if (o.stroke) { r.strokes = paint(o.stroke); r.strokeWeight = o.sw || 1; r.strokeAlign = "INSIDE"; } if (o.op !== undefined) r.opacity = o.op; if (o.rot) r.rotation = o.rot; return $fig.rectangle(r); }
const COURSES = [["Python foundations", "Beginner · Online · Weekday evenings · 8 weeks"], ["Web design with Figma", "Intermediate · Blended · Weekends · 6 weeks"], ["Spanish for travel", "Beginner · In person · Weekday evenings · 10 weeks"], ["Bookkeeping for small business", "Intermediate · Online · Weekday daytime · 6 weeks"]];
function grid(k, x0, y0, w, h, col) { for (let x = x0; x <= x0 + w; x += 32) k.push(R({ name: "graph line", x, y: y0, w: 1, h, fill: col })); for (let y = y0; y <= y0 + h; y += 32) k.push(R({ name: "graph line", x: x0, y, w, h: 1, fill: col })); }
function header(k, dark, W) { const fg = dark ? C.nightText : C.ink; k.push(T("Your Academy", { x: 56, y: 28, size: 24, w: "b", color: fg })); ["Courses", "Find my level", "Contact"].forEach((n, i) => k.push(T(n, { x: W - 640 + i * 130, y: 32, size: 16, color: fg }))); k.push(R({ name: "theme-toggle", x: W - 250, y: 22, w: 72, h: 40, fill: "none", stroke: fg, sw: 2, r: 10 })); k.push(R({ name: "btn enrol", x: W - 166, y: 20, w: 110, h: 44, fill: dark ? C.sky : C.cobalt, r: 10 })); k.push(T("Enrol", { x: W - 166, y: 32, width: 110, size: 16, w: "b", align: "CENTER", color: dark ? C.ink : "#FFFFFF" })); }
function desktop() {
  const W = 1440, H = 2100, k = []; k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: C.bg })); header(k, false, W);
  k.push(R({ name: "hero photo: study objects floating on pale sky-blue paper, objects to the right", x: 0, y: 84, w: W, h: 720, fill: C.pale }));
  [[760, 260, 220, 150, C.cobalt], [1000, 180, 90, 210, C.cobalt], [1180, 150, 120, 120, C.sky], [900, 480, 150, 90, "#FFFFFF"], [1130, 420, 190, 140, C.marker]].forEach((p) => k.push(R({ name: "floating study object", x: p[0], y: p[1], w: p[2], h: p[3], fill: p[4], r: 8 })));
  k.push(T("This is the term you", { name: "hero-h1", x: 56, y: 250, width: 640, size: 80, w: "b", lh: 1.0, ls: -2 }));
  k.push(R({ name: "highlighter sweep", x: 50, y: 420, w: 480, h: 70, fill: C.marker, r: 4, rot: -1 }));
  k.push(T("finally start", { name: "hero-h1 marked", x: 56, y: 410, size: 80, w: "b", ls: -2 }));
  k.push(T(SPEC.lede, { x: 56, y: 520, width: 520, size: 20, color: C.muted }));
  k.push(R({ name: "btn", x: 56, y: 620, w: 200, h: 56, fill: C.cobalt, r: 10 })); k.push(T(SPEC.primary, { x: 56, y: 637, width: 200, size: 17, w: "b", align: "CENTER", color: "#FFFFFF" }));
  k.push(R({ name: "btn ghost", x: 272, y: 620, w: 200, h: 56, fill: "none", stroke: C.ink, sw: 2, r: 10 })); k.push(T(SPEC.secondary, { x: 272, y: 637, width: 200, size: 17, w: "b", align: "CENTER" }));
  k.push(T("Small groups  ·  Online and in person  ·  No reviews yet", { x: 56, y: 710, size: 15, color: C.muted }));
  k.push(T("Courses", { name: "h2", x: 56, y: 880, size: 52, w: "b", ls: -1 }));
  k.push(R({ name: "search", x: 360, y: 960, w: 1024, h: 56, fill: "#FFFFFF", stroke: C.ink, sw: 2, r: 10 })); k.push(T("Search courses, for example Spanish or Python", { x: 384, y: 976, size: 17, color: C.muted }));
  ["All subjects", "Technology", "Design", "Languages", "Creative arts", "Business"].forEach((n, i) => { const on = i === 1; k.push(R({ name: "binder tab", x: on ? 40 : 56, y: 960 + i * 64, w: on ? 280 : 264, h: 54, fill: on ? C.cobalt : C.surface, r: 10 })); k.push(T(n, { x: 80, y: 976 + i * 64, size: 17, w: "b", color: on ? "#FFFFFF" : C.ink })); });
  [["Level", ["Beginner", "Intermediate", "Advanced"]], ["Format", ["Online", "In person", "Blended"]], ["When", ["Weekday daytime", "Weekday evenings", "Weekends", "Self-paced"]]].forEach((g, gi) => { k.push(T(g[0], { x: 56, y: 1380 + gi * 120, size: 16, w: "b" })); g[1].forEach((c, ci) => { k.push(R({ name: "filter chip", x: 56 + (ci % 2) * 136, y: 1408 + gi * 120 + Math.floor(ci / 2) * 52, w: 128, h: 44, fill: ci === 0 && gi === 0 ? C.marker : "none", stroke: C.ink, r: 10 })); k.push(T(c, { x: 56 + (ci % 2) * 136, y: 1420 + gi * 120 + Math.floor(ci / 2) * 52, width: 128, size: 14, w: "b", align: "CENTER" })); }); });
  k.push(T("Showing 3 of 10 courses: Technology, Beginner", { x: 360, y: 1040, size: 16, color: C.muted }));
  COURSES.forEach((c, i) => { const y = 1090 + i * 170; k.push(R({ name: "course still life photo", x: 360, y, w: 140, h: 140, fill: C.pale, r: 10 })); k.push(R({ name: "object", x: 400, y: y + 40, w: 60, h: 60, fill: [C.cobalt, C.sky, C.marker, C.cobalt][i], r: 6 })); k.push(T(c[0], { x: 528, y: y + 10, size: 26, w: "b" })); k.push(T(c[1], { x: 528, y: y + 52, size: 16, color: C.muted })); k.push(T("You will be able to build small tools that save you time.", { x: 528, y: y + 84, width: 560, size: 16 })); k.push(T("Next intake in 2 weeks  ·  Fee set by the academy", { x: 528, y: y + 116, size: 15, w: "b", color: C.cobalt })); k.push(R({ name: "btn view", x: 1240, y: y + 40, w: 144, h: 48, fill: "none", stroke: C.ink, sw: 2, r: 10 })); k.push(T("View course", { x: 1240, y: y + 53, width: 144, size: 16, w: "b", align: "CENTER" })); k.push(R({ name: "rule", x: 360, y: y + 156, w: 1024, h: 1, fill: C.line })); });
  return $fig.frame({ name: "Courses 1440 light", width: W, height: H, fills: paint(C.bg), clipsContent: true }, k);
}
function quizDark() {
  const W = 1440, H = 1300, k = []; k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: C.night })); grid(k, 0, 84, W, 560, "#10224F"); header(k, true, W);
  k.push(T("Find your level in four cards", { name: "h2", x: 56, y: 150, width: 520, size: 52, w: "b", color: C.nightText, ls: -1 }));
  k.push(T("Answer four quick questions and we will set the course list for you.", { x: 56, y: 300, width: 480, size: 19, color: C.nightMuted }));
  [[-6, 40, 0.35], [-3, 20, 0.6], [0, 0, 1]].forEach((c, i) => { k.push(R({ name: i === 2 ? "flashcard front (3D deck)" : "flashcard behind", x: 760 + c[1], y: 150 + c[1], w: 560, h: 380, fill: "#FFFFFF", r: 16, op: c[2], rot: c[0] })); });
  k.push(R({ name: "card rule", x: 760, y: 200, w: 560, h: 4, fill: C.sky })); k.push(T("Card 2 of 4", { x: 792, y: 222, size: 15, w: "b", color: C.cobalt })); k.push(T("Have you studied this before?", { x: 792, y: 252, width: 480, size: 30, w: "b" }));
  ["Never, I am new to it", "A little, I know the basics", "Yes, I want to go further"].forEach((a, i) => { k.push(R({ name: "answer", x: 792, y: 330 + i * 60, w: 496, h: 50, fill: i === 1 ? C.marker : "none", stroke: C.ink, r: 10 })); k.push(T(a, { x: 812, y: 344 + i * 60, size: 17, w: "b" })); });
  k.push(T("Course detail", { name: "h2", x: 56, y: 720, size: 40, w: "b", color: C.nightText }));
  k.push(R({ name: "detail sheet", x: 56, y: 790, w: 1328, h: 460, fill: C.nightSurface, r: 16 }));
  k.push(T("Python foundations", { x: 96, y: 820, size: 34, w: "b", color: C.nightText })); k.push(T("Beginner · Online · Weekday evenings · 8 weeks · Fee set by the academy", { x: 96, y: 870, size: 16, color: C.nightMuted }));
  ["Week 1  Thinking like a programmer", "Week 2  Variables, numbers and text", "Week 3  Making decisions", "Week 4  Loops and lists"].forEach((wk, i) => { k.push(R({ name: "syllabus accordion row", x: 96, y: 920 + i * 66, w: 700, h: 56, fill: "none", stroke: C.nightMuted, r: 10 })); k.push(T(wk, { x: 116, y: 936 + i * 66, size: 17, w: "b", color: C.nightText })); k.push(T(i === 0 ? "−" : "+", { x: 760, y: 932 + i * 66, size: 22, w: "b", color: C.sky })); });
  k.push(T("Choose an intake", { x: 860, y: 920, size: 18, w: "b", color: C.nightText }));
  ["Mon 21 Dec, 6:30 pm", "Mon 11 Jan, 6:30 pm", "Mon 1 Feb · Full"].forEach((d, i) => { k.push(R({ name: "intake", x: 860, y: 956 + i * 62, w: 480, h: 52, fill: i === 0 ? C.sky : "none", stroke: C.nightText, r: 10, op: i === 2 ? 0.5 : 1 })); k.push(T(d, { x: 880, y: 971 + i * 62, size: 16, w: "b", color: i === 0 ? C.ink : C.nightText })); });
  k.push(R({ name: "btn", x: 860, y: 1160, w: 220, h: 56, fill: C.sky, r: 10 })); k.push(T("Enrol in this intake", { x: 860, y: 1177, width: 220, size: 17, w: "b", align: "CENTER" }));
  return $fig.frame({ name: "Quiz and course 1440 dark", width: W, height: H, fills: paint(C.night), clipsContent: true }, k);
}
function phone() {
  const W = 390, H = 1500, k = []; k.push(R({ name: "page", x: 0, y: 0, w: W, h: H, fill: C.bg }));
  k.push(T("Your Academy", { x: 20, y: 26, size: 20, w: "b" })); k.push(R({ name: "menu", x: 290, y: 16, w: 80, h: 44, fill: "none", stroke: C.ink, sw: 2, r: 10 })); k.push(T("Menu", { x: 290, y: 28, width: 80, size: 16, w: "b", align: "CENTER" }));
  k.push(R({ name: "hero photo", x: 0, y: 76, w: W, h: 320, fill: C.pale })); [[120, 130, 150, 100, C.cobalt], [280, 110, 60, 140, C.cobalt], [200, 270, 140, 80, C.marker]].forEach((p) => k.push(R({ name: "object", x: p[0], y: p[1], w: p[2], h: p[3], fill: p[4], r: 8 })));
  k.push(T("This is the term you", { name: "hero-h1", x: 20, y: 420, width: 350, size: 40, w: "b", lh: 1.05, ls: -1 })); k.push(R({ name: "highlighter", x: 16, y: 510, w: 250, h: 40, fill: C.marker })); k.push(T("finally start", { x: 20, y: 504, size: 40, w: "b", ls: -1 }));
  k.push(R({ name: "btn", x: 20, y: 590, w: 168, h: 52, fill: C.cobalt, r: 10 })); k.push(T(SPEC.primary, { x: 20, y: 606, width: 168, size: 16, w: "b", align: "CENTER", color: "#FFFFFF" }));
  k.push(R({ name: "btn ghost", x: 202, y: 590, w: 168, h: 52, fill: "none", stroke: C.ink, sw: 2, r: 10 })); k.push(T(SPEC.secondary, { x: 202, y: 606, width: 168, size: 16, w: "b", align: "CENTER" }));
  k.push(T("Courses", { x: 20, y: 690, size: 34, w: "b" })); k.push(R({ name: "search", x: 20, y: 744, w: 350, h: 52, stroke: C.ink, sw: 2, r: 10 })); k.push(R({ name: "filters button", x: 20, y: 808, w: 170, h: 48, fill: "none", stroke: C.ink, sw: 2, r: 10 })); k.push(T("Filters (2)", { x: 20, y: 820, width: 170, size: 16, w: "b", align: "CENTER" }));
  COURSES.slice(0, 4).forEach((c, i) => { const y = 880 + i * 140; k.push(R({ name: "course photo", x: 20, y, w: 96, h: 96, fill: C.pale, r: 10 })); k.push(T(c[0], { x: 132, y: y + 4, width: 238, size: 19, w: "b" })); k.push(T(c[1], { x: 132, y: y + 58, width: 238, size: 14, color: C.muted })); });
  return $fig.frame({ name: "Courses 390 light", width: W, height: H, fills: paint(C.bg), clipsContent: true }, k);
}
const D = [desktop(), quizDark()], M = [phone()];
const rowD = $fig.autoLayout({ name: "Desktop row", layoutMode: "HORIZONTAL", itemSpacing: 72, fills: [], counterAxisAlignItems: "MIN" }, D);
const rowM = $fig.autoLayout({ name: "Phone row", layoutMode: "HORIZONTAL", itemSpacing: 72, fills: [], counterAxisAlignItems: "MIN" }, M);
const board = $fig.autoLayout({ name: SPEC.job + " board", layoutMode: "VERTICAL", itemSpacing: 96, paddingLeft: 72, paddingRight: 72, paddingTop: 72, paddingBottom: 72, fills: paint("#E0F7FF"), counterAxisAlignItems: "MIN" }, [rowD, rowM]);
const page = $fig.page({ name: SPEC.pageName }, [board]);
await $fig.done();
return { pageId: page.node && page.node.id, boardId: board.node && board.node.id, frames: [...D, ...M].map((f) => f.node && f.node.id), font: FAM };
