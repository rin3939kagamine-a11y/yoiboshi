/* 宵星の契約者 RE:START Ver.1.09.1.59 — 会話画面も全員「腰から上」で同じ大きさにそろえる
 * 2026-12-11 本人指示「ホームだけじゃなくて会話もね」。
 * ホーム（js/home_portrait_fit_v03550.js）と同じ考え方で、人物が大きく出る会話
 *   物語（章会話・プロローグ）／おでかけ会話／調査会話／交流・日常
 * のすべてで、頭頂からウエストまでの表示長とウエストの縦位置を全員同じにする。
 * 顔の大きさではそろえない（頭の大きい人が小さく見えるため、ホームで却下済み）。
 *
 * 測定表は ホーム466点（YOI_HOME_FACE_FIT）＋会話277点（YOI_TALK_FIT）。
 * 会話で出うる絵420点（人物278人・物語専用・やよい表情差分・日常の衣装絵）を
 * 実コード経路で全件列挙し、表に無い絵は0点。表情差分は絵を差し替えず、
 * 同じ絵のまま位置と大きさだけをそろえる。
 * 例外はカレン日常の上半身切り抜き1点だけ：腰が絵の外（胸から上の寄り）で
 * 腰から上が作れないため、実測済みの立ち絵（同じSR衣装）を使う。
 *
 * 置き方：人物の枠（.story-character 等）自体を、計算した画像の箱の大きさ・位置に
 * する。記号リアクションのマークや表情アイコンは枠基準のまま付いてくるし、
 * 画像の transform（跳ねる・揺れる・待機の呼吸）には触らないので演出は残る。
 * 古い顔合わせ（PORTRAIT_FIT の層・上半身の隙間補正・顔中心の object-position）は
 * css/talk_waist_fit_v1.css でこの統一が効いている間だけ止める。
 * 会話は常に1人ずつ（第3章末の抱擁も2026-12-11 本人判断で2人並びをやめ、
 * その行の主役1人を js/game.js の chapterStoryCast が選ぶ）。
 * 表に無い絵（差し替え直後など）は従来表示のまま。セーブ・物語・戦闘・確率は不変。
 * 対象外：顔アイコン一覧、交流の小さい結果・話題ダイアログ（90〜110px）、
 * 戦闘ちび、ボス登場の全身演出、ガチャカード、SSR・UR一枚絵。
 */
