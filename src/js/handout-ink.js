/* js/handout-ink.js */
'use strict';
/* Konu anlatımları üzerinde, sayfaya bağlı ve yerel kaydedilen serbest çizimler. */
const HandoutInk=(()=>{
  const app=document.getElementById('app'),toolbar=document.getElementById('handout-ink-tools');
  if(!app||!toolbar)return {};
  const NS='http://www.w3.org/2000/svg',KEY='dersbaz_handout_ink_v1';
  const pages=new Map();let host=null,layer=null,key='',state=null,active=null,pointer=null,enabled=false,tool='pen',queued=false;
  const get=id=>id==='hi-toggle'?document.getElementById('hi-toggle'):toolbar.querySelector('#'+id);
  const favorites=[['Kırmızı','#c62828'],['Mavi','#1565c0'],['Yeşil','#15803d'],['Siyah','#171717'],['Mor','#7e22ce']];
  toolbar.innerHTML=`<button type="button" class="btn btn-sm" id="hi-pen" aria-pressed="true">Kalem</button><button type="button" class="btn btn-sm" id="hi-eraser" aria-pressed="false">Silgi</button><div class="hi-favorites" role="group" aria-label="Favori çizim renkleri">${favorites.map(([name,color],i)=>`<button type="button" class="hi-color-choice" id="hi-favorite-${i}" style="--ink-color:${color}" aria-label="${name}" title="${name}" aria-pressed="${i===0}"><span aria-hidden="true">✓</span></button>`).join('')}</div><label>Özel renk <input type="color" id="hi-color" value="#c62828" aria-label="Çizim rengi"></label><label>Kalınlık <select id="hi-width"><option value="2">İnce</option><option value="4" selected>Orta</option><option value="7">Kalın</option></select></label><button type="button" class="btn btn-sm btn-ghost" id="hi-undo" title="Geri al" aria-label="Geri al">↶</button><button type="button" class="btn btn-sm btn-ghost" id="hi-redo" title="Yinele" aria-label="Yinele">↷</button><button type="button" class="btn btn-sm btn-ghost" id="hi-clear" title="Çizimleri temizle">Temizle</button><small id="hi-status" role="status">Çizim için kalemi aç; sayfayı kullanmak için kapat.</small>`;
  try{
    const saved=JSON.parse(localStorage.getItem(KEY)||'[]');
    if(Array.isArray(saved))for(const [id,strokes] of saved){
      if(typeof id==='string'&&Array.isArray(strokes)&&strokes.every(s=>/^#[0-9a-f]{6}$/i.test(s.color)&&[2,4,7].includes(s.width)&&Array.isArray(s.points)&&s.points.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y))))pages.set(id,{strokes,undo:[],redo:[]});
    }
  }catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify([...pages].map(([id,s])=>[id,s.strokes])));get('hi-status').textContent='Çizimler bu tarayıcıda kaydedildi.';}catch(e){get('hi-status').textContent='Çizimler bu oturumda korunuyor; tarayıcı kalıcı kayda izin vermiyor.';}}
  function history(){state.undo.push(state.strokes.slice());if(state.undo.length>60)state.undo.shift();state.redo=[];}
  function paint(){
    if(!layer||!state)return;
    layer.replaceChildren();
    for(const stroke of state.strokes){
      const path=document.createElementNS(NS,'path'),p=stroke.points;if(!p.length)continue;
      const d=p.length===1?`M${p[0].x} ${p[0].y}l.01 .01`:'M'+p.map(x=>`${x.x} ${x.y}`).join('L');
      for(const [name,value] of Object.entries({d,fill:'none',stroke:stroke.color,'stroke-width':stroke.width,'stroke-linecap':'round','stroke-linejoin':'round','vector-effect':'non-scaling-stroke'}))path.setAttribute(name,value);
      layer.appendChild(path);
    }
    get('hi-undo').disabled=!state.undo.length;get('hi-redo').disabled=!state.redo.length;
  }
  function finish(){const oldPointer=pointer;active=null;pointer=null;try{if(layer&&oldPointer!==null&&layer.hasPointerCapture(oldPointer))layer.releasePointerCapture(oldPointer);}catch(e){}if(state)save();}
  function point(e){const r=host.getBoundingClientRect();return {x:Math.round(Math.max(0,Math.min(1000,(e.clientX-r.left)*1000/r.width))*10)/10,y:Math.round(Math.max(0,Math.min(1000,(e.clientY-r.top)*1000/r.height))*10)/10};}
  function erase(p){
    const r=host.getBoundingClientRect(),toPx=q=>({x:q.x*r.width/1000,y:q.y*r.height/1000}),pt=toPx(p);
    const distance=(a,b)=>{a=toPx(a);b=toPx(b);const dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((pt.x-a.x)*dx+(pt.y-a.y)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(pt.x-a.x-t*dx,pt.y-a.y-t*dy);};
    state.strokes=state.strokes.filter(s=>!s.points.some((q,i)=>distance(i?s.points[i-1]:q,q)<14+s.width/2));paint();
  }
  function mode(){
    favorites.forEach(([,color],i)=>get('hi-favorite-'+i).setAttribute('aria-pressed',String(get('hi-color').value.toLowerCase()===color)));
    toolbar.hidden=!host||!enabled;
    get('hi-toggle').disabled=!host;
    get('hi-toggle').title=host?'Konu anlatımı üzerinde çizim yap':'Çizim için önce bir konu anlatımı aç';
    if(layer)layer.classList.toggle('hi-drawing',enabled);
    get('hi-toggle').textContent=enabled?'↖ Sayfayı kullan':'✎ Çizime başla';get('hi-toggle').setAttribute('aria-pressed',String(enabled));
    get('hi-pen').setAttribute('aria-pressed',String(tool==='pen'));get('hi-eraser').setAttribute('aria-pressed',String(tool==='eraser'));
    if(layer)layer.classList.toggle('hi-erasing',tool==='eraser');
  }
  function refresh(){
    const next=app.querySelector('.lesson-handout'),nextKey=next?location.hash+'|'+(next.dataset.handoutKey||'main'):'';
    if(next===host&&nextKey===key&&layer&&next.contains(layer))return;
    if(host)finish();if(layer)layer.remove();host=next;key=nextKey;layer=null;enabled=false;
    mode();if(!host)return;
    if(!pages.has(key))pages.set(key,{strokes:[],undo:[],redo:[]});state=pages.get(key);
    layer=document.createElementNS(NS,'svg');layer.classList.add('handout-ink-layer');layer.setAttribute('viewBox','0 0 1000 1000');layer.setAttribute('preserveAspectRatio','none');layer.setAttribute('aria-label','Konu anlatımı üzerine çizim alanı');
    host.appendChild(layer);
    layer.onpointerdown=e=>{
      if(!enabled||active||e.isPrimary===false||(e.pointerType==='mouse'&&e.button!==0))return;
      e.preventDefault();pointer=e.pointerId;history();const p=point(e);
      active=tool==='pen'?{color:get('hi-color').value,width:+get('hi-width').value,points:[p]}:{eraser:true};
      if(!active.eraser)state.strokes.push(active);else erase(p);
      layer.setPointerCapture(pointer);paint();
    };
    layer.onpointermove=e=>{if(!active||e.pointerId!==pointer)return;e.preventDefault();const p=point(e);if(active.eraser)erase(p);else {const last=active.points[active.points.length-1];if(Math.hypot(p.x-last.x,p.y-last.y)>.35){active.points.push(p);paint();}}};
    layer.onpointerup=e=>{if(e.pointerId===pointer)finish();};layer.onpointercancel=layer.onpointerup;layer.onlostpointercapture=()=>{if(active)finish();};
    mode();paint();
  }
  get('hi-toggle').onclick=()=>{finish();enabled=!enabled;mode();};
  for(const name of ['pen','eraser'])get('hi-'+name).onclick=()=>{finish();tool=name;enabled=true;mode();};
  favorites.forEach(([,color],i)=>get('hi-favorite-'+i).onclick=()=>{finish();get('hi-color').value=color;tool='pen';enabled=true;mode();});
  get('hi-color').oninput=()=>{finish();tool='pen';enabled=true;mode();};
  get('hi-undo').onclick=()=>{finish();if(!state||!state.undo.length)return;state.redo.push(state.strokes.slice());state.strokes=state.undo.pop();paint();save();};
  get('hi-redo').onclick=()=>{finish();if(!state||!state.redo.length)return;state.undo.push(state.strokes.slice());state.strokes=state.redo.pop();paint();save();};
  get('hi-clear').onclick=()=>{finish();if(!state||!state.strokes.length)return;history();state.strokes=[];paint();save();};
  const top=()=>{const hud=document.getElementById('hud');toolbar.style.top=(hud?hud.getBoundingClientRect().height:0)+'px';};
  new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;refresh();top();});}}).observe(app,{childList:true,subtree:true});
  window.addEventListener('resize',top);window.addEventListener('blur',finish);window.addEventListener('pagehide',finish);top();refresh();
  return {refresh};
})();

