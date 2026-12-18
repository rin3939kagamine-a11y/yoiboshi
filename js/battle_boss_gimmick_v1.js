/* Ver.1.09.3.13 — ボスの仕掛け（本人の指示 2026-12-18「実装して」）。
 * 対象はターン制エンジンの kind==='boss' の敵だけ（既存のボス判定に一律で付く。
 * 個別ボスの手作業リストは作らない）。通常の敵・雑魚には付けない。
 * 敵の数値（HP・攻撃）そのものは変えない。弱点の効果（弱体化＝攻撃-40%・
 * 3ラウンド、ほころび・BREAK）も従来どおり変えない。
 *
 * 仕掛けは3つ:
 * 1. HPが50%以下になると弱点色が第2色に切り替わる。第2色はクエストIDの
 *    ハッシュで決定的に決まり（第1色とは必ず異なる）、クエスト画面に
 *    「弱点：青 → 赤」と事前表示される（案Aの「事前に分かる」原則）。
 *    変化の瞬間、そのウェーブの生存中の敵全員の弱点色を第2色にそろえる
 *    （案Aの「敵は全員同じ弱点色」という約束を変化後も保つため）。
 * 2. カウントダウン大技: 第3ラウンドから、ボスが3ターンかけて大技を溜め、
 *    溜め切ると全体への大きな攻撃（既存の heavy×aoe 倍率を流用）。
 *    溜めている間に弱点を突くと1ラウンドに1回だけ+1遅らせることができ、
 *    BREAKさせると大技そのものを中止できる。発動・中止後は5ラウンド間隔。
 *    足止め・BREAK中はカウントが進まない。
 * 3. お供呼び: HPが75%／50%／25%を切るたびに1回ずつ、同クエスト・同
 *    ウェーブの通常の敵を1体呼び出す（素材は makeWave の実データを使い、
 *    数値化は tbNewWave と同じ倍率）。生存中の敵が6体以上なら見送る。
 */
