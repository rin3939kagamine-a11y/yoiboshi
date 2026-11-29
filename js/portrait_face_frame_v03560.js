/* 宵星の契約者 RE:START Ver.0.35.6.0 — 小さい枠の立ち絵を「顔が見える」位置に合わせる
 * 編成の枠・育成の一覧・育成の上部・募集結果など、枠が小さい場所では全身が小さく入ったり、
 * 顔が枠の外に出たりしていた。js/portrait_faces_v03560.js の顔の位置を使い、
 * 顔が枠の決まった高さ・決まった大きさに来るように画像を拡大・移動する。
 * 顔の位置が分からない画像や、対象外の場所は従来の表示のまま。計算・セーブは変更しない。
 */
(function portraitFaceFrame(){
 'use strict';
 // 枠ごとの設定：faceH＝顔の高さ(枠の高さに対する割合)、faceY＝顔の中心の高さ(上からの割合)
 var TARGETS=[
  {sel:'.roster-vnew-portrait img',faceH:0.5,faceY:0.34},
  {sel:'.train-unit-art img',faceH:0.5,faceY:0.34},
  {sel:'.train-hero img',faceH:0.45,faceY:0.32},
  {sel:'.pullcard img',faceH:0.5,faceY:0.34,wrap:true,fallback:true},
  {sel:'.gacha-v030-unit-item img',faceH:0.5,faceY:0.5,wrap:true,fallback:true,square:true}
 ];
 function face(src){
  var map=window.PORTRAIT_FACES_V03560;if(!map||!src)return null;
  var key=src.split('?')[0].replace(/^\.?\//,'').replace(/^assets\//,'');
  return map[key]||null;
 }
 function fallbackFace(src,nw,nh,scene){
  // 顔データが無い絵の受け皿（募集結果・一覧の小さい枠だけ）。縦長の絵に限り、種類ごとの標準値で顔を合わせる
  // シーン絵（unit-scene-art）は全体表示が前提なので対象外
  if(!src||!nw||!nh||nh<=nw||scene)return null;
  if(src.indexOf('/upper_body/')>=0)return [0.5,0.21,0.11];
  if(src.indexOf('/full_body')>=0||src.indexOf('_full_body')>=0)return [0.5,0.13,0.115];
  return [0.5,0.115,0.11];
 }
 function place(img,t){
  var src=img.getAttribute('src');
  var f=face(src);
  var box=img.parentElement;
  if(!box){img.classList.remove('pf-frame');return;}
  var nw=img.naturalWidth,nh=img.naturalHeight;
  if(!f&&t.fallback)f=fallbackFace(src,nw,nh,img.classList.contains('unit-scene-art'));
  if(!f){img.classList.remove('pf-frame');return;}
  var bw=box.clientWidth,bh=box.clientHeight;
  if(!nw||!nh||!bw||!bh)return;
  // 顔の高さを目標に合わせる倍率。ただし枠を埋めきれない縮小はしない
  var s=t.faceH*bh/(f[2]*nh);
  s=Math.max(s,bw/nw,bh/nh);
  var dw=nw*s,dh=nh*s;
  var left=bw/2-f[0]*dw,top=t.faceY*bh-f[1]*dh;
  // 枠の中に余白ができないように端をそろえる
  // 背景が透明な立ち絵は上に余白があってもよい（頭が切れないことを優先）。背景つきの絵は余白を作らない
  var clear=/\/(full_body|full_body_dynamic|upper_body)\/|_work\.webp/.test(img.getAttribute('src')||'');
  left=Math.min(0,Math.max(bw-dw,left));
  top=clear?Math.max(bh-dh,top):Math.min(0,Math.max(bh-dh,top));
  img.style.setProperty('--pf-w',dw.toFixed(1)+'px');
  img.style.setProperty('--pf-h',dh.toFixed(1)+'px');
  img.style.setProperty('--pf-x',left.toFixed(1)+'px');
  img.style.setProperty('--pf-y',top.toFixed(1)+'px');
  // 画像を浮かせると枠の高さが縮む場所があるので、最初の高さを保つ
  if(!box.__pfLocked){box.style.minHeight=bh+'px';box.__pfLocked=true;}
  box.classList.add('pf-box');img.classList.add('pf-frame');
 }
 var ro=typeof ResizeObserver==='function'?new ResizeObserver(function(es){
  es.forEach(function(e){var img=e.target.__pfImg;if(img&&img.isConnected)place(img,img.__pfT);});
 }):null;
 function wrap(img){
  // 画像と文字が同じ枠に入っている場所は、画像だけを元の大きさの箱に入れてから合わせる
  if(img.parentElement&&img.parentElement.classList.contains('pf-wrap'))return;
  var cs=getComputedStyle(img),w=img.getBoundingClientRect().width,h=img.__pfDesignH||img.getBoundingClientRect().height;
  if(!w||!h)return false;
  var sq=img.__pfT&&img.__pfT.square;if(sq)w=h;
  var box=document.createElement('span');box.className='pf-wrap';
  box.style.cssText='display:block;width:'+w.toFixed(1)+'px;max-width:100%;height:'+h.toFixed(1)+'px;margin:'+cs.margin+';border-radius:'+cs.borderRadius+(sq?';flex:none':'');
  img.parentNode.insertBefore(box,img);box.appendChild(img);
  return true;
 }
 function bind(img,t){
  if(img.__pfT===t&&img.__pfSrc===img.getAttribute('src'))return;
  if(t.wrap&&!img.__pfDesignH){var dh0=parseFloat(getComputedStyle(img).height);if(dh0>0)img.__pfDesignH=dh0;}
  if(t.wrap&&!(img.parentElement&&img.parentElement.classList.contains('pf-wrap'))){
   if(!(img.complete&&img.naturalWidth)){img.addEventListener('load',function(){bind(img,t);},{once:true});return;}
   img.__pfT=t;if(wrap(img)===false){img.__pfT=null;return;}
  }
  img.__pfT=t;img.__pfSrc=img.getAttribute('src');
  var go=function(){place(img,t);};
  if(img.complete&&img.naturalWidth)go();else img.addEventListener('load',go,{once:true});
  if(ro&&img.parentElement){img.parentElement.__pfImg=img;ro.observe(img.parentElement);}
 }
 function scan(){
  for(var i=0;i<TARGETS.length;i++){
   var list=document.querySelectorAll(TARGETS[i].sel);
   for(var j=0;j<list.length;j++)bind(list[j],TARGETS[i]);
  }
 }
 function start(){
  // 募集結果など #app の外に出る画面もあるので body 全体を見る
  var app=document.body;if(!app)return;
  new MutationObserver(scan).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
  scan();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
 window.portraitFaceFrameV03560={scan:scan,face:face};
})();

/* 交流画面の大きな立ち絵（専用絵がない場合の流用表示）にも顔位置合わせを適用する。
 * 専用絵がある場合は symbol-reaction 側の表示（contain）が使われるので対象外。
 * 流用表示は cover で切り取られるため、顔の中心が枠の上から38%に来るよう表示位置を計算する。
 * 顔位置は全身絵の実測データ（PORTRAIT_FACES_V03560）を優先し、無い絵は種類ごとの標準値を使う
 * （上半身絵の標準値0.26は、対象キャラ8人の実測 0.17〜0.36 の中央付近）。
 */
(function talkPortraitFaceFrame(){
 'use strict';
 var SEL='.v676-talk-portrait img.portrait:not(.symbol-reaction-image)';
 function faceY(src,nw,nh){
  if(!src)return 0.25;
  var key=src.split('?')[0].replace(/^\.?\//,'').replace(/^assets\//,'');
  var tmap=window.TALK_FACES_V1;
  if(tmap){
   if(tmap[key])return tmap[key][1];
   var talt=key.replace(/\.png$/,'.webp');
   if(tmap[talt])return tmap[talt][1];
  }
  var map=window.PORTRAIT_FACES_V03560;
  if(map){
   if(map[key])return map[key][1];
   var alt=key.replace(/\.png$/,'.webp');
   if(map[alt])return map[alt][1];
  }
  if(src.indexOf('/upper_body/')>=0)return 0.26;
  if(src.indexOf('/full_body')>=0)return 0.13;
  return 0.25;
 }
 function apply(img){
  var src=img.getAttribute('src')||'';
  var box=img.parentElement;
  if(!src||!box)return;
  var nw=img.naturalWidth,nh=img.naturalHeight,bw=box.clientWidth,bh=box.clientHeight;
  if(!nw||!nh||!bw||!bh)return;
  var sc=Math.max(bw/nw,bh/nh);
  var rh=nh*sc;
  if(rh<=bh+1)return; // 縦に切り取られていない絵はそのまま
  var v=bh/rh;
  var f=faceY(src,nw,nh);
  var t=f-0.38*v;
  t=Math.max(0,Math.min(1-v,t));
  img.style.objectPosition='50% '+(t/(1-v)*100).toFixed(1)+'%';
  img.__talkFaceSrc=src;
 }
 function bind(img){
  if(img.__talkFaceSrc===img.getAttribute('src'))return;
  if(img.complete&&img.naturalWidth)apply(img);
  else img.addEventListener('load',function(){apply(img);},{once:true});
 }
 function scan(){
  var list=document.querySelectorAll(SEL);
  for(var i=0;i<list.length;i++)bind(list[i]);
 }
 function start(){
  if(!document.body)return;
  new MutationObserver(scan).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
  window.addEventListener('resize',scan);
  scan();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
