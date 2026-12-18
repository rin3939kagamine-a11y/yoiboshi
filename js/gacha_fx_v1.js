/* ガチャ演出強化 v1（表示と音だけを足す。抽選・確率・結果・セーブには一切触れない）
   L1 導入画面の予兆色（その回の最高レアで星・召喚円・✦の色を変える）
   L2 レア度別の出現SE（WebAudioのベル音。ゲーム本体の音設定に従う）
   L3 UR/SSRの本表示の瞬間に画面フラッシュ＋小さなシェイク＋短い振動
   L4 結果一覧で最高レアを拡大・発光、カードが時間差で現れる
   L5 カード周りの粒子の量と色をレア度で変える
   M1 昇格演出（SSR/URは1段下のレアの見た目で現れ、スパークして本来の色に化ける）
   M2 10連では最高レア/新規を最後に回す（見せる順序だけの並べ替え）
   M3 「演出を省略」しても、まだ見ていないSSR/URの手前では一度止まる
   M4 新規加入は大きなNEW表示＋専用色フレア＋専用音
   M5 新規加入時、そのキャラのちびがカード脇に現れて跳ねる
   M6 フレアと粒子に、そのユニットの灯の色（unit.color）を混ぜる
   H1 URは urRevealMedia の受け口の絵の上に、光の帯と瞬く星を重ねる（新規の動画素材は作らない）
   H2 声が登録済みのキャラは、出現時に既存のホームボイス1本目を鳴らす
   既存の gacha_star_v1.js と同じ流儀で、出現画面の表示関数を包んで後処理する。
   Ver.1.09.3.8 追加: 項目5 結果一覧で SSR/UR 全体にキラキラ（星＋発光、URは強め）。
   あわせて UR の光の重ねの高さを、出現カード拡大後の画像高さに合わせた。 */
