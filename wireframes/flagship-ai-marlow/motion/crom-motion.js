/* crom-motion.js: kernel + reveal + scroll-story + flow-cards. Self-hosted, no dependencies, no network. */
const R=document.documentElement,Q=location.search;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||/[?&]motion=off/.test(Q);
const cl=v=>v<0?0:v>1?1:v;
const io=(el,cb,m)=>{const o=new IntersectionObserver(es=>es.forEach(e=>cb(e.isIntersecting)),{rootMargin:m||'0px'});o.observe(el);return o};
const progress=el=>{const r=el.getBoundingClientRect(),vh=innerHeight,span=r.height-vh;
  return span>vh*.5?cl(-r.top/span):cl((vh*.85-r.top)/(r.height*.6))};
const ctx={reduced,coarse:matchMedia('(pointer: coarse)').matches,observe:io,progress};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const rc=e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height,l:r.left,t:r.top,r:r.right,b:r.bottom}};
const hits=(pts,w,h,rs)=>{for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],x1=Math.min(a.x,b.x)-w/2,x2=Math.max(a.x,b.x)+w/2,y1=Math.min(a.y,b.y)-h/2,y2=Math.max(a.y,b.y)+h/2;
  if(rs.some(q=>q.l+4<x2&&q.r-4>x1&&q.t+4<y2&&q.b-4>y1))return true}return false};
const at=(pts,cum,s)=>{let i=1;while(i<pts.length-1&&cum[i]<s)i++;const a=pts[i-1],b=pts[i],d=cum[i]-cum[i-1]||1,k=cl((s-cum[i-1])/d);return{x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k}};
const M={
reveal(el){if(ctx.reduced)return;el.classList.add('rv');const o=io(el,v=>{if(v){el.classList.add('in');o.disconnect()}},'0px 0px -12% 0px')},
'scroll-story'(el){if(ctx.reduced)return;let q=0;const f=()=>{q=0;el.style.setProperty('--p',progress(el).toFixed(3))};
  addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(f)},{passive:true});f()},
