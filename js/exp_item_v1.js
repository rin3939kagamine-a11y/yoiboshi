// 星灯の雫（経験値アイテム）＋アイテム基盤＋スタートダッシュ／通常ログインボーナス
// - アイテムは S.items に個数で持つ（旧セーブは未定義でも 0 として読む）。
// - 「使う」：キャラ詳細（育成）画面に所持数とボタン差し込む。
// - 「渡す」口は YoiItems に用意だけ（交流プレゼントは次の段で使う）。
// - 入手：クエスト初回クリア／ダンジョンのドロップ／実績（game.js 側）／ログインボーナス。
(function(){
  'use strict';
  var DEFS={
    exp_s:{name:'星灯の雫・小',xp:30,icon:'assets/items/shizuku_s.webp'},
    exp_m:{name:'星灯の雫・中',xp:100,icon:'assets/items/shizuku_m.webp'},
    exp_l:{name:'星灯の雫・大',xp:300,icon:'assets/items/shizuku_l.webp'},
    exp_xl:{name:'星灯の雫・特大',xp:1000,icon:'assets/items/shizuku_xl.webp'}
  };
  var ORDER=['exp_s','exp_m','exp_l','exp_xl'];
  function items(){ if(!S.items||typeof S.items!=='object')S.items={}; return S.items; }
  function count(id){ var n=Number(items()[id]); return isFinite(n)&&n>0?Math.floor(n):0; }
  function grant(map){
    var it=items(),lines=[];
    for(var i=0;i<ORDER.length;i++){
      var id=ORDER[i],n=map?Math.floor(Number(map[id])||0):0;
      if(n>0){ it[id]=count(id)+n; lines.push(DEFS[id].name+' ×'+n); }
    }
    var rt=map?Math.floor(Number(map['random_ticket'])||0):0;
    if(rt>0){ it['random_ticket']=count('random_ticket')+rt; lines.push('ランダムチケット ×'+rt); }
    if(lines.length){ try{persist();}catch(_){} }
    return lines;
  }
  // party_exp_v1.js の経験値ルールと同じ（lv×10 の階段、上限は限界突破）
  function grantUnitXp(unitId,xp){
    var d=null; try{d=data(unitId);}catch(_){d=null;}
    if(!d)return null;
    if(d.lv>=levelCapFor(d)){ d.exp=0; return {lv:d.lv,up:false}; }
    var exp=(Number(d.exp)||0)+xp,lv=d.lv,before=lv;
    while(lv<levelCapFor(d)&&exp>=lv*10){ exp-=lv*10; lv++; }
    d.lv=lv; d.exp=lv>=levelCapFor(d)?0:exp;
    return {lv:lv,up:lv>before};
  }
  function useOn(unitId,itemId){
    var def=DEFS[itemId]; if(!def)return;
    if(count(itemId)<=0){ try{toast('所持していません');}catch(_){} return; }
    var d=null; try{d=data(unitId);}catch(_){d=null;}
    if(!d){ try{toast('未所持のユニットです');}catch(_){} return; }
    if(d.lv>=levelCapFor(d)){ try{toast('レベル上限です');}catch(_){} return; }
    items()[itemId]=count(itemId)-1;
    var r=grantUnitXp(unitId,def.xp);
    try{persist();}catch(_){}
    try{render();}catch(_){}
    try{toast(def.name+' を使用：経験値 +'+def.xp+(r&&r.up?' ／ Lv.'+r.lv+' にアップ！':''));}catch(_){}
  }
  function showRewardLines(lines){
    var shown=false,i;
    try{
      if(typeof battleResult!=='undefined'&&battleResult&&Array.isArray(battleResult.rewards)){
        for(i=0;i<lines.length;i++)battleResult.rewards.push(lines[i]);
        shown=true;
      }
    }catch(_){}
    if(!shown){
      try{ if(dialog&&typeof dialog.message==='string'){ dialog.message+='\n'+lines.join('\n'); shown=true; } }catch(_){}
    }
    if(shown){ try{render();}catch(_){} }
    else{ try{toast(lines.join(' ／ '));}catch(_){} }
  }
  // ---- 入手：クエスト初回クリアとダンジョンのドロップ ----
  var QUEST_REWARDS={q1:{exp_s:2},q2:{exp_s:1,exp_m:1},q3:{exp_m:2},q4:{exp_m:1,exp_l:1},q5:{exp_m:2},q6:{exp_l:1}};
  var DUNGEON_DROPS={
    dungeon_exp_1:{exp_s:2,exp_m:1},dungeon_exp_2:{exp_m:2,exp_l:1},dungeon_exp_3:{exp_l:2},dungeon_exp_4:{exp_l:2},
    dungeon_gold_1:{exp_s:1},dungeon_gold_2:{exp_s:2},dungeon_gold_3:{exp_m:1},dungeon_gold_4:{exp_m:1}
  };
  var DUNGEON_RARE={dungeon_exp_4:{id:'exp_xl',rate:0.10},dungeon_gold_4:{id:'exp_xl',rate:0.05}};
  var origFinish=finishBattle;
  finishBattle=function(won){
    var b=null; try{b=battle;}catch(_){b=null;}
    var qid=b?b.qid:null;
    var excluded=!b||!!b.preview||!!b.training||!!b.bossTrial;
    var isGrind=!!(b&&b.grind);
    var wasComplete=false;
    try{wasComplete=!!(qid&&S.quests[qid]&&S.quests[qid].complete);}catch(_){wasComplete=false;}
    origFinish.apply(this,arguments);
    if(!won||!qid||excluded)return;
    var lines=[];
    if(DUNGEON_DROPS[qid]){
      var dm={},k;
      for(k in DUNGEON_DROPS[qid])dm[k]=DUNGEON_DROPS[qid][k];
      var rare=DUNGEON_RARE[qid];
      if(rare&&Math.random()<rare.rate)dm[rare.id]=(dm[rare.id]||0)+1;
      lines=grant(dm);
    }else if(QUEST_REWARDS[qid]&&!wasComplete){
      var nowComplete=false;
      try{nowComplete=!!(S.quests[qid]&&S.quests[qid].complete);}catch(_){nowComplete=false;}
      if(nowComplete)lines=grant(QUEST_REWARDS[qid]);
    }
    if(lines.length&&!isGrind)showRewardLines(lines.map(function(t){return 'アイテム獲得：'+t;}));
  };
  // ---- スキップ時のダンジョンドロップ（party_exp の実効回数に合わせる） ----
  var origSkipClear=(typeof skipClear==='function')?skipClear:null;
  if(origSkipClear){
    skipClear=function(id,count){
      try{window.__ybSkipEff=null;}catch(_){}
      origSkipClear.apply(this,arguments);
      var eff=0;
      try{ if(window.__ybSkipEff&&window.__ybSkipEff.id===id)eff=window.__ybSkipEff.eff|0; }catch(_){}
      if(!(eff>0)||!DUNGEON_DROPS[id])return;
      var dm={},k;
      for(k in DUNGEON_DROPS[id])dm[k]=DUNGEON_DROPS[id][k]*eff;
      var rare=DUNGEON_RARE[id];
      if(rare){ var rc=0; for(var ri=0;ri<eff;ri++)if(Math.random()<rare.rate)rc++; if(rc)dm[rare.id]=(dm[rare.id]||0)+rc; }
      var lines=grant(dm);
      if(lines.length){ try{toast('アイテム獲得：'+lines.join(' ／ '));}catch(_){} }
    };
  }
  // ---- ログインボーナス（スタートダッシュ7日＋通常30日サイクル） ----
  var DASH=[{gems:300},{items:{exp_s:2}},{gold:1000},{gems:300},{items:{exp_m:1}},{gold:2000,mukimuki:1},{gems:500,items:{exp_l:1},mukimuki:1}];
  var CYCLE=[
    {gems:50},{gold:300},{items:{exp_s:1}},{gems:50},{gold:500},{items:{exp_s:1}},{gems:100},
    {gold:300},{items:{exp_s:1}},{mukimuki:1},{gems:50},{gold:500},{items:{exp_s:1}},{gems:100},
    {gold:800},{items:{exp_m:1}},{gems:50},{gold:300},{items:{exp_s:1}},{mukimuki:1},
    {gems:100},{gold:500},{items:{exp_s:1}},{gems:50},{gold:800},{items:{exp_m:1}},{gems:100},
    {gold:1000},{items:{exp_s:1}},{gems:300,items:{exp_l:1,random_ticket:1}}
  ];
  function todayStr(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function applyReward(r){
    var lines=[];
    if(!r)return lines;
    if(r.gems){ S.gems=(Number(S.gems)||0)+r.gems; lines.push('✧ 星晶石 +'+r.gems); }
    if(r.gold){ S.gold=(Number(S.gold)||0)+r.gold; lines.push('◈ 育成コイン +'+r.gold); }
    if(r.mukimuki){ S.mukimuki=Math.max(0,(Number(S.mukimuki)||0))+r.mukimuki; lines.push('ムキムキー ×'+r.mukimuki); }
    if(r.items){ var g=grant(r.items); for(var i=0;i<g.length;i++)lines.push(g[i]); }
    return lines;
  }
  function showBonusOverlay(lines){
    var old=document.getElementById('yb-loginbonus-overlay');
    if(old)old.remove();
    var ov=document.createElement('div');
    ov.id='yb-loginbonus-overlay';
    ov.setAttribute('style','position:fixed;inset:0;z-index:1400;background:rgba(10,18,34,.55);overflow-y:auto;padding:18px 12px;box-sizing:border-box');
    ov.innerHTML='<div class="card" style="max-width:480px;margin:8vh auto 0;padding:16px 18px;background:#f7f9ff;color:#1d2a44">'
      +'<b style="font-size:16px">ログインボーナス</b>'
      +'<p style="margin:10px 0;line-height:1.7">'+lines.map(function(t){return t.replace(/</g,'&lt;');}).join('<br>')+'</p>'
      +'<button type="button" class="btn primary" style="width:100%" onclick="document.getElementById(\'yb-loginbonus-overlay\').remove();try{render()}catch(_){}">受け取る</button></div>';
    document.body.appendChild(ov);
  }
  var bonusChecked=false;
  function checkLoginBonus(){
    if(bonusChecked)return;
    if(typeof S==='undefined'||!S||!S.gameStarted)return;
    // Ver.1.09.3.7: 新規開始のチュートリアル（オンボーディング）の間は出さない。
    // 区切りは「最初の依頼クリアで進む stage='home'」以降とする。ホーム案内（'home'→'done'）は
    // 「つづきから」の回では本体が出さない作りのため、そこを条件にすると再開した人が受け取れなくなる。
    // オンボーディングの無い既存セーブ（enabled=false）には影響せず、区切りまでは判定を繰り返す。
    try{var ob=S.onboarding;if(ob&&ob.enabled&&ob.stage!=='home'&&ob.stage!=='done')return;}catch(_){}
    if(document.getElementById('boot-loading'))return;
    // Ver.1.09.2.0: ホーム以外のメニュー画面でも受け取れるようにする（物語・戦闘・調査の最中は待つ）
    if(!(typeof view==='string'&&['home','story','city','roster','gacha','talk','records','training'].includes(view)))return;
    try{if(typeof storySession!=='undefined'&&storySession)return;if(typeof battle!=='undefined'&&battle)return;if(typeof battleResult!=='undefined'&&battleResult)return;}catch(_){}
    bonusChecked=true;
    var lb=S.loginBonus;
    if(!lb||typeof lb!=='object')lb={last:'',days:0,cycleDay:0};
    var today=todayStr();
    if(lb.last===today){ S.loginBonus=lb; return; }
    var lines=[];
    if((lb.days||0)<7){
      var d=applyReward(DASH[lb.days||0]);
      for(var i=0;i<d.length;i++)lines.push('スタートダッシュ '+((lb.days||0)+1)+'日目：'+d[i]);
      lb.days=(lb.days||0)+1;
    }
    var cd=(lb.cycleDay||0)%30;
    var c=applyReward(CYCLE[cd]);
    for(var j=0;j<c.length;j++)lines.push('ログインボーナス '+(cd+1)+'日目：'+c[j]);
    lb.cycleDay=(lb.cycleDay||0)+1;
    lb.last=today;
    S.loginBonus=lb;
    try{persist();}catch(_){}
    if(lines.length)showBonusOverlay(lines);
  }
  var bonusTimer=setInterval(function(){
    checkLoginBonus();
    if(bonusChecked)clearInterval(bonusTimer);
  },800);
  // ---- 育成画面への差し込み ----
  function injectPanel(){
    var app=document.getElementById('app');
    if(!app||app.querySelector('#yb-item-panel'))return;
    var btn=app.querySelector('button[onclick*="levelUp(\'"]');
    if(!btn)return;
    var unitId=null;
    try{unitId=S.selected;}catch(_){unitId=null;}
    if(!unitId)return;
    var d=null; try{d=data(unitId);}catch(_){d=null;}
    if(!d)return;
    var cap=0; try{cap=levelCapFor(d);}catch(_){cap=0;}
    var rows='';
    for(var i=0;i<ORDER.length;i++){
      var id=ORDER[i],n=count(id);
      rows+='<div style="display:flex;align-items:center;gap:8px;padding:4px 0">'
        +'<img src="'+DEFS[id].icon+'" alt="" style="width:34px;height:34px;object-fit:contain">'
        +'<span style="flex:1">'+DEFS[id].name+'<small style="opacity:.7"> （経験値 +'+DEFS[id].xp+'）</small></span>'
        +'<small>所持 '+n+'</small>'
        +(n>0&&d.lv<cap?'<button type="button" class="btn primary" style="padding:6px 14px" onclick="YoiItems.useOn(\''+unitId+'\',\''+id+'\')">使う</button>':'')
        +'</div>';
    }
    var selN=0; try{selN=Number(S.heroSelectTickets)||0;}catch(_){selN=0;}
    var rndN=count('random_ticket');
    var ticketRows='';
    ticketRows+='<div style="display:flex;align-items:center;gap:8px;padding:4px 0">'
      +'<span style="width:34px;text-align:center;font-size:19px">✦</span>'
      +'<span style="flex:1">選択チケット<small style="opacity:.7"> （出会ったヒロインのSSRを1つ選んで迎える）</small></span>'
      +'<small>所持 '+selN+'</small>'
      +(selN>0?'<button type="button" class="btn primary" style="padding:6px 14px" onclick="YoiItems.useSelectTicket()">使う</button>':'')
      +'</div>';
    ticketRows+='<div style="display:flex;align-items:center;gap:8px;padding:4px 0">'
      +'<span style="width:34px;text-align:center;font-size:19px">✧</span>'
      +'<span style="flex:1">ランダムチケット<small style="opacity:.7"> （通常募集を1回引ける）</small></span>'
      +'<small>所持 '+rndN+'</small>'
      +(rndN>0?'<button type="button" class="btn primary" style="padding:6px 14px" onclick="YoiItems.useRandomTicket()">使う</button>':'')
      +'</div>';
    var panel=document.createElement('section');
    panel.id='yb-item-panel';
    panel.className='card pad';
    panel.style.marginTop='10px';
    panel.innerHTML='<h3 style="margin:0 0 6px">アイテム</h3>'+rows+'<h3 style="margin:12px 0 6px">チケット</h3>'+ticketRows;
    var row=btn.closest('.train-action-row')||btn.parentElement;
    if(row&&row.parentElement)row.parentElement.insertBefore(panel,row.nextSibling);
  }
  var mo=new MutationObserver(function(){ injectPanel(); });
  function startObserver(){
    var app=document.getElementById('app');
    if(app)mo.observe(app,{childList:true,subtree:true});
    else setTimeout(startObserver,600);
  }
  startObserver();
  // ---- チケット（アイテム欄から使う） ----
  function useRandomTicket(){
    if(count('random_ticket')<=0){ try{toast('ランダムチケットがありません');}catch(_){} return; }
    try{ pullRandomTicket(); }catch(_){ try{toast('募集を開けませんでした');}catch(__){} }
  }
  function closeSelectTicket(){ var ov=document.getElementById('yb-ticket-overlay'); if(ov)ov.remove(); }
  function escHtml(s){ return String(s==null?'':s).replace(/</g,'&lt;'); }
  function useSelectTicket(){
    var n=0; try{n=Number(S.heroSelectTickets)||0;}catch(_){n=0;}
    if(n<=0){ try{toast('選択チケットがありません');}catch(_){} return; }
    var options=[]; try{options=ticketEligibleUnits();}catch(_){options=[];}
    closeSelectTicket();
    var ov=document.createElement('div');
    ov.id='yb-ticket-overlay';
    ov.setAttribute('style','position:fixed;inset:0;z-index:1400;background:rgba(10,18,34,.55);overflow-y:auto;padding:18px 12px;box-sizing:border-box');
    var inner='<div class="card" style="max-width:560px;margin:6vh auto 0;padding:16px 18px;background:#f7f9ff;color:#1d2a44">'
      +'<b style="font-size:16px">選択チケット <small>残り '+n+'枚</small></b>'
      +'<p style="margin:10px 0;line-height:1.7">出会ったヒロインのSSRカードを1つ選んで迎えられます。すでに持っているカードは、重ねて迎えます。受け取った後は交流できます。</p>';
    if(options.length){
      inner+='<div class="ticket-choice-grid">'+options.map(function(u){
        var nm=u.person; try{nm=PEOPLE[u.person].name;}catch(_){}
        var ic=''; try{ic=unitIcon(u);}catch(_){}
        return '<button type="button" class="ticket-choice" onclick="YoiItems.chooseSelectTicket(\''+u.id+'\')"><img src="'+ic+'" alt=""><b>'+escHtml(nm)+'</b><small>'+u.rarity+' · '+escHtml(u.title)+'</small></button>';
      }).join('')+'</div>';
    }else{
      inner+='<p>現時点では選べるSSRカードがありません。出会いイベントや募集を確認してください。</p>';
    }
    inner+='<button type="button" class="btn outline" style="width:100%;margin-top:12px" onclick="YoiItems.closeSelectTicket()">閉じる</button></div>';
    ov.innerHTML=inner;
    document.body.appendChild(ov);
  }
  function chooseSelectTicket(id){
    closeSelectTicket();
    try{ grantTicketHero(id); }catch(_){}
  }
  window.YoiItems={defs:DEFS,count:count,grant:grant,useOn:useOn,grantUnitXp:grantUnitXp,useRandomTicket:useRandomTicket,useSelectTicket:useSelectTicket,chooseSelectTicket:chooseSelectTicket,closeSelectTicket:closeSelectTicket,version:1};
})();
