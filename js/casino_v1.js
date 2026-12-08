/* カジノ「ルナ・ラビット」 v1
 * 街（クエストマップ）画面にカジノの入口カードを出し、専用パネルで
 * スロット／ハイ＆ロー／ルーレット／競馬 の4ゲームを遊べるようにする追加ファイル。
 * 賭けと配当は育成コイン（S.gold）のみ。星晶石は扱わない。
 * セーブ追加項目は S.casino（回数と累計の記録）のみ。物語・戦闘・ガチャには触れない。 */
(function(){
 'use strict';
 if(typeof S==='undefined'||typeof render!=='function')return;

 var BET_STEPS=[100,500,1000,5000];
 var state={bet:500,tab:'slot',busy:false};
 function gold(){ return Math.max(0,Math.floor(Number(S.gold)||0)); }
 function stats(){ if(!S.casino||typeof S.casino!=='object')S.casino={plays:0,wagered:0,won:0}; return S.casino; }
 function save(){ if(typeof persist==='function')persist(); }
 function fmt(n){ return Number(n).toLocaleString('ja-JP'); }
 function canBet(){ return gold()>=state.bet; }

 /* ---------- 街画面への入口カード（描画後に差し込む） ---------- */
 function entryHTML(){
   if(!document.getElementById('casino-entry-style')){var st=document.createElement('style');st.id='casino-entry-style';st.textContent='.casino-entry-card{color:#2b3350}.casino-entry-card h3{color:#1e2745}.casino-entry-card p{color:#424e6e}';document.head.appendChild(st);}
   return '<section class="card pad casino-entry-card" aria-label="カジノ">'
     +'<div><span class="v025-demo-label">CASINO</span><h3>カジノ「ルナ・ラビット」</h3>'
     +'<p>月兎島のカジノが宵星市に出張営業中。スロット、ハイ＆ロー、ルーレット、競馬の4ゲームで育成コインを賭けて遊べます。星晶石は使えません。</p></div>'
     +'<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span>所持コイン <b>'+fmt(gold())+'</b></span>'
     +'<button type="button" class="btn" onclick="openCasino()">カジノに入る</button></div></section>';
 }
 /* ---------- 出現判定（カジノ編 q666 が開いたら出現） ---------- */
 function casinoAppeared(){
   try{
     if(S.quests&&S.quests['q666']&&(S.quests['q666'].complete||S.quests['q666'].started))return true;
     if(S.storyFlags&&S.storyFlags['q666_intro'])return true;
     var q=(typeof QUEST_BY_ID!=='undefined')?QUEST_BY_ID['q666']:null;
     if(q&&typeof questUnlocked==='function'&&questUnlocked(q))return true;
     return false;
   }catch(_){ return false; }
 }

 /* ---------- カジノ専用マップ ---------- */
 function mapOverlay(){
   var el=document.getElementById('casino-map-overlay');
   if(el)return el;
   el=document.createElement('div'); el.id='casino-map-overlay'; el.className='casino-top-overlay'; el.style.display='none';
   el.innerHTML='<div class="casino-top-card">'
     +'<span class="v025-demo-label" style="color:#f3c66a">CASINO TOP</span>'
     +'<h2 class="casino-top-title">LUNA RABBIT</h2>'
     +'<p class="casino-top-sub">カジノ「ルナ・ラビット」</p>'
     +'<div class="casino-top-emblem">🐰</div>'
     +'<p class="casino-top-flavor">月兎島いちばんの夜遊び場。<br>遊びたいゲームのダイヤを押してください。</p>'
     +'<div class="casino-top-diamonds">'
     +'<button type="button" class="casino-dia" onclick="closeCasinoMap();openCasino();casinoTab(\'slot\')"><span>スロット<br><small>SLOT</small></span></button>'
     +'<button type="button" class="casino-dia" onclick="closeCasinoMap();openCasino();casinoTab(\'hl\')"><span>ハイ＆ロー<br><small>HIGH &amp; LOW</small></span></button>'
     +'<button type="button" class="casino-dia" onclick="closeCasinoMap();openCasino();casinoTab(\'roulette\')"><span>ルーレット<br><small>ROULETTE</small></span></button>'
     +'<button type="button" class="casino-dia" onclick="closeCasinoMap();openCasino();casinoTab(\'keiba\')"><span>競馬<br><small>KEIBA</small></span></button>'
     +'</div>'
     +'<div class="casino-top-actions">'
     +'<span class="casino-top-gold">所持コイン <b id="casino-top-gold">―</b></span>'
     +'<button type="button" class="btn outline casino-top-back" onclick="closeCasinoMap()">マップにもどる</button>'
     +'</div></div>';
   document.body.appendChild(el);
   return el;
 }
 window.openCasinoMap=function(){ ensureStyle(); mapOverlay().style.display='flex'; try{ var g=document.getElementById('casino-top-gold'); if(g)g.textContent=fmt(gold()); }catch(_){ } };
 window.closeCasinoMap=function(){ var el=document.getElementById('casino-map-overlay'); if(el)el.style.display='none'; };

 var _render=render;
 render=function(){
   var r=_render.apply(this,arguments);
   try{
     if(typeof view!=='undefined'&&view==='city'&&casinoAppeared()){
       var st=stats();
       if(!st.guideShown){
         st.guideShown=1; save();
         if(typeof dialog!=='undefined'){
           dialog={title:'カジノが出現しました',message:'月兎島のカジノ「ルナ・ラビット」がマップに出現しました。\n章の切り替えの横にある「ルナ・ラビット」のボタンから、カジノのタイトル画面へ行けます。'};
           _render.apply(this,arguments);
         }
       }
       var sw=document.querySelector('.qmap-chapter-switch');
       if(sw&&!sw.querySelector('.casino-map-btn')){
         var b=document.createElement('button');
         b.type='button'; b.className='btn mini outline casino-map-btn'; b.textContent='ルナ・ラビット';
         b.onclick=function(){ window.openCasinoMap(); };
         sw.appendChild(b);
       }
     }
   }catch(_){}
   return r;
 };

 /* ---------- カジノ本体パネル ---------- */
 function ensureStyle(){
   if(document.getElementById('casino-style'))return;
   var st=document.createElement('style'); st.id='casino-style';
   st.textContent=
   '.casino-overlay{position:fixed;inset:0;z-index:1200;background:rgba(20,26,48,.55);display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;padding:14px}'
   +'.casino-panel{background:var(--panel);color:var(--text);border:1px solid var(--line);border-radius:22px;max-width:560px;width:100%;padding:16px;box-shadow:var(--shadow)}'
   +'.casino-panel h2{margin:2px 0 6px;font-size:20px}'
   +'.casino-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}'
   +'.casino-tabs button{flex:1;min-width:100px;white-space:nowrap}'
   +'.casino-tabs button.on{background:#f3c66a;color:#241a00;border-color:#f3c66a}'
   +'.casino-bet{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:8px 0}'
   +'.casino-bet button.on{background:#f3c66a;color:#241a00;border-color:#f3c66a}'
   +'.casino-stage{background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:14px;min-height:190px;text-align:center}'
   +'.casino-msg{min-height:24px;margin-top:10px;font-weight:600}'
   +'.slot-reels{display:flex;gap:10px;justify-content:center;font-size:52px;margin:14px 0}'
   +'.slot-reel{background:#fff;border:1px solid var(--line);border-radius:12px;width:84px;height:84px;display:grid;place-items:center;color:var(--text)}'
   +'.hl-cards{display:flex;gap:14px;justify-content:center;align-items:center;margin:12px 0;font-size:20px}'
   +'.hl-card{background:#fdfaff;color:#221a33;border-radius:10px;width:74px;height:104px;display:grid;place-items:center;font-size:30px;font-weight:700;border:2px solid #c9bdf0}'
   +'.hl-card.back{background:var(--navy);color:#f3c66a}'
   +'.roulette-num{font-size:56px;font-weight:800;margin:10px 0}'
   +'.roulette-num.red{color:#e5484d}.roulette-num.black{color:var(--text)}.roulette-num.green{color:#30a46c}'
   +'.keiba-lane{display:flex;align-items:center;gap:8px;margin:5px 0;text-align:left}'
   +'.keiba-lane .nm{width:118px;font-size:13px;white-space:nowrap;overflow:hidden;color:var(--text)}'
   +'.keiba-track{flex:1;background:#e4eaf5;border-radius:8px;height:22px;position:relative;overflow:hidden}'
   +'.keiba-run{position:absolute;top:2px;height:18px;border-radius:6px;display:grid;place-items:center;font-size:13px;min-width:26px;padding:0 4px;color:#14100a;font-weight:700}'
   +'.keiba-pick{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:8px 0}'
   +'.keiba-pick button.on{background:#f3c66a;color:#241a00;border-color:#f3c66a}'
   +'.casino-log{font-size:13px;color:var(--muted);margin-top:8px;white-space:pre-line;text-align:left}'
   +'.casino-map-btn{border-color:#f3c66a;color:#9a6a12;font-weight:800;white-space:nowrap}'
   +'.casino-top-overlay{position:fixed;inset:0;z-index:1190;background:radial-gradient(circle at 18% 12%,rgba(255,205,92,.35),transparent 42%),radial-gradient(circle at 84% 20%,rgba(255,205,92,.25),transparent 40%),linear-gradient(180deg,#57101f 0%,#3d0a16 55%,#26060f 100%);display:flex;align-items:flex-start;justify-content:center;padding:14px;overflow-y:auto}'
   +'.casino-top-card{position:relative;width:100%;max-width:560px;color:#ffeecb;text-align:center;padding:26px 18px 22px;border:2px solid #f3c66a;outline:1px solid rgba(243,198,106,.5);outline-offset:5px;border-radius:10px;background:rgba(30,4,10,.45);margin:auto}'
   +'.casino-top-title{margin:6px 0 2px;font-size:34px;letter-spacing:.12em;color:#f7d774;font-family:Georgia,"Times New Roman",serif;text-shadow:0 2px 0 #7a4d12,0 4px 14px rgba(0,0,0,.6)}'
   +'.casino-top-sub{margin:0 0 6px;font-size:15px;font-weight:800;color:#ffe9a8}'
   +'.casino-top-emblem{width:104px;height:104px;margin:10px auto 6px;border-radius:50%;border:3px solid #f3c66a;background:radial-gradient(circle at 50% 35%,#8c1d31,#4a0a18);display:grid;place-items:center;font-size:52px;box-shadow:0 0 34px rgba(243,198,106,.45)}'
   +'.casino-top-flavor{font-size:13.5px;line-height:1.7;color:#ffe9c9;margin:6px 0 20px}'
   +'.casino-top-diamonds{display:flex;flex-wrap:wrap;gap:20px 14px;justify-content:center;margin:0 auto 22px;max-width:420px}'
   +'.casino-dia{width:118px;height:118px;transform:rotate(45deg);background:linear-gradient(145deg,#7e2438,#4a0a18);border:2px solid #f3c66a;border-radius:14px;cursor:pointer;display:grid;place-items:center;box-shadow:0 8px 20px rgba(0,0,0,.5)}'
   +'.casino-dia span{transform:rotate(-45deg);color:#ffe9a8;font-weight:800;font-size:14.5px;line-height:1.35;text-align:center}'
   +'.casino-dia small{font-size:9.5px;letter-spacing:.14em;color:#f3c66a}'
   +'.casino-dia:active{filter:brightness(1.25)}'
   +'.casino-top-actions{display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap}'
   +'.casino-top-gold{font-size:14px;color:#ffe9a8}'
   +'.casino-top-back{border-color:#f3c66a;color:#ffe9a8;background:rgba(0,0,0,.25)}';
   document.head.appendChild(st);
 }
 function overlay(){
   var el=document.getElementById('casino-overlay');
   if(el)return el;
   el=document.createElement('div'); el.id='casino-overlay'; el.className='casino-overlay';
   el.innerHTML='<div class="casino-panel" role="dialog" aria-label="カジノ ルナ・ラビット">'
     +'<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><div>'
     +'<span class="v025-demo-label">CASINO</span><h2>カジノ「ルナ・ラビット」</h2>'
     +'<div>所持コイン <b id="casino-gold">'+fmt(gold())+'</b> ◈</div></div>'
     +'<button type="button" class="btn outline" onclick="closeCasino()">出る</button></div>'
     +'<div class="casino-bet"><span>賭け金</span>'
     +BET_STEPS.map(function(b){return '<button type="button" class="btn mini outline casino-bet-btn" data-bet="'+b+'" onclick="casinoSetBet('+b+')">'+fmt(b)+'</button>';}).join('')
     +'</div>'
     +'<div class="casino-tabs">'
     +'<button type="button" class="btn outline casino-tab" data-tab="slot" onclick="casinoTab(\'slot\')">🎰 スロット</button>'
     +'<button type="button" class="btn outline casino-tab" data-tab="hl" onclick="casinoTab(\'hl\')">🃏 ハイ＆ロー</button>'
     +'<button type="button" class="btn outline casino-tab" data-tab="roulette" onclick="casinoTab(\'roulette\')">🎡 ルーレット</button>'
     +'<button type="button" class="btn outline casino-tab" data-tab="keiba" onclick="casinoTab(\'keiba\')">🐴 競馬</button>'
     +'</div>'
     +'<div class="casino-stage" id="casino-stage"></div>'
     +'<div class="casino-msg" id="casino-msg"></div>'
     +'<div class="casino-log" id="casino-log"></div>'
     +'</div>';
   document.body.appendChild(el);
   return el;
 }
 function refreshChrome(){
   var g=document.getElementById('casino-gold'); if(g)g.textContent=fmt(gold());
   document.querySelectorAll('.casino-bet-btn').forEach(function(b){
     b.classList.toggle('on',Number(b.getAttribute('data-bet'))===state.bet);
   });
   document.querySelectorAll('.casino-tab').forEach(function(b){
     b.classList.toggle('on',b.getAttribute('data-tab')===state.tab);
   });
 }
 function msg(t){ var m=document.getElementById('casino-msg'); if(m)m.textContent=t||''; }
 function log(t){ var l=document.getElementById('casino-log'); if(l)l.textContent=t||''; }
 /* 賭け金を差し引く。足りなければ false */
 function takeBet(){
   if(state.busy)return false;
   if(!canBet()){ msg('コインが足りません。賭け金を下げるか、ダンジョンなどで稼いでください。'); return false; }
   S.gold=gold()-state.bet; var s=stats(); s.plays++; s.wagered+=state.bet; save(); refreshChrome(); return true;
 }
 /* 配当を払う（0なら何もしない） */
 function payOut(amount,label){
   amount=Math.max(0,Math.floor(amount));
   if(amount>0){ S.gold=gold()+amount; stats().won+=amount; save(); }
   refreshChrome();
   return amount;
 }
 window.openCasino=function(){
   ensureStyle(); overlay().style.display='flex';
   refreshChrome(); casinoTab(state.tab); msg('いらっしゃいませ。ゲームを選んでください。');
 };
 window.closeCasino=function(){
   if(state.busy)return;
   if(typeof hlActive==='function'&&hlActive()){ msg('ハイ＆ロー進行中です。「やめる」で確定してから出てください。'); return; }
   var el=document.getElementById('casino-overlay'); if(el)el.style.display='none';
   try{render();}catch(_){}
 };
 window.casinoSetBet=function(b){ if(state.busy)return; state.bet=b; refreshChrome(); };
 window.casinoTab=function(tab){
   if(state.busy)return;
   if(tab!==state.tab&&typeof hlActive==='function'&&hlActive()){ msg('ハイ＆ロー進行中です。「やめる」で確定してから移動してください。'); return; }
   state.tab=tab; refreshChrome(); log(''); msg('');
   if(tab==='slot')slotRender();
   else if(tab==='hl')hlRender();
   else if(tab==='roulette')rouletteRender();
   else if(tab==='keiba')keibaRender();
 };
 function stage(html){ var s=document.getElementById('casino-stage'); if(s)s.innerHTML=html; }
 function needGoldNote(){
   return canBet()?'':'<p style="color:#ff9d9d">コイン不足のため遊べません（賭け金 '+fmt(state.bet)+' ◈）</p>';
 }

 /* ---------- スロット ---------- */
 var SLOT_SYMS=[
   {g:'７',w:2,pay:100},{g:'🐴',w:4,pay:40},{g:'✧',w:7,pay:20},
   {g:'☽',w:10,pay:12},{g:'♥',w:13,pay:8},{g:'♠',w:16,pay:5}
 ];
 var SLOT_TOTAL=SLOT_SYMS.reduce(function(a,s){return a+s.w;},0);
 function slotPick(){ var r=Math.random()*SLOT_TOTAL,i; for(i=0;i<SLOT_SYMS.length;i++){ r-=SLOT_SYMS[i].w; if(r<0)return i; } return SLOT_SYMS.length-1; }
 function slotRender(shown){
   var glyphs=shown||['✧','✧','✧'];
   stage('<div>星灯スロット ― 3つ揃いで配当、2つ揃いは賭け金が戻ります</div>'
     +'<div class="slot-reels">'+glyphs.map(function(g){return '<div class="slot-reel">'+g+'</div>';}).join('')+'</div>'
     +'<div style="font-size:12px;opacity:.85">７７７ ×100 ／ 🐴 ×40 ／ ✧ ×20 ／ ☽ ×12 ／ ♥ ×8 ／ ♠ ×5</div>'
     +needGoldNote()
     +'<div style="margin-top:10px"><button type="button" class="btn" '+((state.busy||!canBet())?'disabled':'')+' onclick="slotSpin()">回す（'+fmt(state.bet)+' ◈）</button></div>');
 }
 window.slotSpin=function(){
   if(!takeBet())return;
   state.busy=true; refreshChrome();
   var fin=[slotPick(),slotPick(),slotPick()],ticks=0;
   var iv=setInterval(function(){
     ticks++;
     var shown=[0,1,2].map(function(i){ return ticks>(6+i*5)?SLOT_SYMS[fin[i]].g:SLOT_SYMS[slotPick()].g; });
     slotRender(shown);
     if(ticks>=22){ clearInterval(iv); state.busy=false; slotSettle(fin); }
   },70);
 };
 function slotSettle(fin){
   var a=fin[0],b=fin[1],c=fin[2],gain=0,label='';
   if(a===b&&b===c){ gain=state.bet*SLOT_SYMS[a].pay; label=SLOT_SYMS[a].g+' 3つ揃い！ ×'+SLOT_SYMS[a].pay; }
   else if(a===b||b===c||a===c){ gain=state.bet; label='2つ揃い ― 賭け金返金'; }
   payOut(gain,label);
   slotRender(fin.map(function(i){return SLOT_SYMS[i].g;}));
   msg(gain>0?label+' → +'+fmt(gain)+' ◈':'はずれ… またどうぞ。');
 }

 /* ---------- ハイ＆ロー ---------- */
 var hl={active:false,card:0,streak:0,pot:0};
 function hlActive(){ return !!hl.active; }
 function cardLabel(n){ return n===1?'A':n===11?'J':n===12?'Q':n===13?'K':String(n); }
 function hlRender(){
   stage('<div>ハイ＆ロー ― 次のカードが今より高いか低いかを当てます。連勝するほど倍率アップ、同数は負け。「やめる」でその場で確定。</div>'
    +'<div class="hl-cards"><div><div class="hl-card">'+(hl.active?cardLabel(hl.card):'？')+'</div><div>今のカード</div></div>'
    +'<div style="font-size:26px">▶</div>'
    +'<div><div class="hl-card back">？</div><div>次のカード</div></div></div>'
    +(hl.active
      ? '<div>'+hl.streak+'連勝中 ― いま降りると <b>'+fmt(hl.pot)+' ◈</b></div>'
        +'<div style="margin-top:8px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">'
        +'<button type="button" class="btn" onclick="hlGuess(1)">高い ▲</button>'
        +'<button type="button" class="btn" onclick="hlGuess(-1)">低い ▼</button>'
        +'<button type="button" class="btn outline" onclick="hlCash()">やめる（確定）</button></div>'
      : needGoldNote()+'<div style="margin-top:10px"><button type="button" class="btn" '+(!canBet()?'disabled':'')+' onclick="hlStart()">はじめる（'+fmt(state.bet)+' ◈）</button></div>'));
 }
 window.hlStart=function(){
   if(hl.active||!takeBet())return;
   hl={active:true,card:1+Math.floor(Math.random()*13),streak:0,pot:state.bet};
   hlRender(); msg('最初のカードは '+cardLabel(hl.card)+'。次は高い？ 低い？');
 };
 window.hlGuess=function(dir){
   if(!hl.active)return;
   var next=1+Math.floor(Math.random()*13);
   var win=(dir>0&&next>hl.card)||(dir<0&&next<hl.card);
   if(!win){ hl.active=false; hlRender(); msg('次のカードは '+cardLabel(next)+' ― はずれ。賭け金は没収です…'); return; }
   hl.streak++; hl.card=next;
   hl.pot=Math.floor(state.bet*Math.pow(1.35,hl.streak));
   hlRender();
   msg(cardLabel(next)+' ― 正解！ '+hl.streak+'連勝。降りれば '+fmt(hl.pot)+' ◈ です。');
 };
 window.hlCash=function(){
   if(!hl.active)return;
   var got=payOut(hl.pot,'ハイ＆ロー');
   hl.active=false; hlRender();
   msg('確定！ +'+fmt(got)+' ◈');
 };

 /* ---------- ルーレット ---------- */
 var REDS={1:1,3:1,5:1,7:1,9:1,12:1,14:1,16:1,18:1,19:1,21:1,23:1,25:1,27:1,30:1,32:1,34:1,36:1};
 var rl={pick:'red',num:7};
 var RL_OPTS=[['red','赤'],['black','黒'],['even','偶数'],['odd','奇数'],['low','1〜18'],['high','19〜36'],['num','一点賭け']];
 function rouletteRender(num){
   var cls=(num===0||num==='0')?'green':(num==null?'':(REDS[num]?'red':'black'));
   stage('<div>宵星ルーレット ― 赤／黒などは2倍、一点賭けは36倍。0は緑で、赤黒などの賭けは全部外れます。</div>'
    +'<div class="roulette-num '+cls+'">'+(num==null?'―':num)+'</div>'
    +'<div class="keiba-pick">'+RL_OPTS.map(function(o){
        return '<button type="button" class="btn mini outline '+(rl.pick===o[0]?'on':'')+'" onclick="rlPick(\''+o[0]+'\')">'+o[1]+'</button>';
      }).join('')
    +(rl.pick==='num'?'<span>数字 <select id="rl-num" onchange="rlNum(this.value)">'+Array.from({length:37},function(_,i){return '<option value="'+i+'" '+(rl.num===i?'selected':'')+'>'+i+'</option>';}).join('')+'</select></span>':'')
    +'</div>'
    +needGoldNote()
    +'<div style="margin-top:6px"><button type="button" class="btn" '+((state.busy||!canBet())?'disabled':'')+' onclick="rlSpin()">回す（'+fmt(state.bet)+' ◈）</button></div>');
 }
 window.rlPick=function(p){ if(state.busy)return; rl.pick=p; rouletteRender(); };
 window.rlNum=function(v){ rl.num=Number(v); };
 window.rlSpin=function(){
   if(!takeBet())return;
   state.busy=true; refreshChrome();
   var fin=Math.floor(Math.random()*37),ticks=0;
   var iv=setInterval(function(){
     ticks++;
     rouletteRender(ticks>16?fin:Math.floor(Math.random()*37));
     if(ticks>=17){ clearInterval(iv); state.busy=false; rlSettle(fin); }
   },80);
 };
 function rlSettle(n){
   var win=false,mult=0;
   if(rl.pick==='red'){ win=!!REDS[n]; mult=2; }
   else if(rl.pick==='black'){ win=n!==0&&!REDS[n]; mult=2; }
   else if(rl.pick==='even'){ win=n!==0&&n%2===0; mult=2; }
   else if(rl.pick==='odd'){ win=n%2===1; mult=2; }
   else if(rl.pick==='low'){ win=n>=1&&n<=18; mult=2; }
   else if(rl.pick==='high'){ win=n>=19&&n<=36; mult=2; }
   else if(rl.pick==='num'){ win=n===rl.num; mult=36; }
   var gain=win?state.bet*mult:0;
   payOut(gain,'ルーレット');
   rouletteRender(n);
   var color=n===0?'緑':(REDS[n]?'赤':'黒');
   msg('出目は '+n+'（'+color+'）― '+(win?'当たり！ +'+fmt(gain)+' ◈':'はずれ…'));
 }

 /* ---------- 競馬 ---------- */
 var HORSES=[
   {name:'ホシゾラキング',color:'#f3c66a',base:10},
   {name:'ツキノウサギ',color:'#f5a8d0',base:8},
   {name:'トモシビヒメ',color:'#ff9d7d',base:7},
   {name:'ヨルノテイオー',color:'#9db8ff',base:6},
   {name:'ヒカリサファイア',color:'#7dd8e8',base:5},
   {name:'カゼノタクト',color:'#a8e87d',base:4},
   {name:'ウサギノダンス',color:'#d8a8ff',base:3},
   {name:'ケイバキング',color:'#ffd27d',base:2}
 ];
 var kb={pick:0,type:'win',odds:[],form:[]};
 function keibaPrep(){
   kb.form=HORSES.map(function(h){return h.base*(0.85+Math.random()*0.3);});
   var tot=kb.form.reduce(function(a,b){return a+b;},0);
   kb.odds=kb.form.map(function(f){return Math.max(1.1,Math.round((0.88/(f/tot))*10)/10);});
 }
 function keibaRender(prog){
   if(!kb.odds.length)keibaPrep();
   var racing=!!prog;
   stage('<div>ルナラビット杯 ― 馬を選んで単勝（1着）か複勝（3着以内）に賭けます。オッズはレースごとに変わります。</div>'
    +'<div class="keiba-pick">'+HORSES.map(function(h,i){
        return '<button type="button" class="btn mini outline '+(kb.pick===i?'on':'')+'" '+(racing?'disabled':'')+' onclick="keibaPick('+i+')">'+(i+1)+' '+h.name+' <b>'+kb.odds[i].toFixed(1)+'倍</b></button>';
      }).join('')+'</div>'
    +'<div class="keiba-pick">'
    +'<button type="button" class="btn mini outline '+(kb.type==='win'?'on':'')+'" '+(racing?'disabled':'')+' onclick="keibaType(\'win\')">単勝</button>'
    +'<button type="button" class="btn mini outline '+(kb.type==='place'?'on':'')+'" '+(racing?'disabled':'')+' onclick="keibaType(\'place\')">複勝</button></div>'
    +HORSES.map(function(h,i){
        var p=racing?Math.min(100,prog[i]):0;
        return '<div class="keiba-lane"><span class="nm">'+(i+1)+' '+h.name+'</span>'
          +'<span class="keiba-track"><span class="keiba-run" style="left:calc('+p+'% - '+(p>92?30:2)+'px);background:'+h.color+'">🐴</span></span></div>';
      }).join('')
    +needGoldNote()
    +'<div style="margin-top:8px"><button type="button" class="btn" '+((racing||state.busy||!canBet())?'disabled':'')+' onclick="keibaStart()">出走！（'+fmt(state.bet)+' ◈）</button></div>');
 }
 window.keibaPick=function(i){ if(state.busy)return; kb.pick=i; keibaRender(); };
 window.keibaType=function(t){ if(state.busy)return; kb.type=t; keibaRender(); };
 window.keibaStart=function(){
   if(!takeBet())return;
   state.busy=true; refreshChrome();
   var prog=HORSES.map(function(){return 0;});
   var maxForm=Math.max.apply(null,kb.form);
   var iv=setInterval(function(){
     var done=false;
     for(var i=0;i<prog.length;i++){ prog[i]+=(kb.form[i]/maxForm)*(1.6+Math.random()*3.4); if(prog[i]>=100)done=true; }
     keibaRender(prog);
     if(done){ clearInterval(iv); state.busy=false; keibaSettle(prog); }
   },120);
 };
 function keibaSettle(prog){
   var order=HORSES.map(function(_,i){return i;}).sort(function(a,b){return prog[b]-prog[a];});
   var rank=order.indexOf(kb.pick)+1,odds=kb.odds[kb.pick],gain=0,kind='';
   if(kb.type==='win'&&rank===1){ gain=Math.floor(state.bet*odds/10)*10; kind='単勝'; }
   else if(kb.type==='place'&&rank<=3){ gain=Math.floor(state.bet*(1+(odds-1)*0.3)/10)*10; kind='複勝'; }
   payOut(gain,'競馬');
   var result=order.map(function(h,i){return (i+1)+'着 '+HORSES[h].name;}).join(' ／ ');
   keibaRender(prog);
   log('結果: '+result);
   msg(gain>0
     ? HORSES[kb.pick].name+' は '+rank+'着 ― '+kind+'的中！ +'+fmt(gain)+' ◈'
     : HORSES[kb.pick].name+' は '+rank+'着 ― はずれ… 1着は '+HORSES[order[0]].name+' でした。');
   keibaPrep();
 }
})();
