/* 宵星の契約者 ホームボイス v1（ゆかり・葵・朱音・玲奈・凪・千夏・ひより・こより・翠蘭・ここあ・ジュン・結衣・文香・響子・えな・しお・ノエル・真琴・シノ・きらり・まろん・あげは・莉子・小春・ルナ・マリン・椿・エリカ・カナメ・楓・ユズ・サキ・ちよ・玲子・あんず・なずな・ゆえ・セナ・トワ・リツ・ミズキ・カレン・メル・マナツ・千尋・早苗・かがり・雅・百合子・かずさ・レン・セリ・せいら・うい・いちか・さくら・ひめか・みかん・ゆあ・あやか・はつね・冴子・ジュリ・ライム・ひめの・すみれ・キリエ・さつき・ののか・すみか・うらら・こむぎ・りんか・ゆきの・ミナミ・まどか・ねね・ことは・みゆ）
 * ホーム画面で対象のキャラが表示されているとき、表示中のセリフに対応する声を鳴らす。
 * ももか・みるくボイスと同じ仕組み（単一プレイヤーで再生し、画面を離れたら止める）。
 * セリフの対応は、ホーム画面が実際に表示に使う並び（isHero なら homeWords、
 * そうでなければ PEOPLE の lines）の位置で取る。呼び方（責任者さん／あなた）の
 * 置き換えがあっても、表示文字列そのものと照合するのでずれない。
 * 音量と消音はゲーム本体の音設定（効果音）に従う。進行や計算には触らない。 */
