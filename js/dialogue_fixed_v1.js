/* Ver.1.09.1.61: 固定した会話欄（css/dialogue_fixed_v1.css）で、長い台詞を
   「欄に収まる分ごとのページ」に分けて送る。
   2026-12-11 本人指摘「セリフは全部見えないんだ」——欄内スクロールで後半が
   隠れる形はやめ、タップ／「次へ」で同じ台詞の続きを出してから次の台詞へ
   進む形にした（続きがあるあいだは ▼ と「1/2」を出し、ボタンは「続き　▼」）。

   ページ分けは実画面の枠の内寸・書体・文字サイズ・行間で測るので、
   読者設定（標準/大/特大）・画面回転・サイズ変更のたびに測り直す。
   本文は1字も変えない（ページを全部つなげると原文と一致する）。
   句読点・閉じ括弧・小さい「っ」等がページの頭に来ないよう、境目を手前へ
   寄せる（行の中の禁則はブラウザの行分割が守る）。
   ログは元の1行のまま（表示中の文字だけを差し替え、脚本・保存には触らない）。
   スキップは今までどおり一気に飛ぶ。オートはページごとにも送る。
   「戻る」ボタンはログがあるので外し（2026-12-11 本人指示）、物語・
   プロローグの「閉じる」も外した（スキップで必ず出られる）。代わりに
   「UIオフ」：会話欄・上部ボタン・場所表示・調査の進行表示を全部隠して
   背景と人物だけにし、どこかをタップすると戻る（そのタップでは進まない。
   オートは隠しているあいだ止め、戻したところから予約し直す）。
   交流・おでかけはカード型で場面の絵が小さく、隠しても見開きにならない
   のでUIオフは入れていない。

   対象: 物語（章・絆・出会い）／プロローグ／調査会話・残響／おでかけ／
         交流の「今日の様子」（枠をタップでページ送り）／ホームのセリフ。

   Ver.1.09.1.62: オープニングは対象から外した。元々1文ずつタップで
   進む画面なのにページ分けが割り込み、7文目が何ページにも割れて最後の
   ページに「く。」だけが残り、本文が切れて見えた（2026-12-12 本人の
   実機スクリーンショット）。名前入力後の挨拶も同じ .onb-opening-line と
   finishNameGreeting を使うので、あわせて対象から外した。オープニングの
   文は全文をそのまま出す。 */
