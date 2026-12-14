(()=>{const signal=window.pageLifecycle.signal,on=(e,t,f,o={})=>e.addEventListener(t,f,{...o,signal}),root=document.querySelector('.about-editorial'),main=root.querySelector('main'),sections=[...main.querySelectorAll(':scope>section')],reduced=matchMedia('(prefers-reduced-motion: reduce)'),palette=[[242,232,207],[147,213,211],[242,232,207]];let frame=0;const clamp=x=>Math.max(0,Math.min(1,x)),smooth=t=>(t=clamp(t),t*t*(3-2*t));
const els=[...root.querySelectorAll('[data-zh]')];function language(){const zh=localStorage.getItem('portfolio-language')==='zh';els.forEach(e=>e.textContent=zh?e.dataset.zh:e.dataset.en)}on(document.querySelector('#lang'),'click',language);language();
function paint(){frame=0;const h=innerHeight,y=scrollY+h*.52;let c=palette[0];for(let i=1;i<sections.length;i++){const boundary=sections[i].getBoundingClientRect().top+scrollY,band=Math.min(h*.52,sections[i].offsetHeight*.8,sections[i-1].offsetHeight*.8),t=smooth((y-boundary+band/2)/Math.max(1,band));c=c.map((v,j)=>v+(palette[i][j]-v)*t)}main.style.setProperty('--scroll-paper',`rgb(${c.map(Math.round).join(',')})`)}function schedule(){if(!frame&&!signal.aborted)frame=requestAnimationFrame(paint)}on(window,'scroll',schedule,{passive:true});on(window,'resize',schedule);const ro=new ResizeObserver(schedule);sections.forEach(s=>ro.observe(s));document.fonts.ready.then(()=>{if(!signal.aborted)schedule()});
const observers=[];
// Reveal each content block once per visit; scrolling back never hides it.
if(!reduced.matches){
 const targets=[...root.querySelectorAll('.ab-hero-copy > *, .ab-portrait, .ab-folio, .ab-philo-top > *, .ab-principle, .ab-philo-end, .ab-more-heading > *, .ab-module, .ab-more-end')];
 targets.forEach(el=>el.classList.add('ab-scroll-item'));
 root.classList.add('ab-scroll-ready');
 const reveal=el=>el.classList.add('ab-scroll-seen');
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){reveal(entry.target);observer.unobserve(entry.target)}
 }),{rootMargin:'0px 0px -20% 0px',threshold:0});
 targets.forEach(el=>{if(el.getBoundingClientRect().top<=innerHeight*.8)reveal(el);else observer.observe(el)});
 on(root,'focusin',event=>{const el=event.target.closest('.ab-scroll-item');if(el){reveal(el);observer.unobserve(el)}});
 observers.push(observer);
}
if(!reduced.matches){root.classList.add('motion-ready','stamp-motion');for(const [sel,cls,threshold] of [['.ab-postal-mark','landed',.65],['.ab-module-stamp','pressed',.28]]){const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add(cls);ob.unobserve(e.target)}}),{threshold});root.querySelectorAll(sel).forEach(e=>ob.observe(e));observers.push(ob)}}signal.addEventListener('abort',()=>{cancelAnimationFrame(frame);ro.disconnect();observers.forEach(o=>o.disconnect())},{once:true});paint();})();
