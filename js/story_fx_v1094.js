/* Ver.1.09.4.5: 物語の演出。
   - item：その行で、渡された物などの絵をカードで見せる（{src,name,caption}）。「受け取る」を押すまで先へ進まない。
   - light：その行で「星灯を掲げる」ボタンを出し、押すと灯された人の灯火が、その人の色で灯る（[{id,color,label}]）。
   - cg：light と一緒に書くと、ボタンを押したあとに一枚絵（CG）を全画面で見せる（{src,alt}）。
     絵のファイルがまだ無いときは、ふつうの light の演出になる（Ver.1.09.4.6）。
   プロローグと通常の物語の両方で動く。オート・スキップ中は止めない。 */
(function(){
 const DONE=new Set();
 let layer=null;
 function current(){
  try{
   if(typeof storySession==='undefined'||!storySession)return null;
   if(view==='prologue'&&typeof PROLOGUE!=='undefined')return {key:'prologue:'+storySession.step,line:PROLOGUE[storySession.step]};
   if(view==='story'&&typeof romanceScript==='function'){const s=romanceScript(storySession.id);return s?{key:storySession.id+':'+storySession.step,line:s.lines[storySession.step]}:null;}
  }catch(e){}
  return null;
 }
 function autoOn(){try{return typeof readerPrefs==='function'&&readerPrefs().auto}catch(e){return false}}
 function pending(){const c=current();return c&&c.line&&(c.line.item||c.line.light)&&!DONE.has(c.key)&&!autoOn()?c:null;}
 function esc(t){return String(t??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);}
 function personName(id){try{return (PEOPLE[id]&&PEOPLE[id].name||'').replace(/^.*\s/,'')}catch(e){return ''}}
 function icon(id){try{return typeof characterIcon==='function'?characterIcon(id):''}catch(e){return ''}}
 function sound(n){try{AudioDirector.sfx(n)}catch(e){}}
 function clear(){if(layer){layer.remove();layer=null;}}
 function finish(key,hold){
  DONE.add(key);
  const el=layer;
  if(!el)return;
  el.dataset.hold='1';
  setTimeout(()=>{el.classList.add('sfx-out');setTimeout(()=>{if(layer===el)clear();else el.remove();},460);},hold||0);
 }
 function show(){
  const c=pending();
  if(!c){if(layer&&!layer.dataset.hold)clear();return;}
  if(layer&&layer.dataset.key===c.key)return;
  clear();
  layer=document.createElement('div');
  layer.className='sfx-layer';layer.dataset.key=c.key;
  if(c.line.item){
   const it=c.line.item;
   layer.innerHTML=`<div class="sfx-item" role="dialog" aria-label="${esc(it.name)}">
    <div class="sfx-item-glow"></div>
    <img src="${esc(it.src)}" alt="${esc(it.name)}">
    <b>${esc(it.name)}</b>${it.caption?`<p>${esc(it.caption)}</p>`:''}
    <button type="button" class="sfx-btn">受け取る</button></div>`;
   layer.querySelector('button').addEventListener('click',e=>{e.stopPropagation();sound('confirm');finish(c.key,0);});
  }else{
   const people=c.line.light;
   layer.innerHTML=`<div class="sfx-light">
    <div class="sfx-orbs">${people.map((p,i)=>`<div class="sfx-orb" style="--c:${esc(p.color)};--d:${i*0.18}s">
      <span class="sfx-orb-glow"></span><img src="${esc(icon(p.id))}" alt=""><em>${esc(p.label||personName(p.id))}</em></div>`).join('')}</div>
    <button type="button" class="sfx-btn sfx-raise"><span class="sfx-star">✦</span>星灯を掲げる</button>
    <small>みんなの想いに応えて、星灯を掲げよう</small></div>`;
   let cgOk=false;
   if(c.line.cg&&c.line.cg.src){const im=new Image();im.onload=()=>{cgOk=true};im.src=c.line.cg.src;}
   layer.querySelector('button').addEventListener('click',e=>{
    e.stopPropagation();
    if(layer.classList.contains('sfx-lit')||layer.classList.contains('sfx-cgmode'))return;
    if(cgOk){
     layer.classList.add('sfx-cgmode');sound('affection');setTimeout(()=>sound('gacha'),500);
     const cg=document.createElement('div');cg.className='sfx-cg';
     cg.innerHTML=`<img src="${esc(c.line.cg.src)}" alt="${esc(c.line.cg.alt||'')}"><span class="sfx-cg-hint">タップで続ける</span>`;
     layer.appendChild(cg);
     setTimeout(()=>cg.addEventListener('click',ev=>{ev.stopPropagation();finish(c.key,0);},{once:true}),900);
     return;
    }
    layer.classList.add('sfx-lit');sound('affection');
    setTimeout(()=>sound('gacha'),people.length*180+250);
    finish(c.key,people.length*180+1500);
   });
  }
  document.body.appendChild(layer);
 }
 // 演出が待っているあいだは、会話を先へ送らない
 function block(e){
  if(!layer||layer.classList.contains('sfx-out')||!pending())return;
  if(e.target.closest&&e.target.closest('.sfx-layer'))return;
  if(e.target.closest&&e.target.closest('button')&&/ログ|オート|スキップ|UIオフ|戻る|メニュー/.test(e.target.closest('button').textContent||''))return;
  e.stopPropagation();e.preventDefault();
 }
 document.addEventListener('click',block,true);
 document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' '||e.key==='ArrowRight')&&pending()&&layer&&!(e.target.closest&&e.target.closest('.sfx-layer'))){e.stopPropagation();e.preventDefault();}},true);
 const st=document.createElement('style');
 st.textContent=`
 .sfx-layer{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;pointer-events:none;padding-bottom:180px}
 .sfx-layer>*{pointer-events:auto}
 .sfx-layer.sfx-out{opacity:0;transition:opacity .45s ease}
 .sfx-item{position:relative;width:min(360px,78vw);text-align:center;padding:22px 20px 20px;border-radius:22px;background:rgba(18,22,48,.82);backdrop-filter:blur(6px);box-shadow:0 18px 60px rgba(0,0,0,.45),0 0 0 1px rgba(255,236,190,.35) inset;color:#fff6dc;animation:sfxPop .6s cubic-bezier(.2,1.4,.4,1)}
 .sfx-item img{position:relative;width:78%;aspect-ratio:1;object-fit:contain;filter:drop-shadow(0 0 18px rgba(200,220,255,.6));animation:sfxFloat 3s ease-in-out infinite}
 .sfx-item-glow{position:absolute;left:50%;top:42%;width:260px;height:260px;margin:-130px;border-radius:50%;background:radial-gradient(circle,rgba(255,250,225,.55),rgba(160,190,255,.15) 55%,transparent 70%);animation:sfxPulse 2.4s ease-in-out infinite}
 .sfx-item b{display:block;font-size:20px;letter-spacing:.1em;margin-top:6px}
 .sfx-item p{margin:6px 0 0;font-size:13px;opacity:.85;line-height:1.6}
 .sfx-btn{margin-top:14px;border:0;border-radius:999px;padding:11px 26px;font:inherit;font-weight:700;font-size:15px;color:#3a2a08;background:linear-gradient(180deg,#ffe9a8,#f2c060);box-shadow:0 4px 16px rgba(242,192,96,.45);cursor:pointer}
 .sfx-light{display:flex;flex-direction:column;align-items:center;gap:12px;color:#fff6dc;text-shadow:0 1px 4px rgba(0,0,0,.6)}
 .sfx-light small{font-size:13px;opacity:.9}
 .sfx-orbs{display:flex;gap:18px;flex-wrap:wrap;justify-content:center}
 .sfx-orb{position:relative;width:78px;display:flex;flex-direction:column;align-items:center;gap:6px;opacity:.55;filter:grayscale(.6);transition:opacity .5s,filter .5s}
 .sfx-orb img{position:relative;width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid rgba(255,255,255,.5);background:rgba(20,24,50,.7)}
 .sfx-orb em{font-style:normal;font-size:12px;font-weight:700}
 .sfx-orb-glow{position:absolute;top:32px;left:50%;width:10px;height:10px;margin:-5px;border-radius:50%;background:var(--c);box-shadow:0 0 0 0 var(--c);opacity:0}
 .sfx-cgmode{padding:0}
 .sfx-cgmode .sfx-light{opacity:0;transition:opacity .3s}
 .sfx-cg{position:fixed;inset:0;z-index:9001;display:flex;align-items:center;justify-content:center;background:#05060c;pointer-events:auto;animation:sfxCgIn 1.2s ease}
 .sfx-cg img{width:100%;height:100%;object-fit:contain;animation:sfxCgZoom 6s ease-out forwards}
 .sfx-cg-hint{position:absolute;bottom:18px;right:22px;font-size:13px;color:#fff6dc;opacity:0;text-shadow:0 1px 4px #000;animation:sfxHint 1s ease 1.2s forwards}
 @keyframes sfxCgIn{0%{opacity:0;filter:brightness(3)}40%{opacity:1;filter:brightness(1.8)}100%{opacity:1;filter:none}}
 @keyframes sfxCgZoom{from{transform:scale(1.06)}to{transform:scale(1)}}
 @keyframes sfxHint{to{opacity:.85}}
 .sfx-raise{font-size:17px;padding:14px 30px;animation:sfxBeat 1.6s ease-in-out infinite}
 .sfx-star{margin-right:6px}
 .sfx-lit .sfx-raise{animation:none;opacity:0;transform:scale(.9);transition:all .4s}
 .sfx-lit small{opacity:0;transition:opacity .4s}
 .sfx-lit .sfx-orb{opacity:1;filter:none;transition-delay:var(--d)}
 .sfx-lit .sfx-orb img{border-color:var(--c);box-shadow:0 0 18px 4px var(--c);transition:all .5s var(--d)}
 .sfx-lit .sfx-orb-glow{animation:sfxBurst 1.4s ease-out var(--d) forwards}
 .sfx-lit .sfx-orb em{color:var(--c);text-shadow:0 0 8px var(--c),0 1px 3px rgba(0,0,0,.8)}
 @keyframes sfxPop{from{transform:scale(.6) translateY(30px);opacity:0}to{transform:none;opacity:1}}
 @keyframes sfxFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
 @keyframes sfxPulse{0%,100%{transform:scale(.9);opacity:.7}50%{transform:scale(1.08);opacity:1}}
 @keyframes sfxBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
 @keyframes sfxBurst{0%{opacity:1;box-shadow:0 0 0 0 var(--c)}60%{opacity:.9;box-shadow:0 0 30px 40px var(--c)}100%{opacity:0;box-shadow:0 0 40px 70px transparent}}
 @media (prefers-reduced-motion:reduce){.sfx-layer *{animation:none!important}}
 `;
 document.head.appendChild(st);
 // 毎回の画面の描き直しのあとに、演出を出し入れする
 if(typeof render==='function'){
  const orig=render;
  render=function(){const r=orig.apply(this,arguments);try{show()}catch(e){}return r;};
 }
 window.StoryFx=Object.freeze({show,reset(){DONE.clear();clear();}});
})();
