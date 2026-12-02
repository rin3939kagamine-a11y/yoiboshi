/* Ver.1.09.0.0 — 宮園やよいの表情。
   方針：ふだんの場面は、ほかのヒロインと同じ「立ち絵1枚＋記号（♪・…・💢・！・💦）」。
         表情差分の絵（笑顔・悲しみ・怒り・驚き・困り顔）は、やよいの節目の場面だけで使う（「art:表情」と書いた行）。
   行番号ではなく「物語のID＋行の見出し（title）」で探して、各行の cue に入れる（差し込みで行がずれても外れない）。
   やよいの行で指定のないものは、すべて「normal」にする（前の表情を次の行へ持ち越さないため）。黒い灯のやよい（yayoi_dark）は対象外。 */
(function(){
 'use strict';
 if(typeof CHAPTER_STORIES==='undefined')return;
 // 節目の場面：表情差分の絵を使う行（5場面・9行）
 const ART={
  q29:{'だめ':'art:angry','よかった':'art:smile','呼ぶ声':'art:surprise','空けといて':'art:sad'},
  q45:{'責任者さん':'art:smile','ただいま':'art:confused'},
  yayoi_ep1:{'読めない':'art:confused','待ってた':'art:smile'},
  q924_intro:{'迎えに来た':'art:smile'} // 幕間「面祭りの夜」第6話
 };
 // ふだんの場面：記号だけ出す行
 const SYMBOL={
  prologue:{'窓口の人':'confused','三回も':'smile'},
  yayoi_ep1:{'頼りにしてます':'smile','名案':'smile','寝てます':'confused'}
 };
 const missing=[];
 const apply=(id,lines)=>{
  if(!Array.isArray(lines))return;
  const want=Object.assign({},SYMBOL[id]||{},ART[id]||{});
  const found=new Set();
  lines.forEach(line=>{
   if(!line||line.who!=='yayoi')return;
   const face=want[line.title];
   if(face){line.cue={target:'yayoi',face};found.add(line.title);return;}
   // 節目の場面では、指定した行以外はすべて通常の立ち絵にする（記号も出さない）
   if(ART[id]||!line.cue||line.cue.target!=='yayoi')line.cue={target:'yayoi',face:'normal'};
  });
  for(const t of Object.keys(want))if(!found.has(t))missing.push(id+':'+t);
 };
 for(const [id,sc] of Object.entries(CHAPTER_STORIES))apply(id,sc&&sc.lines);
 if(typeof PROLOGUE!=='undefined')apply('prologue',PROLOGUE);
 if(missing.length)console.warn('[やよいの表情] 見つからない行',missing);
})();
