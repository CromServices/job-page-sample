// Fix Pass 1 incremental update applied on top of initial composition (fileKey: lM1bEF7CEn93oVFJxHvIvf, pageId: 0:1)
const page = figma.root.children[0];
await figma.setCurrentPageAsync(page);

const availableFonts = await figma.listAvailableFontsAsync();
const pickStyle = (family, preferred) => {
  const styles = availableFonts.filter(f => f.fontName.family === family).map(f => f.fontName.style);
  for (const s of preferred) if (styles.includes(s)) return s;
  return styles[0] || "Regular";
};

const FONT_REG = { family: "Inter", style: pickStyle("Inter", ["Regular"]) };
const FONT_MED = { family: "Inter", style: pickStyle("Inter", ["Medium", "Regular"]) };
const FONT_SEMI = { family: "Inter", style: pickStyle("Inter", ["Semi Bold", "Bold", "Regular"]) };

await figma.loadFontAsync(FONT_REG);
await figma.loadFontAsync(FONT_MED);
await figma.loadFontAsync(FONT_SEMI);

const hex = (h) => {
  const s = h.replace("#", "");
  return { r: parseInt(s.slice(0, 2), 16) / 255, g: parseInt(s.slice(2, 4), 16) / 255, b: parseInt(s.slice(4, 6), 16) / 255 };
};
const solid = (h, opacity = 1) => [{ type: "SOLID", color: hex(h), opacity }];

const allText = page.query("TEXT");
for (const t of allText) {
  if (t.fontName !== figma.mixed) await figma.loadFontAsync(t.fontName);
}

const replacements = new Map([
  ["Pick a service, a stylist and a time, and both confirmations arrive before you leave the page. Quiet chair time, honest timings, and no phone tag.", "Pick a service, a stylist and a time, and both confirmations arrive before you leave the page. Quiet chair time, honest timings, and no phone call needed."],
  ["Step 1 — Choose your service", "Choose a service"],
  ["Choose your service", "Book a time"],
  ["Choose a service and the stylists who do that work float to the front. Every swatch card shows real days and what each person looks after.", "Select a service above to see who looks after it first."],
  ["Cut and blow-dry, fringe trim, smoothing treatment, occasion hair.", "Cut and blow-dry 60 min A$120, Fringe trim 15 min A$25, Smoothing treatment 2 h 30 A$380, Occasion hair 75 min A$140."],
  ["The nail corner — press-on shade & size finder", "The nail corner"],
  ["Joss fits gel manicures (60 min A$75) and custom press-on sets (45 min A$65). Pick one of eight shades, three finishes and your size set 0 to 9.", "Joss fits gel manicures (60 min A$75) and custom press-on sets (45 min A$65). Pick a shade, finish and size below."],
  ["Eight shade chips", "Shade"],
  ["Three finishes", "Finish"],
  ["Size set 0 to 9", "Size (0 to 9)"],
  ["Your booking mirror — confirmed before you leave", "Your booking mirror"],
  ["EMAIL CONFIRMATION", "Your email"],
  ["TEXT MESSAGE", "Your text"],
  ["Wick & Marlow Hair Studio — Root colour with Tamsin", "Wick & Marlow Hair Studio: Root colour with Tamsin"],
  ["Salon receipt · Ref WM-4821 · Automated front-desk assistant ready to move or cancel by reference", "Salon receipt · Ref WM-4821 · Front desk chat, answered automatically"],
  ["Move or cancel booking", "Move or cancel by reference"],
  ["Available times — Thursday", "Available times on Thursday"]
]);

const mutated = [];
for (const t of allText) {
  const next = replacements.get(t.characters);
  if (next) {
    t.characters = next;
    mutated.push(t.id);
  }
}

const desktopHome = await figma.getNodeByIdAsync("1:2");
if (!desktopHome) throw new Error("Missing 1:2");

for (const tile of desktopHome.query('FRAME[name="Still-Life Palette Tile"]').toArray()) tile.remove();

