await Promise.all(["Regular","Medium","Semi Bold","Bold"].map(s=>figma.loadFontAsync({family:"Inter",style:s})));
const hex=h=>{const s=h.slice(1);return{r:parseInt(s.slice(0,2),16)/255,g:parseInt(s.slice(2,4),16)/255,b:parseInt(s.slice(4,6),16)/255}};
const solid=(h,op=1)=>[{type:"SOLID",color:hex(h),opacity:op}];
const P={bg:"#F7F3E3",sf:"#FDFBF2",sage:"#DCE6B8",mdw:"#A9C97A",leaf:"#5E8F4A",ink:"#24452C",inkH:"#1A3521",inkP:"#122617",mut:"#35533C",bd:"#C4CEAA",bdS:"#8EA47B",dBg:"#142318",dSf:"#1D3222",dSfH:"#243D2A",dInk:"#F7F3E3",dMut:"#DCE6B8",dAct:"#A9C97A",dActH:"#DCE6B8",dActP:"#8FB361",dBd:"#3A5A40"};

const F=(o={})=>{
  const f=figma.createFrame();
  f.name=o.n||"Frame";
  f.fills=o.bg?solid(o.bg):[];
  if(o.st){f.strokes=solid(o.st);f.strokeWeight=o.sw??1;f.strokeAlign=o.sa||"INSIDE";}
  if(o.r!==undefined)f.cornerRadius=o.r;
  if(o.clip!==undefined)f.clipsContent=o.clip;
  if(o.d){
    f.layoutMode=o.d;f.itemSpacing=o.g??0;
    if(o.p!==undefined)f.paddingTop=f.paddingRight=f.paddingBottom=f.paddingLeft=o.p;
    if(o.px!==undefined){f.paddingLeft=o.px;f.paddingRight=o.px;}
    if(o.py!==undefined){f.paddingTop=o.py;f.paddingBottom=o.py;}
    if(o.pt!==undefined)f.paddingTop=o.pt;
    if(o.pb!==undefined)f.paddingBottom=o.pb;
    f.primaryAxisAlignItems=o.ma||"MIN";
    f.counterAxisAlignItems=o.ca||"MIN";
    f.primaryAxisSizingMode=o.ms||"AUTO";
    f.counterAxisSizingMode=o.cs||"AUTO";
    if(o.wrap){f.layoutWrap="WRAP";f.counterAxisSpacing=o.cg??o.g??12;}
  }
  if(o.w!==undefined||o.h!==undefined)f.resize(o.w??f.width,o.h??f.height);
  return f;
};

const T=(par,str,o={})=>{
  const t=figma.createText();
  t.fontName={family:"Inter",style:o.s||"Regular"};
  t.fontSize=o.sz||16;
  if(o.lh)t.lineHeight={value:o.lh,unit:"PIXELS"};
  if(o.ls)t.letterSpacing={value:o.ls,unit:"PIXELS"};
  t.fills=solid(o.c||P.ink);
  t.characters=str;
  if(o.u)t.textDecoration="UNDERLINE";
  if(o.n)t.name=o.n;
  par.appendChild(t);
  if(o.fw){t.textAutoResize="HEIGHT";t.layoutSizingHorizontal="FILL";}
  else if(o.w){t.textAutoResize="HEIGHT";t.resize(o.w,t.height);}
  else t.textAutoResize="WIDTH_AND_HEIGHT";
  return t;
};

const Rule=(par,c=P.bd)=>{const r=figma.createRectangle();r.name="Rule";r.fills=solid(c);r.resize(100,1);par.appendChild(r);r.layoutSizingHorizontal="FILL";return r;};

const ThemeBtn=(dark=false,sz=36)=>{
  const b=F({n:"Theme Toggle",bg:dark?P.dSf:P.sf,st:dark?P.dBd:P.bdS,sw:1,r:6,w:sz,h:sz,clip:true});
  const ic=figma.createFrame();ic.name=dark?"Sun":"Moon";ic.fills=[];ic.resize(20,20);ic.x=Math.round((sz-20)/2);ic.y=Math.round((sz-20)/2);b.appendChild(ic);
  if(!dark){
    const e1=figma.createEllipse();e1.resize(13,13);e1.x=3.5;e1.y=3.5;e1.fills=solid(P.ink);ic.appendChild(e1);
    const e2=figma.createEllipse();e2.resize(11,11);e2.x=7.5;e2.y=1.5;e2.fills=solid(P.sf);ic.appendChild(e2);
  }else{
    const c=figma.createEllipse();c.resize(8,8);c.x=6;c.y=6;c.fills=solid(P.dInk);ic.appendChild(c);
    for(let i=0;i<8;i++){const a=i*Math.PI/4,d=figma.createEllipse();d.resize(2.2,2.2);d.x=10+Math.cos(a)*7-1.1;d.y=10+Math.sin(a)*7-1.1;d.fills=solid(P.dInk);ic.appendChild(d);}
  }
  return b;
};

const Btn=(lbl,o={})=>{
  const pri=(o.v||"pri")==="pri",cmp=o.v==="cmp";
  const b=F({n:`Button — ${lbl}`,d:"HORIZONTAL",ma:"CENTER",ca:"CENTER",ms:o.full?"FIXED":"AUTO",cs:"FIXED",px:cmp?16:24,h:o.h??(cmp?42:48),w:o.w??200,r:6,bg:pri?P.ink:P.sf,st:pri?undefined:P.ink,sw:pri?0:1.5});
  T(b,lbl,{s:"Medium",sz:cmp?14:16,lh:cmp?20:22,c:pri?P.bg:P.ink});
  return b;
};

const Dot=(sel,inv=false)=>{
  const d=F({n:"Radio",w:18,h:18,r:999,bg:sel&&!inv?P.ink:(sel&&inv?P.bg:P.sf),st:sel?(inv?P.bg:P.ink):P.bdS,sw:1.5});
  if(sel){const i=figma.createEllipse();i.resize(7,7);i.x=5.5;i.y=5.5;i.fills=solid(inv?P.ink:P.bg);d.appendChild(i);}
  return d;
};

