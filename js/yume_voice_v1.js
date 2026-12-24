/* 宵星の契約者 ゆめボイス v1
 * ホーム画面でゆめが表示されているとき、表示中のセリフに対応する声を鳴らす。
 * ももか・みるくボイスと同じ仕組み（単一プレイヤーで再生し、画面を離れたら止める）。
 * ゆめのホームセリフは段階別パック（ROMANCE_LIGHTHOUSE_STAGE_LINES）の気分別で、
 * 好感度で early／mid／late が切り替わる。表示側（homeWords→romanceMoodOptions）と
 * 同じ決め方で段階を取り、段階ごとのファイル名で鳴らす。
 * 音量と消音はゲーム本体の音設定（効果音）に従う。進行や計算には触らない。 */
(function(){
  'use strict';
  var DIR = 'assets/audio/voice/';
  var lastLine = '';
  function volume(){
    try{
      if(typeof AudioDirector === 'undefined' || !AudioDirector.snapshot) return 0;
      var snap = AudioDirector.snapshot();
      if(!snap || !snap.unlocked) return 0;
      var v = snap.volume || {};
      if(v.muted) return 0;
      return (Number(v.sfx) || 0) / 100;
    }catch(e){ return 0; }
  }
  var ducking = false;
  function duckBgm(on){
    if(ducking === !!on) return;
    ducking = !!on;
    try{ if(typeof AudioDirector !== 'undefined' && AudioDirector.duck) AudioDirector.duck(ducking); }catch(e){}
  }
  var player = null;
  var playing = false;
  function play(path){
    var v = volume();
    if(v <= 0 || !path){
      duckBgm(false);
      if(player){ try{ player.pause(); }catch(e){} }
      playing = false;
      return;
    }
    try{
      if(!player){ player = new Audio(); player.addEventListener('ended', function(){ duckBgm(false); }); }
      try{ player.pause(); player.currentTime = 0; }catch(e){}
      player.src = path;
      player.volume = v;
      playing = true;
      duckBgm(true);
      var p = player.play();
      if(p && typeof p.catch === 'function') p.catch(function(){ duckBgm(false); });
    }catch(e){/* silent */}
  }
  function stopHomeVoice(){
    if(!playing || !player) return;
    try{ player.pause(); player.currentTime = 0; }catch(e){}
    duckBgm(false);
    playing = false;
    lastLine = '';
  }
  function checkHome(){
    var el = document.querySelector('.mock-dialogue-text');
    if(!el){ lastLine = ''; return; }
    try{
      if(typeof lobbySelected === 'undefined' || lobbySelected !== 'yume') return;
      if(typeof homeWords === 'undefined' || typeof romanceStageTier === 'undefined' || typeof loveState === 'undefined') return;
      var text = (el.textContent || '').trim();
      if(!text || text === lastLine) return;
      var lines = homeWords('yume');
      var idx = lines.indexOf(text);
      if(idx < 0 || idx > 2) return; // タッチ反応などの専用セリフは対象外
      lastLine = text;
      var l = loveState();
      var aff = (l && l.affection && l.affection.yume) || 0;
      var stage = romanceStageTier('yume', aff);
      play(DIR + 'yume_home_' + stage + '_' + idx + '.mp3');
    }catch(e){/* silent */}
  }
  function guardStop(){
    try{
      if(!playing) return;
      var onHome = !!document.querySelector('.mock-dialogue-text');
      var selYume = (typeof lobbySelected !== 'undefined' && lobbySelected === 'yume');
      if(!onHome || !selYume) stopHomeVoice();
    }catch(e){/* silent */}
  }
  function install(){
    if(window.MutationObserver){
      var root = document.getElementById('app') || document.body;
      if(root) new MutationObserver(function(){ checkHome(); guardStop(); }).observe(root, {childList: true, subtree: true, characterData: true});
    }
    document.addEventListener('click', function(){ setTimeout(function(){ checkHome(); guardStop(); }, 0); }, true);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install);
  else install();
  window.YumeVoice = { checkHome: checkHome };
})();
