window.refineCaseLayout=lang=>{
document.querySelectorAll('#detail .case-step, #detail #d-outcome').forEach((section,i)=>{section.classList.add('paper-chapter');section.dataset.paper=String(i%4)});
document.querySelectorAll('.bite-layout-group').forEach(group=>group.replaceWith(...group.childNodes));
document.querySelectorAll('.case-image-link[href]').forEach(link=>{const button=document.createElement('button');button.type='button';button.className=link.className;button.setAttribute('aria-label',(lang==='zh'?'放大图片：':'Enlarge image: ')+(link.querySelector('img')?.alt||''));button.append(...link.childNodes);link.replaceWith(button)});
const labels={
'd-overview':['Introduction','项目简介'],'d-role':['Contribution','个人职责'],'d-outcome':['Outcome & learning','成果与收获'],
'case-concept':['Problem framing','明确问题'],'case-data':['API research & testing','数据研究与验证'],'case-flow':['Experience design','体验设计'],'case-interface':['Visual development','视觉迭代'],'case-constraints':['Constraints & decisions','限制与取舍'],
'doc-origin':['Story development','故事发展'],'doc-format':['Narrative & visual direction','叙事与视觉方向'],'doc-assets':['Production & iteration','制作与迭代'],'doc-editing':['Post-production','后期制作']
};
for(const [id,label] of Object.entries(labels)){
 const section=document.getElementById(id);const heading=section?.querySelector(':scope > h3');if(!heading)continue;
 if(id==='case-flow'){const lines=lang==='zh'?['同一台设备，','一段连贯的流程。']:['One shared device.','One connected journey.'];heading.innerHTML=lines.map(line=>`<span class="case-title-line">${line}</span>`).join('');}
 let eyebrow=section.querySelector(':scope > .case-eyebrow');if(!eyebrow){eyebrow=document.createElement('div');eyebrow.className='case-eyebrow';heading.before(eyebrow)}eyebrow.textContent=label[lang==='zh'?1:0];
}
};