const Chip=(lbl,o={})=>{
  const sel=!!o.sel,sub=o.sub;
  const c=F({n:`Chip — ${lbl}`,d:"HORIZONTAL",g:10,px:16,py:sub?14:11,ma:"MIN",ca:sub?"MIN":"CENTER",ms:o.fill?"FIXED":"AUTO",cs:"AUTO",r:6,bg:sel?P.ink:P.sf,st:sel?P.ink:P.bdS,sw:1.5});
  c.appendChild(Dot(sel,sel));
  if(sub){
    const col=F({n:"Text",d:"VERTICAL",g:3,ms:"AUTO",cs:"AUTO"});c.appendChild(col);col.layoutSizingHorizontal="FILL";
    T(col,lbl,{s:"Semi Bold",sz:15,lh:20,c:sel?P.bg:P.ink,fw:true});
    T(col,sub,{s:"Regular",sz:13,lh:18,c:sel?P.sage:P.mut,fw:true});
  }else T(c,lbl,{s:"Medium",sz:15,lh:20,c:sel?P.bg:P.ink});
  return c;
};

const Slot=(n,w,h,r=0)=>F({n,bg:P.sage,st:P.bd,sw:1,r,w,h,clip:true});

const Field=(lbl,val,w=320)=>{
  const wr=F({n:`Field — ${lbl}`,d:"VERTICAL",g:6,ms:"AUTO",cs:"FIXED",w});
  T(wr,lbl,{s:"Medium",sz:14,lh:20,c:P.ink,fw:true});
  const bx=F({n:"Input",d:"HORIZONTAL",ca:"CENTER",px:14,h:44,ms:"FIXED",cs:"FIXED",w,r:6,bg:P.sf,st:P.bdS,sw:1.5});
  wr.appendChild(bx);bx.layoutSizingHorizontal="FILL";
  T(bx,val,{s:"Regular",sz:15,lh:20,c:P.mut,fw:true});
  return wr;
};

const Nav=(mob,act)=>{
  const n=F({n:"Site Navigation",d:"HORIZONTAL",ma:"SPACE_BETWEEN",ca:"CENTER",ms:"FIXED",cs:"FIXED",w:mob?390:1440,h:mob?56:64,px:mob?20:80,bg:P.bg});
  n.strokes=solid(P.bd);n.strokeTopWeight=n.strokeLeftWeight=n.strokeRightWeight=0;n.strokeBottomWeight=1;
  T(n,"Larkmead Dairy",{s:"Semi Bold",sz:mob?16:18,lh:22,c:P.ink,n:"Brand"});
  const rt=F({n:"Nav Links",d:"HORIZONTAL",g:mob?14:28,ca:"CENTER",ms:"AUTO",cs:"AUTO"});n.appendChild(rt);
  const ls=mob?[["home","Home"],["delivery","Delivery"]]:[["home","Home"],["delivery","Delivery & payment"],["account","Account"]];
  for(const [k,l] of ls)T(rt,l,{s:k===act?"Semi Bold":"Medium",sz:mob?14:15,lh:20,c:P.ink,u:k===act});
  rt.appendChild(ThemeBtn(false,mob?32:36));
  return n;
};

const Footer=(mob)=>{
  const ft=F({n:"Site Footer",d:mob?"VERTICAL":"HORIZONTAL",ma:mob?"MIN":"SPACE_BETWEEN",ca:mob?"MIN":"CENTER",g:mob?12:24,ms:mob?"AUTO":"FIXED",cs:mob?"FIXED":"AUTO",w:mob?390:1440,px:mob?20:80,py:mob?24:32,bg:P.bg});
  ft.strokes=solid(P.bd);ft.strokeTopWeight=1;ft.strokeBottomWeight=ft.strokeLeftWeight=ft.strokeRightWeight=0;
  T(ft,"Larkmead Dairy",{s:"Semi Bold",sz:15,lh:20,c:P.ink});
  const ls=F({n:"Links",d:"HORIZONTAL",g:20,ms:"AUTO",cs:"AUTO"});ft.appendChild(ls);
  for(const l of["Home","Delivery & payment","Account & tracking"])T(ls,l,{s:"Regular",sz:14,lh:20,c:P.mut});
  return ft;
};

const PayOpt=(ttl,dsc,sel,w)=>{
  const c=F({n:`Payment — ${ttl}`,d:"HORIZONTAL",g:14,px:18,py:16,ca:"MIN",ms:"FIXED",cs:"AUTO",w,r:6,bg:P.sf,st:sel?P.ink:P.bdS,sw:sel?2:1.5});
  const dw=F({n:"Dot",d:"VERTICAL",pt:2,ms:"AUTO",cs:"AUTO"});c.appendChild(dw);dw.appendChild(Dot(sel,false));
  const b=F({n:"Copy",d:"VERTICAL",g:4,ms:"AUTO",cs:"AUTO"});c.appendChild(b);b.layoutSizingHorizontal="FILL";
  T(b,ttl,{s:"Semi Bold",sz:16,lh:22,c:P.ink,fw:true});
  T(b,dsc,{s:"Regular",sz:14,lh:20,c:P.mut,fw:true});
  return c;
};

const TrackRow=(ttl,dsc,st,last,w)=>{
  const r=F({n:`Stage — ${ttl}`,d:"HORIZONTAL",g:14,ms:"FIXED",cs:"AUTO",w});
  const rl=F({n:"Rail",d:"VERTICAL",ca:"CENTER",g:4,pt:3,ms:"AUTO",cs:"AUTO"});r.appendChild(rl);
  const dt=figma.createEllipse();dt.resize(12,12);
  if(st==="done")dt.fills=solid(P.ink);
  else if(st==="cur"){dt.fills=solid(P.leaf);dt.strokes=solid(P.ink);dt.strokeWeight=2;}
  else{dt.fills=solid(P.sage);dt.strokes=solid(P.ink);dt.strokeWeight=1.5;}
  rl.appendChild(dt);
  if(!last){const ln=figma.createRectangle();ln.resize(2,28);ln.fills=solid(st==="done"?P.ink:P.bdS);rl.appendChild(ln);}
  const tx=F({n:"Stage Copy",d:"VERTICAL",g:2,pb:last?0:12,ms:"AUTO",cs:"AUTO"});r.appendChild(tx);tx.layoutSizingHorizontal="FILL";
  T(tx,ttl,{s:st==="next"?"Medium":"Semi Bold",sz:15,lh:20,c:P.ink,fw:true});
  T(tx,dsc,{s:"Regular",sz:13,lh:18,c:P.mut,fw:true});
  return r;
};

