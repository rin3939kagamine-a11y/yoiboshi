/* 宵星の契約者 RE:START — VSイベント v1
 * ストーリーボスの強化版に挑むイベント戦。試遊（boss-trial）の仕組みを使い、
 * 報酬あり・味方補正なし・ボス強化ありの別モードとして実装する。
 * セーブ追加項目は S.vsEvent のみ（未知項目は移行で保持される）。物語・戦闘計算式は変更しない。 */
(function(){
 'use strict';
 if(typeof bossTrials!=='function'||typeof startBattle!=='function'||typeof bossTrialCard!=='function')return;
 var VS_EXCLUDE={q35:1,q52:1}; /* 勝利不要のイベント戦は対象外 */
 function vsList(){ return bossTrials().filter(function(t){return !VS_EXCLUDE[t.qid];}); }
 function vsState(){ if(!S.vsEvent||typeof S.vsEvent!=='object')S.vsEvent={cleared:{},wins:{}}; if(!S.vsEvent.cleared)S.vsEvent.cleared={}; if(!S.vsEvent.wins)S.vsEvent.wins={}; return S.vsEvent; }
 function vsEventCard(){
   var st=(typeof S!=='undefined'&&S&&S.vsEvent)||{cleared:{},wins:{}};
   var btns=vsList().map(function(t){
     var w=(st.wins&&st.wins[t.qid])||0;
     var badge=w?('<small style="color:#7dd87d">撃破 '+w+'回（再戦: 育成コイン3,000）</small>'):('<small>初撃破: 星晶石100＋育成コイン10,000</small>');
     return '<button type="button" class="boss-trial-btn" onclick="startVsBattle(\''+t.qid+'\')">'
       +(t.img?('<img src="'+t.img+'" alt="">'):('<span class="boss-trial-noimg" aria-hidden="true" style="display:grid;place-items:center;width:56px;height:56px;border-radius:12px;background:#40232a;color:#f36a6a;font-size:26px;flex:none">VS</span>'))
       +'<span><b>VS '+esc(t.name)+'</b>'+badge+'</span></button>';
   }).join('');
   return '<section class="card pad vs-event-card" aria-label="VSイベント"><div><span class="v025-demo-label">VS EVENT</span><h3>VSイベント（ボス強化戦）</h3><p>ストーリーボスを強化したイベント戦です。ボスは体力3倍・攻撃1.4倍、取り巻きは体力2倍・攻撃1.2倍。試遊と違い、<strong>今の編成の実力のまま</strong>戦い、勝つと報酬があります（初撃破: 星晶石100＋育成コイン10,000／再戦: 育成コイン3,000）。負けてもペナルティはありません。</p></div><div class="boss-trial-list">'+btns+'</div></section>';
 }
 var _btc=bossTrialCard;
 bossTrialCard=function(){ return _btc()+vsEventCard(); };
 function scaleFoes(){
   if(!battle)return;
   (battle.enemies||[]).forEach(function(e){
     if(!e||!(e.max>0)||e.max>=1e8)return;
     if(e.kind==='boss'){ e.max=Math.round(e.max*3); e.hp=e.max; e.atk=Math.round((Number(e.atk)||0)*1.4); }
     else { e.max=Math.round(e.max*2); e.hp=e.max; e.atk=Math.round((Number(e.atk)||0)*1.2); }
   });
 }
 window.startVsBattle=function(qid){
   if(!S.gameStarted)return;
   if(!vsList().some(function(t){return t.qid===qid;}))return;
   var pim=passiveIncomingMultiplier; passiveIncomingMultiplier=function(){return 0;};
   try{
     startBattle(qid,null,'boss-trial');
     if(!battle||!battle.preview)return;
     battle.bossTrial=true; battle.vsEvent=true;
     if(battle.turnBattle&&typeof tbNewWave==='function'){ battle.wave=battle.totalWaves-1; tbNewWave(QUEST_BY_ID[qid]); }
     scaleFoes();
   }finally{ passiveIncomingMultiplier=pim; }
   render();
 };
 var _fb=finishBattle;
 finishBattle=function(won){
   var b=battle, isVs=!!(b&&b.vsEvent), qid=b?b.qid:null;
   var r=_fb(won);
   if(isVs){
     var t=bossTrials().find(function(x){return x.qid===qid;});
     var nm=t?('VS '+t.name):'VSイベント';
     if(won){
       var st=vsState(); var first=!st.cleared[qid];
       st.cleared[qid]=1; st.wins[qid]=(st.wins[qid]||0)+1;
       var msg;
       if(first){ S.gems+=100; S.gold+=10000; msg='初撃破！ 星晶石100と育成コイン10,000を手に入れました。'; }
       else { S.gold+=3000; msg='撃破！ 育成コイン3,000を手に入れました。'; }
       if(typeof persist==='function')persist();
       dialog={title:nm+' 撃破！',message:msg};
     }else{
       dialog={title:nm+' 終了',message:'強化ボスに敗れました。ペナルティはありません。編成や育成を見直して再挑戦できます。'};
     }
     try{render();}catch(_){}
     setTimeout(function(){ try{var el=document.querySelector('.vs-event-card'); if(el)el.scrollIntoView({block:'start'});}catch(_){} },60);
   }
   return r;
 };
})();