'flow-cards'(el,o){if(ctx.reduced)return;
  const mv=[...el.querySelectorAll('[data-ghost]')],lane=o.lane?el.querySelector(o.lane):null,sw=el.querySelector('[role=switch]');
  let it=[],p=0,on=true,forced=null,fy=0,raf=0,story=el;
  const meas=()=>{el.classList.add('fc-measure');
    it=mv.filter(m=>m.offsetParent).map(m=>{const g=el.querySelector(m.dataset.ghost),s=getComputedStyle(g),v=n=>parseFloat(s.getPropertyValue(n))||0;
      return{m,g,S:rc(g),F:rc(m),r:v('--r'),z:v('--z'),b:v('--b'),me:m.querySelector('.meta'),re:m.querySelector('.reply'),tk:m.querySelector('.tick'),ln:lane&&lane.contains(m)}});
    el.classList.remove('fc-measure');
    if(it.every(i=>i.S.y<i.F.y-20))it.sort((a,b)=>b.F.y-a.F.y);
    it.forEach((i,k)=>{const{S,F}=i,done=it.slice(0,k).map(j=>j.F),pt=(x,y)=>({x,y}),w=F.w,h=F.h;
      const A=[S,pt(S.x,F.y),F],B=[S,pt(F.x,S.y),F],cy=Math.max(S.y,F.y,...done.map(q=>q.b+h/2+12)),C=[S,pt(S.x,cy),pt(F.x,cy),F];
      let pts=[A,B].find(c=>!hits(c,w,h,done))||C;
      if(i.ln&&innerWidth>860)pts=A;
      i.pts=pts;i.cum=[0];for(let j=1;j<pts.length;j++)i.cum.push(i.cum[j-1]+Math.hypot(pts[j].x-pts[j-1].x,pts[j].y-pts[j-1].y));
      i.L=i.cum[i.cum.length-1];i.m.style.transformOrigin='50% 50%'});
    set(p)};
  const set=v=>{p=v;const n=it.length;let lm=0;
    it.forEach((i,k)=>{const l=cl((v-k/n*.7)/.3),e=ease(l),c=1-e,s=e*i.L,d=Math.min(28,s,i.L-s),a0=at(i.pts,i.cum,s-d),a1=at(i.pts,i.cum,s),a2=at(i.pts,i.cum,s+d),
        x=(a0.x+a1.x+a2.x)/3-i.F.x,y=(a0.y+a1.y+a2.y)/3-i.F.y,a=cl((l-.85)/.15);
      i.m.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,'+(i.ln&&innerWidth>860&&l>0&&l<1?12:i.z*c).toFixed(1)+'px) rotateX('+(6*c).toFixed(2)+'deg) rotate('+(i.r*c).toFixed(2)+'deg)';
      i.m.style.filter=i.b*c>.05?'blur('+(i.b*c).toFixed(2)+'px)':'';
      i.m.classList.toggle('flying',l>0&&l<1);
      if(i.re){i.re.style.opacity=l>=.88?1:0;i.me.style.opacity=l<.88?1:0}if(i.tk)i.tk.style.opacity=cl((l-.9)/.06);
      let go=(o.ghost!=null?o.ghost:.12)*cl(l*4);
      if(innerWidth<=860&&i.m.classList.contains('flying'))go=0;
      i.g.style.opacity=go.toFixed(3);
      if(i.ln)lm=Math.max(lm,l)});
    if(lane){let k=cl((lm-.5)/.4);
      if(innerWidth>860){const L=lane.getBoundingClientRect();k=0;
        it.forEach(i=>{if(!i.ln)return;const r=i.m.getBoundingClientRect();const il=Math.max(r.left,L.left),ir=Math.min(r.right,L.right),itp=Math.max(r.top,L.top),ib=Math.min(r.bottom,L.bottom);
          const fr=(ir>il&&ib>itp)?(ir-il)*(ib-itp)/(r.width*r.height):0;k=Math.max(k,cl((fr-.45)/.35))})}
      lane.style.setProperty('--lk',k.toFixed(3))}
    if(lane){const L=lane.getBoundingClientRect();const pb=L.bottom;const vis=parseFloat(lane.style.getPropertyValue('--lk'))||0;
      it.forEach(i=>{if(!i.ln)return;let o='';
        if(i.m.classList.contains('flying')){const r=i.m.getBoundingClientRect();const il=Math.max(r.left,L.left),itp=Math.max(r.top,L.top),ir=Math.min(r.right,L.right),ib=Math.min(r.bottom,pb);
          const frac=(ir>il&&ib>itp)?((ir-il)*(ib-itp))/(r.width*r.height):0;
          if(frac<.995&&innerWidth<=860&&vis>.02)o='0'}
        i.m.style.opacity=o})}
    if(innerWidth<=860)it.forEach(i=>{if(!(parseFloat(i.g.style.opacity)>0))return;const gr=rc(i.g);
      if(it.some(j=>{if(j.m.style.opacity==='0')return;const q=rc(j.m);return q.l+2<gr.r&&q.r-2>gr.l&&q.t+2<gr.b&&q.b-2>gr.t}))i.g.style.opacity='0'});
    if(sw)sw.setAttribute('aria-checked',v>.5)};
  const tween=(to,ms)=>{const f=p,t0=performance.now();cancelAnimationFrame(raf);
    const step=t=>{const k=cl((t-t0)/ms);set(f+(to-f)*k);if(k<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};
  const pick=()=>{const sec=el.closest('[data-motion~="scroll-story"]'),pinned=getComputedStyle(el.closest('.sticky')||el).position==='sticky';story=pinned&&sec?sec:(el.querySelector('.tri')||el)};
  meas();pick();R.classList.remove('motion-pre');
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{meas();pick()},150)},{passive:true});
  io(el,v=>on=v);let q=0;
  const f=()=>{q=0;if(!on)return;if(forced!=null){if(Math.abs(scrollY-fy)<32)return;forced=null}set(progress(story))};
  addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(f)},{passive:true});f();
  if(sw)sw.addEventListener('click',()=>{forced=p>.5?0:1;fy=scrollY;tween(forced,600)})}
};
export function mount(root){R.classList.add('motion-on');
  root.querySelectorAll('[data-motion]').forEach(el=>{let o={};try{o=JSON.parse(el.dataset.motionOptions||'{}')}catch(e){}
    el.dataset.motion.split(' ').forEach(n=>{if(M[n]){M[n](el,o,ctx);el.dispatchEvent(new Event('crom:ready'))}})});
  R.classList.remove('motion-pre')}
mount(document);
