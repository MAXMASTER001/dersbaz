/* js/lesson-notes.js */
'use strict';
/* Yönlendiriciden bağımsız, ders boyunca açık kalan yan yazı sayfası. */
(()=>{
  const toggle=document.getElementById('btn-lesson-notes'),panel=document.getElementById('lesson-notes');
  if(!toggle||!panel)return;
  const KEY='dersbaz_lesson_notes_v1',W=600,H=800;
  let pages=[{strokes:[],text:''}],current=0,tool='pen',color='#153b75',width=3,active=null,pointerId=null;
  let pdfURL=null,pdfName='',pdfRequest=0;
  try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved&&Array.isArray(saved.pages)&&saved.pages.length&&saved.pages.every(p=>Array.isArray(p.strokes)&&typeof p.text==='string')){pages=saved.pages;current=Math.min(Math.max(0,saved.current||0),pages.length-1);}}catch(e){}
  panel.innerHTML=`<div class="ln-heading"><h2 id="ln-title">✎ Ders notları</h2><button type="button" id="ln-hide" class="btn btn-sm btn-ghost">Daralt</button></div>
    <div class="ln-mode-tabs" role="group" aria-label="Yan alan görünümü"><button class="btn btn-sm btn-primary" id="ln-mode-notes" type="button" aria-pressed="true">✎ Yazı sayfası</button><button class="btn btn-sm btn-ghost" id="ln-mode-pdf" type="button" aria-pressed="false" disabled>PDF</button></div>
    <div id="ln-notes-view" class="ln-notes-view"><div class="ln-page-row"><label for="ln-pages">Sayfa</label><select id="ln-pages" class="inp"></select><button type="button" class="btn btn-sm btn-primary" id="ln-new">＋ Yeni sayfa</button></div>
    <div class="ln-tools" role="group" aria-label="Yazı araçları"><button class="btn btn-sm btn-primary" id="ln-pen" type="button" aria-pressed="true">Kalem</button><button class="btn btn-sm btn-ghost" id="ln-eraser" type="button" aria-pressed="false">Silgi</button><label for="ln-color">Renk <input type="color" id="ln-color" value="${color}"></label><label for="ln-width">Uç <select id="ln-width"><option value="3">İnce</option><option value="6">Orta</option><option value="10">Kalın</option></select></label><button class="btn btn-sm btn-ghost" id="ln-undo" type="button">Geri al</button><button class="btn btn-sm btn-ghost" id="ln-clear" type="button">Çizimleri temizle</button></div>
    <div class="ln-scroll"><div class="ln-paper"><canvas id="ln-canvas" width="600" height="800" aria-label="Kalemle veya parmakla yazılabilen ders sayfası"></canvas></div><label for="ln-text" class="ln-text-label">Klavyeyle not</label><textarea id="ln-text" rows="5" placeholder="Açıklamanı veya çözüm adımlarını buraya yaz…"></textarea></div><div class="ln-footer"><span id="ln-status" role="status">Bölüm değiştirince notların açık kalır.</span><button class="btn btn-sm btn-ghost" id="ln-save" type="button">Sayfayı PNG indir</button></div></div>
    <div id="ln-pdf-view" class="ln-pdf-view" hidden><div class="ln-pdf-tools"><b id="ln-pdf-name"></b><button class="btn btn-sm btn-ghost" id="ln-pdf-replace" type="button">PDF değiştir</button><a class="btn btn-sm btn-ghost" id="ln-pdf-external" target="_blank" rel="noopener">Ayrı sekmede aç</a><button class="btn btn-sm btn-ghost" id="ln-pdf-remove" type="button">PDF'yi kaldır</button></div><iframe id="ln-pdf-frame" title="Eklenen ders PDF dosyası"></iframe><p class="ln-pdf-help">PDF bu oturumda açık kalır. Tarayıcı içinde görüntülenmezse “Ayrı sekmede aç”ı kullanabilirsin. Yazı sayfasına geçince notların korunur.</p></div>`;
  const canvas=panel.querySelector('#ln-canvas'),ctx=canvas.getContext('2d'),text=panel.querySelector('#ln-text'),select=panel.querySelector('#ln-pages'),status=panel.querySelector('#ln-status');
  const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=W*dpr;canvas.height=H*dpr;
  function save(){try{localStorage.setItem(KEY,JSON.stringify({pages,current}));status.textContent='Notlar kaydedildi.';}catch(e){status.textContent='Notlar bu oturumda korunuyor. Kalıcı kopya için PNG indir.';}}
  function stroke(g,s){
    if(!Array.isArray(s.points)||!s.points.length)return;
    g.save();g.globalCompositeOperation=s.tool==='eraser'?'destination-out':'source-over';g.strokeStyle=s.color;g.fillStyle=s.color;g.lineWidth=s.tool==='eraser'?s.width*5:s.width;g.lineCap='round';g.lineJoin='round';
    const points=s.points;if(points.length===1){g.beginPath();g.arc(points[0].x,points[0].y,g.lineWidth/2,0,Math.PI*2);g.fill();}
    else {g.beginPath();g.moveTo(points[0].x,points[0].y);for(let i=1;i<points.length;i++)g.lineTo(points[i].x,points[i].y);g.stroke();}g.restore();
  }
  function draw(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);for(const s of pages[current].strokes)stroke(ctx,s);if(active)stroke(ctx,active);}
  function syncPage(){select.innerHTML=pages.map((_,i)=>`<option value="${i}" ${i===current?'selected':''}>${i+1}. sayfa</option>`).join('');text.value=pages[current].text;draw();}
  function point(e){const r=canvas.getBoundingClientRect();return {x:Math.max(0,Math.min(W,(e.clientX-r.left)*W/r.width)),y:Math.max(0,Math.min(H,(e.clientY-r.top)*H/r.height))};}
  function finish(){if(!active)return;pages[current].strokes.push(active);active=null;const id=pointerId;pointerId=null;try{if(id!==null&&canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);}catch(e){}draw();save();}
  canvas.onpointerdown=e=>{if(active||e.isPrimary===false||(e.pointerType==='mouse'&&e.button!==0))return;e.preventDefault();pointerId=e.pointerId;active={tool,color,width,points:[point(e)]};canvas.setPointerCapture(e.pointerId);draw();};
  canvas.onpointermove=e=>{if(!active||e.pointerId!==pointerId)return;e.preventDefault();const p=point(e),last=active.points[active.points.length-1];if(Math.hypot(p.x-last.x,p.y-last.y)>=1){active.points.push(p);draw();}};
  canvas.onpointerup=e=>{if(e.pointerId===pointerId)finish();};canvas.onpointercancel=e=>{if(e.pointerId===pointerId)finish();};canvas.onlostpointercapture=()=>finish();
  function setTool(next){tool=next;for(const id of ['pen','eraser']){const b=panel.querySelector('#ln-'+id),on=id===tool;b.setAttribute('aria-pressed',String(on));b.classList.toggle('btn-primary',on);b.classList.toggle('btn-ghost',!on);}canvas.classList.toggle('ln-erasing',tool==='eraser');}
  panel.querySelector('#ln-pen').onclick=()=>setTool('pen');panel.querySelector('#ln-eraser').onclick=()=>setTool('eraser');
  panel.querySelector('#ln-color').oninput=e=>{color=e.target.value;setTool('pen');};panel.querySelector('#ln-width').onchange=e=>width=+e.target.value;
  panel.querySelector('#ln-undo').onclick=()=>{finish();pages[current].strokes.pop();draw();save();};
  panel.querySelector('#ln-clear').onclick=()=>{finish();if(!pages[current].strokes.length)return;pages[current].strokes.push({tool:'eraser',color:'#000000',width:2000,points:[{x:300,y:400}]});draw();save();};
  text.oninput=()=>{pages[current].text=text.value;save();};
  select.onchange=e=>{finish();pages[current].text=text.value;current=+e.target.value;syncPage();save();};
  panel.querySelector('#ln-new').onclick=()=>{finish();pages[current].text=text.value;pages.push({strokes:[],text:''});current=pages.length-1;syncPage();save();};
  function open(show){finish();panel.hidden=!show;document.body.classList.toggle('lesson-notes-open',show);toggle.setAttribute('aria-expanded',String(show));toggle.textContent=show?'✎ Yazı sayfasını daralt':'✎ Yazı sayfası aç';if(show)draw();}
  function setMode(mode){
    finish();const pdf=mode==='pdf'&&!!pdfURL;
    panel.querySelector('#ln-notes-view').hidden=pdf;panel.querySelector('#ln-pdf-view').hidden=!pdf;
    panel.querySelector('#ln-title').textContent=pdf?'PDF · Ders dosyası':'✎ Ders notları';
    for(const [id,on] of [['ln-mode-notes',!pdf],['ln-mode-pdf',pdf]]){const b=panel.querySelector('#'+id);b.setAttribute('aria-pressed',String(on));b.classList.toggle('btn-primary',on);b.classList.toggle('btn-ghost',!on);}
    if(!pdf)draw();
  }
  const pdfButton=document.getElementById('btn-lesson-pdf'),pdfInput=document.getElementById('lesson-pdf-file');
  const pdfFrame=panel.querySelector('#ln-pdf-frame');
  if(pdfButton&&pdfInput){
    pdfButton.onclick=()=>pdfInput.click();
    panel.querySelector('#ln-pdf-replace').onclick=()=>pdfInput.click();
    pdfInput.onchange=async()=>{
      const file=pdfInput.files&&pdfInput.files[0];pdfInput.value='';if(!file)return;
      const request=++pdfRequest;
      try{
        const header=await file.slice(0,5).text();if(request!==pdfRequest)return;
        if(header!=='%PDF-'){UI.toast('PDF biçiminde bir dosya seçmelisin.','bad');return;}
        const nextURL=URL.createObjectURL(file),previous=pdfURL;pdfURL=nextURL;pdfName=file.name;
        panel.querySelector('#ln-pdf-name').textContent=pdfName;
        pdfFrame.src=pdfURL+'#view=FitH';panel.querySelector('#ln-pdf-external').href=pdfURL;
        panel.querySelector('#ln-mode-pdf').disabled=false;
        open(true);setMode('pdf');if(previous)URL.revokeObjectURL(previous);
      }catch(e){if(request===pdfRequest)UI.toast('PDF açılamadı. Dosyayı yeniden seçmeyi dene.','bad');}
    };
  }
  panel.querySelector('#ln-mode-notes').onclick=()=>setMode('notes');panel.querySelector('#ln-mode-pdf').onclick=()=>setMode('pdf');
  panel.querySelector('#ln-pdf-remove').onclick=()=>{pdfRequest++;const previous=pdfURL;pdfURL=null;pdfName='';pdfFrame.removeAttribute('src');panel.querySelector('#ln-pdf-external').removeAttribute('href');panel.querySelector('#ln-pdf-name').textContent='';panel.querySelector('#ln-mode-pdf').disabled=true;setMode('notes');if(previous)URL.revokeObjectURL(previous);};
  toggle.onclick=()=>open(panel.hidden);panel.querySelector('#ln-hide').onclick=()=>open(false);
  panel.querySelector('#ln-save').onclick=()=>{finish();const lines=[];for(const line of pages[current].text.split('\n')){let row='';for(const ch of line){const test=row+ch;if(test.length>46){lines.push(row);row=ch;}else row=test;}lines.push(row);}const out=document.createElement('canvas');out.width=W;out.height=H+(lines.length?60+lines.length*28:0);const g=out.getContext('2d');g.fillStyle='white';g.fillRect(0,0,out.width,out.height);g.drawImage(canvas,0,0,W,H);g.fillStyle='#153b75';g.font='22px sans-serif';lines.forEach((line,i)=>g.fillText(line,24,H+35+i*28));const a=document.createElement('a');a.download='Dersbaz_Not_'+(current+1)+'.png';a.href=out.toDataURL('image/png');a.click();};
  window.addEventListener('blur',finish);window.addEventListener('pagehide',()=>{finish();save();});
  syncPage();
})();