const colourPhoto = await figma.getNodeByIdAsync("1:52");
const menuSec = desktopHome.query('FRAME[name="Service Menu Section"]').first();
const menuList = desktopHome.query('FRAME[name="Menu List"]').first();
if (colourPhoto && menuSec && menuList) {
  const menuLayout = figma.createFrame();
  menuLayout.name = "Menu Layout";
  menuLayout.layoutMode = "HORIZONTAL";
  menuLayout.primaryAxisSizingMode = "AUTO";
  menuLayout.counterAxisSizingMode = "AUTO";
  menuLayout.itemSpacing = 32;
  menuLayout.fills = [];
  menuSec.appendChild(menuLayout);
  menuLayout.layoutSizingHorizontal = "FILL";
  menuLayout.layoutSizingVertical = "HUG";

  menuLayout.appendChild(menuList);
  menuList.layoutSizingHorizontal = "FILL";
  menuList.layoutSizingVertical = "HUG";

  const aside = figma.createFrame();
  aside.name = "Colour Group Aside";
  aside.layoutMode = "VERTICAL";
  aside.primaryAxisSizingMode = "AUTO";
  aside.counterAxisSizingMode = "AUTO";
  aside.itemSpacing = 14;
  aside.paddingTop = 20;
  aside.paddingBottom = 20;
  aside.paddingLeft = 20;
  aside.paddingRight = 20;
  aside.cornerRadius = 16;
  aside.fills = solid("#FFF4EC", 0.72);
  aside.strokes = solid("#C27C7E");
  aside.strokeWeight = 1;
  menuLayout.appendChild(aside);
  aside.resize(360, 100);
  aside.layoutSizingHorizontal = "FIXED";
  aside.layoutSizingVertical = "HUG";

  aside.appendChild(colourPhoto);
  colourPhoto.resize(320, 220);
  colourPhoto.layoutSizingHorizontal = "FILL";
  colourPhoto.layoutSizingVertical = "FIXED";

  const tHead = figma.createText();
  tHead.fontName = FONT_SEMI;
  tHead.fontSize = 17;
  tHead.characters = "Colour with Tamsin";
  tHead.fills = solid("#0A0A1F");
  aside.appendChild(tHead);
  tHead.layoutSizingHorizontal = "FILL";
  tHead.textAutoResize = "HEIGHT";
  tHead.layoutSizingVertical = "HUG";

  const tCopy = figma.createText();
  tCopy.fontName = FONT_REG;
  tCopy.fontSize = 14;
  tCopy.lineHeight = { value: 21, unit: "PIXELS" };
  tCopy.characters = "Root colour (90 min A$130 with a 35 min processing wait), Balayage (3 h 30 from A$340 with two processing waits), and Gloss and tone (45 min A$85).";
  tCopy.fills = solid("#4A3A44");
  aside.appendChild(tCopy);
  tCopy.layoutSizingHorizontal = "FILL";
  tCopy.textAutoResize = "HEIGHT";
  tCopy.layoutSizingVertical = "HUG";

  mutated.push(menuLayout.id, aside.id, colourPhoto.id);
}

const mobileHome = await figma.getNodeByIdAsync("1:213");
if (mobileHome && !mobileHome.query('FRAME[name="Mobile Nav Links"]').first()) {
  const mobLinks = figma.createFrame();
  mobLinks.name = "Mobile Nav Links";
  mobLinks.layoutMode = "HORIZONTAL";
  mobLinks.primaryAxisSizingMode = "AUTO";
  mobLinks.counterAxisSizingMode = "AUTO";
  mobLinks.itemSpacing = 20;
  mobLinks.paddingLeft = 20;
  mobLinks.paddingRight = 20;
  mobLinks.paddingTop = 10;
  mobLinks.paddingBottom = 10;
  mobLinks.fills = solid("#FFFFFF");
  mobileHome.insertChild(1, mobLinks);
  mobLinks.layoutSizingHorizontal = "FILL";
  mobLinks.layoutSizingVertical = "HUG";
  for (const label of ["Studio", "Menu", "Booking", "Nails"]) {
    const lt = figma.createText();
    lt.fontName = FONT_MED;
    lt.fontSize = 15;
    lt.characters = label;
    lt.fills = solid(label === "Studio" ? "#7A4A57" : "#0A0A1F");
    mobLinks.appendChild(lt);
    lt.textAutoResize = "WIDTH_AND_HEIGHT";
    lt.layoutSizingVertical = "HUG";
  }
  mutated.push(mobLinks.id);
}

const darkFrame = await figma.getNodeByIdAsync("1:242");
if (darkFrame && desktopHome) {
  darkFrame.y = Math.ceil(desktopHome.y + desktopHome.height + 160);
  mutated.push(darkFrame.id);
}

return { mutatedCount: mutated.length, homeHeight: desktopHome.height, darkY: darkFrame?.y ?? null };
