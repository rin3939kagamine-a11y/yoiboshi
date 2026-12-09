// ガイドミッション（初心者向け）: 第1章の範囲で、ゲームの仕組みを順番に体験させる課題。
// - 達成判定はセーブデータの現状から行う（イベント購読はしない）。雫使用とプレゼントだけ、
//   既存の公開関数を包んで記録する。
// - 状態は S.guide = {claimed:{}, flags:{}} に持つ。旧セーブでは未定義でも動く。
(function(){
  'use strict';
  function st(){
    if(!S.guide||typeof S.guide!=='object')S.guide={claimed:{},flags:{}};
    if(!S.guide.claimed||typeof S.guide.claimed!=='object')S.guide.claimed={};
    if(!S.guide.flags||typeof S.guide.flags!=='object')S.guide.flags={};
    return S.guide;
  }
  function qc(id){ try{ return !!(S.quests&&S.quests[id]&&S.quests[id].complete); }catch(_){ return false; } }
  function anyLv(n){ try{ for(var k in S.owned){ if(S.owned[k]&& (S.owned[k].lv||1)>=n)return true; } }catch(_){} return false; }
  var MISSIONS=[
    {id:'g_q1',    name:'はじめての依頼',       desc:'依頼「商店街の時計音」をクリアする',       done:function(){return qc('q1');},            reward:{items:{exp_s:1}},        rtext:'星灯の雫・小 ×1'},
    {id:'g_dun',   name:'訓練をはじめる',       desc:'経験値ダンジョン・初級をクリアする',       done:function(){return qc('dungeon_exp_1');}, reward:{gems:100},               rtext:'✧ 星晶石 +100'},
    {id:'g_item',  name:'雫の力',               desc:'星灯の雫を誰かに使う',                     done:function(){return !!st().flags.usedItem;}, reward:{gold:500},             rtext:'◈ 育成コイン +500'},
    {id:'g_gift',  name:'贈りもの',             desc:'誰かにプレゼントを渡す',                   done:function(){return !!st().flags.gifted;},   reward:{gems:100},               rtext:'✧ 星晶石 +100'},
    {id:'g_lv10',  name:'一人前',               desc:'ユニットを Lv.10 にする',                   done:function(){return anyLv(10);},             reward:{items:{exp_m:1}},        rtext:'星灯の雫・中 ×1'},
    {id:'g_ch1',   name:'第1章クリア',          desc:'依頼「宵の星灯台」をクリアする',           done:function(){return qc('q6');},              reward:{gems:300,mukimuki:1},    rtext:'✧ 星晶石 +300 ／ ムキムキー ×1'}
  ];
  function claimable(m){ return !st().claimed[m.id] && m.done(); }
  function claimableCount(){ var n=0; for(var i=0;i<MISSIONS.length;i++)if(claimable(MISSIONS[i]))n++; return n; }
  function applyReward(r){
    var lines=[];
    if(r.gems){ S.gems=(Number(S.gems)||0)+r.gems; lines.push('✧ 星晶石 +'+r.gems); }
    if(r.gold){ S.gold=(Number(S.gold)||0)+r.gold; lines.push('◈ 育成コイン +'+r.gold); }
    if(r.mukimuki){ S.mukimuki=Math.max(0,(Number(S.mukimuki)||0))+r.mukimuki; lines.push('ムキムキー ×'+r.mukimuki); }
    if(r.items&&window.YoiItems){ var g=YoiItems.grant(r.items); for(var i=0;i<g.length;i++)lines.push(g[i]); }
    return lines;
  }
  function panelHtml(){
    var rows='';
    for(var i=0;i<MISSIONS.length;i++){
      var m=MISSIONS[i], claimed=!!st().claimed[m.id], done=claimed||m.done();
      rows+='<div style="display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid rgba(127,127,127,.25)">'
        +'<div style="flex:1"><b style="font-size:14px">'+m.name+'</b><br><small style="opacity:.8">'+m.desc+'</small><br><small>報酬：'+m.rtext+'</small></div>'
        +(claimed?'<span style="font-size:13px;opacity:.7">受取済み</span>'
          :done?'<button type="button" class="btn primary" style="padding:7px 16px" onclick="YoiGuide.claim(\''+m.id+'\')">受け取る</button>'
          :'<span style="font-size:13px;opacity:.7">未達成</span>')
        +'</div>';
    }
    return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">'
      +'<b style="font-size:17px">ガイドミッション</b>'
      +'<button type="button" class="btn outline" onclick="YoiGuide.close()" style="padding:4px 12px">閉じる</button></div>'
      +'<p style="margin:4px 0 8px;font-size:12.5px;line-height:1.5;opacity:.85">進め方に迷ったら、この順番に進めるのがおすすめです。</p>'
      +rows;
  }
  function overlay(){
    var ov=document.getElementById('yb-guide-overlay');
    if(!ov){
      ov=document.createElement('div');
      ov.id='yb-guide-overlay';
      ov.setAttribute('style','position:fixed;inset:0;z-index:1200;background:rgba(10,18,34,.55);overflow-y:auto;padding:18px 12px;box-sizing:border-box');
      document.body.appendChild(ov);
    }
    return ov;
  }
  function open(){
    var ov=overlay();
    ov.innerHTML='<div class="card" style="max-width:560px;margin:0 auto;padding:14px 16px">'+panelHtml()+'</div>';
    ov.style.display='block';
  }
  function close(){ var ov=document.getElementById('yb-guide-overlay'); if(ov)ov.style.display='none'; }
  function claim(id){
    for(var i=0;i<MISSIONS.length;i++){
      var m=MISSIONS[i];
      if(m.id!==id)continue;
      if(st().claimed[id]||!m.done())return;
      st().claimed[id]=true;
      var lines=applyReward(m.reward);
      try{persist();}catch(_){}
      try{toast('ガイド報酬：'+lines.join(' ／ '));}catch(_){}
      open();
      return;
    }
  }
  window.YoiGuide={open:open,close:close,claim:claim,missions:MISSIONS,claimableCount:claimableCount,version:1};
  // ---- 記録用のラップ（雫を使う／プレゼントを渡す） ----
  try{
    if(window.YoiItems&&typeof YoiItems.useOn==='function'){
      var origUse=YoiItems.useOn;
      YoiItems.useOn=function(unitId,itemId){
        var before=0; try{before=YoiItems.count(itemId);}catch(_){}
        var r=origUse.apply(this,arguments);
        try{ if(YoiItems.count(itemId)<before){ st().flags.usedItem=true; persist(); } }catch(_){}
        return r;
      };
    }
  }catch(_){}
  try{
    if(typeof window.YoiGiftsGive==='function'){
      var origGive=window.YoiGiftsGive;
      window.YoiGiftsGive=function(id){
        var before=0; try{before=(window.YoiItems?YoiItems.count(id):0);}catch(_){}
        var r=origGive.apply(this,arguments);
        try{ if(window.YoiItems&&YoiItems.count(id)<before){ st().flags.gifted=true; persist(); } }catch(_){}
        return r;
      };
    }
  }catch(_){}
  // ---- ホームへの入口 ----
  function injectBtn(){
    try{
      if(document.getElementById('yb-guide-btn'))return;
      if(!(S&&S.gameStarted))return;
      var sc=document.querySelector('.mock-shortcuts');
      if(!sc)return;
      var n=claimableCount();
      var btn=document.createElement('button');
      btn.type='button';
      btn.id='yb-guide-btn';
      btn.className='mock-menu-card yb-guide home-picture-card form';
      btn.setAttribute('onclick','YoiGuide.open()');
      btn.innerHTML='<span class="mock-menu-icon">✧</span><span class="mock-menu-title">ガイド<small>GUIDE'+(n>0?' ・ 受け取れる報酬 '+n+'件':'')+'</small></span><span class="mock-menu-arrow">›</span>';
      sc.appendChild(btn);
    }catch(_){}
  }
  if(typeof MutationObserver!=='undefined'&&document.body){
    new MutationObserver(function(){injectBtn();}).observe(document.body,{childList:true,subtree:true});
  }
})();