const pkgOpts=[["Small package","Compact everyday dairy order",false],["Medium package","Standard household dairy order",true],["Large package","Larger family or group order",false]];
const payOpts=[["Card","Pay online at checkout with a debit or credit card.",true],["Digital wallet","Fast online checkout using your saved digital wallet.",false],["Cash on delivery","Pay in cash when your dairy order arrives at your address.",false]];
const stages=[["Order placed","Confirmed in your account with chosen payment method","done"],["Packed for shipping","Prepared to match your selected package size","cur"],["In transit","Dispatched to your delivery location","next"],["Delivered","Arrived at your door","next"]];

// PAGE 1: Larkmead Dairy (sample)
const mainPage=figma.currentPage;
mainPage.name="Larkmead Dairy (sample)";
for(const ch of [...mainPage.children])ch.remove();
const slots={};

// 1. HOME DESKTOP (1440)
const homeD=F({n:"Home — Desktop (1440)",d:"VERTICAL",ms:"AUTO",cs:"FIXED",w:1440,bg:P.bg,clip:true});
homeD.x=0;homeD.y=0;mainPage.appendChild(homeD);
const nHD=Nav(false,"home");homeD.appendChild(nHD);nHD.layoutSizingHorizontal="FILL";

const heroHD=F({n:"Hero — Split",d:"HORIZONTAL",ms:"FIXED",cs:"FIXED",w:1440,h:836,bg:P.bg,clip:true});
homeD.appendChild(heroHD);heroHD.layoutSizingHorizontal="FILL";
const imgHeroHD=Slot("img-hero",760,836,0);heroHD.appendChild(imgHeroHD);imgHeroHD.layoutSizingHorizontal="FIXED";imgHeroHD.layoutSizingVertical="FIXED";
slots.homeDesktopHero=imgHeroHD;

const cpHD=F({n:"Hero Copy",d:"VERTICAL",ma:"CENTER",ca:"MIN",ms:"FIXED",cs:"FIXED",w:680,h:836,px:72,py:64,g:20,bg:P.bg});
heroHD.appendChild(cpHD);cpHD.layoutSizingHorizontal="FILL";cpHD.layoutSizingVertical="FILL";
T(cpHD,"Dairy at your table, without the guesswork.",{s:"Semi Bold",sz:48,lh:56,ls:-0.8,c:P.ink,fw:true,n:"Headline"});
T(cpHD,"Order dairy products shipped to your address with shipping calculated by your location and package size before checkout. Pay by card, digital wallet, or cash on delivery, and track every order from your account.",{s:"Regular",sz:18,lh:28,c:P.mut,fw:true,n:"Lede"});
const ctaHD=F({n:"CTA Row",d:"HORIZONTAL",g:24,ca:"CENTER",pt:8,ms:"AUTO",cs:"AUTO"});cpHD.appendChild(ctaHD);
ctaHD.appendChild(Btn("Start your order",{v:"pri"}));
T(ctaHD,"Check shipping & payment",{s:"Medium",sz:16,lh:22,c:P.ink,u:true});

const fBox=F({n:"Summary",d:"VERTICAL",pt:16,g:14,ms:"AUTO",cs:"FIXED",w:536});cpHD.appendChild(fBox);fBox.layoutSizingHorizontal="FILL";
Rule(fBox);
for(const [k,v] of [["Shipping","Calculated from your location and package size"],["Payment","Online by card or digital wallet, or cash on delivery"],["Tracking","Create an account to follow each order to your door"]]){
  const rw=F({n:k,d:"HORIZONTAL",g:16,ms:"FIXED",cs:"AUTO",w:536});fBox.appendChild(rw);rw.layoutSizingHorizontal="FILL";
  T(rw,k,{s:"Semi Bold",sz:14,lh:22,c:P.ink,w:88});
  T(rw,v,{s:"Regular",sz:15,lh:22,c:P.mut,fw:true});
}

// Band 1: Open two-column prose on soft sage #DCE6B8
const b1HD=F({n:"Overview Band",d:"VERTICAL",g:36,px:80,py:72,ms:"AUTO",cs:"FIXED",w:1440,bg:P.sage});
homeD.appendChild(b1HD);b1HD.layoutSizingHorizontal="FILL";
T(b1HD,"Everything clear before you order",{s:"Semi Bold",sz:32,lh:40,ls:-0.4,c:P.ink,fw:true});
const colsHD=F({n:"Columns",d:"HORIZONTAL",g:64,ms:"FIXED",cs:"AUTO",w:1280});b1HD.appendChild(colsHD);colsHD.layoutSizingHorizontal="FILL";

const cA=F({n:"Column A",d:"VERTICAL",g:28,ms:"AUTO",cs:"FIXED",w:608});colsHD.appendChild(cA);cA.layoutSizingHorizontal="FILL";
const pA1=F({d:"VERTICAL",g:10,ms:"AUTO",cs:"FIXED",w:608});cA.appendChild(pA1);pA1.layoutSizingHorizontal="FILL";
T(pA1,"Shipping matched to your location and package size",{s:"Semi Bold",sz:20,lh:28,c:P.ink,fw:true});
T(pA1,"Delivery costs are never a flat guess. Enter your location and choose the package size that fits your order to see how shipping applies before checkout.",{s:"Regular",sz:16,lh:26,c:P.ink,fw:true});
Rule(cA,P.bdS);
const pA2=F({d:"VERTICAL",g:10,ms:"AUTO",cs:"FIXED",w:608});cA.appendChild(pA2);pA2.layoutSizingHorizontal="FILL";
T(pA2,"Pay online or when your order arrives",{s:"Semi Bold",sz:20,lh:28,c:P.ink,fw:true});
T(pA2,"Use a debit or credit card, check out with a digital wallet, or choose cash on delivery if you prefer settling at your door.",{s:"Regular",sz:16,lh:26,c:P.ink,fw:true});

