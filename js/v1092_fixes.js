/* 宵星の契約者 RE:START Ver.1.09.2.0 — プレイレビュー指摘の手直し（表示と操作だけ。戦闘の計算・確率・セーブの形は変えない）
 * 1) 画面が大きく切り替わった直後のタップを少しだけ無視する（台詞送りの連打が次の画面のボタンに当たるのを防ぐ）
 * 2) 調査の特技は、確認のためにもう一度押して使う
 * 3) 受け取れる報酬があるとき、下メニューの「ホーム」に印を付ける
 * Ver.1.09.3.7: 3) のログインボーナス分は、チュートリアルの最初の依頼クリア（オンボーディングのホーム段階）以降だけ数える（本体の表示タイミングと揃える）
 */
(function(){
 var GUARD_MS=600, guardUntil=0, lastSig='';
 function sig(){
  var v='';try{v=String(view);}catch(_){}
  var d=document, k=[v];
  var marks=['.inq-vn-choices','.inq-vn-deduce','.inq-vn-result','.inq-vn-panel','.qmap-sheet.open','.br-next','.story-scene','.vn-tool','#recruit-reveal','.defeat-result','.tb-root'];
  for(var i=0;i<marks.length;i++){if(d.querySelector(marks[i]))k.push(marks[i]);}
  return k.join('|');
 }
 function afterRender(){
  var s=sig();
  if(s!==lastSig){if(lastSig)guardUntil=performance.now()+GUARD_MS;lastSig=s;}
  try{badge();}catch(_){}
  // 推理の画面を離れたら、決定ボタンを片付ける
  if(!document.querySelector('.inq-vn-deduce')){var ok=document.getElementById('yb-answer-confirm');if(ok)ok.remove();}
 }
 document.addEventListener('click',function(e){
  if(performance.now()>=guardUntil)return;
  var t=e.target&&e.target.closest&&e.target.closest('button,[role=button],a');
  if(!t)return; // 台詞送り（ボタン以外のタップ）は止めない
  if(t.closest('.bottomnav'))return; // 下メニューは止めない
  e.preventDefault();e.stopPropagation();
 },true);
 var orig=window.render;
 if(typeof orig==='function'){
  render=function(){var r=orig.apply(this,arguments);try{afterRender();}catch(_){}return r;};
 }
 // 戦闘中はコマンド欄だけ描き直されることがあるので、ときどき見る
 setInterval(function(){try{afterRender();}catch(_){}},250);

 // ---- 2) 調査の特技：もう一度押して使う ----
 var armedAt=0;
 if(typeof useInvestigationSkill==='function'){
  var origSkill=useInvestigationSkill;
  useInvestigationSkill=function(){
   var now=Date.now();
   if(now-armedAt<5000){armedAt=0;return origSkill.apply(this,arguments);}
   armedAt=now;
   var btn=document.querySelector('.inq-skill:not([disabled])');
   if(btn){btn.classList.add('yb-skill-armed');var sm=btn.querySelector('small');if(sm)sm.textContent='もう一度押すと使います（この調査で1回だけ）';}
   setTimeout(function(){if(Date.now()-armedAt>=5000){var b=document.querySelector('.inq-skill.yb-skill-armed');if(b)try{render();}catch(_){}}},5100);
  };
 }

 // ---- 4) 推理の仮説は「選ぶ → 決定」の2段階（取り消せない選択なので、台詞送りのタップで決まらないように） ----
 if(typeof resolveInvestigation==='function'){
  var origResolve=resolveInvestigation, pending=null;
  window.ybConfirmHypothesis=function(){var c=pending;pending=null;if(c!=null)origResolve(c);};
  resolveInvestigation=function(choice){
   if(arguments.length>1||this&&this.__ybDirect)return origResolve.apply(this,arguments);
   pending=choice;
   var btns=document.querySelectorAll('.inq-answers button');
   for(var i=0;i<btns.length;i++){var on=(btns[i].getAttribute('onclick')||'').indexOf("'"+choice+"'")>=0;btns[i].classList.toggle('yb-answer-picked',on);}
   var host=document.querySelector('.inq-vn-deduce')?document.body:null;
   var ok=document.getElementById('yb-answer-confirm');
   if(host&&!ok){ok=document.createElement('button');ok.type='button';ok.id='yb-answer-confirm';ok.className='btn primary yb-answer-confirm';ok.onclick=function(){window.ybConfirmHypothesis();};host.appendChild(ok);}
   if(ok)ok.textContent='この仮説で決定する';
   var note=document.getElementById('yb-answer-note');
   if(!note){var q=document.querySelector('.inq-vn-deduce .inq-question');if(q){note=document.createElement('p');note.id='yb-answer-note';note.className='yb-answer-note';q.parentNode.insertBefore(note,q.nextSibling);}}
   if(note)note.textContent='選んだ仮説でよければ、画面上の「この仮説で決定する」を押してください（決定は1回だけ）。';
  };
 }

 // ---- 3) ホームの印 ----
 function claimable(){
  var n=0;
  try{n+=achievementCounts().claimable||0;}catch(_){}
  try{var lb=S.loginBonus,d=new Date(),today=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);if(S.gameStarted&&!(S.onboarding&&S.onboarding.enabled&&S.onboarding.stage!=='home'&&S.onboarding.stage!=='done')&&(!lb||lb.last!==today))n++;}catch(_){}
  return n;
 }
 function badge(){
  var btn=document.querySelector('.bottomnav button[aria-label="ホーム"]');
  if(!btn)return;
  var on=claimable()>0;
  btn.classList.toggle('yb-has-badge',on);
 }
})();