(function(){
  'use strict';
  var DIR = 'assets/audio/voice/';
  // 値は音声のあるセリフの本数。朱音は百合子登場後に4本目が増える。
  var IDS = {yukari:3, aoi:3, akane:4, reina:3, nagi:3, chinatsu:3, hiyori:3, koyori:3, suiran:3, cocoa:3, jun:3, yui:3, fumika:3, kyoko:3, ena:3, shio:3, noel:3, makoto:3, shino:3, kirari:3, maron:3, ageha:3, riko:3, koharu:3, luna:3, marin:3, tsubaki:3, erika:3, kaname:3, kaede:3, yuzu:3, saki:3, chiyo:3, reiko:3, anzu:3, nazuna:3, yue:3, sena:3, towa:3, ritsu:3, mizuki:3, karen:3, meru:3, manatsu:3, chihiro:3, sanae:3, kagari:3, miyabi:3, yuriko:3, kazusa:3, ren:3, seri:3, seira:3, ui:3, ichika:3, sakura:3, himeka:3, mikan:3, yumemiya_yua:3, tsukimiya_ayaka:3, hatsune:3, saeko:3, juri:3, raimu:3, himeno:3, sumire:3, kirie:3, satsuki:3, nonoka:3, sumika:3, urara:3, komugi:3, rinka:3, yukino:3, minami:3, madoka:3, nene:3, kotoha:3, miyu:3, mitsuki:3, mashiro:3, setsuna:3, shigure:3, anzai_rin:3, rara:3, minto:3, yuu:3, segawa_rei:3, nagomi:3, ran:3, chiaki:3, mira:3, shieru:3, taiga_temari:3, mikoto:3, chidori_hibari:3, kanon:3, kudo_karin:3, shiromiya_kotori:3, kokoro:3, nanoka:3, chitose:3, hono:3, hamano_soyoka:3, kajiwara_shiho:3, hozuki_kuroe:3, sakakibara_kaho:3, minase_ririka:3, tokiwa_aone:3, chiyozaki_suzuha:3, sakuraba_renka:3, ginjo_cecil:3, hasegawa_honoka:3, nekomiya_rara:3, hayakawa_aoba:3, suzumiya_mia:3, kuromiya_sera:3, komiya_anna:3, hoshimiya_nemu:3, kumano_miku:3, ichijo_maki:3, natsukawa_yu:3, nishizawa_shiori:3, miura_nanami:3, takashiro_ruka:3, kondo_momiji:3, todo_megumi:3, onishi_ria:3, ando_rio:3, yozakura_riri:3, kurose_noa:3, fuyutsuki_haru:3, yuki_chieri:3, kisaragi_yuno:3, nogi_sarasa:3, fushimi_chigusa:3, tanabe_hinata:3, yano_sana:3, kuroda_yuki:3, futaba_hiiro:3, futaba_shiroha:3, hasebe_kairi:3, hayashi_meirei:3, ishikawa_an:3, miyoshi_amane:3, ogawa_haruhi:3, shirai_tsubasa:3, yasuhara_ito:3, yanagida_kotone:3, ninomiya_sayo:3, suzuhara_hinano:3, enomoto_sara:3, mishima_yuuka:3, yaku_homura:3, shirahama_ranran:3, karasuma_yoru:3, murasame_tsuyu:3, shirogane_yotsuha:3, momomiya_yumeka:3, nagumo_kokona:3, utsunomiya_jessica:3, shiomi_umi:3, fujimiya_suzuka:3, himekawa_maria:3, ou_meirin:3, wakabayashi_asumi:3, takagi_amu:3, kohaku:3, lira:3, ryo:3, subaru:3, airi:3, nana:3, konatsu:3, roze:3, miharu:3, hinako:3, mahiru:3, mirei:3, yura:3, nodoka:3, chizuru:3, yuna:3, kanoko:3, ayu:3, kei:3, tsukasa:3, asuka:3, tia:3, rise:3, ribon:3, yuria:3, emiri:3, kasumi:3, moe:3, ramu:3, chako:3, honjo_iroha:3, sora:3, leona:3, mimi:3, noi:3, yukishiro_mafuyu:3, kanna:3, ruru:3, tsumugi:3, miki:3, michiru:3, ayane:3, arisa:3, lilith:3, mio:3};
  var lastKey = '';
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
  var playingId = '';
  function play(id, path){
    var v = volume();
    if(v <= 0 || !path){
      duckBgm(false);
      if(player){ try{ player.pause(); }catch(e){} }
      playingId = '';
      return;
    }
    try{
      if(!player){ player = new Audio(); player.addEventListener('ended', function(){ duckBgm(false); }); }
      try{ player.pause(); player.currentTime = 0; }catch(e){}
      player.src = path;
      player.volume = v;
      playingId = id;
      duckBgm(true);
      var p = player.play();
      if(p && typeof p.catch === 'function') p.catch(function(){ duckBgm(false); });
    }catch(e){/* silent */}
  }
  function stopHomeVoice(){
    if(!playingId || !player) return;
    try{ player.pause(); player.currentTime = 0; }catch(e){}
    duckBgm(false);
    playingId = '';
    lastKey = '';
  }
  function displayLines(id){
    if(typeof isHero === 'function' && isHero(id) && typeof homeWords === 'function') return homeWords(id);
    if(typeof PEOPLE !== 'undefined' && PEOPLE[id]) return PEOPLE[id].lines;
    return null;
  }
  function checkHome(){
    var el = document.querySelector('.mock-dialogue-text');
    if(!el){ lastKey = ''; return; }
    try{
      if(typeof lobbySelected === 'undefined' || !IDS[lobbySelected]) return;
      var id = lobbySelected;
      var text = (el.textContent || '').trim();
      if(!text) return;
      var key = id + '\n' + text;
      if(key === lastKey) return;
      var lines = displayLines(id);
      if(!lines) return;
      var idx = lines.indexOf(text);
      if(idx < 0 || idx >= IDS[id]) return; // タッチ反応などの専用セリフは対象外
      lastKey = key;
      play(id, DIR + id + '_home_' + idx + '.mp3');
    }catch(e){/* silent */}
  }
  function guardStop(){
    try{
      if(!playingId) return;
      var onHome = !!document.querySelector('.mock-dialogue-text');
      var selSame = (typeof lobbySelected !== 'undefined' && lobbySelected === playingId);
      if(!onHome || !selSame) stopHomeVoice();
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
  window.HomeVoices = { checkHome: checkHome };
})();