const cB=F({n:"Column B",d:"VERTICAL",g:28,ms:"AUTO",cs:"FIXED",w:608});colsHD.appendChild(cB);cB.layoutSizingHorizontal="FILL";
const pB1=F({d:"VERTICAL",g:10,ms:"AUTO",cs:"FIXED",w:608});cB.appendChild(pB1);pB1.layoutSizingHorizontal="FILL";
T(pB1,"One account to follow every shipment",{s:"Semi Bold",sz:20,lh:28,c:P.ink,fw:true});
T(pB1,"Create a customer account to keep your orders in one place and follow each dairy delivery from placement through dispatch and arrival.",{s:"Regular",sz:16,lh:26,c:P.ink,fw:true});
Rule(cB,P.bdS);
const pB2=F({d:"VERTICAL",g:12,ms:"AUTO",cs:"FIXED",w:608});cB.appendChild(pB2);pB2.layoutSizingHorizontal="FILL";
T(pB2,"Ready to check delivery for your area?",{s:"Semi Bold",sz:20,lh:28,c:P.ink,fw:true});
T(pB2,"Open the delivery estimator, payment options, and account tracking view.",{s:"Medium",sz:16,lh:24,c:P.ink,u:true,fw:true});

// Band 2: Supporting arrival still (img-doorstep 560x350)
const b2HD=F({n:"Arrival Band",d:"HORIZONTAL",g:64,ca:"CENTER",px:80,py:76,ms:"FIXED",cs:"AUTO",w:1440,bg:P.bg});
homeD.appendChild(b2HD);b2HD.layoutSizingHorizontal="FILL";
const imgDoorHD=Slot("img-doorstep",560,350,4);b2HD.appendChild(imgDoorHD);imgDoorHD.layoutSizingHorizontal="FIXED";imgDoorHD.layoutSizingVertical="FIXED";
slots.homeDesktopDoorstep=imgDoorHD;

const aCopy=F({n:"Arrival Copy",d:"VERTICAL",g:18,ms:"AUTO",cs:"FIXED",w:656});b2HD.appendChild(aCopy);aCopy.layoutSizingHorizontal="FILL";
T(aCopy,"From checkout to your kitchen counter",{s:"Semi Bold",sz:32,lh:40,ls:-0.4,c:P.ink,fw:true});
T(aCopy,"Set your location and package size, choose card, digital wallet, or cash on delivery, and track your parcel through your account until it reaches your table.",{s:"Regular",sz:17,lh:27,c:P.mut,fw:true});
const aCta=F({d:"HORIZONTAL",pt:8,ms:"AUTO",cs:"AUTO"});aCopy.appendChild(aCta);aCta.appendChild(Btn("Start your order",{v:"pri"}));
const fHD=Footer(false);homeD.appendChild(fHD);fHD.layoutSizingHorizontal="FILL";

// 2. HOME MOBILE (390)
const homeM=F({n:"Home — Mobile (390)",d:"VERTICAL",ms:"AUTO",cs:"FIXED",w:390,bg:P.bg,clip:true});
homeM.x=1520;homeM.y=0;mainPage.appendChild(homeM);
const nHM=Nav(true,"home");homeM.appendChild(nHM);nHM.layoutSizingHorizontal="FILL";
const imgHeroHM=Slot("img-hero",390,260,0);homeM.appendChild(imgHeroHM);imgHeroHM.layoutSizingHorizontal="FILL";imgHeroHM.layoutSizingVertical="FIXED";
slots.homeMobileHero=imgHeroHM;

const cpHM=F({n:"Hero Copy",d:"VERTICAL",g:16,px:20,pt:28,pb:36,ms:"AUTO",cs:"FIXED",w:390,bg:P.bg});
homeM.appendChild(cpHM);cpHM.layoutSizingHorizontal="FILL";
T(cpHM,"Dairy at your table, without the guesswork.",{s:"Semi Bold",sz:32,lh:38,ls:-0.5,c:P.ink,fw:true});
T(cpHM,"Order dairy products shipped to your address with shipping calculated by your location and package size. Pay by card, digital wallet, or cash on delivery, and track orders in your account.",{s:"Regular",sz:16,lh:24,c:P.mut,fw:true});
const bm1=Btn("Start your order",{v:"pri",full:true,w:350});cpHM.appendChild(bm1);bm1.layoutSizingHorizontal="FILL";
T(cpHM,"Check shipping & payment",{s:"Medium",sz:15,lh:22,c:P.ink,u:true});

const b1HM=F({n:"Overview Band",d:"VERTICAL",g:22,px:20,py:36,ms:"AUTO",cs:"FIXED",w:390,bg:P.sage});
homeM.appendChild(b1HM);b1HM.layoutSizingHorizontal="FILL";
T(b1HM,"Everything clear before you order",{s:"Semi Bold",sz:24,lh:30,c:P.ink,fw:true});
const mItems=[["Shipping by location and package size","Choose your area and package size to see how shipping applies before checkout."],["Card, digital wallet, or cash on delivery","Pay online at checkout or settle in cash when your order arrives."],["Account order tracking","Create an account to keep orders in one place and follow every delivery."]];
mItems.forEach(([h,d],i)=>{if(i)Rule(b1HM,P.bdS);const bk=F({d:"VERTICAL",g:6,ms:"AUTO",cs:"FIXED",w:350});b1HM.appendChild(bk);bk.layoutSizingHorizontal="FILL";T(bk,h,{s:"Semi Bold",sz:17,lh:24,c:P.ink,fw:true});T(bk,d,{s:"Regular",sz:15,lh:23,c:P.ink,fw:true});});

const b2HM=F({n:"Arrival Band",d:"VERTICAL",g:18,px:20,py:36,ms:"AUTO",cs:"FIXED",w:390,bg:P.bg});
homeM.appendChild(b2HM);b2HM.layoutSizingHorizontal="FILL";
const imgDoorHM=Slot("img-doorstep",350,220,4);b2HM.appendChild(imgDoorHM);imgDoorHM.layoutSizingHorizontal="FILL";imgDoorHM.layoutSizingVertical="FIXED";
slots.homeMobileDoorstep=imgDoorHM;
T(b2HM,"From checkout to your kitchen counter",{s:"Semi Bold",sz:24,lh:30,c:P.ink,fw:true});
T(b2HM,"Set your location and package size, choose how you want to pay, and follow your order in your account.",{s:"Regular",sz:15,lh:23,c:P.mut,fw:true});
const bm2=Btn("Start your order",{v:"pri",full:true,w:350});b2HM.appendChild(bm2);bm2.layoutSizingHorizontal="FILL";
const fHM=Footer(true);homeM.appendChild(fHM);fHM.layoutSizingHorizontal="FILL";

