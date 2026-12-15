// Marrow Lane Community Pantry — Watermelon v2 Figma Payload
// Palette: Watermelon (#FFE3E3, #FF8FA3, #FF4D6D, #6FD08C, #1F7A4C) + #FFFFFF + #0A0A0A
// Font: Inter only

const C = {
  blush: '#FFE3E3',
  pink: '#FF8FA3',
  hot: '#FF4D6D',
  mint: '#6FD08C',
  green: '#1F7A4C',
  white: '#FFFFFF',
  ink: '#0A0A0A'
};

function rgb(hex) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.slice(0, 2), 16) / 255,
    g: parseInt(h.slice(2, 4), 16) / 255,
    b: parseInt(h.slice(4, 6), 16) / 255
  };
}

function solid(hex, opacity = 1) {
  return [{ type: 'SOLID', color: rgb(hex), opacity }];
}

function hardShadow() {
  return [{
    type: 'DROP_SHADOW',
    color: { r: 10 / 255, g: 10 / 255, b: 10 / 255, a: 1 },
    offset: { x: 6, y: 6 },
    radius: 0,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];
}

async function run() {
  await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Bold' });
  await figma.loadFontAsync({ family: 'Inter', style: 'Extra Bold' });

  const page = figma.currentPage;
  page.name = 'Marrow Lane Community Pantry — Watermelon v2';

  const frameIds = {};
  const imageSlots = {
    hero: [],
    welcome: [],
    packing: []
  };

  function mkFrame(name, x, y, w, h, bg = C.white) {
    const f = figma.createFrame();
    f.name = name;
    f.x = x;
    f.y = y;
    f.resize(w, h);
    f.fills = solid(bg);
    f.clipsContent = true;
    page.appendChild(f);
    frameIds[name] = f.id;
    return f;
  }

  function mkRect(parent, x, y, w, h, fillHex, opts = {}) {
    const r = figma.createRectangle();
    r.name = opts.name || 'Rect';
    r.x = x;
    r.y = y;
    r.resize(w, h);
    r.fills = fillHex ? solid(fillHex, opts.opacity !== undefined ? opts.opacity : 1) : [];
    if (opts.stroke) {
      r.strokes = solid(opts.stroke);
      r.strokeWeight = opts.strokeWeight || 1;
      if (opts.dash) r.dashPattern = opts.dash;
    }
    if (opts.radius) r.cornerRadius = opts.radius;
    if (opts.shadow) r.effects = hardShadow();
    if (opts.rotation) r.rotation = opts.rotation;
    parent.appendChild(r);
    return r;
  }

  function mkEllipse(parent, x, y, w, h, fillHex, opts = {}) {
    const e = figma.createEllipse();
    e.name = opts.name || 'Circle';
    e.x = x;
    e.y = y;
    e.resize(w, h);
    e.fills = fillHex ? solid(fillHex, opts.opacity !== undefined ? opts.opacity : 1) : [];
    if (opts.stroke) {
      e.strokes = solid(opts.stroke);
      e.strokeWeight = opts.strokeWeight || 1;
    }
    parent.appendChild(e);
    return e;
  }

  function mkText(parent, str, x, y, opts = {}) {
    const t = figma.createText();
    t.name = opts.name || str.slice(0, 28);
    t.fontName = { family: 'Inter', style: opts.weight || 'Regular' };
    t.fontSize = opts.size || 18;
    t.fills = solid(opts.color || C.ink);
    if (opts.lineHeight) t.lineHeight = { value: opts.lineHeight, unit: 'PIXELS' };
    if (opts.letterSpacing !== undefined) t.letterSpacing = { value: opts.letterSpacing, unit: 'PERCENT' };
    if (opts.align) t.textAlignHorizontal = opts.align;
    t.characters = str;
    if (opts.w) {
      t.resize(opts.w, 20);
      t.textAutoResize = 'HEIGHT';
    } else {
      t.textAutoResize = 'WIDTH_AND_HEIGHT';
    }
    t.x = x;
    t.y = y;
    parent.appendChild(t);
    return t;
  }

  function mkImgSlot(parent, slotKey, name, x, y, w, h) {
    const r = mkRect(parent, x, y, w, h, C.green, { name });
    imageSlots[slotKey].push(r.id);
    return r;
  }

  function mkStitch(parent, x, y, w, h, vertical = false) {
    const line = figma.createLine();
    line.name = 'Stitch';
    line.x = x;
    line.y = y;
    line.resize(vertical ? h : w, 0);
    if (vertical) line.rotation = -90;
    line.strokes = solid(C.pink);
    line.strokeWeight = 3;
    line.dashPattern = [12, 10];
    parent.appendChild(line);
    return line;
  }

  function mkTicket(parent, x, y, w, h, fillHex, title, subtitle, titleSize = 40) {
    const g = mkRect(parent, x, y, w, h, fillHex, {
      name: `Ticket: ${title}`,
      stroke: C.ink,
      strokeWeight: 1,
      shadow: true
    });
    mkEllipse(parent, x - 10, y + h / 2 - 10, 20, 20, C.green, {
      name: 'Ticket Notch',
      stroke: C.ink,
      strokeWeight: 1
    });
    mkText(parent, title, x + 28, y + 28, {
      size: titleSize,
      weight: 'Extra Bold',
      color: C.ink,
      letterSpacing: -2,
      w: w - 48
    });
    mkText(parent, subtitle, x + 28, y + 86, {
      size: 18,
      weight: 'Medium',
      color: C.ink,
      lineHeight: 24,
      w: w - 48
    });
    return g;
  }

  function mkNav(parent, w, isMobile = false) {
    const navH = isMobile ? 64 : 80;
    mkRect(parent, 0, 0, w, navH, C.green, { name: 'Nav Bar' });
    if (isMobile) {
      mkText(parent, 'Marrow Lane Community Pantry', 16, 20, {
        size: 15,
        weight: 'Extra Bold',
        color: C.white,
        letterSpacing: -1
      });
      mkRect(parent, w - 52, 14, 36, 36, C.blush, {
        name: 'Theme Toggle',
        radius: 18,
        stroke: C.ink,
        strokeWeight: 1
      });
      mkText(parent, '◐', w - 41, 21, { size: 16, weight: 'Bold', color: C.ink });
    } else {
      mkText(parent, 'Marrow Lane Community Pantry', 80, 26, {
        size: 20,
        weight: 'Extra Bold',
        color: C.white,
        letterSpacing: -1
      });
      const links = ['Get food', 'What to expect', 'Volunteer', 'Give', 'Opening times'];
      let lx = 680;
      for (const lbl of links) {
        const t = mkText(parent, lbl, lx, 29, {
          size: 16,
          weight: 'Semi Bold',
          color: C.white
        });
        lx += t.width + 28;
      }
      mkRect(parent, w - 116, 22, 36, 36, C.blush, {
        name: 'Theme Toggle',
        radius: 18,
        stroke: C.ink,
        strokeWeight: 1
      });
      mkText(parent, '◐', w - 105, 29, { size: 16, weight: 'Bold', color: C.ink });
    }
    return navH;
  }

  function mkFooter(parent, y, w, isMobile = false) {
    const fh = isMobile ? 420 : 360;
    const x0 = isMobile ? 0 : 80;
    const fw = isMobile ? w : 1280;
    mkRect(parent, 0, y, w, fh, C.green, { name: 'Footer Band' });
    if (isMobile) {
      mkText(parent, 'Marrow Lane Community Pantry', 20, y + 36, {
        size: 22,
        weight: 'Extra Bold',
        color: C.white,
        w: w - 40
      });
      mkText(parent, 'Tue 10am–1pm · Wed 5:30–7:30pm\nThu 10am–12pm (Quiet time) · Sat 9am–12:30pm\nMarrow Lane & Station Rd, Australia', 20, y + 80, {
        size: 16,
        color: C.white,
        lineHeight: 24,
        w: w - 40
      });
      mkText(parent, 'Privacy and dignity   ·   Accessibility   ·   Office', 20, y + 188, {
        size: 16,
        weight: 'Semi Bold',
        color: C.blush,
        w: w - 40
      });
      mkStitch(parent, 20, y + 240, w - 40, 0);
      mkText(parent, 'The look and the features can all change to suit you.', 20, y + 264, {
        size: 15,
        color: C.white,
        w: w - 40
      });
    } else {
      mkText(parent, 'Marrow Lane Community Pantry', x0, y + 56, {
        size: 28,
        weight: 'Extra Bold',
        color: C.white,
        letterSpacing: -1
      });
      mkText(parent, 'Open Tuesday 10:00–13:00, Wednesday 17:30–19:30,\nThursday 10:00–12:00 (Quiet time), Saturday 09:00–12:30.\nCorner of Marrow Lane and Station Road, Australia.', x0, y + 108, {
        size: 18,
        color: C.white,
        lineHeight: 28,
        w: 560
      });
      mkText(parent, 'Pages', 820, y + 56, { size: 16, weight: 'Bold', color: C.blush });
      mkText(parent, 'Get food\nWhat to expect\nVolunteer\nGive\nOpening times', 820, y + 92, {
        size: 18,
        color: C.white,
        lineHeight: 30
      });
      mkText(parent, 'Trust & Care', 1080, y + 56, { size: 16, weight: 'Bold', color: C.blush });
      mkText(parent, 'Privacy and dignity\nAccessibility\nAbout & News\nContact\nOffice', 1080, y + 92, {
        size: 18,
        color: C.white,
        lineHeight: 30
      });
      mkStitch(parent, x0, y + 276, fw, 0);
      mkText(parent, 'The look and the features can all change to suit you.', x0, y + 298, {
        size: 16,
        color: C.white
      });
    }
    return y + fh;
  }

  // F1: HOME (DESKTOP 1440 x 3520)
  {
    const f = mkFrame('F1 Home - Desktop', 0, 0, 1440, 3520, C.white);
    mkNav(f, 1440, false);

    mkRect(f, 80, 80, 1280, 760, C.green, { name: 'Hero Green Block' });
    mkRect(f, 480, 80, 320, 760, C.white, { name: 'Hero Light Band', opacity: 0.08 });
    mkImgSlot(f, 'hero', 'Hero Photo (nonprofit-hero)', 680, 80, 680, 760);

    mkText(f, 'Come as\nyou are.', 120, 152, {
      size: 112,
      weight: 'Extra Bold',
      color: C.white,
      lineHeight: 104,
      letterSpacing: -2,
      w: 520
    });
    mkText(f, 'The door is open, the kettle is on, and nobody asks why.', 120, 384, {
      size: 24,
      weight: 'Medium',
      color: C.white,
      lineHeight: 32,
      w: 500
    });

    mkTicket(f, 120, 484, 320, 160, C.hot, 'Get food', 'Pick a session or just turn up');
    mkTicket(f, 464, 484, 316, 160, C.mint, 'Help out', 'Sign up for a shift in a minute');

    mkRect(f, 0, 840, 1440, 320, C.ink, { name: 'Sessions Chalkboard' });
    mkText(f, 'THIS WEEK\'S SESSIONS', 80, 872, {
      size: 16,
      weight: 'Bold',
      color: C.white,
      letterSpacing: 4
    });
    const sessions = [
      { day: 'Tuesday', time: '10:00 – 13:00', status: 'Plenty of space', type: 'plenty' },
      { day: 'Wednesday', time: '17:30 – 19:30', status: 'A few spots left', type: 'few' },
      { day: 'Thursday', time: '10:00 – 12:00 · Quiet', status: 'Plenty of space', type: 'plenty' },
      { day: 'Saturday', time: '09:00 – 12:30', status: 'Session full', type: 'full' }
    ];
    sessions.forEach((s, i) => {
      const sx = 80 + i * 328;
      const sy = 920;
      if (s.type === 'plenty') {
        mkRect(f, sx, sy, 296, 200, C.ink, { stroke: C.mint, strokeWeight: 3 });
        mkText(f, s.day, sx + 24, sy + 28, { size: 32, weight: 'Extra Bold', color: C.white, w: 248 });
        mkText(f, s.time, sx + 24, sy + 78, { size: 18, color: C.white, w: 248 });
        mkText(f, s.status, sx + 24, sy + 144, { size: 16, weight: 'Bold', color: C.mint });
      } else if (s.type === 'few') {
        mkRect(f, sx, sy, 296, 200, C.pink, { stroke: C.ink, strokeWeight: 1 });
        mkText(f, s.day, sx + 24, sy + 28, { size: 32, weight: 'Extra Bold', color: C.ink, w: 248 });
        mkText(f, s.time, sx + 24, sy + 78, { size: 18, color: C.ink, w: 248 });
        mkText(f, s.status, sx + 24, sy + 144, { size: 16, weight: 'Bold', color: C.ink });
      } else {
        mkRect(f, sx, sy, 296, 200, C.ink, { stroke: C.white, strokeWeight: 2 });
        mkText(f, s.day, sx + 24, sy + 28, { size: 32, weight: 'Extra Bold', color: C.white, w: 248 });
        mkText(f, s.time, sx + 24, sy + 78, { size: 18, color: C.white, w: 248 });
        mkText(f, s.status, sx + 24, sy + 144, { size: 16, weight: 'Bold', color: C.white });
      }
    });

    mkRect(f, 0, 1160, 1440, 640, C.green, { name: 'Four Plain Steps Band' });
    mkText(f, 'A first visit in four plain steps', 80, 1216, {
      size: 56,
      weight: 'Extra Bold',
      color: C.white,
      letterSpacing: -2
    });
    mkStitch(f, 80, 1340, 1280, 0);
    const steps = [
      { n: '1', t: 'Walk right in', b: 'No form at the door and no reason asked.' },
      { n: '2', t: 'Grab a cuppa', b: 'The kettle is on while you catch your breath.' },
      { n: '3', t: 'Pick what fits', b: 'Choose the groceries and produce you actually eat.' },
      { n: '4', t: 'Pack and head off', b: 'Paper bags and crates are ready at the bench.' }
    ];
    steps.forEach((st, i) => {
      const sx = 80 + i * 320;
      const sy = 1320 + i * 48;
      mkText(f, st.n, sx, sy, { size: 160, weight: 'Extra Bold', color: C.blush, lineHeight: 160 });
      mkText(f, st.t, sx, sy + 168, { size: 28, weight: 'Bold', color: C.white, w: 280 });
      mkText(f, st.b, sx, sy + 208, { size: 18, color: C.white, lineHeight: 26, w: 280 });
    });

    mkText(f, 'What we need most this week', 80, 1872, {
      size: 56,
      weight: 'Extra Bold',
      color: C.ink,
      letterSpacing: -2
    });
    const needs = [
      { label: 'Tinned tomatoes & soup', state: 'Low — shelves are nearly bare', fill: C.hot, pct: 0.24 },
      { label: 'Long-life milk & rolled oats', state: 'Getting there — a few crates left', fill: C.mint, pct: 0.58 },
      { label: 'Dried pasta & rice', state: 'Full — enough for this week', fill: C.green, pct: 0.92 }
    ];
    needs.forEach((n, i) => {
      const ny = 1972 + i * 116;
      mkRect(f, 80, ny, 1280, 96, C.blush, { stroke: C.ink, strokeWeight: 1 });
      mkRect(f, 80, ny, Math.round(1280 * n.pct), 96, n.fill);
      const txtColor = n.fill === C.green ? C.white : C.ink;
      mkText(f, n.label, 112, ny + 22, { size: 24, weight: 'Bold', color: txtColor });
      mkText(f, n.state, 112, ny + 54, { size: 18, color: txtColor });
    });

    mkText(f, 'Run by neighbours, stocked by the street, open to anyone.', 80, 2380, {
      size: 48,
      weight: 'Extra Bold',
      color: C.green,
      lineHeight: 54,
      letterSpacing: -2,
      w: 440
    });
    mkText(f, 'Marrow Lane Community Pantry is run entirely by local volunteers who sort crates, brew tea, and keep the shelves steady four days a week.\n\nGroceries come from neighbourhood food drives, local growers, and households dropping off spare tins on their way past.\n\nEverything is free, and you never need a referral, ID card, or explanation.', 560, 2388, {
      size: 18,
      color: C.ink,
      lineHeight: 28,
      w: 420
    });
    mkImgSlot(f, 'packing', 'How Pantry Runs Photo (nonprofit-packing)', 1020, 2340, 420, 560);

    mkText(f, 'Latest notes from the hall', 80, 2760, {
      size: 40,
      weight: 'Extra Bold',
      color: C.ink,
      letterSpacing: -2
    });
    const news = [
      { tab: 'QUIET SESSION', title: 'Thursday mornings stay calm and unhurried', body: 'Lower lights, no background music, and plenty of seating near the door.' },
      { tab: 'PANTRY NEEDS', title: 'Tinned tomatoes and soup are running low', body: 'Drop-offs welcome Tuesday through Saturday whenever the hall is open.' },
      { tab: 'LOCAL GROWERS', title: 'Fresh autumn oranges arrived this morning', body: 'Crates from regional orchards are set out on the front welcome table.' }
    ];
    news.forEach((nw, i) => {
      const nx = 80 + i * 312;
      const ny = 2828;
      mkRect(f, nx, ny, 288, 240, C.white, { stroke: C.ink, strokeWeight: 1, shadow: true });
      mkRect(f, nx, ny, 288, 40, C.hot, { stroke: C.ink, strokeWeight: 1 });
      mkText(f, nw.tab, nx + 16, ny + 11, { size: 14, weight: 'Bold', color: C.ink, letterSpacing: 2 });
      mkText(f, nw.title, nx + 20, ny + 60, { size: 20, weight: 'Bold', color: C.ink, lineHeight: 26, w: 248 });
      mkText(f, nw.body, nx + 20, ny + 128, { size: 16, color: C.ink, lineHeight: 24, w: 248 });
    });

    mkFooter(f, 3160, 1440, false);
  }

  // F1: HOME (PHONE 390 x 3460)
  {
    const f = mkFrame('F1 Home - Phone', 0, 3680, 390, 3460, C.white);
    mkNav(f, 390, true);

    mkRect(f, 0, 64, 390, 820, C.green, { name: 'Hero Green Block' });
    mkText(f, 'Come as\nyou are.', 20, 96, {
      size: 52,
      weight: 'Extra Bold',
      color: C.white,
      lineHeight: 52,
      letterSpacing: -2,
      w: 350
    });
    mkText(f, 'The door is open, the kettle is on, and nobody asks why.', 20, 216, {
      size: 18,
      weight: 'Medium',
      color: C.white,
      lineHeight: 26,
      w: 350
    });
    mkTicket(f, 20, 296, 350, 124, C.hot, 'Get food', 'Pick a session or just turn up', 32);
    mkTicket(f, 20, 440, 350, 124, C.mint, 'Help out', 'Sign up for a shift in a minute', 32);
    mkImgSlot(f, 'hero', 'Hero Photo Mobile (nonprofit-hero)', 0, 584, 390, 300);

    mkRect(f, 0, 884, 390, 560, C.ink, { name: 'Sessions Chalkboard' });
    mkText(f, 'THIS WEEK\'S SESSIONS', 20, 916, { size: 15, weight: 'Bold', color: C.white, letterSpacing: 3 });
    const msess = [
      { d: 'Tuesday · 10:00–13:00', s: 'Plenty of space', c: C.mint, fill: C.ink, tc: C.white },
      { d: 'Wednesday · 17:30–19:30', s: 'A few spots left', c: C.ink, fill: C.pink, tc: C.ink },
      { d: 'Thursday · 10:00–12:00 Quiet', s: 'Plenty of space', c: C.mint, fill: C.ink, tc: C.white },
      { d: 'Saturday · 09:00–12:30', s: 'Session full', c: C.white, fill: C.ink, tc: C.white }
    ];
    msess.forEach((s, i) => {
      const sy = 956 + i * 114;
      mkRect(f, 20, sy, 350, 96, s.fill, { stroke: s.c, strokeWeight: 2 });
      mkText(f, s.d, 36, sy + 18, { size: 20, weight: 'Bold', color: s.tc, w: 318 });
      mkText(f, s.s, 36, sy + 52, { size: 16, weight: 'Semi Bold', color: s.fill === C.pink ? C.ink : s.c });
    });

    mkRect(f, 0, 1444, 390, 620, C.green, { name: 'Steps Band' });
    mkText(f, 'A first visit in four plain steps', 20, 1480, { size: 36, weight: 'Extra Bold', color: C.white, lineHeight: 40, w: 350 });
    mkStitch(f, 36, 1584, 0, 440, true);
    const msteps = [
      ['1', 'Walk right in', 'No form at the door and no reason asked.'],
      ['2', 'Grab a cuppa', 'The kettle is on while you catch your breath.'],
      ['3', 'Pick what fits', 'Choose the groceries you actually eat.'],
      ['4', 'Pack and head off', 'Bags and crates are ready at the bench.']
    ];
    msteps.forEach((st, i) => {
      const sy = 1584 + i * 112;
      mkText(f, st[0], 56, sy, { size: 48, weight: 'Extra Bold', color: C.blush });
      mkText(f, st[1], 108, sy + 4, { size: 22, weight: 'Bold', color: C.white, w: 260 });
      mkText(f, st[2], 108, sy + 36, { size: 17, color: C.white, lineHeight: 24, w: 260 });
    });

    mkText(f, 'What we need most', 20, 2104, { size: 36, weight: 'Extra Bold', color: C.ink, w: 350 });
    const mneeds = [
      ['Tinned tomatoes & soup', 'Low — nearly bare', C.hot, 0.25],
      ['Long-life milk & oats', 'Getting there', C.mint, 0.58],
      ['Dried pasta & rice', 'Full for this week', C.green, 0.90]
    ];
    mneeds.forEach((n, i) => {
      const ny = 2168 + i * 100;
      mkRect(f, 20, ny, 350, 84, C.blush, { stroke: C.ink, strokeWeight: 1 });
      mkRect(f, 20, ny, Math.round(350 * n[3]), 84, n[2]);
      const tc = n[2] === C.green ? C.white : C.ink;
      mkText(f, n[0], 36, ny + 16, { size: 18, weight: 'Bold', color: tc });
      mkText(f, n[1], 36, ny + 44, { size: 15, color: tc });
    });

    mkImgSlot(f, 'packing', 'Packing Photo Mobile (nonprofit-packing)', 0, 2500, 390, 280);
    mkText(f, 'Run by neighbours, stocked by the street, open to anyone.', 20, 2808, {
      size: 28,
      weight: 'Extra Bold',
      color: C.green,
      lineHeight: 34,
      w: 350
    });
    mkText(f, 'Everything is free, and you never need a referral, ID card, or explanation.', 20, 2924, {
      size: 17,
      color: C.ink,
      lineHeight: 26,
      w: 350
    });

    mkFooter(f, 3040, 390, true);
  }

  // F2: GET FOOD (DESKTOP 1440 x 1720)
  {
    const f = mkFrame('F2 Get food - Desktop', 1560, 0, 1440, 1720, C.white);
    mkNav(f, 1440, false);

    mkRect(f, 80, 80, 1280, 280, C.green, { name: 'Header Band' });
    mkText(f, 'Plan your visit', 120, 136, { size: 88, weight: 'Extra Bold', color: C.white, letterSpacing: -2 });
    mkText(f, 'No ID. No proof. No reason asked.', 120, 252, { size: 24, weight: 'Medium', color: C.white });

    mkText(f, '1. Choose a session', 80, 412, { size: 24, weight: 'Bold', color: C.ink });
    const chips = [
      { d: 'Tue', t: '10am–1pm', sel: true },
      { d: 'Wed', t: '5:30–7:30', sel: false },
      { d: 'Thu', t: 'Quiet 10am', sel: false },
      { d: 'Sat', t: 'Full', sel: false }
    ];
    chips.forEach((c, i) => {
      const cx = 80 + i * 144;
      mkRect(f, cx, 456, 120, 96, c.sel ? C.mint : C.white, {
        stroke: c.sel ? C.ink : C.green,
        strokeWeight: 2,
        shadow: c.sel
      });
      mkText(f, c.d, cx + 16, 474, { size: 22, weight: 'Extra Bold', color: C.ink });
      mkText(f, c.t, cx + 16, 508, { size: 15, color: C.ink });
    });

    mkText(f, '2. Household size & dietary needs', 80, 592, { size: 24, weight: 'Bold', color: C.ink });
    mkRect(f, 80, 636, 200, 52, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, '−     2 people     +', 106, 650, { size: 18, weight: 'Bold', color: C.ink });

    const diet = ['Vegetarian', 'Halal', 'Gluten-free', 'No nuts', 'Baby items', 'Pet food'];
    diet.forEach((d, i) => {
      const dx = 80 + (i % 3) * 184;
      const dy = 712 + Math.floor(i / 3) * 56;
      const sel = i === 0 || i === 3;
      mkRect(f, dx, dy, 168, 44, sel ? C.mint : C.white, { stroke: C.green, strokeWeight: 2, radius: 6 });
      mkText(f, d, dx + 18, dy + 11, { size: 16, weight: 'Semi Bold', color: C.ink });
    });

    mkText(f, '3. Language & first name (optional)', 80, 848, { size: 24, weight: 'Bold', color: C.ink });
    const langs = ['English', 'Mandarin', 'Arabic', 'Vietnamese'];
    langs.forEach((l, i) => {
      const lx = 80 + i * 140;
      const sel = i === 0;
      mkRect(f, lx, 892, 128, 44, sel ? C.mint : C.white, { stroke: C.green, strokeWeight: 2, radius: 6 });
      mkText(f, l, lx + 18, 903, { size: 16, weight: 'Semi Bold', color: C.ink });
    });

    mkRect(f, 80, 960, 560, 56, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Sam', 100, 976, { size: 18, weight: 'Medium', color: C.ink });

    mkRect(f, 840, 420, 480, 340, C.blush, {
      name: 'Visit Card (Done)',
      stroke: C.ink,
      strokeWeight: 1,
      shadow: true
    });
    mkEllipse(f, 830, 580, 20, 20, C.white, { stroke: C.ink, strokeWeight: 1 });
    mkText(f, 'VISIT CARD · MARROW LANE', 876, 448, { size: 14, weight: 'Bold', color: C.ink, letterSpacing: 3 });
    mkText(f, 'TUE-10-A7K', 876, 484, { size: 40, weight: 'Extra Bold', color: C.ink, letterSpacing: -2 });
    mkRect(f, 876, 540, 408, 4, C.green);
    mkText(f, 'Tuesday 10:00 – 13:00  ·  2 people\nVegetarian, No nuts  ·  English  ·  Sam', 876, 564, {
      size: 18,
      weight: 'Medium',
      color: C.ink,
      lineHeight: 28,
      w: 408
    });
    mkText(f, 'You can also just turn up.', 876, 710, { size: 18, weight: 'Bold', color: C.green });

    mkRect(f, 840, 788, 228, 56, C.hot, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Save to phone', 886, 804, { size: 18, weight: 'Bold', color: C.ink });
    mkRect(f, 1092, 788, 228, 56, C.mint, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Print card', 1160, 804, { size: 18, weight: 'Bold', color: C.ink });

    mkRect(f, 840, 888, 228, 132, C.blush, { stroke: C.pink, strokeWeight: 2, dash: [8, 6] });
    mkText(f, 'State 1: Empty\nYour card builds here as you choose.', 860, 912, { size: 15, color: C.ink, lineHeight: 22, w: 188 });

    mkRect(f, 1092, 888, 228, 132, C.blush, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'State 2: Filling\nChalk lines draw in as you tap.', 1112, 912, { size: 15, color: C.ink, lineHeight: 22, w: 188 });

    mkFooter(f, 1360, 1440, false);
  }

  // F2: GET FOOD (PHONE 390 x 1560)
  {
    const f = mkFrame('F2 Get food - Phone', 1560, 3680, 390, 1560, C.white);
    mkNav(f, 390, true);
    mkRect(f, 0, 64, 390, 200, C.green);
    mkText(f, 'Plan your visit', 20, 96, { size: 44, weight: 'Extra Bold', color: C.white, letterSpacing: -2 });
    mkText(f, 'No ID. No proof. No reason asked.', 20, 160, { size: 18, color: C.white, w: 350 });

    mkText(f, '1. Choose a session', 20, 296, { size: 20, weight: 'Bold', color: C.ink });
    mkRect(f, 20, 336, 168, 84, C.mint, { stroke: C.ink, strokeWeight: 2, shadow: true });
    mkText(f, 'Tue · 10am–1pm', 34, 364, { size: 16, weight: 'Bold', color: C.ink });
    mkRect(f, 202, 336, 168, 84, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Wed · 5:30–7:30', 216, 364, { size: 16, weight: 'Bold', color: C.ink });

    mkText(f, '2. Household & dietary', 20, 452, { size: 20, weight: 'Bold', color: C.ink });
    mkRect(f, 20, 492, 350, 48, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, '−     2 people     +', 96, 504, { size: 18, weight: 'Bold', color: C.ink });

    mkRect(f, 20, 560, 168, 44, C.mint, { stroke: C.green, strokeWeight: 2, radius: 6 });
    mkText(f, 'Vegetarian', 48, 572, { size: 16, weight: 'Semi Bold', color: C.ink });
    mkRect(f, 202, 560, 168, 44, C.white, { stroke: C.green, strokeWeight: 2, radius: 6 });
    mkText(f, 'Halal', 266, 572, { size: 16, weight: 'Semi Bold', color: C.ink });

    mkRect(f, 20, 648, 350, 260, C.blush, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'TUE-10-A7K', 40, 676, { size: 32, weight: 'Extra Bold', color: C.ink });
    mkRect(f, 40, 724, 310, 4, C.green);
    mkText(f, 'Tuesday 10:00 · 2 people\nVegetarian · English\nYou can also just turn up.', 40, 744, {
      size: 16,
      color: C.ink,
      lineHeight: 26,
      w: 310
    });

    mkRect(f, 0, 948, 390, 72, C.green, { name: 'Sticky Summary Bar' });
    mkText(f, 'Card ready: TUE-10-A7K', 20, 972, { size: 18, weight: 'Bold', color: C.white });
    mkRect(f, 268, 962, 102, 44, C.hot, { stroke: C.ink, strokeWeight: 1 });
    mkText(f, 'Open', 296, 974, { size: 16, weight: 'Bold', color: C.ink });

    mkFooter(f, 1140, 390, true);
  }

  // F3: WHAT TO EXPECT (DESKTOP 1440 x 2960)
  {
    const f = mkFrame('F3 What to expect - Desktop', 3120, 0, 1440, 2960, C.white);
    mkNav(f, 1440, false);

    mkRect(f, 80, 80, 1280, 480, C.green, { name: 'Header Band' });
    mkImgSlot(f, 'welcome', 'Welcome Header Photo (nonprofit-welcome)', 600, 132, 760, 428);
    mkRect(f, 80, 80, 580, 480, C.green, { name: 'Green Overlap Cut' });
    mkText(f, 'What to\nexpect', 120, 168, { size: 88, weight: 'Extra Bold', color: C.white, lineHeight: 88, letterSpacing: -2 });
    mkText(f, 'Every step from the street to the bench.', 120, 384, { size: 22, color: C.white, w: 460 });

    const walk = [
      ['1', 'Where to park', 'Free street parking right outside the hall, with two level bays by the ramp.'],
      ['2', 'The door', 'The main timber door stands open during every session. Walk straight in.'],
      ['3', 'The greeting', 'A volunteer says hello and points to the kettle. Nobody asks for ID or a story.'],
      ['4', 'How choosing works', 'Take a basket and pick the tins, bread, and fresh produce your household uses.'],
      ['5', 'What to bring', 'Nothing is required. Bring reusable bags if you have them, or use our paper ones.'],
      ['6', 'How long it takes', 'Most visits take ten to fifteen minutes, or stay longer for a cuppa.']
    ];
    walk.forEach((w, i) => {
      const ry = 600 + i * 276;
      const even = i % 2 === 0;
      mkRect(f, even ? 80 : 760, ry, 600, 240, C.green, { name: `Step Slab ${w[0]}` });
      mkText(f, w[0], even ? 120 : 800, ry + 32, { size: 140, weight: 'Extra Bold', color: C.blush });
      mkText(f, w[1], even ? 740 : 80, ry + 48, { size: 32, weight: 'Bold', color: C.ink });
      mkText(f, w[2], even ? 740 : 80, ry + 96, { size: 18, color: C.ink, lineHeight: 28, w: 580 });
    });

    mkRect(f, 80, 2292, 620, 220, C.blush, { stroke: C.ink, strokeWeight: 1 });
    mkText(f, 'Access notes', 112, 2324, { size: 28, weight: 'Bold', color: C.ink });
    mkText(f, 'Step-free ramp at the front door, wide aisles between shelves, and an accessible toilet inside the hall.', 112, 2372, {
      size: 18, color: C.ink, lineHeight: 28, w: 556
    });

    mkRect(f, 740, 2292, 620, 220, C.mint, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Thursday Quiet Time (10:00 – 12:00)', 772, 2324, { size: 28, weight: 'Bold', color: C.ink });
    mkText(f, 'Dimmer lighting, no music, and extra seating if you prefer a calmer room.', 772, 2372, {
      size: 18, color: C.ink, lineHeight: 28, w: 556
    });

    mkFooter(f, 2600, 1440, false);
  }

  // F3: WHAT TO EXPECT (PHONE 390 x 1920)
  {
    const f = mkFrame('F3 What to expect - Phone', 3120, 3680, 390, 1920, C.white);
    mkNav(f, 390, true);
    mkRect(f, 0, 64, 390, 200, C.green);
    mkText(f, 'What to expect', 20, 96, { size: 44, weight: 'Extra Bold', color: C.white });
    mkImgSlot(f, 'welcome', 'Welcome Photo Mobile (nonprofit-welcome)', 0, 264, 390, 220);

    const mwalk = [
      ['1', 'Where to park', 'Free street parking and two level bays by the ramp.'],
      ['2', 'The door', 'Main door stands open during every session.'],
      ['3', 'The greeting', 'A volunteer says hello. No ID or story asked.'],
      ['4', 'How choosing works', 'Pick the tins and produce your household uses.'],
      ['5', 'What to bring', 'Nothing required; paper bags are ready.'],
      ['6', 'How long', 'Around 10 to 15 minutes, or stay for tea.']
    ];
    mwalk.forEach((w, i) => {
      const sy = 516 + i * 116;
      mkRect(f, 20, sy, 64, 64, C.green);
      mkText(f, w[0], 42, sy + 12, { size: 32, weight: 'Extra Bold', color: C.blush });
      mkText(f, w[1], 100, sy, { size: 20, weight: 'Bold', color: C.ink });
      mkText(f, w[2], 100, sy + 28, { size: 16, color: C.ink, lineHeight: 22, w: 270 });
    });

    mkRect(f, 20, 1240, 350, 180, C.mint, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Thursday Quiet Time', 40, 1264, { size: 22, weight: 'Bold', color: C.ink });
    mkText(f, '10:00–12:00 with dimmer lighting, no music, and extra seating.', 40, 1304, { size: 17, color: C.ink, lineHeight: 24, w: 310 });

    mkFooter(f, 1500, 390, true);
  }

  // F4: VOLUNTEER (DESKTOP 1440 x 2160)
  {
    const f = mkFrame('F4 Volunteer - Desktop', 4680, 0, 1440, 2160, C.white);
    mkNav(f, 1440, false);

    mkRect(f, 80, 80, 1280, 280, C.green);
    mkText(f, 'Help out at the pantry', 120, 136, { size: 72, weight: 'Extra Bold', color: C.white, letterSpacing: -2 });
    mkText(f, 'Six practical roles. Pick a shift in a minute.', 120, 240, { size: 24, color: C.white });

    const roles = [
      ['Sorting & stocking', 'Unpack crates and rotate tins on the shelves.', C.hot],
      ['Front desk & welcome', 'Put the kettle on and greet visitors at the door.', C.mint],
      ['Driving & pick-ups', 'Collect produce crates from local suppliers.', C.blush],
      ['Packing', 'Weigh produce and pack paper bags for sessions.', C.hot],
      ['Weekend market stall', 'Run the Saturday morning stall outside the hall.', C.mint],
      ['Kitchen help', 'Prep tea, coffee, and simple toasties.', C.blush]
    ];
    roles.forEach((r, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const rx = 80 + col * 404;
      const ry = 416 + row * 244;
      mkRect(f, rx, ry, 380, 220, r[2], { stroke: C.ink, strokeWeight: 1, shadow: true });
      mkText(f, r[0], rx + 24, ry + 28, { size: 26, weight: 'Extra Bold', color: C.ink, w: 332 });
      mkText(f, r[1], rx + 24, ry + 84, { size: 18, color: C.ink, lineHeight: 26, w: 332 });
    });

    mkImgSlot(f, 'packing', 'Volunteer Packing Photo (nonprofit-packing)', 940, 460, 420, 560);

    mkRect(f, 80, 1180, 1280, 320, C.ink);
    mkRect(f, 80, 1180, 1280, 56, C.green);
    mkText(f, 'THIS WEEK\'S SHIFT ROSTER (CHALK TICKS = SPOTS OPEN)', 108, 1198, {
      size: 16, weight: 'Bold', color: C.white, letterSpacing: 2
    });
    const days = ['Tuesday', 'Wednesday', 'Thursday', 'Saturday'];
    days.forEach((d, i) => {
      const dx = 108 + i * 310;
      mkText(f, d, dx, 1264, { size: 22, weight: 'Bold', color: C.white });
      mkText(f, 'Sorting   ✓ ✓\nFront desk   ✓\nPacking   ✓ ✓ ✓', dx, 1308, {
        size: 18, color: C.mint, lineHeight: 36
      });
    });

    mkRect(f, 80, 1540, 1280, 210, C.blush, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Put your name down', 112, 1568, { size: 28, weight: 'Bold', color: C.ink });
    mkRect(f, 112, 1624, 340, 52, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'First name', 128, 1639, { size: 17, color: C.ink });
    mkRect(f, 476, 1624, 340, 52, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Email or contact', 492, 1639, { size: 17, color: C.ink });
    mkRect(f, 840, 1624, 220, 52, C.mint, { stroke: C.ink, strokeWeight: 1 });
    mkText(f, 'This week', 898, 1639, { size: 17, weight: 'Bold', color: C.ink });
    mkRect(f, 1084, 1624, 240, 52, C.hot, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Book shift', 1152, 1639, { size: 18, weight: 'Bold', color: C.ink });

    mkFooter(f, 1800, 1440, false);
  }

  // F4: VOLUNTEER (PHONE 390 x 1760)
  {
    const f = mkFrame('F4 Volunteer - Phone', 4680, 3680, 390, 1760, C.white);
    mkNav(f, 390, true);
    mkRect(f, 0, 64, 390, 180, C.green);
    mkText(f, 'Help out', 20, 96, { size: 44, weight: 'Extra Bold', color: C.white });
    mkText(f, 'Six practical roles at the hall.', 20, 156, { size: 18, color: C.white });

    const mroles = [
      ['Sorting & stocking', C.hot],
      ['Front desk & welcome', C.mint],
      ['Driving & pick-ups', C.blush],
      ['Packing', C.hot]
    ];
    mroles.forEach((r, i) => {
      const ry = 276 + i * 108;
      mkRect(f, 20, ry, 350, 88, r[1], { stroke: C.ink, strokeWeight: 1, shadow: true });
      mkText(f, r[0], 40, ry + 28, { size: 22, weight: 'Bold', color: C.ink });
    });

    mkRect(f, 20, 736, 350, 220, C.ink);
    mkRect(f, 20, 736, 350, 48, C.green);
    mkText(f, 'TUESDAY ROSTER', 36, 750, { size: 16, weight: 'Bold', color: C.white });
    mkText(f, 'Sorting   ✓ ✓\nFront desk   ✓\nPacking   ✓ ✓ ✓', 36, 808, { size: 18, color: C.mint, lineHeight: 36 });

    mkRect(f, 20, 988, 350, 260, C.blush, { stroke: C.ink, strokeWeight: 1 });
    mkText(f, 'Put your name down', 36, 1012, { size: 22, weight: 'Bold', color: C.ink });
    mkRect(f, 36, 1060, 318, 48, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'First name', 52, 1074, { size: 16, color: C.ink });
    mkRect(f, 36, 1128, 318, 48, C.hot, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Book shift', 148, 1142, { size: 17, weight: 'Bold', color: C.ink });

    mkFooter(f, 1340, 390, true);
  }

  // F5: GIVE (DESKTOP 1440 x 1880)
  {
    const f = mkFrame('F5 Give - Desktop', 6240, 0, 1440, 1880, C.white);
    mkNav(f, 1440, false);

    mkRect(f, 80, 80, 1280, 280, C.green);
    mkText(f, 'Give goods or funds', 120, 136, { size: 72, weight: 'Extra Bold', color: C.white, letterSpacing: -2 });
    mkText(f, 'Every tin and every dollar goes straight to the shelves.', 120, 240, { size: 24, color: C.white });

    mkRect(f, 80, 400, 240, 64, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Money', 166, 420, { size: 20, weight: 'Bold', color: C.ink });
    mkRect(f, 344, 400, 240, 64, C.hot, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Goods (Active)', 390, 420, { size: 20, weight: 'Bold', color: C.ink });
    mkRect(f, 608, 400, 280, 64, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Host a food drive', 658, 420, { size: 20, weight: 'Bold', color: C.ink });

    mkRect(f, 80, 496, 1280, 8, C.green);
    mkImgSlot(f, 'welcome', 'Give Goods Letterbox (nonprofit-welcome)', 80, 504, 1280, 360);

    mkText(f, 'What we need at drop-off', 80, 904, { size: 32, weight: 'Bold', color: C.ink });
    const gneeds = [
      ['Tinned tomatoes, soup & beans', 'Low', C.hot, 0.25],
      ['Long-life milk & oats', 'Getting there', C.mint, 0.58],
      ['Pasta, rice & flour', 'Full', C.green, 0.90]
    ];
    gneeds.forEach((n, i) => {
      const ny = 960 + i * 76;
      mkRect(f, 80, ny, 1280, 60, C.blush, { stroke: C.ink, strokeWeight: 1 });
      mkRect(f, 80, ny, Math.round(1280 * n[3]), 60, n[2]);
      const tc = n[2] === C.green ? C.white : C.ink;
      mkText(f, `${n[0]} — ${n[1]}`, 108, ny + 18, { size: 18, weight: 'Bold', color: tc });
    });

    mkRect(f, 80, 1220, 1280, 240, C.blush, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Money tab: choose your own amount', 112, 1248, { size: 26, weight: 'Bold', color: C.ink });
    mkRect(f, 112, 1304, 140, 48, C.mint, { stroke: C.ink, strokeWeight: 1 });
    mkText(f, 'Once', 156, 1317, { size: 17, weight: 'Bold', color: C.ink });
    mkRect(f, 268, 1304, 140, 48, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Monthly', 300, 1317, { size: 17, weight: 'Bold', color: C.ink });
    mkRect(f, 440, 1304, 340, 48, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Enter any amount', 460, 1317, { size: 17, color: C.ink });
    mkRect(f, 804, 1304, 240, 48, C.hot, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Continue', 882, 1317, { size: 18, weight: 'Bold', color: C.ink });

    mkFooter(f, 1520, 1440, false);
  }

  // F5: GIVE (PHONE 390 x 1560)
  {
    const f = mkFrame('F5 Give - Phone', 6240, 3680, 390, 1560, C.white);
    mkNav(f, 390, true);
    mkRect(f, 0, 64, 390, 180, C.green);
    mkText(f, 'Give goods or funds', 20, 96, { size: 36, weight: 'Extra Bold', color: C.white });

    mkRect(f, 20, 272, 110, 44, C.hot, { stroke: C.ink, strokeWeight: 1 });
    mkText(f, 'Goods', 46, 284, { size: 16, weight: 'Bold', color: C.ink });
    mkRect(f, 140, 272, 110, 44, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Money', 166, 284, { size: 16, weight: 'Bold', color: C.ink });

    mkImgSlot(f, 'welcome', 'Give Photo Mobile (nonprofit-welcome)', 0, 340, 390, 200);
    mkText(f, 'Drop-off needs', 20, 572, { size: 24, weight: 'Bold', color: C.ink });
    mkRect(f, 20, 616, 350, 64, C.blush, { stroke: C.ink, strokeWeight: 1 });
    mkRect(f, 20, 616, 96, 64, C.hot);
    mkText(f, 'Tinned tomatoes — Low', 36, 636, { size: 17, weight: 'Bold', color: C.ink });

    mkRect(f, 20, 720, 350, 220, C.blush, { stroke: C.ink, strokeWeight: 1 });
    mkText(f, 'Give funds (any amount)', 36, 744, { size: 20, weight: 'Bold', color: C.ink });
    mkRect(f, 36, 792, 318, 48, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Enter any amount', 52, 806, { size: 16, color: C.ink });
    mkRect(f, 36, 860, 318, 48, C.hot, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Continue', 152, 874, { size: 17, weight: 'Bold', color: C.ink });

    mkFooter(f, 1140, 390, true);
  }

  // F6: OPENING TIMES (DESKTOP 1440 x 1760)
  {
    const f = mkFrame('F6 Opening times - Desktop', 7800, 0, 1440, 1760, C.white);
    mkNav(f, 1440, false);

    mkRect(f, 80, 80, 1280, 280, C.green);
    mkText(f, 'When and where', 120, 136, { size: 88, weight: 'Extra Bold', color: C.white, letterSpacing: -2 });
    mkText(f, 'Corner of Marrow Lane and Station Road, Australia.', 120, 252, { size: 24, color: C.white });

    const oslabs = [
      ['Tuesday', '10:00 – 13:00', 'Open pantry', C.blush],
      ['Wednesday', '17:30 – 19:30', 'Evening pantry', C.blush],
      ['Thursday', '10:00 – 12:00', 'Quiet time session', C.mint],
      ['Saturday', '09:00 – 12:30', 'Weekend pantry', C.blush]
    ];
    oslabs.forEach((s, i) => {
      const sx = 80 + i * 328;
      mkRect(f, sx, 408, 296, 180, s[3], { stroke: C.ink, strokeWeight: 1, shadow: true });
      mkText(f, s[0], sx + 24, 432, { size: 28, weight: 'Extra Bold', color: C.ink });
      mkText(f, s[1], sx + 24, 476, { size: 20, weight: 'Bold', color: C.ink });
      mkText(f, s[2], sx + 24, 524, { size: 16, color: C.ink });
    });

    mkText(f, 'Hall entrance plan', 80, 640, { size: 32, weight: 'Bold', color: C.ink });
    mkRect(f, 80, 696, 720, 420, C.white, { stroke: C.green, strokeWeight: 4 });
    mkRect(f, 120, 740, 220, 80, C.blush, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Welcome table & kettle', 140, 768, { size: 16, weight: 'Bold', color: C.ink });
    mkRect(f, 440, 740, 300, 140, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Pantry shelves & produce crates', 476, 796, { size: 16, weight: 'Bold', color: C.ink });
    mkRect(f, 120, 980, 200, 80, C.mint, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Step-free ramp', 152, 1008, { size: 16, weight: 'Bold', color: C.ink });
    mkRect(f, 200, 1096, 80, 20, C.hot);
    mkText(f, '↑ OPEN DOOR', 184, 1064, { size: 16, weight: 'Bold', color: C.hot });

    mkText(f, 'Getting here', 860, 696, { size: 28, weight: 'Bold', color: C.ink });
    mkText(f, 'Five minutes on foot from Station Road bus stop. Level footpath from street parking to the front ramp.', 860, 744, {
      size: 18, color: C.ink, lineHeight: 28, w: 460
    });
    mkRect(f, 860, 872, 200, 56, C.hot, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Ring ahead', 908, 888, { size: 18, weight: 'Bold', color: C.ink });
    mkRect(f, 1084, 872, 200, 56, C.mint, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Email hall', 1138, 888, { size: 18, weight: 'Bold', color: C.ink });

    mkFooter(f, 1400, 1440, false);
  }

  // F6: OPENING TIMES (PHONE 390 x 1560)
  {
    const f = mkFrame('F6 Opening times - Phone', 7800, 3680, 390, 1560, C.white);
    mkNav(f, 390, true);
    mkRect(f, 0, 64, 390, 180, C.green);
    mkText(f, 'When & where', 20, 96, { size: 44, weight: 'Extra Bold', color: C.white });
    mkText(f, 'Marrow Lane & Station Rd, Australia.', 20, 156, { size: 18, color: C.white });

    mkRect(f, 20, 276, 350, 96, C.mint, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Thursday · 10:00–12:00 (Quiet)', 36, 308, { size: 20, weight: 'Bold', color: C.ink });

    mkText(f, 'Hall entrance plan', 20, 412, { size: 24, weight: 'Bold', color: C.ink });
    mkRect(f, 20, 456, 350, 260, C.white, { stroke: C.green, strokeWeight: 3 });
    mkRect(f, 40, 480, 140, 60, C.blush, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Kettle table', 56, 500, { size: 15, weight: 'Bold', color: C.ink });
    mkRect(f, 40, 620, 160, 56, C.mint, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Step-free ramp', 56, 638, { size: 15, weight: 'Bold', color: C.ink });
    mkRect(f, 150, 704, 80, 14, C.hot);

    mkRect(f, 20, 760, 168, 52, C.hot, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Ring ahead', 56, 776, { size: 16, weight: 'Bold', color: C.ink });
    mkRect(f, 202, 760, 168, 52, C.mint, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Email hall', 246, 776, { size: 16, weight: 'Bold', color: C.ink });

    mkFooter(f, 1140, 390, true);
  }

  // INTERACTIVE STATES STRIP (1440 x 360)
  {
    const f = mkFrame('Interactive States Strip', 0, 5400, 1440, 360, C.white);
    mkRect(f, 0, 0, 1440, 64, C.green);
    mkText(f, 'INTERACTIVE STATES — WATERMELON (LIGHT & FOCUS)', 80, 22, { size: 16, weight: 'Bold', color: C.white, letterSpacing: 3 });

    mkText(f, 'Button (Default / Hover / Focus)', 80, 96, { size: 16, weight: 'Bold', color: C.ink });
    mkRect(f, 80, 132, 160, 52, C.hot, { stroke: C.ink, strokeWeight: 1, shadow: true });
    mkText(f, 'Default', 128, 148, { size: 16, weight: 'Bold', color: C.ink });
    mkRect(f, 260, 132, 160, 52, C.pink, { stroke: C.ink, strokeWeight: 2, shadow: true });
    mkText(f, 'Hover', 316, 148, { size: 16, weight: 'Bold', color: C.ink });
    mkRect(f, 440, 132, 160, 52, C.hot, { stroke: C.green, strokeWeight: 3, shadow: true });
    mkText(f, 'Focus', 496, 148, { size: 16, weight: 'Bold', color: C.ink });

    mkText(f, 'Chip (Default / Selected / Focus)', 680, 96, { size: 16, weight: 'Bold', color: C.ink });
    mkRect(f, 680, 132, 120, 44, C.white, { stroke: C.green, strokeWeight: 2, radius: 6 });
    mkText(f, 'Halal', 720, 144, { size: 16, weight: 'Semi Bold', color: C.ink });
    mkRect(f, 820, 132, 140, 44, C.mint, { stroke: C.ink, strokeWeight: 2, radius: 6 });
    mkText(f, 'Selected ✓', 844, 144, { size: 16, weight: 'Bold', color: C.ink });
    mkRect(f, 980, 132, 120, 44, C.blush, { stroke: C.green, strokeWeight: 3, radius: 6 });
    mkText(f, 'Focus', 1018, 144, { size: 16, weight: 'Bold', color: C.ink });

    mkRect(f, 80, 224, 340, 52, C.white, { stroke: C.green, strokeWeight: 2 });
    mkText(f, 'Input: First name', 98, 240, { size: 16, color: C.ink });
    mkRect(f, 460, 224, 340, 52, C.blush, { stroke: C.hot, strokeWeight: 3 });
    mkText(f, 'Input Focus (3px #FF4D6D)', 478, 240, { size: 16, weight: 'Bold', color: C.ink });
    mkRect(f, 840, 224, 520, 52, C.ink);
    mkText(f, 'Dark Mode Ground (#0A0A0A) + #6FD08C chip', 864, 240, { size: 16, weight: 'Bold', color: C.white });
  }

  return {
    pageId: page.id,
    frameIds,
    imageSlots
  };
}

return await run();
