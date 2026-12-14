/* Approved C staggered scroll fade and compact bridge; demo controls removed. */
(()=>{
const signal=window.pageLifecycle.signal;const reduce=matchMedia('(prefers-reduced-motion: reduce)');const on=(el,type,fn,opts={})=>el.addEventListener(type,fn,{...opts,signal});
const transition=document.getElementById('heroTransition'),hero=document.getElementById('hero'),ribbon=document.querySelector('.ribbon-space');
const clamp=x=>Math.max(0,Math.min(1,x));const smooth=x=>x*x*(3-2*x);
// Each interval is a portion of the same scroll distance, not a one-shot timer.
// Reversing scroll naturally reverses the order, even midway through a fade.
const copy=hero.querySelector('.hero-copy');
const layers=[
 [copy.querySelector('.eyebrow'),0,.52],
 [copy.querySelector('.pressure'),.10,.62],
 [copy.querySelectorAll('.eyebrow')[1],.20,.72],
 [copy.querySelector('p'),.30,.82],
 [copy.querySelector('.hero-actions'),.40,.92],
 [hero.querySelector('.orbit-stage'),.08,.80]
];
layers.forEach(([el],i)=>el.dataset.heroLayer=String(i));
let progress=0,target=0,raf=0,last=0;
function getTarget(){if(window.scrollY<=0)return 0;const y=window.scrollY,top=transition.getBoundingClientRect().top+y;const start=Math.max(0,top*.35,innerWidth<=700?top+hero.offsetHeight-innerHeight+70:0);return reduce.matches?0:clamp((y-start)/(hero.offsetHeight*.92));}
function fade(p,a,b){return smooth(clamp((p-a)/(b-a)));}
function render(p){const t=smooth(p),a=[147,213,211],b=[242,232,207];const shared=`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')})`;transition.parentElement.style.setProperty('--home-scroll-bg',shared);transition.style.setProperty('--bridge-blue',`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')})`);transition.style.setProperty('--bridge-end',`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*smooth(clamp(p*2)))).join(',')})`);transition.style.setProperty('--hero-opacity',1-t);
transition.style.setProperty('--decor-fade',1-fade(p,.14,.94));transition.style.setProperty('--meta-fade',1-fade(p,.35,.95));transition.style.setProperty('--ticker-fade',1-fade(p,.44,1));
layers.forEach(([el,a,b])=>{const f=fade(p,a,b);el.style.setProperty('--layer-opacity',1-f);el.style.setProperty('--layer-rise',`${-45*f}px`);el.dataset.hidden=String(f>=.999);});}
function tick(now){if(signal.aborted)return;const dt=Math.min(50,now-(last||now-16));last=now;progress+=(target-progress)*(1-Math.exp(-dt/95));if(Math.abs(target-progress)<.001){progress=target;raf=0;last=0;render(progress);return;}render(progress);raf=requestAnimationFrame(tick);}
function update(){target=getTarget();if(window.scrollY<=0){if(raf)cancelAnimationFrame(raf);raf=0;last=0;progress=0;render(0);return;}if(reduce.matches){if(raf)cancelAnimationFrame(raf);raf=0;last=0;progress=0;render(0);return;}if(!raf){last=0;raf=requestAnimationFrame(tick);}}
function layout(){const header=document.querySelector('.header');const available=innerHeight-header.offsetHeight-hero.offsetHeight-ribbon.offsetHeight;const compact=innerWidth<=700?Math.max(64,Math.min(80,available)):Math.max(80,Math.min(104,available));transition.style.setProperty('--bridge-height',compact+'px');update();}
on(window,'scroll',update,{passive:true});on(window,'resize',layout);on(reduce,'change',update);const observer=new ResizeObserver(layout);observer.observe(hero);document.fonts.ready.then(()=>{if(!signal.aborted)layout()});signal.addEventListener('abort',()=>{cancelAnimationFrame(raf);observer.disconnect()},{once:true});progress=target=getTarget();render(progress);layout();
// Settle near the hero/selected-work boundaries without interrupting a gesture.
let snapTimer=0,snapRAF=0,held=false,snapping=false,lastY=scrollY,direction=0;
function stopSnap(){clearTimeout(snapTimer);cancelAnimationFrame(snapRAF);snapRAF=0;snapping=false}
function settleHome(){if(signal.aborted||reduce.matches||held||window.siteMotion?.busy||document.querySelector('.detail.open')||location.hash==='#contact')return;const work=document.querySelector('.home-selected');if(!work)return;const end=work.getBoundingClientRect().top+scrollY-7,y=scrollY,reach=Math.min(innerHeight*.35,end*.42);let goal=null;if(direction<0&&y>0&&y<reach)goal=0;else if(direction>0&&y>Math.max(60,end-reach)&&y<end+40)goal=end;if(goal===null||Math.abs(goal-y)<2)return;snapping=true;const begin=performance.now();function step(now){if(signal.aborted)return;const t=Math.min(1,(now-begin)/620);window.scrollTo({top:y+(goal-y)*(1-Math.pow(1-t,3)),behavior:'instant'});if(t<1)snapRAF=requestAnimationFrame(step);else{snapping=false;snapRAF=0}}snapRAF=requestAnimationFrame(step)}
on(window,'scroll',()=>{const y=scrollY;if(!snapping){direction=Math.sign(y-lastY)||direction;clearTimeout(snapTimer);snapTimer=setTimeout(settleHome,180)}lastY=y},{passive:true});
on(window,'wheel',stopSnap,{passive:true});on(window,'pointerdown',()=>{held=true;stopSnap()},{passive:true});on(window,'pointerup',()=>{held=false;clearTimeout(snapTimer);snapTimer=setTimeout(settleHome,180)},{passive:true});on(window,'touchstart',()=>{held=true;stopSnap()},{passive:true});on(window,'touchend',()=>{held=false;snapTimer=setTimeout(settleHome,180)},{passive:true});on(window,'keydown',stopSnap);signal.addEventListener('abort',stopSnap,{once:true});
})();