// 3. DELIVERY & PAYMENT — DESKTOP (1440)
const delD=F({n:"Delivery & Payment — Desktop (1440)",d:"VERTICAL",ms:"AUTO",cs:"FIXED",w:1440,bg:P.bg,clip:true});
delD.x=0;delD.y=1980;mainPage.appendChild(delD);
const nDD=Nav(false,"delivery");delD.appendChild(nDD);nDD.layoutSizingHorizontal="FILL";

const hdrDD=F({n:"Page Header",d:"VERTICAL",g:12,px:80,pt:48,pb:36,ms:"AUTO",cs:"FIXED",w:1440,bg:P.bg});
hdrDD.strokes=solid(P.bd);hdrDD.strokeTopWeight=hdrDD.strokeLeftWeight=hdrDD.strokeRightWeight=0;hdrDD.strokeBottomWeight=1;
delD.appendChild(hdrDD);hdrDD.layoutSizingHorizontal="FILL";
T(hdrDD,"Delivery, payment and your account",{s:"Semi Bold",sz:40,lh:48,ls:-0.6,c:P.ink,fw:true});
T(hdrDD,"Calculate shipping for your location and package size, choose how you prefer to pay, and track orders through your Larkmead Dairy account.",{s:"Regular",sz:18,lh:27,c:P.mut,w:780});

const wsDD=F({n:"Workspace",d:"HORIZONTAL",g:56,px:80,py:48,ms:"FIXED",cs:"AUTO",w:1440,bg:P.bg});
delD.appendChild(wsDD);wsDD.layoutSizingHorizontal="FILL";

const lDD=F({n:"Shipping & Payment",d:"VERTICAL",g:40,ms:"AUTO",cs:"FIXED",w:784});wsDD.appendChild(lDD);lDD.layoutSizingHorizontal="FILL";

// Shipping estimator
const shDD=F({n:"Shipping Estimator",d:"VERTICAL",g:18,ms:"AUTO",cs:"FIXED",w:784});lDD.appendChild(shDD);shDD.layoutSizingHorizontal="FILL";
T(shDD,"Shipping cost estimator",{s:"Semi Bold",sz:24,lh:32,c:P.ink,fw:true});
T(shDD,"Select your delivery area, enter your town or postcode, and choose a package size. Shipping cost is calculated from your location and parcel size before you pay.",{s:"Regular",sz:15,lh:23,c:P.mut,fw:true});
const inLocD=Field("Delivery town, suburb or postcode","Enter your delivery location",420);shDD.appendChild(inLocD);inLocD.layoutSizingHorizontal="FIXED";

const lgDD=F({n:"Delivery Area",d:"VERTICAL",g:10,ms:"AUTO",cs:"FIXED",w:784});shDD.appendChild(lgDD);lgDD.layoutSizingHorizontal="FILL";
T(lgDD,"Delivery area",{s:"Medium",sz:14,lh:20,c:P.ink,fw:true});
const lcDD=F({n:"Area Chips",d:"HORIZONTAL",g:12,ms:"AUTO",cs:"AUTO"});lgDD.appendChild(lcDD);
lcDD.appendChild(Chip("Metro area",{sel:true}));
lcDD.appendChild(Chip("Regional town",{sel:false}));
lcDD.appendChild(Chip("Outer rural",{sel:false}));

const pgDD=F({n:"Package Size",d:"VERTICAL",g:10,ms:"AUTO",cs:"FIXED",w:784});shDD.appendChild(pgDD);pgDD.layoutSizingHorizontal="FILL";
T(pgDD,"Package size",{s:"Medium",sz:14,lh:20,c:P.ink,fw:true});
const pcDD=F({n:"Package Chips",d:"HORIZONTAL",g:12,ms:"FIXED",cs:"AUTO",w:784});pgDD.appendChild(pcDD);pcDD.layoutSizingHorizontal="FILL";
for(const [l,s,sel] of pkgOpts){const c=Chip(l,{sub:s,sel,fill:true});pcDD.appendChild(c);c.layoutSizingHorizontal="FILL";}

const sumDD=F({n:"Shipping Summary",d:"VERTICAL",g:6,px:20,py:18,r:6,bg:P.sage,ms:"AUTO",cs:"FIXED",w:784});shDD.appendChild(sumDD);sumDD.layoutSizingHorizontal="FILL";
T(sumDD,"Selected for shipping: Metro area · Medium package",{s:"Semi Bold",sz:15,lh:22,c:P.ink,fw:true});
T(sumDD,"Your shipping cost updates automatically from your entered location and package size before payment is confirmed.",{s:"Regular",sz:14,lh:20,c:P.ink,fw:true});

Rule(lDD);

// Payment options
const pyDD=F({n:"Payment Method",d:"VERTICAL",g:16,ms:"AUTO",cs:"FIXED",w:784});lDD.appendChild(pyDD);pyDD.layoutSizingHorizontal="FILL";
T(pyDD,"Payment method",{s:"Semi Bold",sz:24,lh:32,c:P.ink,fw:true});
T(pyDD,"Pay online by card or digital wallet, or choose cash on delivery.",{s:"Regular",sz:15,lh:22,c:P.mut,fw:true});
for(const [t,d,s] of payOpts){const o=PayOpt(t,d,s,784);pyDD.appendChild(o);o.layoutSizingHorizontal="FILL";}
const caDD=F({n:"Checkout Action",d:"HORIZONTAL",g:20,ca:"CENTER",pt:8,ms:"AUTO",cs:"AUTO"});pyDD.appendChild(caDD);
caDD.appendChild(Btn("Start your order",{v:"pri"}));
T(caDD,"Review your order and shipping total before paying.",{s:"Regular",sz:14,lh:20,c:P.mut});

