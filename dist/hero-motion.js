(()=>{const pageSignal=window.pageLifecycle.signal;const on=(target,type,fn,options)=>target.addEventListener(type,fn,{...options,signal:pageSignal});
(()=>{if(!document.getElementById('orbitSvg'))return;let heroVisible=true;const heroObserver=new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting});heroObserver.observe(document.querySelector('.orbit-hero'));pageSignal.addEventListener('abort',()=>heroObserver.disconnect(),{once:true});
const config={lettercase:{value:'title'},font:{value:'oleo'},intensity:{value:65},orbitHover:{value:80},depth:{value:75},spin:{value:40},autoTilt:{checked:true},tiltCycle:{value:24},tilt:{value:0},tiltVal:{value:0}};const $=id=>config[id]||document.getElementById(id), reduce=matchMedia('(prefers-reduced-motion: reduce)');let letters=[], centers=[], keyPos=.5;function build(){const n=$('name');n.replaceChildren();const word=$('lettercase').value==='upper'?'YUXUAN XIE':'Yuxuan Xie';for(const ch of word){const s=document.createElement('span');s.className=ch===' '?'space':'letter';s.textContent=ch===' '?'':ch;s.setAttribute('aria-hidden','true');n.append(s)}letters=[...n.querySelectorAll('.letter')];n.style.fontFamily=$('font').value==='oleo'?"var(--art)":"var(--label)";n.style.fontWeight=$('font').value==='oleo'?'700':'400';requestAnimationFrame(measure)}function measure(){centers=letters.map(e=>{const r=e.getBoundingClientRect();return r.left+r.width/2})}function reset(){letters.forEach(e=>{for(const p of ['--sx','--sy','--dy','--stroke'])e.style.removeProperty(p)});requestAnimationFrame(measure)}function pressure(x){if(reduce.matches)return;const range=Math.max(50,$('name').getBoundingClientRect().width*.19), intensity=+$('intensity').value/100;letters.forEach((e,i)=>{const f=Math.exp(-Math.pow((x-centers[i])/range,2)*2)*intensity;e.style.setProperty('--sx',1+f*.13);e.style.setProperty('--sy',1+f*.42);e.style.setProperty('--dy',`${-f*3}px`);e.style.setProperty('--stroke',`${f*1.15}px`)})}const area=$('pressure');on(area,'pointerenter',measure);on(area,'pointermove',e=>pressure(e.clientX));on(area,'pointerleave',reset);on(area,'pointerup',e=>{if(e.pointerType!=='mouse')reset()});on(area,'pointercancel',reset);on(area,'keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();keyPos=Math.max(0,Math.min(1,keyPos+(e.key==='ArrowLeft'?-.1:.1)));const r=$('name').getBoundingClientRect();pressure(r.left+r.width*keyPos)}});on(area,'blur',reset);on(window,'resize',reset);build();document.fonts.ready.then(reset);
// Project a rotating circular orbit onto the portrait plane. The back half is drawn first.
const NS='http://www.w3.org/2000/svg';const orbitPhrase='DESIGN WITH CURIOSITY ✦ YUXUAN XIE ✦ ';const chars=[...orbitPhrase];const glyphs=chars.map(ch=>{const n=document.createElementNS(NS,'text');n.setAttribute('class','orbit-glyph');n.textContent=ch===' '?'\u00a0':ch==='✦'?'✦':ch;return n;});let orbitPhase=.3, orbitLast=0, orbitPaused=false, orbitDir=1, tiltPhase=0, currentTilt=0;
// Hover uses SVG coordinates, so the effect stays consistent at every screen size.
const orbitSvg=$('orbitSvg');
let orbitPointer=null;
const hoverScales=chars.map(()=>0);
const hoverGain=()=>Number($('orbitHover').value)/100;
function trackOrbitPointer(e){
  if(e.pointerType==='touch'||reduce.matches)return;
  orbitPointer={x:e.clientX,y:e.clientY};
}
on(orbitSvg,'pointerenter',trackOrbitPointer);
on(orbitSvg,'pointermove',trackOrbitPointer);
on(orbitSvg,'pointerleave',()=>orbitPointer=null);
on(orbitSvg,'pointercancel',()=>orbitPointer=null);
on(window,'blur',()=>orbitPointer=null);
function localOrbitPointer(){
  if(!orbitPointer||reduce.matches)return null;
  const matrix=orbitSvg.getScreenCTM();
  if(!matrix)return null;
  const p=orbitSvg.createSVGPoint();p.x=orbitPointer.x;p.y=orbitPointer.y;
  return p.matrixTransform(matrix.inverse());
}
function orbitPoint(t){const z=Math.sin(t), scale=1+.10*z, x=-165*Math.cos(t)*scale,y=Number($('depth').value)*z*scale;const a=currentTilt*Math.PI/180;return {x:210+x*Math.cos(a)-y*Math.sin(a),y:170+x*Math.sin(a)+y*Math.cos(a),z,scale};}
function renderOrbit(dt=16){
  const back=$('orbitBack'),front=$('orbitFront'),pointer=localOrbitPointer();
  const points=glyphs.map((_,i)=>orbitPoint(orbitPhase+i*2*Math.PI/glyphs.length));
  // A rear glyph behind the portrait is not a hover target.
  const distances=points.map((p,i)=>pointer&&chars[i]!==' '&&(p.z>=0||Math.hypot(p.x-210,p.y-170)>110)?Math.hypot(p.x-pointer.x,p.y-pointer.y):Infinity);
  const near=Math.min(...distances)<28;
  const ease=1-Math.exp(-Math.max(0,dt)/95);
  glyphs.forEach((g,i)=>{
    const t=orbitPhase+i*2*Math.PI/glyphs.length,p=points[i],q=orbitPoint(t+.002),rot=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;
    const target=near?hoverGain()*Math.exp(-Math.pow(distances[i]/32,2)):0;
    hoverScales[i]=reduce.matches?0:hoverScales[i]+(target-hoverScales[i])*ease;
    const scale=p.scale*(1+hoverScales[i]);
    g.setAttribute('transform',`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${rot.toFixed(2)}) scale(${scale.toFixed(3)})`);
    const layer=p.z>=0?front:back;if(g.parentNode!==layer)layer.appendChild(g);
  });
}
function orbitTick(t){if(pageSignal.aborted)return;const dt=Math.min(50,t-(orbitLast||t));orbitLast=t;if(document.hidden||!heroVisible||document.querySelector('.detail.open')){requestAnimationFrame(orbitTick);return;}if(!orbitPaused&&!reduce.matches){orbitPhase+=orbitDir*dt/1000*2*Math.PI/Number($('spin').value);if($('autoTilt').checked){tiltPhase=(tiltPhase+dt/1000*2*Math.PI/Number($('tiltCycle').value))%(2*Math.PI);currentTilt=10*Math.sin(tiltPhase);$('tilt').value=Math.round(currentTilt);$('tiltVal').value=currentTilt.toFixed(1)+'°';}}renderOrbit(dt);requestAnimationFrame(orbitTick)}requestAnimationFrame(orbitTick);
})();
})();