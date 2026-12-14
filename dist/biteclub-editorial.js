/* Layout experiment scoped to BiteClub; the other case studies retain their layout. */
window.composeBiteClub=()=>{
 const detail=document.getElementById('detail');const isBite=detail.dataset.project==='biteclub';
 document.querySelectorAll('.bite-layout-group').forEach(group=>group.replaceWith(...group.childNodes));
 if(!isBite)return;
 const group=(parent,nodes,className)=>{nodes=nodes.filter(Boolean);if(!nodes.length)return;const wrap=document.createElement('div');wrap.className='bite-layout-group '+className;nodes[0].before(wrap);nodes.forEach(n=>wrap.append(n));return wrap};
 const get=(id,sel)=>document.querySelector('#'+id+' '+sel);
 const overview=document.getElementById('d-overview');group(overview,[overview.querySelector('.case-eyebrow'),overview.querySelector('h3')],'bite-section-heading');
 const concept=document.getElementById('case-concept');const conceptCopy=group(concept,[concept.querySelector('.case-eyebrow'),concept.querySelector('h3'),concept.querySelector('p'),concept.querySelector('aside')],'bite-concept-copy');group(concept,[conceptCopy,concept.querySelector('.case-figure')],'bite-origin-spread');
 const flow=document.getElementById('case-flow');const flowHead=group(flow,[flow.querySelector('.case-eyebrow'),flow.querySelector('h3')],'bite-section-heading');group(flow,[flowHead,flow.querySelector('p')],'bite-flow-heading');
 const constraints=document.getElementById('case-constraints');const subheads=[...constraints.querySelectorAll(':scope > h4')];const cards=subheads.map(h=>group(constraints,[h,h.nextElementSibling],'bite-limit-card'));group(constraints,cards,'bite-limit-grid');
};
