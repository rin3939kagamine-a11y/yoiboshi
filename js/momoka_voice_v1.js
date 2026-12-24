/* 宵星の契約者 ももかボイス v1
 * ホーム画面でももかが表示されているとき、表示中のセリフに対応する声を鳴らす。
 * ちび戦闘でももかが攻撃・被ダメージしたときに掛け声を鳴らす。
 * 音量と消音はゲーム本体の音設定（効果音）に従う。進行や計算には触らない。 */
(function(){
  'use strict';
  var DIR = 'assets/audio/voice/';
  var ATK = [DIR + 'momoka_attack1.mp3', DIR + 'momoka_attack2.mp3'];
  var DMG = DIR + 'momoka_damage1.mp3';
  var atkFlip = 0, lastDmg = 0, lastLine = '';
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
  var playingKind = '';
  function play(path){
    var v = volume();
    if(v <= 0 || !path){
      duckBgm(false);
      if(player){ try{ player.pause(); }catch(e){} }
      playingKind = '';
      return;
    }
    try{
      if(!player){ player = new Audio(); player.addEventListener('ended', function(){ duckBgm(false); }); }
      try{ player.pause(); player.currentTime = 0; }catch(e){}
      player.src = path;
      player.volume = v;
      playingKind = path.indexOf('momoka_home') >= 0 ? 'home' : 'battle';
      duckBgm(playingKind === 'home');
      var p = player.play();
      if(p && typeof p.catch === 'function') p.catch(function(){ duckBgm(false); });
    }catch(e){/* silent */}
  }
  function stopHomeVoice(){
    if(playingKind !== 'home' || !player) return;
    try{ player.pause(); player.currentTime = 0; }catch(e){}
    duckBgm(false);
    playingKind = '';
    lastLine = '';
  }
  function isMomoka(id){
    id = String(id || '');
    return id === 'momoka' || id.indexOf('momoka_') === 0;
  }
  function hookChibi(){
    if(typeof YoiChibi === 'undefined' || !YoiChibi.mount || YoiChibi.__voiceHooked) return;
    var orig = YoiChibi.mount;
    YoiChibi.mount = function(stage, members, options){
      var api = orig.apply(this, arguments);
      if(api && typeof api.attack === 'function'){
        var oa = api.attack;
        api.attack = function(id){
          if(isMomoka(id)){ play(ATK[atkFlip % ATK.length]); atkFlip++; }
          return oa.apply(this, arguments);
        };
      }
      if(api && typeof api.hurt === 'function'){
        var oh = api.hurt;
        api.hurt = function(id){
          if(isMomoka(id)){
            var now = Date.now();
            if(now - lastDmg > 900){ lastDmg = now; play(DMG); }
          }
          return oh.apply(this, arguments);
        };
      }
      return api;
    };
    YoiChibi.__voiceHooked = true;
  }
  function checkHome(){
    var el = document.querySelector('.mock-dialogue-text');
    if(!el){ lastLine = ''; return; }
    try{
      if(typeof lobbySelected === 'undefined' || lobbySelected !== 'momoka') return;
      if(typeof homeWords === 'undefined' || typeof heroAff === 'undefined' || typeof heroStageNo === 'undefined') return;
      var text = (el.textContent || '').trim();
      if(!text || text === lastLine) return;
      var lines = homeWords('momoka');
      var idx = lines.indexOf(text);
      if(idx < 0) return; // タッチ反応などの専用セリフは対象外
      lastLine = text;
      if(idx === 3){ play(DIR + 'momoka_home_hint.mp3'); return; }
      var stage = heroStageNo(heroAff('momoka'));
      play(DIR + 'momoka_home_' + stage + '_' + idx + '.mp3');
    }catch(e){/* silent */}
  }
  function guardStop(){
    try{
      if(playingKind !== 'home') return;
      var onHome = !!document.querySelector('.mock-dialogue-text');
      var selMomoka = (typeof lobbySelected !== 'undefined' && lobbySelected === 'momoka');
      if(!onHome || !selMomoka) stopHomeVoice();
    }catch(e){/* silent */}
  }
  function install(){
    hookChibi();
    if(window.MutationObserver){
      var root = document.getElementById('app') || document.body;
      if(root) new MutationObserver(function(){ checkHome(); guardStop(); }).observe(root, {childList: true, subtree: true, characterData: true});
    }
    document.addEventListener('click', function(){ setTimeout(function(){ checkHome(); guardStop(); }, 0); }, true);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install);
  else install();
  window.MomokaVoice = { checkHome: checkHome };
})();
