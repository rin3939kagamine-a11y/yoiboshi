/* RE:START 0.33.0.0 — experimental turn combat stage 4 only.
 * Enemy weaknesses, stagger/break/one-more, and announced intents.
 * No legacy combat code or save format changes. Hero colors are temporary
 * battle-only assignments until the canonical 54-hero data ships in stage 5.
 */
const TB_WEAK_COLORS = Object.freeze(['red','blue','yellow','green','white']);
const TB_WEAK_NAMES = Object.freeze({red:'赤',blue:'青',yellow:'黄',green:'緑',white:'白'});
/* Ver.1.09.3.1: 弱点の仕組みを差し替え（本人の決定 2026-12-14）。
 * 弱点ヒット自体のダメージ倍率は無くし（weaknessMultiplier 1.75→1.0）、代わりに
 * 弱点を突くと敵が弱体化する形にする：弱点ヒットで敵の攻撃が40%低下する
 * （weakDebuff=0.40、weakDownRounds で管理。スキル由来の攻撃低下24%とは別枠で、
 * 両方あるときは強い方だけが効き、効果量は重ならない）。
 * 持続は3ラウンド、弱点を突くたびに更新される（代入＝更新制、スキルと同じ形）。
 * 防御低下は弱点ヒットでは付けない：AUTO測定で攻撃+防御の併用が q8 0/3・q12 0/2 と
 * 攻撃のみより悪く、裏付けが取れなかったため（PROGRESS_WEAKDEBUFF.md）。
 * ほころび蓄積／BREAKは弱点を突く蓄積として残す（breakMultiplier 1.30 据え置き）。
 * 敵のHP・攻撃（ENEMY_BALANCE）は現行のまま変えない。
 * 測定（物語だけ進行・初期4人・AUTO）：弱体化なしでは q8 が4ラウンドで全滅（0/3）に
 * 対し、攻撃低下40%では q8 2/3・q4 2/3・q3/q6 2/2 で通る。q12 は全形態で長期戦。 */
