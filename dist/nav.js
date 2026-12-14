/* Hide three seconds after leaving the top, even during continuous scrolling. */
(()=>{const signal=window.pageLifecycle.signal;const header=document.querySelector('.header');if(!header)return;
const on=(target,type,fn,options={})=>target.addEventListener(type,fn,{...options,signal});let timer=null,atTop=false;
const pull=document.createElement('button');pull.type='button';pull.className='nav-pull';pull.setAttribute('aria-label','Show navigation');pull.setAttribute('aria-expanded','false');pull.innerHTML='<svg viewBox="0 0 20 12" aria-hidden="true"><path d="M3 3 L10 9 L17 3"/></svg>';header.after(pull);
function syncPull(){pull.classList.toggle('is-visible',header.classList.contains('nav-hidden'));pull.setAttribute('aria-expanded',String(!header.classList.contains('nav-hidden')))}
const observer=new MutationObserver(syncPull);observer.observe(header,{attributes:true,attributeFilter:['class']});syncPull();on(pull,'pointerenter',e=>{if(e.pointerType!=='mouse')return;cancel();reveal()});on(pull,'click',()=>{cancel();reveal();if(matchMedia('(hover:hover) and (pointer:fine)').matches)header.querySelector('a')?.focus()});signal.addEventListener('abort',()=>{observer.disconnect();pull.remove()},{once:true});
const isWork=document.body.classList.contains('works-page');const scrollRoot=document.getElementById('worksScroll')||window;const scrollPosition=()=>scrollRoot===window?window.scrollY:scrollRoot.scrollTop;
function cancel(){if(timer!==null){clearTimeout(timer);timer=null}}
function reveal(){header.classList.remove('nav-hidden')}
function schedule(){if((!isWork&&scrollPosition()<=0)||atTop||(matchMedia('(hover:hover) and (pointer:fine)').matches&&header.matches(':hover'))||header.matches(':focus-within')||header.classList.contains('nav-hidden')||timer!==null)return;timer=setTimeout(()=>{timer=null;if((isWork||scrollPosition()>0)&&!atTop&&!(matchMedia('(hover:hover) and (pointer:fine)').matches&&header.matches(':hover'))&&!header.matches(':focus-within'))header.classList.add('nav-hidden')},3000)}
on(scrollRoot,'scroll',()=>{if(!isWork&&scrollPosition()<=0){cancel();reveal()}else schedule()},{passive:true});
on(document,'pointermove',e=>{if(e.pointerType!=='mouse')return;const next=e.clientY<=22;if(next&&!atTop){atTop=true;cancel();reveal()}else if(!next&&atTop){atTop=false;schedule()}},{passive:true});
on(header,'pointerenter',e=>{if(e.pointerType!=='mouse')return;cancel();reveal()});on(header,'pointerleave',()=>{atTop=false;schedule()});
on(header,'pointerdown',()=>{cancel();reveal()});on(header,'click',()=>{cancel();reveal();schedule()});
on(header,'focusin',()=>{cancel();reveal()});on(header,'focusout',()=>queueMicrotask(()=>{if(!signal.aborted)schedule()}));
signal.addEventListener('abort',cancel,{once:true});schedule();})();

/* A touch opening gesture must never activate a link beneath the pull handle. */
(()=>{const signal=window.pageLifecycle.signal,states=new Map();const touch=()=>matchMedia('(hover:none), (pointer:coarse)').matches;
function register(nav){if(states.has(nav))return;const state={hidden:null,timer:0};states.set(nav,state);const hidden=()=>nav.matches('.nav-hidden,.ce-nav-hidden');const unlock=()=>{if(!hidden()){nav.inert=false;nav.removeAttribute('data-touch-locked')}};
const sync=()=>{const next=hidden();if(next===state.hidden)return;const was=state.hidden;state.hidden=next;clearTimeout(state.timer);if(!touch()){nav.inert=false;nav.removeAttribute('data-touch-locked');return}if(next||was===true){nav.inert=true;nav.setAttribute('data-touch-locked','');if(!next)state.timer=setTimeout(unlock,600)}else unlock()};
const ob=new MutationObserver(sync);ob.observe(nav,{attributes:true,attributeFilter:['class']});nav.addEventListener('transitionend',e=>{if(e.target===nav&&e.propertyName==='transform')unlock()},{signal});nav.addEventListener('click',e=>{if(touch()&&(hidden()||nav.hasAttribute('data-touch-locked'))){e.preventDefault();e.stopImmediatePropagation()}},{capture:true,signal});sync();signal.addEventListener('abort',()=>{ob.disconnect();clearTimeout(state.timer)},{once:true})}
const scan=()=>document.querySelectorAll('.header,.ce-nav').forEach(register);const ob=new MutationObserver(scan);ob.observe(document.body,{childList:true,subtree:true});scan();signal.addEventListener('abort',()=>ob.disconnect(),{once:true});})();