// Right column: Account + Order Tracking
const rDD=F({n:"Account & Tracking",d:"VERTICAL",g:28,ms:"AUTO",cs:"FIXED",w:440});wsDD.appendChild(rDD);rDD.layoutSizingHorizontal="FIXED";

const acDD=F({n:"Customer Account",d:"VERTICAL",g:16,p:28,r:8,bg:P.sf,st:P.bd,sw:1,ms:"AUTO",cs:"FIXED",w:440});rDD.appendChild(acDD);acDD.layoutSizingHorizontal="FILL";
T(acDD,"Customer account",{s:"Semi Bold",sz:22,lh:28,c:P.ink,fw:true});
T(acDD,"Create an account or sign in to save your delivery details and track every order.",{s:"Regular",sz:14,lh:21,c:P.mut,fw:true});
const atDD=F({n:"Mode Chips",d:"HORIZONTAL",g:8,ms:"FIXED",cs:"AUTO",w:384});acDD.appendChild(atDD);atDD.layoutSizingHorizontal="FILL";
const tcD=Chip("Create account",{sel:true,fill:true}),tsD=Chip("Sign in",{sel:false,fill:true});
atDD.appendChild(tcD);atDD.appendChild(tsD);tcD.layoutSizingHorizontal="FILL";tsD.layoutSizingHorizontal="FILL";
const emD=Field("Email address","you@example.com",384);acDD.appendChild(emD);emD.layoutSizingHorizontal="FILL";
const pwD=Field("Password","Create a password",384);acDD.appendChild(pwD);pwD.layoutSizingHorizontal="FILL";
const abD=Btn("Create account",{v:"sec",full:true,w:384,h:44});acDD.appendChild(abD);abD.layoutSizingHorizontal="FILL";

const trDD=F({n:"Order Tracking",d:"VERTICAL",g:16,p:28,r:8,bg:P.sage,ms:"AUTO",cs:"FIXED",w:440});rDD.appendChild(trDD);trDD.layoutSizingHorizontal="FILL";
T(trDD,"Order tracking",{s:"Semi Bold",sz:22,lh:28,c:P.ink,fw:true});
T(trDD,"Sign in to your account to view live progress for each order you place.",{s:"Regular",sz:14,lh:21,c:P.ink,fw:true});
const tlDD=F({n:"Timeline",d:"VERTICAL",g:0,pt:4,ms:"AUTO",cs:"FIXED",w:384});trDD.appendChild(tlDD);tlDD.layoutSizingHorizontal="FILL";
stages.forEach(([t,d,s],i)=>{const rw=TrackRow(t,d,s,i===stages.length-1,384);tlDD.appendChild(rw);rw.layoutSizingHorizontal="FILL";});
const lkDD=F({n:"Lookup",d:"HORIZONTAL",g:10,ca:"MAX",ms:"FIXED",cs:"AUTO",w:384});trDD.appendChild(lkDD);lkDD.layoutSizingHorizontal="FILL";
const rfD=Field("Order reference","Enter your order code",260);lkDD.appendChild(rfD);rfD.layoutSizingHorizontal="FILL";
lkDD.appendChild(Btn("Track",{v:"cmp",h:44}));

const fDD=Footer(false);delD.appendChild(fDD);fDD.layoutSizingHorizontal="FILL";

// 4. DELIVERY & PAYMENT — MOBILE (390)
const delM=F({n:"Delivery & Payment — Mobile (390)",d:"VERTICAL",ms:"AUTO",cs:"FIXED",w:390,bg:P.bg,clip:true});
delM.x=1520;delM.y=1980;mainPage.appendChild(delM);
const nDM=Nav(true,"delivery");delM.appendChild(nDM);nDM.layoutSizingHorizontal="FILL";

const hdrDM=F({n:"Page Header",d:"VERTICAL",g:10,px:20,pt:28,pb:24,ms:"AUTO",cs:"FIXED",w:390,bg:P.bg});
hdrDM.strokes=solid(P.bd);hdrDM.strokeTopWeight=hdrDM.strokeLeftWeight=hdrDM.strokeRightWeight=0;hdrDM.strokeBottomWeight=1;
delM.appendChild(hdrDM);hdrDM.layoutSizingHorizontal="FILL";
T(hdrDM,"Delivery, payment and your account",{s:"Semi Bold",sz:28,lh:34,ls:-0.4,c:P.ink,fw:true});
T(hdrDM,"Estimate shipping by location and package size, pick a payment option, and track orders in your account.",{s:"Regular",sz:15,lh:22,c:P.mut,fw:true});

const bDM=F({n:"Body",d:"VERTICAL",g:30,px:20,py:28,ms:"AUTO",cs:"FIXED",w:390,bg:P.bg});delM.appendChild(bDM);bDM.layoutSizingHorizontal="FILL";
const shDM=F({n:"Shipping Estimator",d:"VERTICAL",g:14,ms:"AUTO",cs:"FIXED",w:350});bDM.appendChild(shDM);shDM.layoutSizingHorizontal="FILL";
T(shDM,"Shipping cost estimator",{s:"Semi Bold",sz:20,lh:26,c:P.ink,fw:true});
const inLocM=Field("Delivery town, suburb or postcode","Enter your delivery location",350);shDM.appendChild(inLocM);inLocM.layoutSizingHorizontal="FILL";
T(shDM,"Delivery area",{s:"Medium",sz:14,lh:20,c:P.ink,fw:true});
for(const [l,sel] of [["Metro area",true],["Regional town",false],["Outer rural",false]]){const c=Chip(l,{sel,fill:true});shDM.appendChild(c);c.layoutSizingHorizontal="FILL";}
T(shDM,"Package size",{s:"Medium",sz:14,lh:20,c:P.ink,fw:true});
for(const [l,s,sel] of pkgOpts){const c=Chip(l,{sub:s,sel,fill:true});shDM.appendChild(c);c.layoutSizingHorizontal="FILL";}
const sumDM=F({n:"Shipping Summary",d:"VERTICAL",g:6,p:16,r:6,bg:P.sage,ms:"AUTO",cs:"FIXED",w:350});shDM.appendChild(sumDM);sumDM.layoutSizingHorizontal="FILL";
T(sumDM,"Selected: Metro area · Medium package",{s:"Semi Bold",sz:14,lh:20,c:P.ink,fw:true});
T(sumDM,"Shipping cost is calculated from your address and package size before payment.",{s:"Regular",sz:13,lh:19,c:P.ink,fw:true});