(function dialogueFixedV1(){
 'use strict';
 var TEXTS='.vn-story .story-dialogue .story-line,'+
           '.date-scene .story-dialogue .story-line,'+
           '.v676-talk-dialog p,'+
           '.home-mock-v301 .mock-dialogue-text';
 // ページの頭に置かない字（句読点・閉じ括弧・長音・小書き・空白など。
 // 「……」は文の頭に来てよいので入れない＝句点で切った直後を邪魔しない）
 var NO_START='、。，．・：；？！ー」』）〕］｝〉》】〙〗”’ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮ々ゝゞ～〜 　\n';
 // ページの末尾に置かない字（開き括弧）
 var NO_END='「『（〔［｛〈《【〘〖“‘';
 var measurer=null, autoTimer=0, autoKey='', wantLastPage=0, bypass=false;

 function metrics(el){
  var stamp=el.clientWidth+'x'+el.clientHeight+'|'+innerWidth+'x'+innerHeight+'|'+document.documentElement.className;
  if(el._dlgMetrics&&el._dlgMetrics.stamp===stamp)return el._dlgMetrics;
  var cs=getComputedStyle(el);
  var lh=parseFloat(cs.lineHeight);
  if(!isFinite(lh)||lh<=0)lh=parseFloat(cs.fontSize)*1.6;
  var w=el.clientWidth-parseFloat(cs.paddingLeft||0)-parseFloat(cs.paddingRight||0);
  var h=el.clientHeight-parseFloat(cs.paddingTop||0)-parseFloat(cs.paddingBottom||0);
  var out={cs:cs,lh:lh,w:w,h:h,lines:Math.max(1,Math.floor((h+1)/lh)),stamp:stamp,
          key:[w,h,cs.fontSize,cs.lineHeight,cs.fontFamily,cs.letterSpacing].join('|')};
  el._dlgMetrics=out; return out;
 }
 function makeMeasurer(m){
  if(!measurer){
   measurer=document.createElement('div');
   measurer.setAttribute('aria-hidden','true');
   document.body.appendChild(measurer);
  }
  if(measurer._dlgKey===m.key+'|'+m.w)return measurer;
  measurer._dlgKey=m.key+'|'+m.w;
  var cs=m.cs;
  measurer.style.cssText='position:fixed;left:-99999px;top:0;visibility:hidden;'+
   'pointer-events:none;margin:0;padding:0;border:0;box-sizing:content-box;'+
   'width:'+m.w+'px;height:auto;overflow:visible;';
  ['fontFamily','fontSize','fontWeight','fontStyle','lineHeight','letterSpacing',
   'wordBreak','lineBreak','whiteSpace','textAlign','wordSpacing','textIndent',
   'overflowWrap','hyphens'].forEach(function(k){measurer.style[k]=cs[k];});
  return measurer;
 }
 /* 本文を、枠（el の内寸・書体）に収まるページへ分ける。
    戻り値はページの配列で、つなげると必ず原文に戻る。 */
 function paginate(text,el){
  text=String(text==null?'':text);
  if(!text||!el)return [text];
  var m=metrics(el);
  if(m.w<=0||m.h<=0)return [text];
  var box=makeMeasurer(m), limit=m.lines*m.lh+1;
  var chars=Array.from(text), pages=[], start=0;
  function fits(a,b){
   box.textContent=chars.slice(a,b).join('');
   return box.getBoundingClientRect().height<=limit;
  }
  while(start<chars.length){
   if(fits(start,chars.length)){pages.push(chars.slice(start).join(''));break;}
   // 収まる最大の字数を二分探索で探す
   var lo=start+1, hi=chars.length;
   while(lo<hi){
    var mid=(lo+hi+1)>>1;
    if(fits(start,mid))lo=mid; else hi=mid-1;
   }
   var end=Math.max(start+1,lo);
   // 語の真ん中で切らない: 収まる範囲の後ろ寄りに文の切れ目があればそこで、
   // 無ければ読点のところで分ける（「……ちゃいま／した。」にしない）
   var len=end-start, cut=0, i;
   for(i=end;i>=start+Math.ceil(len*0.45);i--){
    if('。！？'.indexOf(chars[i-1])>=0||
       ('」』）'.indexOf(chars[i-1])>=0&&'。！？'.indexOf(chars[i-2])>=0)){cut=i;break;}
   }
   if(!cut)for(i=end;i>=start+Math.ceil(len*0.78);i--){
    if(chars[i-1]==='、'||chars[i-1]==='…'){cut=i;break;}
   }
   if(cut){
    end=cut;
    while(end<chars.length&&'」』）〕］'.indexOf(chars[end])>=0&&fits(start,end+1))end++;
   }
   // 禁則: 次のページが句読点・閉じ括弧で始まらない／このページが開き括弧で
   // 終わらないよう、境目を手前へ寄せる（字は捨てない）
   var guard=0;
   while(end>start+1&&guard++<8&&
         (NO_START.indexOf(chars[end])>=0||NO_END.indexOf(chars[end-1])>=0))end--;
   pages.push(chars.slice(start,end).join(''));
   start=end;
  }
  return pages.length?pages:[''];
 }

 function boxOf(el){
  return el.closest('.story-dialogue,.v676-talk-dialog,.mock-dialogue')||el.parentElement;
 }
 function nextButton(el){
  var box=boxOf(el); if(!box)return null;
  return box.querySelector('.vn-next')||
         box.querySelector('.vn-dialogue-actions>.btn.primary')||
         box.querySelector('.story-controls>.btn.primary');
 }
 function routeOf(el){
  if(el.closest('.inq-vn'))return 'investigation';
  if(el.closest('.date-scene'))return 'date';
  if(el.closest('.v676-talk-dialog'))return 'talk';
  if(el.closest('.mock-dialogue'))return 'home';
  if(el.closest('.onb-prologue'))return 'prologue';
  return 'story';
 }
 function apply(el){
  var st=el._dlg; if(!st)return;
  st.page=Math.min(Math.max(0,st.page),st.pages.length-1);
  var text=st.pages[st.page];
  if(el.textContent!==text)el.textContent=text;
  el.scrollTop=0;
  var box=boxOf(el), more=st.page<st.pages.length-1;
  if(box){
   box.classList.toggle('dlg-more',more);
   box.classList.toggle('dlg-paged',st.pages.length>1);
   if(st.pages.length>1)box.setAttribute('data-dlg-pages',(st.page+1)+'/'+st.pages.length);
   else box.removeAttribute('data-dlg-pages');
  }
  // 選択肢は台詞を読み切ってから出す（読み残しのまま選ばせない）
  document.body.classList.toggle('dlg-has-more',more);
  var btn=nextButton(el);
  if(btn){
   if(btn._dlgLabel==null){btn._dlgLabel=btn.textContent;btn._dlgDisabled=btn.disabled;}
   btn.textContent=more?'続き　▼':btn._dlgLabel;
   btn.disabled=more?false:btn._dlgDisabled;
  }
 }
 function prepare(el){
  if(!el||!el.clientWidth||!el.clientHeight)return null;
  var m=metrics(el), st=el._dlg;
  if(!st){
   st=el._dlg={full:el.textContent,page:0,pages:null,key:'',route:routeOf(el)};
   if(st.route==='talk'){
    // 交流の「今日の様子」には送りボタンがないので、枠のタップでページを送る
    var box=boxOf(el);
    if(box&&!box._dlgTap){
     box._dlgTap=true;
     box.addEventListener('click',function(){
      var s=el._dlg; if(!s||s.pages.length<2)return;
      s.page=s.page>=s.pages.length-1?0:s.page+1; apply(el);
     });
    }
   }
  }
  if(st.key!==m.key){
   // 読者設定・回転・サイズ変更: 読んでいた場所を保ったまま測り直す
   var offset=0;
   if(st.pages)for(var i=0;i<st.page;i++)offset+=Array.from(st.pages[i]).length;
   st.pages=paginate(st.full,el); st.key=m.key; st.page=0;
   var acc=0;
   for(var j=0;j<st.pages.length;j++){
    var n=Array.from(st.pages[j]).length;
    if(offset<acc+n||j===st.pages.length-1){st.page=j;break;}
    acc+=n;
   }
   if(wantLastPage&&Date.now()-wantLastPage<3000){st.page=st.pages.length-1;wantLastPage=0;}
  }
  apply(el);
  return st;
 }
 function current(route){
  var list=document.querySelectorAll(TEXTS);
  for(var i=0;i<list.length;i++){
   var el=list[i];
   if(!el.clientWidth)continue;
   if(route&&routeOf(el)!==route)continue;
   return el;
  }
  return null;
 }
 function scan(){
  if(document.body.classList.contains('dlg-ui-off'))return; // 隠している間は測らない
  var list=document.querySelectorAll(TEXTS), seen=null;
  for(var i=0;i<list.length;i++){
   if(list[i].clientWidth){prepare(list[i]);seen=seen||list[i];}
  }
  if(!seen){document.body.classList.remove('dlg-has-more');document.body.classList.remove('dlg-ui-off');}
  else maybeAuto(seen);
 }

 /* ---- オート送り: ページごとにも送る ----
    本体は「1行ぶん」の待ち時間で次の台詞を予約するが、ページが残っている
    あいだはこちらの予約に切り替える（最後の台詞でも続きのページは送るが、
    読み終え・結果へは本体と同じく自動で進まない）。
    止まり方は本体と同じ（ログ・ダイアログ・中断中は送らない）。 */
 function autoBlocked(route){
  try{
   if(typeof readerPrefs!=='function'||!readerPrefs().auto)return true;
   if(typeof dialog!=='undefined'&&dialog)return true;
   if(typeof interruptConfirm!=='undefined'&&interruptConfirm)return true;
   if(route==='story'&&(typeof storyLogOpen!=='undefined'&&storyLogOpen))return true;
   if(route==='investigation'&&
      ((typeof investigationLogOpen!=='undefined'&&investigationLogOpen)||
       (typeof investigationMemoOpen!=='undefined'&&investigationMemoOpen)))return true;
  }catch(e){return true;}
  return false;
 }
 function hasNextLine(route){
  try{
   if(route==='story'){
    if(typeof storySession==='undefined'||!storySession)return false;
    if(typeof storyChoicesPending==='function'&&storyChoicesPending())return false;
    return storySession.step<romanceScript(storySession.id).lines.length-1;
   }
   var st=investigationState(S.currentQuest), q=st&&INVESTIGATION_CASES[st.qid];
   var talk=st&&q&&investigationTalkState(st,q);
   return !!talk&&talk.step<talk.lines.length-1;
  }catch(e){return false;}
 }
 function clearBodyTimers(){
  try{if(typeof storyAutoTimer!=='undefined')clearTimeout(storyAutoTimer);}catch(e){}
  try{if(typeof investigationAutoTimer!=='undefined')clearTimeout(investigationAutoTimer);}catch(e){}
  try{if(typeof prologueAutoTimer!=='undefined')clearTimeout(prologueAutoTimer);}catch(e){}
 }
 function maybeAuto(el){
  var st=el&&el._dlg;
  if(!st||(st.route!=='story'&&st.route!=='investigation'))return;
  if(st.page>=st.pages.length-1||autoBlocked(st.route)||document.body.classList.contains('dlg-ui-off'))return;
  var key=st.route+'|'+st.page+'|'+st.full;
  if(autoKey===key)return;              // 同じページの予約を張り直し続けない
  autoKey=key;
  clearBodyTimers();                    // 本体の予約と二重に送らない
  clearTimeout(autoTimer);
  var speed=(typeof readerPrefs==='function'&&readerPrefs().speed)||'normal';
  var base={slow:2600,normal:1700,fast:1000}[speed]||1700;
  var per={slow:110,normal:75,fast:45}[speed]||75;
  var wait=function(t){return Math.min(9000,base+String(t).length*per);};
  var page=st.page, full=st.full;
  autoTimer=setTimeout(function(){
   autoKey='';
   if(!el.isConnected||!el._dlg||el._dlg.page!==page||el._dlg.full!==full)return;
   if(autoBlocked(st.route))return;
   advancePage(el);
   if(el._dlg&&el._dlg.page>=el._dlg.pages.length-1)scheduleNextLine(el);
  },wait(st.pages[st.page]));
 }
 // 最後のページから次の台詞への送り（最後の台詞・選択肢の手前では止まる）
 function scheduleNextLine(el){
  var s=el&&el._dlg;
  if(!s||autoBlocked(s.route)||!hasNextLine(s.route))return;
  var speed=(typeof readerPrefs==='function'&&readerPrefs().speed)||'normal';
  var base={slow:2600,normal:1700,fast:1000}[speed]||1700;
  var per={slow:110,normal:75,fast:45}[speed]||75;
  var last=s.page, full=s.full;
  clearTimeout(autoTimer);
  autoTimer=setTimeout(function(){
   if(!el.isConnected||!el._dlg||el._dlg.page!==last||el._dlg.full!==full)return;
   if(document.body.classList.contains('dlg-ui-off'))return;
   if(autoBlocked(s.route)||!hasNextLine(s.route))return;
   if(s.route==='story'){if(typeof nextStory==='function')nextStory();}
   else if(typeof advanceInvestigationTalk==='function')advanceInvestigationTalk();
  },Math.min(9000,base+String(s.pages[last]).length*per));
 }
 function advancePage(el){
  var st=el._dlg;
  if(!st||st.page>=st.pages.length-1)return false;
  clearTimeout(autoTimer); autoKey=''; clearBodyTimers();
  st.page++; apply(el); maybeAuto(el);
  return true;
 }

 /* ---- 本体の送り／戻るを包む ----
    ページが残っていればページを送るだけ。読み切っていれば本体の処理を
    そのまま呼ぶ（進行・保存・判定・報酬は本体のまま）。 */
 function wrapNext(name,route,skipIf){
  var orig=window[name]; if(typeof orig!=='function'||orig._dlgWrapped)return;
  var fn=function(){
   if(!bypass&&!(skipIf&&skipIf.apply(null,arguments))){
    var el=current(route);
    if(el&&prepare(el)&&advancePage(el))return;
   }
   return orig.apply(this,arguments);
  };
  fn._dlgWrapped=true; fn._dlgOrig=orig; window[name]=fn;
 }
 function wrapPrev(name,route){
  var orig=window[name]; if(typeof orig!=='function'||orig._dlgWrapped)return;
  var fn=function(){
   var el=current(route), st=el&&prepare(el);
   if(st&&st.page>0){clearTimeout(autoTimer);autoKey='';st.page--;apply(el);return;}
   wantLastPage=Date.now();       // 前の台詞は最後のページから見せる
   var r=orig.apply(this,arguments);
   queue();
   return r;
  };
  fn._dlgWrapped=true; fn._dlgOrig=orig; window[name]=fn;
 }
 function wrapBypass(name){
  // 選択肢を選んだら、ページの途中でも次の台詞へ進む（選択は確定操作）
  var orig=window[name]; if(typeof orig!=='function'||orig._dlgWrapped)return;
  var fn=function(){
   bypass=true;
   try{return orig.apply(this,arguments);}finally{bypass=false;}
  };
  fn._dlgWrapped=true; fn._dlgOrig=orig; window[name]=fn;
 }
 function install(){
  wrapNext('nextStory','story');
  wrapPrev('previousStory','story');
  wrapBypass('chooseChapterStory');
  wrapNext('nextPrologue','prologue');
  wrapBypass('choosePrologue');
  wrapNext('advanceInvestigationDialogue','investigation');
  wrapNext('advanceInvestigationEcho','investigation');
  wrapPrev('previousInvestigationLine','investigation');
  wrapNext('nextRomanceLine','date');
  wrapPrev('previousRomanceLine','date');
  wrapNext('lobbyTalk','home');
  // オープニング（advanceOpening）と名前入力後の挨拶（finishNameGreeting）は
  // 包まない。.62でページ分け対象から外した（上の頭書き参照）。
 }

 /* ---- UIオフ ---- */
 window.dialogueUiOff=function(event){
  if(event){event.preventDefault();event.stopPropagation();}
  clearTimeout(autoTimer); autoKey=''; clearBodyTimers();   // オートは止める
  document.body.classList.add('dlg-ui-off');
 };
 document.addEventListener('click',function(event){
  if(!document.body.classList.contains('dlg-ui-off'))return;
  // 戻すためのタップでは台詞を進めない（画面の送りより先に受け取る）
  event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation();
  document.body.classList.remove('dlg-ui-off');
  var el=current(null), st=el&&el._dlg;
  if(st&&(st.route==='story'||st.route==='investigation')&&!autoBlocked(st.route)){
   if(st.page<st.pages.length-1)maybeAuto(el); else scheduleNextLine(el);
  }
  // Ver.1.09.3: プロローグのオートも、UIを戻したら今のページから予約し直す
  else if(st&&st.route==='prologue'&&typeof schedulePrologueAuto==='function'){
   try{schedulePrologueAuto(el.textContent);}catch(e){}
  }
 },true);

 var timer=null;
 function queue(){
  if(timer)return;
  timer=requestAnimationFrame(function(){
   timer=null;
   try{scan();}catch(e){/* ページ分けの失敗で本編を止めない */}
  });
 }
 function start(){
  install();
  var app=document.getElementById('app'); if(!app)return;
  new MutationObserver(queue).observe(app,{childList:true,subtree:true});
  addEventListener('resize',queue);
  addEventListener('orientationchange',queue);
  new MutationObserver(queue).observe(document.documentElement,
   {attributes:true,attributeFilter:['class']});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(queue);
  queue();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
 else start();
 window.dialogueFixedV1={scan:scan,paginate:paginate,metrics:metrics,
  state:function(el){return el&&el._dlg;},current:current,advancePage:advancePage,
  noStart:NO_START,noEnd:NO_END};
})();