const TB_BOSS_BIG = Object.freeze({
  phaseRatio:0.5, chargeTurns:3, maxCharge:4, firstChargeRound:3,
  cooldownRounds:5, summonThresholds:[0.75,0.5,0.25], maxEnemies:6
});
function tbBossPhaseColors(q){
 // [第1色, 第2色]。第2色はハッシュ由来の step(1..4) で必ず第1色と異なる。
 const first=tbQuestWeakColor(q);
 const step=1+(tbHash(String(q?.id||'')+':bossphase')%4);
 return [first,TB_WEAK_COLORS[(TB_WEAK_COLORS.indexOf(first)+step)%TB_WEAK_COLORS.length]];
}
function tbQuestHasBoss(q){
 // クエスト画面の事前表示用: そのクエストのどこかのウェーブにボスがいるか。
 // 判定は戦闘側と同じ makeWave の実データで行う（別リストは持たない）。
 if(!q||typeof makeWave!=='function')return false;
 const waves=Math.max(1,q.waves||1);
 for(let w=0;w<waves;w++){if(makeWave(q,w).some(e=>e.kind==='boss'))return true;}
 return false;
}
function tbBossInitEnemy(e){
 if(e.bigCharge===undefined)e.bigCharge=0;
 if(e.bigNextRound===undefined)e.bigNextRound=TB_BOSS_BIG.firstChargeRound;
 if(e.bigDelayRound===undefined)e.bigDelayRound=0;
 if(e.phase2===undefined)e.phase2=false;
 if(e.summonCount===undefined)e.summonCount=0;
}
function tbBossPlanRound(b){
 // tbBeginRound 内、tbWeakPlanRound の直後から呼ばれる。
 const t=b.tb;if(!t)return;
 for(const e of b.enemies){
  if(!e||e.hp<=0||e.kind!=='boss')continue;
  tbBossInitEnemy(e);
  if(e.breakSkips>0||e.stunRounds>0)continue; // 行動不能の間は予告を上書きしない
  if(e.bigCharge>0){e.intent='bigcharge';e.charged=false;}
  else if(t.round>=e.bigNextRound){
   e.bigCharge=TB_BOSS_BIG.chargeTurns;e.intent='bigcharge';e.charged=false;
   logBattle(`${e.name}が大きな力を溜め始めた！ 大技まで あと${e.bigCharge}`);
  }
 }
}
function tbBossOnWeakHit(e){
 // 弱点ヒットが確定した直後（tbWeakHit 内）から呼ばれる: 大技を遅らせる。
 const b=battle,t=b?.tb;
 if(!t||!e||e.kind!=='boss'||!(e.bigCharge>0))return;
 if(e.bigDelayRound===t.round)return; // 遅延は1ラウンドに1回まで
 e.bigDelayRound=t.round;
 if(e.bigCharge<TB_BOSS_BIG.maxCharge){
  e.bigCharge++;
  logBattle(`${e.name}の大技が遅れた！（あと${e.bigCharge}）`);
 }
}
function tbBossOnBreak(e){
 // BREAK が成立した瞬間（tbWeakHit 内）から呼ばれる: 大技を中止する。
 const b=battle,t=b?.tb;
 if(!t||!e||e.kind!=='boss'||!(e.bigCharge>0))return;
 e.bigCharge=0;
 e.bigNextRound=t.round+TB_BOSS_BIG.cooldownRounds;
 logBattle(`${e.name}の大技を止めた！`);
}
function tbBossSummonTemplate(q,wave){
 if(typeof makeWave!=='function')return null;
 let tpl=makeWave(q,wave).find(e=>e.kind!=='boss'&&e.kind!=='cage')||null;
 if(!tpl&&wave!==0)tpl=makeWave(q,0).find(e=>e.kind!=='boss'&&e.kind!=='cage')||null;
 return tpl;
}
function tbBossSummon(b,q,boss){
 const tpl=tbBossSummonTemplate(q,b.wave);
 if(!tpl)return true; // 呼び出す相手がいない依頼では消費扱いにする
 if(b.enemies.filter(e=>e.hp>0).length>=TB_BOSS_BIG.maxEnemies)return false; // 混雑時は見送り、次の判定で再試行
 const max=Math.max(1,Math.round(tpl.max*TB_BALANCE.enemyHp*(TB_BALANCE.chapterHp[q.chapter]||1)));
 const foe={...tpl,id:`${tpl.id}s${(boss.summonCount=(boss.summonCount||0)+1)}`,max,hp:max,
  atk:tpl.atk*TB_BALANCE.enemyAtk*(TB_BALANCE.chapterAtk[q.chapter]||1),
  stunRounds:0,defDownRounds:0,weakenRounds:0,weakDownRounds:0,tauntRounds:0,
  weakColor:boss.weakColor,weakRevealed:!!b.investigation?.weakness||!!boss.weakRevealed,
  stagger:0,staggerMax:TB_WEAK_BALANCE.staggerRequired[tpl.kind]||TB_WEAK_BALANCE.staggerRequired.normal,
  breakUntil:0,breakSkips:0,guardingUntil:0,charged:false,intent:'single'};
 b.enemies.push(foe);
 logBattle(`${boss.name}が${tpl.name}を呼び出した！`);
 return true;
}
function tbBossAfterDamage(e){
 // 味方の攻撃でボスにダメージが入った直後（tbStrike / 通常攻撃）から呼ばれる。
 const b=battle;
 if(!b?.turnBattle||!e||e.kind!=='boss'||e.hp<=0||!e.max)return;
 const q=QUEST_BY_ID[b.qid];if(!q)return;
 tbBossInitEnemy(e);
 const ratio=e.hp/e.max;
 for(const th of TB_BOSS_BIG.summonThresholds){
  const key='summonedAt'+Math.round(th*100);
  if(ratio<=th&&!e[key]&&tbBossSummon(b,q,e))e[key]=true;
 }
 if(!e.phase2&&ratio<=TB_BOSS_BIG.phaseRatio){
  e.phase2=true;
  const colors=tbBossPhaseColors(q),old=e.weakColor;
  for(const foe of b.enemies){if(foe.hp>0)foe.weakColor=colors[1];}
  e.weakRevealed=true;
  logBattle(`${e.name}の弱点が変化！ ${tbColorName(old)} → ${tbColorName(colors[1])}`);
 }
}
