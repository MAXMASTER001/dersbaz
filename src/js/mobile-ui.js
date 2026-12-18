/* js/mobile-ui.js */
'use strict';
/* Telefonlarda aynı ders içeriği: açılır araçlar, dokunma alanları ve çizim yakınlaştırma. */
(()=>{
 const hud=document.getElementById('hud'),actions=hud&&hud.querySelector('.hud-actions'),app=document.getElementById('app');
 if(!hud||!actions||!app)return;
 const media=window.matchMedia('(max-width: 760px)');
 const toggle=document.createElement('button');toggle.type='button';toggle.id='mobile-tools-toggle';toggle.className='btn btn-sm btn-ghost';toggle.textContent='☰ Araçlar';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','mobile-hud-actions');actions.id='mobile-hud-actions';hud.insertBefore(toggle,actions);
 function tools(open,restore=false){hud.classList.toggle('mobile-tools-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'✕ Araçları kapat':'☰ Araçlar';if(restore)toggle.focus();}
 toggle.onclick=()=>tools(toggle.getAttribute('aria-expanded')!=='true');
 document.addEventListener('pointerdown',e=>{if(media.matches&&!hud.contains(e.target))tools(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true')tools(false,true);});
 actions.addEventListener('click',e=>{if(media.matches&&e.target.closest('button,a'))tools(false);});
 window.addEventListener('hashchange',()=>tools(false));media.addEventListener('change',()=>tools(false));
 const dialog=document.createElement('dialog');dialog.id='mobile-diagram-dialog';dialog.setAttribute('aria-labelledby','mobile-diagram-title');dialog.innerHTML='<div class="mobile-diagram-header"><h2 id="mobile-diagram-title">Çizimi yakından incele</h2><button type="button" class="btn btn-ghost" id="mobile-diagram-close">Kapat ✕</button></div><p>Çizimi yana ve aşağı kaydırabilirsin.</p><div class="mobile-diagram-size"><button type="button" class="btn btn-ghost" id="mobile-diagram-minus" aria-label="Çizimi küçült">−</button><button type="button" class="btn btn-ghost" id="mobile-diagram-plus" aria-label="Çizimi büyüt">＋</button></div><div class="mobile-diagram-scroll"></div>';document.body.appendChild(dialog);
 const zoomHost=dialog.querySelector('.mobile-diagram-scroll');let zoomWidth=720,opener=null;
 dialog.querySelector('#mobile-diagram-close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>{zoomHost.replaceChildren();if(opener&&opener.isConnected)opener.focus();});
 function resizeZoom(delta){zoomWidth=Math.max(320,Math.min(1600,zoomWidth+delta));const svg=zoomHost.querySelector('svg');if(svg)svg.style.width=zoomWidth+'px';}
 dialog.querySelector('#mobile-diagram-minus').onclick=()=>resizeZoom(-160);dialog.querySelector('#mobile-diagram-plus').onclick=()=>resizeZoom(160);
 function openDiagram(source,button){if(!source||!source.isConnected)return;const copy=source.cloneNode(true),renamed=new Map();[copy,...copy.querySelectorAll('[id]')].forEach(el=>{if(el.id){const old=el.id;el.id=old+'-mobile-zoom';renamed.set(old,el.id);}});[copy,...copy.querySelectorAll('*')].forEach(el=>{for(const attr of [...el.attributes]){let value=attr.value;for(const [old,id]of renamed){value=value.split('url(#'+old+')').join('url(#'+id+')');if((attr.name==='href'||attr.name==='xlink:href')&&value==='#'+old)value='#'+id;}if(value!==attr.value)el.setAttribute(attr.name,value);}});copy.removeAttribute('width');copy.removeAttribute('height');copy.style.cssText='display:block;min-width:0;max-width:none;height:auto;';zoomHost.replaceChildren(copy);zoomWidth=720;resizeZoom(0);opener=button;if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');}
 const visuals='.cf-diagram,.if-diagram,.ara-drawing,.sg-drawing,.em-drawing,.bm-model,.bond-molecule,.bond-lewis,.pp-model,.ai-lab,.mw-target-model';
 function enhance(){
 app.querySelectorAll('table.pf-data').forEach(table=>{if(table.parentElement.classList.contains('mobile-table-scroll'))return;const wrap=document.createElement('div');wrap.className='mobile-table-scroll';wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Ders tablosu; tüm sütunları görmek için yana kaydır');table.before(wrap);wrap.appendChild(table);});
 app.querySelectorAll(visuals).forEach(box=>{if(!box.querySelector('svg')||box.querySelector(':scope > .mobile-diagram-zoom'))return;const button=document.createElement('button');button.type='button';button.className='btn btn-sm btn-ghost mobile-diagram-zoom';button.textContent='⤢ Çizimi büyüt';button.onclick=()=>openDiagram(box.querySelector('svg'),button);box.appendChild(button);});
 const notes=document.getElementById('lesson-notes');if(notes&&!notes.querySelector('#mobile-notes-return')){const back=document.createElement('button');back.id='mobile-notes-return';back.type='button';back.className='btn btn-sm btn-ghost';back.textContent='↑ Derse dön';back.onclick=()=>app.scrollIntoView({behavior:'smooth',block:'start'});const heading=notes.querySelector('.ln-heading');if(heading)heading.appendChild(back);}
 }
 let queued=false;const observer=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;enhance();});});observer.observe(app,{childList:true,subtree:true});enhance();
 const notesButton=document.getElementById('btn-lesson-notes'),pdfButton=document.getElementById('btn-lesson-pdf');
 function goToNotes(){if(!media.matches)return;requestAnimationFrame(()=>{const notes=document.getElementById('lesson-notes');if(notes&&!notes.hidden)notes.scrollIntoView({behavior:'smooth',block:'start'});});}
 if(notesButton)notesButton.addEventListener('click',goToNotes);if(pdfButton)pdfButton.addEventListener('click',goToNotes);
})();

