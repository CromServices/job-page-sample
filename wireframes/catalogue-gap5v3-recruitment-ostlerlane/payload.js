// Combined use_figma payload for Ostler Lane Recruitment (Cherry Cola v2)
// File Key: zhYedH2BKGioqqMQzI2GL9 | Palette: cherry-cola
// Executed in two frame-creation calls (Part 1: F1-F3 + States Strip; Part 2: F4-F6 + Potential A & B)
// followed by upload_assets for the 3 Production photos and a final imageHash assignment call.

const C = {
  blush: { r: 1, g: 228/255, b: 225/255 },       // #FFE4E1
  lit: { r: 242/255, g: 139/255, b: 130/255 },   // #F28B82
  red: { r: 192/255, g: 38/255, b: 46/255 },     // #C0262E
  wine: { r: 110/255, g: 15/255, b: 26/255 },    // #6E0F1A
  ink: { r: 42/255, g: 10/255, b: 13/255 },      // #2A0A0D
  white: { r: 1, g: 1, b: 1 },                   // #FFFFFF
  dark: { r: 10/255, g: 10/255, b: 10/255 }      // #0A0A0A
};

const FONT_DISP = { family: 'Archivo', style: 'ExtraBold' };
const FONT_DISP_BOLD = { family: 'Archivo', style: 'Bold' };
const FONT_BODY = { family: 'Hanken Grotesk', style: 'Regular' };
const FONT_BODY_BOLD = { family: 'Hanken Grotesk', style: 'Bold' };
const FONT_MONO = { family: 'Martian Mono', style: 'Regular' };

// Image hashes uploaded via upload_assets:
const HERO_HASH = "aab591d2b8491187f5a2c7e65c5bbb088116ebc7"; // images/recruitment-hero.jpg
const DESK_HASH = "e4456f8d23c95a81cbf84ff9084b146dab37c078"; // images/recruitment-desk.jpg
const MEET_HASH = "9fe5d01063c4effeb7d46e7ce605df949b9ff5c3"; // images/recruitment-meeting.jpg

// Frames created on Page 0:1 ("Ostler Lane Recruitment — Cherry Cola v2"):
// - F1 Home — Desktop (1440): 2:2
// - F1 Home — Phone (390): 2:247
// - F2 Jobs Board — Desktop (1440): 2:309
// - F2 Jobs Board — Phone (390): 2:461
// - F3 Job Detail — Desktop (1440): 2:515
// - F3 Job Detail — Phone (390): 2:558
// - Interactive States Strip: 2:582
// - F4 Application Confirmation — Desktop (1440): 3:2
// - F4 Application Confirmation — Phone (390): 3:98
// - F5 Employers — Desktop (1440): 3:128
// - F5 Employers — Phone (390): 3:169
// - F6 Applicant Board — Desktop (1440): 3:180
// - F6 Applicant Board — Phone (390): 3:243
// - Potential: the stamp wall (1440x900): 3:253
// - Potential: employer pipeline (1440x1024): 3:290
