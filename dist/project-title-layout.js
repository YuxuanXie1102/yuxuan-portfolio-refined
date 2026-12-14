/* Keep every Latin word intact, fitting only when its actual rendered width needs it. */
(()=>{
window.fitProjectTitles=(root,signal)=>{
 const titles=[...root.querySelectorAll('h1,h2,h3')];
 for(const title of titles){
  const walk=node=>{for(const child of [...node.childNodes]){
   if(child.nodeType===3){
    const parts=child.textContent.split(/([A-Za-zÀ-ž0-9]+(?:[’'&-][A-Za-zÀ-ž0-9]+)*)/g);if(parts.length<2)continue;
    const fragment=document.createDocumentFragment();parts.forEach((part,i)=>{if(i%2){const word=document.createElement('span');word.className='ce-title-word';word.textContent=part;fragment.append(word)}else fragment.append(document.createTextNode(part))});child.replaceWith(fragment);
   }else if(child.nodeType===1&&!child.classList.contains('ce-title-word'))walk(child);
  }};walk(title);
 }
 let frame=0;const fit=()=>{frame=0;if(signal.aborted)return;
  for(const title of titles){
   title.style.removeProperty('font-size');
   const available=title.getBoundingClientRect().width;
   const longest=Math.max(0,...[...title.querySelectorAll('.ce-title-word')].map(word=>word.getBoundingClientRect().width));
   if(available>0&&longest>available-4){const size=parseFloat(getComputedStyle(title).fontSize);title.style.fontSize=Math.floor(size*(available-4)/longest)+'px'}
  }
 };
 const schedule=()=>{if(!frame&&!signal.aborted)frame=requestAnimationFrame(fit)};
 const widths=new WeakMap();const observer=new ResizeObserver(entries=>{for(const entry of entries){const width=entry.contentRect.width;if(widths.get(entry.target)!==width){widths.set(entry.target,width);schedule()}}});
 titles.forEach(title=>observer.observe(title));
 window.addEventListener('resize',schedule,{passive:true,signal});
 document.fonts?.addEventListener('loadingdone',schedule,{signal});document.fonts?.ready.then(schedule);schedule();
 signal.addEventListener('abort',()=>{observer.disconnect();if(frame)cancelAnimationFrame(frame)},{once:true});
};
})();