(function(){
  'use strict';
  if (typeof renderRecruitReveal !== 'function') return;
  if (typeof openRecruitReveal !== 'function') return;

  var RANK = { R:1, SR:2, SSR:3, UR:4 };
  var RARITY_HEX = { R:'#83a2b2', SR:'#619dd8', SSR:'#a274d4', UR:'#d8a953' };
  var STAR_CONF = {
    R:  { n:3,  color:'#ffffff', cls:'gs-small',   dur:[1.2,1.7] },
    SR: { n:6,  color:'#c0c8d8', cls:'',           dur:[1.1,1.6] },
    SSR:{ n:8,  color:'#f5c542', cls:'',           dur:[1.0,1.5] },
    UR: { n:10, color:'#ffffff', cls:'gs-rainbow', dur:[1.0,1.6] }
  };
  var PARTICLE_N = { R:6, SR:10, SSR:16, UR:26 };
  /* H2: 声が登録済みの人物（home_voices_v1.js の19人＋ももか・みるく）。
     19人は {id}_home_0.mp3、ももか・みるくは好感度段階つきの {id}_home_{stage}_0.mp3。 */
  var VOICE_HOME0 = { yukari:1, aoi:1, akane:1, reina:1, nagi:1, chinatsu:1, hiyori:1,
    koyori:1, suiran:1, cocoa:1, jun:1, yui:1, fumika:1, kyoko:1, ena:1, shio:1, noel:1, makoto:1, shino:1 };
  var VOICE_STAGE0 = { momoka:1, milku:1 };

  var fxResults = null;      // この回の表示結果（M2並べ替え後）
  var upgraded = {};         // M1: 昇格済みの表示位置
  var timers = [];
  var voicePlayer = null;

  function later(fn, ms){ var t = setTimeout(fn, ms); timers.push(t); return t; }
  function clearTimers(){ for (var i=0;i<timers.length;i++) clearTimeout(timers[i]); timers = []; }
  function reduced(){ try{ return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(e){ return false; } }
  function state(){ try{ return (typeof recruitPresentation !== 'undefined') ? recruitPresentation : null; }catch(e){ return null; } }
  function unitOf(result){ try{ return (typeof unit === 'function' && result) ? unit(result.id) : null; }catch(e){ return null; } }
  function rarityOf(result){ var u = unitOf(result); return u ? (u.rarity || 'R') : 'R'; }
  function maxRarity(results){
    var best = 'R';
    for (var i=0;i<(results||[]).length;i++){ var r = rarityOf(results[i]); if ((RANK[r]||0) > (RANK[best]||0)) best = r; }
    return best;
  }
  function sfxVolume(){
    try{
      if (typeof AudioDirector === 'undefined' || !AudioDirector.snapshot) return 0;
      var snap = AudioDirector.snapshot();
      if (!snap || !snap.unlocked) return 0;
      var v = snap.volume || {};
      if (v.muted) return 0;
      return (Number(v.sfx) || 0) / 100;
    }catch(e){ return 0; }
  }

  /* ---------- L2: レア度別の出現SE（WebAudioベル） ---------- */
  var actx = null;
  function bell(freq, at, dur, gain){
    if (!actx) return;
    var t0 = actx.currentTime + at;
    var o = actx.createOscillator(), o2 = actx.createOscillator(), g = actx.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    o2.type = 'sine'; o2.frequency.value = freq * 2.76;
    var g2 = actx.createGain(); g2.gain.value = 0.25;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(actx.destination);
    o.start(t0); o2.start(t0); o.stop(t0 + dur + 0.05); o2.stop(t0 + dur + 0.05);
  }
  function chime(kind){
    var vol = sfxVolume();
    if (vol <= 0) return;
    try{
      if (!actx){ var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; actx = new AC(); }
      if (actx.state === 'suspended') actx.resume();
      var base = vol * 0.20;
      if (kind === 'R'){ bell(1318.5, 0, 0.35, base * 0.7); }
      else if (kind === 'SR'){ bell(1318.5, 0, 0.4, base * 0.85); bell(1760.0, 0.07, 0.5, base * 0.85); }
      else if (kind === 'SSR'){ bell(1568.0, 0, 0.5, base); bell(1975.5, 0.08, 0.55, base); bell(2349.3, 0.16, 0.8, base); }
      else if (kind === 'UR'){
        bell(1568.0, 0, 0.55, base); bell(1975.5, 0.08, 0.6, base); bell(2349.3, 0.16, 0.7, base); bell(3136.0, 0.24, 1.0, base);
        for (var i=0;i<5;i++) bell(3520.0 + (i % 2) * 440.0, 0.34 + i * 0.06, 0.22, base * 0.4);
      }
      else if (kind === 'NEW'){ bell(1046.5, 0, 0.4, base * 0.8); bell(1568.0, 0.09, 0.6, base * 0.8); }
    }catch(e){ /* 音の失敗で本編を止めない */ }
  }

  /* ---------- H2: 登場ボイス ---------- */
  function stopVoice(){
    if (voicePlayer){ try{ voicePlayer.pause(); }catch(e){} }
  }
  function playVoice(personId){
    var vol = sfxVolume();
    if (vol <= 0 || !personId) return;
    var path = null;
    try{
      if (VOICE_HOME0[personId]) path = 'assets/audio/voice/' + personId + '_home_0.mp3';
      else if (VOICE_STAGE0[personId] && typeof heroAff === 'function' && typeof heroStageNo === 'function'){
        path = 'assets/audio/voice/' + personId + '_home_' + heroStageNo(heroAff(personId)) + '_0.mp3';
      }
    }catch(e){ path = null; }
    if (!path) return;
    try{
      if (!voicePlayer) voicePlayer = new Audio();
      try{ voicePlayer.pause(); voicePlayer.currentTime = 0; }catch(e){}
      voicePlayer.src = path;
      voicePlayer.volume = vol;
      var p = voicePlayer.play();
      if (p && typeof p.catch === 'function') p.catch(function(){});
    }catch(e){ /* silent */ }
  }

  /* ---------- 見た目の土台（CSS） ---------- */
  var styleDone = false;
  function ensureStyle(){
    if (styleDone) return; styleDone = true;
    var st = document.createElement('style');
    st.textContent = [
      /* L1 予兆色: 召喚円・✦・背景の色を最高レアに寄せる */
      '.recruit-reveal[data-omen="SR"] .v024-summon-circles i{border-color:#9fc6ee7a;box-shadow:0 0 50px #639ed340,inset 0 0 50px #639ed32e}',
      '.recruit-reveal[data-omen="SSR"] .v024-summon-circles i{border-color:#cfa4f28a;box-shadow:0 0 55px #b783ee4d,inset 0 0 55px #b783ee38}',
      '.recruit-reveal[data-omen="SSR"] .v024-recruit-spark{filter:drop-shadow(0 0 19px #cfa4f2)}',
      '.recruit-reveal[data-omen="UR"] .v024-summon-circles i{border-color:#ffd98a9e;box-shadow:0 0 60px #f4b84f59,inset 0 0 60px #f4b84f40}',
      '.recruit-reveal[data-omen="UR"] .v024-recruit-spark{filter:drop-shadow(0 0 22px #ffd98a)}',
      '.recruit-reveal[data-omen="UR"]{background:radial-gradient(circle at 50% 35%,#a87f2e66 0,transparent 40%),linear-gradient(158deg,#241a10 0,#3a2a46 62%,#1d1430 100%)}',
      '.recruit-reveal[data-omen="SSR"]{background:radial-gradient(circle at 50% 35%,#7d4fae66 0,transparent 40%),linear-gradient(158deg,#1c1233 0,#33234e 62%,#141033 100%)}',
      /* 流れ星レイヤー（gacha_star_v1 と同じ見た目を、この演出側で出し直す） */
      '.gachafx-star-layer{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:5}',
      '.gachafx-star{position:absolute;top:-12%;width:3px;height:90px;border-radius:3px;opacity:0;background:linear-gradient(to bottom,rgba(255,255,255,0) 0%,var(--gs-color,#ffffff) 55%,#ffffff 100%);transform:rotate(24deg);animation:gachafxStarFall var(--gs-dur,1.1s) ease-in var(--gs-delay,0s) 1 both}',
      '.gachafx-star::after{content:"";position:absolute;bottom:-3px;left:50%;width:7px;height:7px;margin-left:-3.5px;border-radius:50%;background:#ffffff;box-shadow:0 0 10px 3px var(--gs-color,#ffffff)}',
      '.gachafx-star.gs-small{height:52px;width:2px}',
      '.gachafx-star.gs-rainbow{background:linear-gradient(to bottom,rgba(255,255,255,0) 0%,#ff5b5b 30%,#ffb84d 48%,#f7e353 62%,#5bd95b 76%,#5b8cff 90%,#b45bff 100%)}',
      '.gachafx-star.gs-rainbow::after{box-shadow:0 0 12px 4px rgba(255,255,255,.9)}',
      '@keyframes gachafxStarFall{0%{transform:translate3d(0,-10vh,0) rotate(24deg);opacity:0}12%{opacity:1}70%{opacity:1}100%{transform:translate3d(-38vw,115vh,0) rotate(24deg);opacity:0}}',
      /* L5 粒子 */
      '.gachafx-particles{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:6}',
      '.gachafx-p{position:absolute;border-radius:50%;opacity:0;animation:gachafxRise var(--gp-dur,1.6s) ease-out var(--gp-delay,0s) 1 both;background:var(--gp-color,#fff);box-shadow:0 0 8px 2px var(--gp-color,#fff)}',
      '@keyframes gachafxRise{0%{transform:translate3d(0,0,0) scale(.6);opacity:0}18%{opacity:.95}100%{transform:translate3d(var(--gp-x,0px),-46vh,0) scale(1.05);opacity:0}}',
      /* M6 灯の色フレア */
      '.gachafx-lampflare{position:absolute;inset:-25%;z-index:-1;pointer-events:none;background:radial-gradient(circle at 50% 40%,var(--fx-lamp,#ffffff) 0%,transparent 62%);opacity:.34;animation:gachafxLampPulse 2.6s ease-in-out infinite}',
      '@keyframes gachafxLampPulse{0%,100%{opacity:.26}50%{opacity:.42}}',
      /* M1 昇格のベール */
      '.gachafx-veiled img{filter:brightness(.5) saturate(.35) blur(1px)}',
      '.gachafx-veiled .detail{visibility:hidden}',
      '.gachafx-veil{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,rgba(38,48,74,.88),rgba(20,26,48,.94));pointer-events:none}',
      '.gachafx-veil span{font-size:54px;color:#eaf2ff;text-shadow:0 0 22px #bcd6ff;animation:gachafxVeilPulse .95s ease-in-out infinite}',
      '@keyframes gachafxVeilPulse{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.14);opacity:1}}',
      '.gachafx-sparkburst{position:absolute;inset:0;z-index:7;pointer-events:none;overflow:hidden}',
      '.gachafx-spark{position:absolute;left:50%;top:38%;width:5px;height:5px;border-radius:50%;background:var(--gs-color,#fff);box-shadow:0 0 10px 3px var(--gs-color,#fff);opacity:0;animation:gachafxSpark .55s ease-out 1 both}',
      '@keyframes gachafxSpark{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--sx,0px),var(--sy,0px)) scale(.3);opacity:0}}',
      /* L3 フラッシュとシェイク */
      '.gachafx-flash{position:fixed;inset:0;z-index:300;pointer-events:none;background:radial-gradient(circle at 50% 42%,#ffffff 0%,rgba(255,255,255,.55) 45%,transparent 78%);opacity:0;animation:gachafxFlash .5s ease-out 1 both}',
      '@keyframes gachafxFlash{0%{opacity:0}18%{opacity:.95}100%{opacity:0}}',
      '.gachafx-shake{animation:gachafxShake .45s ease-in-out 1}',
      '@keyframes gachafxShake{0%,100%{transform:translate(0,0)}20%{transform:translate(-5px,2px)}45%{transform:translate(4px,-2px)}70%{transform:translate(-2px,1px)}}',
      /* M4 新規表示 */
      '.gachafx-newbadge{position:absolute;top:10px;left:10px;z-index:5;background:linear-gradient(110deg,#ff5f8f,#ffb84d);color:#fff;font-weight:900;font-size:15px;letter-spacing:.14em;padding:5px 12px;border-radius:999px;box-shadow:0 0 16px #ff8a5c99;pointer-events:none;animation:gachafxNewPop .5s cubic-bezier(.2,1.4,.4,1) both}',
      '@keyframes gachafxNewPop{0%{transform:scale(.4) rotate(-10deg);opacity:0}100%{transform:scale(1) rotate(-6deg);opacity:1}}',
      '.gachafx-newflare{position:absolute;inset:-20%;z-index:-1;pointer-events:none;background:radial-gradient(circle at 50% 36%,#ff8a5c55 0%,transparent 70%)}',
      /* M5 ちび登場 */
      '.gachafx-chibi{position:absolute;right:6px;bottom:6px;width:34%;max-width:150px;z-index:5;pointer-events:none;filter:drop-shadow(0 4px 8px rgba(10,8,30,.45));animation:gachafxChibiIn 2.4s ease-in-out 1 both;transform-origin:50% 100%}',
      /* 本体CSSの .recruit-stagecard img 規則（高さ・背景）がちび画像にも当たるため、専用規則で打ち消す */
      '.recruit-reveal .recruit-stagecard img.gachafx-chibi{width:34%;max-width:150px;height:auto;background:transparent;object-fit:contain}',
      '@keyframes gachafxChibiIn{0%{transform:translateY(26px) scale(.7);opacity:0}18%{transform:translateY(0) scale(1);opacity:1}30%{transform:rotate(-4deg)}42%{transform:rotate(4deg) translateY(-6px)}54%{transform:rotate(-3deg)}66%{transform:rotate(0deg)}100%{transform:rotate(0deg);opacity:1}}',
      /* H1 URの光の重ね */
      '.gachafx-urfx{position:absolute;left:0;right:0;top:0;height:min(48vh,380px);z-index:3;pointer-events:none;overflow:hidden}',
      '.unit-full-illustration .gachafx-urfx{height:min(58vh,640px)}',
      '.gachafx-urfx:before{content:"";position:absolute;inset:-30% -70%;background:linear-gradient(105deg,transparent 42%,rgba(255,244,200,.34) 50%,transparent 58%);animation:gachafxSweep 3.4s ease-in-out infinite}',
      '.gachafx-urfx:after{content:"";position:absolute;left:50%;top:-12%;width:46%;height:130%;transform:translateX(-50%);background:linear-gradient(to bottom,rgba(255,230,160,.30),transparent 75%);animation:gachafxBeam 2.8s ease-in-out infinite}',
      '@keyframes gachafxSweep{0%,55%{transform:translateX(-62%)}88%,100%{transform:translateX(62%)}}',
      '@keyframes gachafxBeam{0%,100%{opacity:.45}50%{opacity:.9}}',
      '.gachafx-urtw{position:absolute;width:6px;height:6px;border-radius:50%;background:#fff7dd;box-shadow:0 0 9px 3px #ffd98a;opacity:0;animation:gachafxTwinkle 1.9s ease-in-out infinite}',
      '@keyframes gachafxTwinkle{0%,100%{opacity:0;transform:scale(.5)}50%{opacity:1;transform:scale(1.15)}}',
      /* L4 一覧の山場 */
      '.recruit-mini-card.gachafx-mini-in{animation:gachafxMiniIn .45s cubic-bezier(.2,.9,.3,1.15) both}',
      '@keyframes gachafxMiniIn{0%{transform:translateY(14px) scale(.92);opacity:0}100%{transform:translateY(0) scale(1);opacity:1}}',
      '.recruit-mini-card.gachafx-best{box-shadow:0 0 0 2px var(--mini-color,#d8a953),0 0 22px var(--mini-color,#d8a953);transform:scale(1.05);z-index:2;position:relative}',
      '.recruit-mini-card.gachafx-isnew small{color:#e0497a;font-weight:800}',
      '.recruit-mini-card.gachafx-isnew:after{content:"NEW";position:absolute;top:4px;left:4px;background:linear-gradient(110deg,#ff5f8f,#ffb84d);color:#fff;font-size:9px;font-weight:900;letter-spacing:.08em;padding:2px 6px;border-radius:999px}',
      '.recruit-mini-card{position:relative}',
      /* 項目5(Ver.1.09.3.8): 結果一覧で SSR/UR のカードをキラキラさせる（URは強め） */
      '.gachafx-tw{position:absolute;width:7px;height:7px;border-radius:50%;background:#fff7dd;box-shadow:0 0 9px 3px var(--mini-color,#ffd98a);opacity:0;pointer-events:none;animation:gachafxTwinkle 1.7s ease-in-out infinite}',
      '.recruit-mini-card.gachafx-sparkle-ssr{box-shadow:0 0 0 1px #cfa4f2,0 0 14px #b783ee66}',
      '.recruit-mini-card.gachafx-sparkle-ur{box-shadow:0 0 0 2px #ffd98a,0 0 24px #f4b84f99;animation:gachafxUrGlow 1.6s ease-in-out infinite alternate}',
      '@keyframes gachafxUrGlow{0%{box-shadow:0 0 0 2px #ffd98a,0 0 14px #f4b84f66}100%{box-shadow:0 0 0 2px #ffe9b0,0 0 30px #f4b84fb8}}',
      '@media (prefers-reduced-motion: reduce){.gachafx-star,.gachafx-p,.gachafx-chibi,.gachafx-urfx:before,.gachafx-urfx:after,.gachafx-urtw,.gachafx-lampflare,.gachafx-tw,.recruit-mini-card.gachafx-sparkle-ur{animation:none!important}}'
    ].join('');
    document.head.appendChild(st);
  }

  /* ---------- 流れ星と粒子 ---------- */
  function spawnStars(root, rarity){
    var conf = STAR_CONF[rarity] || STAR_CONF.R;
    var old = root.querySelector('.gachafx-star-layer');
    if (old) old.remove();
    var layer = document.createElement('div');
    layer.className = 'gachafx-star-layer';
    layer.setAttribute('aria-hidden', 'true');
    for (var i=0;i<conf.n;i++){
      var s = document.createElement('i');
      s.className = 'gachafx-star ' + conf.cls;
      s.style.left = (8 + Math.random()*84) + '%';
      s.style.setProperty('--gs-color', conf.color);
      s.style.setProperty('--gs-delay', (Math.random()*0.55).toFixed(2) + 's');
      s.style.setProperty('--gs-dur', (conf.dur[0] + Math.random()*(conf.dur[1]-conf.dur[0])).toFixed(2) + 's');
      layer.appendChild(s);
    }
    root.appendChild(layer);
    later(function(){ if (layer.parentNode) layer.remove(); }, 3400);
  }
  function spawnParticles(root, rarity, lamp){
    var n = PARTICLE_N[rarity] || 6;
    var layer = document.createElement('div');
    layer.className = 'gachafx-particles';
    layer.setAttribute('aria-hidden', 'true');
    var colors = [RARITY_HEX[rarity] || '#ffffff', lamp || '#ffffff', '#ffffff'];
    for (var i=0;i<n;i++){
      var p = document.createElement('i');
      p.className = 'gachafx-p';
      var size = 3 + Math.random()*4;
      p.style.width = size + 'px'; p.style.height = size + 'px';
      p.style.left = (6 + Math.random()*88) + '%';
      p.style.top = (55 + Math.random()*38) + '%';
      p.style.setProperty('--gp-color', rarity === 'UR' ? ('hsl(' + Math.floor(Math.random()*360) + ',90%,72%)') : colors[i % colors.length]);
      p.style.setProperty('--gp-x', Math.round((Math.random()*120) - 60) + 'px');
      p.style.setProperty('--gp-delay', (Math.random()*0.5).toFixed(2) + 's');
      p.style.setProperty('--gp-dur', (1.2 + Math.random()*0.9).toFixed(2) + 's');
      layer.appendChild(p);
    }
    root.appendChild(layer);
    later(function(){ if (layer.parentNode) layer.remove(); }, 3200);
  }
  function sparkBurst(card, rarity){
    var layer = document.createElement('div');
    layer.className = 'gachafx-sparkburst';
    layer.setAttribute('aria-hidden', 'true');
    var color = rarity === 'UR' ? '#ffd98a' : (RARITY_HEX[rarity] || '#ffffff');
    for (var i=0;i<22;i++){
      var s = document.createElement('i');
      s.className = 'gachafx-spark';
      var ang = (Math.PI * 2 * i) / 22 + Math.random()*0.25;
      var dist = 90 + Math.random()*130;
      s.style.setProperty('--sx', Math.round(Math.cos(ang)*dist) + 'px');
      s.style.setProperty('--sy', Math.round(Math.sin(ang)*dist*0.8) + 'px');
      s.style.setProperty('--gs-color', color);
      layer.appendChild(s);
    }
    card.appendChild(layer);
    later(function(){ if (layer.parentNode) layer.remove(); }, 800);
  }
  function flashAndShake(root){
    var f = document.createElement('div');
    f.className = 'gachafx-flash';
    f.setAttribute('aria-hidden', 'true');
    document.body.appendChild(f);
    later(function(){ if (f.parentNode) f.remove(); }, 600);
    var box = root.querySelector('.recruit-box');
    if (box){ box.classList.remove('gachafx-shake'); void box.offsetWidth; box.classList.add('gachafx-shake'); }
    try{ if (navigator.vibrate) navigator.vibrate(20); }catch(e){}
  }

  /* ---------- M2: 10連の表示順（最高レア/新規を最後へ） ---------- */
  function displayOrder(results){
    if (!results || results.length <= 1) return results.slice();
    var plain = [], high = [];
    for (var i=0;i<results.length;i++){
      var r = results[i], rank = RANK[rarityOf(r)] || 0;
      if (rank >= 3 || !r.isCopy) high.push(r); else plain.push(r);
    }
    high.sort(function(a, b){
      var d = (RANK[rarityOf(a)] || 0) - (RANK[rarityOf(b)] || 0);
      if (d) return d;
      return (a.isCopy ? 0 : 1) - (b.isCopy ? 0 : 1); // 重複→新規の順（新規が最後）
    });
    return plain.concat(high);
  }

  /* ---------- openRecruitReveal を包む（M2・状態の初期化） ---------- */
  var origOpen = openRecruitReveal;
  openRecruitReveal = function(results){
    clearTimers(); stopVoice();
    upgraded = {};
    fxResults = Array.isArray(results) ? displayOrder(results) : results;
    return origOpen.call(this, fxResults);
  };

  /* ---------- M3: スキップしても高レアで止まる ---------- */
  if (typeof skipRecruitReveal === 'function'){
    var origSkip = skipRecruitReveal;
    skipRecruitReveal = function(){
      var st = state();
      if (st && Array.isArray(st.results)){
        for (var i = Math.max(0, st.index + 1); i < st.results.length; i++){
          var rk = RANK[rarityOf(st.results[i])] || 0;
          if (rk >= 3){ st.index = i; renderRecruitReveal(); return; }
        }
      }
      return origSkip.apply(this, arguments);
    };
  }
  if (typeof closeRecruitReveal === 'function'){
    var origClose = closeRecruitReveal;
    closeRecruitReveal = function(){
      clearTimers(); stopVoice();
      var f = document.querySelector('.gachafx-flash'); if (f) f.remove();
      return origClose.apply(this, arguments);
    };
  }

  /* ---------- renderRecruitReveal を包む（本体） ---------- */
  var prevRender = renderRecruitReveal;
  renderRecruitReveal = function(){
    clearTimers(); stopVoice();
    var r = prevRender.apply(this, arguments);
    try{ enhance(); }catch(e){ /* 演出の失敗で本編を止めない */ }
    return r;
  };

  function enhance(){
    var root = document.getElementById('recruit-reveal');
    if (!root) return;
    ensureStyle();
    var st = state();
    var results = (st && Array.isArray(st.results)) ? st.results : fxResults;
    var card = root.querySelector('.recruit-stagecard');
    var grid = root.querySelector('.recruit-all-grid');
    /* gacha_star_v1 が出した流れ星は、色の出し分け（予兆・昇格）をこちらで担うため外す */
    var gsl = root.querySelector('.gacha-star-layer');
    if (gsl) gsl.remove();

    if (grid){ enhanceSummary(root, grid, results); return; }
    if (!card){
      /* L1 導入画面: 最高レアで予兆色 */
      var omen = results ? maxRarity(results) : 'R';
      root.dataset.omen = omen;
      if (!reduced()) spawnStars(root, omen === 'R' ? 'R' : omen);
      return;
    }
    delete root.dataset.omen;

    var index = st ? st.index : -1;
    var result = (st && index >= 0) ? st.results[index] : null;
    var u = unitOf(result);
    if (!u) return;
    var rarity = u.rarity || 'R';
    var lamp = u.color || RARITY_HEX[rarity];
    var isNew = result && !result.isCopy;
    var box = root.querySelector('.recruit-box');

    /* M6 灯の色フレア */
    if (box){
      var lf = document.createElement('div');
      lf.className = 'gachafx-lampflare';
      lf.setAttribute('aria-hidden', 'true');
      lf.style.setProperty('--fx-lamp', lamp);
      box.appendChild(lf);
    }
    /* M4 新規の専用フレア */
    if (isNew){
      var nf = document.createElement('div');
      nf.className = 'gachafx-newflare';
      nf.setAttribute('aria-hidden', 'true');
      card.appendChild(nf);
    }
    /* H1 URの光の重ね */
    if (rarity === 'UR'){
      var ov = document.createElement('div');
      ov.className = 'gachafx-urfx';
      ov.setAttribute('aria-hidden', 'true');
      for (var t=0;t<7;t++){
        var tw = document.createElement('i');
        tw.className = 'gachafx-urtw';
        tw.style.left = (8 + Math.random()*84) + '%';
        tw.style.top = (6 + Math.random()*70) + '%';
        tw.style.animationDelay = (Math.random()*1.6).toFixed(2) + 's';
        ov.appendChild(tw);
      }
      card.appendChild(ov);
    }
    /* M5 新規ちび登場 */
    if (isNew && typeof YoiChibi !== 'undefined' && YoiChibi.has && YoiChibi.has(u.id)){
      var ci = document.createElement('img');
      ci.className = 'gachafx-chibi';
      ci.src = YoiChibi.src(u.id);
      ci.alt = '';
      ci.setAttribute('aria-hidden', 'true');
      card.appendChild(ci);
    }
    /* M4 NEWバッジ */
    if (isNew){
      var badge = document.createElement('div');
      badge.className = 'gachafx-newbadge';
      badge.textContent = 'NEW';
      card.appendChild(badge);
    }

    var doRevealFx = function(){
      if (!reduced()){
        spawnStars(root, rarity);
        spawnParticles(root, rarity, lamp);
        if ((RANK[rarity] || 0) >= 3) flashAndShake(root);
      }
      chime(rarity);
      if (isNew) later(function(){ chime('NEW'); }, 180);
      var pid = u.person;
      later(function(){ playVoice(pid); }, 420);
    };

    /* M1 昇格: SSR/URは1段下の見た目で現れてから化ける */
    var disguise = rarity === 'SSR' ? 'SR' : (rarity === 'UR' ? 'SSR' : null);
    if (disguise && !reduced() && !upgraded[index]){
      root.dataset.rarity = disguise;
      card.classList.add('gachafx-veiled');
      var veil = document.createElement('div');
      veil.className = 'gachafx-veil';
      veil.setAttribute('aria-hidden', 'true');
      veil.innerHTML = '<span>✦</span>';
      card.appendChild(veil);
      spawnStars(root, disguise);
      chime(disguise);
      later(function(){
        upgraded[index] = true;
        root.dataset.rarity = rarity;
        card.classList.remove('gachafx-veiled');
        if (veil.parentNode) veil.remove();
        sparkBurst(card, rarity);
        doRevealFx();
      }, 950);
    } else {
      doRevealFx();
    }
  }

  /* ---------- L4 一覧の山場 ---------- */
  function enhanceSummary(root, grid, results){
    delete root.dataset.omen;
    var best = results ? maxRarity(results) : null;
    var cards = grid.querySelectorAll('.recruit-mini-card');
    for (var i=0;i<cards.length;i++){
      var el = cards[i];
      if (!reduced()){
        el.classList.add('gachafx-mini-in');
        el.style.animationDelay = (i * 70) + 'ms';
      }
      var res = results ? results[i] : null;
      if (res){
        if (best && rarityOf(res) === best && (RANK[best] || 0) >= 2) el.classList.add('gachafx-best');
        if (!res.isCopy) el.classList.add('gachafx-isnew');
        /* 項目5: SSR/UR 全体にキラキラ（最高レア強調とは別。URは星が多く発光も強め） */
        var rr = rarityOf(res);
        if ((rr === 'SSR' || rr === 'UR') && !reduced()){
          el.classList.add(rr === 'UR' ? 'gachafx-sparkle-ur' : 'gachafx-sparkle-ssr');
          var twN = rr === 'UR' ? 6 : 4;
          for (var t = 0; t < twN; t++){
            var tw = document.createElement('i');
            tw.className = 'gachafx-tw';
            tw.setAttribute('aria-hidden', 'true');
            tw.style.left = (6 + Math.random() * 86) + '%';
            tw.style.top = (5 + Math.random() * 55) + '%';
            tw.style.animationDelay = (Math.random() * 1.5).toFixed(2) + 's';
            el.appendChild(tw);
          }
        }
      }
    }
    if (best && (RANK[best] || 0) >= 3) chime(best);
  }
})();
