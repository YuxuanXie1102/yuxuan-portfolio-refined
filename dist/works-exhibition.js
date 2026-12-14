(()=>{const signal=window.pageLifecycle.signal;const on=(el,type,fn,opts={})=>el.addEventListener(type,fn,{...opts,signal});

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let zh=localStorage.getItem('portfolio-language')==='zh';const viewport=document.querySelector('#viewport'),scroller=document.querySelector('#worksScroll'),sections=[...document.querySelectorAll('.collection')];
const isPhone=()=>viewport.clientWidth<=600,wait=ms=>new Promise(r=>setTimeout(r,reduced?0:ms));
function motion(el,frames,ms){if(reduced)return Promise.resolve();return el.animate(frames,{duration:ms,easing:'cubic-bezier(.22,.61,.36,1)',fill:'both'}).finished.catch(()=>{})}
function clean(el){el.getAnimations().forEach(a=>a.cancel())}
function setLanguage(){document.documentElement.lang=zh?'zh-CN':'en';for(const el of document.querySelectorAll('[data-en][data-zh]')){if(!zh&&el.matches('.ticket h2,.object-title')){const words=el.dataset.en.split(' ');el.replaceChildren(document.createTextNode(words.slice(0,-1).join(' ')),document.createElement('br'),document.createTextNode(words.at(-1)))}else el.textContent=zh?el.dataset.zh:el.dataset.en}}
setLanguage();
const langButton=document.querySelector('#lang');on(langButton,'click',()=>{zh=localStorage.getItem('portfolio-language')==='zh';setLanguage()});
const measure=()=>{};
const textures=document.createElement('div');textures.className='works-textures';textures.setAttribute('aria-hidden','true');textures.innerHTML='<i class=texture-dots></i><i class=texture-grid></i><i class=texture-waves></i>';scroller.prepend(textures);
const collectionColors=[[242,232,207],[232,201,182],[147,213,211]];
function paintBackground(r){
 const y=scroller.scrollTop,h=scroller.clientHeight;
 const ranges=sections.map(s=>{const b=s.getBoundingClientRect(),start=y+b.top-r.top;return {start,end:Math.max(start,start+b.height-h)}});
 let rgb=collectionColors[0],weights=[1,0,0];
 for(let i=0;i<ranges.length-1;i++){
  const a=ranges[i],b=ranges[i+1];
  if(y<=a.end+1){rgb=collectionColors[i];weights=weights.map((_,j)=>j===i?1:0);break}
  if(y>=b.start-1){rgb=collectionColors[i+1];weights=weights.map((_,j)=>j===i+1?1:0);continue}
  const raw=Math.max(0,Math.min(1,(y-a.end)/Math.max(1,b.start-a.end)));
  const t=raw*raw*(3-2*raw);
  rgb=collectionColors[i].map((c,j)=>Math.round(c+(collectionColors[i+1][j]-c)*t));weights=weights.map((_,j)=>j===i?1-t:j===i+1?t:0);break;
 }
 scroller.style.setProperty('--scroll-bg',`rgb(${rgb.join(',')})`);weights.forEach((v,i)=>scroller.style.setProperty('--texture-'+i,v));scroller.style.setProperty('--texture-y',(-y*.18)+'px');
}
let raf=0;function paintSections(){raf=0;const r=scroller.getBoundingClientRect(),center=r.top+r.height/2;paintBackground(r);for(const s of sections){const b=s.getBoundingClientRect();const delta=(b.top+b.height/2-center)/Math.max(1,r.height);const v=Math.max(0,Math.min(1,(Math.abs(delta)-.10)/.80));const eased=v*v*(3-2*v);s.style.setProperty('--section-opacity',reduced?1:1-.88*eased);s.style.setProperty('--section-y',reduced?'0px':`${Math.max(-1,Math.min(1,delta))*22}px`)}}
function schedule(){if(!raf)raf=requestAnimationFrame(paintSections)}
function resizeStage(){document.documentElement.style.setProperty('--stage-h',scroller.clientHeight+'px');measure();schedule()}
const stageObserver=new ResizeObserver(resizeStage);stageObserver.observe(scroller);const sectionObserver=new ResizeObserver(schedule);sections.forEach(s=>sectionObserver.observe(s));signal.addEventListener('abort',()=>{stageObserver.disconnect();sectionObserver.disconnect();cancelSettle();if(raf)cancelAnimationFrame(raf)},{once:true});resizeStage();on(scroller,'scroll',()=>{schedule();queueSettle()},{passive:true});
function nearest(){const r=scroller.getBoundingClientRect();return sections.reduce((a,b)=>Math.abs(b.getBoundingClientRect().top+b.offsetHeight/2-r.top-r.height/2)<Math.abs(a.getBoundingClientRect().top+a.offsetHeight/2-r.top-r.height/2)?b:a)}
// V7: after a gesture settles, animate to the nearest full-screen collection.
// Tall sections (short mobile viewports) and expanded collections remain freely readable.
const SNAP_IDLE=180,SNAP_MS=680,SNAP_ADVANCE=.25;
let settleTimer=0,snapFrame=0,snapRunning=false,contact=false,lastAnchor=null;
function rangeFor(s){const r=scroller.getBoundingClientRect(),b=s.getBoundingClientRect(),h=scroller.clientHeight;const start=scroller.scrollTop+b.top-r.top;return {s,start,end:Math.max(start,start+b.height-h)}}
function cancelSettle(){clearTimeout(settleTimer);settleTimer=0;if(snapFrame)cancelAnimationFrame(snapFrame);snapFrame=0;snapRunning=false}
function animateSnap(target){cancelSettle();const from=scroller.scrollTop,max=Math.max(0,scroller.scrollHeight-scroller.clientHeight);target=Math.max(0,Math.min(max,target));
 if(reduced||Math.abs(target-from)<2){scroller.scrollTop=target;schedule();return}
 snapRunning=true;const start=performance.now();
 function frame(now){const t=Math.min(1,(now-start)/SNAP_MS);const eased=1-Math.pow(1-t,3);scroller.scrollTop=from+(target-from)*eased;schedule();if(t<1)snapFrame=requestAnimationFrame(frame);else{scroller.scrollTop=target;snapFrame=0;snapRunning=false;schedule()}}
 snapFrame=requestAnimationFrame(frame);
}
function settle(){settleTimer=0;if(snapRunning||contact||scroller.classList.contains('free-scroll'))return;
 const y=scroller.scrollTop,h=scroller.clientHeight,rs=sections.map(rangeFor),max=scroller.scrollHeight-h;
 // A short viewport may show only part of a collection; do not pull the user away from its contents.
 const inside=rs.findIndex(a=>y>=a.start-2&&y<=a.end+2);
 if(inside>=0){lastAnchor=inside;return}
 if(y>=max-2){lastAnchor=null;return}
 const choices=rs.map((a,i)=>({i,target:Math.max(a.start,Math.min(a.end,y))}));
 choices.push({i:null,target:max});
 let best=choices.reduce((a,b)=>Math.abs(b.target-y)<Math.abs(a.target-y)?b:a);
 // A deliberate partial swipe advances after a quarter-screen instead of requiring half a screen.
 if(lastAnchor!==null){const a=rs[lastAnchor];const dir=y>a.end?1:y<a.start?-1:0;const next=lastAnchor+dir;
  if(dir&&next>=0&&next<rs.length){const b=rs[next],edge=dir>0?a.end:a.start,goal=dir>0?b.start:b.end;
   if(Math.abs(y-edge)>=Math.abs(goal-edge)*SNAP_ADVANCE&&Math.abs(y-edge)<=Math.abs(goal-edge)+2)best={i:next,target:goal};
  }
 }
 lastAnchor=best.i;animateSnap(best.target);
}
function queueSettle(){clearTimeout(settleTimer);if(snapRunning||contact||scroller.classList.contains('free-scroll'))return;settleTimer=setTimeout(settle,SNAP_IDLE)}
on(scroller,'wheel',cancelSettle,{passive:true});
on(scroller,'pointerdown',()=>{contact=true;cancelSettle()},{passive:true});
on(window,'pointerup',()=>{if(contact){contact=false;queueSettle()}},{passive:true});
on(window,'pointercancel',()=>{contact=false;queueSettle()},{passive:true});
on(scroller,'touchstart',()=>{contact=true;cancelSettle()},{passive:true});
on(scroller,'touchend',()=>{contact=false;queueSettle()},{passive:true});
on(scroller,'touchcancel',()=>{contact=false;queueSettle()},{passive:true});
on(scroller,'keydown',e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key))cancelSettle()});
function alignSection(s,smooth=true){cancelSettle();const a=rangeFor(s);lastAnchor=sections.indexOf(s);if(smooth)animateSnap(a.start);else{scroller.scrollTop=Math.max(0,a.start);schedule()}}
function syncSnap(){cancelSettle();scroller.classList.toggle('free-scroll',sections.some(s=>s.querySelector('[aria-expanded=true]')));schedule();measure()}
for(const s of sections){
 const obj=s.querySelector('.object-card'),panel=s.querySelector('.panel'),close=panel.querySelector('.close-ticket'),slides=[...panel.querySelectorAll('.project-slide')],prev=panel.querySelector('.project-prev'),next=panel.querySelector('.project-next'),count=panel.querySelector('.project-count');let busy=false,current=0,switching=false;
 function display(i){current=((i%slides.length)+slides.length)%slides.length;slides.forEach((el,j)=>el.hidden=j!==current);prev.disabled=false;next.disabled=false;count.textContent=String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')}
 async function change(i){if(switching||busy||slides.length<=1||i===current)return;switching=true;const direction=i>current?1:-1;const old=slides[current];await motion(old,[{opacity:1,transform:'translateX(0)'},{opacity:0,transform:`translateX(${-direction*12}px)`}],160);clean(old);display(i);const now=slides[current];await motion(now,[{opacity:0,transform:`translateX(${direction*14}px)`},{opacity:1,transform:'none'}],300);clean(now);switching=false;schedule()}
 prev.onclick=()=>change(current-1);next.onclick=()=>change(current+1);
 on(panel,'keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();change(current+(e.key==='ArrowRight'?1:-1))}});
 function resetEnvelope(){obj.className='envelope object-card'}
 obj.onclick=async()=>{if(busy)return;busy=true;obj.setAttribute('aria-expanded','true');syncSnap();
  if(s.classList.contains('digital')){const stub=obj.querySelector('.stub'),main=obj.querySelector('.ticket-main');await Promise.all([motion(stub,[{transform:'translateX(0)',opacity:1},{transform:isPhone()?'translate(0,20px) rotate(2deg)':'translate(22px,-9px) rotate(6deg)',opacity:0}],430),motion(main,[{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX(-8px)'}],480)]);clean(stub);clean(main)}
  else if(s.classList.contains('creative')){const mark=obj.querySelector('.postmark');await motion(mark,[{opacity:0,transform:'translateY(-28px) scale(1.8) rotate(-18deg)'},{opacity:.9,transform:'translateY(0) scale(.96) rotate(-12deg)',offset:.78},{opacity:.85,transform:'scale(1) rotate(-12deg)'}],360);obj.classList.add('stamped');clean(mark);await wait(170);await motion(obj,[{opacity:1},{opacity:0,transform:'translateY(-6px)'}],300)}
  else{obj.classList.add('opening');await wait(440);obj.classList.add('extract');await wait(960);await motion(obj,[{opacity:1},{opacity:0}],220)}
  obj.hidden=true;clean(obj);if(s.classList.contains('visual'))resetEnvelope();display(0);panel.hidden=false;alignSection(s,false);await motion(panel,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],430);clean(panel);busy=false;close.focus({preventScroll:true});schedule();measure();
 };
 close.onclick=async()=>{if(busy||switching)return;busy=true;await motion(panel,[{opacity:1},{opacity:0,transform:'translateY(8px)'}],260);panel.hidden=true;clean(panel);obj.hidden=false;obj.classList.remove('stamped');alignSection(s,false);
  if(s.classList.contains('visual')){obj.classList.add('opening','extract','returning');await wait(1100);resetEnvelope()}
  else{await motion(obj,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],350);clean(obj)}
  obj.setAttribute('aria-expanded','false');syncSnap();alignSection(s,true);busy=false;obj.focus({preventScroll:true});
 };
 display(0);
}
requestAnimationFrame(()=>{lastAnchor=sections.indexOf(nearest());schedule()});

})();