Rule(bDM);
const pyDM=F({n:"Payment Method",d:"VERTICAL",g:12,ms:"AUTO",cs:"FIXED",w:350});bDM.appendChild(pyDM);pyDM.layoutSizingHorizontal="FILL";
T(pyDM,"Payment method",{s:"Semi Bold",sz:20,lh:26,c:P.ink,fw:true});
for(const [t,d,s] of payOpts){const o=PayOpt(t,d,s,350);pyDM.appendChild(o);o.layoutSizingHorizontal="FILL";}
const pbM=Btn("Start your order",{v:"pri",full:true,w:350});pyDM.appendChild(pbM);pbM.layoutSizingHorizontal="FILL";

const acDM=F({n:"Customer Account",d:"VERTICAL",g:14,p:20,r:8,bg:P.sf,st:P.bd,sw:1,ms:"AUTO",cs:"FIXED",w:350});bDM.appendChild(acDM);acDM.layoutSizingHorizontal="FILL";
T(acDM,"Customer account",{s:"Semi Bold",sz:20,lh:26,c:P.ink,fw:true});
const atDM=F({d:"HORIZONTAL",g:8,ms:"FIXED",cs:"AUTO",w:310});acDM.appendChild(atDM);atDM.layoutSizingHorizontal="FILL";
const tcM=Chip("Create",{sel:true,fill:true}),tsM=Chip("Sign in",{sel:false,fill:true});
atDM.appendChild(tcM);atDM.appendChild(tsM);tcM.layoutSizingHorizontal="FILL";tsM.layoutSizingHorizontal="FILL";
const emM=Field("Email address","you@example.com",310);acDM.appendChild(emM);emM.layoutSizingHorizontal="FILL";
const pwM=Field("Password","Create a password",310);acDM.appendChild(pwM);pwM.layoutSizingHorizontal="FILL";
const abM=Btn("Create account",{v:"sec",full:true,w:310,h:44});acDM.appendChild(abM);abM.layoutSizingHorizontal="FILL";

const trDM=F({n:"Order Tracking",d:"VERTICAL",g:14,p:20,r:8,bg:P.sage,ms:"AUTO",cs:"FIXED",w:350});bDM.appendChild(trDM);trDM.layoutSizingHorizontal="FILL";
T(trDM,"Order tracking",{s:"Semi Bold",sz:20,lh:26,c:P.ink,fw:true});
stages.forEach(([t,d,s],i)=>{const rw=TrackRow(t,d,s,i===stages.length-1,310);trDM.appendChild(rw);rw.layoutSizingHorizontal="FILL";});
const rfM=Field("Order reference","Enter your order code",310);trDM.appendChild(rfM);rfM.layoutSizingHorizontal="FILL";
const tbM=Btn("Track order",{v:"cmp",full:true,w:310,h:44});trDM.appendChild(tbM);tbM.layoutSizingHorizontal="FILL";
const fDM=Footer(true);delM.appendChild(fDM);fDM.layoutSizingHorizontal="FILL";

// PAGE 2: States & Components (Hover / Pressed / Focus + Dark Theme + Palette)
const statesPage=figma.createPage();
statesPage.name="States & Components";
await figma.setCurrentPageAsync(statesPage);

const spec=F({n:"Interactive States & Theme Tokens",d:"VERTICAL",g:32,p:56,ms:"AUTO",cs:"FIXED",w:1200,bg:P.bg});
spec.x=0;spec.y=0;statesPage.appendChild(spec);
T(spec,"Larkmead Dairy — Interactive States, Motion & Theme Tokens",{s:"Semi Bold",sz:28,lh:36,c:P.ink,fw:true});
T(spec,"data-library-palette=\"matcha-latte\" · Font: Inter only · Motion: 150 ms ease-out on buttons and chips · prefers-reduced-motion: reduce disables transitions for instant state changes.",{s:"Regular",sz:15,lh:22,c:P.mut,fw:true});

const mkBtnVar=(st,dark)=>{
  const c=figma.createComponent();
  c.name=`State=${st}, Theme=${dark?"Dark":"Light"}`;
  c.layoutMode="HORIZONTAL";c.primaryAxisAlignItems="CENTER";c.counterAxisAlignItems="CENTER";
  c.primaryAxisSizingMode="AUTO";c.counterAxisSizingMode="FIXED";c.paddingLeft=22;c.paddingRight=22;c.resize(180,46);c.cornerRadius=6;
  let fill=dark?P.dAct:P.ink,tx=dark?P.dBg:P.bg;
  if(st==="Hover")fill=dark?P.dActH:P.inkH;
  if(st==="Pressed")fill=dark?P.dActP:P.inkP;
  c.fills=solid(fill);
  if(st==="Focus"){c.strokes=solid(dark?P.dInk:P.leaf);c.strokeWeight=3;c.strokeAlign="OUTSIDE";}
  T(c,`Start your order · ${st}`,{s:"Medium",sz:14,lh:20,c:tx});
  return c;
};
const mkChipVar=(st,dark)=>{
  const c=figma.createComponent();
  c.name=`State=${st}, Theme=${dark?"Dark":"Light"}`;
  c.layoutMode="HORIZONTAL";c.itemSpacing=8;c.primaryAxisAlignItems="CENTER";c.counterAxisAlignItems="CENTER";
  c.primaryAxisSizingMode="AUTO";c.counterAxisSizingMode="AUTO";c.paddingLeft=16;c.paddingRight=16;c.paddingTop=10;c.paddingBottom=10;c.cornerRadius=6;
  const sel=st==="Selected";
  let bg=dark?P.dSf:P.sf,br=dark?P.dBd:P.bdS,tx=dark?P.dInk:P.ink;
  if(st==="Hover"){bg=dark?P.dSfH:P.sage;br=dark?P.dAct:P.ink;}
  else if(sel){bg=dark?P.dAct:P.ink;br=bg;tx=dark?P.dBg:P.bg;}
  else if(st==="Focus")br=dark?P.dAct:P.leaf;
  c.fills=solid(bg);c.strokes=solid(br);c.strokeWeight=st==="Focus"?3:1.5;
  T(c,`Metro area · ${st}`,{s:"Medium",sz:14,lh:20,c:tx});
  return c;
};

