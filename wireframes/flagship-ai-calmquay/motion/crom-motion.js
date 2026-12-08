/* crom-motion.js: kernel + reveal + scroll-story + flow-cards. Self-hosted, no dependencies, no network. */
const R=document.documentElement,Q=location.search;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||/[?&]motion=off/.test(Q);
const cl=v=>v<0?0:v>1?1:v;
const io=(el,cb,m)=>{const o=new IntersectionObserver(es=>es.forEach(e=>cb(e.isIntersecting)),{rootMargin:m||'0px'});o.observe(el);return o};
const progress=el=>{const r=el.getBoundingClientRect(),vh=innerHeight,span=r.height-vh;
  return span>vh*.5?cl(-r.top/span):cl((vh*.8-r.top)/(r.height*.55))};
const ctx={reduced,coarse:matchMedia('(pointer: coarse)').matches,observe:io,progress};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const M={
reveal(el){if(ctx.reduced)return;el.classList.add('rv');const o=io(el,v=>{if(v){el.classList.add('in');o.disconnect()}},'0px 0px -12% 0px')},
'scroll-story'(el){if(ctx.reduced)return;let q=0;const f=()=>{q=0;el.style.setProperty('--p',progress(el).toFixed(3))};
  addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(f)},{passive:true});f()},
'flow-cards'(el,o){if(ctx.reduced)return;
  const mv=[...el.querySelectorAll('[data-ghost]')];let it=[],p=0,on=true,forced=null,fy=0,raf=0;
  const meas=()=>{el.classList.add('fc-measure');it=mv.filter(m=>m.offsetParent).map(m=>{const g=el.querySelector(m.dataset.ghost),
    a=g.getBoundingClientRect(),b=m.getBoundingClientRect(),s=getComputedStyle(g),v=n=>parseFloat(s.getPropertyValue(n))||0;
    return{m,g,dx:a.left+a.width/2-(b.left+b.width/2),dy:a.top+a.height/2-(b.top+a.height/2),oy:a.height/2,r:v('--r'),z:v('--z'),b:v('--b'),
      me:m.querySelector('.meta'),re:m.querySelector('.reply'),tk:m.querySelector('.tick')}});
    it.forEach(i=>i.m.style.transformOrigin='50% '+i.oy+'px');el.classList.remove('fc-measure');set(p)};
  const set=v=>{p=v;const n=it.length,st=o.stagger,sp=o.span||.3;
    it.forEach((i,k)=>{const l=cl((v-(st!=null?k*st:k/n*.7))/sp),e=ease(l),c=1-e,arc=Math.sin(Math.PI*l)*(o.arc||-40),a=cl((l-.85)/.15);
      i.m.style.transform='translate3d('+(i.dx*c).toFixed(1)+'px,'+(i.dy*c+arc).toFixed(1)+'px,'+(i.z*c).toFixed(1)+'px) rotateX('+(8*c).toFixed(2)+'deg) rotate('+(i.r*c).toFixed(2)+'deg)';
      i.m.style.filter=i.b*c>.05?'blur('+(i.b*c).toFixed(2)+'px)':'';
      i.m.classList.toggle('flying',l>0&&l<1);
      if(i.re){i.re.style.opacity=a;i.me.style.opacity=1-a}if(i.tk)i.tk.style.opacity=a;
      i.g.style.opacity=((o.ghost!=null?o.ghost:.12)*cl(l*4)).toFixed(3)});
    const sw=el.querySelector('[role=switch]');if(sw)sw.setAttribute('aria-checked',v>.5)};
  const tween=(to,ms)=>{const f=p,t0=performance.now();cancelAnimationFrame(raf);
    const step=t=>{const k=cl((t-t0)/ms);set(f+(to-f)*k);if(k<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};
  meas();R.classList.remove('motion-pre');
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(meas,150)},{passive:true});
  if(o.auto){const t0=performance.now()+o.auto.delay;const step=t=>{const k=cl((t-t0)/o.auto.ms);set(k);if(k<1)requestAnimationFrame(step);else el.dispatchEvent(new Event('crom:done'))};requestAnimationFrame(step);return}
  io(el,v=>on=v);
  const story=el.closest('[data-motion~="scroll-story"]')||el;let q=0;
  const f=()=>{q=0;if(!on)return;if(forced!=null){if(Math.abs(scrollY-fy)<32)return;forced=null}set(progress(story))};
  addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(f)},{passive:true});f();
  const sw=el.querySelector('[role=switch]');
  if(sw)sw.addEventListener('click',()=>{forced=p>.5?0:1;fy=scrollY;tween(forced,600)})}
};
export function mount(root){R.classList.add('motion-on');
  root.querySelectorAll('[data-motion]').forEach(el=>{let o={};try{o=JSON.parse(el.dataset.motionOptions||'{}')}catch(e){}
    el.dataset.motion.split(' ').forEach(n=>{if(M[n]){M[n](el,o,ctx);el.dispatchEvent(new Event('crom:ready'))}})});
  R.classList.remove('motion-pre')}
mount(document);
