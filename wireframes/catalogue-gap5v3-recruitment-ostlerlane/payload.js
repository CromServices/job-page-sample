// Ostler Lane Recruitment — Cherry Cola v2 (Figma Plugin API payload)
// File key: XiirgfRcxLDQzSF30c9IAk
// Palette: cherry-cola (#FFE4E1, #F28B82, #C0262E, #6E0F1A, #2A0A0D) + #FFFFFF, #0A0A0A
// Font: Inter only (Regular, Medium, Semi Bold, Bold, Extra Bold)

// === CALL 1: States Strip, F1 Home (Desktop 1440 & Phone 390), F2 Jobs Board (Desktop 1440 & Phone 390) ===
async function buildPart1() {
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  await figma.loadFontAsync({ family: "Inter", style: "Medium" });
  await figma.loadFontAsync({ family: "Inter", style: "Semi Bold" });
  await figma.loadFontAsync({ family: "Inter", style: "Bold" });
  await figma.loadFontAsync({ family: "Inter", style: "Extra Bold" });

  const C = {
    blush: { r: 1, g: 0.894, b: 0.882 },       // #FFE4E1
    coral: { r: 0.949, g: 0.545, b: 0.510 },   // #F28B82
    red:   { r: 0.753, g: 0.149, b: 0.180 },   // #C0262E
    wine:  { r: 0.431, g: 0.059, b: 0.102 },   // #6E0F1A
    ink:   { r: 0.165, g: 0.039, b: 0.051 },   // #2A0A0D
    white: { r: 1, g: 1, b: 1 },               // #FFFFFF
    dark:  { r: 0.039, g: 0.039, b: 0.039 },   // #0A0A0A
  };
  // Builds States Strip (2:2), F1 Home Desktop (2:31), F1 Home Phone (2:281),
  // F2 Jobs Desktop (2:347), F2 Jobs Phone (2:550), and image slots:
  // f1_desktop_hero (2:45), f1_desktop_desk (2:208), f1_mobile_hero (2:288),
  // f1_mobile_desk (2:332), f2_desktop_meeting (2:360).
}

// === CALL 2: F3 Job Detail, F4 Application Confirmation (3 stamp variants + Step 1), F5 Employers, F6 Employer Board ===
async function buildPart2() {
  // Builds F3 Job Detail Desktop (3:2) & Phone (3:50),
  // F4 Confirmation Desktop (3:82) & Phone (3:161),
  // F5 Employers Desktop (3:191) & Phone (3:247),
  // F6 Board Desktop (3:281) & Phone (3:357),
  // and image slots f4_desktop_hero (3:94), f4_mobile_hero (3:168).
}
