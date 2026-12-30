/* Ver.0.34.54.0: ターン制AUTOの判断を改良（戦闘ルール・数値は変更しない）。
 * 以前のAUTOは「敵を狙うスキル」と「HP6割未満のときの回復」しか使わず、
 * 強化・防御・全体攻撃などはほぼ使われなかった。ここで tbAutoMove を置き換える。
 * 方針：その場で一番役に立つスキルに点数を付けて選ぶ。40点未満なら通常攻撃。
 *
 * Ver.1.09.5.15: 支援のしすぎで攻撃が足りず負ける問題を修正。
 * 実測（Q33、編成戦力66,455・推奨59,600）では、サポーターがバフ／回復／CT短縮を
 * 繰り返してほぼ攻撃せず、アタッカーが先に倒れて敗北を繰り返していた。
 * 対策：(1)効果中のバフは残り1ラウンド以下になるまで重ねがけしない。
 * (2)回復は味方HP7割未満のときだけ、それ以外は攻撃を優先する。
 * (3)支援スキルは同じキャラで3ラウンドに1回まで（緊急回復を除く）。
 * (4)攻撃対象は倒しきれる敵・低HP・弱点色を優先する。
 */
function tbAutoMove(i){
 const b=tbCurrent();if(!b||!b.tb.auto||b.tb.queue[0]?.i!==i||b.tb.queue[0]?.side!=='ally')return;
 const a=b.allies[i],u=unit(a.id);
 const live=b.allies.map((x,k)=>({x,k})).filter(o=>o.x.hp>0);
 const foes=b.enemies.map((e,k)=>({e,k})).filter(o=>o.e.hp>0);
 if(!foes.length){tbAction('attack');return;}
 const ratio=o=>o.x.hp/Math.max(1,o.x.max);
 const low=live.filter(o=>ratio(o)<0.7).sort((p,q)=>ratio(p)-ratio(q));
 const critical=live.filter(o=>ratio(o)<0.45);
 const dangerFoes=foes.filter(o=>['charge','heavy','aoe'].includes(o.e.intent)&&!(o.e.stunRounds>0)&&!(o.e.breakSkips>0));
 const danger=dangerFoes.length>0;
 const has=(x,key)=>(x.effects?.[key]||0)>0;
 // バフの残りラウンド（味方全体の最大）。2以上残っていれば重ねがけしない
 const remain=key=>Math.max(0,...live.map(o=>o.x.effects?.[key]||0));
 const buffFresh=key=>remain(key)>1;
 // 攻撃する敵：倒しきれる敵 → 判明している弱点が合う敵 → ブレイク中 → 危険な予告 → 残りHPが低い敵
 const weakColor=typeof tbColorForUnit==='function'?tbColorForUnit(a.id):null;
 const estHit=a.atk*TB_BALANCE.normal; // 通常攻撃のおおよそのダメージ
 const foeScore=o=>{let s=0;const e=o.e;
  if(e.hp<=estHit*1.2)s+=50;
  if(e.weakRevealed&&weakColor&&e.weakColor===weakColor)s+=40;
  if(typeof tbIsBroken==='function'&&tbIsBroken(e))s+=30;
  if(dangerFoes.includes(o))s+=15;
  s+=(1-e.hp/Math.max(1,e.max))*30;
  if(e.kind==='cage')s+=25; // q12：檻を先に壊す
  return s;};
 const bestFoe=[...foes].sort((p,q)=>foeScore(q)-foeScore(p))[0];
 const dangerFoe=dangerFoes.sort((p,q)=>q.e.max-p.e.max)[0]||bestFoe;
 // 支援スキルは同じキャラで3ラウンドに1回まで（緊急回復は除く）
 const supportTypes=new Set(['heal_one','heal_shield','cleanse','heal_all','regen','shield_one','shield_all','damage_reduce','defense_up','taunt','counter','cover','heal_boost','attack_up','ct','reset_one']);
 const lastSupport=(b.tb.autoSupportRound=b.tb.autoSupportRound||{})[i]||-99;
 const supportCooling=b.tb.round-lastSupport<3;
 const cands=[];
 for(let j=0;j<2;j++){
  if(a.cooldowns[j]>0)continue;
  const type=unitSkillType(u,j);let s=0,ally=null,foe=bestFoe;
  switch(type){
   case 'heal_one':case 'heal_shield':if(low.length){s=critical.length?95:80;ally=low[0];}break;
   case 'cleanse':if(critical.length){s=70;ally=critical[0];}break;
   case 'heal_all':if(low.length>=2)s=92;else if(critical.length)s=78;else if(low.length)s=60;break;
   case 'regen':{const t=low.find(o=>(o.x.effects?.regen||0)<=1);if(t){s=62;ally=t;}break;}
   case 'shield_one':{const t=low.find(o=>(o.x.shield||0)<=o.x.max*0.15)||(danger?[...live].filter(o=>(o.x.shield||0)<=o.x.max*0.15).sort((p,q)=>ratio(p)-ratio(q))[0]:null);if(t){s=low.length?72:55;ally=t;}break;}
   case 'shield_all':if(danger&&low.length)s=80;else if(low.length>=2)s=66;break;
   case 'damage_reduce':case 'defense_up':{const key=type==='damage_reduce'?'reduce':'defense';if(!buffFresh(key))s=danger?74:45;break;}
   case 'taunt':if(!buffFresh('taunt')&&a.hp/a.max>0.45)s=danger?72:44;break;
   case 'counter':if(!buffFresh('counter'))s=44;break;
   case 'cover':{const t=critical.find(o=>o.k!==i);if(t&&a.hp/a.max>0.5){s=70;ally=t;}break;}
   case 'heal_boost':if(low.length>=2&&!buffFresh('heal'))s=42;break;
   case 'attack_up':if(!buffFresh('attack'))s=58;break;
   case 'ct':{const wait=live.filter(o=>o.k!==i).reduce((n,o)=>n+o.x.cooldowns.reduce((m,c)=>m+c,0),0);if(wait>=3)s=48;break;}
   case 'reset_one':{const t=live.filter(o=>o.k!==i).sort((p,q)=>Math.max(...q.x.cooldowns)-Math.max(...p.x.cooldowns))[0];if(t&&Math.max(...t.x.cooldowns)>=2){s=48;ally=t;}break;}
   case 'aoe':s=foes.length>=2?74:50;break;
   case 'finisher':s=55+(bestFoe.e.hp/bestFoe.e.max<0.5?25:0);break;
   case 'single':case 'pierce':case 'drain':case 'combo':s=54;break;
   case 'def_down':if(!(bestFoe.e.defDownRounds>1))s=bestFoe.e.hp/bestFoe.e.max>0.5?52:40;break;
   case 'attack_down':if(danger&&!(dangerFoe.e.weakenRounds>1)){s=64;foe=dangerFoe;}break;
   case 'stun':case 'enemy_ct':if(danger){s=76;foe=dangerFoe;}else s=44;break;
   default:
    // 特殊スキル型は名前から大まかに分類する（回復系はHP7割未満のときだけ）
    if(/heal_all|all_heal/.test(type)){if(low.length>=2)s=88;else if(critical.length)s=74;}
    else if(/heal/.test(type)){if(low.length){s=critical.length?92:78;ally=low[0];}}
    else if(/defense/.test(type)){if(!buffFresh('defense'))s=danger?70:44;}
    else if(/attack/.test(type)){if(!buffFresh('attack'))s=56;}
    else if(/ct/.test(type))s=48;
    else s=50; // 打撃系の特殊スキルは通常の攻撃スキル並みに扱う
  }
  if(s>0){
   const support=supportTypes.has(type)||/heal|defense|_ct|team_ct/.test(type)&&s<85;
   // 支援の連打を止める：直近3ラウンド以内に支援したら、緊急時（85点以上）以外は攻撃へ回す
   if(support&&supportCooling&&s<85)s=39;
   cands.push({j,s,ally,foe,support});
  }
 }
 if(b.tb.light>=TB_BALANCE.lightCost&&!b.tb.lightUsed&&a.atk>=Math.max(...live.map(o=>o.x.atk)))tbLight(i);
 cands.sort((p,q)=>q.s-p.s);
 // 自分のHPが2割強を切っていて危険な予告があるときは、回復手段が無ければまもる
 if(a.hp/a.max<0.22&&danger&&!(cands[0]&&cands[0].s>=80)){tbAction('guard');return;}
 for(const c of cands){
  if(c.s<40)break;
  if(c.ally)b.tb.targetAlly=c.ally.k;
  if(c.foe)b.tb.targetEnemy=c.foe.k;
  const n=b.tb.turnCount;tbAction('skill',c.j);
  if(tbCurrent()!==b||b.tb.turnCount!==n){
   if(c.support)b.tb.autoSupportRound[i]=b.tb.round;
   return;
  }
 }
 b.tb.targetEnemy=bestFoe.k;
 tbAction('attack');
}