const bVars=[];
for(const dk of[false,true])for(const st of["Default","Hover","Pressed","Focus"]){const v=mkBtnVar(st,dk);statesPage.appendChild(v);bVars.push(v);}
const btnSet=figma.combineAsVariants(bVars,spec);
btnSet.name="Primary Button";btnSet.layoutMode="HORIZONTAL";btnSet.layoutWrap="WRAP";btnSet.itemSpacing=16;btnSet.counterAxisSpacing=16;
btnSet.paddingTop=btnSet.paddingBottom=btnSet.paddingLeft=btnSet.paddingRight=20;btnSet.primaryAxisSizingMode="FIXED";btnSet.counterAxisSizingMode="AUTO";
btnSet.resize(1088,120);btnSet.fills=solid(P.sf);btnSet.strokes=solid(P.bd);btnSet.strokeWeight=1;btnSet.cornerRadius=8;

const cVars=[];
for(const dk of[false,true])for(const st of["Default","Hover","Selected","Focus"]){const v=mkChipVar(st,dk);statesPage.appendChild(v);cVars.push(v);}
const chipSet=figma.combineAsVariants(cVars,spec);
chipSet.name="Choice Chip";chipSet.layoutMode="HORIZONTAL";chipSet.layoutWrap="WRAP";chipSet.itemSpacing=16;chipSet.counterAxisSpacing=16;
chipSet.paddingTop=chipSet.paddingBottom=chipSet.paddingLeft=chipSet.paddingRight=20;chipSet.primaryAxisSizingMode="FIXED";chipSet.counterAxisSizingMode="AUTO";
chipSet.resize(1088,120);chipSet.fills=solid(P.sf);chipSet.strokes=solid(P.bd);chipSet.strokeWeight=1;chipSet.cornerRadius=8;

// Dark preview band
const dPrev=F({n:"Dark Theme Tokens",d:"VERTICAL",g:14,p:28,r:8,bg:P.dBg,ms:"AUTO",cs:"FIXED",w:1088});spec.appendChild(dPrev);dPrev.layoutSizingHorizontal="FILL";
const dTop=F({d:"HORIZONTAL",ma:"SPACE_BETWEEN",ca:"CENTER",ms:"FIXED",cs:"AUTO",w:1032});dPrev.appendChild(dTop);dTop.layoutSizingHorizontal="FILL";
T(dTop,"Dark theme (follows device default; toggled by single sun/moon button)",{s:"Semi Bold",sz:18,lh:24,c:P.dInk});
dTop.appendChild(ThemeBtn(true,36));
T(dPrev,"Ground #142318 · Surface #1D3222 · Primary text #F7F3E3 (12.0:1) · Secondary text #DCE6B8 (10.1:1) · Primary action #A9C97A with #142318 text (8.9:1)",{s:"Regular",sz:14,lh:20,c:P.dMut,fw:true});

// Swatches (labels on #F7F3E3 ground below color chip for guaranteed >9:1 AA contrast)
const swRow=F({n:"Matcha-Latte Swatches",d:"HORIZONTAL",g:14,ms:"FIXED",cs:"AUTO",w:1088});spec.appendChild(swRow);swRow.layoutSizingHorizontal="FILL";
for(const [nm,hx] of [["Ground","#F7F3E3"],["Sage Band","#DCE6B8"],["Meadow","#A9C97A"],["Leaf","#5E8F4A"],["Deep Ink","#24452C"]]){
  const cd=F({n:`Swatch — ${nm}`,d:"VERTICAL",g:8,p:10,r:6,bg:P.sf,st:P.bd,sw:1,ms:"AUTO",cs:"FIXED",w:200});swRow.appendChild(cd);cd.layoutSizingHorizontal="FILL";
  const bx=figma.createRectangle();bx.resize(180,44);bx.cornerRadius=4;bx.fills=solid(hx);bx.strokes=solid(P.bd);bx.strokeWeight=1;cd.appendChild(bx);bx.layoutSizingHorizontal="FILL";
  T(cd,`${nm} · ${hx}`,{s:"Medium",sz:13,lh:18,c:P.ink,fw:true});
}

await figma.setCurrentPageAsync(mainPage);

return {
  pages:{main:{id:mainPage.id,name:mainPage.name},states:{id:statesPage.id,name:statesPage.name}},
  frames:{
    homeDesktop:{id:homeD.id,name:homeD.name,w:homeD.width,h:homeD.height},
    homeMobile:{id:homeM.id,name:homeM.name,w:homeM.width,h:homeM.height},
    deliveryDesktop:{id:delD.id,name:delD.name,w:delD.width,h:delD.height},
    deliveryMobile:{id:delM.id,name:delM.name,w:delM.width,h:delM.height},
    statesShowcase:{id:spec.id,name:spec.name,w:spec.width,h:spec.height},
  },
  imageSlots:{
    homeDesktopHero:{id:slots.homeDesktopHero.id,name:slots.homeDesktopHero.name,w:slots.homeDesktopHero.width,h:slots.homeDesktopHero.height,frame:homeD.name},
    homeDesktopDoorstep:{id:slots.homeDesktopDoorstep.id,name:slots.homeDesktopDoorstep.name,w:slots.homeDesktopDoorstep.width,h:slots.homeDesktopDoorstep.height,frame:homeD.name},
    homeMobileHero:{id:slots.homeMobileHero.id,name:slots.homeMobileHero.name,w:slots.homeMobileHero.width,h:slots.homeMobileHero.height,frame:homeM.name},
    homeMobileDoorstep:{id:slots.homeMobileDoorstep.id,name:slots.homeMobileDoorstep.name,w:slots.homeMobileDoorstep.width,h:slots.homeMobileDoorstep.height,frame:homeM.name},
  },
  components:{primaryButtonSet:{id:btnSet.id,name:btnSet.name},choiceChipSet:{id:chipSet.id,name:chipSet.name}},
};