(function talkWaistFit(){
 'use strict';
 // 画面ごとの校正。torso=頭頂〜ウエストの表示長、waist=ウエストの縦位置（どちらも舞台の高さ比）
 var CFG={
  // Ver.1.09.1.60: 本人の実機判定「あと1センチくらい上かな」で、会話画面の人物だけ位置を上げた。
  // 大きさ（torso）は .59 のまま。縦は393×852で約50px（頭頂222→172px・腰690→640px、腰がセリフ枠の
  // 上端674pxより上に出て腰から少し下まで見える）。全420点で頭頂172px・顔の上端147px以上なので、
  // 上のボタンや場所表示に顔は隠れない（絵の上端が画面外へ出るのは1点だけ、2px）。
  // 横は高さが393pxしかないので同じpxは上げず、顔の中心が調査の上部バー（下端78px）より下に残る約18px。
  // 調査会話は物語と同じ外殻なので同じ値になる。ホーム・交流・おでかけは変えていない。
  vn:   {torso:0.55,waist:0.751,faceX:0.50},  // 物語・プロローグ・調査（縦）
  vnL:  {torso:0.52,waist:0.644,faceX:0.50},  // 物語・プロローグ・調査（横）
  date: {torso:0.76,waist:0.99, faceX:0.50},  // おでかけ会話（低い場面枠。下端が腰）
  inq:  {torso:0.72,waist:1.00, faceX:0.74},  // 調査会話（人物は右側、セリフは左下）
  talk: {torso:0.72,waist:0.98, faceX:0.50}   // 交流・日常の人物枠
 };
 var OVERRIDE={ // 腰まで入っていない切り抜き → 実測済み立ち絵（同じ衣装）
  'assets/ART_V2/upper_body/karen.webp':'assets/UNIT_ART/karen_work.webp'
 };
 function table(src){
  var k=(src||'').split('?')[0];
  return (window.YOI_TALK_FIT||{})[k]||(window.YOI_HOME_FACE_FIT||{})[k]||null;
 }
 function screenOf(img){
  if(img.closest('.inq-stage'))return {cfg:CFG.inq,stage:img.closest('.inq-stage'),name:'inq'};
  if(img.closest('.date-scene'))return {cfg:CFG.date,stage:img.closest('.date-scene .story-scene'),name:'date'};
  if(img.closest('.vn-story')){
   var st=img.closest('.vn-story .story-scene')||img.closest('.vn-story');
   var r=st.getBoundingClientRect();
   return {cfg:r.width>r.height?CFG.vnL:CFG.vn,stage:st,name:'vn'};
  }
  if(img.closest('.v676-talk-portrait'))return {cfg:CFG.talk,stage:img.closest('.v676-talk-portrait'),name:'talk'};
  return null;
 }
 function apply(img){
  var sc=screenOf(img); if(!sc||!sc.stage)return;
  var src=img.getAttribute('src')||'';
  var over=OVERRIDE[src.split('?')[0]];
  if(over){img.setAttribute('src',over);src=over;}
  var fit=table(src); if(!fit){img.dataset.tkFit='notable';return;}
  if(!img.naturalWidth){ // 大きさが分かるまで待つ（読み込み後に一度だけ）
   if(!img.dataset.tkWait){img.dataset.tkWait='1';img.addEventListener('load',function(){apply(img);},{once:true});}
   return;
  }
  var wrap=img.closest('.story-character,.onb-expression,.expr-character-layer')||img;
  var cfg=sc.cfg, sr=sc.stage.getBoundingClientRect();
  if(!sr.height)return;
  var faceX=cfg.faceX;
  var torso=fit[4]-fit[3];
  var h=sr.height*cfg.torso/torso;                 // 画像全体の表示高さ
  var w=h*img.naturalWidth/img.naturalHeight;
  var top=sr.height*cfg.waist-fit[4]*h;            // 舞台の上端から
  var left=sr.width*faceX-fit[0]*w;                // 顔の中心を決めた横位置へ
  // 絶対配置の基準（.story-cast など）から見た位置に直す
  wrap.classList.add('tk-fit');
  var parent=wrap.offsetParent||sc.stage, pr=parent.getBoundingClientRect();
  // 既存CSSの !important な幅・高さ指定より強く置く
  wrap.style.setProperty('left',(sr.left-pr.left+left)+'px','important');
  wrap.style.setProperty('top',(sr.top-pr.top+top)+'px','important');
  wrap.style.setProperty('width',w+'px','important');
  wrap.style.setProperty('height',h+'px','important');
  img.dataset.tkFit=sc.name;
 }
 function scan(){
  var list=document.querySelectorAll(
   '.vn-story .story-character img,.vn-story .onb-person img,'+
   '.date-scene .story-character img,.inq-stage .story-character img,'+
   '.v676-talk-portrait img');
  for(var i=0;i<list.length;i++){
   var img=list[i];
   // 画面が描き直されるたび新しい要素になるので、未処理のものだけ置く。
   // 同じ要素で絵だけ差し替わった場合（表情差分）も置き直す。
   var key=(img.getAttribute('src')||'')+'|'+innerWidth+'x'+innerHeight;
   if(img.dataset.tkKey===key&&img.dataset.tkFit)continue; // 読み込み待ちのまま終わったものは置き直す
   img.dataset.tkKey=key; apply(img);
  }
 }
 var timer=null;
 function queue(){ if(timer)return; timer=requestAnimationFrame(function(){timer=null;scan();}); }
 function start(){
  var app=document.getElementById('app'); if(!app)return;
  new MutationObserver(queue).observe(app,{childList:true,subtree:true});
  addEventListener('resize',queue);
  scan();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
 window.talkWaistFitV1={scan:scan,apply:apply,cfg:CFG};
})();