const TB_WEAK_BALANCE = Object.freeze({
  weaknessMultiplier:1.0, breakMultiplier:1.30,
  weakWeakenRounds:3, weakDefDownRounds:0, weakDebuff:0.40,
  staggerRequired:{normal:3,swift:3,armored:4,boss:5},
  breakRounds:1, breakSkips:1, oneMorePerBreak:1,
  weakLightGain:1, guardMultiplier:0.65,guardRounds:1,
  aoeMultiplier:0.67,heavyMultiplier:1.65,
  intentCycle:['single','single','aoe','guard','charge'],
  swiftCycle:['single','aoe','single','charge','single'],
  armoredCycle:['guard','single','charge','single','aoe']
});
function tbHash(text){let v=2166136261;for(const ch of String(text)){v=Math.imul(v^ch.charCodeAt(0),16777619)>>>0;}return v>>>0;}
function tbColorForUnit(id){
 const pid=unit(id)?.person||String(id);
 // Ver.1.09.3: 物語の灯火色から割り当てた表（flame_colors_v1093.js）を最優先にする。
 if(typeof TB_FLAME_COLOR_MAP!=='undefined'&&TB_FLAME_COLOR_MAP[pid])return TB_FLAME_COLOR_MAP[pid];
 const canonicalHints={saki:'blue',yuzu:'yellow',reiko:'red'};
 return canonicalHints[pid]||TB_WEAK_COLORS[tbHash(pid)%TB_WEAK_COLORS.length];
}
function tbColorName(id){return TB_WEAK_NAMES[id]||'?';}
function tbQuestWeakColor(q){
 // Ver.1.09.3.8: 弱点の統一（案A、本人の決定）。クエストごとに弱点色を1色に決める。
 // 色はクエストIDの決定的ハッシュで割り当てるので、編成を変えても再挑戦しても
 // そのクエストの弱点色は変わらない（クエスト画面の事前表示と必ず一致する）。
 // 割り当ては q1〜q928 で各色およそ2割ずつ（実測: 赤186・青180・黄184・緑187・白191）。
 // q1 の色は緑で、初期編成（赤・緑・黄・白の4人）のみるくが担当するため、
 // 序盤の「2回弱点を突くまで倒れない」訓練クランプとも矛盾しない。
 return TB_WEAK_COLORS[tbHash(String(q?.id||''))%TB_WEAK_COLORS.length];
}
function tbWeakInitWave(b,q){
 // Ver.1.09.3.8: そのクエストの全敵（全ウェーブ・ボス含む）の弱点色を
 // tbQuestWeakColor の1色に統一する。旧仕様（編成色8割／編成外2割の
 // 敵ごとの割り当てと、q1の味方色ローテーション）は廃止。
 // 弱点の効果（弱体化・ほころび・BREAK）や敵の数値には触らない。
 const weak=tbQuestWeakColor(q);
 b.enemies.forEach((e,i)=>{
  e.weakColor=weak;
  e.weakRevealed=!!b.investigation?.weakness;
  e.stagger=0;
  e.staggerMax=q.id==='q1'&&b.wave===0&&i===0?2:(TB_WEAK_BALANCE.staggerRequired[e.kind]||TB_WEAK_BALANCE.staggerRequired.normal);
  e.breakUntil=0;e.breakSkips=0;e.guardingUntil=0;e.charged=false;e.intent='single';
  // Ver.1.09.3.13: ボスの仕掛けの状態初期化（ボスのみ）。
  if(e.kind==='boss'&&typeof tbBossInitEnemy==='function')tbBossInitEnemy(e);
 });
}
function tbWeakPlanRound(b){
 const round=b.tb.round;
 for(let i=0;i<b.enemies.length;i++){
  const e=b.enemies[i];if(e.hp<=0)continue;
  // The intent is locked before allies act; it never changes within a round.
  if(e.breakSkips>0){e.intent='broken';continue;}
  if(e.stunRounds>0){e.intent='stunned';continue;}
  if(e.charged){e.intent='heavy';continue;}
  const cycle=e.kind==='swift'?TB_WEAK_BALANCE.swiftCycle:e.kind==='armored'?TB_WEAK_BALANCE.armoredCycle:TB_WEAK_BALANCE.intentCycle;
  e.intent=cycle[(round+i+b.wave+tbHash(b.qid))%cycle.length];
 }
}
function tbIsBroken(e){return !!(e?.hp>0&&e.breakUntil>=battle?.tb?.round&&e.breakUntil>0);}
function tbWeakDamageFactor(i,e){return tbColorForUnit(battle.allies[i].id)===e.weakColor?TB_WEAK_BALANCE.weaknessMultiplier:1;}
function tbBreakDamageFactor(e){return tbIsBroken(e)?TB_WEAK_BALANCE.breakMultiplier:1;}
function tbGuardDamageFactor(e){return e.guardingUntil>=battle.tb.round?TB_WEAK_BALANCE.guardMultiplier:1;}
// First Q1 encounter: a small scripted training barrier prevents accidental defeat
// before the player gets two correctly colored hits. Only experimental turn combat.
function tbQ1TrainingClamp(e,damage){
 const b=battle;
 if(!b?.turnBattle||b.qid!=='q1'||b.wave!==0||e!==b.enemies[0]||b.tb?.q1BreakSeen)return damage;
 return Math.max(0,Math.min(damage,e.hp-1));
}
function tbWeakHit(i,e,damage){
 const b=battle,t=b?.tb;const trainingContact=b?.qid==='q1'&&b.wave===0&&e===b.enemies[0]&&!t?.q1BreakSeen;
 if(!t||!e||(damage<=0&&!trainingContact))return;
 if(tbColorForUnit(b.allies[i].id)!==e.weakColor)return;
 if(!e.weakRevealed){e.weakRevealed=true;logBattle(`${e.name}の弱点を発見：${tbColorName(e.weakColor)}`);}
 t.light=Math.min(TB_BALANCE.maxLight,t.light+TB_WEAK_BALANCE.weakLightGain);
 if(e.hp<=0)return; // Killing blow needs no break or extra action.
 // Ver.1.09.3.1: 弱点ヒットで弱体化を付ける（更新制・重ねがけなし）。
 // 付けた瞬間だけログに出す（更新時は出さない＝ログが流れないように）。
 const wasWeakened=(e.weakenRounds||0)>0,wasDefDown=(e.defDownRounds||0)>0;
 if(TB_WEAK_BALANCE.weakWeakenRounds>0){e.weakenRounds=TB_WEAK_BALANCE.weakWeakenRounds;e.weakDownRounds=TB_WEAK_BALANCE.weakWeakenRounds;}
 if(TB_WEAK_BALANCE.weakDefDownRounds>0)e.defDownRounds=TB_WEAK_BALANCE.weakDefDownRounds;
 if((TB_WEAK_BALANCE.weakWeakenRounds>0&&!wasWeakened)||(TB_WEAK_BALANCE.weakDefDownRounds>0&&!wasDefDown)){
  const parts=[];
  if(TB_WEAK_BALANCE.weakWeakenRounds>0)parts.push(`攻撃低下 ${TB_WEAK_BALANCE.weakWeakenRounds}ラウンド`);
  if(TB_WEAK_BALANCE.weakDefDownRounds>0)parts.push(`防御低下 ${TB_WEAK_BALANCE.weakDefDownRounds}ラウンド`);
  logBattle(`${e.name}が弱体化：${parts.join('・')}`);
 }
 // Ver.1.09.3.13: 溜め中のボスへの弱点ヒットは大技を遅らせる。
 if(typeof tbBossOnWeakHit==='function')tbBossOnWeakHit(e);
 if(tbIsBroken(e))return; // Cannot stagger again during an active break.
 e.stagger=Math.min(e.staggerMax,e.stagger+1);
 logBattle(`${e.name}に弱点攻撃！ ほころび ${e.stagger}/${e.staggerMax}、灯火+1`);
 if(e.stagger<e.staggerMax)return;
 if(b.qid==='q1'&&b.wave===0&&e===b.enemies[0])t.q1BreakSeen=true;
 e.stagger=0;e.breakUntil=t.round+TB_WEAK_BALANCE.breakRounds;e.breakSkips=TB_WEAK_BALANCE.breakSkips;
 e.intent='broken';logBattle(`${e.name}がブレイク！ 次の行動を阻止、被ダメージ増加`);
 // Ver.1.09.3.13: 溜め中のボスをブレイクさせると大技は中止される。
 if(typeof tbBossOnBreak==='function')tbBossOnBreak(e);
 const active=t.queue[0];
 if(active?.side==='ally'&&b.allies[active.i]?.hp>0){
  for(let n=0;n<TB_WEAK_BALANCE.oneMorePerBreak;n++)t.queue.splice(1,0,{side:'ally',i:active.i,bonus:true});
  logBattle(`${person(unit(b.allies[active.i].id)).name}にワンモア！`);
 }
}
function tbEnemyIntentLabel(e){
 if(e.hp<=0)return '撃破';
 if(e.breakSkips>0)return 'ブレイク：行動不可';
 if(e.stunRounds>0)return '足止め：行動不可';
 return ({single:'通常攻撃',aoe:'全体攻撃',guard:'ガード',charge:'力を溜める',heavy:'強打',bigcharge:'大技を溜めている',broken:'ブレイク：行動不可',stunned:'足止め：行動不可'})[e.intent]||'通常攻撃';
}
function tbEnemyStatusMarkup(e){
 const name=e.weakRevealed?tbColorName(e.weakColor):'?';
 const type=e.weakRevealed?`tb-color-${e.weakColor}`:'tb-unknown';
 const pct=Math.round(e.stagger/Math.max(1,e.staggerMax)*100);
 return `<div class="tb-extra"><span class="tb-weakness ${type}">弱点 ${name}</span>${e.kind==='boss'&&e.bigCharge>0?`<span class="tb-bigcharge">大技まで あと${e.bigCharge}</span>`:''}<small class="tb-intent">予告：${tbEnemyIntentLabel(e)}</small><span class="tb-stagger-label">${tbIsBroken(e)?'BREAK!':'ほころび '+e.stagger+'/'+e.staggerMax}</span><span class="tb-stagger" role="progressbar" aria-label="ほころび" aria-valuenow="${e.stagger}" aria-valuemin="0" aria-valuemax="${e.staggerMax}"><i style="width:${pct}%"></i></span></div>`;
}
