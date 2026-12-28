const KEY='yoiboshi-reboot-v1'+(typeof window!=='undefined'&&(window.YOIBOSHI_EDITION==='trial'||window.YOIBOSHI_EDITION==='debug')?'-'+window.YOIBOSHI_EDITION:''),OLD_KEY='yoiboshi-contract-v01';
const PEOPLE={koharu:{name:ROMANCE_STATION.koharu.profile.name,note:`${ROMANCE_STATION.koharu.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_STATION.koharu.profile.name}。${ROMANCE_STATION.koharu.profile.personality}。`,lines:ROMANCE_STATION.koharu.moods.normal.slice(0,3)},lilith:{name:ROMANCE_OLDCAFE.lilith.profile.name,note:`${ROMANCE_OLDCAFE.lilith.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_OLDCAFE.lilith.profile.name}。${ROMANCE_OLDCAFE.lilith.profile.personality}。`,lines:ROMANCE_OLDCAFE.lilith.moods.normal.slice(0,3)},shio:{name:ROMANCE_SEASIDE.shio.profile.name,note:`${ROMANCE_SEASIDE.shio.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_SEASIDE.shio.profile.name}。${ROMANCE_SEASIDE.shio.profile.personality}。`,lines:ROMANCE_SEASIDE.shio.moods.normal.slice(0,3)},kaname:{name:ROMANCE_CHAPTER2_LATE.kaname.profile.name,note:`${ROMANCE_CHAPTER2_LATE.kaname.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_CHAPTER2_LATE.kaname.profile.name}。${ROMANCE_CHAPTER2_LATE.kaname.profile.personality}。`,lines:ROMANCE_CHAPTER2_LATE.kaname.moods.normal.slice(0,3)},koyori:{name:ROMANCE_SHINONOME.koyori.profile.name,note:`${ROMANCE_SHINONOME.koyori.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_SHINONOME.koyori.profile.name}。${ROMANCE_SHINONOME.koyori.profile.personality}。`,lines:ROMANCE_SHINONOME.koyori.moods.normal.slice(0,3)},marin:{name:ROMANCE_SEASIDE.marin.profile.name,note:`${ROMANCE_SEASIDE.marin.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_SEASIDE.marin.profile.name}。${ROMANCE_SEASIDE.marin.profile.personality}。`,lines:ROMANCE_SEASIDE.marin.moods.normal.slice(0,3)},erika:{name:ROMANCE_CHAPTER2.erika.profile.name,note:`${ROMANCE_CHAPTER2.erika.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_CHAPTER2.erika.profile.name}。${ROMANCE_CHAPTER2.erika.profile.personality}。`,lines:ROMANCE_CHAPTER2.erika.moods.normal.slice(0,3)},tsubaki:{name:ROMANCE_CHAPTER2.tsubaki.profile.name,note:`${ROMANCE_CHAPTER2.tsubaki.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_CHAPTER2.tsubaki.profile.name}。${ROMANCE_CHAPTER2.tsubaki.profile.personality}。`,lines:ROMANCE_CHAPTER2.tsubaki.moods.normal.slice(0,3)},kaede:{name:ROMANCE_CHAPTER2_LATE.kaede.profile.name,note:`${ROMANCE_CHAPTER2_LATE.kaede.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_CHAPTER2_LATE.kaede.profile.name}。${ROMANCE_CHAPTER2_LATE.kaede.profile.personality}。`,lines:ROMANCE_CHAPTER2_LATE.kaede.moods.normal.slice(0,3)},riko:{name:ROMANCE_STATION.riko.profile.name,note:`${ROMANCE_STATION.riko.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_STATION.riko.profile.name}。${ROMANCE_STATION.riko.profile.personality}。`,lines:ROMANCE_STATION.riko.moods.normal.slice(0,3)},noel:{name:ROMANCE_LIGHTHOUSE.noel.profile.name,note:`${ROMANCE_LIGHTHOUSE.noel.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_LIGHTHOUSE.noel.profile.name}。${ROMANCE_LIGHTHOUSE.noel.profile.personality}。`,lines:ROMANCE_LIGHTHOUSE.noel.moods.normal.slice(0,3)},mio:{name:ROMANCE_STATION.mio.profile.name,note:`${ROMANCE_STATION.mio.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_STATION.mio.profile.name}。${ROMANCE_STATION.mio.profile.personality}。`,lines:ROMANCE_STATION.mio.moods.normal.slice(0,3)},jun:{name:ROMANCE_STATION.jun.profile.name,note:`${ROMANCE_STATION.jun.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_STATION.jun.profile.name}。${ROMANCE_STATION.jun.profile.personality}。`,lines:ROMANCE_STATION.jun.moods.normal.slice(0,3)},yume:{name:ROMANCE_LIGHTHOUSE.yume.profile.name,note:`${ROMANCE_LIGHTHOUSE.yume.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_LIGHTHOUSE.yume.profile.name}。${ROMANCE_LIGHTHOUSE.yume.profile.personality}。`,lines:ROMANCE_LIGHTHOUSE.yume.moods.normal.slice(0,3)},shino:{name:ROMANCE_SCHOOL.shino.profile.name,note:`${ROMANCE_SCHOOL.shino.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_SCHOOL.shino.profile.name}。${ROMANCE_SCHOOL.shino.profile.personality}。`,lines:ROMANCE_SCHOOL.shino.moods.normal.slice(0,3)},hiyori:{name:ROMANCE_SHINONOME.hiyori.profile.name,note:`${ROMANCE_SHINONOME.hiyori.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_SHINONOME.hiyori.profile.name}。${ROMANCE_SHINONOME.hiyori.profile.personality}。`,lines:ROMANCE_SHINONOME.hiyori.moods.normal.slice(0,3)},ageha:{name:ROMANCE_OLDCAFE.ageha.profile.name,note:`${ROMANCE_OLDCAFE.ageha.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_OLDCAFE.ageha.profile.name}。${ROMANCE_OLDCAFE.ageha.profile.personality}。`,lines:ROMANCE_OLDCAFE.ageha.moods.normal.slice(0,3)},kirari:{name:ROMANCE_SHINONOME.kirari.profile.name,note:`${ROMANCE_SHINONOME.kirari.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_SHINONOME.kirari.profile.name}。${ROMANCE_SHINONOME.kirari.profile.personality}。`,lines:ROMANCE_SHINONOME.kirari.moods.normal.slice(0,3)},maron:{name:ROMANCE_SHINONOME.maron.profile.name,note:`${ROMANCE_SHINONOME.maron.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_SHINONOME.maron.profile.name}。${ROMANCE_SHINONOME.maron.profile.personality}。`,lines:ROMANCE_SHINONOME.maron.moods.normal.slice(0,3)},yui:{name:ROMANCE_STATION.yui.profile.name,note:`${ROMANCE_STATION.yui.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_STATION.yui.profile.name}。${ROMANCE_STATION.yui.profile.personality}。`,lines:ROMANCE_STATION.yui.moods.normal.slice(0,3)},shizuku:{name:ROMANCE_SCHOOL.shizuku.profile.name,note:`${ROMANCE_SCHOOL.shizuku.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_SCHOOL.shizuku.profile.name}。${ROMANCE_SCHOOL.shizuku.profile.personality}。`,lines:ROMANCE_SCHOOL.shizuku.moods.normal.slice(0,3)},suiran:{name:ROMANCE_OLDCAFE.suiran.profile.name,note:`${ROMANCE_OLDCAFE.suiran.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_OLDCAFE.suiran.profile.name}。${ROMANCE_OLDCAFE.suiran.profile.personality}。`,lines:ROMANCE_OLDCAFE.suiran.moods.normal.slice(0,3)},kyoko:{name:ROMANCE_SCHOOL.kyoko.profile.name,note:`${ROMANCE_SCHOOL.kyoko.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_SCHOOL.kyoko.profile.name}。${ROMANCE_SCHOOL.kyoko.profile.personality}。`,lines:ROMANCE_SCHOOL.kyoko.moods.normal.slice(0,3)},cocoa:{name:ROMANCE_OLDCAFE.cocoa.profile.name,note:`${ROMANCE_OLDCAFE.cocoa.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_OLDCAFE.cocoa.profile.name}。${ROMANCE_OLDCAFE.cocoa.profile.personality}。`,lines:ROMANCE_OLDCAFE.cocoa.moods.normal.slice(0,3)},mai:{name:ROMANCE_SEASIDE.mai.profile.name,note:`${ROMANCE_SEASIDE.mai.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_SEASIDE.mai.profile.name}。${ROMANCE_SEASIDE.mai.profile.personality}。`,lines:ROMANCE_SEASIDE.mai.moods.normal.slice(0,3)},luna:{name:ROMANCE_STATION.luna.profile.name,note:`${ROMANCE_STATION.luna.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_STATION.luna.profile.name}。${ROMANCE_STATION.luna.profile.personality}。`,lines:ROMANCE_STATION.luna.moods.normal.slice(0,3)},makoto:{name:ROMANCE_SCHOOL.makoto.profile.name,note:`${ROMANCE_SCHOOL.makoto.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_SCHOOL.makoto.profile.name}。${ROMANCE_SCHOOL.makoto.profile.personality}。`,lines:ROMANCE_SCHOOL.makoto.moods.normal.slice(0,3)},fumika:{name:ROMANCE_SCHOOL.fumika.profile.name,note:`${ROMANCE_SCHOOL.fumika.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_SCHOOL.fumika.profile.name}。${ROMANCE_SCHOOL.fumika.profile.personality}。`,lines:ROMANCE_SCHOOL.fumika.moods.normal.slice(0,3)},ena:{name:ROMANCE_SEASIDE.ena.profile.name,note:`${ROMANCE_SEASIDE.ena.profile.occupation}／正式ヒロイン`,intro:`${ROMANCE_SEASIDE.ena.profile.name}。${ROMANCE_SEASIDE.ena.profile.personality}。`,lines:ROMANCE_SEASIDE.ena.moods.normal.slice(0,3)},akane:{name:'藤崎 朱音',note:'市役所・防災／避難支援担当',intro:'困っている人がいたら、私が守るよ！',lines:['お疲れさま！ 今日も一緒に頑張ろう！','いざというときこそ笑顔だよ。私がついてる！','みんなが安心できる街にしたいんだ。']},reina:{name:'黒瀬 玲奈',note:'宵星相談室・現場調査スタッフ',intro:'静かに見えても、負けるつもりはありません。現場は私が切り開きます。',lines:['現場の違和感、ちゃんと拾っていきます。','大丈夫です。まだ、ここから巻き返せます。','一歩ずつでも、結果で見せます。']},aoi:{name:'瀬名 葵',note:'宵星相談室・正式スタッフ',intro:'小さな変化にも、きちんと気づいていたいんです。',lines:['疲れていませんか？　少し休憩しましょう。','無理はしないでくださいね。私も一緒に考えます。','できることから、一つずつ進めましょう。']},chinatsu:{name:'篠原 千夏',note:'街の外部協力者',intro:'困ったときは頼って。ひとりで抱え込まなくていいからね。',lines:['お疲れ！ 今日も一日、よく頑張ったね。','気になることがあったら話してよ。力になるから。','大丈夫。みんなで力を合わせれば、きっと何とかなるよ！']},nagi:{name:'白峰 凪',note:'謎の外部協力者',intro:'……必要なら、力を貸す。理由は聞かないで。',lines:['……何か用？　必要なら話して。','異変の痕跡は……まだ消えていない。','あなたがいると、少しだけ静かになれる。']},momoka:{name:'桜井 ももか',note:'商店街の協力者',intro:'街のお困りごとは、いっしょに頑張ろう！',lines:['ねえ、今日の予定は？ 私も手伝うよ。','この街、楽しいことがいっぱいあるよね。','いつか一緒に、のんびりお散歩しようね。']},milku:{name:'白石 みるく',note:'カフェ勤務・外部協力者',intro:'お疲れさまです。温かい飲み物はいかがですか？',lines:['おかえりなさい。今日はどんな一日でしたか？','力になれることがあったら、言ってくださいね。','少しだけ、ふたりで休憩しませんか？']}};
// Ver.0.13.0.0 — only these four previously provisional identities become named heroines.
for(const id of ['hiyori','koyori','kirari','maron']){
 const p=ROMANCE_SHINONOME[id].profile;
 PEOPLE[id]={...PEOPLE[id],name:p.name,note:`${p.occupation}／恋愛対象（正式登録）`,intro:`${p.name}。${p.personality}。`,lines:ROMANCE_SHINONOME[id].moods.normal.slice(0,3)};
}
// Ver.0.14.0.0 — only these four older visual candidates become named heroines.
for(const id of ['suiran','cocoa','ageha','lilith']){
 const p=ROMANCE_OLDCAFE[id].profile;
 PEOPLE[id]={...PEOPLE[id],name:p.name,note:`${p.occupation}／恋愛対象（正式登録）`,intro:`${p.name}。${p.personality}。`,lines:ROMANCE_OLDCAFE[id].moods.normal.slice(0,3)};
}
// Ver.0.17.0.0 — six station-front candidates become named heroines; preserve their canonical art.
for(const id of ['yui','riko','koharu','luna','mio','jun']){
 const p=ROMANCE_STATION[id].profile;
 PEOPLE[id]={...PEOPLE[id],name:p.name,note:`${p.occupation}／恋愛対象（正式登録）`,intro:`${p.name}。${p.personality}。`,lines:ROMANCE_STATION[id].moods.normal.slice(0,3)};
}
// Ver.0.18.0.0 five newly named heroines, original candidate portrait files untouched.
for(const id of ['fumika','kyoko','makoto','shino','shizuku']){
 const p=ROMANCE_SCHOOL[id].profile;
 PEOPLE[id]={...PEOPLE[id],name:p.name,note:`${p.occupation}／正式ヒロイン`,intro:`${p.name}。${p.personality}`,lines:ROMANCE_SCHOOL[id].moods.normal.slice(0,3)};
}
// v0.19 seaside cast, original images and existing character records remain unchanged.
for(const id of ['ena','mai','shio','marin']){
 const p=ROMANCE_SEASIDE[id].profile;
 PEOPLE[id]={...PEOPLE[id],name:p.name,note:`${p.occupation}／正式ヒロイン`,intro:`${p.name}。${p.personality}`,lines:ROMANCE_SEASIDE[id].moods.normal.slice(0,3)};
}
// Ver.0.20.0.0 — the last two Chapter 1 heroines retain their source portraits.
for(const id of ['noel','yume']){
 const p=ROMANCE_LIGHTHOUSE[id].profile;
 PEOPLE[id]={...PEOPLE[id],name:p.name,note:`${p.occupation}／正式ヒロイン`,intro:`${p.name}。${p.personality}`,lines:ROMANCE_LIGHTHOUSE[id].moods.normal.slice(0,3)};
}
// All four rarities share role-based base stat tables; rarity never modifies combat power.
const ROLES={attacker:{name:'アタッカー',hp:125,atk:19,def:3,rate:1.25},tank:{name:'タンク',hp:225,atk:9,def:8,rate:1.45},healer:{name:'ヒーラー',hp:148,atk:9,def:5,rate:1.65},support:{name:'サポーター',hp:165,atk:11,def:5,rate:1.45}};
// Chapter 2 first-half heroines. Never overwrite trial IDs, which are preserved for existing saves.
for(const id of ['tsubaki','erika']){
 const p=ROMANCE_CHAPTER2[id].profile;
 PEOPLE[id]={...PEOPLE[id],name:p.name,note:`${p.occupation}／恋愛対象（正式登録）`,intro:`${p.name}。${p.personality}。`,lines:ROMANCE_CHAPTER2[id].moods.normal.slice(0,3)};
}
// The first-half heroine registry remains unchanged; new heroines have separate identities from preserved trial units.
for(const id of ['kaname','kaede']){const p=ROMANCE_CHAPTER2_LATE[id].profile;PEOPLE[id]={...PEOPLE[id],name:p.name,note:`${p.occupation}／正式ヒロイン`,intro:`${p.name}。${p.personality}。`,lines:ROMANCE_CHAPTER2_LATE[id].moods.normal.slice(0,3)}}
// v0.27: preregistered, unrevealed Chapter 3 heroines (no encounter event in this version).
let v027GameReady=false;
for(const id of NEW_HERO_IDS_V027){const h=ROMANCE_V027[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／正式ヒロイン（第3章で出会い）`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V027[id]};}
for(const [id,flame] of Object.entries(TOMOSHIBI_V027)){if(PEOPLE[id])PEOPLE[id].tomoshibi=flame;}
// v0.28: Chapter 4 candidates remain unrevealed until a future story sets chapter4Met.
for(const id of NEW_HERO_IDS_V028){const h=ROMANCE_V028[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／正式ヒロイン（第4章で出会い）`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V028[id]};}
// v0.42.0.0: 第6〜7章・第1部クリア後のヒロイン
for(const id of NEW_HERO_IDS_V0420){const h=ROMANCE_V0420[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／正式ヒロイン`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0420[id]};}
// v0.50: additional roster only. Existing PEOPLE entries remain intact.
for(const id of NEW_HERO_IDS_V0500){const h=ROMANCE_V0500[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／正式ヒロイン（仮レアリティ）`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0500[id]};}
for(const id of NEW_HERO_IDS_V0690){const h=ROMANCE_V0690[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／新ヒロイン`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0690[id]||TOMOSHIBI_V0692[id]};}
for(const id of NEW_HERO_IDS_V0692){const h=ROMANCE_V0692[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／新ヒロイン`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0692[id]};}
for(const id of NEW_HERO_IDS_V0750){const h=ROMANCE_V0750[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／新ヒロイン`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0750[id]};}
for(const id of NEW_HERO_IDS_V0760){const h=ROMANCE_V0760[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／新ヒロイン`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0760[id]};}
for(const id of NEW_HERO_IDS_V0780){const h=ROMANCE_V0780[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／新ヒロイン`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0780[id]};}
// Approved characters: dialogue and bonds only, no units or gacha changes.
for(const id of NEW_HERO_IDS_V0810){const h=ROMANCE_V0810[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流対象`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0810[id]};}
for(const id of NEW_HERO_IDS_V0830){const h=ROMANCE_V0830[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流対象`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0830[id]};}
for(const id of NEW_HERO_IDS_V0840){const h=ROMANCE_V0840[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流対象`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0840[id]};}
for(const id of NEW_HERO_IDS_V0850){const h=ROMANCE_V0850[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流対象`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0850[id]};}
for(const id of NEW_HERO_IDS_V0860){const h=ROMANCE_V0860[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流対象`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0860[id]};}
for(const id of NEW_HERO_IDS_V0870){const h=ROMANCE_V0870[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流対象`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0870[id]};}
for(const id of NEW_HERO_IDS_V0880){const h=ROMANCE_V0880[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流対象`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0880[id]};}
for(const id of NEW_HERO_IDS_V0890){const h=ROMANCE_V0890[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流対象`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0890[id]};}
for(const id of NEW_HERO_IDS_V0900){const h=ROMANCE_V0900[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流対象`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0900[id]};}
for(const id of NEW_HERO_IDS_V0910){const h=ROMANCE_V0910[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流対象`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0910[id]||TOMOSHIBI_V0920[id]};}
for(const id of NEW_HERO_IDS_V0920){const h=ROMANCE_V0920[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流対象`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0920[id]};}
for(const id of NEW_HERO_IDS_V0930){const h=ROMANCE_V0930[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流・Rユニット登録済み`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0930[id]};}
for(const id of NEW_HERO_IDS_V0940){const h=ROMANCE_V0940[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流・Rユニット登録済み`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0940[id]};}
for(const id of NEW_HERO_IDS_V0950){const h=ROMANCE_V0950[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流・Rユニット登録済み`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0950[id]};}
for(const id of NEW_HERO_IDS_V0970){const h=ROMANCE_V0970[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流・Rユニット登録済み`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0970[id]};}
for(const id of NEW_HERO_IDS_V1080){const h=ROMANCE_V1080[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流・Rユニット登録済み`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V1080[id]};}
for(const id of NEW_HERO_IDS_V1090){const h=ROMANCE_V1090[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流・Rユニット登録済み`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V1090[id]};}
for(const id of NEW_HERO_IDS_V1100){const h=ROMANCE_V1100[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流・Rユニット登録済み`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V1100[id]};}
for(const id of NEW_HERO_IDS_V1110){const h=ROMANCE_V1110[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流・Rユニット登録済み`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V1110[id]};}
for(const id of NEW_HERO_IDS_V1120){const h=ROMANCE_V1120[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流・Rユニット登録済み`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V1120[id]};}
for(const id of NEW_HERO_IDS_V0960){const h=ROMANCE_V0960[id],p=h.profile;PEOPLE[id]={name:p.name,note:`${p.occupation}／交流・Rユニット登録済み`,intro:`${p.name}。${p.personality}。`,lines:h.moods.normal.slice(0,3),tomoshibi:TOMOSHIBI_V0960[id]};}
// Unrevealed identities are not available for recruitment or interaction until a future chapter explicitly marks chapter3Met[id].
function isV027HeroRevealed(id,save=S){return !!save?.chapter3Met?.[id];}
function isV028HeroRevealed(id,save=S){return save?.chapter4Met?.[id]===true;}
const UNITS=[
{id:'koharu_trial',person:'koharu',title:'採用画像試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'lilith_trial',person:'lilith',title:'採用画像試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'shio_trial',person:'shio',title:'採用画像試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'kaname_trial',person:'kaname',title:'採用画像試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'koyori_trial',person:'koyori',title:'採用画像試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'marin_trial',person:'marin',title:'採用画像試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'erika_trial',person:'erika',title:'採用画像試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'tsubaki_trial',person:'tsubaki',title:'採用画像試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'kaede_trial',person:'kaede',title:'採用画像試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'yui_trial',person:'yui',title:'イラスト先行登録',rarity:'R',role:'healer',color:'#b48c7e',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'shizuku_trial',person:'shizuku',title:'イラスト先行登録',rarity:'SR',role:'attacker',color:'#a973bb',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'suiran_trial',person:'suiran',title:'イラスト先行登録',rarity:'R',role:'support',color:'#bbc3d7',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'kyoko_trial',person:'kyoko',title:'イラスト先行登録',rarity:'SR',role:'tank',color:'#c9a269',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'cocoa_trial',person:'cocoa',title:'イラスト先行登録',rarity:'SR',role:'healer',color:'#8ca3db',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'mai_trial',person:'mai',title:'イラスト先行登録',rarity:'SSR',role:'attacker',color:'#a48bd1',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'luna_trial',person:'luna',title:'イラスト先行登録',rarity:'SR',role:'support',color:'#ae7cd0',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'makoto_trial',person:'makoto',title:'イラスト先行登録',rarity:'R',role:'tank',color:'#7c9db0',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'fumika_trial',person:'fumika',title:'イラスト先行登録',rarity:'SSR',role:'support',color:'#dfb482',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'ena_trial',person:'ena',title:'イラスト先行登録',rarity:'UR',role:'attacker',color:'#65b9a3',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'riko_trial',person:'riko',title:'新規イラスト試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'noel_trial',person:'noel',title:'新規イラスト試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'mio_trial',person:'mio',title:'新規イラスト試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'jun_trial',person:'jun',title:'新規イラスト試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'yume_trial',person:'yume',title:'新規イラスト試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'shino_trial',person:'shino',title:'新規イラスト試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'hiyori_trial',person:'hiyori',title:'新規イラスト試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'ageha_trial',person:'ageha',title:'新規イラスト試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'kirari_trial',person:'kirari',title:'新規イラスト試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},
{id:'maron_trial',person:'maron',title:'新規イラスト試遊',rarity:'R',role:'support',color:'#8c96b8',s:['仮スキルⅠ','仮スキルⅡ']},

{id:'momoka_daily',person:'momoka',title:'いつもの一日',rarity:'R',role:'attacker',color:'#fbabc6',s:['元気な一撃','みんな、がんばろ！']},
{id:'momoka_work',person:'momoka',title:'相談室のお手伝い',rarity:'SR',role:'support',color:'#d1a7f9',s:['元気をお届け','ちょっと待って！']},
{id:'momoka_sky',person:'momoka',title:'青空の約束',rarity:'SSR',role:'healer',color:'#7dcef1',s:['応急サポート','大丈夫だよ！']},
{id:'momoka_star',person:'momoka',title:'星灯のきらめき',rarity:'UR',role:'tank',color:'#ffd18c',s:['笑顔のバリア','ここは任せて！']},
{id:'milku_daily',person:'milku',title:'カフェのひととき',rarity:'R',role:'support',color:'#f6a1bb',s:['お飲み物です','ひとやすみ']},
{id:'milku_work',person:'milku',title:'いつもの帰り道',rarity:'SR',role:'healer',color:'#b5ddfb',s:['お手当てします','みんなの笑顔']},
{id:'milku_sky',person:'milku',title:'午後のティータイム',rarity:'SSR',role:'tank',color:'#daa3fb',s:['お守りします','ご心配なく']},
{id:'milku_star',person:'milku',title:'大切な約束',rarity:'UR',role:'attacker',color:'#f7c57b',s:['凛とした一撃','心を込めて']},
 {id:'nagi_dusk',person:'nagi',title:'紅の境界',rarity:'R',role:'support',color:'#cd657b',s:['星灯の結界','紅糸の封縛']},
 {id:'chinatsu_daily',person:'chinatsu',title:'街角の頼れる味方',rarity:'R',role:'support',color:'#b692dd',s:['みんな、ついてきて！','ここは任せて！']},
 {id:'aoi_daily',person:'aoi',title:'相談室のやすらぎ',rarity:'R',role:'healer',color:'#78c9b5',s:['やすらぎの灯','みんなの手当て']},
 {id:'akane_daily',person:'akane',title:'街を守るオレンジの盾',rarity:'R',role:'tank',color:'#ff964a',s:['守りのフィールド','みんなの前へ！']},
 {id:'reina_daily',person:'reina',title:'静かな闘志',rarity:'R',role:'attacker',color:'#7f93d8',s:['影踏みの一閃','現場制圧ライン']},
 {id:"hiyori_daily",person:"hiyori",title:"パティスリー桃瀬の日常",rarity:"R",role:"healer",color:"#e9a4b7",s:["焼きたてのひと息", "試作ケーキの差し入れ"]},
 {id:"koyori_daily",person:"koyori",title:"看板娘の寄り道",rarity:"R",role:"attacker",color:"#e5a1ba",s:["シャッターチャンス", "笑顔の連続ショット"]},
 {id:"kirari_daily",person:"kirari",title:"商店街PR大使",rarity:"R",role:"tank",color:"#e8c25e",s:["全力応援ガード", "最後まで走りきる！"]},
 {id:"maron_daily",person:"maron",title:"花言葉の贈りもの",rarity:"R",role:"healer",color:"#c28da9",s:["朝露の花びら", "やさしい花束"]},
 {id:"suiran_daily",person:"suiran",title:"翠月の茶房",rarity:"R",role:"support",color:"#81ada5",s:["翠月の茶香", "茶葉の示す隙"]},
 {id:"cocoa_daily",person:"cocoa",title:"星屑亭の素顔",rarity:"R",role:"attacker",color:"#8da3db",s:["営業スマイルの一手", "本気の接客コンボ"]},
 {id:"ageha_daily",person:"ageha",title:"夜色ネイル",rarity:"R",role:"attacker",color:"#b07caa",s:["見抜く視線", "夜色のフィニッシュ"]},
 {id:"lilith_daily",person:"lilith",title:"黒薔薇館のリボン",rarity:"R",role:"tank",color:"#71618e",s:["黒薔薇の守護", "リボンの結界"]},
 {id:"yui_daily",person:"yui",title:"書店員のしおり",rarity:"R",role:"support",color:"#b19b8b",s:["しおりを挟んで","ちゃんと聞いてます?"]},
 {id:"riko_daily",person:"riko",title:"恋バナ相談室",rarity:"R",role:"support",color:"#bc8da9",s:["それ、似合ってる!","恋バナタイム"]},
 {id:"koharu_daily",person:"koharu",title:"朝のフロント",rarity:"R",role:"healer",color:"#95a7b8",s:["おもてなしの心","お部屋のご用意"]},
 {id:"luna_daily",person:"luna",title:"地下から届く歌",rarity:"R",role:"attacker",color:"#8c71b6",s:["夜明けのシャウト","アンコール"]},
 {id:"mio_daily",person:"mio",title:"画面の向こうから",rarity:"R",role:"attacker",color:"#659fb4",s:["配信開始!","コメント弾幕"]},
 {id:"jun_daily",person:"jun",title:"夜明けの配達便",rarity:"R",role:"tank",color:"#78ae96",s:["割り込みブロック","エンジン全開"]},
 {id:"shizuku_daily",person:"shizuku",title:"レンズを下ろす日",rarity:"R",role:"support",color:"#8bafd0",s:["フラッシュ撮影","ベストショット"]},
 {id:"shino_daily",person:"shino",title:"借りは必ず返す",rarity:"R",role:"attacker",color:"#6f6a87",s:["脆弱性スキャン","総当たり"]},
 {id:"makoto_daily",person:"makoto",title:"数字の向こうの守り",rarity:"R",role:"tank",color:"#7f9aa8",s:["書類の壁","窓口はこちら"]},
 {id:"kyoko_daily",person:"kyoko",title:"取材の向こう側",rarity:"R",role:"attacker",color:"#bf8666",s:["スクープ激写","号外だ!"]},
 {id:"fumika_daily",person:"fumika",title:"記録の余白",rarity:"R",role:"healer",color:"#c6a17e",s:["やさしい読み聞かせ","物語の続き"]},
 {id:"rico_show",person:"ena",title:"一人の観客へ",rarity:"R",role:"attacker",color:"#eaa770",s:["ショータイム","フィナーレの花火"]},
 {id:"mai_wind",person:"mai",title:"旅の風の行方",rarity:"R",role:"support",color:"#a887c8",s:["風の舞","幻惑のステップ"]},
 {id:"shio_pool",person:"shio",title:"新しいスタート",rarity:"R",role:"tank",color:"#65a7db",s:["水しぶきガード","プールサイドの盾"]},
 {id:"shio_daily",person:"shio",title:"いつもの汐",rarity:"R",role:"tank",color:"#65a7db",s:["先輩、任せてください！","みんなの前に立ちます！"]},
 {id:"marine_cafe",person:"marin",title:"海辺の本音",rarity:"R",role:"healer",color:"#e8af65",s:["特製トロピカルドリンク","ひと休みしてきな"]},
 {id:'noel_daily',person:'noel',title:'今を選ぶ白い星',rarity:'R',role:'support',color:'#adc7df',s:['白い星の祈り','流れ星']},
 {id:'yume_tomorrow',person:'yume',title:'今を歩く灯',rarity:'R',role:'healer',color:'#c8a7bb',s:['眠りの灯','夢の続き']},
 {id:'tsubaki_daily',person:'tsubaki',title:'伝承を追う足音',rarity:'R',role:'attacker',color:'#b87183',s:['突撃調査','諦めない一歩']},
 {id:'erika_daily',person:'erika',title:'仮面の向こうの素顔',rarity:'R',role:'support',color:'#b69bbf',s:['仮面の取引','とっておきの一杯']},
 {id:'kaname_daily',person:'kaname',title:'夜明けに残る約束',rarity:'R',role:'attacker',color:'#80638f',s:['紫電の一閃','八年分の刃']},
 {id:'kaede_daily',person:'kaede',title:'帰り道のしおり',rarity:'R',role:'healer',color:'#b16d81',s:['刺繍の守り','ほどけない糸']},
 // v0.35.0.0: R廃止に伴い、第2章の3人にSRユニットを追加（Rの役割・技名を引き継ぐ）
 {id:'tsubaki_work',person:'tsubaki',title:'伝承を追う足音',rarity:'R',role:'attacker',color:'#b87183',s:['突撃調査','諦めない一歩']},
 {id:'erika_work',person:'erika',title:'仮面の向こうの素顔',rarity:'R',role:'support',color:'#b69bbf',s:['仮面の取引','とっておきの一杯']},
 {id:'kaede_work',person:'kaede',title:'帰り道のしおり',rarity:'R',role:'healer',color:'#b16d81',s:['刺繍の守り','ほどけない糸']}
];
// Additional outfits remain separate units; original 42 designs are untouched.
UNITS.push(...NEW_UNIT_ROSTER_V026,...NEW_UNIT_ROSTER_V027,...NEW_UNIT_ROSTER_V028,...NEW_UNIT_ROSTER_V0420,...NEW_UNIT_ROSTER_V0500,...NEW_UNIT_ROSTER_V0690,...NEW_UNIT_ROSTER_V0692,...NEW_UNIT_ROSTER_V0750,...NEW_UNIT_ROSTER_V0760,...NEW_UNIT_ROSTER_V0780,...NEW_UNIT_ROSTER_V0810,...NEW_UNIT_ROSTER_V0830,...NEW_UNIT_ROSTER_V0840,...NEW_UNIT_ROSTER_V0850,...NEW_UNIT_ROSTER_V0860,...NEW_UNIT_ROSTER_V0870,...NEW_UNIT_ROSTER_V0880,...NEW_UNIT_ROSTER_V0890,...NEW_UNIT_ROSTER_V0900,...NEW_UNIT_ROSTER_V0910,...NEW_UNIT_ROSTER_V0920,...NEW_UNIT_ROSTER_V0930,...NEW_UNIT_ROSTER_V0940,...NEW_UNIT_ROSTER_V0950,...NEW_UNIT_ROSTER_V0960,...NEW_UNIT_ROSTER_V0970,...NEW_UNIT_ROSTER_V1080,...NEW_UNIT_ROSTER_V1090,...NEW_UNIT_ROSTER_V1100,...NEW_UNIT_ROSTER_V1110,...NEW_UNIT_ROSTER_V1120);
// SR costume batch 1 adds only cards, never heroines.
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH1);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH2);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH3);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH4);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH5);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH6);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH7);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH8);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH9);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH10);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH11);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH12);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH13);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH14);
UNITS.push(...NEW_UNIT_ROSTER_SR_BATCH15);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH1);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH2); UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH3); UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH4); UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH5); UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH6); UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH7); UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH8);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH9);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH10);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH11);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH12);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH13);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH14);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH15);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH16);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH17);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH18);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH19);
UNITS.push(...NEW_UNIT_ROSTER_SSRUR_BATCH20PLUS);
// Approved R portraits are provided separately; retain preexisting restored R IDs in saves.
const APPROVED_R_UNIT_IDS=Object.freeze(["ageha_daily","akane_daily","anzu_daily","aoi_daily","chihiro_daily","chinatsu_daily","chiyo_daily","cocoa_daily","rico_show","erika_daily","fumika_daily","hiyori_daily","hotaru_daily","ichika_daily","jun_daily","kaede_daily","kagari_daily","kaname_daily","karen_daily","kirari_daily","koharu_daily","koyori_daily","kurumi_daily","kyoko_daily","lilith_daily","luna_daily","mai_wind","makoto_daily","marine_cafe","maron_daily","meru_daily","milku_daily","minori_daily","mio_daily","miyabi_daily","mizuki_daily","momoka_daily","nagi_dusk","natsume_daily","nazuna_daily","noel_daily","reiko_daily","reina_daily","riko_daily","ritsu_daily","saeko_daily","saki_daily","sanae_daily","sena_daily","shino_daily","shio_daily","shizuku_daily","suiran_daily","towa_daily","tsubaki_daily","yui_daily","yume_tomorrow","yuriko_daily","yuzu_daily"]);
const RESTORED_R_UNIT_IDS=new Set([...APPROVED_R_UNIT_IDS,'shio_pool',"nishizawa_shiori_work","miura_nanami_work","anzai_rin_work","takashiro_ruka_work","kudo_karin_work","kondo_momiji_work","segawa_rei_work","todo_megumi_work","onishi_ria_work","ando_rio_work","yozakura_riri_work","kurose_noa_work","fuyutsuki_haru_work","yuki_chieri_work","kisaragi_yuno_work","kajiwara_shiho_work","nogi_sarasa_work","fushimi_chigusa_work","hozuki_kuroe_work","tanabe_hinata_work","yano_sana_work","kuroda_yuki_work","futaba_hiiro_work","futaba_shiroha_work","hasebe_kairi_work","hayashi_meirei_work","ishikawa_an_work","miyoshi_amane_work","ogawa_haruhi_work","shirai_tsubasa_work","yasuhara_ito_work","yanagida_kotone_work","ninomiya_sayo_work","suzuhara_hinano_work","enomoto_sara_work","mishima_yuuka_work","yaku_homura_work","shirahama_ranran_work","karasuma_yoru_work","murasame_tsuyu_work","shirogane_yotsuha_work","momomiya_yumeka_work","nagumo_kokona_work","utsunomiya_jessica_work","shiomi_umi_work","fujimiya_suzuka_work","himekawa_maria_work","ou_meirin_work","wakabayashi_asumi_work","takagi_amu_work",...SR_BATCH1_EXISTING_R_IDS,...SR_BATCH2_EXISTING_R_IDS,...SR_BATCH3_EXISTING_R_IDS,...SR_BATCH4_EXISTING_R_IDS,...SR_BATCH5_EXISTING_R_IDS,...SR_BATCH6_EXISTING_R_IDS,...SR_BATCH7_EXISTING_R_IDS,...SR_BATCH8_EXISTING_R_IDS,...SR_BATCH9_EXISTING_R_IDS,...SR_BATCH10_EXISTING_R_IDS,...SR_BATCH11_EXISTING_R_IDS,...SR_BATCH12_EXISTING_R_IDS,...SR_BATCH13_EXISTING_R_IDS,...SR_BATCH14_EXISTING_R_IDS,...SR_BATCH15_EXISTING_R_IDS]); // Keep the previous pool outfit without newly assigned portrait.
const BYID=Object.fromEntries(UNITS.map(x=>[x.id,x]));
// Conversion remains only for excluded legacy characters, preserving their existing behavior.
const RETIRED_R_TO_SR=Object.freeze(Object.fromEntries(UNITS.filter(u=>u.rarity==='R'&&!u.id.endsWith('_trial')&&!RESTORED_R_UNIT_IDS.has(u.id)).map(u=>[u.id,(UNITS.find(v=>v.person===u.person&&v.rarity==='SR'&&!v.id.endsWith('_trial'))||{}).id]).filter(([,v])=>!!v)));
// 2026-11-16: 65 duplicated R hero unit IDs remain recognized only by old-save migration.
const RETIRED_DUPLICATE_R_TO_CANONICAL=Object.freeze({
 "aizawa_noa_work": "hinako_work",
 "amai_momo_work": "rara_work",
 "amase_kanata_work": "mikan_work",
 "arai_shiori_work": "kanon_work",
 "asagiri_rara_work": "tia_work",
 "dojima_rei_work": "kei_work",
 "endo_saori_work": "nana_work",
 "enomoto_tsugumi_work": "chitose_work",
 "fujii_kanon_work": "chako_work",
 "fujii_shizune_work": "kumano_miku_work",
 "fujimiya_shion_work": "sumika_work",
 "fujita_sui_work": "konatsu_work",
 "goto_satoko_work": "rinka_work",
 "hamasaki_nagisa_work": "manatsu_work",
 "hanasaki_rena_work": "sakura_work",
 "harada_kyoko_work": "ran_work",
 "hayase_rio_work": "maya_work",
 "higuchi_rei_work": "yuria_work",
 "himemiya_riria_work": "shieru_work",
 "hoshino_emiri_work": "mira_work",
 "ishida_yuna_work": "satsuki_work",
 "ito_ruri_work": "rion_work",
 "kato_hazuki_work": "nozomi_work",
 "katsura_yui_work": "mahiru_work",
 "kawamura_shizuku_work": "azusa_work",
 "kinoshita_ami_work": "nao_work",
 "kitahara_shiho_work": "risa_work",
 "kobayashi_iori_work": "sora_work",
 "komatsu_hinata_work": "himari_work",
 "komine_suzu_work": "kohaku_work",
 "kurosaki_kaede_work": "misaki_work",
 "maeda_akane_work": "miharu_work",
 "miyoshi_nanami_work": "kazusa_work",
 "mizuhara_mayu_work": "noriko_work",
 "momose_yumeka_work": "airi_work",
 "morimoto_yuri_work": "ichijo_maki_work",
 "morinaga_akari_work": "himeka_work",
 "morita_mitsuki_work": "chizuru_work",
 "nagasawa_mayu_work": "tsukasa_work",
 "nakajima_kazumi_work": "michiru_work",
 "nanjo_yurara_work": "mirei_work",
 "nikaido_yuki_work": "ren_work",
 "nishimura_ako_work": "yuu_work",
 "nishimura_yumi_work": "mao_work",
 "ogawa_rina_work": "rise_work",
 "okada_misaki_work": "komachi_work",
 "ono_yuina_work": "ui_work",
 "otsuki_tsubasa_work": "minami_work",
 "sakaki_yura_work": "ramu_work",
 "sasaki_sara_work": "seira_work",
 "sato_eri_work": "miki_work",
 "shimizu_kotone_work": "moe_work",
 "shirase_marika_work": "yuna_work",
 "shiratori_yuzuha_work": "nonoka_work",
 "sorano_nanase_work": "tsumugi_work",
 "takahashi_ayano_work": "ruru_work",
 "takamine_rino_work": "subaru_work",
 "takamiya_sayaka_work": "tamaki_work",
 "takamori_serika_work": "roze_work",
 "takasaka_tomoe_work": "kozue_work",
 "tanaka_mio_work": "ryo_work",
 "tsukino_moka_work": "mimi_work",
 "tsukishima_shino_work": "mikoto_work",
 "wakakusa_rinne_work": "raimu_work",
 "watanabe_mizuki_work": "kanoko_work",
 "yamada_yuri_work": "aika_work",
 "yamazaki_wakana_work": "chisato_work",
 "yoshida_sae_work": "tomoe_work",
 "yukishiro_mio_work": "lira_work"
});
// 2026-11-25: asagiri_rara was the same person as tia (duplicate registration). Her SR unit folds into tia's SR unit.
const RETIRED_DUPLICATE_SR_TO_CANONICAL=Object.freeze({"asagiri_booth":"tia_staff","riria_salon":"shieru_silver"});
const RETIRED_ALL_SAVE_MAP=Object.freeze({...RETIRED_R_TO_SR,...RETIRED_DUPLICATE_R_TO_CANONICAL,...RETIRED_DUPLICATE_SR_TO_CANONICAL});
const RETIRED_DUPLICATE_HERO_TO_CANONICAL=Object.freeze(Object.fromEntries(Object.entries(RETIRED_DUPLICATE_R_TO_CANONICAL).map(([from,to])=>[from.slice(0,-5),to.slice(0,-5)])));
const R2SR=id=>RETIRED_ALL_SAVE_MAP[id]||id;
// Ver.0.49.2.0: legacy save migration ONLY. These old concept IDs are deliberately retained
// here for backward compatibility; all live registries must use canonical IDs.
const LEGACY_CONCEPT_IDS=Object.freeze({"concept08":"yui","concept09":"shizuku","concept10":"suiran","concept11":"kyoko","concept12":"cocoa","concept13":"mai","concept14":"luna","concept15":"makoto","concept16":"fumika","concept17":"ena","concept18":"riko","concept19":"noel","concept20":"mio","concept21":"jun","concept22":"yume","concept23":"shino","concept24":"hiyori","concept25":"ageha","concept26":"kirari","concept27":"maron","concept28":"koharu","concept29":"lilith","concept30":"shio","concept31":"kaname","concept32":"koyori","concept33":"marin","concept34":"erika","concept35":"tsubaki","concept36":"kaede"});
const canonicalSaveId=s=>s.replace(/concept(?:0[8-9]|[12]\d|3[0-6])/g,id=>LEGACY_CONCEPT_IDS[id]||id);
function mergeLegacyCanonicalSaveValue(current,legacy){
  if(current===undefined||current===null)return legacy;
  if(Array.isArray(current)&&Array.isArray(legacy)){
    return Array.from({length:Math.max(current.length,legacy.length)},(_,i)=>mergeLegacyCanonicalSaveValue(current[i],legacy[i]));
  }
  if(current&&legacy&&typeof current==='object'&&typeof legacy==='object'&&!Array.isArray(current)&&!Array.isArray(legacy)){
    const merged={...legacy,...current};
    for(const k of Object.keys(legacy))if(k in current)merged[k]=mergeLegacyCanonicalSaveValue(current[k],legacy[k]);
    return merged;
  }
  if(typeof current==='boolean'&&typeof legacy==='boolean')return current||legacy;
  if(typeof current==='number'&&typeof legacy==='number')return Math.max(current,legacy);
  return current===''?legacy:current;
}
function migrateLegacyConceptSave(raw){
  const convert=value=>{
    if(typeof value==='string')return canonicalSaveId(value);
    if(Array.isArray(value))return value.map(convert);
    if(value===null||typeof value!=='object')return value;
    const result={},pairs=Object.entries(value);
    // Canonical keys take precedence. Legacy keys fill gaps, combine progress,
    // and never overwrite an existing nonempty canonical string.
    for(const [oldKey,v] of [...pairs.filter(([key])=>canonicalSaveId(key)===key),...pairs.filter(([key])=>canonicalSaveId(key)!==key)]){
      const key=canonicalSaveId(oldKey),next=convert(v);
      result[key]=Object.prototype.hasOwnProperty.call(result,key)?mergeLegacyCanonicalSaveValue(result[key],next):next;
    }
    return result;
  };
  return convert(raw);
}

const RARITIES=Object.freeze(['R','SR','SSR','UR']);
function convertRetiredRSave(raw){
 if(!raw||typeof raw!=='object'||!raw.owned||typeof raw.owned!=='object'||Array.isArray(raw.owned))return raw;
 const out={...raw},owned={};
 for(const [id,e] of Object.entries(raw.owned)){ if(!RETIRED_ALL_SAVE_MAP[id])owned[id]=e; }
 for(const [id,e] of Object.entries(raw.owned)){
  const to=RETIRED_ALL_SAVE_MAP[id]; if(!to||!e||typeof e!=='object')continue;
  const cur=owned[to],num=(v,d=0)=>Number.isFinite(+v)?+v:d;
  if(!cur){owned[to]=RETIRED_DUPLICATE_R_TO_CANONICAL[id]?{...e,lb:Math.min(7,Math.max(0,num(e.lb)))}:{...e};continue;}
  owned[to]={...cur,lv:Math.max(num(cur.lv,1),num(e.lv,1)),aff:Math.max(num(cur.aff),num(e.aff)),lb:Math.min(7,Math.max(num(cur.lb),num(e.lb))),copies:num(cur.copies)+num(e.copies)+1};
 }
 out.owned=owned;
 if(Array.isArray(raw.party)){const seen=new Set();out.party=raw.party.map(id=>typeof id==='string'?R2SR(id):id).filter(id=>{if(seen.has(id))return false;seen.add(id);return true;});}
 for(const k of ['selected','homeUnitId'])if(typeof raw[k]==='string')out[k]=R2SR(raw[k]);
 if(typeof raw.homeFavorite==='string'&&RETIRED_DUPLICATE_HERO_TO_CANONICAL[raw.homeFavorite])out.homeFavorite=RETIRED_DUPLICATE_HERO_TO_CANONICAL[raw.homeFavorite];
 return out;
}

const NEW_VISUAL_LABELS=Object.freeze({koharu:'ベージュボブ・白ドットワンピ',lilith:'黒白ツインテール',shio:'ピンクショート・青レーシング水着',kaname:'黒髪紫メッシュ・ピンクゴシック',koyori:'ピンクベージュボブ・黒ジャンパースカート',marin:'金髪・黄色水色ギンガム水着',erika:'金髪・黒服（マスクなし）',tsubaki:'黒髪ロング・赤カーデ花柄ワンピ',kaede:'長黒髪・赤カーデ花柄ドレス',riko:'黒レース長髪',noel:'ブルーフリルメイド',mio:'青黒ツートン猫耳',jun:'ネオングリーン',yume:'茶髪ウェーブ花柄',shino:'黒髪ゴシックハーネス',hiyori:'ピンクボブ',ageha:'茶髪ブラックゴス',kirari:'黄色アイドル',maron:'ピンクサイドポニー'});
const SHINONOME_HERO_IDS=Object.freeze(['hiyori','koyori','kirari','maron']);
const OLDCAFE_HERO_IDS=Object.freeze(['suiran','cocoa','ageha','lilith']);
const STATION_HERO_IDS=Object.freeze(['yui','riko','koharu','luna','mio','jun']);
const SCHOOL_HERO_IDS=Object.freeze(['fumika','kyoko']);
const OFFICE_HERO_IDS=Object.freeze(['makoto','shino','shizuku']);
const NEW_Q4_HERO_IDS=Object.freeze([...SCHOOL_HERO_IDS,...OFFICE_HERO_IDS]);
const SEASIDE_HERO_IDS=Object.freeze(['ena','mai','shio','marin']);
const LIGHTHOUSE_HERO_IDS=Object.freeze(['noel','yume']);
const CHAPTER2_FIRST_HERO_IDS=Object.freeze(['tsubaki','erika']);
const CHAPTER2_LATE_HERO_IDS=Object.freeze(['kaname','kaede']);
const CHAPTER2_ALL_HERO_IDS=Object.freeze([...CHAPTER2_FIRST_HERO_IDS,...CHAPTER2_LATE_HERO_IDS]);
const DISTRICT_HERO_IDS=Object.freeze([...SHINONOME_HERO_IDS,...OLDCAFE_HERO_IDS,...STATION_HERO_IDS,...NEW_Q4_HERO_IDS,...SEASIDE_HERO_IDS,...LIGHTHOUSE_HERO_IDS,...CHAPTER2_ALL_HERO_IDS]);
// 第2章の未解放人物。旧セーブの所持・編成を保持するためUNITS/BYIDからは削除しない。
const CHAPTER2_RESERVED_CONCEPTS=Object.freeze(['tsubaki','erika','kaname','kaede']);
const isChapter2ReservedTrial=u=>!!u&&CHAPTER2_RESERVED_CONCEPTS.includes(u.person)&&u.id.endsWith('_trial');
const VISUAL_CANDIDATES=UNITS.filter(u=>/^concept\d+_trial$/.test(u.id)&&!DISTRICT_HERO_IDS.includes(u.person)&&!isChapter2ReservedTrial(u));
function candidateDisplayArt(id){if(candidatePreviewPose==='mask'&&ART_V2.full_body_mask?.[id])return ART_V2.full_body_mask[id];if(candidatePreviewPose==='dynamic'&&ART_V2.full_body_dynamic?.[id])return ART_V2.full_body_dynamic[id];return characterArt(id)}

// v0.16 per-unit artworks: fill with paths to approved unit-specific assets in later releases.
// An unset path always falls back to the existing character art; no source image is modified.
const RARITY_ART_POLICY=Object.freeze({R:'普段の立ち絵・背景なし',SR:'衣装違いの立ち絵・背景なし',SSR:'背景つきの一枚絵',UR:'特別衣装・演出の動的構図一枚絵'});
// v0.34.47.0: ももかのSR・SSR・UR（2026-10-18合格分）を登録
const MOMOKA_UNIT_ARTWORK_V03447=Object.freeze({momoka_work:{portrait:'assets/UNIT_ART/momoka_work.webp'},momoka_sky:{scene:'assets/UNIT_ART/momoka_sky.webp'},momoka_star:{scene:'assets/UNIT_ART/momoka_star.webp'}});
// v0.35.0.0: 第2章3人のSR
const CHAPTER2_SR_ARTWORK_V035=Object.freeze({tsubaki_work:{portrait:'assets/UNIT_ART/tsubaki_work.webp'},erika_work:{portrait:'assets/UNIT_ART/erika_work.webp'},kaede_work:{portrait:'assets/UNIT_ART/kaede_work.webp'}});
// User-approved ordinary outfits: portrait only. Binary images are added separately.
const APPROVED_R_ARTWORK=Object.freeze(Object.fromEntries(APPROVED_R_UNIT_IDS.map(id=>[id,{portrait:'assets/UNIT_ART/'+id+'.webp'}])));
const UNIT_ARTWORK=Object.freeze({...NEW_UNIT_ARTWORK_V026,...NEW_UNIT_ARTWORK_V027,...NEW_UNIT_ARTWORK_V028,...NEW_UNIT_ARTWORK_V0420,...NEW_UNIT_ARTWORK_V0500,...NEW_UNIT_ARTWORK_V0690,...NEW_UNIT_ARTWORK_V0692,...NEW_UNIT_ARTWORK_V0750,...NEW_UNIT_ARTWORK_V0760,...NEW_UNIT_ARTWORK_V0780,...NEW_UNIT_ARTWORK_V0810,...NEW_UNIT_ARTWORK_V0830,...NEW_UNIT_ARTWORK_V0840,...NEW_UNIT_ARTWORK_V0850,...NEW_UNIT_ARTWORK_V0860,...NEW_UNIT_ARTWORK_V0870,...NEW_UNIT_ARTWORK_V0880,...NEW_UNIT_ARTWORK_V0890,...NEW_UNIT_ARTWORK_V0900,...NEW_UNIT_ARTWORK_V0910,...NEW_UNIT_ARTWORK_V0920,...NEW_UNIT_ARTWORK_V0930,...NEW_UNIT_ARTWORK_V0940,...NEW_UNIT_ARTWORK_V0950,...NEW_UNIT_ARTWORK_V0960,...NEW_UNIT_ARTWORK_V0970,...NEW_UNIT_ARTWORK_V1080,...NEW_UNIT_ARTWORK_V1090,...NEW_UNIT_ARTWORK_V1100,...NEW_UNIT_ARTWORK_V1110,...NEW_UNIT_ARTWORK_V1120,...NEW_UNIT_ARTWORK_SR_BATCH1,...NEW_UNIT_ARTWORK_SR_BATCH2,...NEW_UNIT_ARTWORK_SR_BATCH3,...NEW_UNIT_ARTWORK_SR_BATCH4,...NEW_UNIT_ARTWORK_SR_BATCH5,...NEW_UNIT_ARTWORK_SR_BATCH6,...NEW_UNIT_ARTWORK_SR_BATCH7,...NEW_UNIT_ARTWORK_SR_BATCH8,...NEW_UNIT_ARTWORK_SR_BATCH9,...NEW_UNIT_ARTWORK_SR_BATCH10,...NEW_UNIT_ARTWORK_SR_BATCH11,...NEW_UNIT_ARTWORK_SR_BATCH12,...NEW_UNIT_ARTWORK_SR_BATCH13,...NEW_UNIT_ARTWORK_SR_BATCH14,...NEW_UNIT_ARTWORK_SR_BATCH15,...NEW_UNIT_ARTWORK_SSRUR_BATCH1,...NEW_UNIT_ARTWORK_SSRUR_BATCH2,...NEW_UNIT_ARTWORK_SSRUR_BATCH3,...NEW_UNIT_ARTWORK_SSRUR_BATCH4,...NEW_UNIT_ARTWORK_SSRUR_BATCH5,...NEW_UNIT_ARTWORK_SSRUR_BATCH6,...NEW_UNIT_ARTWORK_SSRUR_BATCH7,...NEW_UNIT_ARTWORK_SSRUR_BATCH8,...NEW_UNIT_ARTWORK_SSRUR_BATCH9,...NEW_UNIT_ARTWORK_SSRUR_BATCH10,...NEW_UNIT_ARTWORK_SSRUR_BATCH11,...NEW_UNIT_ARTWORK_SSRUR_BATCH12,...NEW_UNIT_ARTWORK_SSRUR_BATCH13,...NEW_UNIT_ARTWORK_SSRUR_BATCH14,...NEW_UNIT_ARTWORK_SSRUR_BATCH15,...NEW_UNIT_ARTWORK_SSRUR_BATCH16,...NEW_UNIT_ARTWORK_SSRUR_BATCH17,...NEW_UNIT_ARTWORK_SSRUR_BATCH18,...NEW_UNIT_ARTWORK_SSRUR_BATCH19,...NEW_UNIT_ARTWORK_SSRUR_BATCH20PLUS,...MOMOKA_UNIT_ARTWORK_V03447,...CHAPTER2_SR_ARTWORK_V035,...APPROVED_R_ARTWORK});
// Reclassified R units always use the same person's already-approved R outfit.
const R_PORTRAITS_BY_PERSON=Object.freeze(Object.fromEntries(APPROVED_R_UNIT_IDS
 .map(id=>BYID[id]).filter(u=>u&&u.rarity==='R')
 .map(u=>[u.person,APPROVED_R_ARTWORK[u.id].portrait])));
function unitArt(u,kind='portrait'){
 const config=UNIT_ARTWORK[u.id]||{};
 if(u.rarity==='R')return R_PORTRAITS_BY_PERSON[u.person]||config.portrait||characterPortrait(u.person);
 if(kind==='scene'&&config.scene)return config.scene;
 if(u.person==='makoto')return kind==='portrait'?characterPortrait(u.person):characterArt(u.person);
 return config.portrait||(kind==='portrait'?characterPortrait(u.person):characterArt(u.person));
}
function rarityCharacterPortrait(u){
 return u&&u.rarity==='R'&&R_PORTRAITS_BY_PERSON[u.person]
  ?R_PORTRAITS_BY_PERSON[u.person]:characterPortrait(u.person);
}
// v0.34.47.0: 編成・育成・募集の小さなカード用。SSR・URは一枚絵、SR・Rは立ち絵
function unitCardArt(u){return unitHasScene(u)?unitArt(u,'scene'):unitArt(u,'portrait');}
function unitHasScene(u){return !!UNIT_ARTWORK[u.id]?.scene&&(u.rarity==='SSR'||u.rarity==='UR')}
function homeUnit(personId){
 const owned=UNITS.filter(u=>u.person===personId&&visibleUnitV026(u)&&data(u.id));
 return owned.find(u=>u.id===S.homeUnitId)||owned.find(u=>u.id===S.selected)||owned.find(u=>u.rarity==='SR')||owned[0]||null;
}
function setHomeUnit(id){const u=unit(id);if(!u||!visibleUnitV026(u)||!data(id)||u.person!==lobbySelected)return;S.homeUnitId=id;persist();render()}

const RATE=Object.freeze({R:64.999,SR:25,SSR:10,UR:0.001}); // Confirmed normal recruitment odds.
const NEW19_RATE=Object.freeze({R:84.999,SR:0,SSR:15,UR:0.001}); // Keep the same per-unit weights after the 19 work units change from SR to R.
const GACHA_CONFIG=Object.freeze({UR_PITY:100,SR_GUARANTEE_EVERY:10,ONE_COST:300,TEN_COST:3000});
// Keep the legacy normal pool byte-for-byte equivalent in membership and weighting.
// New heroines have a separate opt-in roster (provisional rarity, unchanged RATE).
const NORMAL_GACHA_POOL=Object.freeze([...UNITS.filter(u=>!NEW_HERO_IDS_V0500.includes(u.person)&&!RETIRED_R_TO_SR[u.id]&&u.id!=='shio_pool'&&!/^concept\d+_trial$/.test(u.id)&&!u.s.some(name=>name.includes('仮スキル'))&&!SR_BATCH2_UNIT_IDS.includes(u.id)&&!SR_BATCH3_UNIT_IDS.includes(u.id)&&!SR_BATCH4_UNIT_IDS.includes(u.id)&&!SR_BATCH5_UNIT_IDS.includes(u.id)&&!SR_BATCH6_UNIT_IDS.includes(u.id)&&!SR_BATCH7_UNIT_IDS.includes(u.id)&&!SR_BATCH8_UNIT_IDS.includes(u.id)&&!SR_BATCH9_UNIT_IDS.includes(u.id)&&!SR_BATCH10_UNIT_IDS.includes(u.id)&&!SR_BATCH11_UNIT_IDS.includes(u.id)&&!SR_BATCH12_UNIT_IDS.includes(u.id)&&!SR_BATCH13_UNIT_IDS.includes(u.id)&&!SR_BATCH14_UNIT_IDS.includes(u.id)&&!SR_BATCH15_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH1_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH2_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH3_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH4_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH5_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH6_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH7_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH8_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH9_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH10_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH11_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH12_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH13_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH14_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH15_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH16_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH17_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH18_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH19_UNIT_IDS.includes(u.id)&&!SSRUR_BATCH20PLUS_UNIT_IDS.includes(u.id)),...NEW_UNIT_ROSTER_SR_BATCH1,...NEW_UNIT_ROSTER_SR_BATCH2,...NEW_UNIT_ROSTER_SR_BATCH3,...NEW_UNIT_ROSTER_SR_BATCH4,...NEW_UNIT_ROSTER_SR_BATCH5,...NEW_UNIT_ROSTER_SR_BATCH6,...NEW_UNIT_ROSTER_SR_BATCH7,...NEW_UNIT_ROSTER_SR_BATCH8,...NEW_UNIT_ROSTER_SR_BATCH9,...NEW_UNIT_ROSTER_SR_BATCH10,...NEW_UNIT_ROSTER_SR_BATCH11,...NEW_UNIT_ROSTER_SR_BATCH12,...NEW_UNIT_ROSTER_SR_BATCH13,...NEW_UNIT_ROSTER_SR_BATCH14,...NEW_UNIT_ROSTER_SR_BATCH15,...NEW_UNIT_ROSTER_SSRUR_BATCH1,...NEW_UNIT_ROSTER_SSRUR_BATCH2,...NEW_UNIT_ROSTER_SSRUR_BATCH3,...NEW_UNIT_ROSTER_SSRUR_BATCH4,...NEW_UNIT_ROSTER_SSRUR_BATCH5,...NEW_UNIT_ROSTER_SSRUR_BATCH6,...NEW_UNIT_ROSTER_SSRUR_BATCH7,...NEW_UNIT_ROSTER_SSRUR_BATCH8,...NEW_UNIT_ROSTER_SSRUR_BATCH9,...NEW_UNIT_ROSTER_SSRUR_BATCH10,...NEW_UNIT_ROSTER_SSRUR_BATCH11,...NEW_UNIT_ROSTER_SSRUR_BATCH12,...NEW_UNIT_ROSTER_SSRUR_BATCH13,...NEW_UNIT_ROSTER_SSRUR_BATCH14,...NEW_UNIT_ROSTER_SSRUR_BATCH15,...NEW_UNIT_ROSTER_SSRUR_BATCH16,...NEW_UNIT_ROSTER_SSRUR_BATCH17,...NEW_UNIT_ROSTER_SSRUR_BATCH18,...NEW_UNIT_ROSTER_SSRUR_BATCH19,...NEW_UNIT_ROSTER_SSRUR_BATCH20PLUS]);
const NEW19_GACHA_POOL=Object.freeze(UNITS.filter(u=>NEW_HERO_IDS_V0500.includes(u.person)&&!SR_BATCH1_UNIT_IDS.includes(u.id)&&!SR_BATCH2_UNIT_IDS.includes(u.id)));
const DISTRICT_GACHA_IDS=Object.freeze({shinonome:SHINONOME_HERO_IDS,oldcafe:OLDCAFE_HERO_IDS,station:STATION_HERO_IDS,school_new:NEW_Q4_HERO_IDS,seaside:SEASIDE_HERO_IDS,lighthouse:LIGHTHOUSE_HERO_IDS,tsubaki:['tsubaki'],erika:['erika'],kaname:['kaname'],kaede:['kaede'],chapter3_port:['saki','yuzu','reiko','anzu','chiyo','nazuna'],chapter4_city:NEW_HERO_IDS_V028});
const PICKUP_DAYS=7, PICKUP_WEIGHT=3;
function heroineOwned(person,save=S){return Object.keys(save.owned||{}).some(id=>BYID[id]?.person===person&&(!CHAPTER2_ALL_HERO_IDS.includes(person)||!isChapter2ReservedTrial(BYID[id])))}
function kanameSRUnlocked(save=S){return !!save?.bondRead?.kaname?.[1]}
// Ver.1.09.3.10: リアル寄り画風の67人は「没データ」として非表示（データ・画像は残し、排出・図鑑・選択一覧から外す）
const HIDDEN_PERSONS_V109310=new Set(['aika','aizawa_tomomi','chinatsu','haruka','himari','hotaru','iwakiri_tsubasa','kawai_nagisa','komachi','kozue','kumagai_fuuka','makoto','maya','minori','misaki','momozawa_ayame','noriko','otowa_yuko','rion','risa','saeki_tomoka','sakuraba_rikako','sanjo_ryoko','sawada_sango','shimizu_satomi','shizuku','takamine_sayaka','takizawa_eri','tamaki','toda_izumi','tomoe','tsurumi_asahi','ueda_kana','yuasa_mayu','yui','yukari','aki','fujiwara_shouko','haruno_hana','kaori','kawaguchi_mana','kurumi','mao','miyake_marika','mizore','nao','natsume','oribe_niko','reika','rui','shimotsuki_kirara','aikawa_moko','akagi_akari','azusa','chikage','chisato','mai','mizuno_miyuki','nozomi','oikawa_shion','shiratori_kanade','suzune','tomita_natsuki','urushibara_sae','utsugi_nayu','wakaba','shinoda_mei']);
function visibleUnitV026(u,save=S){return !!u&&!HIDDEN_PERSONS_V109310.has(u.person)&&heroV0690Visible(u.person,save)&&!RETIRED_R_TO_SR[u.id]&&(!NEW_HERO_IDS_V027.includes(u.person)||isV027HeroRevealed(u.person,save))&&(!NEW_HERO_IDS_V028.includes(u.person)||isV028HeroRevealed(u.person,save))&&(!NEW_HERO_IDS_V0420.includes(u.person)||isV0420Revealed(u.person,save))&&isV0420Revealed(u.id,save)&&!RETIRED_GACHA_UNITS.has(u.id)&&(!NEW_HERO_IDS_V0500.includes(u.person)||isV0500Revealed(u.person,save))&&(!NEW_HERO_IDS_V0870.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0880.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0890.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0900.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0910.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0920.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0930.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0940.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0950.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0960.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0970.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V1080.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V1090.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V1100.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V1110.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V1120.includes(u.person)||heroineStoryRevealed(u.person,save))}
function recruitEligibleUnit(u,save=S){return visibleUnitV026(u,save)&&storyAppearanceOk(u.person,save)&&(!NEW_HERO_IDS_V0810.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0830.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0840.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0850.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0860.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0880.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0890.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0900.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0910.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0920.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0930.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0940.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0950.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0960.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V0970.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V1080.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V1090.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V1100.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V1110.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V1120.includes(u.person)||heroineStoryRevealed(u.person,save))&&(!NEW_HERO_IDS_V027.includes(u.person)||isV027HeroRevealed(u.person,save))&&(u.person!=='nagi'||!!save.quests?.q6?.complete)&&(!DISTRICT_HERO_IDS.includes(u.person)||(SHINONOME_HERO_IDS.includes(u.person)?personMet(save,u.person):OLDCAFE_HERO_IDS.includes(u.person)?personMet(save,u.person):STATION_HERO_IDS.includes(u.person)?personMet(save,u.person):SCHOOL_HERO_IDS.includes(u.person)?personMet(save,u.person):OFFICE_HERO_IDS.includes(u.person)?personMet(save,u.person):SEASIDE_HERO_IDS.includes(u.person)?personMet(save,u.person):CHAPTER2_ALL_HERO_IDS.includes(u.person)?(u.person==='tsubaki'?!!save.tsubakiMet:u.person==='erika'?!!save.erikaMet:u.person==='kaname'?!!save.kanameMet:!!save.kaedeMet):!!save.lighthouseMet))}
const STORY_UNAPPEARED_149=new Set(['ageha','aikawa_moko','airi','aizawa_tomomi','akagi_akari','ando_rio','arisa','asuka','ayane','ayu','chako','chizuru','cocoa','emiri','enomoto_sara','fujimiya_suzuka','fujiwara_shouko','fushimi_chigusa','futaba_hiiro','futaba_shiroha','fuyutsuki_haru','hasebe_kairi','hayakawa_aoba','hayashi_meirei','himari','himekawa_maria','hinako','honjo_iroha','hoshimiya_nemu','hozuki_kuroe','ichijo_maki','ishikawa_an','iwakiri_tsubasa','jun','kajiwara_shiho','kanna','kanoko','karasuma_yoru','kasumi','kawai_nagisa','kei','kirari','kisaragi_yuno','kohaku','koharu','komachi','komiya_anna','konatsu','kondo_momiji','koyori','kozue','kumagai_fuuka','kumano_miku','kuroda_yuki','kuromiya_sera','kurose_noa','lira','mahiru','maya','michiru','miharu','miki','minase_ririka','mio','mirei','mishima_yuuka','miura_nanami','miyake_marika','miyoshi_amane','mizore','moe','momomiya_yumeka','momozawa_ayame','murasame_tsuyu','nagumo_kokona','nana','nao','natsukawa_yu','nekomiya_rara','ninomiya_sayo','nishizawa_shiori','nodoka','nogi_sarasa','nozomi','ogawa_haruhi','oikawa_shion','onishi_ria','oribe_niko','otowa_yuko','ou_meirin','ramu','ribon','riko','rion','rise','roze','ruru','ryo','saeki_tomoka','sakakibara_kaho','sakuraba_rikako','sanjo_ryoko','sawada_sango','shieru','shimizu_satomi','shimotsuki_kirara','shio','shiomi_umi','shirahama_ranran','shirai_tsubasa','shiratori_kanade','shirogane_yotsuha','shizuku','sora','subaru','suzuhara_hinano','suzumiya_mia','takagi_amu','takamine_sayaka','takashiro_ruka','takizawa_eri','tanabe_hinata','tia','todo_megumi','tomita_natsuki','tsukasa','tsumugi','tsurumi_asahi','urushibara_sae','utsugi_nayu','utsunomiya_jessica','wakabayashi_asumi','yaku_homura','yanagida_kotone','yano_sana','yasuhara_ito','yozakura_riri','yuasa_mayu','yui','yuki_chieri','yuna','yura','yuria']); // 項目51: 本編（CHAPTER_STORIES）に台詞がない人物

const RETIRED_GACHA_UNITS=new Set(['aoi_dark_star']); // 物語改変: 黒い灯の葵は新規排出しない（既存所持はそのまま使える）
/* Ver.1.09.4.1: 第3章のアステリズムの4人は、物語で恭也のもとを離れた依頼のあとに募集へ出る。 */
const STORY_RELEASE_V1094=Object.freeze({shirai_tsubasa:'q956',suzuhara_hinano:'q957',miyoshi_amane:'q962',yanagida_kotone:'q964'});
function storyAppearedPerson(pid,save=S){const rel=STORY_RELEASE_V1094[pid];if(rel)return !!save?.quests?.[rel]?.complete;return !STORY_UNAPPEARED_149.has(pid)}
function availableNormalPool(save=S){return (gachaMode==='new19'?NEW19_GACHA_POOL:NORMAL_GACHA_POOL).filter(u=>recruitEligibleUnit(u,save)&&storyAppearedPerson(u.person,save))}
function pickupActive(group,save=S){const start=save.pickupStartDay?.[group];return !!(DISTRICT_GACHA_IDS[group]&&Number.isSafeInteger(start)&&start>=1&&save.love?.day>=start&&save.love.day<start+PICKUP_DAYS)}
function activePickupId(save=S){return ['chapter4_city','chapter3_port','kaede','kaname','erika','tsubaki','lighthouse','seaside','school_new','station','oldcafe','shinonome'].find(group=>pickupActive(group,save))||'normal'}
function pickupUnitWeight(u,group){return group!=='normal'&&pickupActive(group)&&DISTRICT_GACHA_IDS[group]?.includes(u.person)?PICKUP_WEIGHT:1}
function setGachaMode(mode){gachaMode='normal';render()} // Ver.1.09.3.19: 募集は通常募集のみ（バナー切替は廃止）
function ticketEligibleUnits(save=S){return NORMAL_GACHA_POOL.filter(u=>recruitEligibleUnit(u,save)&&storyAppearedPerson(u.person,save)).filter(u=>u.rarity==='SSR'&&HERO_IDS.includes(u.person))}
function grantTicketHero(id){if((S.heroSelectTickets||0)<1)return toast('選択チケットがありません');const choices=ticketEligibleUnits(),u=choices.find(x=>x.id===id);if(!u)return toast('出会ったヒロインのSSRカードから選んでください');if(S.owned[u.id]){S.owned[u.id].copies=(S.owned[u.id].copies||0)+1}else{S.owned[u.id]={lv:1,aff:heroAff(u.person),lb:0,copies:0}}S.heroSelectTickets--;S.selected=u.id;persist();render();toast(`${PEOPLE[u.person].name}が仲間になりました。交流が解放されました`)}
function pickupStarted(group){if(!DISTRICT_GACHA_IDS[group])return;S.pickupStartDay[group]=S.love.day} // Ver.1.09.3.19: 開始日は記録のみ（募集モードは通常に固定）

function rollNormalGachaRarity(rand=Math.random()){
 const nextPity=(S.gachaPity||0)+1,nextSR=(S.gachaSrStreak||0)+1;
 const rates=gachaMode==='new19'?NEW19_RATE:RATE;
 const chanceR=rates.R||0,value=rand*100;
 let rar=value<chanceR?'R':value<chanceR+rates.SR?'SR':value<chanceR+rates.SR+rates.SSR?'SSR':'UR';
 if(rar==='R'&&rates.SR>0&&nextSR>=GACHA_CONFIG.SR_GUARANTEE_EVERY)rar='SR';
 S.gachaPity=rar==='UR'?0:nextPity;
 if(rates.SR>0)S.gachaSrStreak=rar==='R'?nextSR:0;
 return rar;
}
function drawNormalGachaUnit(rand=Math.random()){
 const rarity=rollNormalGachaRarity(rand);let pool=availableNormalPool().filter(u=>u.rarity===rarity);
 if(!pool.length)pool=availableNormalPool();
 if(!pool.length)throw new Error('通常募集対象がありません');
 const group=gachaMode==='normal'||pickupActive(gachaMode)?gachaMode:'normal';
 const weighted=pool.map(u=>({unit:u,weight:pickupUnitWeight(u,group)}));
 let mark=Math.random()*weighted.reduce((sum,item)=>sum+item.weight,0);
 for(const item of weighted){mark-=item.weight;if(mark<0)return item.unit;}
 return weighted[weighted.length-1].unit;
}
// 気づき6番: 周回ダンジョン（育成専用）。chapter:999 でクエストマップには出ない。解放は requires で制御する。
const DUNGEON_QUESTS_V1=[
{id:'dungeon_exp_1',name:'経験値ダンジョン・初級',location:'相談室・訓練空間',lead:'星灯の訓練空間に残響を再現した、育成専用の模擬現場です。',clues:['訓練用の残響反応を確認した。','星灯で訓練空間の安全を確認した。'],report:'訓練を終え、編成メンバーが経験を積みました。',reward:0,enemy:'経験の残響',waves:3,chapter:999,requires:['q2'],baseHp:84,baseAtk:10},
{id:'dungeon_exp_2',name:'経験値ダンジョン・中級',location:'相談室・訓練空間',lead:'星灯の訓練空間に残響を再現した、育成専用の模擬現場です。',clues:['訓練用の残響反応を確認した。','星灯で訓練空間の安全を確認した。'],report:'訓練を終え、編成メンバーが経験を積みました。',reward:0,enemy:'経験の残響',waves:4,chapter:999,requires:['q12'],baseHp:132,baseAtk:14},
{id:'dungeon_exp_3',name:'経験値ダンジョン・上級',location:'相談室・訓練空間',lead:'星灯の訓練空間に残響を再現した、育成専用の模擬現場です。',clues:['訓練用の残響反応を確認した。','星灯で訓練空間の安全を確認した。'],report:'訓練を終え、編成メンバーが経験を積みました。',reward:0,enemy:'経験の残響',waves:4,chapter:999,requires:['q18'],baseHp:200,baseAtk:20},
{id:'dungeon_gold_1',name:'お金ダンジョン・初級',location:'相談室・訓練空間',lead:'星灯の訓練空間に残響を再現した、育成専用の模擬現場です。',clues:['訓練用の残響反応を確認した。','星灯で訓練空間の安全を確認した。'],report:'訓練を終え、育成コインを持ち帰りました。',reward:0,enemy:'金貨の擬似体',waves:3,chapter:999,requires:['q2'],baseHp:84,baseAtk:10},
{id:'dungeon_gold_2',name:'お金ダンジョン・中級',location:'相談室・訓練空間',lead:'星灯の訓練空間に残響を再現した、育成専用の模擬現場です。',clues:['訓練用の残響反応を確認した。','星灯で訓練空間の安全を確認した。'],report:'訓練を終え、育成コインを持ち帰りました。',reward:0,enemy:'金貨の擬似体',waves:4,chapter:999,requires:['q12'],baseHp:132,baseAtk:14},
{id:'dungeon_gold_3',name:'お金ダンジョン・上級',location:'相談室・訓練空間',lead:'星灯の訓練空間に残響を再現した、育成専用の模擬現場です。',clues:['訓練用の残響反応を確認した。','星灯で訓練空間の安全を確認した。'],report:'訓練を終え、育成コインを持ち帰りました。',reward:0,enemy:'マンブルチンチンデールの残響',waves:4,chapter:999,requires:['q18'],baseHp:200,baseAtk:20},
{id:'dungeon_exp_4',name:'経験値ダンジョン・超級',location:'相談室・訓練空間',lead:'星灯の訓練空間に残響を再現した、育成専用の模擬現場です。',clues:['訓練用の残響反応を確認した。','星灯で訓練空間の安全を確認した。'],report:'訓練を終え、編成メンバーが経験を積みました。',reward:0,enemy:'経験の残響',waves:5,chapter:999,requires:['q24'],baseHp:300,baseAtk:26},{id:'dungeon_gold_4',name:'お金ダンジョン・超級',location:'相談室・訓練空間',lead:'星灯の訓練空間に残響を再現した、育成専用の模擬現場です。',clues:['訓練用の残響反応を確認した。','星灯で訓練空間の安全を確認した。'],report:'訓練を終え、育成コインを持ち帰りました。',reward:0,enemy:'大金貨の擬似体',waves:5,chapter:999,requires:['q24'],baseHp:300,baseAtk:26}];
const QUESTS=[
{id:'q1',name:'商店街の時計音',location:'東雲商店街',lead:'夕暮れの商店街に、どこからともなく古い時計の音が響いている。',clues:['古い街路時計の写真を確認した。今の時刻と音の回数が合わない。','星灯で残響の位置を特定。誰かの記憶が現象を強めているようだ。'],report:'市役所に住民の避難支援を要請。相談室は残響の鎮静へ向かう。',reward:550,enemy:'残響の擬似体',waves:2,chapter:0,requires:[],baseHp:62,baseAtk:7},
{id:'q2',name:'閉店したカフェの灯り',location:'西通り・旧喫茶街',lead:'閉店したカフェの明かりが、夕方だけ点灯するという相談が届いた。',clues:['当時の写真と現在の景色を照合。過去の店内が重なって見える。','星灯に不自然な増幅波形が記録された。何者かが干渉した痕跡かもしれない。'],report:'付近の安全を確保。相談室が擬似体を鎮め、現象の記録を保管する。',reward:800,enemy:'増幅された擬似体',waves:4,chapter:0,requires:['q1'],baseHp:77,baseAtk:9},
{id:'q3',name:'消えない踏切の警報',location:'東雲駅前',lead:'廃線の踏切から警報音が続く。朱音が周辺の避難誘導を始めている。',clues:['朱音が踏切の手前を通行止めにした。使われていない遮断機が、誰もいない線路を閉ざし続けている。','星灯の解析では、警報の音が鳴るたびに波形が意図的に押し上げられていた。増幅の痕跡はカフェで見つかったものと一致する。'],report:'朱音が住民を安全な区域へ案内した。相談室は警報に引き寄せられた擬似体を鎮静する。',reward:950,enemy:'踏切の残響核',waves:3,chapter:1,requires:['q2'],baseHp:84,baseAtk:10},
{id:'q4',name:'誰もいない教室の黒板',location:'旧宵星第二小学校',lead:'夜ごとに黒板へ文字が現れる閉校舎。千夏が昔この学校に通っていたと言う。',clues:['千夏はこの学校の卒業生で、廊下のにおいまで覚えているという。黒板の文字は誰かを呼んでいるようで、毎晩少しずつ増えていた。','星灯に映った黒板の文字は、毎晩同じ時刻と、小さな観覧車の絵だった。監視記録の端に、白い髪の少女の影が一瞬だけ映り、すぐに消える。'],report:'文字を媒介に現れた、硬い殻を持つ擬似体が教室をふさぐ。千夏とともに避難経路を確保する。',reward:1000,enemy:'黒板を守る擬似体',waves:3,chapter:1,requires:['q3'],baseHp:96,baseAtk:11},
{id:'q5',name:'止まった観覧車',location:'宵星臨海公園',lead:'閉園した遊園地の観覧車に、一晩中明かりがともる。小学校で見つけた時刻と符合している。',clues:['動かない観覧車の下に、白峰凪が現れた。「これ以上、近づかないほうがいい」とだけ告げると、返事を待たずに暗い通路へ消えた。','星灯で電源のないゴンドラの灯りを追うと、すべての残響が港側へ向かうのが分かった。増幅の発生源は、旧灯台の方角にある。'],report:'公園内に残る擬似体を鎮め、港へ向かう調査ルートを確保する。',reward:1100,enemy:'回転する残響核',waves:4,chapter:1,requires:['q4'],baseHp:107,baseAtk:12},
{id:'q6',name:'宵の星灯台',location:'宵星港・旧灯台',lead:'港の旧灯台に、不自然な増幅波形が集まっている。相談室は最も強い擬似体との対峙を決める。',clues:['玲奈が灯台の入り口を確保した。葵は観測器を、責任者が預かる星灯に同期させた。','星灯の観測値は危険域に達した。波形の中心に、これまでとは桁違いの擬似体が形成されている。外部から干渉した痕跡は残っているが、操作者は特定できない。'],report:'朱音が港の立入制限を継続。相談室は星灯の共鳴を抑えながら、灯台の擬似体を鎮静する。',reward:1500,enemy:'灯台の巨大擬似体',waves:4,chapter:1,requires:['q5'],baseHp:124,baseAtk:13},
 {id:'q7',name:'消えた姉の部屋',location:'神楽坂家・旧住宅区',lead:'古い伝承を研究する神楽坂椿から、双子の姉・楓が3か月前に失踪したと相談が入る。部屋には楓の筆跡を模した残響が残されていた。',clues:['椿の研究ノートと楓の記録を照合。旧参道の紋様が同じ時刻に描かれている。楓の机の時計は、3か月前の失踪時刻で止まっている。','壁に現れる声は楓本人のものではなく、誰かの記憶に擬態した波形だった。葵は、どこかで見た覚えのある波形だと言い、過去の記録を探し始めた。'],report:'椿と協力して偽りの呼び声を切り離し、楓の資料を保全する。姉の所在はまだ不明。',reward:1650,enemy:'部屋に潜む模倣擬似体',waves:4,chapter:2,requires:['q6'],baseHp:132,baseAtk:14},
 {id:'q8',name:'仮面の夜会',location:'宵星市・夜会場／ルミエール',lead:'エリカの招待状を手掛かりに、仮面姿の契約者が集まる夜会へ潜入する。「黒い星灯」の噂が囁かれている。',clues:['招待状の封蝋には、椿のノートに残された紋様と似た図形が刻まれていた。','会場の監視装置が停止した時間だけ、星灯の反応が不自然に増幅されていた。'],report:'会場で発生した擬似体を鎮静し、参加者を避難させる。黒い星灯の持ち主は特定できない。',reward:1800,enemy:'仮面に宿る影の擬似体',waves:4,chapter:2,requires:['q7'],baseHp:142,baseAtk:15},
 {id:'q9',name:'二人目の契約者',location:'宵星港・倉庫街',lead:'エリカの名刺の暗号を追うと、港で別の星灯反応が現れた。黒いマスクの人物と接触する。',clues:['倉庫に残された星灯の回路は、通常の擬似体の痕跡とは異なる構造だった。','同じ紋様が楓の調査記録にあった。ただし失踪との因果関係は確認できない。'],report:'擬似体を鎮め、契約者・紫藤カナメと接触。楓へ続く手掛かりを得るが、黒幕の正体には届かない。',reward:1950,enemy:'契約反応に寄る異形擬似体',waves:4,chapter:2,requires:['q8'],baseHp:152,baseAtk:16},
 {id:'q10',name:'八年前の記録',location:'市役所・地下書庫',lead:'文香が保管していた八年前の旧灯台事件の資料と、春野ゆめ本人の記憶を照合する。地下書庫に擬似体が巣くっている。',clues:['文香の保管記録には、八年前の旧灯台の被害者が残響の内側で外界から隔離されたことが記されている。ゆめは「出口を探しても、同じ場所へ戻った」と証言する。','葵が楓の部屋の波形と照合した結果、三か月前の楓の失踪と八年前のゆめの事件は「人を残響の中に閉じ込める」同じ手口だと確認できた。資料の紋様を見たノエルが理由もなく頭を押さえる。'],report:'書庫の擬似体を鎮め、凪からも同じ手口の使い手を追っていると聞く。埋立地の旧発電所に残された稼働記録を調べる。',reward:2100,enemy:'書庫に巣くう擬似体',waves:4,chapter:2,requires:['q9'],baseHp:164,baseAtk:17},
 {id:'q11',name:'黒い星灯',location:'埋立地・旧発電所',lead:'旧発電所に黒い星灯の反応。先に来ていたカナメと協力して、操られた擬似体に挑む。',clues:['廃止された発電機の回路に黒い星灯による遠隔操作の痕跡。カナメは、八年前に人を閉じ込めた契約者を探していたと話す。','カナメの手帳に残る「朔夜」という名と、八年前と同じ信号の周期から、黒い星灯を持つ契約者・朔夜が二つの監禁事件の実行犯だとつながり、星灯の反応が旧灯台地下へ続くと判明。'],report:'黒い星灯に操られた擬似体を鎮める。カナメは「ゆめが戻った」と知らされ、再会のため相談室へ向かう。',reward:2250,enemy:'黒い星灯の擬似体',waves:4,chapter:2,requires:['q10'],baseHp:178,baseAtk:18},
 {id:'q12',name:'残響の檻',location:'旧灯台・地下',lead:'黒い星灯の契約者・朔夜が作った残響の檻を破り、神楽坂楓を救出する。',clues:['地下の星灯装置は人間の記憶を閉じ込めるよう組まれている。内側に楓の微弱な反応を確認した。','黒い星灯の中核に朔夜が立つ。楓を閉じ込めた術を止めるには、契約者本人を退けて核を壊さなければならない。'],report:'朔夜との決戦。黒い星灯の契約者を倒して残響の檻を崩し、楓を救出する。朔夜は「あの方」と口にしかけ、何者かの名を残さず影の中へ退く。',reward:2600,enemy:'黒い星灯の契約者・朔夜',waves:5,chapter:2,requires:['q11'],baseHp:200,baseAtk:20},
{id:'q13',name:'白い星の夢',location:'旧灯台のまわり',lead:'ノエルの夢と同じ波形の残響が旧灯台に現れた。以前、星灯を届けてくれた白鷺透子と再会し、八年前の点灯記録を調べる。',clues:['透子は「その灯、大切にしてくださっているのね」と喜び、点灯記録を見せてくれた。八年前の一部に説明のつかない空白がある。','透子は星が好きなノエルに、灯台の上から見える「はくちょう座」を教えた。ノエルが喜んだ姿に、透子はやさしい目を向けた。夢と同じ波形の残響が擬似体に変わる。'],report:'ノエルとともに夢の残響を鎮め、八年前の空白を記録する。夢の正体も、ノエルの正体もまだ不明。',reward:2750,enemy:'夢からこぼれた擬似体',waves:4,chapter:3,requires:['q12'],baseHp:207,baseAtk:21},
{id:'q14',name:'夜の波止場',location:'港の倉庫街',lead:'クラブ「ドック」の前で暴れる擬似体にラッパー姉妹・黒羽サキと黒羽ユズが巻き込まれている。',clues:['ステージ帰りの二人を守ろうとすると、あなたの星灯が初めてサキの深い青の灯火「言葉で本音を届けたい」を灯す。','続いてユズの柚子の黄の灯火「姉の隣に並びたい」が灯る。二人の灯火を受けて一緒に擬似体を退ける。路面には黒い粉末が残る。'],report:'サキ・ユズの灯火と共闘して倉庫街の擬似体を鎮める。二人はドックのオーナー玲子へ知らせると言う。',reward:2900,enemy:'倉庫街の擬似体',waves:4,chapter:3,requires:['q13'],baseHp:216,baseAtk:22},
{id:'q15',name:'ドックの女主人',location:'クラブ「ドック」',lead:'お礼に招かれた店で、オーナー鷹宮玲子から黒い星灯の売買と「イブキ」という女性の売人の噂を聞く。常連の七瀬あんずが客の異変に気づいた。',clues:['客が買ったらしい黒い結晶で擬似体が暴走する。あなたの星灯が玲子の深紅の灯火「店に来る子たちを守りたい」を初めて灯す。','あんずのパールの虹白の灯火「人の小さな変化に気づいてあげたい」も初めて灯る。二人と協力して擬似体だけを鎮め、女性客は無事に保護する。'],report:'玲子・あんずと共闘し女性客を保護。イブキの正体はまだ確認できず、誰かが想いを集めているらしいという疑いだけが残った。',reward:3100,enemy:'黒い星灯に引き寄せられた擬似体',waves:4,chapter:3,requires:['q14'],baseHp:226,baseAtk:23},
{id:'q16',name:'薄れていく名前',location:'宵星大学の書庫',lead:'カナメの失われていく記憶と、最初の星灯の伝承を追う。椿となずなが古い資料を発見した。',clues:['カナメはゆめにもらったオルゴールの曲名を思い出せない。契約者は強い想いを差し出す代償に、その記憶が戦いのたび薄れていく。','帰らない人を待ち続けた想いが旧灯台に集まり、最初の星灯になったという伝承。共鳴で残響があふれ、なずなの白百合の灯火が初めて灯った。'],report:'書庫の擬似体を鎮め、伝承資料を保存。なずなと協力して研究を続けることになった。契約者の失われる記憶についても記録する。',reward:3250,enemy:'書庫の擬似体',waves:4,chapter:3,requires:['q15'],baseHp:236,baseAtk:24},
{id:'q17',name:'黒い灯の夜市',location:'埋立地の夜市',lead:'玲子とあんずの情報で売人イブキを追う。黒い星灯を買った街の人を保護しながら、夜市の残響を鎮める。',clues:['イブキは黒い星灯を売れば誰かに頼られ、名前を忘れられずにすむと考えていた。結晶は共通の増幅波形を持つ。','イブキの黒い星灯には顔を知らない「あの方」の声だけが届く。売られた結晶が購入者の周囲で残響を暴走させている。'],report:'最終ウェーブの売人イブキを退け、黒い星灯が砕ける。イブキは「あの方の灯台」を口にし、顔は知らず声だけだったと告げて逃走。購入者は無事保護する。',reward:3650,enemy:'売人イブキ',waves:5,chapter:3,requires:['q16'],baseHp:270,baseAtk:27},
{id:'q18',name:'檻の記憶',location:'ノエルの夢の中',lead:'イブキが口にした灯台と、ノエルの夢とのつながりを確かめるため、星灯で夢の最奥へ入る。',clues:['鳥かごの人影は生身の人ではなく、奪われた想いの影。かけらは檻の最奥へ集まっていた。','ノエルは閉じ込められた想いのかけらから生まれた存在だった。誰の想いかはまだ分からない。彼女は今の自分を選び、白い星の灯火が強く輝く。'],report:'檻の番人を退け、ノエルとともに夢から帰還。奪われた想いの影と誕生の仕組みは分かったが、想いの主と黒幕は不明のまま。',reward:3600,enemy:'檻の番人',waves:5,chapter:3,requires:['q17'],baseHp:264,baseAtk:27},
{id:"q19",name:"鏡の向こうの約束",location:"東雲駅前・セレクトショップ",lead:"鏡の向こうの約束の異変を調査し、住民を守りながら灯台の再点灯の安全性を確かめる。",clues:["調査と推理から残響の反応を確かめる。","街の人々が抱える想いに、あなたの星灯が応える。"],report:"原因の分からない反応は断定せず、街と準備関係者の安全を守る。",reward:3500,enemy:"古い衣装の擬似体",waves:4,chapter:4,requires:["q18"],baseHp:258,baseAtk:27},
{id:"q20",name:"夜をつなぐ声",location:"宵星FM・ダンススタジオ",lead:"夜をつなぐ声の異変を調査し、住民を守りながら灯台の再点灯の安全性を確かめる。",clues:["調査と推理から残響の反応を確かめる。","街の人々が抱える想いに、あなたの星灯が応える。"],report:"原因の分からない反応は断定せず、街と準備関係者の安全を守る。",reward:3650,enemy:"無音に宿る擬似体",waves:4,chapter:4,requires:["q19"],baseHp:266,baseAtk:28},
{id:"q21",name:"潮風に届く願い",location:"海辺・サーフショップ",lead:"潮風に届く願いの異変を調査し、住民を守りながら灯台の再点灯の安全性を確かめる。",clues:["調査と推理から残響の反応を確かめる。","街の人々が抱える想いに、あなたの星灯が応える。"],report:"原因の分からない反応は断定せず、街と準備関係者の安全を守る。",reward:3800,enemy:"潮風の擬似体",waves:4,chapter:4,requires:["q20"],baseHp:274,baseAtk:29},
{id:"q22",name:"商店街のおかわり",location:"東雲商店街",lead:"商店街のおかわりの異変を調査し、住民を守りながら灯台の再点灯の安全性を確かめる。",clues:["調査と推理から残響の反応を確かめる。","街の人々が抱える想いに、あなたの星灯が応える。"],report:"原因の分からない反応は断定せず、街と準備関係者の安全を守る。",reward:3950,enemy:"不安を映す擬似体",waves:4,chapter:4,requires:["q21"],baseHp:282,baseAtk:30},
{id:"q23",name:"灯台守の手紙",location:"旧灯台・宵星亭",lead:"灯台守の手紙の異変を調査し、住民を守りながら灯台の再点灯の安全性を確かめる。",clues:["調査と推理から残響の反応を確かめる。","街の人々が抱える想いに、あなたの星灯が応える。"],report:"原因の分からない反応は断定せず、街と準備関係者の安全を守る。",reward:4100,enemy:"灯台記録の擬似体",waves:5,chapter:4,requires:["q22"],baseHp:290,baseAtk:31},
{id:"q24",name:"灯をつなぐ日",location:"旧灯台・点灯式準備会場",lead:"灯をつなぐ日の異変を調査し、住民を守りながら灯台の再点灯の安全性を確かめる。",clues:["調査と推理から残響の反応を確かめる。","街の人々が抱える想いに、あなたの星灯が応える。"],report:"原因の分からない反応は断定せず、街と準備関係者の安全を守る。",reward:4250,enemy:"点灯試験の擬似体",waves:5,chapter:4,requires:["q23"],baseHp:298,baseAtk:32}
,{"id":"q25","name":"お変わりない方","location":"料亭・宵星亭","lead":"料亭の古い点灯記録を調べ、八年前の秘密の光を追う。","clues":["関係者に聞き込み、異常の発生時刻と安全を確認する。","星灯と記録を照合し、確かな手がかりを集める。"],"report":"相談室に記録を持ち帰り、残響の鎮静と関係者の保護を進める。","reward":2300,"enemy":"古記録の擬似体","waves":2,"chapter":5,"requires":["q24"],"baseHp":318,"baseAtk":34},{"id":"q26","name":"前夜祭","location":"宵星市・前夜祭広場","lead":"点灯式前夜の避難経路を守りながら異変を調査する。","clues":["関係者に聞き込み、異常の発生時刻と安全を確認する。","星灯と記録を照合し、確かな手がかりを集める。"],"report":"相談室に記録を持ち帰り、残響の鎮静と関係者の保護を進める。","reward":2550,"enemy":"舞台袖の小さな擬似体","waves":2,"chapter":5,"requires":["q25"],"baseHp":326,"baseAtk":35},{"id":"q27","name":"試験点灯","location":"旧灯台前の広場","lead":"公開試験点灯で現れた鳥かごと残響から、市民を守る。","clues":["関係者に聞き込み、異常の発生時刻と安全を確認する。","星灯と記録を照合し、確かな手がかりを集める。"],"report":"相談室に記録を持ち帰り、残響の鎮静と関係者の保護を進める。","reward":2800,"enemy":"灯台から降りる擬似体","waves":3,"chapter":5,"requires":["q26"],"baseHp":348,"baseAtk":37},{"id":"q28","name":"灯室の副会長","location":"旧灯台・灯室","lead":"灯室で装置を壊していた保存会副会長・氷室沙耶を止め、吸収の流れを断つ。","clues":["関係者に聞き込み、異常の発生時刻と安全を確認する。","星灯と記録を照合し、確かな手がかりを集める。"],"report":"相談室に記録を持ち帰り、残響の鎮静と関係者の保護を進める。","reward":3050,"enemy":"氷室沙耶","waves":2,"chapter":5,"requires":["q27"],"baseHp":495,"baseAtk":50},{"id":"q29","name":"帰る場所","location":"暴走する灯室","lead":"暴走する光の壁を越え、葵を灯芯の前まで届ける。","clues":["関係者に聞き込み、異常の発生時刻と安全を確認する。","星灯と記録を照合し、確かな手がかりを集める。"],"report":"相談室に記録を持ち帰り、残響の鎮静と関係者の保護を進める。","reward":3300,"enemy":"暴走する灯の壁","waves":1,"chapter":5,"requires":["q28"],"baseHp":168,"baseAtk":19},{"id":"q30","name":"灯の消えた夜","location":"宵星相談室・港","lead":"イブキの破片を調べ、やよいを連れ去った黒い光の行き先を確かめる。","clues":["関係者に聞き込み、異常の発生時刻と安全を確認する。","星灯と記録を照合し、確かな手がかりを集める。"],"report":"相談室に記録を持ち帰り、残響の鎮静と関係者の保護を進める。","reward":3550,"enemy":"港に残った擬似体","waves":2,"chapter":5,"requires":["q29"],"baseHp":369,"baseAtk":38},{id:'q_shian',name:'仮面の剣士シアン',location:'試遊専用',lead:'ボス戦の試遊専用の相手。仮面の剣士シアンと戦います（本編の進行・報酬には影響しません）。',clues:['関係者に聞き込み、異常の発生時刻と安全を確認する。','星灯と記録を照合し、確かな手がかりを集める。'],report:'相談室に記録を持ち帰り、残響の鎮静と関係者の保護を進める。',reward:0,enemy:'シアン',waves:2,chapter:999,requires:['q_never'],baseHp:2400,baseAtk:290},...(typeof CHAPTER6_QUESTS!=='undefined'?CHAPTER6_QUESTS:[]),...(typeof CHAPTER7_QUESTS!=='undefined'?CHAPTER7_QUESTS:[]),...(typeof CHAPTER8_QUESTS!=='undefined'?CHAPTER8_QUESTS:[]),...(typeof CHAPTER9_QUESTS!=='undefined'?CHAPTER9_QUESTS:[]),...(typeof CHAPTER10_QUESTS!=='undefined'?CHAPTER10_QUESTS:[]),...(typeof CHAPTER11_QUESTS!=='undefined'?CHAPTER11_QUESTS:[]),...(typeof CHAPTER12_QUESTS!=='undefined'?CHAPTER12_QUESTS:[]),...(typeof CHAPTER13_QUESTS!=='undefined'?CHAPTER13_QUESTS:[]),...(typeof CHAPTER14_QUESTS!=='undefined'?CHAPTER14_QUESTS:[]),...(typeof CHAPTER15_QUESTS!=='undefined'?CHAPTER15_QUESTS:[]),...(typeof CHAPTER16_QUESTS!=='undefined'?CHAPTER16_QUESTS:[]),...(typeof CHAPTER17_QUESTS!=='undefined'?CHAPTER17_QUESTS:[]),...(typeof CHAPTER18_QUESTS!=='undefined'?CHAPTER18_QUESTS:[]),...(typeof CHAPTER19_QUESTS!=='undefined'?CHAPTER19_QUESTS:[]),...(typeof CHAPTER20_QUESTS!=='undefined'?CHAPTER20_QUESTS:[]),...(typeof CHAPTER21_QUESTS!=='undefined'?CHAPTER21_QUESTS:[]),...(typeof CHAPTER22_QUESTS!=='undefined'?CHAPTER22_QUESTS:[]),...(typeof CHAPTER23_QUESTS!=='undefined'?CHAPTER23_QUESTS:[]),...(typeof CHAPTER24_QUESTS!=='undefined'?CHAPTER24_QUESTS:[]),...(typeof CHAPTER25_QUESTS!=='undefined'?CHAPTER25_QUESTS:[]),...(typeof CHAPTER26_QUESTS!=='undefined'?CHAPTER26_QUESTS:[]),...(typeof CHAPTER27_QUESTS!=='undefined'?CHAPTER27_QUESTS:[]),...(typeof CHAPTER28_QUESTS!=='undefined'?CHAPTER28_QUESTS:[]),...(typeof CHAPTER29_QUESTS!=='undefined'?CHAPTER29_QUESTS:[]),...(typeof CHAPTER30_QUESTS!=='undefined'?CHAPTER30_QUESTS:[]),...(typeof CHAPTER31_QUESTS!=='undefined'?CHAPTER31_QUESTS:[]),...(typeof CHAPTER32_QUESTS!=='undefined'?CHAPTER32_QUESTS:[]),...(typeof CHAPTER33_QUESTS!=='undefined'?CHAPTER33_QUESTS:[]),...(typeof CHAPTER34_QUESTS!=='undefined'?CHAPTER34_QUESTS:[]),...(typeof CHAPTER35_QUESTS!=='undefined'?CHAPTER35_QUESTS:[]),...(typeof CHAPTER36_QUESTS!=='undefined'?CHAPTER36_QUESTS:[]),...(typeof CHAPTER37_QUESTS!=='undefined'?CHAPTER37_QUESTS:[]),...(typeof CHAPTER38_QUESTS!=='undefined'?CHAPTER38_QUESTS:[]),...(typeof CHAPTER39_QUESTS!=='undefined'?CHAPTER39_QUESTS:[]),...(typeof CHAPTER40_QUESTS!=='undefined'?CHAPTER40_QUESTS:[]),...(typeof CHAPTER41_QUESTS!=='undefined'?CHAPTER41_QUESTS:[]),...(typeof CHAPTER42_QUESTS!=='undefined'?CHAPTER42_QUESTS:[]),...(typeof CHAPTER43_QUESTS!=='undefined'?CHAPTER43_QUESTS:[]),...(typeof CHAPTER44_QUESTS!=='undefined'?CHAPTER44_QUESTS:[]),...(typeof CHAPTER45_QUESTS!=='undefined'?CHAPTER45_QUESTS:[]),...(typeof CHAPTER46_QUESTS!=='undefined'?CHAPTER46_QUESTS:[]),...(typeof CHAPTER47_QUESTS!=='undefined'?CHAPTER47_QUESTS:[]),...(typeof CHAPTER48_QUESTS!=='undefined'?CHAPTER48_QUESTS:[]),...(typeof CHAPTER49_QUESTS!=='undefined'?CHAPTER49_QUESTS:[]),...(typeof CHAPTER50_QUESTS!=='undefined'?CHAPTER50_QUESTS:[]),...(typeof CHAPTER51_QUESTS!=='undefined'?CHAPTER51_QUESTS:[]),...(typeof CHAPTER52_QUESTS!=='undefined'?CHAPTER52_QUESTS:[]),...(typeof CHAPTER53_QUESTS!=='undefined'?CHAPTER53_QUESTS:[]),...(typeof CHAPTER54_QUESTS!=='undefined'?CHAPTER54_QUESTS:[]),...(typeof CHAPTER55_QUESTS!=='undefined'?CHAPTER55_QUESTS:[]),...(typeof CHAPTER56_QUESTS!=='undefined'?CHAPTER56_QUESTS:[]),...(typeof CHAPTER57_QUESTS!=='undefined'?CHAPTER57_QUESTS:[]),...(typeof CHAPTER58_QUESTS!=='undefined'?CHAPTER58_QUESTS:[]),...(typeof CHAPTER59_QUESTS!=='undefined'?CHAPTER59_QUESTS:[]),...(typeof CHAPTER60_QUESTS!=='undefined'?CHAPTER60_QUESTS:[]),...(typeof CHAPTER61_QUESTS!=='undefined'?CHAPTER61_QUESTS:[]),...(typeof CHAPTER62_QUESTS!=='undefined'?CHAPTER62_QUESTS:[]),...(typeof CHAPTER63_QUESTS!=='undefined'?CHAPTER63_QUESTS:[]),...(typeof CHAPTER64_QUESTS!=='undefined'?CHAPTER64_QUESTS:[]),...(typeof CHAPTER65_QUESTS!=='undefined'?CHAPTER65_QUESTS:[]),...(typeof CHAPTER66_QUESTS!=='undefined'?CHAPTER66_QUESTS:[]),...(typeof CHAPTER67_QUESTS!=='undefined'?CHAPTER67_QUESTS:[]),...(typeof CHAPTER68_QUESTS!=='undefined'?CHAPTER68_QUESTS:[]),...(typeof CHAPTER69_QUESTS!=='undefined'?CHAPTER69_QUESTS:[]),...(typeof CHAPTER70_QUESTS!=='undefined'?CHAPTER70_QUESTS:[]),...(typeof CHAPTER71_QUESTS!=='undefined'?CHAPTER71_QUESTS:[]),...(typeof CHAPTER72_QUESTS!=='undefined'?CHAPTER72_QUESTS:[]),...(typeof CHAPTER73_QUESTS!=='undefined'?CHAPTER73_QUESTS:[]),...(typeof CHAPTER74_QUESTS!=='undefined'?CHAPTER74_QUESTS:[]),...(typeof CHAPTER75_QUESTS!=='undefined'?CHAPTER75_QUESTS:[]),...(typeof CHAPTER76_QUESTS!=='undefined'?CHAPTER76_QUESTS:[]),...(typeof CHAPTER77_QUESTS!=='undefined'?CHAPTER77_QUESTS:[]),...(typeof CHAPTER78_QUESTS!=='undefined'?CHAPTER78_QUESTS:[]),...(typeof CHAPTER79_QUESTS!=='undefined'?CHAPTER79_QUESTS:[]),...(typeof CHAPTER80_QUESTS!=='undefined'?CHAPTER80_QUESTS:[]),...(typeof CHAPTER81_QUESTS!=='undefined'?CHAPTER81_QUESTS:[]),...(typeof CHAPTER82_QUESTS!=='undefined'?CHAPTER82_QUESTS:[]),...(typeof CHAPTER83_QUESTS!=='undefined'?CHAPTER83_QUESTS:[]),...(typeof CHAPTER84_QUESTS!=='undefined'?CHAPTER84_QUESTS:[]),...(typeof CHAPTER85_QUESTS!=='undefined'?CHAPTER85_QUESTS:[]),...(typeof CHAPTER86_QUESTS!=='undefined'?CHAPTER86_QUESTS:[]),...(typeof CHAPTER87_QUESTS!=='undefined'?CHAPTER87_QUESTS:[]),...(typeof CHAPTER88_QUESTS!=='undefined'?CHAPTER88_QUESTS:[]),...(typeof CHAPTER89_QUESTS!=='undefined'?CHAPTER89_QUESTS:[]),...(typeof CHAPTER90_QUESTS!=='undefined'?CHAPTER90_QUESTS:[]),...(typeof CHAPTER91_QUESTS!=='undefined'?CHAPTER91_QUESTS:[]),...(typeof CHAPTER92_QUESTS!=='undefined'?CHAPTER92_QUESTS:[]),...(typeof CHAPTER93_QUESTS!=='undefined'?CHAPTER93_QUESTS:[]),...(typeof CHAPTER94_QUESTS!=='undefined'?CHAPTER94_QUESTS:[]),...(typeof CHAPTER95_QUESTS!=='undefined'?CHAPTER95_QUESTS:[]),...(typeof CHAPTER96_QUESTS!=='undefined'?CHAPTER96_QUESTS:[]),...(typeof CHAPTER97_QUESTS!=='undefined'?CHAPTER97_QUESTS:[]),...(typeof CHAPTER98_QUESTS!=='undefined'?CHAPTER98_QUESTS:[]),...(typeof CHAPTER99_QUESTS!=='undefined'?CHAPTER99_QUESTS:[]),...(typeof CHAPTER100_QUESTS!=='undefined'?CHAPTER100_QUESTS:[]),...(typeof CHAPTER101_QUESTS!=='undefined'?CHAPTER101_QUESTS:[]),...(typeof CHAPTER102_QUESTS!=='undefined'?CHAPTER102_QUESTS:[]),...(typeof CHAPTER103_QUESTS!=='undefined'?CHAPTER103_QUESTS:[]),...(typeof CHAPTER104_QUESTS!=='undefined'?CHAPTER104_QUESTS:[]),...(typeof CHAPTER105_QUESTS!=='undefined'?CHAPTER105_QUESTS:[]),...(typeof CHAPTER106_QUESTS!=='undefined'?CHAPTER106_QUESTS:[]),...(typeof CHAPTER107_QUESTS!=='undefined'?CHAPTER107_QUESTS:[]),...(typeof CHAPTER108_QUESTS!=='undefined'?CHAPTER108_QUESTS:[]),...(typeof CHAPTER109_QUESTS!=='undefined'?CHAPTER109_QUESTS:[]),...(typeof CHAPTER110_QUESTS!=='undefined'?CHAPTER110_QUESTS:[]),...(typeof CHAPTER111_QUESTS!=='undefined'?CHAPTER111_QUESTS:[]),...(typeof CHAPTER112_QUESTS!=='undefined'?CHAPTER112_QUESTS:[]),...(typeof CHAPTER113_QUESTS!=='undefined'?CHAPTER113_QUESTS:[]),...(typeof CHAPTER114_QUESTS!=='undefined'?CHAPTER114_QUESTS:[]),...(typeof CHAPTER115_QUESTS!=='undefined'?CHAPTER115_QUESTS:[]),...(typeof CHAPTER116_QUESTS!=='undefined'?CHAPTER116_QUESTS:[]),...(typeof CHAPTER117_QUESTS!=='undefined'?CHAPTER117_QUESTS:[]),...(typeof CHAPTER118_QUESTS!=='undefined'?CHAPTER118_QUESTS:[]),...(typeof CHAPTER119_QUESTS!=='undefined'?CHAPTER119_QUESTS:[]),...(typeof CHAPTER120_QUESTS!=='undefined'?CHAPTER120_QUESTS:[]),...(typeof CHAPTER121_QUESTS!=='undefined'?CHAPTER121_QUESTS:[]),...(typeof CHAPTER122_QUESTS!=='undefined'?CHAPTER122_QUESTS:[]),...(typeof CHAPTER123_QUESTS!=='undefined'?CHAPTER123_QUESTS:[]),...(typeof CHAPTER124_QUESTS!=='undefined'?CHAPTER124_QUESTS:[]),...(typeof CHAPTER125_QUESTS!=='undefined'?CHAPTER125_QUESTS:[]),...(typeof CHAPTER126_QUESTS!=='undefined'?CHAPTER126_QUESTS:[]),...(typeof CHAPTER127_QUESTS!=='undefined'?CHAPTER127_QUESTS:[]),...(typeof CHAPTER128_QUESTS!=='undefined'?CHAPTER128_QUESTS:[]),...(typeof CHAPTER129_QUESTS!=='undefined'?CHAPTER129_QUESTS:[]),...(typeof CHAPTER130_QUESTS!=='undefined'?CHAPTER130_QUESTS:[]),...(typeof CHAPTER131_QUESTS!=='undefined'?CHAPTER131_QUESTS:[]),...(typeof CHAPTER132_QUESTS!=='undefined'?CHAPTER132_QUESTS:[]),...(typeof CHAPTER133_QUESTS!=='undefined'?CHAPTER133_QUESTS:[]),...(typeof CHAPTER134_QUESTS!=='undefined'?CHAPTER134_QUESTS:[]),...(typeof CHAPTER135_QUESTS!=='undefined'?CHAPTER135_QUESTS:[]),...(typeof CHAPTER136_QUESTS!=='undefined'?CHAPTER136_QUESTS:[]),...(typeof CHAPTER137_QUESTS!=='undefined'?CHAPTER137_QUESTS:[]),...(typeof CHAPTER138_QUESTS!=='undefined'?CHAPTER138_QUESTS:[]),...(typeof CHAPTER139_QUESTS!=='undefined'?CHAPTER139_QUESTS:[]),...(typeof CHAPTER140_QUESTS!=='undefined'?CHAPTER140_QUESTS:[]),...(typeof CHAPTER141_QUESTS!=='undefined'?CHAPTER141_QUESTS:[]),...(typeof CHAPTER142_QUESTS!=='undefined'?CHAPTER142_QUESTS:[]),...(typeof CHAPTER143_QUESTS!=='undefined'?CHAPTER143_QUESTS:[]),...(typeof CHAPTER144_QUESTS!=='undefined'?CHAPTER144_QUESTS:[]),...(typeof CHAPTER145_QUESTS!=='undefined'?CHAPTER145_QUESTS:[]),...(typeof CHAPTER146_QUESTS!=='undefined'?CHAPTER146_QUESTS:[]),...(typeof CHAPTER147_QUESTS!=='undefined'?CHAPTER147_QUESTS:[]),...(typeof CHAPTER148_QUESTS!=='undefined'?CHAPTER148_QUESTS:[]),...(typeof CHAPTER149_QUESTS!=='undefined'?CHAPTER149_QUESTS:[]),...(typeof CHAPTER150_QUESTS!=='undefined'?CHAPTER150_QUESTS:[]),...(typeof CHAPTER151_QUESTS!=='undefined'?CHAPTER151_QUESTS:[]),...(typeof CHAPTER152_QUESTS!=='undefined'?CHAPTER152_QUESTS:[]),...(typeof CHAPTER153_QUESTS!=='undefined'?CHAPTER153_QUESTS:[]),...(typeof CHAPTER154_QUESTS!=='undefined'?CHAPTER154_QUESTS:[]),...(typeof CHAPTER155_QUESTS!=='undefined'?CHAPTER155_QUESTS:[]),...(typeof CHAPTER156_QUESTS!=='undefined'?CHAPTER156_QUESTS:[]),...(typeof CHAPTER157_QUESTS!=='undefined'?CHAPTER157_QUESTS:[]),...DUNGEON_QUESTS_V1];
const CHAPTERS=Object.freeze({0:'序章・相談室の始まり',1:'第1章　増幅する残響',2:'第2章　契約者たち',3:'第3章　白い星の行方',4:'第4章　消えた灯の約束',5:'第5章　点灯式の夜'});
const CHAPTER_TITLES_ALL=Object.freeze(["序章", "第1章　増幅する残響", "第2章　契約者たち", "第3章　白い星の行方", "第4章　消えた灯の約束", "第5章　試験点灯の夜", "第6章　星を読む人", "第7章　占いの館", "第8章　偽りの黒幕", "第9章　点灯式の夜", "第10章　宵星", "第2部 第1章　宝石店の灯石", "第2部 第2章　灯という名の情報屋", "第2部 第3章　蔦の館", "第2部 第4章　迎えの灯", "第2部 第5章　灯を売る人", "第2部 第6章　ジュリの選択", "第2部 第7章　冴子の古い夢", "第2部 第8章　よぞらのパンやさん", "第2部 第9章　浜の子守歌", "第2部 第10章　灯の市", "第3部 第1章　湯ノ花の噂", "第3部 第2章　名前のない仲居", "第3部 第3章　湯けむりの残響", "第3部 第4章　灯籠職人", "第3部 第5章　常夜、ふたたび", "第3部 第6章　さっちゃんの笑顔", "第3部 第7章　曇る灯籠", "第3部 第8章　灯籠流しの夜", "第3部 第9章　朔夜", "第3部 第10章　送り火"]); // v0.66.2.0: 全31章の題（クエスト画面の章選択用）
const QUEST_BY_ID=Object.fromEntries(QUESTS.map(q=>[q.id,q]));
const QUEST_MAP_META=Object.freeze({
 q1:{x:19,y:38,color:'#f3a35f',accent:'#d46b39',icon:'clock',area:'東雲商店街'},
 q2:{x:45,y:53,color:'#b88961',accent:'#7f5a35',icon:'cup',area:'旧喫茶街'},
 q3:{x:76,y:30,color:'#79b8ff',accent:'#4377d8',icon:'rail',area:'東雲駅前'},
 q4:{x:23,y:77,color:'#8bc26d',accent:'#558942',icon:'board',area:'旧第二小学校'},
 q5:{x:75,y:61,color:'#77d2e8',accent:'#3d90b0',icon:'ferris',area:'臨海公園'},
 q6:{x:79,y:87,color:'#6d83d9',accent:'#314a9f',icon:'lighthouse',area:'旧灯台'},
 q7:{x:37,y:69,color:'#9a76d5',accent:'#583c95',icon:'home',area:'神楽坂家'},
 q8:{x:58,y:40,color:'#985aa6',accent:'#633d7b',icon:'cup',area:'夜会場'},
 q9:{x:91,y:64,color:'#6a76a0',accent:'#3c4772',icon:'rail',area:'倉庫街'},
 q10:{x:22,y:53,color:'#8974b9',accent:'#4c3a7a',icon:'board',area:'市役所・地下書庫'},
 q11:{x:83,y:49,color:'#705f93',accent:'#3d2d66',icon:'rail',area:'旧発電所'},
 q12:{x:89,y:91,color:'#583b83',accent:'#28184b',icon:'lighthouse',area:'旧灯台・地下'},
 q13:{x:71,y:27,color:'#a0b7de',accent:'#6278a5',icon:'lighthouse',area:'旧灯台のまわり'},
 q14:{x:28,y:64,color:'#315c9c',accent:'#182f60',icon:'rail',area:'港の倉庫街'},
 q15:{x:75,y:67,color:'#933c60',accent:'#652442',icon:'cup',area:'クラブ「ドック」'},
 q16:{x:22,y:32,color:'#8698c1',accent:'#506384',icon:'board',area:'宵星大学の書庫'},
 q17:{x:43,y:80,color:'#ba568e',accent:'#632c57',icon:'rail',area:'埋立地の夜市'},
 q18:{x:83,y:18,color:'#cbd7f2',accent:'#6c85be',icon:'lighthouse',area:'ノエルの夢の中'},
 q19:{x:25,y:25,color:'#9ea3cc',accent:'#58688c',icon:'rail',area:'東雲駅前・セレクトショップ'},
 q20:{x:58,y:34,color:'#a69bd0',accent:'#544b8a',icon:'board',area:'宵星FM・ダンススタジオ'},
 q21:{x:82,y:71,color:'#75bfd3',accent:'#39758b',icon:'cup',area:'海辺・サーフショップ'},
 q22:{x:34,y:63,color:'#d9af73',accent:'#8a604b',icon:'home',area:'東雲商店街'},
 q23:{x:73,y:20,color:'#c4957d',accent:'#895b4b',icon:'lighthouse',area:'旧灯台・宵星亭'},
 q24:{x:85,y:50,color:'#e4bb64',accent:'#846c3a',icon:'lighthouse',area:'旧灯台・点灯式準備会場'},
 q25:{"x":20,"y":69,"color":"#a47cae","accent":"#7354a0","icon":"cup","area":"料亭・宵星亭"},q26:{"x":42,"y":70,"color":"#ca99d8","accent":"#7354a0","icon":"cup","area":"前夜祭広場"},q27:{"x":74,"y":52,"color":"#f1b862","accent":"#7354a0","icon":"lighthouse","area":"旧灯台前広場"},q28:{"x":84,"y":18,"color":"#455080","accent":"#7354a0","icon":"lighthouse","area":"灯室・氷室沙耶"},q29:{"x":56,"y":32,"color":"#a2aec9","accent":"#7354a0","icon":"lighthouse","area":"暴走する灯室"},q30:{"x":24,"y":40,"color":"#839dbc","accent":"#7354a0","icon":"lighthouse","area":"港・相談室"},q31:{"x":58,"y":72,"color":"#3f7fb0","accent":"#1f4a78","icon":"lighthouse","area":"宵星水族館"},q32:{"x":74,"y":86,"color":"#356e9e","accent":"#1f4a78","icon":"lighthouse","area":"水族館・飼育員室"},q33:{"x":36,"y":22,"color":"#5a4f9c","accent":"#30286b","icon":"board","area":"宵星プラネタリウム"},q34:{"x":12,"y":74,"color":"#8a3a6e","accent":"#55204a","icon":"cup","area":"夜市の跡"},q35:{"x":30,"y":90,"color":"#4b2a6b","accent":"#2a1440","icon":"lighthouse","area":"夜市の跡・黒い灯"},q36:{"x":44,"y":84,"color":"#5c4a7a","accent":"#30286b","icon":"lighthouse","area":"夜市の跡・出口"},q37:{"x":34,"y":38,"color":"#3d3a7a","accent":"#221f55","icon":"cup","area":"星見堂"},q38:{"x":8,"y":12,"color":"#c4566a","accent":"#7e2a3d","icon":"board","area":"いちご農園"},q39:{"x":44,"y":88,"color":"#6c7f99","accent":"#3a4a63","icon":"board","area":"みのりの仮住まい"},q40:{"x":52,"y":30,"color":"#4b2a6b","accent":"#2a1440","icon":"home","area":"相談室の裏通り"},q41:{"x":86,"y":30,"color":"#455080","accent":"#28305c","icon":"lighthouse","area":"三つの観測点"},q42:{"x":58,"y":44,"color":"#2e2a66","accent":"#1a1640","icon":"cup","area":"星見堂・告白"},q43:{"x":76,"y":52,"color":"#4a5a96","accent":"#28305c","icon":"lighthouse","area":"灯台への坂道"},q44:{"x":62,"y":26,"color":"#8a3a6e","accent":"#55204a","icon":"lighthouse","area":"灯台のふもと"},q45:{"x":84,"y":20,"color":"#4b2a6b","accent":"#2a1440","icon":"lighthouse","area":"灯台の扉"},q46:{"x":70,"y":72,"color":"#2e2a66","accent":"#1a1640","icon":"lighthouse","area":"灯室・星読み"},q47:{"x":88,"y":88,"color":"#b08a3a","accent":"#6b5020","icon":"lighthouse","area":"灯室・星の列"},q48:{"x":40,"y":58,"color":"#d9a76a","accent":"#7d5f31","icon":"lighthouse","area":"夜明けの灯台"},q49:{"x":64,"y":58,"color":"#ca99d8","accent":"#7354a0","icon":"lighthouse","area":"点灯式の広場"},q50:{"x":58,"y":32,"color":"#7c8fb0","accent":"#3a4a63","icon":"home","area":"市立病院"},q51:{"x":80,"y":42,"color":"#b08a3a","accent":"#6b5020","icon":"lighthouse","area":"灯る灯台"},q52:{"x":88,"y":14,"color":"#2b3f80","accent":"#16224d","icon":"lighthouse","area":"灯室・白鷺透子"},q53:{"x":66,"y":20,"color":"#a2aec9","accent":"#5a6688","icon":"lighthouse","area":"崩れゆく灯室"},q54:{"x":24,"y":44,"color":"#2d5f8a","accent":"#173552","icon":"lighthouse","area":"港・海の底へ"},q55:{"x":20,"y":60,"color":"#1f4f7a","accent":"#0f2a45","icon":"lighthouse","area":"海の底の道"},q56:{"x":30,"y":66,"color":"#2a3f6e","accent":"#141f3d","icon":"lighthouse","area":"鳥かごの回廊"},q57:{"x":40,"y":72,"color":"#c9b27a","accent":"#6b5a30","icon":"lighthouse","area":"ひかりの影"},q58:{"x":50,"y":78,"color":"#2b3f80","accent":"#16224d","icon":"lighthouse","area":"灯の部屋・白鷺透子"},q59:{"x":58,"y":84,"color":"#e0c27a","accent":"#7d5f31","icon":"lighthouse","area":"灯の部屋・ノエル"},q60:{"x":36,"y":90,"color":"#f0d9a0","accent":"#7d5f31","icon":"home","area":"夜明けの港"},q61:{"x":46,"y":34,"color":"#7a6a8a","accent":"#3d3450","icon":"board","area":"宝石店「西園寺」"},q62:{"x":50,"y":30,"color":"#c7569a","accent":"#6b2550","icon":"cup","area":"夜の駅前"},q63:{"x":26,"y":48,"color":"#4b5a7a","accent":"#28304a","icon":"lighthouse","area":"港の倉庫街"},q64:{"x":44,"y":36,"color":"#8a7a5a","accent":"#4a3f2a","icon":"board","area":"宝石店の裏通り"},q65:{"x":52,"y":28,"color":"#d9b34a","accent":"#7d5f20","icon":"cup","area":"ネオンの駅前"},q66:{"x":54,"y":24,"color":"#2b2b3a","accent":"#c9a24a","icon":"home","area":"宵星駅・ホーム"},q67:{"x":50,"y":30,"color":"#2b2b3a","accent":"#5a8aff","icon":"board","area":"シノの雑居ビル"},q68:{"x":30,"y":50,"color":"#4b5a7a","accent":"#28304a","icon":"home","area":"港町のアパート"},q69:{"x":48,"y":32,"color":"#3a3a5a","accent":"#5a8aff","icon":"board","area":"駅前の交差点"},q70:{"x":46,"y":34,"color":"#7a6a8a","accent":"#3d3450","icon":"board","area":"宝石店・鑑定"},q71:{"x":52,"y":30,"color":"#2b2b3a","accent":"#c9a24a","icon":"cup","area":"深夜の広場"},q72:{"x":54,"y":24,"color":"#4a5a7a","accent":"#c9a24a","icon":"home","area":"北へ向かう駅"},q73:{"x":70,"y":6,"color":"#8a9aa8","accent":"#4a5a68","icon":"home","area":"灯ヶ峰駅"},q74:{"x":74,"y":4,"color":"#5a7a5a","accent":"#2f4a2f","icon":"home","area":"蔦の館"},q75:{"x":78,"y":4,"color":"#6a6a5a","accent":"#3a3a2a","icon":"board","area":"採石場への山道"},q76:{"x":82,"y":4,"color":"#6a5a7a","accent":"#3a2a4a","icon":"lighthouse","area":"坑道の扉"},q77:{"x":86,"y":4,"color":"#2b2b3a","accent":"#c9a24a","icon":"lighthouse","area":"灯石の坑道"},q78:{"x":90,"y":4,"color":"#1f1f2a","accent":"#e0b85a","icon":"lighthouse","area":"坑道の奥"},q79:{"x":84,"y":8,"color":"#c9c9d6","accent":"#5a5a6a","icon":"board","area":"採石場の脇道"},q80:{"x":86,"y":10,"color":"#3a3a5a","accent":"#c9a24a","icon":"lighthouse","area":"灯庫"},q81:{"x":90,"y":8,"color":"#2b3f80","accent":"#16224d","icon":"lighthouse","area":"坑道の最奥・透子"},q82:{"x":92,"y":6,"color":"#c9a24a","accent":"#6b5020","icon":"lighthouse","area":"暴れる鉱脈"},q83:{"x":94,"y":8,"color":"#c9c9d6","accent":"#c9a24a","icon":"board","area":"開かない鍵"},q84:{"x":72,"y":6,"color":"#8a9aa8","accent":"#4a5a68","icon":"home","area":"帰り道"},q85:{"x":22,"y":46,"color":"#6a5a4a","accent":"#c9a24a","icon":"cup","area":"港の朝市"},q86:{"x":46,"y":24,"color":"#5a4a5a","accent":"#c9a24a","icon":"home","area":"相談室・槐の来訪"},q87:{"x":34,"y":52,"color":"#3a3040","accent":"#c9a24a","icon":"cup","area":"糸の降る商店街"},q88:{"x":80,"y":40,"color":"#4a5a96","accent":"#28305c","icon":"lighthouse","area":"返す灯"},q89:{"x":88,"y":14,"color":"#2a2030","accent":"#e0b85a","icon":"lighthouse","area":"灯室・宵宮槐"},q90:{"x":84,"y":30,"color":"#e8eef8","accent":"#8aa0c8","icon":"lighthouse","area":"白い灯"},q91:{"x":44,"y":36,"color":"#d9b34a","accent":"#7d5f20","icon":"board","area":"宝石店の裏通り"},q92:{"x":36,"y":56,"color":"#8a6a9a","accent":"#4a3a5a","icon":"cup","area":"トワの古着屋"},q93:{"x":46,"y":34,"color":"#f0d080","accent":"#7d5f20","icon":"home","area":"宝石店の二階"},q94:{"x":52,"y":30,"color":"#c7569a","accent":"#6b2550","icon":"cup","area":"夜の駅前・冴子"},q95:{"x":46,"y":36,"color":"#fff0c0","accent":"#c9a24a","icon":"board","area":"選ぶ光"},q96:{"x":44,"y":38,"color":"#e8d8a0","accent":"#7d5f20","icon":"board","area":"本物の光"},q97:{"x":44,"y":36,"color":"#c9b27a","accent":"#6b5a30","icon":"board","area":"古いスケッチ"},q98:{"x":58,"y":20,"color":"#5a8a7a","accent":"#2a4a40","icon":"board","area":"FM宵星"},q99:{"x":18,"y":50,"color":"#c9566a","accent":"#6b2a35","icon":"cup","area":"居酒屋とまり木"},q100:{"x":22,"y":44,"color":"#4b5a7a","accent":"#c9a24a","icon":"lighthouse","area":"親石"},q101:{"x":46,"y":34,"color":"#7a6a8a","accent":"#e0b85a","icon":"board","area":"冴子の台座"},q102:{"x":20,"y":48,"color":"#f0e0b0","accent":"#7d5f31","icon":"cup","area":"新しい台座"},q103:{"x":40,"y":30,"color":"#3c4a78","accent":"#e8c56a","icon":"board","area":"夜灯ギャラリー"},q104:{"x":36,"y":34,"color":"#c9a27a","accent":"#6b4a2a","icon":"cup","area":"星のパンの手紙"},q105:{"x":41,"y":28,"color":"#2e3a5e","accent":"#e0b85a","icon":"board","area":"額縁の下"},q106:{"x":43,"y":27,"color":"#4a4f66","accent":"#c9a24a","icon":"board","area":"空の瓶"},q107:{"x":39,"y":29,"color":"#f2d58a","accent":"#7d5f31","icon":"board","area":"おやすみの読み聞かせ"},q108:{"x":38,"y":31,"color":"#e8c9a0","accent":"#7d5f31","icon":"cup","area":"灯りを消すページ"},q109:{"x":48,"y":44,"color":"#f2d58a","accent":"#7d5f31","icon":"home","area":"ひだまり保育園"},q110:{"x":28,"y":40,"color":"#6a5a8a","accent":"#e0c070","icon":"board","area":"市民ホール"},q111:{"x":68,"y":58,"color":"#4a4f66","accent":"#c9a24a","icon":"home","area":"槐の部屋"},q112:{"x":82,"y":32,"color":"#3a3040","accent":"#c9a24a","icon":"lighthouse","area":"約束の取り立て"},q113:{"x":88,"y":14,"color":"#2a2030","accent":"#e0b85a","icon":"lighthouse","area":"灯室・宵宮槐"},q114:{"x":84,"y":24,"color":"#f0e0b0","accent":"#7d5f31","icon":"lighthouse","area":"おやすみの約束"},q115:{"x":54,"y":30,"color":"#8aa0c8","accent":"#3a4a6a","icon":"board","area":"消えた灯の噂"},q116:{"x":66,"y":62,"color":"#4a5a6a","accent":"#c9a24a","icon":"board","area":"灯庫の瓶"},q117:{"x":46,"y":24,"color":"#5a4a5a","accent":"#c9a24a","icon":"home","area":"追われる槐"},q118:{"x":60,"y":74,"color":"#2a2030","accent":"#e0b85a","icon":"cup","area":"新月の市"},q119:{"x":64,"y":80,"color":"#1a1420","accent":"#f0c860","icon":"cup","area":"市守り・常夜"},q120:{"x":84,"y":20,"color":"#fff0c0","accent":"#c9a24a","icon":"lighthouse","area":"灯の還る夜"},q121:{"x":10,"y":20,"color":"#c9a27a","accent":"#6b4a2a","icon":"board","area":"湯ノ花駅"},q122:{"x":14,"y":26,"color":"#e8c9a0","accent":"#7d5f31","icon":"cup","area":"湯けむり通り"},q123:{"x":18,"y":22,"color":"#f0e0b0","accent":"#7d5f31","icon":"board","area":"灯籠の短冊"},q124:{"x":22,"y":30,"color":"#6a8aa8","accent":"#e0c070","icon":"board","area":"川べりの影"},q125:{"x":16,"y":34,"color":"#5a4a5a","accent":"#e8c56a","icon":"home","area":"月見屋"},q126:{"x":8,"y":14,"color":"#3c4a78","accent":"#e8c56a","icon":"home","area":"名前のない仲居"},q127:{"x":16,"y":36,"color":"#c9a27a","accent":"#6b4a2a","icon":"home","area":"月見屋の朝"},q128:{"x":18,"y":38,"color":"#e8c9a0","accent":"#7d5f31","icon":"home","area":"仲居の仕事"},q129:{"x":14,"y":38,"color":"#3a3040","accent":"#c9a24a","icon":"home","area":"黒い欠片"},q130:{"x":20,"y":32,"color":"#3c4a78","accent":"#e8c56a","icon":"board","area":"言うか、言わないか"},q131:{"x":15,"y":40,"color":"#6a5a8a","accent":"#e0c070","icon":"home","area":"さっちゃんの頼み"},q132:{"x":19,"y":24,"color":"#f2d58a","accent":"#7d5f31","icon":"board","area":"名前のない灯籠"},q133:{"x":6,"y":8,"color":"#c9a27a","accent":"#6b4a2a","icon":"board","area":"湯小屋へ"},q134:{"x":5,"y":5,"color":"#e8c9a0","accent":"#7d5f31","icon":"home","area":"湯守の日誌"},q135:{"x":7,"y":4,"color":"#3c4a78","accent":"#e8c56a","icon":"board","area":"夜の湯守"},q136:{"x":10,"y":3,"color":"#4a4f66","accent":"#c9a24a","icon":"board","area":"湯けむりの道"},q137:{"x":4,"y":6,"color":"#f2d58a","accent":"#7d5f31","icon":"board","area":"名前を呼ぶ"},q138:{"x":12,"y":12,"color":"#6a8aa8","accent":"#e0c070","icon":"board","area":"送り湯"},q139:{"x":22,"y":28,"color":"#f2d58a","accent":"#7d5f31","icon":"board","area":"設営の新人"},q140:{"x":24,"y":24,"color":"#c9a27a","accent":"#6b4a2a","icon":"home","area":"灯籠工房"},q141:{"x":26,"y":22,"color":"#2e3a5e","accent":"#e0b85a","icon":"home","area":"金の線の和紙"},q142:{"x":21,"y":31,"color":"#e8c9a0","accent":"#7d5f31","icon":"board","area":"ねねの失敗"},q143:{"x":24,"y":33,"color":"#3c4a78","accent":"#e8c56a","icon":"board","area":"試し流し"},q144:{"x":25,"y":26,"color":"#f0e0b0","accent":"#7d5f31","icon":"home","area":"職人の灯"},q145:{"x":16,"y":37,"color":"#1a1420","accent":"#f0c860","icon":"home","area":"ごあいさつ"},q146:{"x":23,"y":29,"color":"#e8a0c0","accent":"#7d3f5f","icon":"board","area":"ロケ隊"},q147:{"x":11,"y":2,"color":"#2a2030","accent":"#e0b85a","icon":"home","area":"山の上の宿"},q148:{"x":19,"y":21,"color":"#f2b8d0","accent":"#7d3f5f","icon":"board","area":"みゆの役"},q149:{"x":17,"y":39,"color":"#1a1420","accent":"#f0c860","icon":"home","area":"申し出"},q150:{"x":15,"y":39,"color":"#3a3040","accent":"#c9a24a","icon":"home","area":"残された灯籠"},q151:{"x":14,"y":27,"color":"#f2b8d0","accent":"#7d3f5f","icon":"cup","area":"さっちゃんの休日"},q152:{"x":9,"y":21,"color":"#8aa0c8","accent":"#3a4a6a","icon":"board","area":"観光案内"},q153:{"x":23,"y":34,"color":"#6a8aa8","accent":"#e0c070","icon":"board","area":"打ち明ける"},q154:{"x":17,"y":35,"color":"#c44a4a","accent":"#f0e0b0","icon":"home","area":"楓"},q155:{"x":25,"y":25,"color":"#f0e0b0","accent":"#7d5f31","icon":"home","area":"今のわたし"},q156:{"x":22,"y":30,"color":"#f2d58a","accent":"#c9853a","icon":"board","area":"夕焼けの約束"},q157:{"x":19,"y":23,"color":"#8a8a9a","accent":"#3a3a4a","icon":"board","area":"曇る灯籠"},q158:{"x":17,"y":41,"color":"#9a9aaa","accent":"#3a3a4a","icon":"home","area":"缶詰の漫画家"},q159:{"x":13,"y":10,"color":"#4a4f66","accent":"#c9a24a","icon":"board","area":"配管をたどる"},q160:{"x":30,"y":40,"color":"#2e3a5e","accent":"#e0b85a","icon":"board","area":"灯籠受け"},q161:{"x":32,"y":42,"color":"#f2d58a","accent":"#7d5f31","icon":"board","area":"網を解く"},q162:{"x":31,"y":44,"color":"#1a1420","accent":"#f0c860","icon":"board","area":"前日の夜"},q163:{"x":14,"y":28,"color":"#f2d58a","accent":"#c9853a","icon":"cup","area":"祭りの宵"},q164:{"x":19,"y":25,"color":"#f0e0b0","accent":"#7d5f31","icon":"board","area":"灯籠を手に"},q165:{"x":23,"y":35,"color":"#3c4a78","accent":"#f2d58a","icon":"board","area":"流す"},q166:{"x":22,"y":31,"color":"#1a1420","accent":"#f0c860","icon":"board","area":"美しい灯"},q167:{"x":24,"y":36,"color":"#fff0f0","accent":"#c44a4a","icon":"board","area":"火"},q168:{"x":25,"y":37,"color":"#ffffff","accent":"#c44a4a","icon":"board","area":"名前が燃える"},q169:{"x":24,"y":38,"color":"#ffffff","accent":"#8a8aa8","icon":"board","area":"白い火柱"},q170:{"x":23,"y":39,"color":"#f0f0ff","accent":"#8a8aa8","icon":"board","area":"呼びかけ"},q171:{"x":31,"y":46,"color":"#3c4a78","accent":"#f2d58a","icon":"board","area":"海の灯籠"},q172:{"x":22,"y":40,"color":"#f0e0d0","accent":"#7d5f31","icon":"board","area":"女将の声"},q173:{"x":25,"y":41,"color":"#1a1420","accent":"#e8e8ff","icon":"board","area":"朔夜"},q174:{"x":26,"y":42,"color":"#e8e8e8","accent":"#5a5a6a","icon":"board","area":"名前"},q175:{"x":23,"y":37,"color":"#e8e8e8","accent":"#5a5a6a","icon":"board","area":"夜明けの川べり"},q176:{"x":15,"y":42,"color":"#f0e0d0","accent":"#7d5f31","icon":"home","area":"さっちゃんの部屋"},q177:{"x":11,"y":4,"color":"#4a4f66","accent":"#c9a24a","icon":"home","area":"空っぽの宿"},q178:{"x":25,"y":27,"color":"#f0e0b0","accent":"#7d5f31","icon":"home","area":"送り火の支度"},q179:{"x":24,"y":39,"color":"#3c4a78","accent":"#f2d58a","icon":"board","area":"送り火"},q180:{"x":9,"y":22,"color":"#8aa0c8","accent":"#3a4a6a","icon":"board","area":"帰り道"},q181:{"x":44,"y":38,"color":"#e8e8f0","accent":"#2a2030","icon":"cup","area":"わかばの投稿"},q182:{"x":42,"y":40,"color":"#f0f0f0","accent":"#2a2030","icon":"home","area":"外れないお面"},q183:{"x":90,"y":46,"color":"#3a2a5a","accent":"#ff6ac0","icon":"board","area":"鳴海へ"},q184:{"x":92,"y":40,"color":"#2a1a4a","accent":"#ff6ac0","icon":"cup","area":"ネオン坂"},q185:{"x":94,"y":34,"color":"#1a1030","accent":"#ffffff","icon":"board","area":"仮面の列"},q186:{"x":95,"y":30,"color":"#1a1030","accent":"#8ac0ff","icon":"board","area":"屋上の人影"},q187:{"x":93,"y":36,"color":"#e8e0f0","accent":"#2a2030","icon":"board","area":"夜明けの劇場"},q188:{"x":88,"y":50,"color":"#5a5a6a","accent":"#8ac0ff","icon":"home","area":"凪の宿"},q189:{"x":96,"y":42,"color":"#3a3a4a","accent":"#c0c0ff","icon":"home","area":"閉じたスタジオ"},q190:{"x":86,"y":56,"color":"#3c4a78","accent":"#f2d58a","icon":"board","area":"理由は聞かないで"},q191:{"x":94,"y":33,"color":"#1a1030","accent":"#ffffff","icon":"board","area":"お面の凪"},q192:{"x":93,"y":32,"color":"#1a1030","accent":"#8ac0ff","icon":"board","area":"外したお面"},q193:{"x":91,"y":41,"color":"#4a2a5a","accent":"#ff8ad0","icon":"cup","area":"バー「LUNA」"},q194:{"x":93,"y":38,"color":"#e8e8f0","accent":"#2a2030","icon":"cup","area":"露店の女主人"},q195:{"x":94,"y":35,"color":"#f0f0f0","accent":"#2a2030","icon":"board","area":"箱のお面"},q196:{"x":89,"y":38,"color":"#3a3a5a","accent":"#c0c0ff","icon":"board","area":"屋上の学生"},q197:{"x":91,"y":42,"color":"#4a2a5a","accent":"#ffd36e","icon":"cup","area":"振り付け「∞」"},q198:{"x":90,"y":42,"color":"#101010","accent":"#ffffff","icon":"cup","area":"裏返しのお面"},q199:{"x":87,"y":52,"color":"#f2b8d0","accent":"#c44a8a","icon":"board","area":"一座の舞台"},q200:{"x":86,"y":54,"color":"#e8c9a0","accent":"#7d5f31","icon":"home","area":"憧れの名前"},q201:{"x":84,"y":56,"color":"#5a5a6a","accent":"#8ac0ff","icon":"board","area":"凪と舞"},q202:{"x":86,"y":53,"color":"#f0e0c0","accent":"#2a2030","icon":"home","area":"色あせたチラシ"},q203:{"x":88,"y":51,"color":"#3a2a5a","accent":"#ffd36e","icon":"board","area":"港の踊り"},q204:{"x":85,"y":50,"color":"#101010","accent":"#ffffff","icon":"board","area":"屋上の黒いお面"},q205:{"x":94,"y":31,"color":"#3a2020","accent":"#e0b85a","icon":"board","area":"招待"},q206:{"x":95,"y":29,"color":"#101010","accent":"#ffffff","icon":"board","area":"暗い舞台"},q207:{"x":96,"y":28,"color":"#101010","accent":"#f2b8d0","icon":"board","area":"舞とSHION∞"},q208:{"x":96,"y":27,"color":"#101010","accent":"#c0c0ff","icon":"board","area":"忘れさせる理由"},q209:{"x":95,"y":26,"color":"#101010","accent":"#8ac0ff","icon":"board","area":"凪の一歩"},q210:{"x":94,"y":26,"color":"#101010","accent":"#ffd36e","icon":"board","area":"仮面の下"},q211:{"x":88,"y":49,"color":"#5a5a6a","accent":"#8ac0ff","icon":"home","area":"凪の話"},q212:{"x":87,"y":50,"color":"#3a3a4a","accent":"#c0c0ff","icon":"home","area":"最後の夜"},q213:{"x":85,"y":57,"color":"#3c4a78","accent":"#f2d58a","icon":"board","area":"忘れたかったもの"},q214:{"x":86,"y":55,"color":"#f2b8d0","accent":"#c44a8a","icon":"home","area":"舞の決意"},q215:{"x":96,"y":43,"color":"#3a3a4a","accent":"#ffd36e","icon":"home","area":"凪の膝"},q216:{"x":92,"y":39,"color":"#2a1a4a","accent":"#ff6ac0","icon":"board","area":"ふたたび零時へ"},q217:{"x":94,"y":32,"color":"#1a1420","accent":"#f0c860","icon":"board","area":"常夜の挨拶"},q218:{"x":95,"y":31,"color":"#1a1420","accent":"#e0a060","icon":"board","area":"残り火"},q219:{"x":95,"y":30,"color":"#1a1420","accent":"#c44a4a","icon":"board","area":"燃え種"},q220:{"x":96,"y":30,"color":"#1a1420","accent":"#e8e8ff","icon":"board","area":"止める方法"},q221:{"x":96,"y":28,"color":"#101010","accent":"#ffffff","icon":"board","area":"シオンに伝える"},q222:{"x":95,"y":28,"color":"#101010","accent":"#f0c860","icon":"board","area":"明日の舞台"},q223:{"x":93,"y":31,"color":"#3a2020","accent":"#e0b85a","icon":"board","area":"最後の舞台へ"},q224:{"x":97,"y":30,"color":"#2a2030","accent":"#c0c0ff","icon":"board","area":"常夜を探す"},q225:{"x":96,"y":27,"color":"#101010","accent":"#ffd36e","icon":"board","area":"三人の∞"},q226:{"x":95,"y":25,"color":"#101010","accent":"#8ac0ff","icon":"board","area":"戻りかけるもの"},q227:{"x":96,"y":26,"color":"#fff0f0","accent":"#101010","icon":"board","area":"火"},q228:{"x":94,"y":27,"color":"#ffffff","accent":"#101010","icon":"board","area":"燃える舞台"},q229:{"x":96,"y":26,"color":"#ffffff","accent":"#101010","icon":"board","area":"最後の一曲"},q230:{"x":95,"y":26,"color":"#f0f0f0","accent":"#101010","icon":"board","area":"戻ってくる記憶"},q231:{"x":94,"y":25,"color":"#f2d58a","accent":"#101010","icon":"board","area":"海辺の町の夏"},q232:{"x":95,"y":24,"color":"#f2b8d0","accent":"#101010","icon":"board","area":"舞へ"},q233:{"x":96,"y":24,"color":"#101010","accent":"#ffffff","icon":"board","area":"燃え尽きる灯"},q234:{"x":95,"y":23,"color":"#e8e8e8","accent":"#5a5a6a","icon":"board","area":"わたしの名前"},q235:{"x":95,"y":27,"color":"#e8e8e8","accent":"#5a5a6a","icon":"board","area":"夜明けの劇場"},q236:{"x":92,"y":38,"color":"#2a1a4a","accent":"#ffffff","icon":"cup","area":"割れるお面"},q237:{"x":91,"y":42,"color":"#4a2a5a","accent":"#ffb040","icon":"cup","area":"LUNAのママ"},q238:{"x":87,"y":53,"color":"#3c4a78","accent":"#f2d58a","icon":"board","area":"還る灯"},q239:{"x":85,"y":58,"color":"#3c4a78","accent":"#ffffff","icon":"board","area":"送る"},q240:{"x":96,"y":44,"color":"#3a3a4a","accent":"#ffd36e","icon":"home","area":"次の町へ"},q241:{"x":72,"y":70,"color":"#f0e0c0","accent":"#7d5f31","icon":"board","area":"浜の行商人"},q242:{"x":80,"y":30,"color":"#e8d0c0","accent":"#5a3a2a","icon":"lighthouse","area":"預けたもの"},q243:{"x":82,"y":26,"color":"#c0a080","accent":"#5a3a2a","icon":"lighthouse","area":"売らずに歩いた町"},q244:{"x":46,"y":24,"color":"#5a4a5a","accent":"#c9a24a","icon":"home","area":"残り火の重さ"},q245:{"x":81,"y":31,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"迎え"},q246:{"x":80,"y":32,"color":"#f0e0c0","accent":"#c9a24a","icon":"lighthouse","area":"今度だけ"},q247:{"x":30,"y":20,"color":"#1a1420","accent":"#f0c860","icon":"cup","area":"喫茶店の客"},q248:{"x":29,"y":21,"color":"#1a1420","accent":"#e0a060","icon":"cup","area":"宣言"},q249:{"x":80,"y":30,"color":"#e8d0c0","accent":"#5a3a2a","icon":"lighthouse","area":"槐の揺らぎ"},q250:{"x":46,"y":25,"color":"#101010","accent":"#f0c860","icon":"home","area":"期限"},q251:{"x":44,"y":36,"color":"#f2b8d0","accent":"#c44a8a","icon":"cup","area":"宵星じゅうの影"},q252:{"x":84,"y":22,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"見る側の目"},q253:{"x":54,"y":30,"color":"#8aa0c8","accent":"#3a4a6a","icon":"board","area":"駅前の影"},q254:{"x":46,"y":26,"color":"#9a9aaa","accent":"#3a3a4a","icon":"home","area":"るいの地図"},q255:{"x":60,"y":20,"color":"#f2d58a","accent":"#7d5f31","icon":"board","area":"ねねの段取り"},q256:{"x":55,"y":31,"color":"#3c4a78","accent":"#e8c56a","icon":"board","area":"ゆきのの手帳"},q257:{"x":72,"y":72,"color":"#1a1420","accent":"#f0c860","icon":"board","area":"浜の波"},q258:{"x":74,"y":70,"color":"#3a3040","accent":"#c9a24a","icon":"board","area":"探し物"},q259:{"x":52,"y":32,"color":"#c0c0c8","accent":"#3a3a4a","icon":"board","area":"宝石店へ"},q260:{"x":44,"y":36,"color":"#e0c0e0","accent":"#7d3f7d","icon":"home","area":"鈴の中"},q261:{"x":45,"y":37,"color":"#e0c0e0","accent":"#c44a4a","icon":"home","area":"壊せるか"},q262:{"x":88,"y":14,"color":"#f2d58a","accent":"#7d5f31","icon":"lighthouse","area":"祖母の覚え書き"},q263:{"x":44,"y":38,"color":"#1a1420","accent":"#f0c860","icon":"home","area":"奪いに来る"},q264:{"x":45,"y":36,"color":"#f0e0f0","accent":"#c9a24a","icon":"home","area":"壊す前に"},q265:{"x":84,"y":22,"color":"#f2e6d0","accent":"#7d5f31","icon":"home","area":"預かっていたもの"},q266:{"x":80,"y":34,"color":"#3c4a78","accent":"#c9a24a","icon":"board","area":"売った人と買った人"},q267:{"x":88,"y":16,"color":"#2a3150","accent":"#f0c860","icon":"lighthouse","area":"灯台の歌"},q268:{"x":88,"y":13,"color":"#1a2440","accent":"#f2d58a","icon":"lighthouse","area":"歌い返した誰か"},q269:{"x":78,"y":40,"color":"#f2c8a0","accent":"#7d5f31","icon":"board","area":"決める"},q270:{"x":84,"y":22,"color":"#1a1420","accent":"#f0c860","icon":"home","area":"新月まで三日"},q271:{"x":34,"y":63,"color":"#c9566a","accent":"#6b2a35","icon":"cup","area":"石を借りに"},q272:{"x":88,"y":16,"color":"#2a3150","accent":"#f0c860","icon":"lighthouse","area":"灯室へ"},q273:{"x":88,"y":13,"color":"#f2d58a","accent":"#7d5f31","icon":"lighthouse","area":"鳴る鈴"},q274:{"x":89,"y":12,"color":"#101010","accent":"#f0c860","icon":"lighthouse","area":"常夜の写し"},q275:{"x":88,"y":14,"color":"#fff0c0","accent":"#c9a24a","icon":"lighthouse","area":"海へ"},q276:{"x":78,"y":40,"color":"#f2c8a0","accent":"#7d5f31","icon":"board","area":"鈴のあと"},q277:{"x":64,"y":80,"color":"#4b5a7a","accent":"#f0c860","icon":"rail","area":"埋立地へ"},q278:{"x":62,"y":78,"color":"#2a2030","accent":"#f0c860","icon":"cup","area":"市の跡"},q279:{"x":60,"y":76,"color":"#1a1420","accent":"#f0c860","icon":"board","area":"見る側"},q280:{"x":66,"y":82,"color":"#3a3a4a","accent":"#f0c860","icon":"board","area":"眠る配達人"},q281:{"x":64,"y":84,"color":"#101010","accent":"#f0c860","icon":"board","area":"黒い提灯"},q282:{"x":70,"y":86,"color":"#2e3a5e","accent":"#f0c860","icon":"home","area":"新月の朝"},q283:{"x":64,"y":80,"color":"#2a2030","accent":"#f0c860","icon":"cup","area":"市の入口"},q284:{"x":62,"y":78,"color":"#1a1420","accent":"#f0c860","icon":"cup","area":"娯楽"},q285:{"x":60,"y":76,"color":"#101010","accent":"#f0c860","icon":"cup","area":"欠片の提灯"},q286:{"x":66,"y":82,"color":"#c44a4a","accent":"#f0c860","icon":"cup","area":"剥がれる"},q287:{"x":64,"y":84,"color":"#1a1420","accent":"#f0c860","icon":"cup","area":"市守り・常夜"},q288:{"x":70,"y":86,"color":"#3a3a4a","accent":"#f0c860","icon":"board","area":"見る側の女"},q289:{"x":64,"y":80,"color":"#ffffff","accent":"#f0c860","icon":"board","area":"着火"},q290:{"x":62,"y":78,"color":"#f0e0d0","accent":"#f0c860","icon":"board","area":"誰も燃やさせない"},q291:{"x":60,"y":76,"color":"#e8e8ff","accent":"#f0c860","icon":"board","area":"常夜の灯"},q292:{"x":66,"y":82,"color":"#c0c0c8","accent":"#f0c860","icon":"board","area":"灰"},q293:{"x":64,"y":84,"color":"#fff0c0","accent":"#f0c860","icon":"board","area":"提灯の人"},q294:{"x":70,"y":86,"color":"#f2c8a0","accent":"#f0c860","icon":"cup","area":"夜明けの市"},q295:{"x":64,"y":80,"color":"#e8eef8","accent":"#f0c860","icon":"home","area":"目を覚ます人たち"},q296:{"x":62,"y":78,"color":"#c9566a","accent":"#f0c860","icon":"cup","area":"約束の打ち上げ"},q297:{"x":60,"y":76,"color":"#f2d58a","accent":"#f0c860","icon":"lighthouse","area":"海へ送る"},q298:{"x":66,"y":82,"color":"#f2c8a0","accent":"#f0c860","icon":"board","area":"ショールの人"},q299:{"x":64,"y":84,"color":"#8698c1","accent":"#f0c860","icon":"rail","area":"行商人の背中"},q300:{"x":70,"y":86,"color":"#2a3150","accent":"#f0c860","icon":"lighthouse","area":"折り返し"},q301:{"x":46,"y":40,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"縫いかけの衣装"},q302:{"x":44,"y":42,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"添え状"},q303:{"x":70,"y":30,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"姉のこと"},q304:{"x":30,"y":60,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"消印"},q305:{"x":84,"y":22,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"透子の心配"},q306:{"x":66,"y":82,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"出発"},q307:{"x":10,"y":10,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"持ち寄られる古着"},q308:{"x":12,"y":13,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"古着の蔵"},q309:{"x":14,"y":16,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"ハルカの縫い目"},q310:{"x":16,"y":10,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"織元の門"},q311:{"x":18,"y":13,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"曇った灯"},q312:{"x":20,"y":16,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"工房の窓"},q313:{"x":10,"y":10,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"端切れの人形"},q314:{"x":12,"y":13,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"配達人だった人"},q315:{"x":14,"y":16,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"二種類の縫い目"},q316:{"x":16,"y":10,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"夜の光"},q317:{"x":18,"y":13,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"証拠のない夜明け"},q318:{"x":20,"y":16,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"疑い"},q319:{"x":10,"y":10,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"帰って"},q320:{"x":12,"y":13,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"拾った人"},q321:{"x":14,"y":16,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"工房の戸"},q322:{"x":16,"y":10,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"姉妹"},q323:{"x":18,"y":13,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"綴のこと"},q324:{"x":20,"y":16,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"小包の理由"},q325:{"x":10,"y":10,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"わたしのじゃない"},q326:{"x":12,"y":13,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"穴"},q327:{"x":14,"y":16,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"小さな手"},q328:{"x":16,"y":10,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"残り火"},q329:{"x":18,"y":13,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"佐和の言葉"},q330:{"x":20,"y":16,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"霧の向こう"},q331:{"x":10,"y":10,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"留守の工房"},q332:{"x":12,"y":13,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"写し取った紙"},q333:{"x":14,"y":16,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"古い写真"},q334:{"x":16,"y":10,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"知らない娘"},q335:{"x":18,"y":13,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"櫓の縫い目"},q336:{"x":20,"y":16,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"消えたハルカ"},q337:{"x":10,"y":10,"color":"#e86a3a","accent":"#7d5f31","icon":"board","area":"火が上がる"},q338:{"x":12,"y":13,"color":"#e86a3a","accent":"#7d5f31","icon":"board","area":"流れる灯"},q339:{"x":14,"y":16,"color":"#e86a3a","accent":"#7d5f31","icon":"board","area":"綴の告白"},q340:{"x":16,"y":10,"color":"#e86a3a","accent":"#7d5f31","icon":"board","area":"佐和"},q341:{"x":18,"y":13,"color":"#e86a3a","accent":"#7d5f31","icon":"board","area":"仕立て屋・綴"},q342:{"x":20,"y":16,"color":"#e86a3a","accent":"#7d5f31","icon":"board","area":"頂へ"},q343:{"x":10,"y":10,"color":"#e86a3a","accent":"#7d5f31","icon":"board","area":"提灯の影"},q344:{"x":12,"y":13,"color":"#e86a3a","accent":"#7d5f31","icon":"board","area":"ほどける糸"},q345:{"x":14,"y":16,"color":"#e86a3a","accent":"#7d5f31","icon":"board","area":"燃え上がる残り火"},q346:{"x":16,"y":10,"color":"#e86a3a","accent":"#7d5f31","icon":"board","area":"抱きしめる"},q347:{"x":18,"y":13,"color":"#e86a3a","accent":"#7d5f31","icon":"board","area":"火のつきかけたハルカ"},q348:{"x":20,"y":16,"color":"#e86a3a","accent":"#7d5f31","icon":"board","area":"まだ、できてない"},q349:{"x":10,"y":10,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"燃え残り"},q350:{"x":12,"y":13,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"なぜ"},q351:{"x":14,"y":16,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"帰る灯"},q352:{"x":16,"y":10,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"呼ぶくらいは"},q353:{"x":18,"y":13,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"綴の旅立ち"},q354:{"x":20,"y":16,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"目を覚ます"},q355:{"x":14,"y":14,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"決める"},q356:{"x":14,"y":16,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"姉妹の針"},q357:{"x":16,"y":14,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"織元の約束"},q358:{"x":15,"y":15,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"胸騒ぎ"},q359:{"x":12,"y":18,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"名札"},q360:{"x":60,"y":80,"color":"#d9c7a8","accent":"#7d5f31","icon":"board","area":"宵星へ"},q361:{"x":71,"y":31,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"白い提灯"},q362:{"x":76,"y":34,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"白い提灯"},q363:{"x":81,"y":25,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"白い提灯"},q364:{"x":72,"y":28,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"白い提灯"},q365:{"x":77,"y":31,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"白い提灯"},q366:{"x":82,"y":34,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"白い提灯"},q367:{"x":74,"y":26,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"夜市の子"},q368:{"x":79,"y":29,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"夜市の子"},q369:{"x":70,"y":32,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"夜市の子"},q370:{"x":75,"y":35,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"夜市の子"},q371:{"x":80,"y":26,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"夜市の子"},q372:{"x":71,"y":29,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"夜市の子"},q373:{"x":77,"y":33,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"待つ感覚"},q374:{"x":82,"y":24,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"待つ感覚"},q375:{"x":73,"y":27,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"待つ感覚"},q376:{"x":78,"y":30,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"待つ感覚"},q377:{"x":83,"y":33,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"待つ感覚"},q378:{"x":74,"y":24,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"待つ感覚"},q379:{"x":80,"y":28,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"おぼえてもらえるよ"},q380:{"x":71,"y":31,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"おぼえてもらえるよ"},q381:{"x":76,"y":34,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"おぼえてもらえるよ"},q382:{"x":81,"y":25,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"おぼえてもらえるよ"},q383:{"x":72,"y":28,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"おぼえてもらえるよ"},q384:{"x":77,"y":31,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"おぼえてもらえるよ"},q385:{"x":83,"y":35,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"誘い"},q386:{"x":74,"y":26,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"誘い"},q387:{"x":79,"y":29,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"誘い"},q388:{"x":70,"y":32,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"誘い"},q389:{"x":75,"y":35,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"誘い"},q390:{"x":80,"y":26,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"誘い"},q391:{"x":72,"y":30,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"決裂"},q392:{"x":77,"y":33,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"決裂"},q393:{"x":82,"y":24,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"決裂"},q394:{"x":73,"y":27,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"決裂"},q395:{"x":78,"y":30,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"決裂"},q396:{"x":83,"y":33,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"決裂"},q397:{"x":75,"y":25,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"閉じ市"},q398:{"x":80,"y":28,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"閉じ市"},q399:{"x":71,"y":31,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"閉じ市"},q400:{"x":76,"y":34,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"閉じ市"},q401:{"x":81,"y":25,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"閉じ市"},q402:{"x":72,"y":28,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"閉じ市"},q403:{"x":78,"y":32,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"白い火"},q404:{"x":83,"y":35,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"白い火"},q405:{"x":74,"y":26,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"白い火"},q406:{"x":79,"y":29,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"白い火"},q407:{"x":70,"y":32,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"白い火"},q408:{"x":75,"y":35,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"白い火"},q409:{"x":81,"y":27,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"また来るね"},q410:{"x":72,"y":30,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"また来るね"},q411:{"x":77,"y":33,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"また来るね"},q412:{"x":82,"y":24,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"また来るね"},q413:{"x":73,"y":27,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"また来るね"},q414:{"x":78,"y":30,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"また来るね"},q415:{"x":70,"y":34,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"名前"},q416:{"x":75,"y":25,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"名前"},q417:{"x":80,"y":28,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"名前"},q418:{"x":71,"y":31,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"名前"},q419:{"x":76,"y":34,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"名前"},q420:{"x":81,"y":25,"color":"#c9b6e0","accent":"#5b3f86","icon":"board","area":"名前"},q421:{"x":23,"y":15,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"山のほうへ"},q422:{"x":28,"y":18,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"山のほうへ"},q423:{"x":33,"y":21,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"山のほうへ"},q424:{"x":24,"y":12,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"山のほうへ"},q425:{"x":29,"y":15,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"山のほうへ"},q426:{"x":20,"y":18,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"山のほうへ"},q427:{"x":26,"y":10,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"眠れない村"},q428:{"x":31,"y":13,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"眠れない村"},q429:{"x":22,"y":16,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"眠れない村"},q430:{"x":27,"y":19,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"眠れない村"},q431:{"x":32,"y":10,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"眠れない村"},q432:{"x":23,"y":13,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"眠れない村"},q433:{"x":29,"y":17,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"白い提灯、ふたたび"},q434:{"x":20,"y":20,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"白い提灯、ふたたび"},q435:{"x":25,"y":11,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"白い提灯、ふたたび"},q436:{"x":30,"y":14,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"白い提灯、ふたたび"},q437:{"x":21,"y":17,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"白い提灯、ふたたび"},q438:{"x":26,"y":20,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"白い提灯、ふたたび"},q439:{"x":32,"y":12,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"ショール"},q440:{"x":23,"y":15,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"ショール"},q441:{"x":28,"y":18,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"ショール"},q442:{"x":33,"y":21,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"ショール"},q443:{"x":24,"y":12,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"ショール"},q444:{"x":29,"y":15,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"ショール"},q445:{"x":21,"y":19,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"夜市の帳面"},q446:{"x":26,"y":10,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"夜市の帳面"},q447:{"x":31,"y":13,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"夜市の帳面"},q448:{"x":22,"y":16,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"夜市の帳面"},q449:{"x":27,"y":19,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"夜市の帳面"},q450:{"x":32,"y":10,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"夜市の帳面"},q451:{"x":24,"y":14,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"おねえちゃんたち"},q452:{"x":29,"y":17,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"おねえちゃんたち"},q453:{"x":20,"y":20,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"おねえちゃんたち"},q454:{"x":25,"y":11,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"おねえちゃんたち"},q455:{"x":30,"y":14,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"おねえちゃんたち"},q456:{"x":21,"y":17,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"おねえちゃんたち"},q457:{"x":27,"y":21,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"回収人"},q458:{"x":32,"y":12,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"回収人"},q459:{"x":23,"y":15,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"回収人"},q460:{"x":28,"y":18,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"回収人"},q461:{"x":33,"y":21,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"回収人"},q462:{"x":24,"y":12,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"回収人"},q463:{"x":30,"y":16,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"雪の夜"},q464:{"x":21,"y":19,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"雪の夜"},q465:{"x":26,"y":10,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"雪の夜"},q466:{"x":31,"y":13,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"雪の夜"},q467:{"x":22,"y":16,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"雪の夜"},q468:{"x":27,"y":19,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"雪の夜"},q469:{"x":33,"y":11,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"口ずさむ"},q470:{"x":24,"y":14,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"口ずさむ"},q471:{"x":29,"y":17,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"口ずさむ"},q472:{"x":20,"y":20,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"口ずさむ"},q473:{"x":25,"y":11,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"口ずさむ"},q474:{"x":30,"y":14,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"口ずさむ"},q475:{"x":22,"y":18,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"もういちど旅へ"},q476:{"x":27,"y":21,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"もういちど旅へ"},q477:{"x":32,"y":12,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"もういちど旅へ"},q478:{"x":23,"y":15,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"もういちど旅へ"},q479:{"x":28,"y":18,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"もういちど旅へ"},q480:{"x":33,"y":21,"color":"#cfe0ea","accent":"#3d5f7a","icon":"board","area":"もういちど旅へ"},q481:{"x":65,"y":53,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"つぎは、とうこ"},q482:{"x":70,"y":56,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"つぎは、とうこ"},q483:{"x":61,"y":59,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"つぎは、とうこ"},q484:{"x":66,"y":50,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"つぎは、とうこ"},q485:{"x":71,"y":53,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"つぎは、とうこ"},q486:{"x":62,"y":56,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"つぎは、とうこ"},q487:{"x":68,"y":60,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"紬ヶ丘から"},q488:{"x":73,"y":51,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"紬ヶ丘から"},q489:{"x":64,"y":54,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"紬ヶ丘から"},q490:{"x":69,"y":57,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"紬ヶ丘から"},q491:{"x":60,"y":60,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"紬ヶ丘から"},q492:{"x":65,"y":51,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"紬ヶ丘から"},q493:{"x":71,"y":55,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"おほしさまのボタン"},q494:{"x":62,"y":58,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"おほしさまのボタン"},q495:{"x":67,"y":61,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"おほしさまのボタン"},q496:{"x":72,"y":52,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"おほしさまのボタン"},q497:{"x":63,"y":55,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"おほしさまのボタン"},q498:{"x":68,"y":58,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"おほしさまのボタン"},q499:{"x":60,"y":50,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えてもいい"},q500:{"x":65,"y":53,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えてもいい"},q501:{"x":70,"y":56,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えてもいい"},q502:{"x":61,"y":59,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えてもいい"},q503:{"x":66,"y":50,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えてもいい"},q504:{"x":71,"y":53,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えてもいい"},q505:{"x":63,"y":57,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"身代わり"},q506:{"x":68,"y":60,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"身代わり"},q507:{"x":73,"y":51,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"身代わり"},q508:{"x":64,"y":54,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"身代わり"},q509:{"x":69,"y":57,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"身代わり"},q510:{"x":60,"y":60,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"身代わり"},q511:{"x":66,"y":52,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えながら"},q512:{"x":71,"y":55,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えながら"},q513:{"x":62,"y":58,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えながら"},q514:{"x":67,"y":61,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えながら"},q515:{"x":72,"y":52,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えながら"},q516:{"x":63,"y":55,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えながら"},q517:{"x":69,"y":59,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えるハルカ"},q518:{"x":60,"y":50,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えるハルカ"},q519:{"x":65,"y":53,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えるハルカ"},q520:{"x":70,"y":56,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えるハルカ"},q521:{"x":61,"y":59,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えるハルカ"},q522:{"x":66,"y":50,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"燃えるハルカ"},q523:{"x":72,"y":54,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"大きくなったら"},q524:{"x":63,"y":57,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"大きくなったら"},q525:{"x":68,"y":60,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"大きくなったら"},q526:{"x":73,"y":51,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"大きくなったら"},q527:{"x":64,"y":54,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"大きくなったら"},q528:{"x":69,"y":57,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"大きくなったら"},q529:{"x":61,"y":61,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"見送り"},q530:{"x":66,"y":52,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"見送り"},q531:{"x":71,"y":55,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"見送り"},q532:{"x":62,"y":58,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"見送り"},q533:{"x":67,"y":61,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"見送り"},q534:{"x":72,"y":52,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"見送り"},q535:{"x":64,"y":56,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"小さな服の跡"},q536:{"x":69,"y":59,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"小さな服の跡"},q537:{"x":60,"y":50,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"小さな服の跡"},q538:{"x":65,"y":53,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"小さな服の跡"},q539:{"x":70,"y":56,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"小さな服の跡"},q540:{"x":61,"y":59,"color":"#f3e3c3","accent":"#8a5a2b","icon":"board","area":"小さな服の跡"},q541:{"x":67,"y":51,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"灯の部屋"},q542:{"x":72,"y":54,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"灯の部屋"},q543:{"x":63,"y":57,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"灯の部屋"},q544:{"x":68,"y":60,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"灯の部屋"},q545:{"x":73,"y":51,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"灯の部屋"},q546:{"x":64,"y":54,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"灯の部屋"},q547:{"x":70,"y":58,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"忘れられたものの町"},q548:{"x":61,"y":61,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"忘れられたものの町"},q549:{"x":66,"y":52,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"忘れられたものの町"},q550:{"x":71,"y":55,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"忘れられたものの町"},q551:{"x":62,"y":58,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"忘れられたものの町"},q552:{"x":67,"y":61,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"忘れられたものの町"},q553:{"x":73,"y":53,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"なぜ、お前が外にいる"},q554:{"x":64,"y":56,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"なぜ、お前が外にいる"},q555:{"x":69,"y":59,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"なぜ、お前が外にいる"},q556:{"x":60,"y":50,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"なぜ、お前が外にいる"},q557:{"x":65,"y":53,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"なぜ、お前が外にいる"},q558:{"x":70,"y":56,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"なぜ、お前が外にいる"},q559:{"x":62,"y":60,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"願い"},q560:{"x":67,"y":51,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"願い"},q561:{"x":72,"y":54,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"願い"},q562:{"x":63,"y":57,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"願い"},q563:{"x":68,"y":60,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"願い"},q564:{"x":73,"y":51,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"願い"},q565:{"x":65,"y":55,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"闇"},q566:{"x":70,"y":58,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"闇"},q567:{"x":61,"y":61,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"闇"},q568:{"x":66,"y":52,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"闇"},q569:{"x":71,"y":55,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"闇"},q570:{"x":62,"y":58,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"闇"},q571:{"x":68,"y":50,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"星灯の中の灯"},q572:{"x":73,"y":53,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"星灯の中の灯"},q573:{"x":64,"y":56,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"星灯の中の灯"},q574:{"x":69,"y":59,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"星灯の中の灯"},q575:{"x":60,"y":50,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"星灯の中の灯"},q576:{"x":65,"y":53,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"星灯の中の灯"},q577:{"x":71,"y":57,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"あの方"},q578:{"x":62,"y":60,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"あの方"},q579:{"x":67,"y":51,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"あの方"},q580:{"x":72,"y":54,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"あの方"},q581:{"x":63,"y":57,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"あの方"},q582:{"x":68,"y":60,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"あの方"},q583:{"x":60,"y":52,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"正体"},q584:{"x":65,"y":55,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"正体"},q585:{"x":70,"y":58,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"正体"},q586:{"x":61,"y":61,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"正体"},q587:{"x":66,"y":52,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"正体"},q588:{"x":71,"y":55,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"正体"},q589:{"x":63,"y":59,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"ひかり"},q590:{"x":68,"y":50,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"ひかり"},q591:{"x":73,"y":53,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"ひかり"},q592:{"x":64,"y":56,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"ひかり"},q593:{"x":69,"y":59,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"ひかり"},q594:{"x":60,"y":50,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"ひかり"},q595:{"x":66,"y":54,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"灯守り"},q596:{"x":71,"y":57,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"灯守り"},q597:{"x":62,"y":60,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"灯守り"},q598:{"x":67,"y":51,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"灯守り"},q599:{"x":72,"y":54,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"灯守り"},q600:{"x":63,"y":57,"color":"#c9d8ef","accent":"#2b4a8a","icon":"board","area":"灯守り"},q601:{"x":19,"y":71,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"戻らない灯"},q602:{"x":10,"y":62,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"戻らない灯"},q603:{"x":15,"y":65,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"戻らない灯"},q604:{"x":20,"y":68,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"戻らない灯"},q605:{"x":11,"y":71,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"戻らない灯"},q606:{"x":16,"y":62,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"戻らない灯"},q607:{"x":22,"y":66,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"白波町"},q608:{"x":13,"y":69,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"白波町"},q609:{"x":18,"y":60,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"白波町"},q610:{"x":23,"y":63,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"白波町"},q611:{"x":14,"y":66,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"白波町"},q612:{"x":19,"y":69,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"白波町"},q613:{"x":11,"y":61,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯台守"},q614:{"x":16,"y":64,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯台守"},q615:{"x":21,"y":67,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯台守"},q616:{"x":12,"y":70,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯台守"},q617:{"x":17,"y":61,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯台守"},q618:{"x":22,"y":64,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯台守"},q619:{"x":14,"y":68,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"さっちゃんのこえ"},q620:{"x":19,"y":71,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"さっちゃんのこえ"},q621:{"x":10,"y":62,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"さっちゃんのこえ"},q622:{"x":15,"y":65,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"さっちゃんのこえ"},q623:{"x":20,"y":68,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"さっちゃんのこえ"},q624:{"x":11,"y":71,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"さっちゃんのこえ"},q625:{"x":17,"y":63,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"忘れ潮"},q626:{"x":22,"y":66,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"忘れ潮"},q627:{"x":13,"y":69,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"忘れ潮"},q628:{"x":18,"y":60,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"忘れ潮"},q629:{"x":23,"y":63,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"忘れ潮"},q630:{"x":14,"y":66,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"忘れ潮"},q631:{"x":20,"y":70,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯台守の姿"},q632:{"x":11,"y":61,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯台守の姿"},q633:{"x":16,"y":64,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯台守の姿"},q634:{"x":21,"y":67,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯台守の姿"},q635:{"x":12,"y":70,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯台守の姿"},q636:{"x":17,"y":61,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯台守の姿"},q637:{"x":23,"y":65,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"泣いていい"},q638:{"x":14,"y":68,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"泣いていい"},q639:{"x":19,"y":71,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"泣いていい"},q640:{"x":10,"y":62,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"泣いていい"},q641:{"x":15,"y":65,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"泣いていい"},q642:{"x":20,"y":68,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"泣いていい"},q643:{"x":12,"y":60,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯を入れる"},q644:{"x":17,"y":63,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯を入れる"},q645:{"x":22,"y":66,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯を入れる"},q646:{"x":13,"y":69,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯を入れる"},q647:{"x":18,"y":60,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯を入れる"},q648:{"x":23,"y":63,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"灯を入れる"},q649:{"x":15,"y":67,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"海鳴り"},q650:{"x":20,"y":70,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"海鳴り"},q651:{"x":11,"y":61,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"海鳴り"},q652:{"x":16,"y":64,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"海鳴り"},q653:{"x":21,"y":67,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"海鳴り"},q654:{"x":12,"y":70,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"海鳴り"},q655:{"x":18,"y":62,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"さっちゃん"},q656:{"x":23,"y":65,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"さっちゃん"},q657:{"x":14,"y":68,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"さっちゃん"},q658:{"x":19,"y":71,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"さっちゃん"},q659:{"x":10,"y":62,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"さっちゃん"},q660:{"x":15,"y":65,"color":"#cfe3ee","accent":"#2b5a7a","icon":"lighthouse","area":"さっちゃん"},q661:{"x":91,"y":49,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"ネオンの拍子"},q662:{"x":82,"y":40,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"ネオンの拍子"},q663:{"x":87,"y":43,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"ネオンの拍子"},q664:{"x":92,"y":46,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"ネオンの拍子"},q665:{"x":83,"y":49,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"ネオンの拍子"},q666:{"x":88,"y":40,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"ネオンの拍子"},q667:{"x":80,"y":44,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"月兎島"},q668:{"x":85,"y":47,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"月兎島"},q669:{"x":90,"y":50,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"月兎島"},q670:{"x":81,"y":41,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"月兎島"},q671:{"x":86,"y":44,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"月兎島"},q672:{"x":91,"y":47,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"月兎島"},q673:{"x":83,"y":51,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"思い出のテーブル"},q674:{"x":88,"y":42,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"思い出のテーブル"},q675:{"x":93,"y":45,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"思い出のテーブル"},q676:{"x":84,"y":48,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"思い出のテーブル"},q677:{"x":89,"y":51,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"思い出のテーブル"},q678:{"x":80,"y":42,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"思い出のテーブル"},q679:{"x":86,"y":46,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"トップバニー"},q680:{"x":91,"y":49,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"トップバニー"},q681:{"x":82,"y":40,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"トップバニー"},q682:{"x":87,"y":43,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"トップバニー"},q683:{"x":92,"y":46,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"トップバニー"},q684:{"x":83,"y":49,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"トップバニー"},q685:{"x":89,"y":41,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"黒いディーラー"},q686:{"x":80,"y":44,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"黒いディーラー"},q687:{"x":85,"y":47,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"黒いディーラー"},q688:{"x":90,"y":50,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"黒いディーラー"},q689:{"x":81,"y":41,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"黒いディーラー"},q690:{"x":86,"y":44,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"黒いディーラー"},q691:{"x":92,"y":48,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"オーナーの取引"},q692:{"x":83,"y":51,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"オーナーの取引"},q693:{"x":88,"y":42,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"オーナーの取引"},q694:{"x":93,"y":45,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"オーナーの取引"},q695:{"x":84,"y":48,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"オーナーの取引"},q696:{"x":89,"y":51,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"オーナーの取引"},q697:{"x":81,"y":43,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"龍美鈴"},q698:{"x":86,"y":46,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"龍美鈴"},q699:{"x":91,"y":49,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"龍美鈴"},q700:{"x":82,"y":40,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"龍美鈴"},q701:{"x":87,"y":43,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"龍美鈴"},q702:{"x":92,"y":46,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"龍美鈴"},q703:{"x":84,"y":50,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"最後のステージ"},q704:{"x":89,"y":41,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"最後のステージ"},q705:{"x":80,"y":44,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"最後のステージ"},q706:{"x":85,"y":47,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"最後のステージ"},q707:{"x":90,"y":50,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"最後のステージ"},q708:{"x":81,"y":41,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"最後のステージ"},q709:{"x":87,"y":45,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"踊る宵闇"},q710:{"x":92,"y":48,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"踊る宵闇"},q711:{"x":83,"y":51,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"踊る宵闇"},q712:{"x":88,"y":42,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"踊る宵闇"},q713:{"x":93,"y":45,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"踊る宵闇"},q714:{"x":84,"y":48,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"踊る宵闇"},q715:{"x":90,"y":40,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"SHION∞"},q716:{"x":81,"y":43,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"SHION∞"},q717:{"x":86,"y":46,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"SHION∞"},q718:{"x":91,"y":49,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"SHION∞"},q719:{"x":82,"y":40,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"SHION∞"},q720:{"x":87,"y":43,"color":"#2a1a3a","accent":"#e0b85a","icon":"cup","area":"SHION∞"},q721:{"x":53,"y":87,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"橙色の灯"},q722:{"x":44,"y":90,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"橙色の灯"},q723:{"x":49,"y":81,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"橙色の灯"},q724:{"x":40,"y":84,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"橙色の灯"},q725:{"x":45,"y":87,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"橙色の灯"},q726:{"x":50,"y":90,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"橙色の灯"},q727:{"x":42,"y":82,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"ランプの女王"},q728:{"x":47,"y":85,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"ランプの女王"},q729:{"x":52,"y":88,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"ランプの女王"},q730:{"x":43,"y":91,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"ランプの女王"},q731:{"x":48,"y":82,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"ランプの女王"},q732:{"x":53,"y":85,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"ランプの女王"},q733:{"x":45,"y":89,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"女王の屋敷"},q734:{"x":50,"y":80,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"女王の屋敷"},q735:{"x":41,"y":83,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"女王の屋敷"},q736:{"x":46,"y":86,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"女王の屋敷"},q737:{"x":51,"y":89,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"女王の屋敷"},q738:{"x":42,"y":80,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"女王の屋敷"},q739:{"x":48,"y":84,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"待つ灯"},q740:{"x":53,"y":87,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"待つ灯"},q741:{"x":44,"y":90,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"待つ灯"},q742:{"x":49,"y":81,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"待つ灯"},q743:{"x":40,"y":84,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"待つ灯"},q744:{"x":45,"y":87,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"待つ灯"},q745:{"x":51,"y":91,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"千灯の残響"},q746:{"x":42,"y":82,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"千灯の残響"},q747:{"x":47,"y":85,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"千灯の残響"},q748:{"x":52,"y":88,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"千灯の残響"},q749:{"x":43,"y":91,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"千灯の残響"},q750:{"x":48,"y":82,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"千灯の残響"},q751:{"x":40,"y":86,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"市の最初の晩"},q752:{"x":45,"y":89,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"市の最初の晩"},q753:{"x":50,"y":80,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"市の最初の晩"},q754:{"x":41,"y":83,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"市の最初の晩"},q755:{"x":46,"y":86,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"市の最初の晩"},q756:{"x":51,"y":89,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"市の最初の晩"},q757:{"x":43,"y":81,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"ランプの女王"},q758:{"x":48,"y":84,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"ランプの女王"},q759:{"x":53,"y":87,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"ランプの女王"},q760:{"x":44,"y":90,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"ランプの女王"},q761:{"x":49,"y":81,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"ランプの女王"},q762:{"x":40,"y":84,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"ランプの女王"},q763:{"x":46,"y":88,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"幻の夜市"},q764:{"x":51,"y":91,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"幻の夜市"},q765:{"x":42,"y":82,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"幻の夜市"},q766:{"x":47,"y":85,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"幻の夜市"},q767:{"x":52,"y":88,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"幻の夜市"},q768:{"x":43,"y":91,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"幻の夜市"},q769:{"x":49,"y":83,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"市を開く宵闇"},q770:{"x":40,"y":86,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"市を開く宵闇"},q771:{"x":45,"y":89,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"市を開く宵闇"},q772:{"x":50,"y":80,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"市を開く宵闇"},q773:{"x":41,"y":83,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"市を開く宵闇"},q774:{"x":46,"y":86,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"市を開く宵闇"},q775:{"x":52,"y":90,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"また来たよ"},q776:{"x":43,"y":81,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"また来たよ"},q777:{"x":48,"y":84,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"また来たよ"},q778:{"x":53,"y":87,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"また来たよ"},q779:{"x":44,"y":90,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"また来たよ"},q780:{"x":49,"y":81,"color":"#3a2410","accent":"#f0a040","icon":"cup","area":"また来たよ"},q781:{"x":21,"y":15,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"白い糸"},q782:{"x":26,"y":18,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"白い糸"},q783:{"x":31,"y":21,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"白い糸"},q784:{"x":22,"y":12,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"白い糸"},q785:{"x":27,"y":15,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"白い糸"},q786:{"x":32,"y":18,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"白い糸"},q787:{"x":24,"y":10,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"ニードル通り"},q788:{"x":29,"y":13,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"ニードル通り"},q789:{"x":20,"y":16,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"ニードル通り"},q790:{"x":25,"y":19,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"ニードル通り"},q791:{"x":30,"y":10,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"ニードル通り"},q792:{"x":21,"y":13,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"ニードル通り"},q793:{"x":27,"y":17,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"なりたい誰か"},q794:{"x":32,"y":20,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"なりたい誰か"},q795:{"x":23,"y":11,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"なりたい誰か"},q796:{"x":28,"y":14,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"なりたい誰か"},q797:{"x":33,"y":17,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"なりたい誰か"},q798:{"x":24,"y":20,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"なりたい誰か"},q799:{"x":30,"y":12,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"マギー"},q800:{"x":21,"y":15,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"マギー"},q801:{"x":26,"y":18,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"マギー"},q802:{"x":31,"y":21,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"マギー"},q803:{"x":22,"y":12,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"マギー"},q804:{"x":27,"y":15,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"マギー"},q805:{"x":33,"y":19,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"トルソーの残響"},q806:{"x":24,"y":10,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"トルソーの残響"},q807:{"x":29,"y":13,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"トルソーの残響"},q808:{"x":20,"y":16,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"トルソーの残響"},q809:{"x":25,"y":19,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"トルソーの残響"},q810:{"x":30,"y":10,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"トルソーの残響"},q811:{"x":22,"y":14,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"白いグレイ"},q812:{"x":27,"y":17,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"白いグレイ"},q813:{"x":32,"y":20,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"白いグレイ"},q814:{"x":23,"y":11,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"白いグレイ"},q815:{"x":28,"y":14,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"白いグレイ"},q816:{"x":33,"y":17,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"白いグレイ"},q817:{"x":25,"y":21,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"十一時五十九分"},q818:{"x":30,"y":12,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"十一時五十九分"},q819:{"x":21,"y":15,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"十一時五十九分"},q820:{"x":26,"y":18,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"十一時五十九分"},q821:{"x":31,"y":21,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"十一時五十九分"},q822:{"x":22,"y":12,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"十一時五十九分"},q823:{"x":28,"y":16,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"縫う宵闇"},q824:{"x":33,"y":19,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"縫う宵闇"},q825:{"x":24,"y":10,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"縫う宵闇"},q826:{"x":29,"y":13,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"縫う宵闇"},q827:{"x":20,"y":16,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"縫う宵闇"},q828:{"x":25,"y":19,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"縫う宵闇"},q829:{"x":31,"y":11,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"結び目"},q830:{"x":22,"y":14,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"結び目"},q831:{"x":27,"y":17,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"結び目"},q832:{"x":32,"y":20,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"結び目"},q833:{"x":23,"y":11,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"結び目"},q834:{"x":28,"y":14,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"結び目"},q835:{"x":20,"y":18,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"始まりの町へ"},q836:{"x":25,"y":21,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"始まりの町へ"},q837:{"x":30,"y":12,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"始まりの町へ"},q838:{"x":21,"y":15,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"始まりの町へ"},q839:{"x":26,"y":18,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"始まりの町へ"},q840:{"x":31,"y":21,"color":"#5a6070","accent":"#c0c8d8","icon":"board","area":"始まりの町へ"},q841:{"x":63,"y":73,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"黒い提灯の列"},q842:{"x":68,"y":76,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"黒い提灯の列"},q843:{"x":73,"y":79,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"黒い提灯の列"},q844:{"x":64,"y":70,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"黒い提灯の列"},q845:{"x":69,"y":73,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"黒い提灯の列"},q846:{"x":60,"y":76,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"黒い提灯の列"},q847:{"x":66,"y":80,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"連れ戻す"},q848:{"x":71,"y":71,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"連れ戻す"},q849:{"x":62,"y":74,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"連れ戻す"},q850:{"x":67,"y":77,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"連れ戻す"},q851:{"x":72,"y":80,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"連れ戻す"},q852:{"x":63,"y":71,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"連れ戻す"},q853:{"x":69,"y":75,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"市の番人"},q854:{"x":60,"y":78,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"市の番人"},q855:{"x":65,"y":81,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"市の番人"},q856:{"x":70,"y":72,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"市の番人"},q857:{"x":61,"y":75,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"市の番人"},q858:{"x":66,"y":78,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"市の番人"},q859:{"x":72,"y":70,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"集まる灯"},q860:{"x":63,"y":73,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"集まる灯"},q861:{"x":68,"y":76,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"集まる灯"},q862:{"x":73,"y":79,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"集まる灯"},q863:{"x":64,"y":70,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"集まる灯"},q864:{"x":69,"y":73,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"集まる灯"},q865:{"x":61,"y":77,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"常夜"},q866:{"x":66,"y":80,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"常夜"},q867:{"x":71,"y":71,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"常夜"},q868:{"x":62,"y":74,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"常夜"},q869:{"x":67,"y":77,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"常夜"},q870:{"x":72,"y":80,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"常夜"},q871:{"x":64,"y":72,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"灯を入れる"},q872:{"x":69,"y":75,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"灯を入れる"},q873:{"x":60,"y":78,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"灯を入れる"},q874:{"x":65,"y":81,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"灯を入れる"},q875:{"x":70,"y":72,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"灯を入れる"},q876:{"x":61,"y":75,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"灯を入れる"},q877:{"x":67,"y":79,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"空に届く闇"},q878:{"x":72,"y":70,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"空に届く闇"},q879:{"x":63,"y":73,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"空に届く闇"},q880:{"x":68,"y":76,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"空に届く闇"},q881:{"x":73,"y":79,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"空に届く闇"},q882:{"x":64,"y":70,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"空に届く闇"},q883:{"x":70,"y":74,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"みんなの灯"},q884:{"x":61,"y":77,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"みんなの灯"},q885:{"x":66,"y":80,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"みんなの灯"},q886:{"x":71,"y":71,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"みんなの灯"},q887:{"x":62,"y":74,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"みんなの灯"},q888:{"x":67,"y":77,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"みんなの灯"},q889:{"x":73,"y":81,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"宵闇"},q890:{"x":64,"y":72,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"宵闇"},q891:{"x":69,"y":75,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"宵闇"},q892:{"x":60,"y":78,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"宵闇"},q893:{"x":65,"y":81,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"宵闇"},q894:{"x":70,"y":72,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"宵闇"},q895:{"x":62,"y":76,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"宵星"},q896:{"x":67,"y":79,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"宵星"},q897:{"x":72,"y":70,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"宵星"},q898:{"x":63,"y":73,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"宵星"},q899:{"x":68,"y":76,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"宵星"},q900:{"x":73,"y":79,"color":"#1a1420","accent":"#f0c860","icon":"lighthouse","area":"宵星"},q901:{"x":30,"y":55,"color":"#2a1830","accent":"#e8a040","icon":"home","area":"面祭り"},q902:{"x":37,"y":66,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q903:{"x":44,"y":77,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q904:{"x":51,"y":58,"color":"#2a1830","accent":"#e8a040","icon":"cup","area":"面祭り"},q905:{"x":58,"y":69,"color":"#2a1830","accent":"#e8a040","icon":"cup","area":"面祭り"},q906:{"x":65,"y":80,"color":"#2a1830","accent":"#e8a040","icon":"cup","area":"面祭り"},q907:{"x":72,"y":61,"color":"#2a1830","accent":"#e8a040","icon":"cup","area":"面祭り"},q908:{"x":34,"y":72,"color":"#2a1830","accent":"#e8a040","icon":"cup","area":"面祭り"},q909:{"x":41,"y":83,"color":"#2a1830","accent":"#e8a040","icon":"cup","area":"面祭り"},q910:{"x":48,"y":64,"color":"#2a1830","accent":"#e8a040","icon":"cup","area":"面祭り"},q911:{"x":55,"y":75,"color":"#2a1830","accent":"#e8a040","icon":"cup","area":"面祭り"},q912:{"x":62,"y":56,"color":"#2a1830","accent":"#e8a040","icon":"cup","area":"面祭り"},q913:{"x":69,"y":67,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q914:{"x":31,"y":78,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q915:{"x":38,"y":59,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q916:{"x":45,"y":70,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q917:{"x":52,"y":81,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q918:{"x":59,"y":62,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q919:{"x":66,"y":73,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q920:{"x":73,"y":84,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q921:{"x":35,"y":65,"color":"#2a1830","accent":"#e8a040","icon":"home","area":"面祭り"},q922:{"x":42,"y":76,"color":"#2a1830","accent":"#e8a040","icon":"home","area":"面祭り"},q923:{"x":49,"y":57,"color":"#2a1830","accent":"#e8a040","icon":"home","area":"面祭り"},q924:{"x":56,"y":68,"color":"#2a1830","accent":"#e8a040","icon":"home","area":"面祭り"},q925:{"x":63,"y":79,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q926:{"x":70,"y":60,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q927:{"x":32,"y":71,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q928:{"x":39,"y":82,"color":"#2a1830","accent":"#e8a040","icon":"board","area":"面祭り"},q929:{"x":22,"y":70,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q930:{"x":44,"y":62,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q931:{"x":66,"y":74,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q932:{"x":80,"y":56,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q933:{"x":22,"y":70,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"港の倉庫街"},q934:{"x":44,"y":62,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"港の倉庫街"},q935:{"x":66,"y":74,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"港の倉庫街"},q936:{"x":80,"y":56,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"港の倉庫街"},q937:{"x":22,"y":70,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q938:{"x":44,"y":62,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q939:{"x":66,"y":74,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q940:{"x":80,"y":56,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q941:{"x":22,"y":70,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"港の遊歩道"},q942:{"x":44,"y":62,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"港の遊歩道"},q943:{"x":66,"y":74,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"港の遊歩道"},q944:{"x":80,"y":56,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"港の遊歩道"},q945:{"x":22,"y":70,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"宵星の浜"},q946:{"x":44,"y":62,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"宵星の浜"},q947:{"x":66,"y":74,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"宵星の浜"},q948:{"x":80,"y":56,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"宵星の浜"},q949:{"x":22,"y":70,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"海辺の療養所"},q950:{"x":44,"y":62,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"海辺の療養所"},q951:{"x":66,"y":74,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"海辺の療養所"},q952:{"x":80,"y":56,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"海辺の療養所"},q953:{"x":22,"y":70,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q954:{"x":44,"y":62,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q955:{"x":66,"y":74,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q956:{"x":80,"y":56,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q957:{"x":22,"y":70,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q958:{"x":44,"y":62,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q959:{"x":66,"y":74,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q960:{"x":80,"y":56,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q961:{"x":22,"y":70,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q962:{"x":44,"y":62,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q963:{"x":66,"y":74,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q964:{"x":80,"y":56,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"潮見座"},q965:{"x":22,"y":70,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"神楽殿"},q966:{"x":44,"y":62,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"神楽殿"},q967:{"x":66,"y":74,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"神楽殿"},q968:{"x":80,"y":56,"color":"#1c2238","accent":"#e8e2d0","icon":"board","area":"神楽殿"}, home:{x:43,y:20,color:'#d9b97f',accent:'#7d5f31',icon:'home',area:'宵星相談室'}
});
const QUEST_STAGE_LABELS=Object.freeze(['聞き込み','星灯解析','安全確保']);

function questBaseUnlocked(q){return !!q&&q.requires.every(id=>!!S.quests[id]?.complete)&&(q.chapter===0||!!S.storyFlags?.chapter1_open)&&(q.chapter!==2||!!S.storyFlags?.chapter2_open)&&(q.chapter!==3||!!S.storyFlags?.chapter3_open)&&(q.chapter!==4||!!S.storyFlags?.chapter4_open)&&(q.chapter!==5||!!S.storyFlags?.chapter5_open)&&(q.chapter!==6||!!S.storyFlags?.chapter6_open)&&(q.chapter!==7||!!S.storyFlags?.chapter7_open)&&(q.chapter!==8||!!S.storyFlags?.chapter8_open)&&(q.chapter!==9||!!S.storyFlags?.chapter9_open)&&(q.chapter!==10||!!S.storyFlags?.chapter10_open)&&(q.chapter!==11||!!S.storyFlags?.chapter11_open)&&(q.chapter!==12||!!S.storyFlags?.chapter12_open)&&(q.chapter!==13||!!S.storyFlags?.chapter13_open)&&(q.chapter!==14||!!S.storyFlags?.chapter14_open)&&(q.chapter!==15||!!S.storyFlags?.chapter15_open)&&(q.chapter!==16||!!S.storyFlags?.chapter16_open)&&(q.chapter!==17||!!S.storyFlags?.chapter17_open)&&(q.chapter!==18||!!S.storyFlags?.chapter18_open)&&(q.chapter!==19||!!S.storyFlags?.chapter19_open)&&(q.chapter!==20||!!S.storyFlags?.chapter20_open)&&(q.chapter!==21||!!S.storyFlags?.chapter21_open)&&(q.chapter!==22||!!S.storyFlags?.chapter22_open)&&(q.chapter!==23||!!S.storyFlags?.chapter23_open)&&(q.chapter!==24||!!S.storyFlags?.chapter24_open)&&(q.chapter!==25||!!S.storyFlags?.chapter25_open)&&(q.chapter!==26||!!S.storyFlags?.chapter26_open)&&(q.chapter!==27||!!S.storyFlags?.chapter27_open)&&(q.chapter!==28||!!S.storyFlags?.chapter28_open)&&(q.chapter!==29||!!S.storyFlags?.chapter29_open)&&(q.chapter!==30||!!S.storyFlags?.chapter30_open)&&(q.chapter!==31||!!S.storyFlags?.chapter31_open)&&(q.chapter!==32||!!S.storyFlags?.chapter32_open)&&(q.chapter!==33||!!S.storyFlags?.chapter33_open)&&(q.chapter!==34||!!S.storyFlags?.chapter34_open)&&(q.chapter!==35||!!S.storyFlags?.chapter35_open)&&(q.chapter!==36||!!S.storyFlags?.chapter36_open)&&(q.chapter!==37||!!S.storyFlags?.chapter37_open)&&(q.chapter!==38||!!S.storyFlags?.chapter38_open)&&(q.chapter!==39||!!S.storyFlags?.chapter39_open)&&(q.chapter!==40||!!S.storyFlags?.chapter40_open)&&(q.chapter!==41||!!S.storyFlags?.chapter41_open)&&(q.chapter!==42||!!S.storyFlags?.chapter42_open)&&(q.chapter!==43||!!S.storyFlags?.chapter43_open)&&(q.chapter!==44||!!S.storyFlags?.chapter44_open)&&(q.chapter!==45||!!S.storyFlags?.chapter45_open)&&(q.chapter!==46||!!S.storyFlags?.chapter46_open)&&(q.chapter!==47||!!S.storyFlags?.chapter47_open)&&(q.chapter!==48||!!S.storyFlags?.chapter48_open)&&(q.chapter!==49||!!S.storyFlags?.chapter49_open)&&(q.chapter!==50||!!S.storyFlags?.chapter50_open)&&(q.chapter!==51||!!S.storyFlags?.chapter51_open)&&(q.chapter!==52||!!S.storyFlags?.chapter52_open)&&(q.chapter!==53||!!S.storyFlags?.chapter53_open)&&(q.chapter!==54||!!S.storyFlags?.chapter54_open)&&(q.chapter!==55||!!S.storyFlags?.chapter55_open)&&(q.chapter!==56||!!S.storyFlags?.chapter56_open)&&(q.chapter!==57||!!S.storyFlags?.chapter57_open)&&(q.chapter!==58||!!S.storyFlags?.chapter58_open)&&(q.chapter!==59||!!S.storyFlags?.chapter59_open)&&(q.chapter!==60||!!S.storyFlags?.chapter60_open)&&(q.chapter!==61||!!S.storyFlags?.chapter61_open)&&(q.chapter!==62||!!S.storyFlags?.chapter62_open)&&(q.chapter!==63||!!S.storyFlags?.chapter63_open)&&(q.chapter!==64||!!S.storyFlags?.chapter64_open)&&(q.chapter!==65||!!S.storyFlags?.chapter65_open)&&(q.chapter!==66||!!S.storyFlags?.chapter66_open)&&(q.chapter!==67||!!S.storyFlags?.chapter67_open)&&(q.chapter!==68||!!S.storyFlags?.chapter68_open)&&(q.chapter!==69||!!S.storyFlags?.chapter69_open)&&(q.chapter!==70||!!S.storyFlags?.chapter70_open)&&(q.chapter!==71||!!S.storyFlags?.chapter71_open)&&(q.chapter!==72||!!S.storyFlags?.chapter72_open)&&(q.chapter!==73||!!S.storyFlags?.chapter73_open)&&(q.chapter!==74||!!S.storyFlags?.chapter74_open)&&(q.chapter!==75||!!S.storyFlags?.chapter75_open)&&(q.chapter!==76||!!S.storyFlags?.chapter76_open)&&(q.chapter!==77||!!S.storyFlags?.chapter77_open)&&(q.chapter!==78||!!S.storyFlags?.chapter78_open)&&(q.chapter!==79||!!S.storyFlags?.chapter79_open)&&(q.chapter!==80||!!S.storyFlags?.chapter80_open)&&(q.chapter!==81||!!S.storyFlags?.chapter81_open)&&(q.chapter!==82||!!S.storyFlags?.chapter82_open)&&(q.chapter!==83||!!S.storyFlags?.chapter83_open)&&(q.chapter!==84||!!S.storyFlags?.chapter84_open)&&(q.chapter!==85||!!S.storyFlags?.chapter85_open)&&(q.chapter!==86||!!S.storyFlags?.chapter86_open)&&(q.chapter!==87||!!S.storyFlags?.chapter87_open)&&(q.chapter!==88||!!S.storyFlags?.chapter88_open)&&(q.chapter!==89||!!S.storyFlags?.chapter89_open)&&(q.chapter!==90||!!S.storyFlags?.chapter90_open)&&(q.chapter!==91||!!S.storyFlags?.chapter91_open)&&(q.chapter!==92||!!S.storyFlags?.chapter92_open)&&(q.chapter!==93||!!S.storyFlags?.chapter93_open)&&(q.chapter!==94||!!S.storyFlags?.chapter94_open)&&(q.chapter!==95||!!S.storyFlags?.chapter95_open)&&(q.chapter!==96||!!S.storyFlags?.chapter96_open)&&(q.chapter!==97||!!S.storyFlags?.chapter97_open)&&(q.chapter!==98||!!S.storyFlags?.chapter98_open)&&(q.chapter!==99||!!S.storyFlags?.chapter99_open)&&(q.chapter!==100||!!S.storyFlags?.chapter100_open)&&(q.chapter!==101||!!S.storyFlags?.chapter101_open)&&(q.chapter!==102||!!S.storyFlags?.chapter102_open)&&(q.chapter!==103||!!S.storyFlags?.chapter103_open)&&(q.chapter!==104||!!S.storyFlags?.chapter104_open)&&(q.chapter!==105||!!S.storyFlags?.chapter105_open)&&(q.chapter!==106||!!S.storyFlags?.chapter106_open)&&(q.chapter!==107||!!S.storyFlags?.chapter107_open)&&(q.chapter!==108||!!S.storyFlags?.chapter108_open)&&(q.chapter!==109||!!S.storyFlags?.chapter109_open)&&(q.chapter!==110||!!S.storyFlags?.chapter110_open)&&(q.chapter!==111||!!S.storyFlags?.chapter111_open)&&(q.chapter!==112||!!S.storyFlags?.chapter112_open)&&(q.chapter!==113||!!S.storyFlags?.chapter113_open)&&(q.chapter!==114||!!S.storyFlags?.chapter114_open)&&(q.chapter!==115||!!S.storyFlags?.chapter115_open)&&(q.chapter!==116||!!S.storyFlags?.chapter116_open)&&(q.chapter!==117||!!S.storyFlags?.chapter117_open)&&(q.chapter!==118||!!S.storyFlags?.chapter118_open)&&(q.chapter!==119||!!S.storyFlags?.chapter119_open)&&(q.chapter!==120||!!S.storyFlags?.chapter120_open)&&(q.chapter!==121||!!S.storyFlags?.chapter121_open)&&(q.chapter!==122||!!S.storyFlags?.chapter122_open)&&(q.chapter!==123||!!S.storyFlags?.chapter123_open)&&(q.chapter!==124||!!S.storyFlags?.chapter124_open)&&(q.chapter!==125||!!S.storyFlags?.chapter125_open)&&(q.chapter!==126||!!S.storyFlags?.chapter126_open)&&(q.chapter!==127||!!S.storyFlags?.chapter127_open)&&(q.chapter!==128||!!S.storyFlags?.chapter128_open)&&(q.chapter!==129||!!S.storyFlags?.chapter129_open)&&(q.chapter!==130||!!S.storyFlags?.chapter130_open)&&(q.chapter!==131||!!S.storyFlags?.chapter131_open)&&(q.chapter!==132||!!S.storyFlags?.chapter132_open)&&(q.chapter!==133||!!S.storyFlags?.chapter133_open)&&(q.chapter!==134||!!S.storyFlags?.chapter134_open)&&(q.chapter!==135||!!S.storyFlags?.chapter135_open)&&(q.chapter!==136||!!S.storyFlags?.chapter136_open)&&(q.chapter!==137||!!S.storyFlags?.chapter137_open)&&(q.chapter!==138||!!S.storyFlags?.chapter138_open)&&(q.chapter!==139||!!S.storyFlags?.chapter139_open)&&(q.chapter!==140||!!S.storyFlags?.chapter140_open)&&(q.chapter!==141||!!S.storyFlags?.chapter141_open)&&(q.chapter!==142||!!S.storyFlags?.chapter142_open)&&(q.chapter!==143||!!S.storyFlags?.chapter143_open)&&(q.chapter!==144||!!S.storyFlags?.chapter144_open)&&(q.chapter!==145||!!S.storyFlags?.chapter145_open)&&(q.chapter!==146||!!S.storyFlags?.chapter146_open)&&(q.chapter!==147||!!S.storyFlags?.chapter147_open)&&(q.chapter!==148||!!S.storyFlags?.chapter148_open)&&(q.chapter!==149||!!S.storyFlags?.chapter149_open)&&(q.chapter!==150||!!S.storyFlags?.chapter150_open)&&(q.chapter!==151||!!S.storyFlags?.chapter151_open)&&(q.chapter!==152||!!S.storyFlags?.chapter152_open)&&(q.chapter!==153||!!S.storyFlags?.chapter153_open)&&(q.chapter!==154||!!S.storyFlags?.chapter154_open)&&(q.chapter!==155||!!S.storyFlags?.chapter155_open)&&(q.chapter!==156||!!S.storyFlags?.chapter156_open)&&(q.chapter!==157||!!S.storyFlags?.chapter157_open)&&(q.chapter<158||q.chapter>167||!!S.storyFlags?.['chapter'+q.chapter+'_open'])&&(q.id!=='q7'||!!S.lighthouseMet)&&(q.id!=='q8'||!!S.tsubakiMet)&&(q.id!=='q9'||!!S.erikaMet)&&(q.id!=='q12'||!!S.kanameMet)&&(q.id!=='q15'||!!S.chapter3Met?.saki&&!!S.chapter3Met?.yuzu)&&(q.id!=='q16'||!!S.chapter3Met?.reiko&&!!S.chapter3Met?.anzu)&&(q.id!=='q20'||!!S.chapter4Met?.sena&&!!S.chapter4Met?.towa)&&(q.id!=='q21'||!!S.chapter4Met?.mizuki&&!!S.chapter4Met?.ritsu)&&(q.id!=='q22'||!!S.chapter4Met?.karen&&!!S.chapter4Met?.meru)&&(q.id!=='q23'||!!S.chapter4Met?.chihiro&&!!S.chapter4Met?.sanae)&&(q.id!=='q24'||!!S.chapter4Met?.kagari&&!!S.chapter4Met?.miyabi)}
function questPreviousStory(q){
 const id=q?.id,n=Number(id?.slice(1));
 if(!q||S.quests?.[id]?.complete||S.investigations?.[id])return null; // Old saves already mid-quest are preserved.
 if(n===1)return (S.storyFlags?.prologue||S.storyFlags?.prologue_break)?null:'prologue';
 if(!S.quests?.['q'+(n-1)]?.complete)return null; // Base unlock handles the previous quest.
 // The following chapter scenes and after-stories must be read explicitly.
 const extras={
  2:[['shinonome_meet',!!S.shinonomeMet]],
  3:[['oldcafe_meet',!!S.oldcafeMet],['chapter1_open',!!S.storyFlags?.chapter1_open]],
  4:[['station_meet',!!S.stationMet]],
  5:[['school_meet',!!S.schoolMet],['office_meet',!!S.officeMet]],
  6:[['seaside_meet',!!S.seasideMet]],
  7:[['lighthouse_meet',!!S.lighthouseMet],['chapter1_end',!!S.storyFlags?.chapter1_end],['chapter2_open',!!S.storyFlags?.chapter2_open]],
  8:[['tsubaki_meet',!!S.tsubakiMet]],
  9:[['erika_meet',!!S.erikaMet]],
  12:[['kaname_meet',!!S.kanameMet]],
  13:[['kaede_meet',!!S.kaedeMet],['chapter2_end',!!S.storyFlags?.chapter2_end],['chapter3_open',!!S.storyFlags?.chapter3_open]],
  15:[['saki_yuzu_meet',!!S.chapter3Met?.saki&&!!S.chapter3Met?.yuzu],['chiyo_meet',!!S.chapter3Met?.chiyo]],
  16:[['reiko_meet',!!S.chapter3Met?.reiko],['anzu_meet',!!S.chapter3Met?.anzu]],
  17:[['nazuna_meet',!!S.chapter3Met?.nazuna]],
  19:[['chapter3_end',!!S.storyFlags?.chapter3_end],['yayoi_ep1',!CHAPTER_STORIES.yayoi_ep1||!!S.storyFlags?.yayoi_ep1||!!S.storyFlags?.chapter4_open],['chapter4_open',!!S.storyFlags?.chapter4_open]],
  25:[['chapter4_end',!!S.storyFlags?.chapter4_end],['chapter5_open',!!S.storyFlags?.chapter5_open]],
  31:[['chapter5_end',!!S.storyFlags?.chapter5_end],['chapter6_open',!!S.storyFlags?.chapter6_open]],
  37:[['chapter6_end',!!S.storyFlags?.chapter6_end],['chapter7_open',!!S.storyFlags?.chapter7_open]],
  43:[['chapter7_end',!!S.storyFlags?.chapter7_end],['chapter8_open',!!S.storyFlags?.chapter8_open]],
  49:[['chapter8_end',!!S.storyFlags?.chapter8_end],['chapter9_open',!!S.storyFlags?.chapter9_open]],
  55:[['chapter9_end',!!S.storyFlags?.chapter9_end],['chapter10_open',!!S.storyFlags?.chapter10_open]],
  61:[['chapter10_end',!!S.storyFlags?.chapter10_end],['chapter11_open',!!S.storyFlags?.chapter11_open]],
  67:[['chapter11_end',!!S.storyFlags?.chapter11_end],['chapter12_open',!!S.storyFlags?.chapter12_open]],
  73:[['chapter12_end',!!S.storyFlags?.chapter12_end],['chapter13_open',!!S.storyFlags?.chapter13_open]],
  79:[['chapter13_end',!!S.storyFlags?.chapter13_end],['chapter14_open',!!S.storyFlags?.chapter14_open]],
  85:[['chapter14_end',!!S.storyFlags?.chapter14_end],['chapter15_open',!!S.storyFlags?.chapter15_open]],
  91:[['chapter15_end',!!S.storyFlags?.chapter15_end],['chapter16_open',!!S.storyFlags?.chapter16_open]],
  97:[['chapter16_end',!!S.storyFlags?.chapter16_end],['chapter17_open',!!S.storyFlags?.chapter17_open]],
  103:[['chapter17_end',!!S.storyFlags?.chapter17_end],['chapter18_open',!!S.storyFlags?.chapter18_open]],
  109:[['chapter18_end',!!S.storyFlags?.chapter18_end],['chapter19_open',!!S.storyFlags?.chapter19_open]],
  115:[['chapter19_end',!!S.storyFlags?.chapter19_end],['chapter20_open',!!S.storyFlags?.chapter20_open]],
  121:[['chapter20_end',!!S.storyFlags?.chapter20_end],['chapter21_open',!!S.storyFlags?.chapter21_open]],
  127:[['chapter21_end',!!S.storyFlags?.chapter21_end],['chapter22_open',!!S.storyFlags?.chapter22_open]],
  133:[['chapter22_end',!!S.storyFlags?.chapter22_end],['chapter23_open',!!S.storyFlags?.chapter23_open]],
  139:[['chapter23_end',!!S.storyFlags?.chapter23_end],['chapter24_open',!!S.storyFlags?.chapter24_open]],
  145:[['chapter24_end',!!S.storyFlags?.chapter24_end],['chapter25_open',!!S.storyFlags?.chapter25_open]],
  151:[['chapter25_end',!!S.storyFlags?.chapter25_end],['chapter26_open',!!S.storyFlags?.chapter26_open]],
  157:[['chapter26_end',!!S.storyFlags?.chapter26_end],['chapter27_open',!!S.storyFlags?.chapter27_open]],
  163:[['chapter27_end',!!S.storyFlags?.chapter27_end],['chapter28_open',!!S.storyFlags?.chapter28_open]],
  169:[['chapter28_end',!!S.storyFlags?.chapter28_end],['chapter29_open',!!S.storyFlags?.chapter29_open]],
  175:[['chapter29_end',!!S.storyFlags?.chapter29_end],['chapter30_open',!!S.storyFlags?.chapter30_open]],
  181:[['chapter30_end',!!S.storyFlags?.chapter30_end],['chapter31_open',!!S.storyFlags?.chapter31_open]],
  187:[['chapter31_end',!!S.storyFlags?.chapter31_end],['chapter32_open',!!S.storyFlags?.chapter32_open]],
  193:[['chapter32_end',!!S.storyFlags?.chapter32_end],['chapter33_open',!!S.storyFlags?.chapter33_open]],
  199:[['chapter33_end',!!S.storyFlags?.chapter33_end],['chapter34_open',!!S.storyFlags?.chapter34_open]],
  205:[['chapter34_end',!!S.storyFlags?.chapter34_end],['chapter35_open',!!S.storyFlags?.chapter35_open]],
  211:[['chapter35_end',!!S.storyFlags?.chapter35_end],['chapter36_open',!!S.storyFlags?.chapter36_open]],
  217:[['chapter36_end',!!S.storyFlags?.chapter36_end],['chapter37_open',!!S.storyFlags?.chapter37_open]],
  223:[['chapter37_end',!!S.storyFlags?.chapter37_end],['chapter38_open',!!S.storyFlags?.chapter38_open]],
  229:[['chapter38_end',!!S.storyFlags?.chapter38_end],['chapter39_open',!!S.storyFlags?.chapter39_open]],
  235:[['chapter39_end',!!S.storyFlags?.chapter39_end],['chapter40_open',!!S.storyFlags?.chapter40_open]],
  241:[['chapter40_end',!!S.storyFlags?.chapter40_end],['chapter41_open',!!S.storyFlags?.chapter41_open]],
  247:[['chapter41_end',!!S.storyFlags?.chapter41_end],['chapter42_open',!!S.storyFlags?.chapter42_open]],
  253:[['chapter42_end',!!S.storyFlags?.chapter42_end],['chapter43_open',!!S.storyFlags?.chapter43_open]],
  259:[['chapter43_end',!!S.storyFlags?.chapter43_end],['chapter44_open',!!S.storyFlags?.chapter44_open]],
  265:[['chapter44_end',!!S.storyFlags?.chapter44_end],['chapter45_open',!!S.storyFlags?.chapter45_open]],
  271:[['chapter45_end',!!S.storyFlags?.chapter45_end],['chapter46_open',!!S.storyFlags?.chapter46_open]],
  277:[['chapter46_end',!!S.storyFlags?.chapter46_end],['chapter47_open',!!S.storyFlags?.chapter47_open]],
  283:[['chapter47_end',!!S.storyFlags?.chapter47_end],['chapter48_open',!!S.storyFlags?.chapter48_open]],
  289:[['chapter48_end',!!S.storyFlags?.chapter48_end],['chapter49_open',!!S.storyFlags?.chapter49_open]],
  295:[['chapter49_end',!!S.storyFlags?.chapter49_end],['chapter50_open',!!S.storyFlags?.chapter50_open]],
  301:[['chapter50_end',!!S.storyFlags?.chapter50_end],['chapter51_open',!!S.storyFlags?.chapter51_open]],
  307:[['chapter51_end',!!S.storyFlags?.chapter51_end],['chapter52_open',!!S.storyFlags?.chapter52_open]],
  313:[['chapter52_end',!!S.storyFlags?.chapter52_end],['chapter53_open',!!S.storyFlags?.chapter53_open]],
  319:[['chapter53_end',!!S.storyFlags?.chapter53_end],['chapter54_open',!!S.storyFlags?.chapter54_open]],
  325:[['chapter54_end',!!S.storyFlags?.chapter54_end],['chapter55_open',!!S.storyFlags?.chapter55_open]],
  331:[['chapter55_end',!!S.storyFlags?.chapter55_end],['chapter56_open',!!S.storyFlags?.chapter56_open]],
  337:[['chapter56_end',!!S.storyFlags?.chapter56_end],['chapter57_open',!!S.storyFlags?.chapter57_open]],
  343:[['chapter57_end',!!S.storyFlags?.chapter57_end],['chapter58_open',!!S.storyFlags?.chapter58_open]],
  349:[['chapter58_end',!!S.storyFlags?.chapter58_end],['chapter59_open',!!S.storyFlags?.chapter59_open]],
  355:[['chapter59_end',!!S.storyFlags?.chapter59_end],['chapter60_open',!!S.storyFlags?.chapter60_open]],
  361:[['chapter60_end',!!S.storyFlags?.chapter60_end],['chapter61_open',!!S.storyFlags?.chapter61_open]],
  367:[['chapter61_end',!!S.storyFlags?.chapter61_end],['chapter62_open',!!S.storyFlags?.chapter62_open]],
  373:[['chapter62_end',!!S.storyFlags?.chapter62_end],['chapter63_open',!!S.storyFlags?.chapter63_open]],
  379:[['chapter63_end',!!S.storyFlags?.chapter63_end],['chapter64_open',!!S.storyFlags?.chapter64_open]],
  385:[['chapter64_end',!!S.storyFlags?.chapter64_end],['chapter65_open',!!S.storyFlags?.chapter65_open]],
  391:[['chapter65_end',!!S.storyFlags?.chapter65_end],['chapter66_open',!!S.storyFlags?.chapter66_open]],
  397:[['chapter66_end',!!S.storyFlags?.chapter66_end],['chapter67_open',!!S.storyFlags?.chapter67_open]],
  403:[['chapter67_end',!!S.storyFlags?.chapter67_end],['chapter68_open',!!S.storyFlags?.chapter68_open]],
  409:[['chapter68_end',!!S.storyFlags?.chapter68_end],['chapter69_open',!!S.storyFlags?.chapter69_open]],
  415:[['chapter69_end',!!S.storyFlags?.chapter69_end],['chapter70_open',!!S.storyFlags?.chapter70_open]],
  421:[['chapter70_end',!!S.storyFlags?.chapter70_end],['chapter71_open',!!S.storyFlags?.chapter71_open]],
  427:[['chapter71_end',!!S.storyFlags?.chapter71_end],['chapter72_open',!!S.storyFlags?.chapter72_open]],
  433:[['chapter72_end',!!S.storyFlags?.chapter72_end],['chapter73_open',!!S.storyFlags?.chapter73_open]],
  439:[['chapter73_end',!!S.storyFlags?.chapter73_end],['chapter74_open',!!S.storyFlags?.chapter74_open]],
  445:[['chapter74_end',!!S.storyFlags?.chapter74_end],['chapter75_open',!!S.storyFlags?.chapter75_open]],
  451:[['chapter75_end',!!S.storyFlags?.chapter75_end],['chapter76_open',!!S.storyFlags?.chapter76_open]],
  457:[['chapter76_end',!!S.storyFlags?.chapter76_end],['chapter77_open',!!S.storyFlags?.chapter77_open]],
  463:[['chapter77_end',!!S.storyFlags?.chapter77_end],['chapter78_open',!!S.storyFlags?.chapter78_open]],
  469:[['chapter78_end',!!S.storyFlags?.chapter78_end],['chapter79_open',!!S.storyFlags?.chapter79_open]],
  475:[['chapter79_end',!!S.storyFlags?.chapter79_end],['chapter80_open',!!S.storyFlags?.chapter80_open]],
  481:[['chapter80_end',!!S.storyFlags?.chapter80_end],['chapter81_open',!!S.storyFlags?.chapter81_open]],
  487:[['chapter81_end',!!S.storyFlags?.chapter81_end],['chapter82_open',!!S.storyFlags?.chapter82_open]],
  493:[['chapter82_end',!!S.storyFlags?.chapter82_end],['chapter83_open',!!S.storyFlags?.chapter83_open]],
  499:[['chapter83_end',!!S.storyFlags?.chapter83_end],['chapter84_open',!!S.storyFlags?.chapter84_open]],
  505:[['chapter84_end',!!S.storyFlags?.chapter84_end],['chapter85_open',!!S.storyFlags?.chapter85_open]],
  511:[['chapter85_end',!!S.storyFlags?.chapter85_end],['chapter86_open',!!S.storyFlags?.chapter86_open]],
  517:[['chapter86_end',!!S.storyFlags?.chapter86_end],['chapter87_open',!!S.storyFlags?.chapter87_open]],
  523:[['chapter87_end',!!S.storyFlags?.chapter87_end],['chapter88_open',!!S.storyFlags?.chapter88_open]],
  529:[['chapter88_end',!!S.storyFlags?.chapter88_end],['chapter89_open',!!S.storyFlags?.chapter89_open]],
  535:[['chapter89_end',!!S.storyFlags?.chapter89_end],['chapter90_open',!!S.storyFlags?.chapter90_open]],
  541:[['chapter90_end',!!S.storyFlags?.chapter90_end],['chapter91_open',!!S.storyFlags?.chapter91_open]],
  547:[['chapter91_end',!!S.storyFlags?.chapter91_end],['chapter92_open',!!S.storyFlags?.chapter92_open]],
  553:[['chapter92_end',!!S.storyFlags?.chapter92_end],['chapter93_open',!!S.storyFlags?.chapter93_open]],
  559:[['chapter93_end',!!S.storyFlags?.chapter93_end],['chapter94_open',!!S.storyFlags?.chapter94_open]],
  565:[['chapter94_end',!!S.storyFlags?.chapter94_end],['chapter95_open',!!S.storyFlags?.chapter95_open]],
  571:[['chapter95_end',!!S.storyFlags?.chapter95_end],['chapter96_open',!!S.storyFlags?.chapter96_open]],
  577:[['chapter96_end',!!S.storyFlags?.chapter96_end],['chapter97_open',!!S.storyFlags?.chapter97_open]],
  583:[['chapter97_end',!!S.storyFlags?.chapter97_end],['chapter98_open',!!S.storyFlags?.chapter98_open]],
  589:[['chapter98_end',!!S.storyFlags?.chapter98_end],['chapter99_open',!!S.storyFlags?.chapter99_open]],
  595:[['chapter99_end',!!S.storyFlags?.chapter99_end],['chapter100_open',!!S.storyFlags?.chapter100_open]],
  601:[['chapter100_end',!!S.storyFlags?.chapter100_end],['chapter101_open',!!S.storyFlags?.chapter101_open]],
  607:[['chapter101_end',!!S.storyFlags?.chapter101_end],['chapter102_open',!!S.storyFlags?.chapter102_open]],
  613:[['chapter102_end',!!S.storyFlags?.chapter102_end],['chapter103_open',!!S.storyFlags?.chapter103_open]],
  619:[['chapter103_end',!!S.storyFlags?.chapter103_end],['chapter104_open',!!S.storyFlags?.chapter104_open]],
  625:[['chapter104_end',!!S.storyFlags?.chapter104_end],['chapter105_open',!!S.storyFlags?.chapter105_open]],
  631:[['chapter105_end',!!S.storyFlags?.chapter105_end],['chapter106_open',!!S.storyFlags?.chapter106_open]],
  637:[['chapter106_end',!!S.storyFlags?.chapter106_end],['chapter107_open',!!S.storyFlags?.chapter107_open]],
  643:[['chapter107_end',!!S.storyFlags?.chapter107_end],['chapter108_open',!!S.storyFlags?.chapter108_open]],
  649:[['chapter108_end',!!S.storyFlags?.chapter108_end],['chapter109_open',!!S.storyFlags?.chapter109_open]],
  655:[['chapter109_end',!!S.storyFlags?.chapter109_end],['chapter110_open',!!S.storyFlags?.chapter110_open]],
  661:[['chapter110_end',!!S.storyFlags?.chapter110_end],['chapter111_open',!!S.storyFlags?.chapter111_open]],
  667:[['chapter111_end',!!S.storyFlags?.chapter111_end],['chapter112_open',!!S.storyFlags?.chapter112_open]],
  673:[['chapter112_end',!!S.storyFlags?.chapter112_end],['chapter113_open',!!S.storyFlags?.chapter113_open]],
  679:[['chapter113_end',!!S.storyFlags?.chapter113_end],['chapter114_open',!!S.storyFlags?.chapter114_open]],
  685:[['chapter114_end',!!S.storyFlags?.chapter114_end],['chapter115_open',!!S.storyFlags?.chapter115_open]],
  691:[['chapter115_end',!!S.storyFlags?.chapter115_end],['chapter116_open',!!S.storyFlags?.chapter116_open]],
  697:[['chapter116_end',!!S.storyFlags?.chapter116_end],['chapter117_open',!!S.storyFlags?.chapter117_open]],
  703:[['chapter117_end',!!S.storyFlags?.chapter117_end],['chapter118_open',!!S.storyFlags?.chapter118_open]],
  709:[['chapter118_end',!!S.storyFlags?.chapter118_end],['chapter119_open',!!S.storyFlags?.chapter119_open]],
  715:[['chapter119_end',!!S.storyFlags?.chapter119_end],['chapter120_open',!!S.storyFlags?.chapter120_open]],
  721:[['chapter120_end',!!S.storyFlags?.chapter120_end],['chapter121_open',!!S.storyFlags?.chapter121_open]],
  727:[['chapter121_end',!!S.storyFlags?.chapter121_end],['chapter122_open',!!S.storyFlags?.chapter122_open]],
  733:[['chapter122_end',!!S.storyFlags?.chapter122_end],['chapter123_open',!!S.storyFlags?.chapter123_open]],
  739:[['chapter123_end',!!S.storyFlags?.chapter123_end],['chapter124_open',!!S.storyFlags?.chapter124_open]],
  745:[['chapter124_end',!!S.storyFlags?.chapter124_end],['chapter125_open',!!S.storyFlags?.chapter125_open]],
  751:[['chapter125_end',!!S.storyFlags?.chapter125_end],['chapter126_open',!!S.storyFlags?.chapter126_open]],
  757:[['chapter126_end',!!S.storyFlags?.chapter126_end],['chapter127_open',!!S.storyFlags?.chapter127_open]],
  763:[['chapter127_end',!!S.storyFlags?.chapter127_end],['chapter128_open',!!S.storyFlags?.chapter128_open]],
  769:[['chapter128_end',!!S.storyFlags?.chapter128_end],['chapter129_open',!!S.storyFlags?.chapter129_open]],
  775:[['chapter129_end',!!S.storyFlags?.chapter129_end],['chapter130_open',!!S.storyFlags?.chapter130_open]],
  781:[['chapter130_end',!!S.storyFlags?.chapter130_end],['chapter131_open',!!S.storyFlags?.chapter131_open]],
  787:[['chapter131_end',!!S.storyFlags?.chapter131_end],['chapter132_open',!!S.storyFlags?.chapter132_open]],
  793:[['chapter132_end',!!S.storyFlags?.chapter132_end],['chapter133_open',!!S.storyFlags?.chapter133_open]],
  799:[['chapter133_end',!!S.storyFlags?.chapter133_end],['chapter134_open',!!S.storyFlags?.chapter134_open]],
  805:[['chapter134_end',!!S.storyFlags?.chapter134_end],['chapter135_open',!!S.storyFlags?.chapter135_open]],
  811:[['chapter135_end',!!S.storyFlags?.chapter135_end],['chapter136_open',!!S.storyFlags?.chapter136_open]],
  817:[['chapter136_end',!!S.storyFlags?.chapter136_end],['chapter137_open',!!S.storyFlags?.chapter137_open]],
  823:[['chapter137_end',!!S.storyFlags?.chapter137_end],['chapter138_open',!!S.storyFlags?.chapter138_open]],
  829:[['chapter138_end',!!S.storyFlags?.chapter138_end],['chapter139_open',!!S.storyFlags?.chapter139_open]],
  835:[['chapter139_end',!!S.storyFlags?.chapter139_end],['chapter140_open',!!S.storyFlags?.chapter140_open]],
  841:[['chapter140_end',!!S.storyFlags?.chapter140_end],['chapter141_open',!!S.storyFlags?.chapter141_open]],
  847:[['chapter141_end',!!S.storyFlags?.chapter141_end],['chapter142_open',!!S.storyFlags?.chapter142_open]],
  853:[['chapter142_end',!!S.storyFlags?.chapter142_end],['chapter143_open',!!S.storyFlags?.chapter143_open]],
  859:[['chapter143_end',!!S.storyFlags?.chapter143_end],['chapter144_open',!!S.storyFlags?.chapter144_open]],
  865:[['chapter144_end',!!S.storyFlags?.chapter144_end],['chapter145_open',!!S.storyFlags?.chapter145_open]],
  871:[['chapter145_end',!!S.storyFlags?.chapter145_end],['chapter146_open',!!S.storyFlags?.chapter146_open]],
  877:[['chapter146_end',!!S.storyFlags?.chapter146_end],['chapter147_open',!!S.storyFlags?.chapter147_open]],
  883:[['chapter147_end',!!S.storyFlags?.chapter147_end],['chapter148_open',!!S.storyFlags?.chapter148_open]],
  889:[['chapter148_end',!!S.storyFlags?.chapter148_end],['chapter149_open',!!S.storyFlags?.chapter149_open]],
  895:[['chapter149_end',!!S.storyFlags?.chapter149_end],['chapter150_open',!!S.storyFlags?.chapter150_open]],
  901:[['chapter150_end',!!S.storyFlags?.chapter150_end],['chapter151_open',!!S.storyFlags?.chapter151_open]],
  905:[['chapter151_end',!!S.storyFlags?.chapter151_end],['chapter152_open',!!S.storyFlags?.chapter152_open]],
  909:[['chapter152_end',!!S.storyFlags?.chapter152_end],['chapter153_open',!!S.storyFlags?.chapter153_open]],
  913:[['chapter153_end',!!S.storyFlags?.chapter153_end],['chapter154_open',!!S.storyFlags?.chapter154_open]],
  917:[['chapter154_end',!!S.storyFlags?.chapter154_end],['chapter155_open',!!S.storyFlags?.chapter155_open]],
  921:[['chapter155_end',!!S.storyFlags?.chapter155_end],['chapter156_open',!!S.storyFlags?.chapter156_open]],
  925:[['chapter156_end',!!S.storyFlags?.chapter156_end],['chapter157_open',!!S.storyFlags?.chapter157_open]],
  929:[['chapter157_end',!!S.storyFlags?.chapter157_end],['chapter158_open',!!S.storyFlags?.chapter158_open]],
  933:[['chapter158_end',!!S.storyFlags?.chapter158_end],['chapter159_open',!!S.storyFlags?.chapter159_open]],
  937:[['chapter159_end',!!S.storyFlags?.chapter159_end],['chapter160_open',!!S.storyFlags?.chapter160_open]],
  941:[['chapter160_end',!!S.storyFlags?.chapter160_end],['chapter161_open',!!S.storyFlags?.chapter161_open]],
  945:[['chapter161_end',!!S.storyFlags?.chapter161_end],['chapter162_open',!!S.storyFlags?.chapter162_open]],
  949:[['chapter162_end',!!S.storyFlags?.chapter162_end],['chapter163_open',!!S.storyFlags?.chapter163_open]],
  953:[['chapter163_end',!!S.storyFlags?.chapter163_end],['chapter164_open',!!S.storyFlags?.chapter164_open]],
  957:[['chapter164_end',!!S.storyFlags?.chapter164_end],['chapter165_open',!!S.storyFlags?.chapter165_open]],
  961:[['chapter165_end',!!S.storyFlags?.chapter165_end],['chapter166_open',!!S.storyFlags?.chapter166_open]],
  965:[['chapter166_end',!!S.storyFlags?.chapter166_end],['chapter167_open',!!S.storyFlags?.chapter167_open]]
 };
 // Chapters 4,5 also require the two new characters met in the previous quest.
 if(n>=20&&n<=25){
   const pair=CHAPTER4_MEET_ORDER['q'+(n-1)]||[];
   for(const hero of pair)if(!S.chapter4Met?.[hero])return hero+'_meet';
 }
 const prev='q'+(n-1);
 if(n>=4&&!S.storyFlags?.[prev])return prev;
 for(const [storyId,done] of extras[n]||[])if(!done)return storyId;
 return null;
}
function questIntroStory(q){
 if(!q)return null;
 if(typeof FLESHOUT_LEADS!=='undefined'&&FLESHOUT_LEADS[q.id+'_lead'])return q.id+'_lead';
 if(q.chapter>=3)return q.id+'_intro';
 return null;
}
function questNarrativeReady(q){
 return questBaseUnlocked(q)&&!questPreviousStory(q);
}
function questUnlocked(q){
 if(!questNarrativeReady(q))return false;
 if(S.quests?.[q.id]?.complete||S.investigations?.[q.id])return true;
 const intro=questIntroStory(q);
 return !intro||!!S.storyFlags?.[intro];
}

const fresh=()=>({version:1,hero74RevealMode:'story',hero74MeetSeen:{},storyFlags:{prologue:false,chapter1_open:false,chapter1_end:false,chapter2_open:false,q7:false,q8:false,q9:false,q10:false,q11:false,q12:false,chapter2_end:false,chapter3_open:false,q13:false,q14:false,q15:false,q16:false,q17:false,q18:false,chapter3_end:false,chapter4_open:false,q19:false,q20:false,q21:false,q22:false,q23:false,q24:false,chapter4_end:false,chapter5_open:false,q25:false,q26:false,q27:false,q28:false,q29:false,q30:false,chapter5_end:false,chapter6_open:false,q31:false,q32:false,q33:false,q34:false,q35:false,q36:false,chapter6_end:false,chapter7_open:false,q37:false,q38:false,q39:false,q40:false,q41:false,q42:false,chapter7_end:false,chapter8_open:false,q43:false,q44:false,q45:false,q46:false,q47:false,q48:false,chapter8_end:false,chapter9_open:false,q49:false,q50:false,q51:false,q52:false,q53:false,q54:false,chapter9_end:false,chapter10_open:false,q55:false,q56:false,q57:false,q58:false,q59:false,q60:false,chapter10_end:false,chapter11_open:false,q61:false,q62:false,q63:false,q64:false,q65:false,q66:false,chapter11_end:false,chapter12_open:false,q67:false,q68:false,q69:false,q70:false,q71:false,q72:false,chapter12_end:false,chapter13_open:false,q73:false,q74:false,q75:false,q76:false,q77:false,q78:false,chapter13_end:false,chapter14_open:false,q79:false,q80:false,q81:false,q82:false,q83:false,q84:false,chapter14_end:false,chapter15_open:false,q85:false,q86:false,q87:false,q88:false,q89:false,q90:false,chapter15_end:false,chapter16_open:false,q91:false,q92:false,q93:false,q94:false,q95:false,q96:false,chapter16_end:false,chapter17_open:false,q97:false,q98:false,q99:false,q100:false,q101:false,q102:false,chapter17_end:false,chapter18_open:false,q103:false,q104:false,q105:false,q106:false,q107:false,q108:false,chapter18_end:false,chapter19_open:false,q109:false,q110:false,q111:false,q112:false,q113:false,q114:false,chapter19_end:false,chapter20_open:false,q115:false,q116:false,q117:false,q118:false,q119:false,q120:false,chapter20_end:false,chapter21_open:false,q121:false,q122:false,q123:false,q124:false,q125:false,q126:false,chapter21_end:false,chapter22_open:false,q127:false,q128:false,q129:false,q130:false,q131:false,q132:false,chapter22_end:false,chapter23_open:false,q133:false,q134:false,q135:false,q136:false,q137:false,q138:false,chapter23_end:false,chapter24_open:false,q139:false,q140:false,q141:false,q142:false,q143:false,q144:false,chapter24_end:false,chapter25_open:false,q145:false,q146:false,q147:false,q148:false,q149:false,q150:false,chapter25_end:false,chapter26_open:false,q151:false,q152:false,q153:false,q154:false,q155:false,q156:false,chapter26_end:false,chapter27_open:false,q157:false,q158:false,q159:false,q160:false,q161:false,q162:false,chapter27_end:false,chapter28_open:false,q163:false,q164:false,q165:false,q166:false,q167:false,q168:false,chapter28_end:false,chapter29_open:false,q169:false,q170:false,q171:false,q172:false,q173:false,q174:false,chapter29_end:false,chapter30_open:false,q175:false,q176:false,q177:false,q178:false,q179:false,q180:false,chapter30_end:false,chapter31_open:false,q181:false,q182:false,q183:false,q184:false,q185:false,q186:false,chapter31_end:false,chapter32_open:false,q187:false,q188:false,q189:false,q190:false,q191:false,q192:false,chapter32_end:false,chapter33_open:false,q193:false,q194:false,q195:false,q196:false,q197:false,q198:false,chapter33_end:false,chapter34_open:false,q199:false,q200:false,q201:false,q202:false,q203:false,q204:false,chapter34_end:false,chapter35_open:false,q205:false,q206:false,q207:false,q208:false,q209:false,q210:false,chapter35_end:false,chapter36_open:false,q211:false,q212:false,q213:false,q214:false,q215:false,q216:false,chapter36_end:false,chapter37_open:false,q217:false,q218:false,q219:false,q220:false,q221:false,q222:false,chapter37_end:false,chapter38_open:false,q223:false,q224:false,q225:false,q226:false,q227:false,q228:false,chapter38_end:false,chapter39_open:false,q229:false,q230:false,q231:false,q232:false,q233:false,q234:false,chapter39_end:false,chapter40_open:false,q235:false,q236:false,q237:false,q238:false,q239:false,q240:false,chapter40_end:false,chapter41_open:false,q241:false,q242:false,q243:false,q244:false,q245:false,q246:false,chapter41_end:false,chapter42_open:false,q247:false,q248:false,q249:false,q250:false,q251:false,q252:false,chapter42_end:false,chapter43_open:false,q253:false,q254:false,q255:false,q256:false,q257:false,q258:false,chapter43_end:false,chapter44_open:false,q259:false,q260:false,q261:false,q262:false,q263:false,q264:false,chapter44_end:false,chapter45_open:false,q265:false,q266:false,q267:false,q268:false,q269:false,q270:false,chapter45_end:false,chapter46_open:false,q271:false,q272:false,q273:false,q274:false,q275:false,q276:false,chapter46_end:false,chapter47_open:false,q277:false,q278:false,q279:false,q280:false,q281:false,q282:false,chapter47_end:false,chapter48_open:false,q283:false,q284:false,q285:false,q286:false,q287:false,q288:false,chapter48_end:false,chapter49_open:false,q289:false,q290:false,q291:false,q292:false,q293:false,q294:false,chapter49_end:false,chapter50_open:false,q295:false,q296:false,q297:false,q298:false,q299:false,q300:false,chapter50_end:false,chapter51_open:false,q301:false,q302:false,q303:false,q304:false,q305:false,q306:false,chapter51_end:false,chapter52_open:false,q307:false,q308:false,q309:false,q310:false,q311:false,q312:false,chapter52_end:false,chapter53_open:false,q313:false,q314:false,q315:false,q316:false,q317:false,q318:false,chapter53_end:false,chapter54_open:false,q319:false,q320:false,q321:false,q322:false,q323:false,q324:false,chapter54_end:false,chapter55_open:false,q325:false,q326:false,q327:false,q328:false,q329:false,q330:false,chapter55_end:false,chapter56_open:false,q331:false,q332:false,q333:false,q334:false,q335:false,q336:false,chapter56_end:false,chapter57_open:false,q337:false,q338:false,q339:false,q340:false,q341:false,q342:false,chapter57_end:false,chapter58_open:false,q343:false,q344:false,q345:false,q346:false,q347:false,q348:false,chapter58_end:false,chapter59_open:false,q349:false,q350:false,q351:false,q352:false,q353:false,q354:false,chapter59_end:false,chapter60_open:false,q355:false,q356:false,q357:false,q358:false,q359:false,q360:false,chapter60_end:false,chapter61_open:false,q361:false,q362:false,q363:false,q364:false,q365:false,q366:false,chapter61_end:false,chapter62_open:false,q367:false,q368:false,q369:false,q370:false,q371:false,q372:false,chapter62_end:false,chapter63_open:false,q373:false,q374:false,q375:false,q376:false,q377:false,q378:false,chapter63_end:false,chapter64_open:false,q379:false,q380:false,q381:false,q382:false,q383:false,q384:false,chapter64_end:false,chapter65_open:false,q385:false,q386:false,q387:false,q388:false,q389:false,q390:false,chapter65_end:false,chapter66_open:false,q391:false,q392:false,q393:false,q394:false,q395:false,q396:false,chapter66_end:false,chapter67_open:false,q397:false,q398:false,q399:false,q400:false,q401:false,q402:false,chapter67_end:false,chapter68_open:false,q403:false,q404:false,q405:false,q406:false,q407:false,q408:false,chapter68_end:false,chapter69_open:false,q409:false,q410:false,q411:false,q412:false,q413:false,q414:false,chapter69_end:false,chapter70_open:false,q415:false,q416:false,q417:false,q418:false,q419:false,q420:false,chapter70_end:false,chapter71_open:false,q421:false,q422:false,q423:false,q424:false,q425:false,q426:false,chapter71_end:false,chapter72_open:false,q427:false,q428:false,q429:false,q430:false,q431:false,q432:false,chapter72_end:false,chapter73_open:false,q433:false,q434:false,q435:false,q436:false,q437:false,q438:false,chapter73_end:false,chapter74_open:false,q439:false,q440:false,q441:false,q442:false,q443:false,q444:false,chapter74_end:false,chapter75_open:false,q445:false,q446:false,q447:false,q448:false,q449:false,q450:false,chapter75_end:false,chapter76_open:false,q451:false,q452:false,q453:false,q454:false,q455:false,q456:false,chapter76_end:false,chapter77_open:false,q457:false,q458:false,q459:false,q460:false,q461:false,q462:false,chapter77_end:false,chapter78_open:false,q463:false,q464:false,q465:false,q466:false,q467:false,q468:false,chapter78_end:false,chapter79_open:false,q469:false,q470:false,q471:false,q472:false,q473:false,q474:false,chapter79_end:false,chapter80_open:false,q475:false,q476:false,q477:false,q478:false,q479:false,q480:false,chapter80_end:false,chapter81_open:false,q481:false,q482:false,q483:false,q484:false,q485:false,q486:false,chapter81_end:false,chapter82_open:false,q487:false,q488:false,q489:false,q490:false,q491:false,q492:false,chapter82_end:false,chapter83_open:false,q493:false,q494:false,q495:false,q496:false,q497:false,q498:false,chapter83_end:false,chapter84_open:false,q499:false,q500:false,q501:false,q502:false,q503:false,q504:false,chapter84_end:false,chapter85_open:false,q505:false,q506:false,q507:false,q508:false,q509:false,q510:false,chapter85_end:false,chapter86_open:false,q511:false,q512:false,q513:false,q514:false,q515:false,q516:false,chapter86_end:false,chapter87_open:false,q517:false,q518:false,q519:false,q520:false,q521:false,q522:false,chapter87_end:false,chapter88_open:false,q523:false,q524:false,q525:false,q526:false,q527:false,q528:false,chapter88_end:false,chapter89_open:false,q529:false,q530:false,q531:false,q532:false,q533:false,q534:false,chapter89_end:false,chapter90_open:false,q535:false,q536:false,q537:false,q538:false,q539:false,q540:false,chapter90_end:false,chapter91_open:false,q541:false,q542:false,q543:false,q544:false,q545:false,q546:false,chapter91_end:false,chapter92_open:false,q547:false,q548:false,q549:false,q550:false,q551:false,q552:false,chapter92_end:false,chapter93_open:false,q553:false,q554:false,q555:false,q556:false,q557:false,q558:false,chapter93_end:false,chapter94_open:false,q559:false,q560:false,q561:false,q562:false,q563:false,q564:false,chapter94_end:false,chapter95_open:false,q565:false,q566:false,q567:false,q568:false,q569:false,q570:false,chapter95_end:false,chapter96_open:false,q571:false,q572:false,q573:false,q574:false,q575:false,q576:false,chapter96_end:false,chapter97_open:false,q577:false,q578:false,q579:false,q580:false,q581:false,q582:false,chapter97_end:false,chapter98_open:false,q583:false,q584:false,q585:false,q586:false,q587:false,q588:false,chapter98_end:false,chapter99_open:false,q589:false,q590:false,q591:false,q592:false,q593:false,q594:false,chapter99_end:false,chapter100_open:false,q595:false,q596:false,q597:false,q598:false,q599:false,q600:false,chapter100_end:false,chapter101_open:false,q601:false,q602:false,q603:false,q604:false,q605:false,q606:false,chapter101_end:false,chapter102_open:false,q607:false,q608:false,q609:false,q610:false,q611:false,q612:false,chapter102_end:false,chapter103_open:false,q613:false,q614:false,q615:false,q616:false,q617:false,q618:false,chapter103_end:false,chapter104_open:false,q619:false,q620:false,q621:false,q622:false,q623:false,q624:false,chapter104_end:false,chapter105_open:false,q625:false,q626:false,q627:false,q628:false,q629:false,q630:false,chapter105_end:false,chapter106_open:false,q631:false,q632:false,q633:false,q634:false,q635:false,q636:false,chapter106_end:false,chapter107_open:false,q637:false,q638:false,q639:false,q640:false,q641:false,q642:false,chapter107_end:false,chapter108_open:false,q643:false,q644:false,q645:false,q646:false,q647:false,q648:false,chapter108_end:false,chapter109_open:false,q649:false,q650:false,q651:false,q652:false,q653:false,q654:false,chapter109_end:false,chapter110_open:false,q655:false,q656:false,q657:false,q658:false,q659:false,q660:false,chapter110_end:false,chapter111_open:false,q661:false,q662:false,q663:false,q664:false,q665:false,q666:false,chapter111_end:false,chapter112_open:false,q667:false,q668:false,q669:false,q670:false,q671:false,q672:false,chapter112_end:false,chapter113_open:false,q673:false,q674:false,q675:false,q676:false,q677:false,q678:false,chapter113_end:false,chapter114_open:false,q679:false,q680:false,q681:false,q682:false,q683:false,q684:false,chapter114_end:false,chapter115_open:false,q685:false,q686:false,q687:false,q688:false,q689:false,q690:false,chapter115_end:false,chapter116_open:false,q691:false,q692:false,q693:false,q694:false,q695:false,q696:false,chapter116_end:false,chapter117_open:false,q697:false,q698:false,q699:false,q700:false,q701:false,q702:false,chapter117_end:false,chapter118_open:false,q703:false,q704:false,q705:false,q706:false,q707:false,q708:false,chapter118_end:false,chapter119_open:false,q709:false,q710:false,q711:false,q712:false,q713:false,q714:false,chapter119_end:false,chapter120_open:false,q715:false,q716:false,q717:false,q718:false,q719:false,q720:false,chapter120_end:false,chapter121_open:false,q721:false,q722:false,q723:false,q724:false,q725:false,q726:false,chapter121_end:false,chapter122_open:false,q727:false,q728:false,q729:false,q730:false,q731:false,q732:false,chapter122_end:false,chapter123_open:false,q733:false,q734:false,q735:false,q736:false,q737:false,q738:false,chapter123_end:false,chapter124_open:false,q739:false,q740:false,q741:false,q742:false,q743:false,q744:false,chapter124_end:false,chapter125_open:false,q745:false,q746:false,q747:false,q748:false,q749:false,q750:false,chapter125_end:false,chapter126_open:false,q751:false,q752:false,q753:false,q754:false,q755:false,q756:false,chapter126_end:false,chapter127_open:false,q757:false,q758:false,q759:false,q760:false,q761:false,q762:false,chapter127_end:false,chapter128_open:false,q763:false,q764:false,q765:false,q766:false,q767:false,q768:false,chapter128_end:false,chapter129_open:false,q769:false,q770:false,q771:false,q772:false,q773:false,q774:false,chapter129_end:false,chapter130_open:false,q775:false,q776:false,q777:false,q778:false,q779:false,q780:false,chapter130_end:false,chapter131_open:false,q781:false,q782:false,q783:false,q784:false,q785:false,q786:false,chapter131_end:false,chapter132_open:false,q787:false,q788:false,q789:false,q790:false,q791:false,q792:false,chapter132_end:false,chapter133_open:false,q793:false,q794:false,q795:false,q796:false,q797:false,q798:false,chapter133_end:false,chapter134_open:false,q799:false,q800:false,q801:false,q802:false,q803:false,q804:false,chapter134_end:false,chapter135_open:false,q805:false,q806:false,q807:false,q808:false,q809:false,q810:false,chapter135_end:false,chapter136_open:false,q811:false,q812:false,q813:false,q814:false,q815:false,q816:false,chapter136_end:false,chapter137_open:false,q817:false,q818:false,q819:false,q820:false,q821:false,q822:false,chapter137_end:false,chapter138_open:false,q823:false,q824:false,q825:false,q826:false,q827:false,q828:false,chapter138_end:false,chapter139_open:false,q829:false,q830:false,q831:false,q832:false,q833:false,q834:false,chapter139_end:false,chapter140_open:false,q835:false,q836:false,q837:false,q838:false,q839:false,q840:false,chapter140_end:false,chapter141_open:false,q841:false,q842:false,q843:false,q844:false,q845:false,q846:false,chapter141_end:false,chapter142_open:false,q847:false,q848:false,q849:false,q850:false,q851:false,q852:false,chapter142_end:false,chapter143_open:false,q853:false,q854:false,q855:false,q856:false,q857:false,q858:false,chapter143_end:false,chapter144_open:false,q859:false,q860:false,q861:false,q862:false,q863:false,q864:false,chapter144_end:false,chapter145_open:false,q865:false,q866:false,q867:false,q868:false,q869:false,q870:false,chapter145_end:false,chapter146_open:false,q871:false,q872:false,q873:false,q874:false,q875:false,q876:false,chapter146_end:false,chapter147_open:false,q877:false,q878:false,q879:false,q880:false,q881:false,q882:false,chapter147_end:false,chapter148_open:false,q883:false,q884:false,q885:false,q886:false,q887:false,q888:false,chapter148_end:false,chapter149_open:false,q889:false,q890:false,q891:false,q892:false,q893:false,q894:false,chapter149_end:false,chapter150_open:false,q895:false,q896:false,q897:false,q898:false,q899:false,q900:false,chapter150_end:false,chapter151_open:false,q901:false,q902:false,q903:false,q904:false,chapter151_end:false,chapter152_open:false,q905:false,q906:false,q907:false,q908:false,chapter152_end:false,chapter153_open:false,q909:false,q910:false,q911:false,q912:false,chapter153_end:false,chapter154_open:false,q913:false,q914:false,q915:false,q916:false,chapter154_end:false,chapter155_open:false,q917:false,q918:false,q919:false,q920:false,chapter155_end:false,chapter156_open:false,q921:false,q922:false,q923:false,q924:false,chapter156_end:false,chapter157_open:false,q925:false,q926:false,q927:false,q928:false,chapter157_end:false,q3:false,q4:false,q5:false,q6:false,seaside_meet:false,lighthouse_meet:false},gems:3000,gold:1800,pulls:0,owned:{momoka_work:{lv:1,aff:0,lb:0,copies:0},milku_work:{lv:1,aff:0,lb:0,copies:0},akane_work:{lv:1,aff:0,lb:0,copies:0},aoi_work:{lv:1,aff:0,lb:0,copies:0}},party:['momoka_work','milku_work','akane_work','aoi_work'],quests:{},achievements:{},grindRuns:{},gachaPity:0,gachaSrStreak:0,dailyChats:{},love:initialLove(),dailySkips:{date:"",count:0},farmGemsDaily:{date:"",amount:0},dailyExpDungeon:{date:"",count:0},chapterChoiceMemory:{},bondRead:{momoka:[false,false,false,false,false],milku:[false,false,false,false,false],...Object.fromEntries(NEW_HERO_IDS.map(id=>[id,[false,false,false,false,false]]))},choiceMemories:{},choiceMemoryDay:{},choiceMemoryShown:{},choiceBattleShown:{},bondLastTopic:{momoka:-1,milku:-1,...Object.fromEntries(NEW_HERO_IDS.map(id=>[id,-1]))},talks:0,selected:'momoka_work',currentQuest:'q1',battleMode:'turn',battleModeOptInV03466:true,mode:'auto',homeFavorite:'momoka',homeUnitId:'momoka_work',playerName:'主人公',questGuideSeen:false,onboarding:{enabled:false,stage:'none',seen:{}},artPose:'dynamic',audio:validAudioSettings(null),gameStarted:false,investigations:{},insightRewards:{},metPeople:{},shinonomeMet:false,oldcafeMet:false,oldcafeMeetingProgress:0,stationMet:false,stationMeetingProgress:0,schoolMet:false,schoolMeetingProgress:0,officeMet:false,officeMeetingProgress:0,seasideMet:false,seasideMeetingProgress:0,lighthouseMet:false,lighthouseMeetingProgress:0,tsubakiMet:false,erikaMet:false,kanameMet:false,kaedeMet:false,tsubakiMeetingProgress:0,erikaMeetingProgress:0,kanameMeetingProgress:0,kaedeMeetingProgress:0,sisterTalkSeen:{},chapter3Met:{saki:false,yuzu:false,anzu:false,reiko:false,chiyo:false,nazuna:false},chapter4Met:Object.fromEntries(NEW_HERO_IDS_V028.map(id=>[id,false])),heroSelectTickets:1,heroSelectTicketGranted:true,pickupStartDay:{shinonome:null,oldcafe:null,station:null,school_new:null,seaside:null,lighthouse:null,tsubaki:null,erika:null,kaname:null,kaede:null,chapter3_port:null,chapter4_city:null}});
// SaveStore deliberately reads/writes only KEY. OLD_KEY remains strictly read-only for backup.
const SaveStore=Object.freeze({
  key:KEY,
  read(){
    try {return window.localStorage.getItem(KEY)}
    catch(e){console.warn('[Yoiboshi] Browser storage unavailable:',e);return null}
  },
  readLegacy(){
    try {return window.localStorage.getItem(OLD_KEY)}
    catch(e){console.warn('[Yoiboshi] Legacy save unavailable for backup:',e);return null}
  },
  write(value){
    try {window.localStorage.setItem(KEY,JSON.stringify(value));return true}
    catch(e){console.warn('[Yoiboshi] Save was kept in memory only:',e);return false}
  }
});
const isRecord=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const integerOr=(value,fallback,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(value)?Math.min(max,Math.max(min,value)):fallback;
const ECONOMY=Object.freeze({LEVEL_COST_PER_LV:110,FIRST_CLEAR_GOLD:650,FARM_GOLD:{q1:400,q2:470,q3:510,q4:530,q5:550,q6:600,q7:640,q8:680,q9:720,q10:750,q11:780,q12:850,q13:900,q14:950,q15:1000,q16:1040,q17:1120,q18:1160},FARM_GEMS:{q1:8,q2:12,q3:13,q4:14,q5:15,q6:18,q7:19,q8:20,q9:22,q10:24,q11:26,q12:30,q13:31,q14:32,q15:33,q16:34,q17:36,q18:36},DAILY_CHAT_MAX:3,SKIP_DAILY_MAX:10});
// RE:START Ver.0.9.2.1 — romantic day simulation (existing authored source data untouched).
const ROMANCE_RULES=Object.freeze({ACTIONS_PER_DAY:3,NEGLECT_DAYS:5,MOOD_LIMIT:2,REPLY_GAINS:[1,0,0]});
const ROMANCE_PLACES=Object.freeze([
 {id:'taiyaki',name:'東雲商店街のたい焼き屋',short:'たい焼き屋',likes:{momoka:'like',milku:'like'}},
 {id:'cafe',name:'西通りの喫茶街',short:'喫茶街',likes:{momoka:'normal',milku:'like'}},
 {id:'park',name:'宵星臨海公園',short:'臨海公園',likes:{momoka:'like',milku:'normal'}},
 {id:'arcade',name:'駅前のゲームセンター',short:'ゲームセンター',likes:{momoka:'like',milku:'dislike'}},
 {id:'library',name:'宵星市立図書館',short:'図書館',likes:{momoka:'dislike',milku:'like'}},
 {id:'horror',name:'映画館（ホラー上映）',short:'ホラー映画',likes:{momoka:'dislike',milku:'normal'}}
]);

// Ver.0.9.2.1 romance content-only extensions. Existing authored PEOPLE/ART/UNITS/BOND_STORIES stay byte-identical.
// Seven-heroine registry: old authored content remains in its original constants; new content is isolated in js/romance7.js.
const ORIGINAL_HERO_IDS=Object.freeze(['momoka','milku','reina','akane','aoi','chinatsu','nagi']);
const NEW_HERO_IDS=Object.freeze(['reina','akane','aoi','chinatsu','nagi',...SHINONOME_HERO_IDS,...OLDCAFE_HERO_IDS,...STATION_HERO_IDS,...NEW_Q4_HERO_IDS,...SEASIDE_HERO_IDS,...LIGHTHOUSE_HERO_IDS,...CHAPTER2_ALL_HERO_IDS,...NEW_HERO_IDS_V027,...NEW_HERO_IDS_V028,...NEW_HERO_IDS_V0420,...NEW_HERO_IDS_V0500,...NEW_HERO_IDS_V0690,...NEW_HERO_IDS_V0692,...NEW_HERO_IDS_V0750,...NEW_HERO_IDS_V0760,...NEW_HERO_IDS_V0780,...NEW_HERO_IDS_V0810,...NEW_HERO_IDS_V0830,...NEW_HERO_IDS_V0840,...NEW_HERO_IDS_V0850,...NEW_HERO_IDS_V0860,...NEW_HERO_IDS_V0870,...NEW_HERO_IDS_V0880,...NEW_HERO_IDS_V0890,...NEW_HERO_IDS_V0900,...NEW_HERO_IDS_V0910,...NEW_HERO_IDS_V0920,...NEW_HERO_IDS_V0930,...NEW_HERO_IDS_V0940,...NEW_HERO_IDS_V0950,...NEW_HERO_IDS_V0960,...NEW_HERO_IDS_V0970,...NEW_HERO_IDS_V1080,...NEW_HERO_IDS_V1090,...NEW_HERO_IDS_V1100,...NEW_HERO_IDS_V1110,...NEW_HERO_IDS_V1120]);
const HERO_IDS=Object.freeze([...ORIGINAL_HERO_IDS,...SHINONOME_HERO_IDS,...OLDCAFE_HERO_IDS,...STATION_HERO_IDS,...NEW_Q4_HERO_IDS,...SEASIDE_HERO_IDS,...LIGHTHOUSE_HERO_IDS,...CHAPTER2_ALL_HERO_IDS,...NEW_HERO_IDS_V027,...NEW_HERO_IDS_V028,...NEW_HERO_IDS_V0420,...NEW_HERO_IDS_V0500,...NEW_HERO_IDS_V0690,...NEW_HERO_IDS_V0692,...NEW_HERO_IDS_V0750,...NEW_HERO_IDS_V0760,...NEW_HERO_IDS_V0780,...NEW_HERO_IDS_V0810,...NEW_HERO_IDS_V0830,...NEW_HERO_IDS_V0840,...NEW_HERO_IDS_V0850,...NEW_HERO_IDS_V0860,...NEW_HERO_IDS_V0870,...NEW_HERO_IDS_V0880,...NEW_HERO_IDS_V0890,...NEW_HERO_IDS_V0900,...NEW_HERO_IDS_V0910,...NEW_HERO_IDS_V0920,...NEW_HERO_IDS_V0930,...NEW_HERO_IDS_V0940,...NEW_HERO_IDS_V0950,...NEW_HERO_IDS_V0960,...NEW_HERO_IDS_V0970,...NEW_HERO_IDS_V1080,...NEW_HERO_IDS_V1090,...NEW_HERO_IDS_V1100,...NEW_HERO_IDS_V1110,...NEW_HERO_IDS_V1120]);
const INVESTIGATION_HERO_IDS=ORIGINAL_HERO_IDS;
function extraHero(id){return ROMANCE7[id]||ROMANCE_SHINONOME[id]||ROMANCE_OLDCAFE[id]||ROMANCE_STATION[id]||ROMANCE_SCHOOL[id]||ROMANCE_SEASIDE[id]||ROMANCE_LIGHTHOUSE[id]||ROMANCE_CHAPTER2[id]||ROMANCE_CHAPTER2_LATE[id]||ROMANCE_V027[id]||ROMANCE_V028[id]||ROMANCE_V0420[id]||ROMANCE_V0500[id]||ROMANCE_V0690[id]||ROMANCE_V0692[id]||ROMANCE_V0750[id]||ROMANCE_V0760[id]||ROMANCE_V0780[id]||ROMANCE_V0810[id]||ROMANCE_V0830[id]||ROMANCE_V0840[id]||ROMANCE_V0850[id]||ROMANCE_V0860[id]||ROMANCE_V0870[id]||ROMANCE_V0880[id]||ROMANCE_V0890[id]||ROMANCE_V0900[id]||ROMANCE_V0910[id]||ROMANCE_V0920[id]||ROMANCE_V0930[id]||ROMANCE_V0940[id]||ROMANCE_V0950[id]||ROMANCE_V0960[id]||ROMANCE_V0970[id]||ROMANCE_V1080[id]||ROMANCE_V1090[id]||ROMANCE_V1100[id]||ROMANCE_V1110[id]||ROMANCE_V1120[id]||null}
function romancePlaceLike(place,id){return place.likes[id]??extraHero(id)?.likes[place.id]??'normal'}
// Story reveal comes before romance access. Owned legacy Nagi stays in the save but is locked until q6.
// fix22: 本編・出会い場面に登場していないヒロインは募集・交流に出さない（所持済みカードは従来どおり使える）
const STORY_APPEARANCE_GATE=Object.freeze({sumika:null,hono:null,reika:'q10'});
function storyAppearanceOk(id,save=S){
 if(!Object.prototype.hasOwnProperty.call(STORY_APPEARANCE_GATE,id))return true;
 if(save?.owned?.[id+'_work'])return true;
 const q=STORY_APPEARANCE_GATE[id];
 return !!q&&!!save?.quests?.[q]?.complete;
}
const STORY_MET_PEOPLE={shinonome_meet:['hiyori','koyori'],oldcafe_meet:['suiran','cocoa'],station_meet:['jun','yui'],school_meet:['fumika','kyoko'],office_meet:['makoto','shino'],seaside_meet:['ena','shio'],walk_shinonome:['kirari','maron'],walk_oldcafe:['lilith','ageha'],walk_station:['riko','koharu','luna','mio'],walk_office:['shizuku'],walk_seaside:['mai','marin']};
function personMet(save,id){if(save&&save.metPeople&&typeof save.metPeople==='object')return !!save.metPeople[id];return true;}
function applyMetPeople(id){const ps=STORY_MET_PEOPLE[id];if(!ps)return;if(!S.metPeople||typeof S.metPeople!=='object')S.metPeople={};for(const p of ps)S.metPeople[p]=true;}
function heroineStoryRevealed(id,save=S){
 if(!heroV0690Visible(id,save))return false;
 if(!storyAppearanceOk(id,save))return false;
 if(id==='reina'&&!save?.storyFlags?.chapter1_open&&!heroineOwned(id,save))return false;
 if(id==='chinatsu'&&!save?.storyFlags?.q4_lead&&!save?.storyFlags?.q4&&!heroineOwned(id,save))return false;
 if(NEW_HERO_IDS_V027.includes(id))return isV027HeroRevealed(id,save);
 if(NEW_HERO_IDS_V028.includes(id))return isV028HeroRevealed(id,save);
  if(NEW_HERO_IDS_V0420.includes(id))return isV0420Revealed(id,save);
 if(NEW_HERO_IDS_V0500.includes(id))return isV0500Revealed(id,save);
 if(NEW_HERO_IDS_V0810.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0810[id]]?.complete;
 if(NEW_HERO_IDS_V0830.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0830[id]]?.complete;
 if(NEW_HERO_IDS_V0840.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0840[id]]?.complete;
 if(NEW_HERO_IDS_V0850.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0850[id]]?.complete;
 if(NEW_HERO_IDS_V0860.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0860[id]]?.complete;
  if(NEW_HERO_IDS_V0870.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0870[id]]?.complete;
 if(NEW_HERO_IDS_V0880.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0880[id]]?.complete;
 if(NEW_HERO_IDS_V0890.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0890[id]]?.complete;
 if(NEW_HERO_IDS_V0900.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0900[id]]?.complete;
 if(NEW_HERO_IDS_V0910.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0910[id]]?.complete;
 if(NEW_HERO_IDS_V0920.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0920[id]]?.complete;
 if(NEW_HERO_IDS_V0930.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0930[id]]?.complete;
 if(NEW_HERO_IDS_V0940.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0940[id]]?.complete;
 if(NEW_HERO_IDS_V0950.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0950[id]]?.complete;
 if(NEW_HERO_IDS_V0960.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0960[id]]?.complete;
 if(NEW_HERO_IDS_V0970.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V0970[id]]?.complete;
 if(NEW_HERO_IDS_V1080.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V1080[id]]?.complete;
 if(NEW_HERO_IDS_V1090.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V1090[id]]?.complete;
 if(NEW_HERO_IDS_V1100.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V1100[id]]?.complete;
 if(NEW_HERO_IDS_V1110.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V1110[id]]?.complete;
 if(NEW_HERO_IDS_V1120.includes(id))return !!save?.quests?.[NEW_HERO_REVEAL_V1120[id]]?.complete;
 if(id==='nagi')return !!save.quests?.q6?.complete;
 if(SHINONOME_HERO_IDS.includes(id))return personMet(save,id);
 if(OLDCAFE_HERO_IDS.includes(id))return personMet(save,id);
 if(STATION_HERO_IDS.includes(id))return personMet(save,id);
 if(SCHOOL_HERO_IDS.includes(id))return personMet(save,id);
 if(OFFICE_HERO_IDS.includes(id))return personMet(save,id);
 if(SEASIDE_HERO_IDS.includes(id))return personMet(save,id);
 if(LIGHTHOUSE_HERO_IDS.includes(id))return !!save.lighthouseMet;
 if(id==='tsubaki')return !!save.tsubakiMet;
 if(id==='erika')return !!save.erikaMet;
 if(id==='kaname')return !!save.kanameMet;
 if(id==='kaede')return !!save.kaedeMet;
 return true;
}
function heroineVisibleInTalk(id,save=S){return heroV0690Visible(id,save)&&(heroineStoryRevealed(id,save)||(id==='nagi'&&heroineOwned(id,save)))}
function romanceHeroAvailable(id){return HERO_IDS.includes(id)&&heroV0690Visible(id,S)&&(NEW_HERO_IDS_V0810.includes(id)||NEW_HERO_IDS_V0830.includes(id)||NEW_HERO_IDS_V0840.includes(id)||NEW_HERO_IDS_V0850.includes(id)||NEW_HERO_IDS_V0860.includes(id)||NEW_HERO_IDS_V0870.includes(id)||NEW_HERO_IDS_V0880.includes(id)||NEW_HERO_IDS_V0890.includes(id)||NEW_HERO_IDS_V0900.includes(id)||NEW_HERO_IDS_V0910.includes(id)||NEW_HERO_IDS_V0920.includes(id)||NEW_HERO_IDS_V0930.includes(id)||NEW_HERO_IDS_V0940.includes(id)||NEW_HERO_IDS_V0950.includes(id)||NEW_HERO_IDS_V0960.includes(id)||NEW_HERO_IDS_V0970.includes(id)||NEW_HERO_IDS_V1080.includes(id)||NEW_HERO_IDS_V1090.includes(id)||NEW_HERO_IDS_V1100.includes(id)||NEW_HERO_IDS_V1110.includes(id)||NEW_HERO_IDS_V1120.includes(id)||heroineOwned(id))&&heroineStoryRevealed(id)}
// Daily speech is selected from existing affection. No new save field is required.
function romanceStageTier(id,aff){return (id==='lilith'||id==='cocoa'||id==='mio'||id==='yume')?(aff<20?'early':aff<40&&id!=='cocoa'?'mid':'late'):'late'}
function romanceStagePack(l,id){return (ROMANCE_STATION_STAGE_LINES[id]||ROMANCE_LIGHTHOUSE_STAGE_LINES[id]||ROMANCE_STAGE_LINES[id])?.[romanceStageTier(id,l.affection?.[id]||0)]||null}
function romanceMoodOptions(l,id,state){
 const base=romanceStagePack(l,id)?.moods?.[state]||ROMANCE_MOOD_VARIANTS[id][state];
 // Two small, conditional conversations; neither becomes visible before the related heroines are met.
 if(v027GameReady&&id==='luna'&&state==='normal'&&isV027HeroRevealed('saki')&&isV027HeroRevealed('yuzu'))return [...base,'いとこのサキとユズ、二人で宵波を始めたんだ。黒羽家の音楽は、離れていてもつながってる。'];
  if(v027GameReady&&id==='ageha'&&state==='normal'&&isV027HeroRevealed('anzu'))return [...base,'元弟子のあんず、あの子は人の指先を見るのが上手いの。私の手まで見抜くから、油断できないわ。'];
  // Chapter 4 links appear only once their new heroine has been met.
 if(id==='maron'&&state==='normal'&&v027GameReady&&isV028HeroRevealed('chihiro'))return [...base,'花村店長、今朝は蕾を一つずつ眺めていたの。私もあんなふうに、花を大事にしたいな。'];
 if(id==='marin'&&state==='normal'&&v027GameReady&&isV028HeroRevealed('karen'))return [...base,'隣のサーフショップのカレンさん、今日も波の話してくれたよ! 海って元気出るよね。'];
 if(id==='akane'&&state==='normal'&&v027GameReady&&isV028HeroRevealed('yuriko'))return [...base,'観光課の百合子先輩、祭りの準備で忙しいのにみんなを見てくれるんだ。私も頑張ろう!'];
 if(id==='luna'&&state==='normal'&&v027GameReady&&isV028HeroRevealed('ritsu'))return [...base,'リツの夜のラジオ、私もときどき聴くんだ。あの人、歌の前の静けさまで分かってくれる。'];
 return base;
}
function romancePlaceLinesFor(l,id,place){return romanceStagePack(l,id)?.placeLines?.[place]||ROMANCE_PLACE_LINES[id][place]}
function romanceInviteText(l,id){return romanceStagePack(l,id)?.invite||extraHero(id)?.invite||''}
function romanceTopicLines(id){const base=extraHero(id)?.topics||[],texts=romanceStagePack(loveState(),id)?.topics;return texts?base.map((t,i)=>({...t,text:texts[i]})):base}
const ROMANCE_WEATHERS=Object.freeze(['sun','cloud','rain']);
const ROMANCE_WEATHER_LABELS=Object.freeze({sun:'晴れ',cloud:'くもり',rain:'雨'});
const ROMANCE_GAIN=Object.freeze({place:Object.freeze({like:2,normal:1,dislike:0}),reply:Object.freeze({best:1,other:0,bad:0}),invitation:2});
const ROMANCE_MOOD_VARIANTS=Object.freeze({...Object.fromEntries(NEW_HERO_IDS.map(id=>[id,extraHero(id).moods])), "momoka":{"good":["えへへ、今日は歩くだけで楽しいかも。キミ、競争する？","ね、見て！　晴れてなくても、なんかいいことありそう！","たい焼きの匂いで目が覚めちゃった。寄り道しよ！","今日はぜったい笑わせるから、覚悟してね！","なんだか足が軽いな。……浮かれてないもん！"],"normal":["今日は何しよっか。決めるの、キミに任せちゃおうかな。","ねえ、遠回りして帰らない？　理由はないんだけど。","商店街って、毎日違う顔してるよね。","今日はゆっくり歩きたい気分。つきあってくれる？","さっきたい焼きの店主さんに呼び止められちゃった。"],"low":["あっ、いたいた！　ねえねえ、今日の話、聞いてよ……って、あれ？","えへへ、なんか声だけ元気すぎる？　気のせいだって！","今日はいっぱいしゃべりたいんだ。静かになると考えちゃうから。","ちょっと寝不足なだけ。だから、楽しいこと探そ！","ほら、笑顔！　……ちゃんとできてる、よね。"],"sulk":["あ、責任者さん。……もう忘れられたと思った。","たい焼きのしっぽ、ひとりで食べちゃったからね。","べつに怒ってないよ。……ほんとに、少ししか。","ねえ、今さらなんだけど。私の予定、空いてたんだよ？","今日も忙しい？　……だったら、先に言ってほしかったな。"]},"milku":{"good":["ふふ、今日は焼き菓子がきれいに膨らんだんです。","この先に新しい喫茶店があるそうです。気になりますね。","試作品、今日は全部残っていますよ。……本当です。","なんだか足取りが軽くて。こういう日もありますね。","ふふ、少しだけ自慢したいことがあるんです。"],"normal":["お帰りなさい。今日は温かいものがいいですね。","このお店のカップ、模様が素敵ですね。","今日は道を変えて帰りませんか。","新しいレシピを眺めていると、時間を忘れます。","荷物は半分持ちますね。……え、重くありませんよ。"],"low":["コーヒーはお砂糖を二つ……あれ、もう聞きましたか？","ふふ、今日は同じ説明を二度してしまいました。","……すみません、少し手順を飛ばしてしまって。","お茶を入れましょうか。あ、もう入れていましたね。","今日は新作を焼いたんです。……何を入れたか、少し曖昧で。"],"sulk":["責任者さん、お忙しかったんですね。……分かっています。","二人分のカップを用意してしまったんです。癖ですね。","ふふ、今日はひとりでお茶を飲む予定でした。","ええ、元気です。……本当に、それだけですか？","またお会いできたんですね。少し意外でした。"]}});
const ROMANCE_REPLY_CHOICES=Object.freeze({general:{"momoka":{"tease":["次の勝負も、ももかの勝ちでいいのか？","その顔、今日は俺の勝ちってことだな。"],"praise":["一緒にいると、時間の流れが違うな。","今日の景色、ももかと見ると悪くない。"],"care":["さっきの言葉、少し気になっていたんだ。","帰り道、もう少しゆっくり歩こう。"]},"milku":{"tease":["次は俺が試作品の審査員かな。","俺のほうが先に気づいたことにしておこうか。"],"praise":["今日の選び方、みるくらしいと思った。","みるくの工夫、俺には伝わっている。"],"care":["さっき、少し考え込んでいただろう。","次の予定は、みるくのペースで決めよう。"]}},byPlace:{"momoka":{"taiyaki":["しっぽ派の判定、今日は俺が引き受けよう。","焼きたてを一番に見つけたのはももかだな。","紙袋、半分持とうか。"],"cafe":["苦いコーヒー勝負なら、また挑むか？","窓際の席、ももかが見つけてくれてよかった。","砂糖、まだここに置いておくぞ。"],"park":["次は海風と追いかけっこでもするか？","海を見るときのももか、いい顔をしてるな。","風が強いな。こっちの道にしよう。"],"arcade":["その連勝記録、俺が止めてもいいか？","ゲームに夢中なももか、見ていて飽きない。","指、さっきから振っていただろう。"],"library":["静かに勝負するなら、目だけで会話するか？","本の山を崩さず戻したの、すごいな。","外に出たら、少し話そう。"],"horror":["今の音、俺より先に気づいたな。","最後まで座っていたのは立派だと思う。","明るい道、こっちだったな。"]},"milku":{"taiyaki":["味見担当なら、俺にも役目がありそうだな。","あんこの香りを当てるの、上手だな。","熱いから、包み紙をもう一枚使おう。"],"cafe":["店長なら、俺にどの席を勧める？","カップを見る目が、いつも真剣だな。","今日のメニュー、あとで一緒に書き留めよう。"],"park":["風に飛ばされたレシピ、俺が捕まえる番だな。","海の色に気づいたのは、みるくが先だ。","風が変わったな。帰りは橋の下を通ろう。"],"arcade":["機械と仲直りできたら、俺に教えてくれ。","あの難しい説明を聞き切ったのはすごい。","次は操作の少ないゲームにしようか。"],"library":["レシピ本の棚、俺より早く見つけたな。","選んだ一冊、みるくらしいな。","本が重そうだ。俺も持つよ。"],"horror":["ポップコーンの減りで、場面の怖さが分かるな。","暗い画面でも細かいところを見ていたな。","次は明るい映画にしようか。"]}}});
const ROMANCE_REPLY_ALTERNATIVES=Object.freeze({"momoka":{"good":{"tease":"えっ、そこで勝負しかける？　えへへ、受けて立つよ！","praise":"そんなこと言われると、こっちが照れるんだけど！","care":"気づかいすぎー！　でも、一緒に歩こ。"},"normal":{"tease":"今日は競争する気分じゃないの。……でも笑っちゃった。","praise":"……うん。今の言葉、覚えておくね。","care":"それなら、あと少しだけ隣にいてね。"},"low":{"tease":"ごめん、今はツッコミも出てこないや。","praise":"……嬉しいのに、ちゃんと返せないな。","care":"あ、分かった？　……ちょっとだけ聞いてくれる？"}},"milku":{"good":{"tease":"ふふ、今度の勝負は私からお誘いしますね。","praise":"……そんなふうに見てくださっていたんですね。","care":"今日は大丈夫です。……でも、お言葉は嬉しいです。"},"normal":{"tease":"あら、からかわれてしまいましたね。","praise":"ありがとうございます。少し顔が熱くなります。","care":"……気づいていただけたなら、よかったです。"},"low":{"tease":"今日は冗談を受け止める余裕がなくて……すみません。","praise":"……今は上手にお返事できません。","care":"気づかれてしまいましたね。……少しだけ、話しても？"}}});
const ROMANCE_REPLY_TYPES=Object.freeze(['tease','praise','care']);
function randomPick(list){return list[Math.floor(Math.random()*list.length)]}
function chooseDifferent(list,last){return randomPick(list.filter(x=>x!==last).length?list.filter(x=>x!==last):list)}
const EXPRESSION_BY_MOOD=Object.freeze({good:'smile',normal:'normal',low:'sad',sulk:'pout'});
let expressionFxMemory={};
function motionReduced(){return !!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)}
function moodToFace(value){return EXPRESSION_BY_MOOD[value]||'normal'}
// Expression assignment is curated in js/expression_cues.js; no keyword classification.
function inferExpressionFace(personId,text='',fallback='normal'){return normalizeExpressionFace(fallback)}
function lineFace(line,personId){return line&&line.face&&PEOPLE[personId]?normalizeExpressionFace(line.face):'normal'}
function authoredStoryCue(storyId,index){
 if(storyId==='chapter1_end'&&(heroAff('momoka')||heroAff('milku'))&&index===CHAPTER_STORIES.chapter1_end.lines.findIndex(line=>line.ch1EndHook)){
  const target=heroAff('momoka')>=heroAff('milku')?'momoka':'milku';
  return {target,face:'blush'};
 }
 return EXPRESSION_CUES.stories[storyId]?.[String(index+1)]||null;
}
function authoredStoryFaceState(storyId,lines,index){
 const state={};let lastTarget=null;
 for(let i=0;i<=index;i++){
  const cue=lines?.[i]?.cue||authoredStoryCue(storyId,i);
  if(cue&&(PEOPLE[cue.target]||cue.target==='yayoi')){state[cue.target]=cue.face;lastTarget=cue.target} // v1.09.0.0: 物語専用のやよいも表情（記号・節目の差分）を受け取る
 }
 return {faces:state,lastTarget};
}
function rememberExpression(sceneKey,personId,face,allowFallback){
 const key=`${sceneKey}:${personId}`;
 const token=`${personId}:${face}:${allowFallback?'fallback':'art'}`;
 const play=!motionReduced()&&allowFallback&&face!=='normal'&&expressionFxMemory[key]!==token;
 expressionFxMemory[key]=token;
 return play;
}
function expressionIconSvg(face){
 if(face==='surprise')return '<svg class="expr-emotion-icon" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="32" fill="#fff3c8" stroke="#f6b744" stroke-width="4"/><path d="M40 18v29" stroke="#e88a20" stroke-width="10" stroke-linecap="round"/><circle cx="40" cy="59" r="5" fill="#e88a20"/></svg>';
 if(face==='smile')return '<svg class="expr-emotion-icon" viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke="#f6c44c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M24 14l6 10 12-2-6 10 8 8-12-1-6 11-4-12-12-1 10-8-4-10 12 4z" fill="#ffe49a" opacity=".95"/><path d="M54 10c5 4 8 9 8 15"/><path d="M60 24c4 1 7 3 10 6"/></g></svg>';
 if(face==='blush')return '<svg class="expr-emotion-icon" viewBox="0 0 88 88" aria-hidden="true"><path d="M44 73c-6-8-24-18-24-35 0-8 6-15 15-15 5 0 10 3 13 8 3-5 8-8 13-8 9 0 15 7 15 15 0 17-18 27-32 35z" fill="#ff8db0" stroke="#f26894" stroke-width="4" stroke-linejoin="round"/></svg>';
 if(face==='pout')return '<svg class="expr-emotion-icon" viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke="#eb5d79" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12v21h-13"/><path d="M31 7v16h17"/><path d="M59 18v18h12"/><path d="M39 43v22h-16"/></g></svg>';
 if(face==='sad')return '<svg class="expr-emotion-icon" viewBox="0 0 80 80" aria-hidden="true"><defs><linearGradient id="tearG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec8ff"/><stop offset="1" stop-color="#5b8dd8"/></linearGradient></defs><path d="M51 13c8 0 14 6 14 13 0 6-3 9-6 12H41c-4-3-6-7-6-12 0-7 7-13 16-13z" fill="#b9cce7" opacity=".8"/><path d="M44 38c0 10-8 13-8 22 0 5 4 9 9 9 6 0 11-4 11-10 0-8-6-12-12-21z" fill="url(#tearG)" stroke="#5b8dd8" stroke-width="3"/></svg>';
 return '';
}
function expressionFallbackMarkup(face){
 if(face==='normal')return '';
 return `<div class="expr-fallback-wrap">${expressionIconSvg(face)}</div>`;
}
function expressionPortraitMarkup(personId,face='normal',sceneKey='default',opts={}){
 const trueTouko=personId==='touko'&&storySession&&(TRUE_TOUKO_STORY_IDS.includes(storySession.id)||(storySession.id==='q52_intro'&&storySession.step>=(CHAPTER_STORIES.q52_intro?.lines?.findIndex(l=>l.toukoReveal)??99))); // v0.36.0.0: 正体の姿は第9章まで使わない
 // Ver.0.50.0.1: reversible symbol mode; all legacy face art remains registered and untouched.
 if(typeof symbolReactionEnabledV0500==='function'&&symbolReactionEnabledV0500(personId)){
  // Ver.1.09.3: 記号モードでも「真の透子」への切り替えを効かせる（従来は記号側の早期returnで
  // 下の trueTouko 判定に届かず、後半の場面でも通常の透子の絵のままになっていた）。
  // 人物IDや記号の挙動は変えず、絵だけ touko_true のものに差し替える。
  const symOpts=trueTouko?Object.assign({},opts,{assetOverride:symbolReactionAssetV0500('touko_true',opts)}):opts;
  return symbolReactionRenderV0500({personId,face,sceneKey,opts:symOpts,esc,motionReduced});
 }
 const actual=normalizeExpressionFace(face), hasAlt=hasExpressionArt(personId,actual);
 // v0.34.55.0: 透子は背景を抜いた会話用の上半身（story_cast/touko_talk.webp）を使う
 const src=trueTouko?'assets/ART_V2/story_cast/touko_true_talk.webp?v=1.02.5.0':personId==='sacchan'?'assets/ART_V2/story_cast/sacchan_talk.webp?v=1.02.5.0':personId==='kirishima_haruka'?'assets/ART_V2/story_cast/kirishima_haruka_talk.webp?v=1.02.5.0':personId==='tsuzuri'?'assets/ART_V2/story_cast/tsuzuri_talk.webp?v=1.02.5.0':personId==='kasumi_shion'?'assets/ART_V2/story_cast/kasumi_shion_talk.webp?v=1.02.5.0':personId==='touko'?'assets/ART_V2/story_cast/touko_talk.webp?v=1.02.5.0':['touko','sakuya','ibuki','haruka','saya','natsume','hotaru','aoi_dark','yayoi','yayoi_dark','wakaba_zankyo','ruri','ichika','minori','sumire','kirie','enju','wakaba','urara','tokoyo','iroha','meiling','zahra'].includes(personId)?`assets/ART_V2/story_cast/${personId}_talk.webp?v=1.02.5.0`:expressionArt(personId,actual);
 const play=rememberExpression(sceneKey,personId,actual,!hasAlt);
 const wrapClass=[opts.wrapperClass||'',`expr-face-${actual}`,!hasAlt&&actual!=='normal'?'expr-uses-fallback':'',play?`expr-animate-${actual}`:'',opts.stateClass||''].filter(Boolean).join(' ');
 const alt=opts.alt||`${PEOPLE[personId]?.name||personId}の立ち絵`;
 const imageMarkup=`<img class="${opts.imageClass||'expr-character-img'}" src="${src}" alt="${esc(alt)}">`;
 // The fit applies only to the chapter-story expression portrait, never to fallback/full-body art.
 // Use a nested layer so speaker transitions and expression animations on the outer stage remain intact.
 const talkCast=['kirishima_haruka','tsuzuri','touko','sakuya','ibuki','haruka','saya','natsume','hotaru','aoi_dark','yayoi','yayoi_dark','wakaba_zankyo','ruri','ichika','minori','sumire','kirie','enju','wakaba','urara','tokoyo','iroha'].includes(personId);
 const fit=opts.chapterStoryFit&&(hasAlt||talkCast)&&typeof PORTRAIT_FIT!=='undefined'?PORTRAIT_FIT[trueTouko?'touko_true':personId]:null;
 const fittedMarkup=fit?`<div class="story-portrait-fit" style="--pf-s:${fit.s};--pf-u:${fit.u};--pf-x:${fit.x}"><div class="story-portrait-shift${fit.f?' is-top-fade':''}">${imageMarkup}</div></div>`:imageMarkup;
 return `<div class="${wrapClass}" data-person-id="${personId}" data-expression="${actual}" data-expression-source="${hasAlt?'art':'fallback'}">${fittedMarkup}${!hasAlt?expressionFallbackMarkup(actual):''}</div>`;
}
function annotateLines(lines,whoResolver){
 (lines||[]).forEach((line,index)=>{
   if(!line||line.face) return;
   const who=whoResolver?whoResolver(line,index):line.who;
   if(!who||!PEOPLE[who]) return;
   const fallback=(line.mood&&moodToFace(line.mood))||'normal';
   line.face=inferExpressionFace(who,line.text||line.question||'',fallback);
 });
}
function moodFaceForHero(id){const l=loveState();return l.sulking[id]?'pout':moodToFace(l.mood[id]);}
function nextMoodLine(l,id){const state=l.sulking[id]?'sulk':l.mood[id];const options=romanceMoodOptions(l,id,state);const next=chooseDifferent(options,l.lastMoodText[id]||'');l.lastMoodText[id]=next;l.moodLine[id]=next}
function makeRomanceInvite(day,eligible=['momoka','milku']){if(day%3!==0||!eligible.length)return null;const person=randomPick(eligible),place=randomPick(ROMANCE_PLACES).id;return {day,person,place,used:false}}
function weatherKind(place,original,weather){if(weather!=='rain')return original;const rank=['dislike','normal','like'],n=rank.indexOf(original);if(place==='park')return rank[Math.max(0,n-1)];if(['cafe','library','horror'].includes(place))return rank[Math.min(2,n+1)];return original}
function datedReplyChoices(l,id,place){const output=ROMANCE_REPLY_TYPES.map(type=>{const pool=extraHero(id)?extraHero(id).replyChoices.general[type]:[ROMANCE_REPLY_CHOICES.byPlace[id][place][ROMANCE_REPLY_TYPES.indexOf(type)],...ROMANCE_REPLY_CHOICES.general[id][type]];const key=id+':'+type;const text=chooseDifferent(pool,l.lastReplyText[key]);l.lastReplyText[key]=text;return {type,text}});let result;do {result=output.slice().sort(()=>Math.random()-.5)}while(result.map(x=>x.type).join(',')===l.lastReplyOrder[id]);l.lastReplyOrder[id]=result.map(x=>x.type).join(',');return result}
function resultReplyText(l,id,type,selectedText=null){const mood=l.mood[id],key=`${id}:${mood}:${type}`;const options=extraHero(id)?extraHero(id).replyResults[mood][type]:[ROMANCE_REPLY_RESULT[id][mood][type],ROMANCE_REPLY_ALTERNATIVES[id][mood][type]];if((ROMANCE_STATION[id]||ROMANCE_SCHOOL[id]||ROMANCE_SEASIDE[id]||ROMANCE_LIGHTHOUSE[id])&&selectedText){const i=(ROMANCE_STATION[id]||ROMANCE_SCHOOL[id]||ROMANCE_SEASIDE[id]||ROMANCE_LIGHTHOUSE[id]).replyChoices.general[type].indexOf(selectedText);if(i>=0&&options[i]){l.lastReaction[key]=options[i];return options[i]}}const result=chooseDifferent(options,l.lastReaction[key]);l.lastReaction[key]=result;return result}

const ROMANCE_MOODS=Object.freeze(['good','normal','low']);
const ROMANCE_MOOD_HINTS=Object.freeze({
 momoka:{good:'えへへ、今日は何しても楽しくなりそう！　あ、いま笑った？',normal:'今日は、のんびりおしゃべりしたい気分かも。',low:'……あ、責任者さん。うん、いつも通りだよ',sulk:'……ずいぶん忙しかったみたいだね。べつに、待ってないけど！'},
 milku:{good:'ふふ、今日は新作がうまく焼けたんです。少し自慢しても？',normal:'お疲れさまです。今日は、温かいものを飲みたいですね。',low:'……あ、すみません。少し考え事をしていました',sulk:'お仕事がお忙しいのは承知しています。……私の予定も、空けたままでしたけれど'}
});
const ROMANCE_MOOD_REPLY=Object.freeze({...Object.fromEntries(NEW_HERO_IDS.map(id=>[id,extraHero(id).replyBest])), momoka:{good:'tease',normal:'praise',low:'care'},milku:{good:'praise',normal:'care',low:'care'}});
const ROMANCE_RESPONSE_TEXT=Object.freeze({
 momoka:{tease:'今日は俺に勝てるつもりか？',praise:'ももかといると、時間が早く過ぎるな',care:'無理してないか。少し休んでいこう'},
 milku:{tease:'今日は俺のほうが味見係でいいか？',praise:'みるくが準備してくれたもの、いつも楽しみだ',care:'今日は俺がやる。みるくは座っていてくれ'}
});
const ROMANCE_REPLY_RESULT=Object.freeze({
 momoka:{good:{tease:'むっ、勝負する？　えへへ、負けないんだから！',praise:'な、なにそれ！　……ちょっと照れるでしょ！',care:'心配しすぎだもん。……でもありがと！'},normal:{tease:'今日は勝負よりおしゃべりがいいな。……だめ？',praise:'えへへ。私も、一緒だとあっという間だよ。',care:'うん、少し座ろっか。責任者さんも隣ね。'},low:{tease:'……今日はあんまり笑う元気、ないかも。',praise:'うれしいけど、今日はそんな顔できなくて。',care:'……気づいてくれたんだ。少しだけ、そばにいて。'}},
 milku:{good:{tease:'ふふ、それなら厳しい採点をお願いしますね。',praise:'……そう言っていただけると、また作りたくなります。',care:'今日は元気ですよ。……でも、少し甘えてもいいですか？'},normal:{tease:'えっ、私の分は……。ふふ、冗談ですよね？',praise:'ありがとうございます。……少し、恥ずかしいです。',care:'……私のことまで。では、一緒に休みましょう。'},low:{tease:'……ごめんなさい。今日はうまく笑えなくて。',praise:'ありがとうございます。でも少し、気持ちが追いつかなくて。',care:'……大丈夫って言おうと思っていました。よく分かりましたね。'}}
});
const ROMANCE_CLUES=Object.freeze({...Object.fromEntries(NEW_HERO_IDS.map(id=>[id,extraHero(id).clues])), 
 momoka:[{place:'taiyaki',text:'たい焼きはしっぽから！　あのお店の匂い、大好きだもん。'},{place:'horror',text:'怖い映画？　へ、平気だし！　……暗いのは、ちょっとね。'},{place:'park',text:'海風が吹く場所って、なんだかわくわくするね。'},{place:'arcade',text:'ゲームで負けたらたい焼きをおごる！　勝負しよ！'},{place:'library',text:'図書館は静かすぎて、ついそわそわしちゃうんだ。'}],
 milku:[{place:'cafe',text:'昔の喫茶街を歩くと、お店を持つ夢を思い出すんです。'},{place:'library',text:'レシピの本が並ぶ棚、つい長居してしまいます。'},{place:'arcade',text:'機械って、なぜか私の前では動かなくなるんです……。'},{place:'taiyaki',text:'甘い香りがすると、少しだけ寄り道したくなります。'},{place:'park',text:'海辺は景色がいいですね。少し風が強いですけれど。'}]
});
const ROMANCE_PLACE_LINES=Object.freeze({...Object.fromEntries(NEW_HERO_IDS.map(id=>[id,extraHero(id).placeLines])), 
 momoka:{taiyaki:['えへへ、しっぽから食べる派、大集合！　責任者さんもだよ！','今日のあんこ、いつもより多い！　半分こしよ！'],cafe:['ねえ、窓際の席に座ろ！　ここ、落ち着くね。','大人っぽいコーヒーに挑戦……に、苦い！　砂糖ちょうだい！'],park:['風が気持ちいい！　あそこまで競争しよ！','海に向かって大声出したくなるね。えへへ！'],arcade:['今日こそクレーンゲームで勝つもん！','この音！　わくわくする！　次は対戦しよ！'],library:['しーっ……あ、私が一番うるさい？　えへへ。','あの、ここって笑ったら怒られるかな……？'],horror:['こ、怖くないよ！　あの席、隣に座ってね！','あの音、映画の演出だよね!?　ね、そうだよね!?']},
 milku:{taiyaki:['焼きたての甘い匂い……ふふ、幸せですね。','あんこもいいですけど、クリームも試したくなります。'],cafe:['ここのカップ、いつか私の店にも置きたいです。','こんな照明のお店、開けたら素敵でしょうね。'],park:['風が心地いいですね。少し歩いてみましょうか。','あのベンチで、ゆっくりお茶を飲みたいです。'],arcade:['こ、このボタンは……あっ、画面が止まりました！','説明書のどこに電源って……あれ、また違いました？'],library:['このレシピ、仕上げに蜂蜜を入れるんですね。','ふふ、書き留めたいレシピがいっぱいです。'],horror:['不思議な演出ですね。少し緊張します。','ふふ……今の場面、思わず息を止めていました。']}
});
const ROMANCE_BAD_SCENES=Object.freeze({...Object.fromEntries(NEW_HERO_IDS.map(id=>[id,Object.fromEntries(Object.entries(extraHero(id).likes).filter(([,kind])=>kind==='dislike').map(([place])=>[
 place,[`${PEOPLE[id].name}は少し困ったように立ち止まった。`,`${PEOPLE[id].name}「……ここは、少し苦手かもしれません。」`,'無理に笑おうとして、ふたりで顔を見合わせる。',`${PEOPLE[id].name}「次は、別の場所にしましょうか。」`]
]))])),
 momoka:{library:['静かな館内で、ももかは椅子に座るなり足をぱたぱたさせた。','ももか「今、静かにしようと頑張ってるんだもん……！」','司書の視線に気づき、彼女はぴたりと固まった。','ももか「……そろそろ外の空気、吸いに行かない？」'],horror:['暗転したスクリーンに、不気味な足音が響いた。','ももか「へ、平気。私、平気だからね……！」','突然の物音に彼女がこちらの袖をぎゅっとつかむ。','ももか「……今のは驚いたんじゃなくて、確認しただけ！」']},
 milku:{arcade:['ゲームセンターの音に包まれ、みるくは操作パネルを見つめた。','みるく「これを押すと……え、どうして止まるんでしょう？」','店員が直すと、画面には「おめでとう」の文字。','みるく「ふふ……何もしていないのに、褒められてしまいました。」']}
});
const ROMANCE_SULK_REPAIR=Object.freeze({...Object.fromEntries(NEW_HERO_IDS.map(id=>[id,extraHero(id).repair])), 
 momoka:{choices:['商店街のたい焼きを差し出す','次の依頼を先に説明する'],correct:0,yes:'……しっぽのほう、私にくれる？　えへへ。じゃあ今回は許す！',no:'仕事の話ならあとでいい！　……別に、怒ってないけど。'},
 milku:{choices:['会えなかったことを正直に謝る','新しい機材の話を始める'],correct:0,yes:'……そうやって言ってくださるなら。ふふ、もう大丈夫です。',no:'機材ですか……。今日は、違う話がしたかったです。'}
});
const ROMANCE_MEMORIES=Object.freeze({...Object.fromEntries(NEW_HERO_IDS.map(id=>[id,extraHero(id).memories])), momoka:{1:{place:'taiyaki',label:'商店街のたい焼き屋に一緒に行ってみたい'},3:{scene:'horror',label:'映画館で怖い映画を一緒に観てみたい'}},milku:{1:{place:'cafe',label:'西通りの喫茶街を一緒に歩いてみたい'},3:{scene:'library',label:'図書館でレシピ本を一緒に読んでみたい'}}});
function initialLove(){const d={day:1,actions:ROMANCE_RULES.ACTIONS_PER_DAY,mood:{momoka:ROMANCE_MOODS[Math.floor(Math.random()*3)],milku:ROMANCE_MOODS[Math.floor(Math.random()*3)]},moodStreak:{momoka:1,milku:1},missed:{momoka:0,milku:0},sulking:{momoka:false,milku:false},met:{momoka:false,milku:false},visits:{momoka:{},milku:{}},scenes:{momoka:{},milku:{}},hints:{momoka:{},milku:{}},lastPlace:{momoka:'',milku:''},lastLine:{momoka:{},milku:{}},clueIndex:{momoka:0,milku:0},weather:randomPick(ROMANCE_WEATHERS),invitation:null,inviteHistory:[],weatherHistory:[],moodLine:{momoka:'',milku:''},lastMoodText:{momoka:'',milku:''},lastReplyText:{},lastReplyOrder:{momoka:'',milku:''},lastReaction:{},pending:null};nextMoodLine(d,'momoka');nextMoodLine(d,'milku');
 for(const id of NEW_HERO_IDS){
   d.mood[id]=randomPick(ROMANCE_MOODS);d.moodStreak[id]=1;d.missed[id]=0;d.sulking[id]=false;d.met[id]=false;
   d.visits[id]={};d.scenes[id]={};d.hints[id]={};d.lastPlace[id]='';d.lastLine[id]={};d.clueIndex[id]=0;
   d.moodLine[id]='';d.lastMoodText[id]='';d.lastReplyOrder[id]='';nextMoodLine(d,id);
 }
 d.affection=Object.fromEntries(NEW_HERO_IDS.map(id=>[id,0]));d.activeHero='momoka';return d;}
function migrateLove(raw){
 const d=initialLove(),r=isRecord(raw)?raw:{};
 d.day=integerOr(r.day,1,1,1000000);d.actions=integerOr(r.actions,3,0,3);
 for(const id of HERO_IDS){
  d.mood[id]=ROMANCE_MOODS.includes(r.mood?.[id])?r.mood[id]:d.mood[id];
  d.moodStreak[id]=integerOr(r.moodStreak?.[id],1,1,2);
  d.missed[id]=integerOr(r.missed?.[id],0,0,1000000);
  d.sulking[id]=r.sulking?.[id]===true;d.met[id]=r.met?.[id]===true;
  for(const p of ROMANCE_PLACES)d.visits[id][p.id]=integerOr(r.visits?.[id]?.[p.id],0,0,1000000);
  d.scenes[id]=isRecord(r.scenes?.[id])?{...r.scenes[id]}:{};
  d.hints[id]=isRecord(r.hints?.[id])?{...r.hints[id]}:{};
  d.lastPlace[id]=ROMANCE_PLACES.some(p=>p.id===r.lastPlace?.[id])?r.lastPlace[id]:'';
  d.lastLine[id]=isRecord(r.lastLine?.[id])?{...r.lastLine[id]}:{};
  d.clueIndex[id]=integerOr(r.clueIndex?.[id],0,0,100000);
  d.lastMoodText[id]=typeof r.lastMoodText?.[id]==='string'?r.lastMoodText[id]:'';
  d.moodLine[id]=typeof r.moodLine?.[id]==='string'?r.moodLine[id]:'';
  d.lastReplyOrder[id]=typeof r.lastReplyOrder?.[id]==='string'?r.lastReplyOrder[id]:'';
  if(!d.moodLine[id])nextMoodLine(d,id);
 }
 d.weather=ROMANCE_WEATHERS.includes(r.weather)?r.weather:d.weather;
 d.weatherHistory=Array.isArray(r.weatherHistory)?r.weatherHistory.slice(-100):[];
 d.inviteHistory=Array.isArray(r.inviteHistory)?r.inviteHistory.slice(-100):[];
 if(isRecord(r.invitation)&&HERO_IDS.includes(r.invitation.person)&&(!OLDCAFE_HERO_IDS.includes(r.invitation.person)||r.oldcafeMet===true)&&ROMANCE_PLACES.some(p=>p.id===r.invitation.place)&&r.invitation.day===d.day)d.invitation={day:d.day,person:r.invitation.person,place:r.invitation.place,used:r.invitation.used===true};
 else if(!Object.prototype.hasOwnProperty.call(r,'invitation')&&d.day%3===0)d.invitation=makeRomanceInvite(d.day,['momoka','milku']);
 d.affection=Object.fromEntries(NEW_HERO_IDS.map(id=>[id,integerOr(r.affection?.[id],0,0,100)]));
 d.activeHero=HERO_IDS.includes(r.activeHero)?r.activeHero:'momoka';
 d.lastReplyText=isRecord(r.lastReplyText)?{...r.lastReplyText}:{};
 d.lastReaction=isRecord(r.lastReaction)?{...r.lastReaction}:{};
 const a=r.pending;
 if(isRecord(a)&&HERO_IDS.includes(a.person)&&ROMANCE_PLACES.some(p=>p.id===a.place)&&['talk','scene'].includes(a.stage)){
  const choices=Array.isArray(a.choices)&&a.choices.length===3&&a.choices.every(c=>ROMANCE_REPLY_TYPES.includes(c.type)&&typeof c.text==='string')?a.choices:datedReplyChoices(d,a.person,a.place);
  d.pending={person:a.person,place:a.place,stage:a.stage,step:integerOr(a.step,0,0,4),choices,placeGain:integerOr(a.placeGain,0,0,12),kind:String(a.kind||'normal'),lines:Array.isArray(a.lines)&&a.lines.length>=3?a.lines:null};
 }
 return d;
}

function loveState(){return S.love;}
function memoryRequirement(id,i){return ROMANCE_MEMORIES[id]?.[i]||null}
function memoryUnlocked(id,i){const req=memoryRequirement(id,i);return !req||(req.place?loveState().visits[id][req.place]>0:!!loveState().scenes[id][req.scene])}
function bondMemoryHint(id,i){const req=memoryRequirement(id,i);return req&&!memoryUnlocked(id,i)?req.label:''}
function romanceAvailablePlaces(){return ROMANCE_PLACES}
function loveCanAct(){return loveState().actions>0}
function loveMoodDescription(id){const l=loveState(),state=l.sulking[id]?'sulk':l.mood[id],opts=romanceMoodOptions(l,id,state);return opts.includes(l.moodLine[id])?l.moodLine[id]:opts[0]||ROMANCE_MOOD_HINTS[id]?.[state]||''}
function openHeroPage(id){if(!HERO_IDS.includes(id)||!heroineOwned(id))return;S.love.activeHero=id;const owned=UNITS.filter(u=>u.person===id&&data(u.id));if(!owned.length)return;const rank={UR:4,SSR:3,SR:2,R:1};owned.sort((a,b)=>(rank[b.rarity]||0)-(rank[a.rarity]||0));S.selected=owned[0].id;persist();openUnit(owned[0].id)}
function selectRomancePerson(id){if(!HERO_IDS.includes(id)||!romanceHeroAvailable(id))return;S.love.activeHero=id;const u=UNITS.find(u=>u.person===id&&data(u.id));if(u)S.selected=u.id;persist();change('talk')}
function finishRomanceDay(){
 const l=loveState();if(l.pending)return toast('おでかけの会話を終えてから一日を締めくくってください');
 for(const id of HERO_IDS){
  // Unowned heroines must not suffer neglect penalties while they cannot be contacted.
  if(!romanceHeroAvailable(id))continue;
  l.missed[id]=l.met[id]?0:l.missed[id]+1;
  if(l.missed[id]>=ROMANCE_RULES.NEGLECT_DAYS&&heroAff(id)>=20)l.sulking[id]=true;
  if(heroAff(id)<20)l.sulking[id]=false;
  l.met[id]=false;
  const prior=l.mood[id],streak=l.moodStreak[id];
  const options=ROMANCE_MOODS.filter(x=>!(x===prior&&streak>=ROMANCE_RULES.MOOD_LIMIT));
  const next=randomPick(options);l.moodStreak[id]=next===prior?streak+1:1;l.mood[id]=next;
 }
 l.day++;l.actions=ROMANCE_RULES.ACTIONS_PER_DAY;
 l.weather=randomPick(ROMANCE_WEATHERS);l.weatherHistory.push({day:l.day,weather:l.weather});l.weatherHistory=l.weatherHistory.slice(-100);
 l.invitation=makeRomanceInvite(l.day,HERO_IDS.filter(id=>romanceHeroAvailable(id)));if(l.invitation){const invite=l.invitation;l.inviteHistory.push({day:l.day,person:invite.person,place:invite.place,fulfilled:false});l.inviteHistory=l.inviteHistory.slice(-100)}
 for(const id of HERO_IDS)nextMoodLine(l,id);
 persist();render();toast(`${l.day}日目になりました`);
}

// v0.35.1.0 交流画面：お知らせを1つにまとめ、今日の予定と相手の様子を見せる
function romanceMeetItems(){
 const q=n=>!!S.quests['q'+n]?.complete,f=k=>!!S.storyFlags?.[k];
 const list=[
  [q(1)&&!S.shinonomeMet,'shinonome_meet','東雲商店街で新しい出会い','時計の異変が鎮まりました。商店街の2人に会いに行きましょう。',S.shinonomeMeetingProgress],
  [q(2)&&!S.oldcafeMet,'oldcafe_meet','旧喫茶街で新しい出会い','カフェの異変が鎮まりました。店主たちに会いに行きましょう。',S.oldcafeMeetingProgress],
  [q(3)&&!S.stationMet,'station_meet','東雲駅前で新しい出会い','踏切の警報が鎮まりました。駅前の2人と出会いましょう。',S.stationMeetingProgress],
  [q(4)&&!S.schoolMet,'school_meet','旧校舎で新しい出会い','',S.schoolMeetingProgress],
  [q(4)&&S.schoolMet&&!S.officeMet,'office_meet','相談室に新しい顔ぶれ','',S.officeMeetingProgress],
  [q(5)&&!S.seasideMet,'seaside_meet','臨海公園で新しい出会い','観覧車の異変が鎮まりました。海辺の2人に会いに行きましょう。',S.seasideMeetingProgress],
  [q(6)&&!S.lighthouseMet,'lighthouse_meet','旧灯台の目覚め','灯台の異変が鎮まりました。後片付けに戻りましょう。',S.lighthouseMeetingProgress],
  [q(7)&&!S.tsubakiMet,'tsubaki_meet','神楽坂 椿との出会い','',0],
  [q(8)&&!S.erikaMet,'erika_meet','城ヶ崎 エリカとの出会い','',0],
  [q(11)&&!S.kanameMet,'kaname_meet','紫藤 カナメとの再会','',S.kanameMeetingProgress],
  [q(12)&&!S.kaedeMet,'kaede_meet','神楽坂 楓との出会い','',S.kaedeMeetingProgress],
  [q(12)&&S.kaedeMet&&!f('chapter2_end'),'chapter2_end','第2章 終幕','',0]
 ];
 return list.filter(x=>x[0]).map(([,id,title,desc,prog])=>({id,title,desc,prog:prog||0}));
}
let romanceMeetOpen=false;
function toggleRomanceMeets(){romanceMeetOpen=!romanceMeetOpen;render();}
function romanceMeetNotices(){
 const items=romanceMeetItems();if(!items.length)return '';
 const head=`<button type="button" class="romance-meet-head" onclick="toggleRomanceMeets()" aria-expanded="${romanceMeetOpen}"><span><b>✦ 新しい出会いが${items.length}件</b><small>${esc(items[0].title)}${items.length>1?` ほか${items.length-1}件`:''}</small></span><i>${romanceMeetOpen?'閉じる ▲':'見る ▼'}</i></button>`;
 const body=romanceMeetOpen?`<div class="romance-meet-list">${items.map(x=>`<div class="romance-meet-item"><div><strong>${esc(x.title)}</strong>${x.desc?`<small>${esc(x.desc)}</small>`:''}</div><button class="btn primary" onclick="openStory('${x.id}')">${x.prog>0?'続きを読む':'読む'} ▸</button></div>`).join('')}</div>`:'';
 return `<section class="card romance-meet">${head}${body}</section>`;
}
function romanceMoodShort(id){const l=loveState();if(l.sulking[id])return 'ごきげん斜め';return {happy:'ごきげん',normal:'ふつう',tired:'おつかれ',shy:'そわそわ',down:'しずか'}[l.mood[id]]||'ふつう';}
function romancePlaceHintFor(id){
 const l=loveState(),known=ROMANCE_PLACES.filter(p=>(l.visits[id]||{})[p.id]>0);
 const like=known.filter(p=>romancePlaceLike(p,id)==='like').map(p=>p.short);
 const dis=known.filter(p=>romancePlaceLike(p,id)==='dislike').map(p=>p.short);
 if(!known.length)return '行き先の好みはまだ分かりません。出かけると手帳に記録されます。';
 return `${like.length?`好き：${like.join('・')}`:''}${like.length&&dis.length?' ／ ':''}${dis.length?`苦手：${dis.join('・')}`:''}`||'好みはまだはっきりしません。';
}
// Choice memory v0.2: existing first bond episodes of seven established heroines.
// This is a deferred personal dialogue, not another daily action or a battle reward.
const CHOICE_MEMORY_LINES=Object.freeze({
 momoka:Object.freeze({
  key:'bond_momoka_0',
  hint:'ももかが、たい焼き裁判の続きを話したがっている。',
  a:'「ねえ、責任者さん！ たい焼き裁判の判決、まだ有効だからね。今日は半分こしよ！」',
  b:'「あっ、頭派の裁判官！ 今日こそしっぽ派に寝返らせちゃうから、覚悟してね！」'
 }),
 milku:Object.freeze({
  key:'bond_milku_0',
  hint:'みるくが、前に一緒に食べたタルトの話を覚えている。',
  a:'「この前の試作、味見したのをすぐ見抜かれましたね。今日は二人分、ちゃんと用意しましたよ。」',
  b:'「この前、一緒に食べてくださったのが嬉しくて。今日は最初から、お皿を二枚用意していたんです。」'
 }),
 reina:Object.freeze({
  key:'bond_reina_0',
  hint:'玲奈が、あの日の対戦台の続きを覚えている。',
  a:'「あのときの再戦、まだ終わっていませんからね。責任者さん、記録を抜かれる覚悟はできていますか？」',
  b:'「この前、互いの好手を教え合おうって言いましたよね。今日は私の切り返しも、ちゃんと見てください。」',
  face:'smile'
 }),
 akane:Object.freeze({
  key:'bond_akane_0',
  hint:'朱音が、海沿いを走った日のことを覚えている。',
  a:'「前に店まで競争したでしょ？　今日は先に準備運動しておこう！　よーし、行こっか！」',
  b:'「この前、一緒に息を整えてくれたよね。今日は私もゆっくり歩こうかな。……隣、いい？」',
  face:'smile'
 }),
 aoi:Object.freeze({
  key:'bond_aoi_0',
  hint:'葵が、図書館で選んだ過ごし方を覚えている。',
  a:'「この前と同じ席、空けてあります。比較条件をそろえるため、です。……たぶん。」',
  b:'「今日は計算をやめて、本の話をしませんか。……あの日の続き、聞きたいです。」',
  face:'blush'
 }),
 chinatsu:Object.freeze({
  key:'bond_chinatsu_0',
  hint:'千夏が、喫茶街での寄り道の約束を覚えている。',
  a:'「前に私の好きな店を選んでくれたでしょう？　今日は秘密のメニューの続きを教えてあげるね、責任者くん。」',
  b:'「この前、席を取ってくれたの、嬉しかったな。今日は私が飲み物を運ぶ番ね。……少し甘えてもいい？」',
  face:'smile'
 }),
 nagi:Object.freeze({
  key:'bond_nagi_0',
  hint:'凪が、夜の海で過ごした時間を覚えている。',
  a:'「……この前みたいに、波の音だけでもいい？　……隣は、空けてある。」',
  b:'「……この前、今日のことを話したでしょ。……また少し、聞いてほしい。」',
  face:'normal'
 })
});
function pendingChoiceMemory(id){
 const entry=CHOICE_MEMORY_LINES[id];
 if(!entry||!romanceHeroAvailable(id)||!bondSeen(id,0))return null;
 const choice=S.choiceMemories?.[entry.key],atDay=S.choiceMemoryDay?.[entry.key];
 if(!['a','b'].includes(choice)||!Number.isSafeInteger(atDay)||loveState().day<=atDay||S.choiceMemoryShown?.[entry.key])return null;
 return {entry,choice};
}
function openChoiceMemory(id){
 if(view!=='talk')return;
 const item=pendingChoiceMemory(id);
 if(!item)return;
 const {entry,choice}=item;
 S.choiceMemoryShown[entry.key]=true;
 persist();
 dialog={
  title:`${PEOPLE[id].name}が覚えていたこと`,
  message:entry[choice],
  html:`<div class="romance-result expression-result">${expressionPortraitMarkup(id,entry.face||(id==='momoka'?'smile':'blush'),`choice-memory:${id}:${choice}`,{wrapperClass:'expr-character-layer',alt:PEOPLE[id].name})}</div>`
 };
 render();
}

function romanceTodayCard(id){
 const l=loveState(),inv=l.invitation&&l.invitation.person===id&&!l.invitation.used?ROMANCE_PLACES.find(p=>p.id===l.invitation.place):null;
 const done=l.met[id];
 return `<div class="romance-today"><div class="romance-today-row"><span class="chip">${l.day}日目</span><span class="chip">${esc(ROMANCE_WEATHER_LABELS[l.weather])}</span><span class="chip">残り行動 ${l.actions}/${ROMANCE_RULES.ACTIONS_PER_DAY}</span><span class="chip ${l.sulking[id]?'is-warn':''}">${esc(romanceMoodShort(id))}</span></div>
  ${inv?`<p class="romance-today-invite">✦ 今日は<b>${esc(inv.short)}</b>に行きたいみたい。誘いに応えると親密度がよく上がります。</p>`:''}
  ${done?'<p class="romance-today-done">今日はもうお出かけしました。</p>':''}
  <p class="romance-today-hint">${esc(romancePlaceHintFor(id))}</p>
  ${pendingChoiceMemory(id)?`<div class="romance-today-memory"><p>${esc(pendingChoiceMemory(id).entry.hint)}</p><button type="button" class="btn outline" onclick="openChoiceMemory('${id}')">この前の話の続き</button></div>`:''}</div>`;
}
function openRomancePlacePicker(id){return startRomanceOuting(id);}
function startRomanceOuting(id){if(!HERO_IDS.includes(id)||!loveCanAct())return toast('今日はもう行動できません');if(!romanceHeroAvailable(id))return toast('ガチャで迎えると交流できます');if(loveState().pending)return openRomancePending();if(loveState().sulking[id]){romanceSelectionInProgress=true;const r=ROMANCE_SULK_REPAIR[id];dialog={title:`${PEOPLE[id].name}との待ち合わせ`,message:loveMoodDescription(id),html:`<div class="expression-repair">${expressionPortraitMarkup(id,'pout',`repair-entry:${id}:${loveState().day}`,{wrapperClass:'expr-character-layer',alt:PEOPLE[id].name})}</div><div class="romance-options">${r.choices.map((c,i)=>`<button class="btn outline" onclick="answerRomanceRepair('${id}',${i})">${esc(c)}</button>`).join('')}</div>`};return render()}showRomancePlaces(id,false)}
function answerRomanceRepair(id,answer){if(!HERO_IDS.includes(id)||!romanceHeroAvailable(id)||!loveCanAct())return;const r=ROMANCE_SULK_REPAIR[id],ok=answer===r.correct;if(ok){loveState().sulking[id]=false;loveState().missed[id]=0;}romanceRepairSuccess=ok;persist();dialog={title:PEOPLE[id].name+'の返事',message:ok?r.yes:r.no,html:`<div class="expression-repair">${expressionPortraitMarkup(id,EXPRESSION_CUES.repair[id]?.[ok?'yes':'no'],`repair:${id}:${loveState().day}`,{wrapperClass:'expr-character-layer',alt:PEOPLE[id].name})}</div><button class="btn primary" onclick="showRomancePlaces('${id}',${ok})">行き先を決める →</button>`};render()}
let romanceRepairSuccess=false;
function showRomancePlaces(id,repair=romanceRepairSuccess){
 if(!HERO_IDS.includes(id)||!loveCanAct()||!romanceHeroAvailable(id))return;
 romanceSelectionInProgress=true;const l=loveState();dialog={title:`${heroineDisplayName(id)}と出かける`,message:`行き先を選びましょう。残り行動 ${l.actions}回。今日の天気：${ROMANCE_WEATHER_LABELS[l.weather]}`,html:`<div class="romance-place-grid">${ROMANCE_PLACES.map(p=>{const known=(l.visits[id]||{})[p.id]>0,like=romancePlaceLike(p,id),inv=l.invitation&&l.invitation.person===id&&l.invitation.place===p.id&&!l.invitation.used,again=l.lastPlace[id]===p.id;
  return `<button type="button" class="btn outline romance-place ${inv?'is-invite':''}" onclick="chooseRomancePlace('${id}','${p.id}')"><b>${esc(p.name)}</b><small>${inv?'✦ お誘いの場所':known?(like==='like'?'♡ 好きな場所':like==='dislike'?'…苦手な場所':'ふつう'):'まだ行っていない'}${again?' ・前回と同じ':''}</small></button>`}).join('')}</div>`};romanceRepairSuccess=repair;render();
}
function chooseRomancePlace(id,placeId){
 const p=ROMANCE_PLACES.find(x=>x.id===placeId),l=loveState();if(!p||!HERO_IDS.includes(id)||!romanceHeroAvailable(id)||!loveCanAct()||l.pending)return;
 const kind=weatherKind(placeId,romancePlaceLike(p,id),l.weather);
 const repeated=l.lastPlace[id]===placeId,penalty=l.sulking[id];
 const base=ROMANCE_GAIN.place[kind];const gain=Math.floor(base*(repeated?.5:1)*(penalty?.5:1));
 const isInvite=!!(l.invitation&&l.invitation.person===id&&l.invitation.place===placeId&&!l.invitation.used);
 const bonus=isInvite?ROMANCE_GAIN.invitation:0;
 if(isInvite){l.invitation.used=true;const record=l.inviteHistory.findLast(h=>h.day===l.day&&h.person===id&&h.place===placeId);if(record)record.fulfilled=true}
 l.actions--;l.visits[id][placeId]=(l.visits[id][placeId]||0)+1;l.lastPlace[id]=placeId;l.met[id]=true;l.missed[id]=0;
 const funny=romancePlaceLike(p,id)==='dislike'&&!l.scenes[id][placeId]?ROMANCE_BAD_SCENES[id]?.[placeId]:null;
 if(funny||id==='milku'&&placeId==='library'&&!l.scenes[id][placeId])l.scenes[id][placeId]=true;
 const arr=romancePlaceLinesFor(l,id,placeId),next=(l.lastLine[id][placeId]===0?1:0);l.lastLine[id][placeId]=next;
 const line=arr[next];const label=kind==='like'?'すごく喜んでいた':kind==='normal'?'穏やかに楽しんでいた':'少し苦手そうだった';
 const clue=ROMANCE_CLUES[id][l.clueIndex[id]%ROMANCE_CLUES[id].length];l.clueIndex[id]++;l.hints[id][clue.place]=clue.text;
 const weatherNote=l.weather==='rain'?`${ROMANCE_WEATHER_LABELS[l.weather]}の日。${p.short}への反応は${label}。`:'';
 if(weatherNote)l.weatherHistory.push({day:l.day,place:placeId,person:id,kind,note:weatherNote});
 let lines=[{who:'narrator',text:`${ROMANCE_WEATHER_LABELS[l.weather]}の${p.short}。二人で歩きながら、いつもと違う景色を探す。`},{who:id,text:line.replace(/^「|」$/g,''),mood:l.sulking[id]?'sulk':l.mood[id]},
  {who:funny?'narrator':id,text:funny?funny[0]:isInvite?(extraHero(id)?romanceInviteText(l,id):id==='momoka'?'今日ここに来たかったんだ！　一緒でよかった、えへへ。':'今日はここに来てみたかったんです。ご一緒できてうれしいです。'):extraHero(id)?extraHero(id).outingThird:id==='momoka'?'ねえ、今日は何を話して帰ろっか？':'帰り道も、少しだけご一緒できますか？',mood:isInvite?'smile':(l.sulking[id]?'sulk':l.mood[id])},
  {who:funny?id:'narrator',text:funny?funny[1].replace(/^[^「]+「/, '「'):`${repeated?'前にも来た場所だと気づき、少し物足りなそうだ。':penalty?'まだ少しだけ距離があるようだ。':'帰り道、二人の歩幅が自然にそろう。'}`,mood:penalty?'sulk':l.mood[id]},
  {who:id,text:extraHero(id)?extraHero(id).outingFinal:id==='momoka'?'ねえ、帰る前にもう一つ聞いていい？':'責任者さん、ひとつ聞いてもいいですか？',mood:l.sulking[id]?'sulk':l.mood[id]}];
 // Expressions are resolved from EXPRESSION_CUES at render time; pending save data shape stays unchanged.
 l.pending={person:id,place:placeId,stage:'scene',step:0,choices:datedReplyChoices(l,id,placeId),placeGain:gain+bonus,kind,lines};
 persist();dialog=null;romanceSelectionInProgress=false;view='date';render();window.scrollTo(0,0);
}
function openRomancePending(){const p=loveState().pending;if(!p)return;if(!romanceHeroAvailable(p.person))return toast('ガチャで迎えると交流できます');dialog=null;p.stage='scene';if(!Array.isArray(p.lines))p.lines=[{who:'narrator',text:`${ROMANCE_PLACES.find(x=>x.id===p.place).short}からの帰り道。`},{who:p.person,text:loveMoodDescription(p.person)},{who:'narrator',text:'夕暮れのなか、返事を待っている。'}];p.step=Math.min(p.step||0,p.lines.length-1);persist();view='date';render();}
function authoredOutingCue(p,index){
 const id=p.person,loc=p.place,lines=p.lines||[],txt=lines[index]?.text||'';
 const mood=loveState().sulking[id]?'sulk':loveState().mood[id];
 const placeLines=romancePlaceLinesFor(loveState(),id,loc)||[];
 if(index===1){
  const reaction=placeLines.findIndex(str=>str.replace(/^「|」$/g,'')===txt);
  return {target:id,face:EXPRESSION_CUES.place_reactions[id]?.[loc]?.[Math.max(0,reaction)]||'normal'};
 }
 if(index===2){
  if(lines[index]?.who==='narrator')return null;
  if(txt.includes('今日ここに来たかったんだ！')||txt.includes('今日はここに来てみたかったんです。')||txt===romanceInviteText(loveState(),id))return {target:id,face:'smile'};
  return {target:id,face:mood==='sulk'?'pout':mood==='low'?'sad':'normal'};
 }
 if(index===3){
  if(lines[index]?.who===id)return {target:id,face:EXPRESSION_CUES.bad_scene_reactions[id]?.[loc]||'normal'};
  if(txt.startsWith('前にも来た場所'))return {target:id,face:'pout'};
  if(txt.startsWith('まだ少しだけ距離'))return {target:id,face:'sad'};
  return null;
 }
 if(index===4)return {target:id,face:mood==='sulk'?'pout':mood==='low'?'sad':mood==='good'?'smile':'normal'};
 return null;
}
function outingFaceState(p,index){let face='normal';for(let i=0;i<=index;i++){const cue=authoredOutingCue(p,i);if(cue?.target===p.person)face=cue.face;}return face}
function authoredReplyFace(id,mood,type,text){
 const lines=extraHero(id)?extraHero(id).replyResults[mood][type]:[ROMANCE_REPLY_RESULT[id][mood][type],ROMANCE_REPLY_ALTERNATIVES[id][mood][type]];
 const i=lines.indexOf(text);return EXPRESSION_CUES.reply_reactions[id]?.[mood]?.[type]?.[Math.max(0,i)]||'normal';
}
function stripOuterDailyQuotes(str){return typeof str==='string'&&str.startsWith('「')&&str.endsWith('」')?str.slice(1,-1):str}
// v0.35.2.0 おでかけの背景。既存の背景画像を行き先と天気・時間帯で割り当てる
const ROMANCE_PLACE_BG=Object.freeze({
 taiyaki:{sun:'bg_shotengai_day',cloud:'bg_shotengai_day',rain:'bg_shotengai_dusk'},
 cafe:{sun:'bg_kissa_day',cloud:'bg_kissa_day',rain:'bg_kissa_dusk'},
 park:{sun:'bg_kaihin_day',cloud:'bg_kaihin_dusk',rain:'bg_kaihin_dusk'},
 arcade:{sun:'bg_ekimae_day',cloud:'bg_ekimae_day',rain:'bg_ekimae_dusk'},
 library:{sun:'bg_toshokan_day',cloud:'bg_toshokan_day',rain:'bg_toshokan_dusk'},
 horror:{sun:'bg_ekimae_dusk',cloud:'bg_ekimae_dusk',rain:'bg_ekimae_night'}
});
function romancePlaceBg(placeId,weather,late){
 const row=ROMANCE_PLACE_BG[placeId];if(!row)return '';
 let key=row[weather]||row.sun;
 if(late){const dusk=key.replace(/_(day|dusk|night)$/,'_dusk');key=dusk;}
 return `assets/ART_V2/backgrounds/${key}.webp`;
}
function dateScenePage(){
 const p=loveState().pending;if(!p)return heroTalkPage(UNITS.find(u=>u.person==='momoka'));
 const id=p.person,idx=Math.min(p.step,p.lines.length-1),sc=p.lines[idx],final=idx===p.lines.length-1;
 const who=sc.who==='you'?playerDisplayName():sc.who==='narrator'?'ナレーション':PEOPLE[id].name;
 const face=outingFaceState(p,idx);
 const bgPath=romancePlaceBg(p.place,loveState().weather,idx>=Math.max(1,p.lines.length-2));
 const options=final?`<div class="story-choices date-choice-list">${p.choices.map(c=>`<button type="button" class="btn outline" onclick="answerRomanceTalk('${c.type}')">${esc(stripOuterDailyQuotes(c.text))}</button>`).join('')}</div>`:'';
 return `${heading('DAY / MEMORY',`${heroineDisplayName(id)}とのおでかけ`,'今日の小さな思い出。帰り道の返事を選ぼう。')}
 <div class="story-panel card chapter-story chapter-story-v071 date-scene" aria-label="おでかけの物語" onclick="dateSceneTap(event)">
 <div class="story-scene ${bgPath?'has-bg':''}">${bgPath?`<div class="story-bg" style="background-image:url('${bgPath}')" aria-hidden="true"></div>`:''}<div class="story-skyline"></div><div class="story-cast">${expressionPortraitMarkup(id,face,`date:${id}:${p.place}:day${loveState().day}`,{wrapperClass:'story-character',stateClass:'is-speaking',alt:`${PEOPLE[id].name}の立ち絵`,chapterStoryFit:true,eventKey:idx,sceneTag:sc.sceneTag||sc.tone||'',suppressSymbols:sc.suppressSymbols===true})}</div><span class="story-scene-label">${esc(ROMANCE_PLACES.find(x=>x.id===p.place).name)} · ${ROMANCE_WEATHER_LABELS[loveState().weather]}</span></div>
 <div class="story-dialogue"><div class="flex space"><span class="chip pink">${esc(who)}</span></div><p class="story-line">${esc(stripOuterDailyQuotes(sc.text))}</p>
 <div class="story-controls">${options}<button type="button" class="btn primary" onclick="nextRomanceLine()" ${final?'disabled':''}>${final?'返事を選ぼう':'続きを読む →'}</button><button type="button" class="btn outline mini" onclick="skipRomanceScene()">最後へ</button><button type="button" class="btn outline mini" onclick="requestInterrupt()">中断</button></div></div></div>`;
}
function dateSceneTap(event){if(event.target.closest('button,a,input,select,textarea'))return;nextRomanceLine()}
function nextRomanceLine(){const p=loveState().pending;if(!p||!romanceHeroAvailable(p.person)||p.step>=p.lines.length-1)return;p.step++;persist();render()}
function previousRomanceLine(){const p=loveState().pending;if(!p||p.step<=0)return;p.step--;persist();render()}
function skipRomanceScene(){const p=loveState().pending;if(!p||!romanceHeroAvailable(p.person))return;p.step=p.lines.length-1;persist();render()}
function romanceReplyGain(id,mood,type){const best=ROMANCE_MOOD_REPLY[id][mood];return type===best?ROMANCE_GAIN.reply.best:0}
function sisterMomentIfNew(id){
 const story=SHINONOME_SISTER_SCENES[id]||CHAPTER2_SISTER_SCENES[id];const ok=CHAPTER2_SISTER_SCENES[id]?(S.tsubakiMet&&S.kaedeMet):S.shinonomeMet;if(!story||!ok||heroAff(id)<story.threshold||S.sisterTalkSeen?.[id])return null;
 if(!isRecord(S.sisterTalkSeen))S.sisterTalkSeen={};S.sisterTalkSeen[id]=true;
 return story;
}
function sisterMomentMarkup(story){
 if(!story)return '';
 return `<section class="shinonome-sister-talk"><strong>✦ ${esc(story.title)}</strong>${story.lines.map(line=>`<p><b>${line.who==='narrator'?'地の文':esc(PEOPLE[line.who]?.name||line.who)}</b>：${esc(line.text)}</p>`).join('')}</section>`;
}
function answerRomanceTalk(type){if(loveState().pending&&!romanceHeroAvailable(loveState().pending.person))return;
 const l=loveState(),p=l.pending;if(!p||!ROMANCE_REPLY_TYPES.includes(type)||!p.choices.some(c=>c.type===type))return;
 const id=p.person,old=heroAff(id),g=romanceReplyGain(id,l.mood[id],type),total=p.placeGain+g,reply=resultReplyText(l,id,type,p.choices.find(c=>c.type===type)?.text);
 setHeroAff(id,Math.min(100,old+total));if(romanceStageTier(id,old)!==romanceStageTier(id,heroAff(id)))nextMoodLine(l,id);const sisterMoment=sisterMomentIfNew(id);AudioDirector.sfx('affection');S.talks++;l.pending=null;const stageChange=heroStageNo(heroAff(id))>heroStageNo(old);persist();view='talk';dialog={title:stageChange?`関係が進展：${heroStage(heroAff(id))}`:`${PEOPLE[id].name}との一日`,message:`${reply}\nおでかけ +${p.placeGain}・会話 +${g}（親密度 ${heroAff(id)}/100）${bondNew(id)?'\n読める絆エピソードがあります。':''}`,html:`<div class="romance-result expression-result">${expressionPortraitMarkup(id,authoredReplyFace(id,l.mood[id],type,reply),`date-reply:${id}:${l.day}`,{wrapperClass:'expr-character-layer',alt:PEOPLE[id].name})}<span>${esc(heroStage(heroAff(id)))}</span></div>${sisterMomentMarkup(sisterMoment)}`};render();
}

// Choice memory v0.4: summarize only observed relationship events in the existing diary.
// The texts below are quoted from the currently implemented first-bond choices.
const CHOICE_DIARY_TOPICS=Object.freeze({
 momoka:Object.freeze({title:"たい焼き裁判",a:"「しっぽ派だ。判決は無罪」",b:"「頭派だ。異議あり」"}),
 milku:Object.freeze({title:"閉店後の試作タルト",a:"「おいしい。味見担当も満足そうだな」",b:"「半分こしよう。みるくも座ってくれ」"}),
 reina:Object.freeze({title:"勝負の採点表",a:"「記録を抜かれる覚悟で、もう一戦だ」",b:"「今日は互いの好手を教え合おう」"}),
 akane:Object.freeze({title:"海風のペースメーカー",a:"「俺が先に店まで走る」",b:"「息を整えてから一緒に行こう」"}),
 aoi:Object.freeze({title:"恋心の計算式",a:"「同じ席で、もう一度試そう」",b:"「数字はしまって、本の話をしよう」"}),
 chinatsu:Object.freeze({title:"お姉さんの放課後",a:"「千夏の好きな店に案内してくれ」",b:"「今日は俺が席を取っておく」"}),
 nagi:Object.freeze({title:"夜の海が聞いている",a:"「今日は波の音だけでいい」",b:"「少しだけ、今日のことを話そうか」"})
});
function choiceDiaryMarkup(id){
 const entry=CHOICE_MEMORY_LINES[id],topic=CHOICE_DIARY_TOPICS[id];
 if(!entry||!topic||!romanceHeroAvailable(id)||!bondSeen(id,0))return '';
 const key=entry.key,choice=S.choiceMemories?.[key],day=S.choiceMemoryDay?.[key];
 if(!['a','b'].includes(choice)||!Number.isSafeInteger(day)||day<1||day>1000000||day>loveState().day)return '';
 const talked=S.choiceMemoryShown?.[key]===true;
 const returned=S.choiceBattleShown?.[key]===true;
 const sections=[`<div class="romance-note"><strong>思い出：${esc(topic.title)}</strong><small>${day}日目・主人公が選んだ言葉</small><p>${esc(topic[choice])}</p></div>`];
 // Never spoil a line that has not been shown in its original scene.
 if(talked)sections.push(`<div class="romance-note"><strong>ふたりで交わした後日の会話</strong><p>${esc(entry[choice])}</p></div>`);
 if(returned)sections.push(`<div class="romance-note"><strong>共闘から帰った日のひと言</strong><p>${esc(CHOICE_BATTLE_LINES[id][choice])}</p></div>`);
 return `<div class="romance-diary-memory" aria-label="${esc(PEOPLE[id].name)}との思い出"><h3>ふたりの思い出</h3><div class="romance-notebook-list">${sections.join('')}</div></div>`;
}

function romanceNotebook(){const l=loveState();return `${heading('MEMORIES / DIARY','ヒロイン手帳','一緒に過ごして分かったことを記録しています。好みは訪問後に分かります。')}<div class="romance-notebook"><div class="flex space"><strong>${l.day}日目の記録 · 今日の天気：${ROMANCE_WEATHER_LABELS[l.weather]}</strong><button class="btn outline mini" onclick="change('talk')">交流へ戻る</button></div><section class="card pad"><h3>天気とお誘いの記録</h3><p>${l.weatherHistory.slice(-12).map(h=>esc(h.note||`${h.day}日目：${ROMANCE_WEATHER_LABELS[h.weather]||''}`)).join(' / ')||'まだ記録はありません'}</p><p>${l.inviteHistory.filter(h=>heroV0690Visible(h.person,S)).slice(-12).map(h=>`${h.day}日目：${esc(PEOPLE[h.person]?.name||'')} → ${esc(ROMANCE_PLACES.find(p=>p.id===h.place)?.short||'')}（${h.fulfilled?'一緒に行った':'お誘い'}）`).join(' / ')||'まだお誘いはありません'}</p></section>${HERO_IDS.filter(id=>romanceHeroAvailable(id)).map(id=>`<section class="card pad"><h2>${esc(PEOPLE[id].name)}</h2><p>親密度 ${heroAff(id)}/100 · ${esc(heroStage(heroAff(id)))}</p>${choiceDiaryMarkup(id)}<div class="romance-notebook-list">${ROMANCE_PLACES.map(p=>{const n=l.visits[id][p.id]||0;const hint=l.hints[id][p.id];return `<div class="romance-note"><strong>${esc(p.name)}</strong><small>${n?esc(({like:'すごく喜んでいた',normal:'穏やかに楽しんでいた',dislike:'少し苦手そうだった'})[romancePlaceLike(p,id)])+` · 訪問${n}回`:'まだ一緒に行っていない'}</small>${hint?`<p>${esc(hint)}</p>`:''}</div>`}).join('')}</div></section>`).join('')}</div>`}

function romanceHeroAvailableFromSave(id,save){return HERO_IDS.includes(id)&&((NEW_HERO_IDS_V0810.includes(id)||NEW_HERO_IDS_V0830.includes(id)||NEW_HERO_IDS_V0840.includes(id)||NEW_HERO_IDS_V0850.includes(id)||NEW_HERO_IDS_V0860.includes(id)||NEW_HERO_IDS_V0870.includes(id)||NEW_HERO_IDS_V0880.includes(id)||NEW_HERO_IDS_V0890.includes(id)||NEW_HERO_IDS_V0900.includes(id)||NEW_HERO_IDS_V0910.includes(id)||NEW_HERO_IDS_V0920.includes(id)||NEW_HERO_IDS_V0930.includes(id)||NEW_HERO_IDS_V0940.includes(id)||NEW_HERO_IDS_V0950.includes(id)||NEW_HERO_IDS_V0960.includes(id)||NEW_HERO_IDS_V0970.includes(id)||NEW_HERO_IDS_V1080.includes(id)||NEW_HERO_IDS_V1090.includes(id)||NEW_HERO_IDS_V1100.includes(id)||NEW_HERO_IDS_V1110.includes(id)||NEW_HERO_IDS_V1120.includes(id))?heroineStoryRevealed(id,save):heroineOwned(id,save)&&(HERO_V0690_ID_SET.has(id)||heroineStoryRevealed(id,save)))}
// Ver.0.69.1: convert only the former new-heroine ID and its SR card or bond IDs.
// User-entered player names remain unchanged. Boss 霞シオン is unaffected.
function migrateShionHeroToSubaru(raw){
  const ren=s=>s==='shion'?'subaru':s==='shion_work'?'subaru_work':
    /^bond_shion_[0-4]$/.test(s)?s.replace('bond_shion_','bond_subaru_'):s;
  const visit=(value,key='')=>{
    if(typeof value==='string')return key==='playerName'?value:ren(value);
    if(Array.isArray(value))return value.map(item=>visit(item,key));
    if(!value||typeof value!=='object')return value;
    const pairs=Object.entries(value),result={};
    for(const [oldKey,v] of [...pairs.filter(([k])=>ren(k)===k),...pairs.filter(([k])=>ren(k)!==k)]){
      const id=ren(oldKey),next=visit(v,id);
      result[id]=Object.prototype.hasOwnProperty.call(result,id)
        ?mergeLegacyCanonicalSaveValue(result[id],next):next;
    }
    return result;
  };
  return visit(raw);
}
function migrateSave(raw){
  raw=migrateLegacyConceptSave(raw);
  raw=migrateShionHeroToSubaru(raw);
  raw=convertRetiredRSave(raw);
  const defaults=fresh();
  if(!isRecord(raw)||!isRecord(raw.owned))return defaults;
  const result={...defaults,...raw}; // Preserve extensions and unknown fields for forward compatibility.
  // Old saves that had 'legacy' selected before this opt-in feature start on the new default.
  // Once explicitly switched in Settings, the choice is retained on subsequent loads.
  result.battleMode=raw.battleModeOptInV03466===true&&raw.battleMode==='legacy'?'legacy':'turn';
  result.battleModeOptInV03466=true;
  result.storyFlags=isRecord(raw.storyFlags)?{...defaults.storyFlags,...raw.storyFlags}:defaults.storyFlags;
  // Old saves predate the reveal marker and immediately unlock cleared quests.
  result.hero74RevealMode=raw.hero74RevealMode==='story'?'story':'legacy';
  result.hero74MeetSeen=isRecord(raw.hero74MeetSeen)?Object.fromEntries(
    HERO74_QUEST_IDS.filter(qid=>raw.hero74MeetSeen[qid]===true).map(qid=>[qid,true])):{};
  // A completed episode alone makes its first selection eligible for restoration.
  // Legacy saves have no evidence of the original selection and remain neutral.
  result.chapterChoiceMemory={};
  for(const [episode,options] of Object.entries({prologue:['people','place'],chapter1_open:['field','record']})){
    const choice=raw.chapterChoiceMemory?.[episode];
    if(result.storyFlags[episode]===true&&options.includes(choice))result.chapterChoiceMemory[episode]=choice;
  }
  // First-read choices of known heroine episodes; malformed/old saves remain neutral.
  result.choiceMemories={};
  result.choiceMemoryDay={};
  result.choiceMemoryShown={};
  result.choiceBattleShown={};
  for(const {key:episode} of Object.values(CHOICE_MEMORY_LINES)){
    const choice=raw.choiceMemories?.[episode],day=raw.choiceMemoryDay?.[episode];
    if((choice==='a'||choice==='b')&&Number.isSafeInteger(day)&&day>=1&&day<=1000000){
      result.choiceMemories[episode]=choice;
      result.choiceMemoryDay[episode]=day;
      result.choiceMemoryShown[episode]=raw.choiceMemoryShown?.[episode]===true;
      result.choiceBattleShown[episode]=raw.choiceBattleShown?.[episode]===true;
    }
  }
  result.owned={...defaults.owned};
  for(const [id,entry] of Object.entries(raw.owned)){
    if(!isRecord(entry))continue;
    const start=isRecord(defaults.owned[id])?defaults.owned[id]:{lv:1,aff:0,lb:0,copies:0};
    result.owned[id]={...start,...entry,
      lv:integerOr(entry.lv,start.lv,1,30),aff:integerOr(entry.aff,start.aff,0,100),
      lb:integerOr(entry.lb,start.lb,0,7),copies:integerOr(entry.copies,start.copies,0)};
  }
  // Keep intentionally short teams as saved (0–4). Repair only malformed or rule-breaking teams.
  // Older default saves contained two versions each of Momoka and Milku.
  const savedParty=Array.isArray(raw.party)?raw.party:null;
  if(savedParty===null){
    result.party=defaults.party.slice();
  }else{
    const preserved=[],persons=new Set(),roles={};
    let invalid=savedParty.length>4;
    for(const id of savedParty.slice(0,4)){
      const u=typeof id==='string'?BYID[id]:null;
      if(!u||!result.owned[id]||persons.has(u.person)||(roles[u.role]||0)>=2){invalid=true;continue;}
      preserved.push(id);persons.add(u.person);roles[u.role]=(roles[u.role]||0)+1;
    }
    if(invalid){
      // For invalid legacy teams, retain valid selections and fill vacant slots using owned defaults.
      for(const id of defaults.party){
        if(preserved.length>=4)break;
        const u=BYID[id];
        if(!result.owned[id]||persons.has(u.person)||(roles[u.role]||0)>=2)continue;
        preserved.push(id);persons.add(u.person);roles[u.role]=(roles[u.role]||0)+1;
      }
    }
    result.party=preserved;
  }
  for(const key of ['quests','achievements','grindRuns','dailyChats','investigations','insightRewards'])result[key]=isRecord(raw[key])?raw[key]:{};
  // v0.6.9.0: old saves have no skip counter; do not mutate persisted saves while loading.
  result.dailySkips=isRecord(raw.dailySkips)&&typeof raw.dailySkips.date==='string'
    ?{date:raw.dailySkips.date,count:integerOr(raw.dailySkips.count,0,0,ECONOMY.SKIP_DAILY_MAX)}
    :{...defaults.dailySkips};
  result.dailyExpDungeon=isRecord(raw.dailyExpDungeon)&&typeof raw.dailyExpDungeon.date==='string'
    ?{date:raw.dailyExpDungeon.date,count:integerOr(raw.dailyExpDungeon.count,0,0,5)}
    :{...defaults.dailyExpDungeon};
  // Ver.1.09.3: 周回星晶石の日次上限の記録。古いセーブには無いので0扱いで読み替える。
  result.farmGemsDaily=isRecord(raw.farmGemsDaily)&&typeof raw.farmGemsDaily.date==='string'
    ?{date:raw.farmGemsDaily.date,amount:integerOr(raw.farmGemsDaily.amount,0,0,300)}
    :{...defaults.farmGemsDaily};
  result.gems=integerOr(raw.gems,defaults.gems,0);
  result.gold=integerOr(raw.gold,defaults.gold,0);
  result.pulls=integerOr(raw.pulls,defaults.pulls,0);
  result.talks=integerOr(raw.talks,defaults.talks,0);
  result.gachaPity=integerOr(raw.gachaPity,0,0,GACHA_CONFIG.UR_PITY-1);
  result.gachaSrStreak=integerOr(raw.gachaSrStreak,0,0,GACHA_CONFIG.SR_GUARANTEE_EVERY-1);
  result.currentQuest=QUESTS.some(q=>q.id===raw.currentQuest)?raw.currentQuest:defaults.currentQuest;
  result.selected=typeof raw.selected==='string'&&BYID[raw.selected]&&result.owned[raw.selected]?raw.selected:defaults.selected;
  result.homeFavorite=typeof raw.homeFavorite==='string'&&PEOPLE[raw.homeFavorite]?raw.homeFavorite:defaults.homeFavorite;
  result.homeUnitId=typeof raw.homeUnitId==='string'&&BYID[raw.homeUnitId]&&result.owned[raw.homeUnitId]&&BYID[raw.homeUnitId].person===result.homeFavorite?raw.homeUnitId:null;
  result.questGuideSeen=raw.questGuideSeen===true;
  result.artPose=raw.artPose==='neutral'?'neutral':'dynamic';
  result.audio=validAudioSettings(raw.audio);
  // Older releases never had a title screen: their existing save is always continuable.
  result.gameStarted=raw.gameStarted!==false;
  result.shinonomeMet=raw.shinonomeMet===true;
  result.oldcafeMet=raw.oldcafeMet===true;
  result.oldcafeMeetingProgress=result.oldcafeMet?0:integerOr(raw.oldcafeMeetingProgress,0,0,OLDCAFE_MEETING.lines.length-1);
  result.stationMet=raw.stationMet===true;
  result.stationMeetingProgress=result.stationMet?0:integerOr(raw.stationMeetingProgress,0,0,STATION_MEETING.lines.length-1);
  result.schoolMet=raw.schoolMet===true;
  result.officeMet=raw.officeMet===true;
  result.schoolMeetingProgress=result.schoolMet?0:integerOr(raw.schoolMeetingProgress,0,0,SCHOOL_MEETING.lines.length-1);
  result.officeMeetingProgress=result.officeMet?0:integerOr(raw.officeMeetingProgress,0,0,OFFICE_MEETING.lines.length-1);
  result.seasideMet=raw.seasideMet===true;
   result.metPeople=(raw.metPeople&&typeof raw.metPeople==='object'&&!Array.isArray(raw.metPeople))?{...raw.metPeople}:{};
   const LEGACY_MEET_MEMBERS={shinonomeMet:['hiyori','koyori','kirari','maron'],oldcafeMet:['suiran','cocoa','lilith','ageha'],stationMet:['jun','yui','riko','koharu','luna','mio'],schoolMet:['fumika','kyoko'],officeMet:['makoto','shino','shizuku'],seasideMet:['ena','shio','mai','marin']};
   for(const [flag,members] of Object.entries(LEGACY_MEET_MEMBERS))if(result[flag])for(const p of members)result.metPeople[p]=true;
  result.seasideMeetingProgress=result.seasideMet?0:integerOr(raw.seasideMeetingProgress,0,0,SEASIDE_MEETING.lines.length-1);
   result.lighthouseMet=raw.lighthouseMet===true;
   result.lighthouseMeetingProgress=result.lighthouseMet?0:integerOr(raw.lighthouseMeetingProgress,0,0,LIGHTHOUSE_MEETING.lines.length-1);
   result.tsubakiMet=raw.tsubakiMet===true;result.erikaMet=raw.erikaMet===true;result.kanameMet=raw.kanameMet===true;result.kaedeMet=raw.kaedeMet===true;
   result.tsubakiMeetingProgress=result.tsubakiMet?0:integerOr(raw.tsubakiMeetingProgress,0,0,CHAPTER2_MEETINGS.tsubaki.lines.length-1);
   result.erikaMeetingProgress=result.erikaMet?0:integerOr(raw.erikaMeetingProgress,0,0,CHAPTER2_MEETINGS.erika.lines.length-1);
   result.kanameMeetingProgress=result.kanameMet?0:integerOr(raw.kanameMeetingProgress,0,0,CHAPTER2_LATE_MEETINGS.kaname.lines.length-1);
   result.kaedeMeetingProgress=result.kaedeMet?0:integerOr(raw.kaedeMeetingProgress,0,0,CHAPTER2_LATE_MEETINGS.kaede.lines.length-1);
  result.sisterTalkSeen=isRecord(raw.sisterTalkSeen)?{...raw.sisterTalkSeen}:{};
  result.chapter3Met=Object.fromEntries(NEW_HERO_IDS_V027.map(id=>[id,raw.chapter3Met?.[id]===true]));
  result.chapter4Met=Object.fromEntries(NEW_HERO_IDS_V028.map(id=>[id,raw.chapter4Met?.[id]===true]));
  // v0.15: one free selection ticket per save, including legacy saves.
  // A consumed ticket always carries heroSelectTicketGranted=true, preventing repeated grants.
  result.heroSelectTicketGranted=true;
  result.heroSelectTickets=raw.heroSelectTicketGranted===true?integerOr(raw.heroSelectTickets,0,0,1):1;
  result.pickupStartDay={shinonome:null,oldcafe:null,station:null,school_new:null,seaside:null,lighthouse:null,tsubaki:null,erika:null,kaname:null,kaede:null,chapter3_port:null,chapter4_city:null};
  for(const group of ['shinonome','oldcafe','station','school_new','seaside','lighthouse','tsubaki','erika','kaname','kaede','chapter3_port','chapter4_city']){
    const saved=raw.pickupStartDay?.[group];
    if(Number.isSafeInteger(saved)&&saved>=1)result.pickupStartDay[group]=saved;
    else if((group==='shinonome'?result.shinonomeMet:group==='oldcafe'?result.oldcafeMet:group==='station'?result.stationMet:group==='school_new'?result.officeMet:group==='seaside'?result.seasideMet:group==='lighthouse'?result.lighthouseMet:group==='tsubaki'?result.tsubakiMet:group==='erika'?result.erikaMet:group==='kaname'?result.kanameMet:result.kaedeMet)&&raw.heroSelectTicketGranted!==true){
      // Existing q1/q2-complete saves receive a one-time seven-day introductory pickup.
      result.pickupStartDay[group]=integerOr(raw.love?.day,1,1);
    }
  }
  result.love=migrateLove(raw.love);
  if(result.love.invitation&&!romanceHeroAvailableFromSave(result.love.invitation.person,result))result.love.invitation=null;
  if(!HERO_IDS.includes(raw.love?.activeHero)||!romanceHeroAvailableFromSave(raw.love?.activeHero,result)){const person=BYID[result.selected]?.person;if(HERO_IDS.includes(person)&&romanceHeroAvailableFromSave(person,result))result.love.activeHero=person;else result.love.activeHero='momoka';}
  result.bondRead={};result.bondLastTopic={};
  for(const personId of HERO_IDS){
    const saved=isRecord(raw.bondRead)?raw.bondRead[personId]:null;
    result.bondRead[personId]=Array.from({length:5},(_,i)=>Array.isArray(saved)&&saved[i]===true);
    const last=isRecord(raw.bondLastTopic)?raw.bondLastTopic[personId]:null;
    result.bondLastTopic[personId]=integerOr(last,-1,-1,11);
    const maxAff=Math.max(0,...UNITS.filter(u=>u.person===personId&&result.owned[u.id]&&(!CHAPTER2_LATE_HERO_IDS.includes(personId)||!isChapter2ReservedTrial(u))).map(u=>result.owned[u.id].aff));
    for(const u of UNITS.filter(u=>u.person===personId&&result.owned[u.id]&&(!CHAPTER2_LATE_HERO_IDS.includes(personId)||!isChapter2ReservedTrial(u))))result.owned[u.id].aff=maxAff;
  }
  for(const id of NEW_HERO_IDS){
    const maxOwned=Math.max(0,...UNITS.filter(u=>u.person===id&&result.owned[u.id]&&(!CHAPTER2_LATE_HERO_IDS.includes(id)||!isChapter2ReservedTrial(u))).map(u=>result.owned[u.id].aff||0));
    result.love.affection[id]=Math.max(result.love.affection[id],maxOwned);
  }
  for(const id of HERO_IDS){if((id==='momoka'||id==='milku')&&result.love.sulking[id]&&result.love.missed[id]<5)result.love.sulking[id]=false;}
  return result;
}
function fleshoutMigrateV03413(save){
 try{if(!save||!save.storyFlags||save.storyFlags.__fleshout_v03413)return;
  if(!save.oldcafeMet&&Number.isSafeInteger(save.oldcafeMeetingProgress)&&save.oldcafeMeetingProgress>=1)save.oldcafeMeetingProgress+=1;
  if(!save.lighthouseMet&&Number.isSafeInteger(save.lighthouseMeetingProgress)&&save.lighthouseMeetingProgress>=7)save.lighthouseMeetingProgress+=1;
  save.storyFlags.__fleshout_v03413=true;}catch(_){}
}
// Ver.1.09.1.60: q1の正解後の3行が戦闘前ストーリー q1_ready へ移った。
// すでにq1をクリアしているセーブは既読扱いにし、章メニューから読み返せるようにする（進行は変えない）。
function investigationVnMigrateV109160(save){
 try{if(save?.quests?.q1?.complete){if(!save.storyFlags)save.storyFlags={};save.storyFlags.q1_ready=true;}}catch(_){}
}
function load(){
  const raw=SaveStore.read();
  if(raw===null)return fresh();
  try{const migrated=migrateSave(JSON.parse(raw));fleshoutMigrateV03413(migrated);investigationVnMigrateV109160(migrated);return migrated}
  catch(e){console.warn('[Yoiboshi] Corrupt save; using in-memory defaults. Original key left untouched:',e);return fresh()}
}
let gachaMode='normal';
let pendingStory=null;
// Temporary story-to-battle transition state. Never persisted.
let questStoryFlow=null;
let S=load(),view='title',dialog=null,battle=null,archiveSelected='',drawResults=[],noticeTimer=0,activeTimer=0,lastFrame=0,storySession=null,citySheetQuest='';
v027GameReady=true;
let titleConfirm=false,titleSettingsOpen=false,interruptConfirm=false,questActionInProgress=false,romanceSelectionInProgress=false,onboardingSuppressed=false,openingStep=0;
const $=id=>document.getElementById(id),person=u=>PEOPLE[u.person],unit=id=>BYID[id],data=id=>S.owned[id];
AudioDirector.configure(()=>S.audio);
AudioDirector.install();
function currentAudioContext(){
 // A boss theme starts at its appearance, not during preceding travel or waves.
 // Continue it through the short q12 victory cutscene until the battle closes.
 const bossEncounter=!!(view==='combat'&&battle&&!battle.done&&
   battle.wave===battle.totalWaves-1&&
   (battle.phase==='fight'||battle.phase==='cinematicVictory')&&
   battle.enemies.some(e=>e.kind==='boss'));
 return {view,storyId:storySession?.id,step:storySession?.step,questId:battle?.qid,bossEncounter};
}
function esc(v){return String(v).replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]))}
// v0.26.1.0 addendum: independent from legacy save migration.
// 8 Unicode code points (Japanese, symbols and emoji supported). Escaping is applied at the HTML sink.
function normalizePlayerName(raw){const trimmed=(typeof raw==='string'?raw:'').trim();return Array.from(trimmed).slice(0,8).join('')||'主人公'}
function playerDisplayName(){return normalizePlayerName(S.playerName)}
function substitutePlayerName(text){return String(text).replaceAll('{name}',playerDisplayName())}
function setPlayerName(raw){S.playerName=normalizePlayerName(raw);persist();}
function onPlayerNameInput(el){const next=Array.from(el.value).slice(0,8).join('');if(el.value!==next)el.value=next;const count=document.getElementById('player-name-count');if(count)count.textContent=`${Array.from(next).length} / 8`}
function confirmPlayerName(event){event?.preventDefault?.();if(view!=='nameEntry')return false;setPlayerName(document.getElementById('player-name-input')?.value||'');if(S.onboarding?.enabled)S.onboarding.stage='nameGreeting';view='nameGreeting';render();return false;}
function finishNameGreeting(){if(view!=='nameGreeting')return;if(S.onboarding?.enabled)S.onboarding.stage='prologue';persist();openPrologue();}
function savePlayerNameSetting(event){event?.preventDefault?.();if(view!=='records')return false;setPlayerName(document.getElementById('player-name-settings')?.value||'');render();toast('主人公の名前を変更しました');return false;}
function playerNameSettingCard(){return `<section class="card pad player-name-settings" aria-label="主人公の名前の設定"><h3>主人公の名前</h3><p class="desc">物語の主人公の話し手表示に使われます。最大8文字。空欄なら「主人公」になります。</p><form onsubmit="return savePlayerNameSetting(event)"><label for="player-name-settings">現在の名前：<strong>${esc(playerDisplayName())}</strong></label><div class="player-name-entry-row"><input id="player-name-settings" name="playerName" type="text" maxlength="16" oninput="onPlayerNameInput(this)" autocomplete="off" value="${esc(playerDisplayName())}" aria-label="主人公の名前"><button type="submit" class="btn primary">名前を変更</button></div><small id="player-name-count">${Array.from(playerDisplayName()).length} / 8</small></form></section>`}
function playerNameEntryPage(){return `<main class="onb-opening player-naming" aria-label="主人公の名前入力"><div class="onb-name-card"><div class="onb-star">✧</div><h1>宵星相談室へようこそ</h1><p>宵星相談室の新しい責任者として、あなたの名前を教えてください。</p><form onsubmit="return confirmPlayerName(event)"><label for="player-name-input">主人公の名前（最大8文字）</label><input id="player-name-input" name="playerName" type="text" maxlength="16" autocomplete="off" enterkeyhint="done" placeholder="主人公" oninput="onPlayerNameInput(this)" autofocus><div class="onb-name-actions"><small id="player-name-count">0 / 8</small><button class="btn primary" type="submit">この名前で始める　→</button></div></form><p class="onb-name-note">空欄なら「主人公」。あとから設定で変更できます。</p></div></main>`}
function playerNameGreetingPage(){return `<main class="onb-opening" aria-label="名前を呼ぶオープニング" onclick="if(!event.target.closest('button'))finishNameGreeting()"><div class="onb-night"><div class="onb-star">✧</div><p class="onb-opening-line" aria-live="polite">${esc(substitutePlayerName('葵「{name}さん、お待ちしていました。さあ、相談室へどうぞ。」'))}</p><button class="btn primary" type="button" onclick="finishNameGreeting()">序章へ進む　→</button></div></main>`}
function persist(){
  if(!SaveStore.write(S)){
    toast('保存先を利用できません。進行は一時的に保持されますが、再読み込みで消える可能性があります。');
    return false;
  }
  return true;
}
function clearToast(){clearTimeout(noticeTimer);const old=$('toast');if(old)old.remove()}
// First user action also unlocks audio through AudioDirector.install().
function continueGame(){
 if(!S.gameStarted||SaveStore.read()===null)return;
 titleConfirm=false;titleSettingsOpen=false;
 storySession=null;pendingStory=null;
 // 序章が終わっていない新規プレイヤーは、「つづきから」で序章の先頭に戻る（終えれば初回報酬も通常どおり受け取れる）
 if(S.onboarding?.enabled&&!S.storyFlags?.prologue){
  onboardingSuppressed=false;
  const stage=S.onboarding.stage;
  if(stage==='opening'){openingStep=0;view='opening';render();return;}
  if(stage==='name'){view='nameEntry';render();return;}
  if(stage==='prologue'){openPrologue();return;}
 }
 onboardingSuppressed=true;view='home';render();
}
function requestNewGame(){titleConfirm=!!(S.gameStarted&&SaveStore.read()!==null);if(titleConfirm)render();else startNewGame()}
function cancelNewGame(){titleConfirm=false;render()}
function startNewGame(){gachaMode='normal';const audio=validAudioSettings(S.audio);const next=fresh();next.audio=audio;next.gameStarted=true;
 next.owned.akane_daily={lv:1,aff:0,lb:0,copies:0};next.owned.aoi_daily={lv:1,aff:0,lb:0,copies:0};
 next.party=['momoka_work','milku_work','akane_work','aoi_work'];
 next.akaneTrial=true;next.aoiTrial=true;next.storyFlags.__fleshout_v03413=true;next.onboarding={enabled:true,stage:'opening',seen:{}};S=next;drawResults=[];recruitPresentation=null;onboardingSuppressed=false;openingStep=0;titleConfirm=false;titleSettingsOpen=false;interruptConfirm=false;questActionInProgress=false;romanceSelectionInProgress=false;storySession=null;dialog=null;pendingStory=null;citySheetQuest='';battle=null;persist();view='opening';render()}
// v0.26.1.0: a fresh save alone enters this opening. Continue never replays it.
const OPENING_LINES=Object.freeze([
 '「おにいさん。わたしのこと、わすれないでね。」',
 '北の海へ開かれた港町、宵星市。',
 '人の胸には、記憶と想いがともす、小さな灯がある。',
 '忘れられた灯は、消えずに浜へ流れ着き、やがて「残響」と呼ばれた。',
 '港の旧灯台は、かつてその灯を、毎晩海へ送り返していたという。',
 '八年前の嵐の夜。ひとつの小さな光が、海へ消えた。',
 'そして今日。残響を鎮める光、「星灯」を手に、小さな相談室の扉が開く。'
]);
function openingPage(){const line=OPENING_LINES[Math.min(openingStep,OPENING_LINES.length-1)];return `<main class="onb-opening" aria-label="オープニング" onclick="advanceOpening(event)"><button type="button" class="onb-skip" onclick="skipOpening(event)">スキップ</button><div class="onb-night"><div class="onb-star">✧</div><p class="onb-opening-line" aria-live="polite">${esc(line)}</p><span class="onb-opening-next">タップして進む　›</span></div></main>`}
function advanceOpening(e){if(e?.target?.closest('button'))return;openingStep++;if(openingStep>=OPENING_LINES.length){skipOpening();return}render()}
let openingReplay=false;
function replayOpening(){openingReplay=true;openingStep=0;view='opening';render();window.scrollTo(0,0)}
function skipOpening(e){e?.stopPropagation?.();if(openingReplay){openingReplay=false;openingStep=0;view='story';render();return}if(S.onboarding?.enabled)S.onboarding.stage='name';persist();view='nameEntry';render()}
// One-time non-blocking help, only for new games on this install (not on Continue).
const ONBOARD_GUIDES=Object.freeze({
 map:{title:'最初の依頼',text:'まず、光っている「商店街の時計音」のピンを押して、依頼を開いてみてくださいね。'},
 investigation:{title:'調査の進め方',text:'同行者を選び、現場を3か所聞き込みましょう。手がかりを比べて、最後に星灯で推理してくださいね。'},
 combat:{title:'戦闘の基本',text:'通常攻撃はAUTOで進みますよ。各キャラのスキルボタンを押すと技を発動します。「対象指定」で狙う敵や味方を選べますし、「対象自動」にも戻せますからね。'},
 home_gacha:{title:'ガチャ（募集）',text:'星灯は、一度想いにふれた人の灯火を覚えています。募集で呼びかけると、街で出会った人たちが、いろいろな姿で力を貸してくれますよ。まだ出会っていない人は現れませんからね。まずは選択チケット（育成画面のアイテム欄から使えます）で1人選んで迎えてから、募集のページで10連募集を1回引いてみてくださいね。'},
 home_talk:{title:'交流',text:'迎えたヒロインと会話やデートを楽しめますよ。親密度が上がると絆エピソードが開放されます。お話も大切にしてくださいね。'},
 home_roster:{title:'キャラ・編成',text:'出撃チームは4人です。同じヒロインは1人まで、同じロールは2人までですよ。育成も、こちらからできますからね。'},
 home_city:{title:'クエスト',text:'宵星市マップから次の依頼を選んでくださいね。手がかりを集めて、仲間と力を合わせ、街の残響を鎮めましょう。'}
});
const ONBOARD_HOME_ORDER=['home_gacha','home_talk','home_roster','home_city'];
function onboardingHomeDue(){const ob=S.onboarding;return !!(ob?.enabled&&!onboardingSuppressed&&ob.stage==='home'&&S.quests?.q1?.complete&&ONBOARD_HOME_ORDER.some(k=>!ob.seen?.[k]));}
function activeOnboardGuide(){
 const ob=S.onboarding;
 if(!ob?.enabled||onboardingSuppressed||dialog||interruptConfirm)return null;
 if(view==='city'&&ob.stage==='q1'&&!ob.seen?.map&&!S.quests.q1?.complete)return 'map';
 if(view==='investigation'&&S.currentQuest==='q1'&&!ob.seen?.investigation&&!S.quests.q1?.complete)return 'investigation';
 if(view==='combat'&&battle?.qid==='q1'&&!battle.preview&&!ob.seen?.combat&&!S.quests.q1?.complete)return 'combat';
 if(view==='home'&&ob.stage==='home'&&S.quests.q1?.complete)return ONBOARD_HOME_ORDER.find(key=>!ob.seen?.[key])||null;
 return null;
}
function onboardingGuideMarkup(){const key=activeOnboardGuide(),info=key==='combat'&&battle?.turnBattle?
 {title:'ターン制戦闘の基本',text:'行動順に味方の番が来たら「こうげき」「スキル（技1・技2）」「まもる」を選びます。技は使うと数ラウンド休み（「あと○」と表示）、✓が付いていれば使えます。敵をタップして狙いを決め、同じ色の味方で弱点を攻撃すると「ほころび」が増えます。ブレイクで敵の行動を止め、ワンモアで追加行動できます。「灯す」は灯火を1個使う強化です。'}:
 key&&ONBOARD_GUIDES[key];if(!info)return '';return `<aside class="onb-guide ${key==='map'?'onb-map-guide':''} ${key==='combat'?'onb-combat-guide':''}" role="region" aria-label="${esc(info.title)}"><span class="onb-kicker">透子さんのメモ · ${key.startsWith('home_')?ONBOARD_HOME_ORDER.indexOf(key)+1+'/4':'初回案内'}</span><h3>${esc(info.title)}</h3><p>${esc(info.text)}</p><button type="button" onclick="dismissOnboardGuide('${key}')">案内を閉じる</button></aside>`}
function dismissOnboardGuide(key){const ob=S.onboarding;if(!ob?.enabled||onboardingSuppressed||!ONBOARD_GUIDES[key])return;ob.seen[key]=true;
 if(key==='map')S.questGuideSeen=true;
 if(key==='home_city'){ob.stage='done';ob.enabled=false;}
 persist();render();
 // Story transitions are always selected from the dedicated Story screen.
}

function toggleTitleSettings(){titleSettingsOpen=!titleSettingsOpen;titleConfirm=false;render()}
// v0.68.0.0: タイトルの一枚絵。起動するたびにこの中から1枚を選ぶ（絵が増えたらここに足す）
const TITLE_VISUALS=Object.freeze([
 {id:'lighthouse',p:'assets/ART_V2/title/title_lighthouse_portrait.webp',l:'assets/ART_V2/title/title_lighthouse_landscape.webp'},
 {id:'momoka',p:'assets/ART_V2/title/title_momoka_portrait.webp',l:'assets/ART_V2/title/title_momoka_landscape.webp'},
 {id:'backview',p:'assets/ART_V2/title/title_backview_portrait.webp',l:'assets/ART_V2/title/title_backview_landscape.webp'}
]);
let titleVisualPick=null;
function titleVisual(){if(!titleVisualPick)titleVisualPick=TITLE_VISUALS[Math.floor(Math.random()*TITLE_VISUALS.length)];return titleVisualPick;}
function titleVersionText(){const m=String(document.title||'').match(/Ver\.[0-9.]+/);return m?m[0]:'';}

// 起動時の注意画面（フィクション表記・音量注意）。タイトルの前に一度だけ出す。
let bootNoticeDone=false;
let bootNoticeTimer=null;
function dismissBootNotice(){if(bootNoticeTimer){clearTimeout(bootNoticeTimer);bootNoticeTimer=null;}bootNoticeDone=true;render();}
function bootNoticePage(){
 if(!bootNoticeTimer){bootNoticeTimer=setTimeout(()=>{bootNoticeTimer=null;dismissBootNotice();},4000);}
 return `<main class="boot-notice" onclick="dismissBootNotice()" role="button" aria-label="注意事項" style="position:fixed;inset:0;background:#ffffff;color:#17507e;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:60;"><div style="text-align:center;padding:24px;max-width:640px;"><p style="font-size:clamp(17px,2.6vw,24px);line-height:2.1;margin:0 0 3.2em;">この作品はフィクションです。<br>実在の人物、団体、事件などには関係ありません。<br>登場人物は全て20歳以上です。</p><p style="font-size:clamp(17px,2.6vw,24px);line-height:2.1;margin:0;">このゲームでは音声が再生されます。<br>音量にはご注意ください。</p></div></main>`;
}
function titlePage(){
 if(!bootNoticeDone)return bootNoticePage();
 const hasSave=!!S.gameStarted&&SaveStore.read()!==null;
 const tv=titleVisual();
 const options=titleConfirm?`<div class="title-confirm" role="alertdialog" aria-label="はじめからの確認"><strong>今のデータは消えます</strong><p>現在のセーブが上書きされます。本当にはじめから遊びますか？</p><div><button type="button" onclick="cancelNewGame()">やめる</button><button type="button" class="danger" onclick="startNewGame()">削除してはじめる</button></div></div>`:'';
 const settings=titleSettingsOpen?`<div class="title-settings-panel"><button type="button" class="title-settings-back" onclick="toggleTitleSettings()">← タイトルに戻る</button>${audioSettingsCard()}</div>`:'';
 return `<main class="title-screen title-simple has-visual" data-visual="${tv.id}" aria-label="宵星の契約者 タイトル画面"><div class="title-visual tv-p" aria-hidden="true" style="background-image:url('${tv.p}?v=0.68.0.0')"></div><div class="title-visual tv-l" aria-hidden="true" style="background-image:url('${tv.l}?v=0.68.0.0')"></div><div class="title-stars" aria-hidden="true"></div><div class="title-inner"><div class="title-masthead"><h1>宵星の契約者</h1><strong>RE:START</strong></div><p class="title-points">登場人物は全員20歳以上です</p><div class="title-actions">${hasSave?'<button type="button" class="title-primary" onclick="continueGame()">つづきから</button>':''}<button type="button" class="title-secondary" onclick="requestNewGame()">はじめから</button><button type="button" class="title-settings-button" onclick="toggleTitleSettings()">設定　<span>音量・消音</span></button><button type="button" class="title-settings-button" onclick="shareGame()">共有　<span>リンクを送る</span></button></div><p class="title-version">${titleVersionText()}</p></div>${options}${settings}</main>`;
}

function isSessionLocked(){return (view==='investigation')||(view==='combat'&&!!battle&&!battle.done)||(view==='prologue'&&!!storySession)||(view==='story'&&!!storySession)||(view==='date'&&!!S.love?.pending)||(view==='city'&&questActionInProgress)||(romanceSelectionInProgress&&!!dialog)}
function requestInterrupt(){if(!isSessionLocked())return;interruptConfirm=true;render()}
function cancelInterrupt(){interruptConfirm=false;render()}
function confirmInterrupt(){
 if(!interruptConfirm)return;interruptConfirm=false;const current=view;
 if(current==='combat'&&battle){cancelBattle(false);return}
 if(current==='investigation'){view='city';dialog=null;render();return}
 if(current==='date'){// Keep the paid action/pending dialogue in the save for explicit resumption.
   dialog=null;romanceSelectionInProgress=false;view='talk';render();return;}
 if(current==='story'||current==='prologue'){questStoryFlow=null;if(storySession?.id==='oldcafe_meet'&&!S.oldcafeMet){S.oldcafeMeetingProgress=storySession.step;persist()}if(storySession?.id==='station_meet'&&!S.stationMet){S.stationMeetingProgress=storySession.step;persist()}if(storySession?.id==='office_meet'&&!S.officeMet){S.officeMeetingProgress=storySession.step;persist()}if(storySession?.id==='school_meet'&&!S.schoolMet){S.schoolMeetingProgress=storySession.step;persist()}if(storySession?.id==='lighthouse_meet'&&!S.lighthouseMet){S.lighthouseMeetingProgress=storySession.step;persist()}const wasBond=!!(storySession&&BOND_STORY_CATALOG[storySession.id]);storySession=null;view=current==='prologue'?'home':(wasBond?'talk':'city');render();return;}
 if(current==='city'&&questActionInProgress){questActionInProgress=false;dialog=null;render();return;}
 if(romanceSelectionInProgress){romanceSelectionInProgress=false;dialog=null;render();return;}
 render();
}
function interruptMarkup(){return `<div class="interrupt-shade" role="presentation"><section class="interrupt-box" role="alertdialog" aria-modal="true" aria-label="中断しますか？"><h2>中断しますか？</h2><p>${view==='date'?'おでかけの途中経過は保存され、後から続きを再開できます。':view==='combat'?'戦闘を中断すると、この戦闘の報酬は獲得できません。':'現在の場面を中断して戻りますか？'}</p><div><button type="button" class="btn outline" onclick="cancelInterrupt()">続ける</button><button type="button" class="btn primary" onclick="confirmInterrupt()">中断して戻る</button></div></section></div>`}

function toast(text){
  // Suppress transitory notifications during a blocking result/story dialog.
  if(dialog||document.querySelector('.overlay[role="dialog"]')){clearToast();return}
  clearToast();const e=document.createElement('div');e.className='toast';e.id='toast';
  e.textContent=String(text);document.body.appendChild(e);
  noticeTimer=setTimeout(()=>{if(e.isConnected)e.remove()},3200);
}
const ROUTE_IDS=Object.freeze(['opening','nameEntry','nameGreeting','investigation','home','city','notebook','prologue','story','roster','unit','training','gacha','talk','records','archive','zankyoBook','achievementsPage','combat','date']);
const AppRouter=Object.freeze({
  get current(){return view},
  go(next){
    if(!ROUTE_IDS.includes(next)||next==='combat'&&!battle){console.warn('[Yoiboshi] Invalid screen:',next);return false}
    if(isSessionLocked()){console.warn('[Yoiboshi] Navigation blocked during an active scene:',next);return false;}
    if(next!=='combat'&&battle&&!battle.done)cancelBattle(false);
    view=next;
    if(next!=='city')citySheetQuest='';
    if(next!=='story'&&next!=='prologue')storySession=null;
    render();
    if(typeof window.scrollTo==='function')window.scrollTo(0,0);
    return true;
  }
});
// One access point for save data, ephemeral UI context and state transitions.
const GameState=Object.freeze({
  get save(){return S},
  get ui(){return {screen:view,modal:dialog,combat:battle,selectedArchive:archiveSelected}},
  update(changeFn,{redraw=true}={}){
    if(typeof changeFn!=='function')throw new TypeError('update requires a function');
    changeFn(S);
    const saved=persist();
    if(redraw)render();
    return saved;
  }
});
function change(v){return AppRouter.go(v)}
function button(v,symbol,label){const locked=isSessionLocked();return `<button type="button" class="navbtn ${view===v?'active':''} ${locked?'nav-locked':''}" aria-label="${label}" ${locked?'disabled aria-disabled="true"':''} ${view===v?'aria-current="page"':''} onclick="change('${v}')"><span class="ico" aria-hidden="true">${symbol}</span><span>${label}</span></button>`}
const nav=[['home','⌂','ホーム'],['story','▤','ストーリー'],['city','✧','クエスト'],['roster','◇','キャラ・編成'],['gacha','✦','ガチャ'],['talk','♡','交流'],['records','☷','記録・設定']];
function mainShell(content){return `<div class="app" ${view==='story'?'onclick="storyTap(event)"':''}><aside class="sidebar"><div class="logo">宵星の契約者<small>YOIBOSHI CITY · RE:START</small></div>${nav.map(v=>button(...v)).join('')}<div class="sidefoot">${(document.title.match(/Ver\.[0-9.]+/)||['Ver.'])[0]} · RE:START<br>試遊版</div></aside><main class="main"><header class="topbar"><div class="top-name">✦ <div>${view==='home'?'宵星の契約者':'宵星相談室'}<span>${view==='home'?'YOIBOSHI NO KEIYAKUSHA':'新任責任者の活動記録'}</span></div></div><div class="currency"><span class="wallet">✧ <span id="gems">${S.gems.toLocaleString()}</span></span><span class="wallet">◈ <span id="gold">${S.gold.toLocaleString()}</span></span></div></header><div class="page ${view==='home'?'home-page':''} ${view==='combat'?'combat-page':''} ${view==='roster'?'roster-v675':''} ${view==='unit'?'unit-v675':''} ${view==='training'?'training-v700':''} ${view==='city'?'quest-v676':''} ${view==='talk'?'talk-v676':''}">${content}${view==='home'||(view!=='records'&&Object.values(S.quests||{}).some(q=>q&&q.complete))?'':`<div class="copyright">宵星の契約者 · RE:START — 試遊版 / ガチャはゲーム内の無料通貨のみ / 成人向けシーン未収録</div>`}</div></main><nav class="bottomnav ${isSessionLocked()?'nav-locked':''}" aria-label="ゲームの画面切り替え">${nav.map(v=>{const short=v[0]==='roster'?'編成':v[0]==='records'?'設定':v[2];return `<button type="button" onclick="change('${v[0]}')" class="${view===v[0]?'active':''} ${isSessionLocked()?'nav-locked':''}" aria-label="${v[2]}" ${isSessionLocked()?'disabled aria-disabled="true"':''} ${view===v[0]?'aria-current="page"':''}><span class="ico" aria-hidden="true">${v[1]}</span><span class="nav-label">${short}</span></button>`}).join('')}</nav></div>${dialog?dialogMarkup():''}${battleResult?battleResultMarkup():''}${defeatResult?defeatResultMarkup():''}`}
function heading(en,title,sub){return `<div class="eyebrow">${en}</div><h1 class="page-title">${title}</h1>${sub?`<p class="desc">${sub}</p>`:``}`}
function chars(cards,buttons=true){
 const units=cards.map(id=>unit(id)).filter(u=>!!u&&heroV0690Visible(u.person,S));
 const compact=onePortraitPerPerson(units).sort((a,b)=>(a.person==='momoka'?0:a.person==='milku'?1:2)-(b.person==='momoka'?0:b.person==='milku'?1:2));
 return `<div class="chargrid">${compact.map(u=>{
 const group=COMPACT_PEOPLE.has(u.person)?units.filter(x=>x.person===u.person):null;
 const d=data(u.id);
 if(group){const all=UNITS.filter(x=>x.person===u.person),numOwned=all.filter(x=>data(x.id)).length;return `<article class="charcard compact-person-card" data-person="${u.person}"><div class="art"><img src="${characterPortrait(u.person)}" alt="${person(u).name}の正式代表イラスト"><span class="sticker chip">代表イラスト1枚</span></div><div class="inside"><h3 class="unit-name">${person(u).name}</h3><p class="compact-meta">4バージョン／所持 ${numOwned}／4</p><p class="compact-desc">外見は共通、役割・育成は別々</p><details class="compact-expand" ${buttons?'':'open'}><summary>各バージョンを${buttons?'見る':'確認する'}（${group.length}種類）</summary>${compactVariantRows(u.person,group)}</details></div></article>`;}
 return `<div class="charcard"><div class="art"><img class="${u.person==='chinatsu'?'portrait-top':''}" src="${rarityCharacterPortrait(u)}" alt="${person(u).name}のキャラクターイラスト"><span class="rtag">${u.rarity}</span><span class="sticker chip">${ROLES[u.role].name}</span></div><div class="inside"><h3 class="unit-name">${person(u).name}</h3><div class="unit-subtitle">${u.title}</div><p class="unit-status ${d?'is-owned':'is-unowned'}">${d?'所持中 · Lv.'+d.lv+' · '+d.lb+'/7凸':'未所持'}<span class="unit-rarity">${u.rarity}</span></p>${buttons?`<button class="btn mini full unit-details" onclick="openUnit('${u.id}')">${d?'詳細・育成':'詳細を見る'}</button>`:''}</div></div>`;
 }).join('')}</div>`;
}
function quickMember(id){const u=unit(id),d=data(id);return `<div class="member"><img class="smallportrait" src="${unitIcon(u)}" alt=""><div style="flex:1"><strong>${person(u).name} <span class="tiny">${u.title}</span></strong><p>${ROLES[u.role].name} · ${u.rarity} · Lv.${d?.lv||1}</p></div><span class="chip">${d?.lb||0}/7凸</span></div>`}

// Interactive introductory story: creative test script, not a finalized character biography or canonical chapter.
const PROLOGUE=[
   {who:'narrator',title:'第0話　相談室、はじめました。',text:'宵星市・東雲商店街。朝の光が差し込む、小さな事務所。市の求人で「宵星」という地名を見たとき、なぜか胸が騒いだ。その理由は分からないまま、今日からあなたは、宵星相談室の責任者になる。'},
   {who:'narrator',title:'新しい一日',text:'机の上には、街から届いた相談の手紙が何通か。封を切ろうとした、そのとき――'},
   {who:'aoi',title:'最初の挨拶',text:'「おはようございます、{name}さん。瀬名葵です。今日からこちらの相談室で、一緒に働きます。」'},
   {who:'aoi',title:'相談室の仕事',text:'「ここでは街の小さな違和感や困りごとを受け付けます。普通の相談に見えても、残響が関わっていることがあるんです。」'},
   {who:'aoi',title:'残響について',text:'「残響は、忘れられたり、強すぎて行き場をなくしたりした想いが、持ち主の手を離れて、その場所にとどまったものです。重なると形を真似て動き出し、私たちはそれを『擬似体』と呼んでいます。誰かを傷つける前に鎮めるのが、私たちの役目です。」'},
   {who:'you',title:'戦う方法',text:'「……その擬似体と、どうやって戦うんだ？　普通の人には、見えもしないんだろう？」'},
   {who:'aoi',title:'星灯が要る',text:'「はい。残響が起こす音や光に気づく人はいても、残響そのものも、人の胸にある灯も、ふつうの目には見えません。見るにも、鎮めるにも、『星灯』という道具が要るんです。」'},
   {who:'aoi',title:'まだ一つもない',text:'「星灯は、灯を映す特別な石を、決まった形の台座にはめたものです。……ただ、この相談室には、まだ一つもなくて。今日、旧灯台の保存会の方が届けてくださる約束なんです。」'},
   {who:'narrator',title:'旧灯台からの訪問者',text:'ちょうどそのとき、相談室の扉を控えめにたたく音がした。入ってきたのは、落ち着いた物腰の女性だった。'},
   {who:'touko',title:'保存会の人',text:'「はじめまして。旧灯台の保存会の、白鷺透子です。この相談室をつくるときに、市役所の方と一緒に準備をさせていただいたんですよ。」'},
   {who:'you',title:'なぜ保存会が',text:'「保存会の方が、どうして星灯を？」'},
   {who:'touko',title:'灯台の星灯',text:'「旧灯台は、昔、この町の灯を見守っていた灯台なんです。保存会には、灯台にゆかりのある古い星灯が、ひとつだけ残っていて。」'},
   {who:'touko',title:'持ち主を選ぶ',text:'「ただ、星灯は持ち主を選びます。合わない人の手では、光りもしないんです。……少しだけ、手のひらを出していただけますか？」'},
   {who:'narrator',title:'手のひらの結晶',text:'透子が差し出したのは、古い真鍮の台座に小さな石をはめた、手のひらほどの灯具だった。灯台の灯を思わせるその星灯をそっと受け取ると、石があなたの手の中で、はっきりと明滅しはじめた。',item:{src:'assets/items/hoshibi.webp?v=2',name:'星灯',caption:'古い真鍮の台座に、灯を映す小さな石をはめた灯具。'}},
   {who:'aoi',title:'反応',text:'「……反応しています。こんなに、はっきり。」'},
   {who:'touko',title:'古い星灯',text:'「まあ……。保存会の誰が持っても、こんなふうには灯らなかったのに。……この灯は、{name}さんに預けますね。」'},
   {who:'touko',title:'星灯の使い方',text:'「星灯は残響を見つけて鎮める助けになりますよ。いきなり強く照らさず、まず反応を確かめてください。」'},
   {who:'narrator',title:'好きな飲み物',text:'透子は机に置かれたあなたの湯のみを見て、「ほうじ茶がお好きなんですね」と親しげに微笑んだ。'},
   {who:'touko',title:'やさしい見送り',text:'「{name}さんなら、きっと大丈夫ですよ。」'},
   {who:'narrator',title:'保存会へ戻る',text:'透子は皆に丁寧に会釈し、旧灯台の保存会の仕事へ戻っていった。葵が続きを説明する。'},
   {who:'you',title:'一人で？',text:'「星灯があれば、俺が残響と戦えるのか？　……でも、相手がたくさんいたら、俺一人じゃ。」'},
   {who:'aoi',title:'灯火と灯す力',text:'「相談室の星灯は、持ち主が信頼した人の想いを『灯火（ともしび）』に変えます。想いを灯火に変えて、残響の中で力を貸せるようにすることを、私たちは『灯す（ともす）』と呼びます。」'},
   {who:'narrator',title:'廊下からの足音',text:'説明が終わるころ、階段の向こうで軽やかな足音と、運搬ケースが触れ合う音がした。'},
   {who:'akane',title:'市役所からの届け物',text:'「おはよう！　市役所の防災・避難支援担当、藤崎朱音です。調査用の観測器、届けに来たよ！　異変が起きたら、住民の避難は私に任せて。市役所との連絡も、このまま私が受け持つね！」'},
   {who:'narrator',title:'最初の仲間',text:'二人に礼を伝えたところで、入り口のベルが鳴った。'},
   {who:'momoka',title:'思いがけない来客',text:'「おはようございますっ！　商店街の桜井ももかです！　あなたが、やよいさんが言ってた新しい責任者さん？　よろしくね！」'},
   {who:'milku',title:'商店街の人たち',text:'「お邪魔します。商店街のカフェで働いている、白石みるくです。お店から、お茶をお持ちしました。……あら、もうお茶が出ていたんですね。」'},
   {who:'momoka',title:'最初の相談',text:'「ちょうどよかった！　商店街で変な時計の音がするんだって。昨日から、夕方になると何回も……。」'},
   {who:'narrator',title:'最初の判断',text:'調査の入り口を選ぼう。',choices:[['people','まず、商店街の人に話を聞く'],['place','現場の記録を見て、時計の音を確かめる']]},
   {who:'narrator',title:'小さな手がかり',text:'branch'},
   {who:'momoka',title:'一緒に、出かけよう',text:'「えへへ。さっそく最初のお仕事だね！　私も一緒に行っていい？」'},
   {who:'aoi',title:'聞き込みの準備',text:'「お店の方のお話と、残っている記録。両方を合わせれば、残響の位置を絞れます。まずは商店街へ行きましょう。」'},
   {who:'milku',title:'音の記憶',text:'「私にも手伝えることがあれば、言ってください。」'},
   {who:'aoi',title:'葵の申し出',text:'「……{name}さん。私は解析役のつもりでしたけど、現場に出る以上、私も力をお貸しします。いざというときに、見ているだけではいたくないので。」'},
   {who:'akane',title:'朱音の申し出',text:'「私も！　避難誘導だけじゃなくて、いざってときは前に出るよ。住民さんを守るのが、私の仕事だからね！」'},
   {who:'narrator',title:'信じられる仲間',text:'あなたは四人の申し出を受け止め、心から力を貸してほしいと思った。星灯は、その想いに応えるように明るさを増す。'},
   {who:'narrator',title:'はじめて灯る想い',text:'あなたが星灯を掲げると、ももか、みるく、葵、朱音の胸元に、小さな光が一つずつ灯った。色も温かさも、それぞれ違う。',light:[{id:'momoka',color:'#ff8fbf'},{id:'milku',color:'#d9b46c'},{id:'aoi',color:'#e6eeff'},{id:'akane',color:'#ffa040'}],cg:{src:'assets/ART_V2/cg/prologue_tomosu.webp?v=1',alt:'星灯を掲げると、ももかの胸元にピンクの灯火がともる'}},
   {who:'momoka',title:'ももかの灯火',text:'「わあ、ピンク色！　商店街のみんなを笑顔にしたいって思ったら、こんな光になったよ！」'},
   {who:'milku',title:'みるくの灯火',text:'「私のは、淹れたてのお茶みたいな温かい色……。不安な人に、ほっとしてほしい気持ちが、形になったんですね。」'},
   {who:'akane',title:'朱音の灯火',text:'「オレンジだ！　夕焼けの色。防災無線の、帰りのチャイムが鳴る時間の色だね。」'},
   {who:'aoi',title:'葵の灯火',text:'「……月白の光。私の灯火は、こんな色なんですね。」'},
   {who:'aoi',title:'みんなの灯火',text:'「灯火が安定しました。{name}さんの星灯がそばにあれば、私たちも残響の中で戦えます。現場では私が記録と解析をしますが、いざというときは、私の灯火も使ってくださいね。」'},
   {who:'narrator',title:'商店街へ',text:'葵、朱音、ももか、みるく、そして新しい責任者。音が鳴りはじめる夕方を待って、五人は商店街へ向かった。'},
   {who:'narrator',title:'物語の始まり',text:'何でもない一日のはずだった。でも、あなたたちはまだ知らない。宵星市の夕暮れに、いくつもの過去が眠っていることを。'},
   {who:'narrator',title:'はじめての依頼',text:'商店街の時計音――相談室に届いた最初の依頼を、確かめに行こう。'}
  ];
function openPrologue(){
 prologueLogOpen=false;clearTimeout(prologueAutoTimer);
 const saved=S.storyFlags?.prologue?null:S.prologueCheckpoint;
 const step=Number.isInteger(saved?.step)&&saved.step>=0&&saved.step<PROLOGUE.length?saved.step:0;
 storySession={step,choice:step&&['people','place'].includes(saved?.choice)?saved.choice:null};
 view='prologue';render();window.scrollTo(0,0);
}
function skipPrologue(){if(view==='prologue'&&storySession)finishPrologue()}
function prologueTap(event){if(!storySession||PROLOGUE[storySession.step]?.choices||event.target.closest('button,a,input,select,textarea,[role="button"]'))return;nextPrologue()}
function nextPrologue(){if(!storySession)return;storySession.step++;if(storySession.step>=PROLOGUE.length)return finishPrologue();render()}
function choosePrologue(choice){if(!storySession||!['people','place'].includes(choice)||!PROLOGUE[storySession.step]?.choices)return;storySession.choice=choice;nextPrologue()}
function leavePrologueToBattle(){
 if(view!=='prologue'||!storySession||S.storyFlags?.prologue)return;
 if(!S.storyFlags)S.storyFlags={};
 S.prologueCheckpoint={step:storySession.step,choice:storySession.choice};
 S.storyFlags.prologue_break=true;
 if(S.onboarding?.enabled&&S.onboarding.stage==='prologue'){S.onboarding.stage='q1';S.questGuideSeen=true;}
 if(!S.storyFlags.q1_lead){
  persist();
  questStoryFlow={type:'q1Lead',qid:'q1',storyId:'q1_lead'};
  openStory('q1_lead');
  return;
 }
 storySession=null;view='city';selectedQuestMapChapter=0;selectQuest('q1');window.scrollTo(0,0);
}
function finishPrologue(){prologueLogOpen=false;clearTimeout(prologueAutoTimer);if(!S.storyFlags)S.storyFlags={};const first=!S.storyFlags.prologue;S.storyFlags.prologue=true;delete S.prologueCheckpoint;if(first&&['people','place'].includes(storySession?.choice))S.chapterChoiceMemory.prologue=storySession.choice;if(first)S.gems+=150;if(S.onboarding?.enabled&&S.onboarding.stage==='prologue'){S.onboarding.stage='q1';S.questGuideSeen=true;}persist();storySession=null;view='story';citySheetQuest='';render();toast(first?'序章クリア：星晶石150（初回のみ）':'序章を再読しました');window.scrollTo(0,0)}
// Narrative-only portrait cast; not a recruitable heroine and never serialized.
// 立ち絵のない、声だけで登場する人物（名前は出すが立ち絵の枠は出さない）
const STORY_VOICE_ONLY=new Set(['kyoya','tsugumi','kotone_fan','anokata','toyo','okinu','sawa','yoichi_ko','kurimi','yado','mura_ko','hikari','yoiyami','isana','shiranami','shiranami_ko','sakuya_koe','shiori_koe','siena','luka','tsuki_kyaku','shion_koe','nadia','mob_marka','ibuki_koe','eleanor','gray','maggie','mob_elms','haruka_koe','tokoyo_koe','mob_yoiboshi','omen_kitsune','omen_okame','omen_kumadori','omen_agyo','omen_hannya']); // v0.65.1.0: 常夜は会話絵あり
// 宮園やよい（yayoi／yayoi_dark）と、やよいの燃えた思い出から生まれた若葉の残響（wakaba_zankyo）は物語専用。ガチャ・交流・編成には入れない。灯の色は淡い若葉色 #a8d8a8。
const STORY_ONLY_CAST=Object.freeze({kyoya:'東條 恭也',tsugumi:'天野 つぐみ',kotone_fan:'ファンの女の子',touko:'白鷺 透子',sakuya:'朔夜',ibuki:'イブキ',saya:'氷室 沙耶',natsume:'深川 なつめ',hotaru:'遠野 ほたる',aoi_dark:'瀬名 葵',yayoi:'宮園 やよい',yayoi_dark:'黒い灯のやよい',wakaba_zankyo:'若葉の残響',ruri:'久遠 ルリ',ichika:'甘利 いちか',minori:'桐生 みのり',sumire:'九条 すみれ',kirie:'御堂 キリエ',enju:'宵宮 槐',wakaba:'筒井 わかば',urara:'赤坂 うらら',iroha:'大森 いろは',tokoyo:'市守り・常夜',anokata:'？？？',sacchan:'さっちゃん',toyo:'湯守・とよ',okinu:'灯籠職人・おきぬ',kasumi_shion:'SHION∞',kirishima_haruka:'霧島 ハルカ',tsuzuri:'仕立て屋・綴',sawa:'織元・佐和',yoichi_ko:'夜市の子・みい',kurimi:'焼き栗屋のおかみ',yado:'雪待の宿のおかみ',mura_ko:'雪待の村の子',hikari:'白鷺 ひかり',yoiyami:'宵闇',isana:'渡瀬 いさな',shiranami:'白波町の人',shiranami_ko:'白波町の子',sakuya_koe:'朔夜の灯',shiori_koe:'女の人の声',siena:'宇佐美 シエナ',luka:'宇佐美 ルカ',meiling:'龍 美鈴',tsuki_kyaku:'月兎島の人',shion_koe:'シオンの灯',nadia:'ナディア',zahra:'ザフラ',mob_marka:'マルカの人',ibuki_koe:'イブキの灯',eleanor:'エレノア',gray:'マダム・グレイ',maggie:'マギー',mob_elms:'エルムズの人',haruka_koe:'ハルカの灯',tokoyo_koe:'常夜の声',mob_yoiboshi:'宵星の人たち',omen_kitsune:'狐の残響',omen_okame:'おかめの残響',omen_kumadori:'隈取の残響',omen_agyo:'阿形の残響',omen_hannya:'般若の残響'});
const TRUE_TOUKO_STORY_IDS=Object.freeze(['q52_pre','q52','q53_intro','q53_pre','chapter9_end','q58_intro','q58_pre','q58','q59_intro','q59_pre','q59','q60_intro','chapter12_end','chapter13_end','chapter15_open','q86_intro','q87_intro','q87','q88_intro','q88','q89_intro','q89_pre','q89','q90_intro','q90_pre','q90','q81_intro','q81_pre','q81','q82_intro','q82_pre','q82','q83_intro','q83_pre','q83','q84_intro','q84_pre','q84']); // v0.34.56.0: 朔夜・イブキにも会話用の立ち絵
const CHAPTER3_ONLY_VOICE=Object.freeze({ibuki:'売人イブキ'});
/* Ver.1.09.3: プロローグにも物語と同じログとオートを入れる（ボタン構成も物語にそろえる）。
   ログは表示専用（脚本・保存には触らない）。オートは読者設定（readerPrefs）を物語と共有し、
   選択肢の行と最後の行では送らない（物語の scheduleStoryAuto と同じ止まり方）。 */
let prologueLogOpen=false,prologueAutoTimer=0;
function togglePrologueLog(){prologueLogOpen=!prologueLogOpen;clearTimeout(prologueAutoTimer);render();if(prologueLogOpen)setTimeout(()=>{const b=document.getElementById('vn-log-body');if(b)b.scrollTop=b.scrollHeight},0);}
function togglePrologueAuto(){readerPrefs().auto=!readerPrefs().auto;clearTimeout(prologueAutoTimer);render();}
function prologueLogMarkup(upto){
 const rows=PROLOGUE.slice(0,upto+1).filter(l=>!l.choices&&(l.text||'')).map(l=>{
  let text=l.text;
  if(text==='branch')text=storySession?.choice==='people'?'商店街のお店に電話すると、「夕方になると、昔の時計が七回鳴る」と教えてくれた。通りの時計は何年も前に針が止まり、鐘も外されたままだという。':'相談室に届いた商店街の録音を確かめた。時計はもうないはずなのに、音声の最後に古いベルの音が一瞬だけ混じっていた。';
  const sp=l.who,n=sp==='narrator'?'':(PEOPLE[sp]?.name||(sp==='you'?playerDisplayName():STORY_ONLY_CAST[sp]||''));
  return `<div class="vn-log-row ${n?'':'is-narration'}">${n?`<b>${esc(n)}</b>`:''}<p>${esc(substitutePlayerName(text))}</p></div>`;
 }).join('');
 return `<div class="vn-log" role="dialog" aria-label="読み返しログ" onclick="if(event.target===this)togglePrologueLog()"><div class="vn-log-panel"><div class="vn-log-head"><b>ログ</b><button type="button" class="vn-tool" onclick="togglePrologueLog()">閉じる</button></div><div class="vn-log-body" id="vn-log-body">${rows}</div></div></div>`;
}
function schedulePrologueAuto(lineText){
 clearTimeout(prologueAutoTimer);
 if(view!=='prologue'||!storySession||prologueLogOpen||!readerPrefs().auto)return '';
 const i=storySession.step,sc=PROLOGUE[i];
 if(!sc||sc.choices||i>=PROLOGUE.length-1)return '';
 const base={slow:2600,normal:1700,fast:1000}[readerPrefs().speed]||1700;
 const per={slow:110,normal:75,fast:45}[readerPrefs().speed]||75;
 const wait=Math.min(9000,base+String(lineText||'').length*per);
 prologueAutoTimer=setTimeout(()=>{
  if(view!=='prologue'||!storySession||storySession.step!==i||!readerPrefs().auto||prologueLogOpen||dialog||document.body.classList.contains('dlg-ui-off'))return;
  nextPrologue();
  // ページ送りだけが進んだ場合（stepは据え置き）は、今見えているページでもう一度予約する
  if(view==='prologue'&&storySession&&storySession.step===i){
   const el=document.querySelector('.onb-prologue .story-line');
   schedulePrologueAuto(el?el.textContent:'');
  }
 },wait);
 return '';
}
function prologuePage(){
 if(!storySession)storySession={step:0,choice:null};
 const i=Math.min(PROLOGUE.length-1,storySession.step),sc=PROLOGUE[i],sp=sc.who;
 const who=PEOPLE[sp]?.name||(sp==='you'?playerDisplayName():STORY_ONLY_CAST[sp]||'ナレーション');
 let line=sc.text;
 if(line==='branch')line=storySession.choice==='people'?'商店街のお店に電話すると、「夕方になると、昔の時計が七回鳴る」と教えてくれた。通りの古い時計は、何年も前に針が止まり、鐘も外されたままだという。':'相談室に届いた商店街の録音を確かめた。鐘はもう外されているはずなのに、音声の最後に古いベルの音が一瞬だけ混じっていた。';
 let choices=sc.choices?`<div class="story-choices">${sc.choices.map(([id,label])=>`<button class="btn outline" onclick="choosePrologue('${id}')">${esc(label)}　↗</button>`).join('')}</div>`:`<button class="btn primary" onclick="nextPrologue()">${i===PROLOGUE.length-1?'序章を終える':'続きを読む　→'}</button>`;
 if(i===35&&!S.storyFlags?.prologue)choices+=`<button class="btn outline" onclick="leavePrologueToBattle()">最初の依頼へ進む（序章はあとで続きから）</button>`;
 // Only characters speaking on this line are visible; narrative / player lines are cast-free.
 const currentPortrait=PEOPLE[sp]||STORY_ONLY_CAST[sp]?sp:null;
 const prologueFaces=authoredStoryFaceState('prologue',PROLOGUE,i).faces;
 const cast=currentPortrait?`<figure class="onb-person speaking">${expressionPortraitMarkup(sp,prologueFaces[sp]||'normal','prologue',{wrapperClass:'onb-expression',alt:`${PEOPLE[sp]?.name||STORY_ONLY_CAST[sp]}の立ち絵`})}</figure>`:'';
 return `<div class="story-panel card onb-prologue vn-story" aria-label="序章の会話画面" onclick="prologueTap(event)">
 <div class="story-scene has-bg"><div class="story-bg" style="background-image:url('assets/ART_V2/backgrounds/bg_soudan_day.webp')" aria-hidden="true"></div><div class="story-skyline" style="pointer-events:none"></div><div class="onb-cast">${cast}</div>
 <div class="vn-toolbar"><span class="vn-location">東雲商店街 ／ 宵星相談室 · 午前</span><div class="vn-top-actions"><button type="button" class="vn-tool" onclick="togglePrologueLog()">ログ</button><button type="button" class="vn-tool ${readerPrefs().auto?'is-on':''}" aria-pressed="${readerPrefs().auto?'true':'false'}" onclick="togglePrologueAuto()">オート</button><button type="button" class="vn-tool" onclick="skipPrologue()">スキップ</button><button type="button" class="vn-tool" onclick="dialogueUiOff(event)">UIオフ</button></div></div>
 <div class="story-dialogue"><div class="vn-dialogue-head"><span class="vn-speaker">${sc.who==='narrator'?'':esc(who)}</span></div>
 <p class="story-line">${esc(substitutePlayerName(line))}</p>
 <div class="vn-dialogue-actions">${choices}</div></div>${prologueLogOpen?prologueLogMarkup(i):''}</div></div>${schedulePrologueAuto(substitutePlayerName(line))}`;
}

// Chapter 1 script is provisional and independent from owned units.
const CHAPTER_STORIES={...(typeof YAYOI_STORIES_V108319!=='undefined'?YAYOI_STORIES_V108319:{}),...CHAPTER2_STORIES,...CHAPTER2_LATE_STORIES,...CHAPTER3_STORIES,...CHAPTER3_LATE_STORIES,...CHAPTER4_STORIES,...CHAPTER5_STORIES,...STORY_REWRITE_V03416,...(typeof CHAPTER5_REWRITE_V0360!=='undefined'?CHAPTER5_REWRITE_V0360:{}),...(typeof CHAPTER6_STORIES!=='undefined'?CHAPTER6_STORIES:{}),...(typeof CHAPTER7_STORIES!=='undefined'?CHAPTER7_STORIES:{}),...(typeof CHAPTER8_STORIES!=='undefined'?CHAPTER8_STORIES:{}),...(typeof CHAPTER9_STORIES!=='undefined'?CHAPTER9_STORIES:{}),...(typeof CHAPTER10_STORIES!=='undefined'?CHAPTER10_STORIES:{}),...(typeof CHAPTER11_STORIES!=='undefined'?CHAPTER11_STORIES:{}),...(typeof CHAPTER12_STORIES!=='undefined'?CHAPTER12_STORIES:{}),...(typeof CHAPTER13_STORIES!=='undefined'?CHAPTER13_STORIES:{}),...(typeof CHAPTER14_STORIES!=='undefined'?CHAPTER14_STORIES:{}),...(typeof CHAPTER15_STORIES!=='undefined'?CHAPTER15_STORIES:{}),...(typeof CHAPTER16_STORIES!=='undefined'?CHAPTER16_STORIES:{}),...(typeof CHAPTER17_STORIES!=='undefined'?CHAPTER17_STORIES:{}),...(typeof CHAPTER18_STORIES!=='undefined'?CHAPTER18_STORIES:{}),...(typeof CHAPTER19_STORIES!=='undefined'?CHAPTER19_STORIES:{}),...(typeof CHAPTER20_STORIES!=='undefined'?CHAPTER20_STORIES:{}),...(typeof CHAPTER21_STORIES!=='undefined'?CHAPTER21_STORIES:{}),...(typeof CHAPTER22_STORIES!=='undefined'?CHAPTER22_STORIES:{}),...(typeof CHAPTER23_STORIES!=='undefined'?CHAPTER23_STORIES:{}),...(typeof CHAPTER24_STORIES!=='undefined'?CHAPTER24_STORIES:{}),...(typeof CHAPTER25_STORIES!=='undefined'?CHAPTER25_STORIES:{}),...(typeof CHAPTER26_STORIES!=='undefined'?CHAPTER26_STORIES:{}),...(typeof CHAPTER27_STORIES!=='undefined'?CHAPTER27_STORIES:{}),...(typeof CHAPTER28_STORIES!=='undefined'?CHAPTER28_STORIES:{}),...(typeof CHAPTER29_STORIES!=='undefined'?CHAPTER29_STORIES:{}),...(typeof CHAPTER30_STORIES!=='undefined'?CHAPTER30_STORIES:{}),...(typeof CHAPTER31_STORIES!=='undefined'?CHAPTER31_STORIES:{}),...(typeof CHAPTER32_STORIES!=='undefined'?CHAPTER32_STORIES:{}),...(typeof CHAPTER33_STORIES!=='undefined'?CHAPTER33_STORIES:{}),...(typeof CHAPTER34_STORIES!=='undefined'?CHAPTER34_STORIES:{}),...(typeof CHAPTER35_STORIES!=='undefined'?CHAPTER35_STORIES:{}),...(typeof CHAPTER36_STORIES!=='undefined'?CHAPTER36_STORIES:{}),...(typeof CHAPTER37_STORIES!=='undefined'?CHAPTER37_STORIES:{}),...(typeof CHAPTER38_STORIES!=='undefined'?CHAPTER38_STORIES:{}),...(typeof CHAPTER39_STORIES!=='undefined'?CHAPTER39_STORIES:{}),...(typeof CHAPTER40_STORIES!=='undefined'?CHAPTER40_STORIES:{}),...(typeof CHAPTER41_STORIES!=='undefined'?CHAPTER41_STORIES:{}),...(typeof CHAPTER42_STORIES!=='undefined'?CHAPTER42_STORIES:{}),...(typeof CHAPTER43_STORIES!=='undefined'?CHAPTER43_STORIES:{}),...(typeof CHAPTER44_STORIES!=='undefined'?CHAPTER44_STORIES:{}),...(typeof CHAPTER45_STORIES!=='undefined'?CHAPTER45_STORIES:{}),...(typeof CHAPTER46_STORIES!=='undefined'?CHAPTER46_STORIES:{}),...(typeof CHAPTER47_STORIES!=='undefined'?CHAPTER47_STORIES:{}),...(typeof CHAPTER48_STORIES!=='undefined'?CHAPTER48_STORIES:{}),...(typeof CHAPTER49_STORIES!=='undefined'?CHAPTER49_STORIES:{}),...(typeof CHAPTER50_STORIES!=='undefined'?CHAPTER50_STORIES:{}),...(typeof CHAPTER51_STORIES!=='undefined'?CHAPTER51_STORIES:{}),...(typeof CHAPTER52_STORIES!=='undefined'?CHAPTER52_STORIES:{}),...(typeof CHAPTER53_STORIES!=='undefined'?CHAPTER53_STORIES:{}),...(typeof CHAPTER54_STORIES!=='undefined'?CHAPTER54_STORIES:{}),...(typeof CHAPTER55_STORIES!=='undefined'?CHAPTER55_STORIES:{}),...(typeof CHAPTER56_STORIES!=='undefined'?CHAPTER56_STORIES:{}),...(typeof CHAPTER57_STORIES!=='undefined'?CHAPTER57_STORIES:{}),...(typeof CHAPTER58_STORIES!=='undefined'?CHAPTER58_STORIES:{}),...(typeof CHAPTER59_STORIES!=='undefined'?CHAPTER59_STORIES:{}),...(typeof CHAPTER60_STORIES!=='undefined'?CHAPTER60_STORIES:{}),...(typeof CHAPTER61_STORIES!=='undefined'?CHAPTER61_STORIES:{}),...(typeof CHAPTER62_STORIES!=='undefined'?CHAPTER62_STORIES:{}),...(typeof CHAPTER63_STORIES!=='undefined'?CHAPTER63_STORIES:{}),...(typeof CHAPTER64_STORIES!=='undefined'?CHAPTER64_STORIES:{}),...(typeof CHAPTER65_STORIES!=='undefined'?CHAPTER65_STORIES:{}),...(typeof CHAPTER66_STORIES!=='undefined'?CHAPTER66_STORIES:{}),...(typeof CHAPTER67_STORIES!=='undefined'?CHAPTER67_STORIES:{}),...(typeof CHAPTER68_STORIES!=='undefined'?CHAPTER68_STORIES:{}),...(typeof CHAPTER69_STORIES!=='undefined'?CHAPTER69_STORIES:{}),...(typeof CHAPTER70_STORIES!=='undefined'?CHAPTER70_STORIES:{}),...(typeof CHAPTER71_STORIES!=='undefined'?CHAPTER71_STORIES:{}),...(typeof CHAPTER72_STORIES!=='undefined'?CHAPTER72_STORIES:{}),...(typeof CHAPTER73_STORIES!=='undefined'?CHAPTER73_STORIES:{}),...(typeof CHAPTER74_STORIES!=='undefined'?CHAPTER74_STORIES:{}),...(typeof CHAPTER75_STORIES!=='undefined'?CHAPTER75_STORIES:{}),...(typeof CHAPTER76_STORIES!=='undefined'?CHAPTER76_STORIES:{}),...(typeof CHAPTER77_STORIES!=='undefined'?CHAPTER77_STORIES:{}),...(typeof CHAPTER78_STORIES!=='undefined'?CHAPTER78_STORIES:{}),...(typeof CHAPTER79_STORIES!=='undefined'?CHAPTER79_STORIES:{}),...(typeof CHAPTER80_STORIES!=='undefined'?CHAPTER80_STORIES:{}),...(typeof CHAPTER81_STORIES!=='undefined'?CHAPTER81_STORIES:{}),...(typeof CHAPTER82_STORIES!=='undefined'?CHAPTER82_STORIES:{}),...(typeof CHAPTER83_STORIES!=='undefined'?CHAPTER83_STORIES:{}),...(typeof CHAPTER84_STORIES!=='undefined'?CHAPTER84_STORIES:{}),...(typeof CHAPTER85_STORIES!=='undefined'?CHAPTER85_STORIES:{}),...(typeof CHAPTER86_STORIES!=='undefined'?CHAPTER86_STORIES:{}),...(typeof CHAPTER87_STORIES!=='undefined'?CHAPTER87_STORIES:{}),...(typeof CHAPTER88_STORIES!=='undefined'?CHAPTER88_STORIES:{}),...(typeof CHAPTER89_STORIES!=='undefined'?CHAPTER89_STORIES:{}),...(typeof CHAPTER90_STORIES!=='undefined'?CHAPTER90_STORIES:{}),...(typeof CHAPTER91_STORIES!=='undefined'?CHAPTER91_STORIES:{}),...(typeof CHAPTER92_STORIES!=='undefined'?CHAPTER92_STORIES:{}),...(typeof CHAPTER93_STORIES!=='undefined'?CHAPTER93_STORIES:{}),...(typeof CHAPTER94_STORIES!=='undefined'?CHAPTER94_STORIES:{}),...(typeof CHAPTER95_STORIES!=='undefined'?CHAPTER95_STORIES:{}),...(typeof CHAPTER96_STORIES!=='undefined'?CHAPTER96_STORIES:{}),...(typeof CHAPTER97_STORIES!=='undefined'?CHAPTER97_STORIES:{}),...(typeof CHAPTER98_STORIES!=='undefined'?CHAPTER98_STORIES:{}),...(typeof CHAPTER99_STORIES!=='undefined'?CHAPTER99_STORIES:{}),...(typeof CHAPTER100_STORIES!=='undefined'?CHAPTER100_STORIES:{}),...(typeof CHAPTER101_STORIES!=='undefined'?CHAPTER101_STORIES:{}),...(typeof CHAPTER102_STORIES!=='undefined'?CHAPTER102_STORIES:{}),...(typeof CHAPTER103_STORIES!=='undefined'?CHAPTER103_STORIES:{}),...(typeof CHAPTER104_STORIES!=='undefined'?CHAPTER104_STORIES:{}),...(typeof CHAPTER105_STORIES!=='undefined'?CHAPTER105_STORIES:{}),...(typeof CHAPTER106_STORIES!=='undefined'?CHAPTER106_STORIES:{}),...(typeof CHAPTER107_STORIES!=='undefined'?CHAPTER107_STORIES:{}),...(typeof CHAPTER108_STORIES!=='undefined'?CHAPTER108_STORIES:{}),...(typeof CHAPTER109_STORIES!=='undefined'?CHAPTER109_STORIES:{}),...(typeof CHAPTER110_STORIES!=='undefined'?CHAPTER110_STORIES:{}),...(typeof CHAPTER111_STORIES!=='undefined'?CHAPTER111_STORIES:{}),...(typeof CHAPTER112_STORIES!=='undefined'?CHAPTER112_STORIES:{}),...(typeof CHAPTER113_STORIES!=='undefined'?CHAPTER113_STORIES:{}),...(typeof CHAPTER114_STORIES!=='undefined'?CHAPTER114_STORIES:{}),...(typeof CHAPTER115_STORIES!=='undefined'?CHAPTER115_STORIES:{}),...(typeof CHAPTER116_STORIES!=='undefined'?CHAPTER116_STORIES:{}),...(typeof CHAPTER117_STORIES!=='undefined'?CHAPTER117_STORIES:{}),...(typeof CHAPTER118_STORIES!=='undefined'?CHAPTER118_STORIES:{}),...(typeof CHAPTER119_STORIES!=='undefined'?CHAPTER119_STORIES:{}),...(typeof CHAPTER120_STORIES!=='undefined'?CHAPTER120_STORIES:{}),...(typeof CHAPTER121_STORIES!=='undefined'?CHAPTER121_STORIES:{}),...(typeof CHAPTER122_STORIES!=='undefined'?CHAPTER122_STORIES:{}),...(typeof CHAPTER123_STORIES!=='undefined'?CHAPTER123_STORIES:{}),...(typeof CHAPTER124_STORIES!=='undefined'?CHAPTER124_STORIES:{}),...(typeof CHAPTER125_STORIES!=='undefined'?CHAPTER125_STORIES:{}),...(typeof CHAPTER126_STORIES!=='undefined'?CHAPTER126_STORIES:{}),...(typeof CHAPTER127_STORIES!=='undefined'?CHAPTER127_STORIES:{}),...(typeof CHAPTER128_STORIES!=='undefined'?CHAPTER128_STORIES:{}),...(typeof CHAPTER129_STORIES!=='undefined'?CHAPTER129_STORIES:{}),...(typeof CHAPTER130_STORIES!=='undefined'?CHAPTER130_STORIES:{}),...(typeof CHAPTER131_STORIES!=='undefined'?CHAPTER131_STORIES:{}),...(typeof CHAPTER132_STORIES!=='undefined'?CHAPTER132_STORIES:{}),...(typeof CHAPTER133_STORIES!=='undefined'?CHAPTER133_STORIES:{}),...(typeof CHAPTER134_STORIES!=='undefined'?CHAPTER134_STORIES:{}),...(typeof CHAPTER135_STORIES!=='undefined'?CHAPTER135_STORIES:{}),...(typeof CHAPTER136_STORIES!=='undefined'?CHAPTER136_STORIES:{}),...(typeof CHAPTER137_STORIES!=='undefined'?CHAPTER137_STORIES:{}),...(typeof CHAPTER138_STORIES!=='undefined'?CHAPTER138_STORIES:{}),...(typeof CHAPTER139_STORIES!=='undefined'?CHAPTER139_STORIES:{}),...(typeof CHAPTER140_STORIES!=='undefined'?CHAPTER140_STORIES:{}),...(typeof CHAPTER141_STORIES!=='undefined'?CHAPTER141_STORIES:{}),...(typeof CHAPTER142_STORIES!=='undefined'?CHAPTER142_STORIES:{}),...(typeof CHAPTER143_STORIES!=='undefined'?CHAPTER143_STORIES:{}),...(typeof CHAPTER144_STORIES!=='undefined'?CHAPTER144_STORIES:{}),...(typeof CHAPTER145_STORIES!=='undefined'?CHAPTER145_STORIES:{}),...(typeof CHAPTER146_STORIES!=='undefined'?CHAPTER146_STORIES:{}),...(typeof CHAPTER147_STORIES!=='undefined'?CHAPTER147_STORIES:{}),...(typeof CHAPTER148_STORIES!=='undefined'?CHAPTER148_STORIES:{}),...(typeof CHAPTER149_STORIES!=='undefined'?CHAPTER149_STORIES:{}),...(typeof CHAPTER150_STORIES!=='undefined'?CHAPTER150_STORIES:{}),...(typeof CHAPTER151_STORIES!=='undefined'?CHAPTER151_STORIES:{}),...(typeof CHAPTER152_STORIES!=='undefined'?CHAPTER152_STORIES:{}),...(typeof CHAPTER153_STORIES!=='undefined'?CHAPTER153_STORIES:{}),...(typeof CHAPTER154_STORIES!=='undefined'?CHAPTER154_STORIES:{}),...(typeof CHAPTER155_STORIES!=='undefined'?CHAPTER155_STORIES:{}),...(typeof CHAPTER156_STORIES!=='undefined'?CHAPTER156_STORIES:{}),...(typeof CHAPTER157_STORIES!=='undefined'?CHAPTER157_STORIES:{}),
  q7_lead:{title:"消えた姉の部屋・導入",place:"神楽坂家・旧住宅区",requires:[],lines:[
   {"who":"narrator","text":"旧住宅区の坂道。古い家並みのあいだに、神楽坂家の門がある。"},
   {"who":"narrator","text":"門の前で、一人の女性が待っていた。分厚いノートを二冊、胸に抱えている。"},
   {"who":"tsubaki","text":"「宵星相談室の方ね。神楽坂椿です。連絡したのは私。……楓と二人で、宵星大学で街の古い伝承を研究してるの。旧参道に残る紋様とかね。」"},
   {"who":"you","text":"「お姉さんのことで相談があると聞いています。」"},
   {"who":"tsubaki","text":"「楓。双子の姉よ。三か月前、自分の部屋からいなくなった。届けも出したけど、手がかりはひとつも出てこなかった。」"},
   {"who":"aoi","text":"「この家の周辺で、個人の星灯に近い波形が観測されています。だから私たちが来ました。」"},
   {"who":"tsubaki","text":"「……星灯。やっぱり、普通の失踪じゃないのね。」"},
   {"who":"narrator","text":"椿は門を開け、二階を見上げた。一番奥の部屋だけ、カーテンが閉じたままだ。"},
   {"who":"tsubaki","text":"「夜になると、姉の部屋から声がするの。楓の声に、そっくりな。」"},
   {"who":"reina","text":"「その声を聞いたのは、椿さんだけですか？」"},
   {"who":"tsubaki","text":"「ええ。だから、私がおかしくなったのかと思った。でも、ノートに書いた時刻と星灯の記録が同じなら――」"},
   {"who":"you","text":"「確かめよう。椿の記録も、部屋も、一緒に。」"},
   {"who":"tsubaki","text":"「お願い。部屋は私が案内する。……何も片づけてないの。三か月、ずっと。」"},
   {"who":"narrator","text":"階段を上がるたび、古い床板が鳴った。楓の部屋の扉の前で、椿は一度だけ深く息を吸った。"}]},
  q8_lead:{title:"仮面の夜会・導入",place:"宵星市・夜会場",requires:[],lines:[
   {"who":"narrator","text":"港通りの外れ、看板のないビル。差出人のない招待状に書かれた住所は、ここを指していた。"},
   {"who":"reina","text":"「招待状の封蝋、椿さんのノートにあった紋様と似ています。偶然とは思えません。」"},
   {"who":"aoi","text":"「会場の中から、複数の星灯の反応があります。……契約者が何人も集まっているのかもしれません。」"},
   {"who":"you","text":"「全員が敵とは限らない。まずは様子を見よう。」"},
   {"who":"narrator","text":"受付で手渡された仮面をつけてホールに入ると、同じように顔を隠した人々が、グラスを手に談笑していた。"},
   {"who":"momoka","text":"「なんか、映画みたい。……みんな顔が見えないって、ちょっと怖いね。」"},
   {"who":"narrator","text":"ホールの中央を、白い獣の面をつけた男が横切っていった。その後ろを、仮面をつけた三人の少女が、一歩も遅れずについていく。"},
   {"who":"momoka","text":"「……あの人、女の子を三人も連れてる。」"},
   {"who":"aoi","text":"「{name}さん。……あの人の星灯、反応が四つ重なっています。あの子たちの灯が、全部あの人の星灯につながっているみたいです。」"},
   {"who":"narrator","text":"すれ違いざま、男の面がわずかにこちらを向いた。言葉はなかった。男が人波に紛れると、三人の少女も影のようにその後へ消えた。"},
   {"who":"narrator","text":"人波の向こうで、一人の女性がこちらを見て、ゆっくりとグラスを掲げた。黒いドレスに、銀縁の仮面。"},
   {"who":"erika","text":"「ようこそ、宵星相談室の皆さん。招待状、ちゃんと届いたみたいね。城ヶ崎エリカよ。ルミエールという店をやっているわ。」"},
   {"who":"you","text":"「あなたが差出人か。」"},
   {"who":"erika","text":"「さあ、どうかしら。私はこの夜会に、いくらか貸しがあるだけよ。」"},
   {"who":"reina","text":"「なぜ私たちを呼んだんですか。」"},
   {"who":"erika","text":"「今夜ここで『黒い星灯』の話が出るかもしれないから。それを聞いて、あなたたちがどう動くのか、見てみたかったの。」"},
   {"who":"narrator","text":"エリカは仮面の奥で笑い、人波の中へ消えた。直後、ホールの照明が一瞬だけ揺らいだ。"},
   {"who":"aoi","text":"「監視装置の反応が……今、止まりました。」"}]},
  q9_lead:{title:"二人目の契約者・導入",place:"宵星港・倉庫街",requires:[],lines:[
   {"who":"narrator","text":"エリカの名刺の裏には、数字と記号が並んでいた。玲奈が一晩かけて読み解いた先は、宵星港の倉庫街だった。"},
   {"who":"reina","text":"「倉庫の番号と、満潮の時刻です。今夜、ここで何かが起きます。」"},
   {"who":"akane","text":"「この辺りは夜になると誰もいなくなるの。見回りは私がするね。倉庫の扉には勝手に触らないで！」"},
   {"who":"aoi","text":"「星灯の反応……擬似体とは違います。細くて、まっすぐな波形。契約者本人の反応に近いです。」"},
   {"who":"you","text":"「夜会にいた誰かか？」"},
   {"who":"aoi","text":"「分かりません。ただ、その人は、私たちより先にここへ来ています。」"},
   {"who":"narrator","text":"封鎖されているはずの倉庫の扉が、わずかに開いていた。中から、金属が擦れる音が聞こえる。"},
   {"who":"narrator","text":"隙間から覗くと、黒とピンクのフリル衣装の人物が背を向けて立っていた。顔の下半分を、黒いマスクが覆っている。"},
   {"who":"masked","text":"「……来ると思っていたわ。夜会で、あれだけ目立っていたもの。」"},
   {"who":"you","text":"「君も、夜会にいたのか。」"},
   {"who":"masked","text":"「邪魔をしないで。ここに残っているものを確かめたら、すぐに消えるから。」"},
   {"who":"narrator","text":"その言葉が終わらないうちに、倉庫の奥で黒い波形が膨らんだ。"},
   {"who":"aoi","text":"「擬似体です！ ……でも、この人を狙っているんじゃない。この場所そのものに、何かが仕掛けられています。」"}]},
  q10_lead:{title:"八年前の記録・導入",place:"市役所・地下書庫",requires:[],lines:[
   {"who":"narrator","text":"市役所の地下。古い紙の匂いがする階段の先に、ふだんは鍵のかかった書庫がある。"},
   {"who":"fumika","text":"「八年前の旧灯台事件の記録は、ここに保管してあります。……私が図書館へ移る前、市役所の記録係にいたころ、最初に整理を任された書類でした。」"},
   {"who":"you","text":"「文香さんが？」"},
   {"who":"fumika","text":"「ええ。当時は、ただの行方不明として処理されました。でも、どうしても納得できなくて。……ゆめさんのお名前を記録で見つけたとき、本当は手が震えていたんです。」"},
   {"who":"narrator","text":"文香の後ろで、ゆめが階段の途中に立ち止まっていた。"},
   {"who":"yume","text":"「……ここに、私のことが書いてあるんですよね。」"},
   {"who":"you","text":"「無理に来なくてもよかったんだ。」"},
   {"who":"yume","text":"「いいえ。私が覚えていることと、記録に残っていることを比べたら、楓さんの手がかりになるかもしれないから。」"},
   {"who":"yume","text":"「それに……この八年に何があったのか、私も知りたいんです。」"},
   {"who":"aoi","text":"「書庫の奥から、擬似体の反応があります。資料を守りながら進みましょう。」"},
   {"who":"fumika","text":"「書類に触れる前に、私に声をかけてください。順番を崩すと、元に戻すのが大変なので。」"},
   {"who":"narrator","text":"文香は、朱音が市役所で借りてきた鍵束から一本を選び、重い扉を押し開けた。冷えた空気の奥で、何かが紙をめくる音がした。"}]},
  q11_lead:{title:"黒い星灯・導入",place:"埋立地・旧発電所",requires:[],lines:[
   {"who":"narrator","text":"埋立地の外れ。止まったままの煙突の下に、旧発電所の建物が黒く沈んでいる。"},
   {"who":"fumika","text":"「地下書庫の記録にあった紋様と同じものが、ここの稼働記録にも残っていました。」"},
   {"who":"aoi","text":"「黒い星灯の反応です。強さは、夜会のときとは比べものになりません。」"},
   {"who":"akane","text":"「中は床が抜けてるところもあるみたい。入れる場所は私が先に確かめるね！」"},
   {"who":"narrator","text":"正門の錠は、すでに壊されていた。真新しい傷だった。"},
   {"who":"reina","text":"「誰かが先に入っています。」"},
   {"who":"narrator","text":"制御室へ続く通路で、黒いフリルの裾を揺らした背中が振り返った。港で会った黒いマスクの人物――紫藤カナメだった。"},
   {"who":"kaname","text":"「……また、あなたたち。どうしてここが分かったの。」"},
   {"who":"you","text":"「同じものを追っているからだ。黒い星灯を。」"},
   {"who":"kaname","text":"「私は八年、一人で追ってきた。今さら誰かと組むつもりはないわ。」"},
   {"who":"aoi","text":"「でも、この先の擬似体は黒い星灯に直接操られています。一人では危険です。」"},
   {"who":"narrator","text":"カナメは何か言いかけて、口を閉じた。通路の奥で、計器の針が一斉に振り切れる。"},
   {"who":"kaname","text":"「……今夜だけよ。終わったら、それぞれの道に戻る。それでいいわね。」"},
   {"who":"you","text":"「ああ。今夜だけでいい。」"}]},
  q12_lead:{title:"残響の檻・導入",place:"旧灯台・地下",requires:[],lines:[
   {"who":"narrator","text":"旧灯台の地下へ続く階段は、思っていたよりずっと深かった。壁の明かりが、数段先で闇に吸い込まれていく。"},
   {"who":"tsubaki","text":"「この下に、お姉ちゃんがいるのね。」"},
   {"who":"you","text":"「椿、本当についてくるのか。」"},
   {"who":"tsubaki","text":"「姉の声が分かるのは、私だけよ。……ずっと待っていたけど、今日だけは待っていられない。」"},
   {"who":"aoi","text":"「楓さんの反応は微弱ですが、確かにあります。椿さんの声が届けば、檻の内側から道が見つかるかもしれません。」"},
   {"who":"aoi","text":"「{name}さん。今夜も、強く灯すときは私からにしてください。」"},
   {"who":"you","text":"「灯台のときも、そう言ってたな。」"},
   {"who":"aoi","text":"「解析は、一番近くで見るのがいちばん正確なので。……それだけです。」"},
   {"who":"reina","text":"「戦いになったら、椿さんは必ず後ろに。それだけは約束してください。」"},
   {"who":"tsubaki","text":"「約束する。」"},
   {"who":"noel","text":"「私も行きます。ゆめさんには、相談室で待っていてもらいました。……それに、なぜか、この下のことが気になるんです。」"},
   {"who":"narrator","text":"階段を下りきった先に、黒い光の膜が揺れていた。その前に、一人の女性が立っている。"},
   {"who":"sakuya","text":"「ここまで来たのね、相談室。でも、この檻は私の星灯でしか開かないわ。」"},
   {"who":"you","text":"「朔夜。楓を返してもらう。」"},
   {"who":"sakuya","text":"「返す？ この子は自分から、昔の記録に手を伸ばしたのよ。触れてはいけないものに。」"},
   {"who":"narrator","text":"背後の階段を、駆け下りてくる足音がした。息を切らしたカナメが、闇の中で黒い刃を抜く。"},
   {"who":"kaname","text":"「……やっと会えたわね、朔夜。八年分、返してもらうわよ。」"}]},
  q1_lead:{title:'商店街の時計音・導入',place:'東雲商店街',requires:[],lines:[
   {who:'narrator',text:'夕暮れの東雲商店街。いつもなら買い物客が立ち話をする時間だが、鐘の音を警戒して足早に帰る人が増えていた。'},
   {who:'akane',text:'「人通り、いつもの半分もないね……。八百屋さんも、もうシャッターを半分下ろしてる。」'},
   {who:'narrator',text:'通りの一角に、シャッターの下りた時計店がある。ももかは、その前でふいに足を止めた。'},
   {who:'momoka',text:'「あ……この時計店、まだそのままなんだ。」'},
   {who:'you',text:'「知っている店なのか？」'},
   {who:'momoka',text:'「えへへ。うん、ちょっとね。……それより、早くみんなのお話を聞こう！」'},
   {who:'milku',text:'「……ももかさん？」'},
   {who:'momoka',text:'「だいじょうぶ！　ほら、行こ！」'},
   {who:'momoka',chapterEcho:'prologue_momoka'},
   {who:'aoi',text:'「そうですね。先に決めつけず、集まった記録とお話を比べてみましょう。」'},
   {who:'aoi',title:'契約者',text:'「{name}さん、出発前に一つだけ。星灯を預かった{name}さんは、星灯と結ばれた『契約者』です。契約者は、一人でも残響の中で戦えます。」'},
   {who:'aoi',title:'灯火で戦う仲間',text:'「私たちは、{name}さんの星灯が灯してくれた灯火で戦う仲間です。だから、戦うときは{name}さんのそばを離れないでくださいね。」'},
   {who:'you',title:'責任重大',text:'「……責任重大だな。」'},
   {who:'aoi',title:'灯す',text:'「戦いの最中も、{name}さんが強く想えば、灯火はもう一段明るくなります。それが『灯す』です。灯せるのは、みんなの番がひと回りするごとに一度だけ。ここぞというときに使ってください。」'},
   {who:'aoi',title:'灯火の色',text:'「それから、灯火の色は人それぞれです。残響にも苦手な色があって、戦ううちに見えてきます。苦手な色で攻めると、残響の形がほころびますよ。」'},
   {who:'momoka',title:'ピンク',text:'「色で戦うの！？　ピンクが苦手な残響だといいなあ。」'},
   {who:'narrator',text:'ももかはいつもの笑顔で先を歩き出す。あなたたちも、最初の聞き込みへ向かった。'}
  ]},
  q4_lead:{title:'誰もいない教室の黒板・導入',place:'旧宵星第二小学校',requires:[],lines:[
   {who:'narrator',text:'夜の旧宵星第二小学校。校舎の窓には明かりがなく、廊下には自分たちの足音ばかりが響いている。'},
   {who:'narrator',title:'案内役',text:'校門で待っていたのは、篠原千夏。この学校の卒業生で、街の外部協力者として、古い場所の案内を引き受けてくれている。黒板の異変を聞いて、駆けつけてくれたのだ。'},
   {who:'chinatsu',text:'「ここ、昔は走ると先生に叱られたんだよ。……今なら、誰も怒らないね。」'},
   {who:'you',text:'「静かすぎるな。」'},
   {who:'chinatsu',text:'「うん。学校って、こんなに広かったっけ。」'},
   {who:'narrator',text:'朱音は校舎の入口から廊下の先までを確かめ、通れる場所と危ない場所を分けてから、みんなを招き入れた。'},
   {who:'reina',text:'「ありがとうございます。確認できた場所から記録を取ります。」'},
   {who:'narrator',text:'教室の扉の向こうには、机が整然と並んでいた。誰もいない。それなのに、黒板の前にだけ、さっきまで誰かが立っていたような気がした。'},
   {who:'aoi',text:'「黒板に文字が現れるという報告はあります。でも、誰が何のために残したのかは、まだ分かりません。」'},
   {who:'chinatsu',text:'「……そっか。昔を知ってるからって、今のここが分かるわけじゃないよね。」'},
   {who:'you',text:'「一緒に確かめよう。」'},
   {who:'chinatsu',text:'「うん。まずはちゃんと調べよっか。……責任者くん、足元には気をつけてね。」'},
   {who:'chinatsu',text:'「それと……もし中で何か出てきたら、わたしも手伝いたいな。案内だけじゃなくて。」'},
   {who:'narrator',title:'千夏の灯火',text:'千夏の申し出にうなずいて、あなたは星灯をかざした。千夏の胸元に、校庭の芝生みたいな、やわらかな緑の光が灯る。',light:[{id:'chinatsu',color:'#7fd07a'}]},
   {who:'chinatsu',text:'「わあ……あったかい。小学生のころの、休み時間の色だ。」'}
  ]},
  q5_lead:{title:'止まった観覧車・導入',place:'宵星臨海公園',requires:[],lines:[
   {who:'narrator',text:'夜の宵星臨海公園。閉園した遊園地の入口には、かつて客の列を区切っていた柵が残っていた。'},
   {who:'narrator',text:'風に揺れる案内板の向こうで、観覧車だけに灯りがともっている。ゴンドラは一つも動いていない。'},
   {who:'momoka',text:'「ここ、昔はきっとにぎやかだったんだよね。……今は、風の音しか聞こえない。」'},
   {who:'aoi',text:'「旧校舎で見つかった時刻が、この観覧車を指していました。でも、明かりがつく理由まではまだ分かりません。」'},
   {who:'narrator',text:'朱音は先に園内を回り、使われていない設備の周りに柵の紐を張ってから、入口へ戻ってきた。'},
   {who:'you',text:'「まずは調べられる場所から確かめよう。」'},
   {who:'narrator',text:'人が並んでいた通路は空いたままなのに、頭上では光だけが夜を照らしていた。'}]},
  q1_ready:{title:'商店街の時計音・出撃前',place:'東雲商店街',requires:[],lines:[
   {who:'aoi',text:'「時計に残された未練は、ほどけました。でも、星灯の反応がまだ消えていません。」'},
   {who:'akane',text:'「みんな、下がって！ 何かが出てくる！」'},
   {who:'narrator',text:'静まった鐘の余韻から、黒い影がゆっくりと形を成した。'}]},
  q6_ready:{title:'宵の星灯台・出撃前',place:'宵星港・旧灯台',requires:[],lines:[
   {who:'narrator',text:'灯台の奥で、残響が大きな輪郭を取り始めていた。観測器の表示は落ち着かず、足元を伝う振動が少しずつ強くなる。'},
   {who:'narrator',text:'朱音は港への立入制限の札と、戻るときの通路をもう一度確かめてから、持ち場へ戻っていった。'},
   {who:'reina',text:'「調査記録は私が保持します。朱音さん、通れる場所が変わったら、すぐに共有してください。」'},
   {who:'akane',text:'「うん！　玲奈も、危ないと思ったら無理しないでね。」'},
   {who:'aoi',text:'「反応が強すぎます。今までと同じようには抑えられないかもしれません。」'},
   {who:'aoi',text:'「{name}さん。もし強く灯す必要があるときは……私からにしてください。解析のために、一番近くで灯火を見ておきたいので。」'},
   {who:'you',text:'「分かった。戻る道は確保したまま、みんなで食い止めよう。」'}]},
  q2_lead:{title:'閉店したカフェの灯り・導入',place:'西通り・旧喫茶街',requires:[],lines:[
   {who:'narrator',text:'西通り・旧喫茶街。夕暮れが近づくにつれ、営業中の店々に明かりがともり始めた。'},
   {who:'narrator',text:'その通りで、閉店した一軒のカフェの窓にだけ、薄い橙色の光が浮かんでいる。ガラスの向こうに人影はない。'},
   {who:'you',text:'「明かりは見えるのに、人の気配がないな。」'},
   {who:'aoi',text:'「現在は営業していないお店です。照明設備の問題なのか、それとも残響なのか……記録と証言を確かめましょう。」'},
   {who:'narrator',text:'みるくが、ふと襟元を整えた。お客を迎える前に、いつもしているような仕草だった。'},
   {who:'you',text:'「みるく？」'},
   {who:'milku',text:'「……あ、すみません。灯りを見たら、つい。お客さまをお迎えする前の癖なんです。」'},
   {who:'akane',text:'「この通り、市役所の帰りによく寄り道したんだ。……閉まってるお店、増えちゃったなあ。」'},
   {who:'milku',text:'「はい。お話を聞く方が安心できるように、私もお手伝いしますね。」'},
   {who:'milku',chapterEcho:'prologue_milku'},
   {who:'narrator',text:'みるくはいつもと同じように微笑んだ。だが、笑い終えるまでに、ほんの少し間があった。'}
  ]},
  q2:{title:'閉店したカフェの灯り・後日談',place:'西通り・旧喫茶街',requires:['q2'],lines:[
   {who:'narrator',text:'窓に浮かんでいた橙色の灯りが、ふっと消えた。閉店したカフェの中に、テーブルが一つだけ、きれいに整えられたまま残っている。'},
   {who:'aoi',text:'「反応、消えました。残っていたのは、最後のお客さまを待っていた想いでした。」'},
   {who:'milku',text:'「……待っていたんですね。お店を閉めたあとも、ずっと。」'},
   {who:'narrator',text:'みるくは窓ガラスにそっと手を当て、お客を見送るときのように、小さく頭を下げた。'},
   {who:'you',text:'「みるくの店でも、こうやって灯りをつけるのか？」'},
   {who:'milku',text:'「はい。お店の灯りって、『お待ちしています』っていう合図なんです。……だから、消えるところを見ると、少しさみしくて。」'},
   {who:'aoi',title:'二本の波',text:'「……{name}さん、これを見てください。」',cue:{target:'aoi', face:'normal'}},
   {who:'narrator',text:'葵の観測器に、波形が二本重なって映っていた。店に残っていた想いの波と、それを途中から押し上げる、鋭いもう一本の波。'},
   {who:'aoi',text:'「この残響は、自然に強まったのではありません。外から誰かが、力を足しています。……『増幅』されているんです。」'},
   {who:'akane',text:'「誰かがわざと強くしてるってこと？　何のために……。」'},
   {who:'aoi',text:'「まだ分かりません。時計店の記録も、もう一度見直します。続きは相談室で、記録を並べて確かめましょう。」'},
   {who:'narrator',text:'消えた窓の向こうで、整えられた席だけが、夕闇に沈んでいった。'}
  ]},
  walk_shinonome:{title:'街歩き・商店街「全力と花言葉」',place:'東雲商店街・花屋の前',requires:[],lines:[
   {who:'narrator',text:'非番の午後、東雲商店街を歩いていると、パティスリー桃瀬の前に小さな人だかりができていた。'},
   {who:'kirari',text:'「全力でいきます！　商店街振興会のPR大使、日向きらりです！　……あれっ、名刺、裏返しでした！」'},
   {who:'koyori',text:'「きらりちゃん、それ今日三回目～。」'},
   {who:'maron',text:'「ゆっくりでいいよ～、きらりちゃん。名刺はこっち向き。……あ、相談室の人だ。花屋の栗原まろんです。」'},
   {who:'maron',text:'「時計の音が止んでから、商店街に花を買いに来る人が増えたの。はい、これ。この花の言葉はね……『新しい出会い』。」'},
   {who:'hiyori',text:'「まろんは、いつも人に合う花を当てるのよ。……私には、まだ教えてくれないけど。」'},
   {who:'maron',text:'「ひよりさんのは、もうちょっと秘密～。」'},
   {who:'kirari',text:'「責任者さん！　今度の商店街のお祭り、相談室もぜひ！　全力で盛り上げますから！」'},
   {who:'narrator',text:'手の中の花が、星灯と同じくらい、ほんのり温かく感じた。'}
  ]},
  walk_oldcafe:{title:'街歩き・旧喫茶街「漆黒の館へようこそ」',place:'西通り・旧喫茶街／黒薔薇館とネイルサロンの通り',requires:[],lines:[
   {who:'narrator',text:'翠月で茶を一杯もらった帰り道。向かいのゴスロリ服店の前で、小さな声が聞こえた。'},
   {who:'lilith',text:'「ふふ……運命に導かれし者よ、漆黒の館へようこそ……！　……あ、お客さんじゃなかった。」'},
   {who:'ageha',text:'「リリス、外で練習するから通行人が固まるのよ。まずは普通に『こんにちは』でしょ。」'},
   {who:'narrator',text:'隣のネイルサロンの夜野あげはが、黒薔薇館の姫宮リリスの肩を軽くたたいた。'},
   {who:'cocoa',text:'「あー、また始まった。あげはさん、リリスにだけは甘いんだよね。」'},
   {who:'ageha',text:'「甘くない。手がかかる子を見ると、放っておけないだけ。……昔、ネイルを教えてた子もそうだった。今はどこで何してるんだか。」'},
   {who:'ageha',text:'「で、あんたが例の相談室の人？　……ふーん。顔が読めない。面白いじゃない。」'},
   {who:'lilith',text:'「あ、あの……こんにちは。……言えた。あげは姉さま、言えたよ！」'},
   {who:'suiran',text:'「あら、上出来ね。次は館の中で言えるといいわね。」'},
   {who:'narrator',text:'旧喫茶街の通りに、少しだけにぎやかな声が増えた。'}
  ]},
  walk_station:{title:'街歩き・駅前「駅ビルの昼休み」',place:'東雲駅前／駅ビル・ホテル・地下ライブハウス',requires:[],lines:[
   {who:'riko',text:'「結衣！　この人が例の相談室の人？　ね、聞きたいことがいっぱいあるんだけど！　あ、宮下莉子。上の服屋で働いてるの！」'},
   {who:'yui',text:'「莉子、ここ書店だから。声量は半分でお願いします。」'},
   {who:'jun',text:'「この二人、いつもこんな調子。……ついでだ、向かいのホテルにも寄ってくか。」'},
   {who:'koharu',text:'「本日もようこそ。……あ、お泊まりの方ではありませんね。フロントの水瀬小春です。どうぞご無理なさらず。」'},
   {who:'jun',text:'「小春は仕事はきっちりしてるんだけどな。さっき裏口を探して、反対側にいたぞ。」'},
   {who:'koharu',text:'「あの、その件はどうか内密にお願いします。」'},
   {who:'narrator',text:'地下へ続く階段から、楽器の音が響いてきた。ライブハウスの前で、二人の女性が言い合っている。'},
   {who:'luna',text:'「黒羽ルナ。ここで歌ってる。……ミオ、隠れてないで挨拶。いとこたちには、あんなにしゃべるくせに。」'},
   {who:'mio',text:'「あ、藍沢ミオです……。ルナの曲、いつも配信で紹介してて……。」'},
   {who:'narrator',text:'人気のゲーム配信者だというミオは、最後まであなたと目を合わせられなかった。駅前の昼休みは、にぎやかに過ぎていった。'}
  ]},
  walk_office:{title:'街歩き・相談室「写していい人だけ」',place:'宵星相談室',requires:[],lines:[
   {who:'narrator',text:'夕方の相談室。小型カメラを抱えた大学生が、息を弾ませて入ってきた。'},
   {who:'shizuku',text:'「失礼します！　相馬しずくです。これ、旧校舎の外から撮った映像です。写していい人だけ、確認してあります。」'},
   {who:'you',text:'「まず、安全な場所で撮ったものか、確認してもいいか？」'},
   {who:'shizuku',text:'「はい！　危険な場所には入らないようにしてます。……でも、一つだけ気になるものが写ってて。」'},
   {who:'narrator',text:'映像の隅、旧校舎の屋上に、白い髪の影がほんの一瞬だけ映っていた。'},
   {who:'shino',text:'「七件目の目撃……いや、八件目か。いいカメラ持ってるじゃん。」'},
   {who:'makoto',text:'「シノ、勝手に覗かない。……相馬さん、この映像は記録として預かるわ。写った人の許可の確認は、あなたのやり方を続けて。」'},
   {who:'shizuku',text:'「はい！　撮っていい人だけ撮る。それが私の決まりですから。」'},
   {who:'narrator',text:'相談室の机に、また一つ、街の記録が増えた。'}
  ]},
  walk_seaside:{title:'街歩き・海辺「旅の一座とかき氷」',place:'宵星臨海公園・海辺のカフェ',requires:[],lines:[
   {who:'narrator',text:'臨海公園の巡回の帰り、汐に誘われて海辺のカフェに寄った。'},
   {who:'marin',text:'「お、汐の知り合い？　あたし金城マリン。この店の店長やってるよ！」'},
   {who:'shio',text:'「マリンさんは、私が選手だったころから、ずっと応援してくれてたんです！」'},
   {who:'marin',text:'「そそ。頑張り屋の常連には甘くしちゃうんだよね。はい、かき氷。相談室のぶんもね。」'},
   {who:'narrator',text:'窓際の席で、鈴のついた衣装の踊り子が、エナと話し込んでいた。'},
   {who:'mai',text:'「やあ！　旅の一座の舞よ。名字？　それは秘密。エナに、遊園地跡の舞台を借りられないか相談していたの。」'},
   {who:'ena',text:'「ちゃんと管理者に相談して、安全を確認してからね。そのときは、私が司会する。」'},
   {who:'mai',text:'「もちろん。知らない街で踊るなら、その街の人に教わらなきゃ。……ここでのんびりしたら、振り付けも浮かびそう。」'},
   {who:'narrator',text:'窓の外では、夕日が海に溶けていく。止まった観覧車の向こうで、旧灯台が静かに立っていた。'}
  ]},
   q1:{title:'商店街の時計音・後日談',place:'東雲商店街・時計店の前',requires:['q1'],lines:[
   {who:'narrator',text:'鐘の音がやんだ商店街に、夕方のざわめきが少しずつ戻ってくる。'},
   {who:'aoi',text:'「反応、消えました。残っていたのは、誰かに渡すはずだった時計の想いでした。」'},
   {who:'akane',text:'「通りの人たちにも伝えてくるね。今日はもう、鳴らないよって！」'},
   {who:'narrator',text:'朱音が駆けていく。ももかは、シャッターの下りた時計店の前から動かなかった。'},
   {who:'milku',text:'「……ももかさん？」'},
   {who:'momoka',text:'「ん？　あ、ううん。ちゃんと静かになったなーって。」'},
   {who:'momoka',text:'「待ってた人に、届いたのかな。……届いてたら、いいな。」'},
   {who:'you',text:'「ももかは、届いたと思う？」'},
   {who:'momoka',text:'「……うん。えへへ、ありがと、{name}さん！」'},
   {who:'narrator',text:'ももかはいつもの笑顔に戻って、シャッターを軽く二回たたいた。まるで、中の誰かに挨拶するように。'},
   {who:'narrator',text:'その理由を、あなたはまだ知らない。'}
  ]},
q3_lead:{title:'消えない踏切の警報・導入',place:'東雲駅前',requires:[],lines:[
   {who:'narrator',text:'東雲駅前。使われていない線路を、閉じた遮断機が横切っている。誰も通らないはずの踏切で、警報だけが繰り返し鳴っていた。'},
   {who:'narrator',text:'駅前の歩道には迂回を促す案内が出ている。朱音は足を止める通行人に声をかけ、安全な道へ誘導していた。'},
   {who:'akane',text:'「相談室のみんな、来てくれたね！ 今は歩行者を遠回りの道へ案内してる。設備を調べるときは、先に私に確認して！」'},
   {who:'reina',text:'「警報が続いている間に、現場の記録を取りたいんです。後になってからでは、消えてしまう痕跡もあります。」'},
   {who:'akane',text:'「必要なのは分かる。でも、音が鳴るたびに立ち止まる人がいるんだ。まずは人の流れを落ち着かせたい。」'},
   {who:'reina',text:'「原因を特定できなければ、別の場所でも同じことが起きるかもしれません。今の記録を逃したくないんです。」'},
   {who:'akane',text:'「私だって次を防ぎたいよ！ でも、今ここにいる人を危険に近づけるわけにはいかない。」'},
   {who:'narrator',text:'二人が言葉を切った間にも、警報が鳴る。'},
   {who:'akane',chapterEcho:'chapter1_akane'},
   {who:'aoi',text:'「離れた場所から記録できるものもあります。近づく必要がある場所は、朱音さんの安全確認を待ちましょう。」'},
   {who:'you',text:'「それでいこう。安全を確認できた場所から調べる。状況が変わったら、すぐに知らせ合おう。」'},
   {who:'reina',text:'「……分かりました。現場の記録は、私が確認します。」'},
   {who:'akane',text:'「うん！ 危ない場所があれば、私が先に知らせるね！」'},
   {who:'narrator',text:'朱音は再び通行人の誘導に戻った。相談室は、安全を確認できた範囲から調査を始める。'}]},
 chapter1_open:{title:'第1章 開幕　増幅する残響',place:'宵星相談室・夕方',requires:['q2'],lines:[
   {who:'narrator',title:'不自然な記録',text:'旧喫茶街の異変を鎮めた日の夜。相談室の机には、星灯で記録した増幅波形が並んでいた。'},
   {who:'aoi',title:'解析結果',text:'「記録を重ねるほど、同じ周期が見えてきました。自然に強まる残響なら、ここまで揃いません。」'},
   {who:'reina',title:'残された痕跡',text:'「波形の強さが一定の間隔で変わっています。……誰かが、意図的に増幅させている可能性があります。」'},
   {who:'you',title:'責任者の判断',text:'「誰かが意図的に増幅させてるなら、放っておけないな。俺たちで次の一手を決めよう。」',choices:[['field','まず現場を見に行こう'],['record','波形の記録をもっと調べよう']]},
   {who:'aoi',title:'方針を決めて',text:'branch'},
   {who:'aoi',title:'次の調査へ',text:'branch_followup'},
   {who:'akane',title:'市役所からの連絡',text:'「相談室のみんな、聞こえる？　同じ波形が、今度は東雲駅前で出たの！　まず駅前の避難誘導を始めるね！」'},
   {who:'reina',title:'玲奈の申し出',text:'「{name}さん。駅前へ行く前に……私も、灯してもらえますか。次の現場から、見ているだけではいたくないので。」'},
   {who:'narrator',title:'玲奈の灯火',text:'あなたが星灯を向けると、玲奈の胸元に、深い海のような青い光が、静かに灯った。',light:[{id:'reina',color:'#4f8dff'}]},
   {who:'reina',title:'青い光',text:'「……冷たい色ですね。でも、遠くまでよく見える色です。」'},
   {who:'narrator',title:'第1章　増幅する残響',text:'ひとつだった異変は、街のあちこちにつながり始めた。答えのないまま、次の依頼が届く。'}
  ]},
 q3:{title:'消えない踏切の警報・後日談',place:'東雲駅前',requires:['q3'],lines:[
   {who:'akane',title:'安全確認',text:'「もう警報は止まったよ！　通行止めも、確認してから解除するね。助かったよ、みんな！」'},
   {who:'reina',title:'整えられた流れ',text:'「朱音さんが人の流れを整えてくれたおかげで、落ち着いて記録を取れました。」'},
   {who:'akane',title:'残された記録',text:'「私には原因までは分からなかった。玲奈が記録を残してくれて、よかったよ。」'},
   {who:'reina',title:'続く調査',text:'「……ええ。まだ、調べるべきことがあります。」'},
   {who:'reina',title:'同じ波形',text:'「旧喫茶街の記録と一致しました。残響の場所は違うのに、増幅のしかただけ同じです。」'},
   {who:'reina',text:'「増幅される前の記録をさかのぼると、一つだけ、古い反応が残っています。場所は……旧宵星第二小学校。」'},
   {who:'aoi',text:'「閉校した、あの旧校舎ですね。次はそこを調べましょう。」'},
   {who:'reina',title:'混ざった音',text:'「……待ってください。波形を音に戻すと、最後に何か入っています。」'},
   {who:'narrator',title:'小さな鼻歌',text:'雑音の奥で、子どもの鼻歌のような音が、ほんの数秒だけ鳴って消えた。'},
   {who:'akane',title:'誰の声',text:'「今の、子どもの声……？　踏切のまわりに、子どもなんていなかったよ。」',cue:{target:'akane',face:'sad'}},
   {who:'narrator',title:'答えのない声',text:'誰の声なのか、答えられる者はいなかった。'}
  ]},
 q4:{title:'誰もいない教室の黒板・後日談',place:'旧宵星第二小学校',requires:['q4'],lines:[
   {who:'narrator',title:'駆けつけた卒業生',text:'黒板の文字が消えた教室に、夜の静けさが戻った。'},
   {who:'chinatsu',title:'小さな思い出',text:'「教室の黒板、昔は落書きでいっぱいだったな。……誰かの思い出が、ここに残ってたのかもね。」'},
   {who:'reina',text:'「監視記録に、人影がありました。白い髪の、少女です。」'},
   {who:'reina',text:'「最近、残響の現場で何度か目撃されている子だと思います。白峰凪と名乗っているそうですが、どこの誰なのか、知っている人はいません。」'},
   {who:'narrator',title:'文字が示す場所',text:'黒板の時刻の横には、小さな観覧車の絵が描き足されていた。玲奈が街の地図と照らし合わせる。臨海公園の、閉園した遊園地だ。'},
   {who:'chinatsu',title:'もう一行',text:'「ねえ、黒板の隅……時刻の下に、もう一行あるよ。」',cue:{target:'chinatsu',face:'normal'}},
   {who:'narrator',title:'子どもの字',text:'消えかけたチョークの跡。子どもの丸い字で、「まだ ここにいるよ」とだけ書かれていた。'}
  ]},
 q5:{title:'止まった観覧車・後日談',place:'宵星臨海公園',requires:['q5'],lines:[
   {who:'narrator',title:'白い髪の少女',text:'観覧車の灯りが消えたとき、止まったゴンドラの影から、白い髪の少女が歩み出た。旧校舎の記録に映っていた少女――白峰凪だ。'},
   {who:'nagi',text:'「……その星灯で、灯しすぎないで。忘れる側より、覚えている側のほうが、ずっとつらいから。」'},
   {who:'narrator',text:'凪の視線は、止まった観覧車ではなく、港の暗い方角へ向いていた。'},
   {who:'you',text:'「どういう意味だ。灯しすぎると、どうなる？」'},
   {who:'narrator',text:'凪は答えなかった。一度だけあなたの星灯を見つめると、暗い通路の奥へ消えていった。'},
   {who:'aoi',text:'「観覧車から港へ、波形が集まっています。旧灯台で何かが起きているのかもしれません。」'},
   {who:'reina',text:'「状況が分からないからこそ、準備して進みます。住民の安全は朱音さんにお願いします。」'}
  ]},
 q6:{title:'宵の星灯台・決着',place:'宵星港・旧灯台',requires:['q6'],lines:[
   {who:'narrator',text:'星灯の光が収まると、灯台を覆っていた残響も薄れていった。しかし、増幅の痕跡は消えていない。'},
   {who:'narrator',text:'最後の光は、沖の闇へまっすぐ伸びて、やがて静かに消えた。もう、誰かを待ち続ける光ではなかった。'},
   {who:'narrator',text:'波の音だけが残った。帰ってくる人を導く役目は、ここで終わったのだ。'},
   {who:'aoi',text:'「灯台守さんの光は、ちゃんと海へ返せたと思います。……でも、それを押し上げていた波は、まだ残っています。」'},
   {who:'aoi',text:'「……あれ。この波形、見てください。」'},
   {who:'narrator',text:'葵が観測器の記録を巻き戻す。あなたが葵を強く灯した瞬間の波形だけ、一瞬欠けて、乱れていた。'},
   {who:'aoi',text:'「私が灯された瞬間です。……欠けてる。ねえ、{name}さん、これ、記録しておきます。ノートに残して、あとで必ず確かめます。」'},
   {who:'narrator',text:'葵はノートを開き、波形の形をその場で書き写し始めた。'},
   {who:'narrator',text:'灯室の階段の上に、いつの間にか凪が立っていた。'},
   {who:'nagi',text:'「……増幅させている者は別にいる。私は、それを追っている。」'},
   {who:'nagi',text:'「この港の波は、まだ終わっていない。次に揺れたら、私が先に気づく。」'},
   {who:'you',text:'「それは誰なんだ、凪。」'},
   {who:'narrator',text:'凪の視線は、港の外――街のほうへ向けられていた。'},
   {who:'narrator',text:'問いに答えることなく、凪は港の暗がりに消えた。黒幕の名前も姿も、まだ分からない。'},
   {who:'aoi',title:'落とし物',text:'「{name}さん、灯室の床に……これが。」',cue:{target:'aoi', face:'normal'}},
   {who:'narrator',text:'葵の手のひらには、子ども用の小さな星形の髪留めがのっていた。古いもののはずなのに、錆ひとつない。'},
   {who:'you',text:'「持ち主は、分かるか？」'},
   {who:'aoi',text:'「まだです。波形の記録と一緒に、相談室で確かめます。」'},
   {who:'narrator',text:'星形の髪留めは、灯台守の時代から残ったものか、誰かが新しく置いたものか、まだ分からなかった。'},
   {who:'aoi',text:'「……解析に回します。今は、私が預かっておきますね。」'}
  ]},
 chapter1_end:{title:'第1章 終幕　帰る場所',place:'宵星相談室・夜',requires:['q6'],lines:[
  {who:'narrator',title:'帰還',text:'夜の相談室。報告を終えたメンバーの前に、温かな飲み物が並んだ。'},
  {who:'momoka',title:'おつかれさま！',text:'「みんな、おかえり！　大変だったよね。今日はゆっくり休もう！」'},
  {who:'milku',title:'温かな一杯',text:'「お疲れさまです。温かい飲み物をどうぞ。少しだけ、ひと息つきませんか？」'},
  {who:'akane',title:'守れた日常',text:'「街のみんなも無事だったよ！　相談室のみんなと一緒に動けてよかった！」'},
  {who:'aoi',title:'次の手がかり',text:'「波形はまだ保管してあります。無理せず、次に備えましょう。」'},
  {who:'narrator',title:'閉じたノート',ch1EndHook:true,text:'葵だけは、少し離れた席でノートに何かを書き込んでいた。目が合うと、葵は静かにノートを閉じた。'},
  {who:'momoka',title:'おやすみ',text:'「じゃあ、今日はおつかれさま！　また明日ね、えっと……」',cue:{target:'momoka',face:'smile'}},
  {who:'momoka',title:'一瞬の空白',text:'「……{name}さん、だよね？　あはは、ごめん。なんか、ど忘れしちゃった。疲れてるのかな。」',cue:{target:'momoka',face:'sad'}},
  {who:'narrator',title:'葵の視線',text:'ももかは笑ってごまかした。葵はペンを止めたまま、ももかとあなたを、黙って見つめていた。',cue:{target:'aoi',face:'sad'}},
  {who:'narrator',title:'第一章・完',text:'街の灯りはいつも通りだった。その裏で何者かが残響を増幅させている。そして、灯した想いの奥でも、何かが少しずつ欠け始めていた――。'}]}
};
const CHAPTER_CLEAR_GEMS=1000;
const CHAPTER_SCENE_TIMES=Object.freeze({chapter4_open:'午前',chapter4_end:'夜',q19_intro:'昼',q19_pre:'夕方',q19:'夕方',q20_intro:'昼',q20_pre:'夕方',q20:'夕方',q21_intro:'昼',q21_pre:'夕方',q21:'夕方',q22_intro:'昼',q22_pre:'夕方',q22:'夕方',q23_intro:'昼',q23_pre:'夕方',q23:'夕方',q24_intro:'昼',q24_pre:'夕方',q24:'夕方',chapter2_open:'朝',q7:'夜',q8:'深夜',q9:'夜明け',q10:'午後',q11:'深夜',q12:'夜明け',kaname_meet:'朝',kaede_meet:'午後',chapter2_end:'夜',chapter3_open:'夜',q16_intro:'昼',q16:'夕方',nazuna_meet:'午後',q17_intro:'夜',q17:'深夜',q18_intro:'夜',q18:'夜明け',chapter3_end:'午後',yayoi_ep1:'昼',q13:'夕暮れ',q14:'夜',q15:'翌日',saki_yuzu_meet:'夜',chiyo_meet:'夕方',reiko_meet:'午後',anzu_meet:'午後',chapter1_open:'夕方',q1_lead:'夕暮れ',q2_lead:'夕暮れ',q3_lead:'夕方',q4_lead:'夜',q5_lead:'夜',q1_ready:'夕暮れ',q6_ready:'夜',q7_lead:'夕方',q8_lead:'夜',q9_lead:'夜',q10_lead:'昼',q11_lead:'夜',q12_lead:'夜',q3:'夕暮れ',q4:'夜',q5:'夜',q6:'深夜',chapter1_end:'夜'});
const CHAPTER_CHOICE_REPLIES=Object.freeze({
 field:'「現場を優先しましょう。朱音さんと避難誘導の段取りを合わせます。」',
 record:'「まず波形の記録を照合します。増幅が始まった時刻を絞り込めるはずです。」'
});
// Option-specific closing line; both routes converge at Akane's next report.
const CHAPTER_CHOICE_FOLLOWUPS=Object.freeze({
 field:'「まだ仮説です。先に現場の安全を確認して、手がかりを積み重ねましょう。」',
 record:'「照合が済んだら、すぐ現場へ向かいましょう。手がかりは、きっと両方にあります。」'
});
const BOND_STORIES=Object.freeze({"bond_momoka_0":{"title":"ももか・第1話「寄り道の約束」","place":"東雲商店街・午後","person":"momoka","threshold":20,"lines":[{"who":"narrator","text":"商店街の角で、ももかがたい焼きの紙袋を掲げて待っていた。"},{"who":"momoka","text":"「責任者さん！　ちょうどいいところに！　今から重大な裁判を始めます！」"},{"who":"you","text":"「俺が裁判官か。被告は？」"},{"who":"momoka","text":"「たい焼きを頭から食べる人！　しっぽからが正義だもん。」"},{"who":"narrator","text":"彼女はしっぽを一口かじり、真剣な顔を作る。頬にはあんこが付いている。"},{"who":"momoka","text":"「ね、責任者さんはどっち派？」","choices":[["a","しっぽ派だ。判決は無罪"],["b","頭派だ。異議あり"]]},{"who":"momoka","text":"branch","choiceReplies":{"a":"「えへへ、分かってるね！　じゃあ半分こで和解しよ！」","b":"「えっ、敵だったの!?　じゃあ食べ比べ勝負だね！」"}},{"who":"narrator","text":"勝敗を決めるはずが、結局二人とも笑って食べ終えた。"},{"who":"momoka","text":"「本当はね、今日は責任者さんを誘いたかったの。……裁判は口実！」"},{"who":"you","text":"「それなら、次も堂々と誘ってくれ。」"},{"who":"momoka","text":"「うっ、そういう返しは反則！　……また寄り道しよ！」"}]},"bond_momoka_1":{"title":"ももか・第2話「時計店の窓」","place":"東雲商店街・夕方","person":"momoka","threshold":40,"lines":[{"who":"narrator","text":"閉まった時計店の前で、ももかが「通行禁止」と書いた手製の札を掲げる。"},{"who":"momoka","text":"「ここは怖い話禁止区域です！　入ったらたい焼き一匹の罰金！」"},{"who":"you","text":"「怖い話は苦手なのか。」"},{"who":"momoka","text":"「べ、別に？　暗い時計店が勝手に鳴るとか、ぜんぜん……！」"},{"who":"narrator","text":"店の奥でカタン、と音がした。彼女は勢いよくこちらの袖をつかむ。"},{"who":"momoka","text":"「……今のは風！　風ってことにしよ！」"},{"who":"narrator","text":"それでも、ももかの目はガラス越しの古い振り子を追っている。"},{"who":"momoka","text":"「この音……もう一度、ちゃんと聞きたいと思うのは変かな？」","choices":[["a","変じゃない。隣で聞こう"],["b","まず怖がり選手権を終わらせよう"]]},{"who":"momoka","text":"branch","choiceReplies":{"a":"「えへへ。祖父が巻いてくれた、あの音が好きだったんだ。」","b":"「もーっ！　優勝は責任者さんの意地悪！　……でも少し楽になった。」"}},{"who":"narrator","text":"窓の端には、かつて祖父が付けた小さな傷が残っている。"},{"who":"momoka","text":"「ここね、昔はおじいちゃんのお店だったんだ。まだ、誰にも話してなかった。」"},{"who":"narrator","text":"店の前に並ぶ二つの影が、夕暮れに長く伸びた。"}]},"bond_momoka_2":{"title":"ももか・第3話「笑顔の裏側」","place":"商店街のアーケード・雨上がり","person":"momoka","threshold":60,"lines":[{"who":"narrator","text":"雨上がりのアーケード。ももかは笑顔の形に曲がった飴を見せた。"},{"who":"momoka","text":"「見て！　笑顔味の飴！　……って、私、何やってるんだろ。」"},{"who":"narrator","text":"冗談の途中で声が止まる。靴先が水たまりをつついた。"},{"who":"momoka","text":"「ねえ。私が元気じゃなかったら、がっかりする？」","choices":[["a","がっかりしない。今日はそのままでいい"],["b","むしろ飴の笑顔が頑張りすぎだ"]]},{"who":"momoka","text":"branch","choiceReplies":{"a":"「……そっか。じゃあ、今日は少し甘えてもいい？」","b":"「あはっ、ひどい！　……でも、ちゃんと笑えた。ありがと。」"}},{"who":"you","text":"「俺は、ももかが無理をしないほうがいいと思う。」"},{"who":"momoka","text":"「みんなの前だと、笑わなきゃって思っちゃうんだ。」"},{"who":"momoka","text":"「でも、責任者さんの前なら……黙ってても、いいんだね。」"},{"who":"narrator","text":"雨粒の落ちる音の中、ももかは少しだけ肩の力を抜いた。"}]},"bond_momoka_3":{"title":"ももか・第4話「止まった時の続き」","place":"旧時計店・夜","person":"momoka","threshold":80,"lines":[{"who":"narrator","text":"ももかは祖父の店の鍵を見つめていた。最初の依頼で記録した不思議な時計音が頭をよぎる。"},{"who":"momoka","text":"「怖い話は嫌いなのに、自分から夜の時計店に来ちゃった。えへへ、矛盾してるね。」"},{"who":"you","text":"「俺もいる。無理はするな。」"},{"who":"narrator","text":"鍵が鍵穴に触れる。しかし彼女はそこで手を止めた。"},{"who":"momoka","text":"「おじいちゃんがいなくなってから、私、ここを開けられなくて。」"},{"who":"momoka","text":"「時計が鳴ったの、私の気持ちのせいだったのかな。」"},{"who":"narrator","text":"残響の原因はまだ分からない。それでも、言葉にしただけで胸が震える。"},{"who":"momoka","text":"「私、ここに戻ってきてもいいと思う？」","choices":[["a","戻っていい。ゆっくりでいいから"],["b","入る前に、たい焼きで景気づけしよう"]]},{"who":"momoka","text":"branch","choiceReplies":{"a":"「……うん。怖いけど、今日は扉に触れられた。」","b":"「こんな夜に!?　……ふふ。おじいちゃんも笑いそう。」"}},{"who":"narrator","text":"風が吹き、看板が小さく鳴った。ももかが跳ね上がる。"},{"who":"momoka","text":"「い、今のは看板！　絶対看板だから！」"},{"who":"you","text":"「分かってる。帰りは明るい道を通ろう。」"},{"who":"momoka","text":"「……ありがと。今日、ひとりじゃなくてよかった。」"}]},"bond_momoka_4":{"title":"ももか・第5話「明日の音」","place":"東雲商店街・朝","person":"momoka","threshold":100,"lines":[{"who":"narrator","text":"朝の商店街。ももかは祖父の店の窓を拭いていた。"},{"who":"momoka","text":"「しっぽ派の店主、開店準備中でーす！　……なんちゃって。」"},{"who":"narrator","text":"古い時計はまだ動かない。窓辺には新しい小さな花が飾られている。"},{"who":"you","text":"「明るくなったな、この店。」"},{"who":"momoka","text":"「えへへ。でも、私、毎日明るくしなくてもいいって分かったよ。」"},{"who":"momoka","text":"「キミが来ると、笑いたいときに笑えるんだ。……あ、今の内緒！」"},{"who":"narrator","text":"通りのたい焼き屋から、焼き上がりを知らせる声が響く。"},{"who":"momoka","text":"「今日も勝負！　今度は目をつぶってしっぽか頭か当ててみて！」"},{"who":"narrator","text":"ももかは紙袋を隠す。先ほどより、ずっと自然な笑顔だった。"},{"who":"momoka","text":"「ねえ、これからも一緒に、ここへ来てくれる？」","choices":[["a","ああ。次は窓の内側も見たい"],["b","たい焼き審判なら、何度でも引き受ける"]]},{"who":"momoka","text":"branch","choiceReplies":{"a":"「……うん。そこはまだ、キミにしか見せたくないかも。」","b":"「もー！　真面目な話なのに！　……でも、うれしい。」"}},{"who":"narrator","text":"彼女は一瞬だけ視線をそらして、こちらの袖をつまんだ。"},{"who":"momoka","text":"「次の寄り道も、私から誘っていい？　……約束だからね。」"},{"who":"narrator","text":"店の奥から朝風が吹き抜けた。ふたりは、まだ名前のない約束を交わす。"}]},"bond_milku_0":{"title":"みるく・第1話「閉店後の一杯」","place":"西通りの喫茶街・夕方","person":"milku","threshold":20,"lines":[{"who":"narrator","text":"夕方の喫茶街。みるくは小さな試食皿を二つ差し出した。"},{"who":"milku","text":"「責任者さん、試作のタルトです。よろしければ、率直なご感想を。」"},{"who":"narrator","text":"彼女の口元に、粉砂糖が付いている。皿のタルトは一切れだけ少ない。"},{"who":"you","text":"「俺の分はあるのか。」"},{"who":"milku","text":"「も、もちろんです！　これは……その、品質確認で一切れ……。」"},{"who":"milku","text":"「甘さは、これくらいで大丈夫でしょうか？」","choices":[["a","おいしい。味見担当も満足そうだな"],["b","半分こしよう。みるくも座ってくれ"]]},{"who":"milku","text":"branch","choiceReplies":{"a":"「ふふっ、見抜かれていましたか。……内緒にしてくださいね。」","b":"「……私の分まで？　では、お言葉に甘えて。少し緊張します。」"}},{"who":"milku","text":"「次はちゃんと二人分、焼いてきますね。……たぶん。」"},{"who":"narrator","text":"照れ隠しにカップを持ち上げた彼女は、こちらを見て小さく笑った。"},{"who":"narrator","text":"口元の粉砂糖を指摘するか迷ううち、夕日がカップを金色に染めた。"}]},"bond_milku_1":{"title":"みるく・第2話「消えた看板」","place":"西通り・旧喫茶街","person":"milku","threshold":40,"lines":[{"who":"narrator","text":"前に調べた閉店カフェ。みるくは店の消えた看板の跡を指でなぞった。"},{"who":"milku","text":"「ここで働いていたんです。初めてコーヒーを運んだ日、緊張で手が震えて。」"},{"who":"you","text":"「俺には、落ち着いて見えるけどな。」"},{"who":"milku","text":"「その日は、お客様の前で「ご注文の時計です」と言ってしまって。」"},{"who":"narrator","text":"二人の間に短い沈黙が落ちる。彼女は耳まで赤くなった。"},{"who":"milku","text":"「……笑っても、いいですよ。店長さんも笑って許してくれましたから。」"},{"who":"narrator","text":"店の記録にあった残響と、彼女の記憶が静かに重なる。"},{"who":"milku","text":"「私がもう一度ここに来たかったの、少し変でしょうか。」","choices":[["a","変じゃない。店長さんの話を聞かせてくれ"],["b","今度は時計を注文しないようにしよう"]]},{"who":"milku","text":"branch","choiceReplies":{"a":"「……はい。あの方のようなお店を、いつか私も持てたら。」","b":"「もうっ、忘れてください！　……でも、こうして笑えるんですね。」"}},{"who":"milku","text":"「あの灯りを、もう一度見たいんです。誰かを迎えるための灯りを。」"},{"who":"narrator","text":"彼女は扉から手を離す。今日は、閉まった店を少しだけ好きになれた。"},{"who":"narrator","text":"帰り道、みるくは「時計をご注文？」と小さく自分で言って笑った。"}]},"bond_milku_2":{"title":"みるく・第3話「上手な断り方」","place":"宵星相談室・夜","person":"milku","threshold":60,"lines":[{"who":"narrator","text":"相談室に二人だけが残った夜。みるくは何度も止まる端末と格闘していた。"},{"who":"milku","text":"「おかしいですね。さっきまで動いていたのに……あ、また固まりました。」"},{"who":"you","text":"「俺が見る。みるくは少し休んでくれ。」"},{"who":"milku","text":"「でも、まだお片付けも……。」"},{"who":"narrator","text":"画面が消え、代わりに彼女のお腹が小さく鳴った。"},{"who":"milku","text":"「……今の音は、機械の警告です。きっと。」"},{"who":"milku","text":"「私、今日は人に頼ってもいいのでしょうか？」","choices":[["a","もちろんだ。俺に任せてくれ"],["b","まずはお腹の警告を解除しよう"]]},{"who":"milku","text":"branch","choiceReplies":{"a":"「……はい。頼るのは、まだ少し怖いですけど。」","b":"「ふふっ。……そこは聞かなかったことにしてください。」"}},{"who":"narrator","text":"みるくはエプロンを外し、椅子を引いた。"},{"who":"milku","text":"「仕事をしないで座るなんて、何だか落ち着かないですね。」"},{"who":"milku","text":"「でも……ここでなら、頑張らない私でもいられそう。」"}]},"bond_milku_3":{"title":"みるく・第4話「まだ描けない店」","place":"宵星臨海公園・夕暮れ","person":"milku","threshold":80,"lines":[{"who":"narrator","text":"臨海公園のベンチ。みるくのノートから、小さな店の間取り図が落ちた。"},{"who":"milku","text":"「あ、それは……いつか自分のカフェを開くなら、という図です。」"},{"who":"narrator","text":"窓際に大きな二人席。隅には「試食席」と小さく書いてある。"},{"who":"you","text":"「ここは、みるく専用の席か。」"},{"who":"milku","text":"「ち、違います！　……半分くらいは、そうかもしれません。」"},{"who":"milku","text":"「機械も苦手で、開店の計算だって自信がなくて。私には無理だと思っていました。」"},{"who":"narrator","text":"夕暮れの海を前に、彼女はノートの端をぎゅっとつかむ。"},{"who":"milku","text":"「こんな夢を話して、笑いませんか？」","choices":[["a","笑わない。俺も最初のお客になりたい"],["b","まずはメニューの味見会から始めよう"]]},{"who":"milku","text":"branch","choiceReplies":{"a":"「……それなら、特等席を考えないといけませんね。」","b":"「ふふ。試食だけで全部なくならないように、私も頑張ります。」"}},{"who":"narrator","text":"彼女は照れくさそうに笑い、それから初めてノートを隠さず広げた。"},{"who":"milku","text":"「大きな夢はまだ怖い。でも、小さな一歩なら踏み出せる気がします。」"},{"who":"you","text":"「一歩目なら、俺も手伝える。」"},{"who":"milku","text":"「……ありがとう。あなたに見せて、よかった。」"}]},"bond_milku_4":{"title":"みるく・第5話「名前のない予約席」","place":"西通り・朝","person":"milku","threshold":100,"lines":[{"who":"narrator","text":"西通りの朝。みるくは新しいノートと、小さな焼き菓子の箱を抱えて待っていた。"},{"who":"milku","text":"「今日は試作品を持ってきました。……今回は味見で減らしていませんよ。」"},{"who":"you","text":"「俺が疑っているように見えたか。」"},{"who":"milku","text":"「ふふ。少しだけ。……いえ、嘘です。」"},{"who":"narrator","text":"箱の底には、手書きの「将来のお店・第一回試作」と書かれた札がある。"},{"who":"milku","text":"「夢を、書くだけで終わりにしたくなくて。お菓子の勉強を始めました。」"},{"who":"narrator","text":"彼女がノートを開く。窓辺に描かれた二人席は、前より少し大きくなっていた。"},{"who":"milku","text":"「ここ、まだお店の名前がないんです。だから……予約の名前も、まだ空欄で。」"},{"who":"narrator","text":"冷たい風にノートがめくれ、彼女の手がこちらの手に触れた。"},{"who":"milku","text":"「その席、あなたのために空けておいてもいいですか？」","choices":[["a","うれしい。俺の最初の予約だな"],["b","俺が先に来たら、試食係にしてくれ"]]},{"who":"milku","text":"branch","choiceReplies":{"a":"「……はい。きっと、あなたには一番おいしい一杯を。」","b":"「ふふっ。特別な味見係ですね。……食べすぎはだめですよ。」"}},{"who":"narrator","text":"みるくは慌てて顔を伏せ、すぐに小さく微笑んだ。"},{"who":"milku","text":"「あなたの席は、最初から空けておきますね。」"},{"who":"you","text":"「その日を楽しみにしている。」"},{"who":"narrator","text":"まだ店の名前も、ふたりの関係の名前もない。それでも約束は確かに残った。"}]}});
const HERO_TOPICS=Object.freeze({"momoka":[{"question":"たい焼きのしっぽ派、今日は勝つ気満々だよ！　責任者さんは？","choices":["しっぽ派で共闘しよう","頭派で勝負だ","真ん中から食べる新派閥だ"],"minAff":0,"replies":["「えへへ、最強のしっぽ同盟だね！」","「むむっ、宿敵発見！　次は目隠しで勝負だもん！」","「真ん中!?　そんな食べ方あるの!?　……ちょっと試したい！」"]},{"question":"さっき「真面目な顔選手権」に優勝してたよ！","choices":["じゃあ笑顔部門はももかに任せる","そんなに真面目に見えたか","審査員は何人いたんだ"],"minAff":0,"replies":["「えっ、そんなの褒められたら照れるよ！」","「うん。私がからかっても動じないんだもん。」","「……私ひとり！　えへへ、審査は厳正です！」"]},{"question":"傘、一本しかないときってどうする？","choices":["一緒に入って帰ろう","店で雨宿りしよう","走って帰る"],"minAff":0,"replies":["「えへへ、じゃあ肩が濡れないように寄っていい？」","「それも楽しそう。雨が止むまでお話ししよ。」","「待って、滑るから手を貸して！」"]},{"question":"お祭りの屋台、たい焼きと輪投げ、どっちから？","choices":["輪投げで勝ったらたい焼きだ","まず好きなたい焼きから行こう","輪投げの景品がたい焼きだったら？"],"minAff":0,"replies":["「望むところだもん！　負けたら泣かないでね！」","「えへへ！　責任者さん、話が分かる！」","「えっ、優勝じゃん！　絶対に取らなきゃ！」"]},{"question":"笑顔の練習って、必要かな？","choices":["今の笑顔が好きだ","無理しなくていい","よく分からない"],"minAff":0,"replies":["「……今のままでいいんだ。なんだか安心した。」","「そうだね。頑張りすぎない日もつくろう。」","「ごめん、急に変なこと聞いちゃった。」"]},{"question":"祖父の昔の写真が出てきたの。私、変な顔してるんだ。","choices":["見せてくれ。笑わない","大事な宝物だな","俺の変な顔と交換しよう"],"minAff":0,"replies":["「……笑わないって言ったね？　約束だよ！」","「うん、これだけは捨てられないんだ。」","「えっ、責任者さんにも変顔あるの!?　見たい！」"]},{"question":"一日の終わりに、何を食べたい？","choices":["ももかと半分こできるもの","甘いものかな","何でもいい"],"minAff":0,"replies":["「半分こ！　それ、すごくいいと思う！」","「私はクリームのついたやつがいいな。」","「じゃあ私が決めちゃっていい？」"]},{"question":"道に迷っちゃった。……えへへ、案内役の私が！","choices":["俺が地図を持とう","寄り道も悪くない","道に聞いてみるか"],"minAff":0,"replies":["「負けた！　今日は案内される側になっちゃう。」","「うん。迷子でも、二人だと楽しいね。」","「道さん、駅はどちらですかー！　……返事ないね！」"]},{"question":"あの時計店、覚えてる？","choices":["うん。大事な場所なんだろう","時計を直そう","もう忘れよう"],"minAff":40,"replies":["「覚えててくれたんだ……うれしい。」","「直す前に、ちょっとだけ話したいことがあるの。」","「……うん。でも、私には忘れられないんだ。」"]},{"question":"今日は少し、元気が出なくてさ。","choices":["話さなくても隣にいる","ゆっくり休もう","元気を出せよ"],"minAff":40,"replies":["「ありがと。今日は何も言わずに歩こうかな。」","「うん、休むのも大事だよね。」","「そう言われると、笑わなきゃって思っちゃう。」"]},{"question":"キミの前でだけ、静かにしててもいい？","choices":["ああ。俺もこの時間が好きだ","たい焼きの音だけ聞いていよう","静かなももかはレアだな"],"minAff":60,"replies":["「……ふふ。同じ気持ちなら安心する。」","「それ、落ち着くのかな？　……でも好き。」","「むっ、レア扱い!?　……限定だから、大事にしてよね。」"]},{"question":"今度、祖父の店の窓を開けてみたいの。","choices":["俺も一緒に行こう","晴れた日がいいな","一人でも大丈夫だろう"],"minAff":60,"replies":["「うん。鍵を開ける勇気が出そう。」","「日差しの入る午前がいいな。」","「一人でできるかも。でも、隣にいてほしい。」"]}],"milku":[{"question":"試作のプリンが一つ少ないんです。……心当たり、ありますか？","choices":["味見係の仕事ぶりは見ていた","おいしかったなら成功だな","プリンに足が生えたのかもな"],"minAff":0,"replies":["「ふふ……見つかってしまいましたね。次はあなたの分も。」","「……はい。つい、もう一口だけって。」","「えっ、足ですか!?　……ふふ、責任者さんも意地悪です。」"]},{"question":"機材の画面が固まりました……私が触ったせいでしょうか。","choices":["大丈夫。俺が見てみる","まず深呼吸しよう","端末もお茶休憩中かな"],"minAff":0,"replies":["「……助かります。何でも任せきりにはしたくないのに。」","「すう……はあ。ふふ、少し落ち着きました。」","「お茶なら私が淹れますけど……端末用はありませんよ？」"]},{"question":"雨の日はどんな席が落ち着きますか？","choices":["みるくが落ち着ける席","窓際かな","どこでもいい"],"minAff":0,"replies":["「……私の席まで。ありがとうございます。」","「窓に当たる雨を見るの、私も好きです。」","「それも正解かもしれません。どこでも落ち着けるように。」"]},{"question":"休憩用のケーキを切るとき、つい一切れ大きくしてしまって。","choices":["みるくの分だ。堂々と食べよう","みんなで分けよう","定規で切り分けるか"],"minAff":0,"replies":["「私の分……!?　あ、ありがとうございます。……ふふ。」","「はい。でも少しだけ大きいのは、あなたに。」","「定規!?　ふふ、精密なケーキですね。」"]},{"question":"お休みの日は何をされていますか？","choices":["みるくの話も聞きたい","散歩してるよ","寝てるだけだ"],"minAff":0,"replies":["「……私の話ですか？　それなら、古い喫茶店を見に。」","「散歩、すてきですね。今度おすすめを教えてください。」","「睡眠も大事ですから。お疲れなんですね。」"]},{"question":"昔のお店のメニューを覚えてるんです。","choices":["聞かせてほしい","懐かしいな","もう閉店しただろ"],"minAff":0,"replies":["「喜んで。店長さんの焼くトーストが、好きでした。」","「はい。今でもその香りを思い出すんです。」","「……そうですね。でも私には、大切な記憶です。」"]},{"question":"新しいカップ、試作の甘い飲み物に合う色が分からなくて。","choices":["みるくの好きな色がいい","淡い青はどうだ","カップに味見済みって書くか"],"minAff":0,"replies":["「……私の色、でいいんですか？　少しうれしいです。」","「ふふ、ちょうど私も考えていました。」","「やめてくださいっ、見抜かれているみたいです！」"]},{"question":"忙しくて自分のお茶を淹れ忘れてしまいました。","choices":["俺が淹れよう。座っていてくれ","一緒に五分休もう","カップだけ置いて呪文を唱えるか"],"minAff":0,"replies":["「……私のために？　あ、どうしよう。うれしいです。」","「ふふっ、それなら安心して休めます。」","「出てきませんよ、お茶は……ふふ、ちょっと笑っちゃった。」"]},{"question":"昔の店長さん、すごく優しかったんです。","choices":["その優しさを覚えてるんだな","会えたらいいな","過去の話だろ"],"minAff":40,"replies":["「……はい。あの優しさが、今の私の原点なんです。」","「いつか、お礼を伝えられたらいいですね。」","「過去ですけど、忘れたくない思い出なんです。」"]},{"question":"私の夢、まだ笑わずに聞いてくれますか？","choices":["最後まで聞くよ","もちろんだ","夢は難しいものだ"],"minAff":40,"replies":["「ええ。あなたにだけは、最後まで聞いてほしいんです。」","「ありがとうございます。少し勇気が出ました。」","「……難しいからこそ、話すのが怖かったんです。」"]},{"question":"一緒にいると、時々きちんとした敬語が出てこなくて。","choices":["気にしない。そっちも好きだ","自然でいいと思う","敬語検定を始めるか"],"minAff":60,"replies":["「……も、もう。そんなふうに言われたら、余計に困る。」","「……うん。じゃあ、少しだけ楽にするね。」","「では問題です。ふふ、あなたのせいで調子が狂います。」"]},{"question":"いつかのカフェ、一席だけ予約してもいいですか？","choices":["その席を楽しみにしてる","開店が楽しみだ","まだ早くないか"],"minAff":60,"replies":["「……はい。きっと、とびきりの一杯をご用意します。」","「楽しみにしてもらえるなら、頑張れます。」","「そうですよね。……でも、少し夢を見たくて。」"]}]});
const HERO_HOME=Object.freeze({"momoka":[["責任者さん、たい焼き裁判しよ！　私は絶対しっぽ派だもん！","えへへ、さっき寄り道してたの、見えてた？","怖い話？　へ、平気だよ！　……明るいところなら。","責任者さんが真面目な顔してると、からかいたくなるんだよね！"],["責任者さん、またおじいちゃんの時計店の前を通ったんだ。","へへ、褒められると私のほうが先に照れちゃう。","今日も怖い話はお断り！　……手、貸してくれたら聞くけど。","今日は元気じゃないかも。でも、隣にいていい？"],["キミと食べるたい焼き、しっぽの最後までおいしいね。","えへへ、時計店の窓、また一緒に拭いてくれる？","キミの前では、元気じゃない日もそのままでいられる。","今日こそキミを照れさせる！　……先に笑ったら負けだよ！"]],"milku":[["責任者さん、お茶はいかがですか？　……あ、甘いものもあります。","ふふ。試作の味見で数が減っていても、どうか秘密に。","端末がまた止まって……私、画面に嫌われているんでしょうか。","皆さんの分を用意しました。責任者さんも、無理せずに。"],["責任者さん、今日こそ自分の休憩も忘れないようにします。","ふふ。試食のつもりが、一切れ多く食べてしまいました。","昔のカフェの話を、もう少し聞いてくださいますか。","機械の修理は頼れなくても、味の相談なら私に任せてください。"],["あなたのために、甘さを少しだけ変えてみました。……内緒です。","ふふ。新しいお店のノート、一番に見せたいんです。","端末より、あなたの表情を読むほうが簡単……あっ、今のは忘れて！","今日は私が休ませてもらっても、いい？　……隣にいてくれるなら。"]]});
const HEROINE_PROFILES=Object.freeze({...Object.fromEntries(NEW_HERO_IDS.map(id=>[id,{...extraHero(id).profile,...((TOMOSHIBI_V027[id]||TOMOSHIBI_V028[id]||TOMOSHIBI_V0420[id]||TOMOSHIBI_V0500[id]||TOMOSHIBI_V0690[id]||TOMOSHIBI_V0692[id]||TOMOSHIBI_V0750[id]||TOMOSHIBI_V0760[id]||TOMOSHIBI_V0780[id]||TOMOSHIBI_V0810[id]||TOMOSHIBI_V0830[id]||TOMOSHIBI_V0840[id]||TOMOSHIBI_V0850[id]||TOMOSHIBI_V0860[id]||TOMOSHIBI_V0870[id]||TOMOSHIBI_V0880[id]||TOMOSHIBI_V0890[id]||TOMOSHIBI_V0900[id]||TOMOSHIBI_V0910[id]||TOMOSHIBI_V0920[id]||TOMOSHIBI_V0930[id]||TOMOSHIBI_V0940[id]||TOMOSHIBI_V0950[id]||TOMOSHIBI_V0960[id]||TOMOSHIBI_V0970[id]||TOMOSHIBI_V1080[id]||TOMOSHIBI_V1090[id]||TOMOSHIBI_V1100[id]||TOMOSHIBI_V1110[id]||TOMOSHIBI_V1120[id])?{tomoshibi:TOMOSHIBI_V027[id]||TOMOSHIBI_V028[id]||TOMOSHIBI_V0420[id]||TOMOSHIBI_V0500[id]||TOMOSHIBI_V0690[id]||TOMOSHIBI_V0692[id]||TOMOSHIBI_V0750[id]||TOMOSHIBI_V0760[id]||TOMOSHIBI_V0780[id]||TOMOSHIBI_V0810[id]||TOMOSHIBI_V0830[id]||TOMOSHIBI_V0840[id]||TOMOSHIBI_V0850[id]||TOMOSHIBI_V0860[id]||TOMOSHIBI_V0870[id]||TOMOSHIBI_V0880[id]||TOMOSHIBI_V0890[id]||TOMOSHIBI_V0900[id]||TOMOSHIBI_V0910[id]||TOMOSHIBI_V0920[id]||TOMOSHIBI_V0930[id]||TOMOSHIBI_V0940[id]||TOMOSHIBI_V0950[id]||TOMOSHIBI_V0960[id]||TOMOSHIBI_V0970[id]||TOMOSHIBI_V1080[id]||TOMOSHIBI_V1090[id]||TOMOSHIBI_V1100[id]||TOMOSHIBI_V1110[id]||TOMOSHIBI_V1120[id]}:{})}])), "momoka":{"name":"桜井 ももか","age":22,"occupation":"東雲商店街の店で働く社会人","catchphrases":["えへへ","〜しよ！","〜だもん"],"favorite":"商店街のたい焼き・しっぽから食べる派","weakness":"怖い話（平気なふりをする）","dynamic":"あなたをからかうが、自分が褒められると弱い","status":"人物背景・小物は仮設定"},"milku":{"name":"白石 みるく","age":24,"occupation":"カフェで働く社会人","catchphrases":["ふふ","〜ですね","焦ると敬語が崩れる"],"favorite":"甘いもの・試作スイーツの味見","weakness":"機械操作（相談室の端末を止めがち）","dynamic":"世話好きだが世話を焼かれると戸惑う","status":"人物背景・小物は仮設定"}});
// Topic expressions are stored separately in EXPRESSION_CUES.conversation; authored topic text is not mutated.
function topicCue(hero,topicIndex,replyIndex=-1){return EXPRESSION_CUES.conversation[hero]?.[topicIndex]?.[replyIndex+1]||'normal'}
// Manual cues live in EXPRESSION_CUES. Existing authored story objects are not mutated.
// Display-only metadata. Contract holders do not have a tomoshibi, and Nagi's remains concealed.
function tomoshibiLine(id){
 if(id==='kaname'||id==='erika')return '星灯の契約者';
 if(id==='nagi')return '灯火:???';
 const flame=PEOPLE[id]?.tomoshibi;
 return flame?`灯火:${flame.color} ― ${flame.thought}`:'';
}
function tomoshibiMarkup(id){const line=tomoshibiLine(id);return line?`<p class="v027-tomoshibi" aria-label="灯火">${esc(line)}</p>`:'';}
const HEROINE_PROFILES_ALL=Object.freeze(Object.fromEntries(Object.entries(HEROINE_PROFILES).map(([id,profile])=>[id,Object.freeze({...profile,...((TOMOSHIBI_V027[id]||TOMOSHIBI_V028[id]||TOMOSHIBI_V0420[id]||TOMOSHIBI_V0500[id]||TOMOSHIBI_V0690[id]||TOMOSHIBI_V0692[id]||TOMOSHIBI_V0750[id]||TOMOSHIBI_V0760[id]||TOMOSHIBI_V0780[id]||TOMOSHIBI_V0810[id]||TOMOSHIBI_V0830[id]||TOMOSHIBI_V0840[id]||TOMOSHIBI_V0850[id]||TOMOSHIBI_V0860[id]||TOMOSHIBI_V0870[id]||TOMOSHIBI_V0880[id]||TOMOSHIBI_V0890[id]||TOMOSHIBI_V0900[id]||TOMOSHIBI_V0910[id]||TOMOSHIBI_V0920[id]||TOMOSHIBI_V0930[id]||TOMOSHIBI_V0940[id]||TOMOSHIBI_V0950[id]||TOMOSHIBI_V0960[id]||TOMOSHIBI_V0970[id]||TOMOSHIBI_V1080[id]||TOMOSHIBI_V1090[id]||TOMOSHIBI_V1100[id]||TOMOSHIBI_V1110[id]||TOMOSHIBI_V1120[id])?{tomoshibi:TOMOSHIBI_V027[id]||TOMOSHIBI_V028[id]||TOMOSHIBI_V0420[id]||TOMOSHIBI_V0500[id]||TOMOSHIBI_V0690[id]||TOMOSHIBI_V0692[id]||TOMOSHIBI_V0750[id]||TOMOSHIBI_V0760[id]||TOMOSHIBI_V0780[id]||TOMOSHIBI_V0810[id]||TOMOSHIBI_V0830[id]||TOMOSHIBI_V0840[id]||TOMOSHIBI_V0850[id]||TOMOSHIBI_V0860[id]||TOMOSHIBI_V0870[id]||TOMOSHIBI_V0880[id]||TOMOSHIBI_V0890[id]||TOMOSHIBI_V0900[id]||TOMOSHIBI_V0910[id]||TOMOSHIBI_V0920[id]||TOMOSHIBI_V0930[id]||TOMOSHIBI_V0940[id]||TOMOSHIBI_V0950[id]||TOMOSHIBI_V0960[id]||TOMOSHIBI_V0970[id]||TOMOSHIBI_V1080[id]||TOMOSHIBI_V1090[id]||TOMOSHIBI_V1100[id]||TOMOSHIBI_V1110[id]||TOMOSHIBI_V1120[id]}:{})})])));
const BOND_STORY_CATALOG=Object.freeze({...BOND_STORIES,...Object.fromEntries(NEW_HERO_IDS.flatMap(id=>Object.entries(extraHero(id).stories)))});

// The name reveal is unlocked by actually reading Shino's second bond story.
function heroineDisplayName(id,save=S){return id==='shino'&&save.bondRead?.shino?.[1]?'シノ(灯)':PEOPLE[id]?.name||id}
function isHero(id){return HERO_IDS.includes(id)&&heroV0690Visible(id,S)}
function heroAff(id){return Math.max(loveState()?.affection?.[id]||0,...UNITS.filter(u=>u.person===id&&data(u.id)&&(!CHAPTER2_LATE_HERO_IDS.includes(id)||!isChapter2ReservedTrial(u))).map(u=>data(u.id).aff))}
function setHeroAff(id,value){const n=Math.max(0,Math.min(100,value));if(extraHero(id))loveState().affection[id]=n;for(const u of UNITS.filter(u=>u.person===id&&data(u.id)&&(!CHAPTER2_LATE_HERO_IDS.includes(id)||!isChapter2ReservedTrial(u))))data(u.id).aff=n}
function bondSeen(id,i){return !!S.bondRead?.[id]?.[i]}
function bondAvailable(id,i){return isHero(id)&&!!BOND_STORY_CATALOG[`bond_${id}_${i}`]&&romanceHeroAvailable(id)&&(bondSeen(id,i)||(heroAff(id)>=(i+1)*20&&memoryUnlocked(id,i)))}
function bondNew(id){return isHero(id)&&[0,1,2,3,4].some(i=>bondAvailable(id,i)&&!bondSeen(id,i))}
function bondAnyNew(){return HERO_IDS.some(bondNew)}
function heroStage(aff){return aff>=80?'特別な人':aff>=40?'気になる人':'知り合い'}
function heroStageNo(aff){return aff>=80?2:aff>=40?1:0}
function heroClose(id){return bondSeen(id,2)}
function homeWords(id){
 if(extraHero(id))return romanceMoodOptions(loveState(),id,'normal');
 const source=HERO_HOME[id]?.[heroStageNo(heroAff(id))]||PEOPLE[id].lines;
 const name=heroCall(id);
 return source.map((s,i)=>{const hint=i===3?(id==='momoka'?'えへへ、商店街でたい焼きを食べると、元気になれるんだ！':'ふふ、レシピ本を眺めていると時間を忘れますね。'):s;return hint.replaceAll('責任者さん',name).replaceAll(id==='momoka'?'キミ':'あなた',name)});
}
function heroCall(id){return heroClose(id)?id==='momoka'?'キミ':'あなた':'責任者さん'}
function romanceScript(id){
 if(V0810_MEET_STORIES[id])return V0810_MEET_STORIES[id];
 if(V0830_MEET_STORIES[id])return V0830_MEET_STORIES[id];
 if(V0840_MEET_STORIES[id])return V0840_MEET_STORIES[id];
 if(V0850_MEET_STORIES[id])return V0850_MEET_STORIES[id];
 if(V0860_MEET_STORIES[id])return V0860_MEET_STORIES[id];
  if(V0870_MEET_STORIES[id])return V0870_MEET_STORIES[id];
 if(V0880_MEET_STORIES[id])return V0880_MEET_STORIES[id];
 if(V0890_MEET_STORIES[id])return V0890_MEET_STORIES[id];
 if(V0900_MEET_STORIES[id])return V0900_MEET_STORIES[id];
 if(V0910_MEET_STORIES[id])return V0910_MEET_STORIES[id];
 if(V0920_MEET_STORIES[id])return V0920_MEET_STORIES[id];
 if(V0930_MEET_STORIES[id])return V0930_MEET_STORIES[id];
 if(V0940_MEET_STORIES[id])return V0940_MEET_STORIES[id];
 if(V0950_MEET_STORIES[id])return V0950_MEET_STORIES[id];
 if(V0960_MEET_STORIES[id])return V0960_MEET_STORIES[id];
 if(V0970_MEET_STORIES[id])return V0970_MEET_STORIES[id];
 if(V1080_MEET_STORIES[id])return V1080_MEET_STORIES[id];
 if(V1090_MEET_STORIES[id])return V1090_MEET_STORIES[id];
 if(V1100_MEET_STORIES[id])return V1100_MEET_STORIES[id];
 if(V1110_MEET_STORIES[id])return V1110_MEET_STORIES[id];
 if(V1120_MEET_STORIES[id])return V1120_MEET_STORIES[id];
 if(id.startsWith('hero74_'))return hero74EncounterScript(id,S);
 if(id==='shinonome_meet')return SHINONOME_MEETING;
 if(id==='oldcafe_meet')return OLDCAFE_MEETING;
 if(id==='station_meet')return STATION_MEETING;
 if(id==='school_meet')return SCHOOL_MEETING;
 if(id==='office_meet')return OFFICE_MEETING;
 if(id==='seaside_meet')return SEASIDE_MEETING;
 if(id==='lighthouse_meet')return LIGHTHOUSE_MEETING;
 if(id==='tsubaki_meet')return CHAPTER2_MEETINGS.tsubaki;
 if(id==='erika_meet')return CHAPTER2_MEETINGS.erika;
 if(id==='kaname_meet')return CHAPTER2_LATE_MEETINGS.kaname;
 if(id==='kaede_meet')return CHAPTER2_LATE_MEETINGS.kaede;
 if(typeof SIX_EP2_STORIES!=='undefined'&&SIX_EP2_STORIES[id])return SIX_EP2_STORIES[id];
 if(BOND_STORY_CATALOG[id])return BOND_STORY_CATALOG[id];
 const script=CHAPTER_STORIES[id];
 if(['q1_lead','q2_lead','q3_lead','q7_lead','q8_lead','q9_lead','q13_intro','q16_intro','q17_intro'].includes(id)&&script){
  // Old saves do not invent a first-time decision they cannot reconstruct.
  return {...script,lines:script.lines.filter(line=>!line.chapterEcho||!!chapterChoiceEcho(line))};
 }
 if(id!=='chapter1_end'||!script)return script;
 const mom=heroAff('momoka'),mil=heroAff('milku');
 if(!mom&&!mil)return script;
 const who=mom>=mil?'momoka':'milku';
 const text=who==='momoka'
   ?'「ねえ、責任者さん。帰り道、少しだけ二人で歩かない？　……今日のこと、ちゃんと覚えていたいんだ。」'
   :'「責任者さん、今日は少し休んでくださいね。……よかったら、帰り道もご一緒させてください。」';
 const hook=script.lines.findIndex(line=>line.ch1EndHook);
 const at=hook<0?script.lines.length:hook;
 return {...script,lines:[...script.lines.slice(0,at),{who,text,ch1WalkHome:true},...script.lines.slice(at)]};
}
function openBondEpisode(id,i){
 if(!bondAvailable(id,i))return toast('親密度が足りません');
 openStory(`bond_${id}_${i}`);
}
const CHAPTER4_MEET_ORDER=Object.freeze({q19:['sena','towa'],q20:['mizuki','ritsu'],q21:['karen','meru'],q22:['chihiro','sanae'],q23:['kagari','miyabi'],q24:['kurumi','yuriko']});
// v0.34.13.0〜: 第1章の肉付け（初回の調査前に読む導入）
// Ver.1.09.1.60: q1の正解後の3行は、結果パネルから戦闘前ストーリー q1_ready へ移した（本文は不変）。
const FLESHOUT_LEADS=Object.freeze({q1_lead:'q1',q2_lead:'q2',q3_lead:'q3',q4_lead:'q4',q5_lead:'q5',q7_lead:'q7',q8_lead:'q8',q9_lead:'q9',q10_lead:'q10',q11_lead:'q11',q12_lead:'q12'});
const FLESHOUT_PREBATTLE=Object.freeze({q1_ready:'q1',q6_ready:'q6'});
function storyAllowed(id){
 if(id==='hero74_backlog')return hero74PendingQuestIds(S).length>0;
 if(id.startsWith('hero74_')){
  const qid=id.slice('hero74_'.length);
  return !!HERO74_ENCOUNTERS[qid]&&!!S.quests?.[qid]?.complete;
 }
 if(FLESHOUT_LEADS[id])return questNarrativeReady(QUEST_BY_ID[FLESHOUT_LEADS[id]]);
 if(FLESHOUT_PREBATTLE[id]){
  const st=investigationState(FLESHOUT_PREBATTLE[id]);
  // q1_ready は推理が当たったときの場面。当たっていないのに開くと、出撃の流れと食い違う。
  // 既読・クリア済み（旧セーブは読み込み時に既読化）は章メニューから読み返せる。
  return (st?.phase==='ready'&&(id!=='q1_ready'||st.solved))||!!S.storyFlags?.[id]||(id==='q1_ready'&&!!S.quests?.q1?.complete);
 }
 if(id==='chapter151_open')return !!S.storyFlags?.chapter150_end;
 if(id==='chapter151_end')return !!S.storyFlags?.q904;
 if(typeof CHAPTER151_STORIES!=='undefined'&&CHAPTER151_STORIES[id]){
  const hit=id.match(/^(q901|q902|q903|q904)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q901|q902|q903|q904)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter152_open')return !!S.storyFlags?.chapter151_end;
 if(id==='chapter152_end')return !!S.storyFlags?.q908;
 if(typeof CHAPTER152_STORIES!=='undefined'&&CHAPTER152_STORIES[id]){
  const hit=id.match(/^(q905|q906|q907|q908)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q905|q906|q907|q908)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter153_open')return !!S.storyFlags?.chapter152_end;
 if(id==='chapter153_end')return !!S.storyFlags?.q912;
 if(typeof CHAPTER153_STORIES!=='undefined'&&CHAPTER153_STORIES[id]){
  const hit=id.match(/^(q909|q910|q911|q912)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q909|q910|q911|q912)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter154_open')return !!S.storyFlags?.chapter153_end;
 if(id==='chapter154_end')return !!S.storyFlags?.q916;
 if(typeof CHAPTER154_STORIES!=='undefined'&&CHAPTER154_STORIES[id]){
  const hit=id.match(/^(q913|q914|q915|q916)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q913|q914|q915|q916)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter155_open')return !!S.storyFlags?.chapter154_end;
 if(id==='chapter155_end')return !!S.storyFlags?.q920;
 if(typeof CHAPTER155_STORIES!=='undefined'&&CHAPTER155_STORIES[id]){
  const hit=id.match(/^(q917|q918|q919|q920)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q917|q918|q919|q920)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter156_open')return !!S.storyFlags?.chapter155_end;
 if(id==='chapter156_end')return !!S.storyFlags?.q924;
 if(typeof CHAPTER156_STORIES!=='undefined'&&CHAPTER156_STORIES[id]){
  const hit=id.match(/^(q921|q922|q923|q924)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q921|q922|q923|q924)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 /* Ver.1.09.4.0: 第3章「白い獣の面」（第158〜167章・q929〜q968）。 */
 {const m=/^chapter(\d+)_(open|end)$/.exec(id);const c=m?Number(m[1]):0;if(c>=158&&c<=167){if(m[2]==='open')return !!S.storyFlags?.['chapter'+(c-1)+'_end'];return !!S.storyFlags?.['q'+(929+(c-158)*4+3)];}}
 {const m=/^q(\d+)(?:_(intro|pre))?$/.exec(id);const n=m?Number(m[1]):0;if(n>=929&&n<=968&&CHAPTER_STORIES[id]){const qid='q'+n;if(m[2])return m[2]==='intro'?questNarrativeReady(QUEST_BY_ID[qid]):S.investigations?.[qid]?.phase==='ready'||!!S.storyFlags?.[id];return !!S.quests?.[qid]?.complete;}}
 if(id==='chapter157_open')return !!S.storyFlags?.chapter156_end;
 if(id==='chapter157_end')return !!S.storyFlags?.q928;
 if(typeof CHAPTER157_STORIES!=='undefined'&&CHAPTER157_STORIES[id]){
  const hit=id.match(/^(q925|q926|q927|q928)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q925|q926|q927|q928)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter150_open')return !!S.storyFlags?.chapter149_end;
 if(id==='chapter150_end')return !!S.storyFlags?.q900;
 if(typeof CHAPTER150_STORIES!=='undefined'&&CHAPTER150_STORIES[id]){
  const hit=id.match(/^(q895|q896|q897|q898|q899|q900)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q895|q896|q897|q898|q899|q900)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter149_open')return !!S.storyFlags?.chapter148_end;
 if(id==='chapter149_end')return !!S.storyFlags?.q894;
 if(typeof CHAPTER149_STORIES!=='undefined'&&CHAPTER149_STORIES[id]){
  const hit=id.match(/^(q889|q890|q891|q892|q893|q894)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q889|q890|q891|q892|q893|q894)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter148_open')return !!S.storyFlags?.chapter147_end;
 if(id==='chapter148_end')return !!S.storyFlags?.q888;
 if(typeof CHAPTER148_STORIES!=='undefined'&&CHAPTER148_STORIES[id]){
  const hit=id.match(/^(q883|q884|q885|q886|q887|q888)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q883|q884|q885|q886|q887|q888)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter147_open')return !!S.storyFlags?.chapter146_end;
 if(id==='chapter147_end')return !!S.storyFlags?.q882;
 if(typeof CHAPTER147_STORIES!=='undefined'&&CHAPTER147_STORIES[id]){
  const hit=id.match(/^(q877|q878|q879|q880|q881|q882)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q877|q878|q879|q880|q881|q882)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter146_open')return !!S.storyFlags?.chapter145_end;
 if(id==='chapter146_end')return !!S.storyFlags?.q876;
 if(typeof CHAPTER146_STORIES!=='undefined'&&CHAPTER146_STORIES[id]){
  const hit=id.match(/^(q871|q872|q873|q874|q875|q876)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q871|q872|q873|q874|q875|q876)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter145_open')return !!S.storyFlags?.chapter144_end;
 if(id==='chapter145_end')return !!S.storyFlags?.q870;
 if(typeof CHAPTER145_STORIES!=='undefined'&&CHAPTER145_STORIES[id]){
  const hit=id.match(/^(q865|q866|q867|q868|q869|q870)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q865|q866|q867|q868|q869|q870)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter144_open')return !!S.storyFlags?.chapter143_end;
 if(id==='chapter144_end')return !!S.storyFlags?.q864;
 if(typeof CHAPTER144_STORIES!=='undefined'&&CHAPTER144_STORIES[id]){
  const hit=id.match(/^(q859|q860|q861|q862|q863|q864)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q859|q860|q861|q862|q863|q864)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter143_open')return !!S.storyFlags?.chapter142_end;
 if(id==='chapter143_end')return !!S.storyFlags?.q858;
 if(typeof CHAPTER143_STORIES!=='undefined'&&CHAPTER143_STORIES[id]){
  const hit=id.match(/^(q853|q854|q855|q856|q857|q858)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q853|q854|q855|q856|q857|q858)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter142_open')return !!S.storyFlags?.chapter141_end;
 if(id==='chapter142_end')return !!S.storyFlags?.q852;
 if(typeof CHAPTER142_STORIES!=='undefined'&&CHAPTER142_STORIES[id]){
  const hit=id.match(/^(q847|q848|q849|q850|q851|q852)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q847|q848|q849|q850|q851|q852)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter141_open')return !!S.storyFlags?.chapter140_end;
 if(id==='chapter141_end')return !!S.storyFlags?.q846;
 if(typeof CHAPTER141_STORIES!=='undefined'&&CHAPTER141_STORIES[id]){
  const hit=id.match(/^(q841|q842|q843|q844|q845|q846)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q841|q842|q843|q844|q845|q846)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter140_open')return !!S.storyFlags?.chapter139_end;
 if(id==='chapter140_end')return !!S.storyFlags?.q840;
 if(typeof CHAPTER140_STORIES!=='undefined'&&CHAPTER140_STORIES[id]){
  const hit=id.match(/^(q835|q836|q837|q838|q839|q840)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q835|q836|q837|q838|q839|q840)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter139_open')return !!S.storyFlags?.chapter138_end;
 if(id==='chapter139_end')return !!S.storyFlags?.q834;
 if(typeof CHAPTER139_STORIES!=='undefined'&&CHAPTER139_STORIES[id]){
  const hit=id.match(/^(q829|q830|q831|q832|q833|q834)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q829|q830|q831|q832|q833|q834)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter138_open')return !!S.storyFlags?.chapter137_end;
 if(id==='chapter138_end')return !!S.storyFlags?.q828;
 if(typeof CHAPTER138_STORIES!=='undefined'&&CHAPTER138_STORIES[id]){
  const hit=id.match(/^(q823|q824|q825|q826|q827|q828)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q823|q824|q825|q826|q827|q828)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter137_open')return !!S.storyFlags?.chapter136_end;
 if(id==='chapter137_end')return !!S.storyFlags?.q822;
 if(typeof CHAPTER137_STORIES!=='undefined'&&CHAPTER137_STORIES[id]){
  const hit=id.match(/^(q817|q818|q819|q820|q821|q822)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q817|q818|q819|q820|q821|q822)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter136_open')return !!S.storyFlags?.chapter135_end;
 if(id==='chapter136_end')return !!S.storyFlags?.q816;
 if(typeof CHAPTER136_STORIES!=='undefined'&&CHAPTER136_STORIES[id]){
  const hit=id.match(/^(q811|q812|q813|q814|q815|q816)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q811|q812|q813|q814|q815|q816)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter135_open')return !!S.storyFlags?.chapter134_end;
 if(id==='chapter135_end')return !!S.storyFlags?.q810;
 if(typeof CHAPTER135_STORIES!=='undefined'&&CHAPTER135_STORIES[id]){
  const hit=id.match(/^(q805|q806|q807|q808|q809|q810)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q805|q806|q807|q808|q809|q810)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter134_open')return !!S.storyFlags?.chapter133_end;
 if(id==='chapter134_end')return !!S.storyFlags?.q804;
 if(typeof CHAPTER134_STORIES!=='undefined'&&CHAPTER134_STORIES[id]){
  const hit=id.match(/^(q799|q800|q801|q802|q803|q804)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q799|q800|q801|q802|q803|q804)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter133_open')return !!S.storyFlags?.chapter132_end;
 if(id==='chapter133_end')return !!S.storyFlags?.q798;
 if(typeof CHAPTER133_STORIES!=='undefined'&&CHAPTER133_STORIES[id]){
  const hit=id.match(/^(q793|q794|q795|q796|q797|q798)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q793|q794|q795|q796|q797|q798)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter132_open')return !!S.storyFlags?.chapter131_end;
 if(id==='chapter132_end')return !!S.storyFlags?.q792;
 if(typeof CHAPTER132_STORIES!=='undefined'&&CHAPTER132_STORIES[id]){
  const hit=id.match(/^(q787|q788|q789|q790|q791|q792)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q787|q788|q789|q790|q791|q792)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter131_open')return !!S.storyFlags?.chapter130_end;
 if(id==='chapter131_end')return !!S.storyFlags?.q786;
 if(typeof CHAPTER131_STORIES!=='undefined'&&CHAPTER131_STORIES[id]){
  const hit=id.match(/^(q781|q782|q783|q784|q785|q786)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q781|q782|q783|q784|q785|q786)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter130_open')return !!S.storyFlags?.chapter129_end;
 if(id==='chapter130_end')return !!S.storyFlags?.q780;
 if(typeof CHAPTER130_STORIES!=='undefined'&&CHAPTER130_STORIES[id]){
  const hit=id.match(/^(q775|q776|q777|q778|q779|q780)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q775|q776|q777|q778|q779|q780)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter129_open')return !!S.storyFlags?.chapter128_end;
 if(id==='chapter129_end')return !!S.storyFlags?.q774;
 if(typeof CHAPTER129_STORIES!=='undefined'&&CHAPTER129_STORIES[id]){
  const hit=id.match(/^(q769|q770|q771|q772|q773|q774)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q769|q770|q771|q772|q773|q774)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter128_open')return !!S.storyFlags?.chapter127_end;
 if(id==='chapter128_end')return !!S.storyFlags?.q768;
 if(typeof CHAPTER128_STORIES!=='undefined'&&CHAPTER128_STORIES[id]){
  const hit=id.match(/^(q763|q764|q765|q766|q767|q768)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q763|q764|q765|q766|q767|q768)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter127_open')return !!S.storyFlags?.chapter126_end;
 if(id==='chapter127_end')return !!S.storyFlags?.q762;
 if(typeof CHAPTER127_STORIES!=='undefined'&&CHAPTER127_STORIES[id]){
  const hit=id.match(/^(q757|q758|q759|q760|q761|q762)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q757|q758|q759|q760|q761|q762)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter126_open')return !!S.storyFlags?.chapter125_end;
 if(id==='chapter126_end')return !!S.storyFlags?.q756;
 if(typeof CHAPTER126_STORIES!=='undefined'&&CHAPTER126_STORIES[id]){
  const hit=id.match(/^(q751|q752|q753|q754|q755|q756)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q751|q752|q753|q754|q755|q756)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter125_open')return !!S.storyFlags?.chapter124_end;
 if(id==='chapter125_end')return !!S.storyFlags?.q750;
 if(typeof CHAPTER125_STORIES!=='undefined'&&CHAPTER125_STORIES[id]){
  const hit=id.match(/^(q745|q746|q747|q748|q749|q750)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q745|q746|q747|q748|q749|q750)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter124_open')return !!S.storyFlags?.chapter123_end;
 if(id==='chapter124_end')return !!S.storyFlags?.q744;
 if(typeof CHAPTER124_STORIES!=='undefined'&&CHAPTER124_STORIES[id]){
  const hit=id.match(/^(q739|q740|q741|q742|q743|q744)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q739|q740|q741|q742|q743|q744)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter123_open')return !!S.storyFlags?.chapter122_end;
 if(id==='chapter123_end')return !!S.storyFlags?.q738;
 if(typeof CHAPTER123_STORIES!=='undefined'&&CHAPTER123_STORIES[id]){
  const hit=id.match(/^(q733|q734|q735|q736|q737|q738)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q733|q734|q735|q736|q737|q738)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter122_open')return !!S.storyFlags?.chapter121_end;
 if(id==='chapter122_end')return !!S.storyFlags?.q732;
 if(typeof CHAPTER122_STORIES!=='undefined'&&CHAPTER122_STORIES[id]){
  const hit=id.match(/^(q727|q728|q729|q730|q731|q732)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q727|q728|q729|q730|q731|q732)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter121_open')return !!S.storyFlags?.chapter120_end;
 if(id==='chapter121_end')return !!S.storyFlags?.q726;
 if(typeof CHAPTER121_STORIES!=='undefined'&&CHAPTER121_STORIES[id]){
  const hit=id.match(/^(q721|q722|q723|q724|q725|q726)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q721|q722|q723|q724|q725|q726)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter120_open')return !!S.storyFlags?.chapter119_end;
 if(id==='chapter120_end')return !!S.storyFlags?.q720;
 if(typeof CHAPTER120_STORIES!=='undefined'&&CHAPTER120_STORIES[id]){
  const hit=id.match(/^(q715|q716|q717|q718|q719|q720)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q715|q716|q717|q718|q719|q720)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter119_open')return !!S.storyFlags?.chapter118_end;
 if(id==='chapter119_end')return !!S.storyFlags?.q714;
 if(typeof CHAPTER119_STORIES!=='undefined'&&CHAPTER119_STORIES[id]){
  const hit=id.match(/^(q709|q710|q711|q712|q713|q714)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q709|q710|q711|q712|q713|q714)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter118_open')return !!S.storyFlags?.chapter117_end;
 if(id==='chapter118_end')return !!S.storyFlags?.q708;
 if(typeof CHAPTER118_STORIES!=='undefined'&&CHAPTER118_STORIES[id]){
  const hit=id.match(/^(q703|q704|q705|q706|q707|q708)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q703|q704|q705|q706|q707|q708)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter117_open')return !!S.storyFlags?.chapter116_end;
 if(id==='chapter117_end')return !!S.storyFlags?.q702;
 if(typeof CHAPTER117_STORIES!=='undefined'&&CHAPTER117_STORIES[id]){
  const hit=id.match(/^(q697|q698|q699|q700|q701|q702)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q697|q698|q699|q700|q701|q702)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter116_open')return !!S.storyFlags?.chapter115_end;
 if(id==='chapter116_end')return !!S.storyFlags?.q696;
 if(typeof CHAPTER116_STORIES!=='undefined'&&CHAPTER116_STORIES[id]){
  const hit=id.match(/^(q691|q692|q693|q694|q695|q696)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q691|q692|q693|q694|q695|q696)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter115_open')return !!S.storyFlags?.chapter114_end;
 if(id==='chapter115_end')return !!S.storyFlags?.q690;
 if(typeof CHAPTER115_STORIES!=='undefined'&&CHAPTER115_STORIES[id]){
  const hit=id.match(/^(q685|q686|q687|q688|q689|q690)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q685|q686|q687|q688|q689|q690)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter114_open')return !!S.storyFlags?.chapter113_end;
 if(id==='chapter114_end')return !!S.storyFlags?.q684;
 if(typeof CHAPTER114_STORIES!=='undefined'&&CHAPTER114_STORIES[id]){
  const hit=id.match(/^(q679|q680|q681|q682|q683|q684)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q679|q680|q681|q682|q683|q684)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter113_open')return !!S.storyFlags?.chapter112_end;
 if(id==='chapter113_end')return !!S.storyFlags?.q678;
 if(typeof CHAPTER113_STORIES!=='undefined'&&CHAPTER113_STORIES[id]){
  const hit=id.match(/^(q673|q674|q675|q676|q677|q678)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q673|q674|q675|q676|q677|q678)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter112_open')return !!S.storyFlags?.chapter111_end;
 if(id==='chapter112_end')return !!S.storyFlags?.q672;
 if(typeof CHAPTER112_STORIES!=='undefined'&&CHAPTER112_STORIES[id]){
  const hit=id.match(/^(q667|q668|q669|q670|q671|q672)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q667|q668|q669|q670|q671|q672)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter111_open')return !!S.storyFlags?.chapter110_end;
 if(id==='chapter111_end')return !!S.storyFlags?.q666;
 if(typeof CHAPTER111_STORIES!=='undefined'&&CHAPTER111_STORIES[id]){
  const hit=id.match(/^(q661|q662|q663|q664|q665|q666)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q661|q662|q663|q664|q665|q666)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter110_open')return !!S.storyFlags?.chapter109_end;
 if(id==='chapter110_end')return !!S.storyFlags?.q660;
 if(typeof CHAPTER110_STORIES!=='undefined'&&CHAPTER110_STORIES[id]){
  const hit=id.match(/^(q655|q656|q657|q658|q659|q660)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q655|q656|q657|q658|q659|q660)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter109_open')return !!S.storyFlags?.chapter108_end;
 if(id==='chapter109_end')return !!S.storyFlags?.q654;
 if(typeof CHAPTER109_STORIES!=='undefined'&&CHAPTER109_STORIES[id]){
  const hit=id.match(/^(q649|q650|q651|q652|q653|q654)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q649|q650|q651|q652|q653|q654)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter108_open')return !!S.storyFlags?.chapter107_end;
 if(id==='chapter108_end')return !!S.storyFlags?.q648;
 if(typeof CHAPTER108_STORIES!=='undefined'&&CHAPTER108_STORIES[id]){
  const hit=id.match(/^(q643|q644|q645|q646|q647|q648)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q643|q644|q645|q646|q647|q648)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter107_open')return !!S.storyFlags?.chapter106_end;
 if(id==='chapter107_end')return !!S.storyFlags?.q642;
 if(typeof CHAPTER107_STORIES!=='undefined'&&CHAPTER107_STORIES[id]){
  const hit=id.match(/^(q637|q638|q639|q640|q641|q642)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q637|q638|q639|q640|q641|q642)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter106_open')return !!S.storyFlags?.chapter105_end;
 if(id==='chapter106_end')return !!S.storyFlags?.q636;
 if(typeof CHAPTER106_STORIES!=='undefined'&&CHAPTER106_STORIES[id]){
  const hit=id.match(/^(q631|q632|q633|q634|q635|q636)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q631|q632|q633|q634|q635|q636)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter105_open')return !!S.storyFlags?.chapter104_end;
 if(id==='chapter105_end')return !!S.storyFlags?.q630;
 if(typeof CHAPTER105_STORIES!=='undefined'&&CHAPTER105_STORIES[id]){
  const hit=id.match(/^(q625|q626|q627|q628|q629|q630)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q625|q626|q627|q628|q629|q630)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter104_open')return !!S.storyFlags?.chapter103_end;
 if(id==='chapter104_end')return !!S.storyFlags?.q624;
 if(typeof CHAPTER104_STORIES!=='undefined'&&CHAPTER104_STORIES[id]){
  const hit=id.match(/^(q619|q620|q621|q622|q623|q624)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q619|q620|q621|q622|q623|q624)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter103_open')return !!S.storyFlags?.chapter102_end;
 if(id==='chapter103_end')return !!S.storyFlags?.q618;
 if(typeof CHAPTER103_STORIES!=='undefined'&&CHAPTER103_STORIES[id]){
  const hit=id.match(/^(q613|q614|q615|q616|q617|q618)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q613|q614|q615|q616|q617|q618)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter102_open')return !!S.storyFlags?.chapter101_end;
 if(id==='chapter102_end')return !!S.storyFlags?.q612;
 if(typeof CHAPTER102_STORIES!=='undefined'&&CHAPTER102_STORIES[id]){
  const hit=id.match(/^(q607|q608|q609|q610|q611|q612)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q607|q608|q609|q610|q611|q612)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter101_open')return !!S.storyFlags?.chapter100_end;
 if(id==='chapter101_end')return !!S.storyFlags?.q606;
 if(typeof CHAPTER101_STORIES!=='undefined'&&CHAPTER101_STORIES[id]){
  const hit=id.match(/^(q601|q602|q603|q604|q605|q606)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q601|q602|q603|q604|q605|q606)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter100_open')return !!S.storyFlags?.chapter99_end;
 if(id==='chapter100_end')return !!S.storyFlags?.q600;
 if(typeof CHAPTER100_STORIES!=='undefined'&&CHAPTER100_STORIES[id]){
  const hit=id.match(/^(q595|q596|q597|q598|q599|q600)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q595|q596|q597|q598|q599|q600)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter99_open')return !!S.storyFlags?.chapter98_end;
 if(id==='chapter99_end')return !!S.storyFlags?.q594;
 if(typeof CHAPTER99_STORIES!=='undefined'&&CHAPTER99_STORIES[id]){
  const hit=id.match(/^(q589|q590|q591|q592|q593|q594)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q589|q590|q591|q592|q593|q594)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter98_open')return !!S.storyFlags?.chapter97_end;
 if(id==='chapter98_end')return !!S.storyFlags?.q588;
 if(typeof CHAPTER98_STORIES!=='undefined'&&CHAPTER98_STORIES[id]){
  const hit=id.match(/^(q583|q584|q585|q586|q587|q588)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q583|q584|q585|q586|q587|q588)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter97_open')return !!S.storyFlags?.chapter96_end;
 if(id==='chapter97_end')return !!S.storyFlags?.q582;
 if(typeof CHAPTER97_STORIES!=='undefined'&&CHAPTER97_STORIES[id]){
  const hit=id.match(/^(q577|q578|q579|q580|q581|q582)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q577|q578|q579|q580|q581|q582)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter96_open')return !!S.storyFlags?.chapter95_end;
 if(id==='chapter96_end')return !!S.storyFlags?.q576;
 if(typeof CHAPTER96_STORIES!=='undefined'&&CHAPTER96_STORIES[id]){
  const hit=id.match(/^(q571|q572|q573|q574|q575|q576)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q571|q572|q573|q574|q575|q576)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter95_open')return !!S.storyFlags?.chapter94_end;
 if(id==='chapter95_end')return !!S.storyFlags?.q570;
 if(typeof CHAPTER95_STORIES!=='undefined'&&CHAPTER95_STORIES[id]){
  const hit=id.match(/^(q565|q566|q567|q568|q569|q570)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q565|q566|q567|q568|q569|q570)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter94_open')return !!S.storyFlags?.chapter93_end;
 if(id==='chapter94_end')return !!S.storyFlags?.q564;
 if(typeof CHAPTER94_STORIES!=='undefined'&&CHAPTER94_STORIES[id]){
  const hit=id.match(/^(q559|q560|q561|q562|q563|q564)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q559|q560|q561|q562|q563|q564)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter93_open')return !!S.storyFlags?.chapter92_end;
 if(id==='chapter93_end')return !!S.storyFlags?.q558;
 if(typeof CHAPTER93_STORIES!=='undefined'&&CHAPTER93_STORIES[id]){
  const hit=id.match(/^(q553|q554|q555|q556|q557|q558)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q553|q554|q555|q556|q557|q558)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter92_open')return !!S.storyFlags?.chapter91_end;
 if(id==='chapter92_end')return !!S.storyFlags?.q552;
 if(typeof CHAPTER92_STORIES!=='undefined'&&CHAPTER92_STORIES[id]){
  const hit=id.match(/^(q547|q548|q549|q550|q551|q552)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q547|q548|q549|q550|q551|q552)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter91_open')return !!S.storyFlags?.chapter90_end;
 if(id==='chapter91_end')return !!S.storyFlags?.q546;
 if(typeof CHAPTER91_STORIES!=='undefined'&&CHAPTER91_STORIES[id]){
  const hit=id.match(/^(q541|q542|q543|q544|q545|q546)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q541|q542|q543|q544|q545|q546)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter90_open')return !!S.storyFlags?.chapter89_end;
 if(id==='chapter90_end')return !!S.storyFlags?.q540;
 if(typeof CHAPTER90_STORIES!=='undefined'&&CHAPTER90_STORIES[id]){
  const hit=id.match(/^(q535|q536|q537|q538|q539|q540)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q535|q536|q537|q538|q539|q540)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter89_open')return !!S.storyFlags?.chapter88_end;
 if(id==='chapter89_end')return !!S.storyFlags?.q534;
 if(typeof CHAPTER89_STORIES!=='undefined'&&CHAPTER89_STORIES[id]){
  const hit=id.match(/^(q529|q530|q531|q532|q533|q534)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q529|q530|q531|q532|q533|q534)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter88_open')return !!S.storyFlags?.chapter87_end;
 if(id==='chapter88_end')return !!S.storyFlags?.q528;
 if(typeof CHAPTER88_STORIES!=='undefined'&&CHAPTER88_STORIES[id]){
  const hit=id.match(/^(q523|q524|q525|q526|q527|q528)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q523|q524|q525|q526|q527|q528)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter87_open')return !!S.storyFlags?.chapter86_end;
 if(id==='chapter87_end')return !!S.storyFlags?.q522;
 if(typeof CHAPTER87_STORIES!=='undefined'&&CHAPTER87_STORIES[id]){
  const hit=id.match(/^(q517|q518|q519|q520|q521|q522)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q517|q518|q519|q520|q521|q522)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter86_open')return !!S.storyFlags?.chapter85_end;
 if(id==='chapter86_end')return !!S.storyFlags?.q516;
 if(typeof CHAPTER86_STORIES!=='undefined'&&CHAPTER86_STORIES[id]){
  const hit=id.match(/^(q511|q512|q513|q514|q515|q516)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q511|q512|q513|q514|q515|q516)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter85_open')return !!S.storyFlags?.chapter84_end;
 if(id==='chapter85_end')return !!S.storyFlags?.q510;
 if(typeof CHAPTER85_STORIES!=='undefined'&&CHAPTER85_STORIES[id]){
  const hit=id.match(/^(q505|q506|q507|q508|q509|q510)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q505|q506|q507|q508|q509|q510)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter84_open')return !!S.storyFlags?.chapter83_end;
 if(id==='chapter84_end')return !!S.storyFlags?.q504;
 if(typeof CHAPTER84_STORIES!=='undefined'&&CHAPTER84_STORIES[id]){
  const hit=id.match(/^(q499|q500|q501|q502|q503|q504)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q499|q500|q501|q502|q503|q504)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter83_open')return !!S.storyFlags?.chapter82_end;
 if(id==='chapter83_end')return !!S.storyFlags?.q498;
 if(typeof CHAPTER83_STORIES!=='undefined'&&CHAPTER83_STORIES[id]){
  const hit=id.match(/^(q493|q494|q495|q496|q497|q498)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q493|q494|q495|q496|q497|q498)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter82_open')return !!S.storyFlags?.chapter81_end;
 if(id==='chapter82_end')return !!S.storyFlags?.q492;
 if(typeof CHAPTER82_STORIES!=='undefined'&&CHAPTER82_STORIES[id]){
  const hit=id.match(/^(q487|q488|q489|q490|q491|q492)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q487|q488|q489|q490|q491|q492)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter81_open')return !!S.storyFlags?.chapter80_end;
 if(id==='chapter81_end')return !!S.storyFlags?.q486;
 if(typeof CHAPTER81_STORIES!=='undefined'&&CHAPTER81_STORIES[id]){
  const hit=id.match(/^(q481|q482|q483|q484|q485|q486)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q481|q482|q483|q484|q485|q486)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter80_open')return !!S.storyFlags?.chapter79_end;
 if(id==='chapter80_end')return !!S.storyFlags?.q480;
 if(typeof CHAPTER80_STORIES!=='undefined'&&CHAPTER80_STORIES[id]){
  const hit=id.match(/^(q475|q476|q477|q478|q479|q480)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q475|q476|q477|q478|q479|q480)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter79_open')return !!S.storyFlags?.chapter78_end;
 if(id==='chapter79_end')return !!S.storyFlags?.q474;
 if(typeof CHAPTER79_STORIES!=='undefined'&&CHAPTER79_STORIES[id]){
  const hit=id.match(/^(q469|q470|q471|q472|q473|q474)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q469|q470|q471|q472|q473|q474)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter78_open')return !!S.storyFlags?.chapter77_end;
 if(id==='chapter78_end')return !!S.storyFlags?.q468;
 if(typeof CHAPTER78_STORIES!=='undefined'&&CHAPTER78_STORIES[id]){
  const hit=id.match(/^(q463|q464|q465|q466|q467|q468)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q463|q464|q465|q466|q467|q468)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter77_open')return !!S.storyFlags?.chapter76_end;
 if(id==='chapter77_end')return !!S.storyFlags?.q462;
 if(typeof CHAPTER77_STORIES!=='undefined'&&CHAPTER77_STORIES[id]){
  const hit=id.match(/^(q457|q458|q459|q460|q461|q462)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q457|q458|q459|q460|q461|q462)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter76_open')return !!S.storyFlags?.chapter75_end;
 if(id==='chapter76_end')return !!S.storyFlags?.q456;
 if(typeof CHAPTER76_STORIES!=='undefined'&&CHAPTER76_STORIES[id]){
  const hit=id.match(/^(q451|q452|q453|q454|q455|q456)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q451|q452|q453|q454|q455|q456)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter75_open')return !!S.storyFlags?.chapter74_end;
 if(id==='chapter75_end')return !!S.storyFlags?.q450;
 if(typeof CHAPTER75_STORIES!=='undefined'&&CHAPTER75_STORIES[id]){
  const hit=id.match(/^(q445|q446|q447|q448|q449|q450)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q445|q446|q447|q448|q449|q450)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter74_open')return !!S.storyFlags?.chapter73_end;
 if(id==='chapter74_end')return !!S.storyFlags?.q444;
 if(typeof CHAPTER74_STORIES!=='undefined'&&CHAPTER74_STORIES[id]){
  const hit=id.match(/^(q439|q440|q441|q442|q443|q444)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q439|q440|q441|q442|q443|q444)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter73_open')return !!S.storyFlags?.chapter72_end;
 if(id==='chapter73_end')return !!S.storyFlags?.q438;
 if(typeof CHAPTER73_STORIES!=='undefined'&&CHAPTER73_STORIES[id]){
  const hit=id.match(/^(q433|q434|q435|q436|q437|q438)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q433|q434|q435|q436|q437|q438)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter72_open')return !!S.storyFlags?.chapter71_end;
 if(id==='chapter72_end')return !!S.storyFlags?.q432;
 if(typeof CHAPTER72_STORIES!=='undefined'&&CHAPTER72_STORIES[id]){
  const hit=id.match(/^(q427|q428|q429|q430|q431|q432)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q427|q428|q429|q430|q431|q432)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter71_open')return !!S.storyFlags?.chapter70_end;
 if(id==='chapter71_end')return !!S.storyFlags?.q426;
 if(typeof CHAPTER71_STORIES!=='undefined'&&CHAPTER71_STORIES[id]){
  const hit=id.match(/^(q421|q422|q423|q424|q425|q426)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q421|q422|q423|q424|q425|q426)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter70_open')return !!S.storyFlags?.chapter69_end;
 if(id==='chapter70_end')return !!S.storyFlags?.q420;
 if(typeof CHAPTER70_STORIES!=='undefined'&&CHAPTER70_STORIES[id]){
  const hit=id.match(/^(q415|q416|q417|q418|q419|q420)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q415|q416|q417|q418|q419|q420)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter69_open')return !!S.storyFlags?.chapter68_end;
 if(id==='chapter69_end')return !!S.storyFlags?.q414;
 if(typeof CHAPTER69_STORIES!=='undefined'&&CHAPTER69_STORIES[id]){
  const hit=id.match(/^(q409|q410|q411|q412|q413|q414)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q409|q410|q411|q412|q413|q414)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter68_open')return !!S.storyFlags?.chapter67_end;
 if(id==='chapter68_end')return !!S.storyFlags?.q408;
 if(typeof CHAPTER68_STORIES!=='undefined'&&CHAPTER68_STORIES[id]){
  const hit=id.match(/^(q403|q404|q405|q406|q407|q408)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q403|q404|q405|q406|q407|q408)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter67_open')return !!S.storyFlags?.chapter66_end;
 if(id==='chapter67_end')return !!S.storyFlags?.q402;
 if(typeof CHAPTER67_STORIES!=='undefined'&&CHAPTER67_STORIES[id]){
  const hit=id.match(/^(q397|q398|q399|q400|q401|q402)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q397|q398|q399|q400|q401|q402)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter66_open')return !!S.storyFlags?.chapter65_end;
 if(id==='chapter66_end')return !!S.storyFlags?.q396;
 if(typeof CHAPTER66_STORIES!=='undefined'&&CHAPTER66_STORIES[id]){
  const hit=id.match(/^(q391|q392|q393|q394|q395|q396)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q391|q392|q393|q394|q395|q396)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter65_open')return !!S.storyFlags?.chapter64_end;
 if(id==='chapter65_end')return !!S.storyFlags?.q390;
 if(typeof CHAPTER65_STORIES!=='undefined'&&CHAPTER65_STORIES[id]){
  const hit=id.match(/^(q385|q386|q387|q388|q389|q390)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q385|q386|q387|q388|q389|q390)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter64_open')return !!S.storyFlags?.chapter63_end;
 if(id==='chapter64_end')return !!S.storyFlags?.q384;
 if(typeof CHAPTER64_STORIES!=='undefined'&&CHAPTER64_STORIES[id]){
  const hit=id.match(/^(q379|q380|q381|q382|q383|q384)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q379|q380|q381|q382|q383|q384)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter63_open')return !!S.storyFlags?.chapter62_end;
 if(id==='chapter63_end')return !!S.storyFlags?.q378;
 if(typeof CHAPTER63_STORIES!=='undefined'&&CHAPTER63_STORIES[id]){
  const hit=id.match(/^(q373|q374|q375|q376|q377|q378)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q373|q374|q375|q376|q377|q378)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter62_open')return !!S.storyFlags?.chapter61_end;
 if(id==='chapter62_end')return !!S.storyFlags?.q372;
 if(typeof CHAPTER62_STORIES!=='undefined'&&CHAPTER62_STORIES[id]){
  const hit=id.match(/^(q367|q368|q369|q370|q371|q372)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q367|q368|q369|q370|q371|q372)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter61_open')return !!S.storyFlags?.chapter60_end;
 if(id==='chapter61_end')return !!S.storyFlags?.q366;
 if(typeof CHAPTER61_STORIES!=='undefined'&&CHAPTER61_STORIES[id]){
  const hit=id.match(/^(q361|q362|q363|q364|q365|q366)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q361|q362|q363|q364|q365|q366)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter60_open')return !!S.storyFlags?.chapter59_end;
 if(id==='chapter60_end')return !!S.storyFlags?.q360;
 if(typeof CHAPTER60_STORIES!=='undefined'&&CHAPTER60_STORIES[id]){
  const hit=id.match(/^(q355|q356|q357|q358|q359|q360)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q355|q356|q357|q358|q359|q360)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter59_open')return !!S.storyFlags?.chapter58_end;
 if(id==='chapter59_end')return !!S.storyFlags?.q354;
 if(typeof CHAPTER59_STORIES!=='undefined'&&CHAPTER59_STORIES[id]){
  const hit=id.match(/^(q349|q350|q351|q352|q353|q354)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q349|q350|q351|q352|q353|q354)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter58_open')return !!S.storyFlags?.chapter57_end;
 if(id==='chapter58_end')return !!S.storyFlags?.q348;
 if(typeof CHAPTER58_STORIES!=='undefined'&&CHAPTER58_STORIES[id]){
  const hit=id.match(/^(q343|q344|q345|q346|q347|q348)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q343|q344|q345|q346|q347|q348)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter57_open')return !!S.storyFlags?.chapter56_end;
 if(id==='chapter57_end')return !!S.storyFlags?.q342;
 if(typeof CHAPTER57_STORIES!=='undefined'&&CHAPTER57_STORIES[id]){
  const hit=id.match(/^(q337|q338|q339|q340|q341|q342)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q337|q338|q339|q340|q341|q342)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter56_open')return !!S.storyFlags?.chapter55_end;
 if(id==='chapter56_end')return !!S.storyFlags?.q336;
 if(typeof CHAPTER56_STORIES!=='undefined'&&CHAPTER56_STORIES[id]){
  const hit=id.match(/^(q331|q332|q333|q334|q335|q336)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q331|q332|q333|q334|q335|q336)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter55_open')return !!S.storyFlags?.chapter54_end;
 if(id==='chapter55_end')return !!S.storyFlags?.q330;
 if(typeof CHAPTER55_STORIES!=='undefined'&&CHAPTER55_STORIES[id]){
  const hit=id.match(/^(q325|q326|q327|q328|q329|q330)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q325|q326|q327|q328|q329|q330)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter54_open')return !!S.storyFlags?.chapter53_end;
 if(id==='chapter54_end')return !!S.storyFlags?.q324;
 if(typeof CHAPTER54_STORIES!=='undefined'&&CHAPTER54_STORIES[id]){
  const hit=id.match(/^(q319|q320|q321|q322|q323|q324)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q319|q320|q321|q322|q323|q324)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter53_open')return !!S.storyFlags?.chapter52_end;
 if(id==='chapter53_end')return !!S.storyFlags?.q318;
 if(typeof CHAPTER53_STORIES!=='undefined'&&CHAPTER53_STORIES[id]){
  const hit=id.match(/^(q313|q314|q315|q316|q317|q318)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q313|q314|q315|q316|q317|q318)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter52_open')return !!S.storyFlags?.chapter51_end;
 if(id==='chapter52_end')return !!S.storyFlags?.q312;
 if(typeof CHAPTER52_STORIES!=='undefined'&&CHAPTER52_STORIES[id]){
  const hit=id.match(/^(q307|q308|q309|q310|q311|q312)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q307|q308|q309|q310|q311|q312)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter51_open')return !!S.storyFlags?.chapter50_end;
 if(id==='chapter51_end')return !!S.storyFlags?.q306;
 if(typeof CHAPTER51_STORIES!=='undefined'&&CHAPTER51_STORIES[id]){
  const hit=id.match(/^(q301|q302|q303|q304|q305|q306)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q301|q302|q303|q304|q305|q306)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter50_open')return !!S.storyFlags?.chapter49_end;
 if(id==='chapter50_end')return !!S.storyFlags?.q300;
 if(typeof CHAPTER50_STORIES!=='undefined'&&CHAPTER50_STORIES[id]){
  const hit=id.match(/^(q295|q296|q297|q298|q299|q300)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q295|q296|q297|q298|q299|q300)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter49_open')return !!S.storyFlags?.chapter48_end;
 if(id==='chapter49_end')return !!S.storyFlags?.q294;
 if(typeof CHAPTER49_STORIES!=='undefined'&&CHAPTER49_STORIES[id]){
  const hit=id.match(/^(q289|q290|q291|q292|q293|q294)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q289|q290|q291|q292|q293|q294)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter48_open')return !!S.storyFlags?.chapter47_end;
 if(id==='chapter48_end')return !!S.storyFlags?.q288;
 if(typeof CHAPTER48_STORIES!=='undefined'&&CHAPTER48_STORIES[id]){
  const hit=id.match(/^(q283|q284|q285|q286|q287|q288)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q283|q284|q285|q286|q287|q288)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter47_open')return !!S.storyFlags?.chapter46_end;
 if(id==='chapter47_end')return !!S.storyFlags?.q282;
 if(typeof CHAPTER47_STORIES!=='undefined'&&CHAPTER47_STORIES[id]){
  const hit=id.match(/^(q277|q278|q279|q280|q281|q282)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q277|q278|q279|q280|q281|q282)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter46_open')return !!S.storyFlags?.chapter45_end;
 if(id==='chapter46_end')return !!S.storyFlags?.q276;
 if(typeof CHAPTER46_STORIES!=='undefined'&&CHAPTER46_STORIES[id]){
  const hit=id.match(/^(q271|q272|q273|q274|q275|q276)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q271|q272|q273|q274|q275|q276)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter45_open')return !!S.storyFlags?.chapter44_end;
 if(id==='chapter45_end')return !!S.storyFlags?.q270;
 if(typeof CHAPTER45_STORIES!=='undefined'&&CHAPTER45_STORIES[id]){
  const hit=id.match(/^(q265|q266|q267|q268|q269|q270)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q265|q266|q267|q268|q269|q270)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter44_open')return !!S.storyFlags?.chapter43_end;
 if(id==='chapter44_end')return !!S.storyFlags?.q264;
 if(typeof CHAPTER44_STORIES!=='undefined'&&CHAPTER44_STORIES[id]){
  const hit=id.match(/^(q259|q260|q261|q262|q263|q264)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q259|q260|q261|q262|q263|q264)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter43_open')return !!S.storyFlags?.chapter42_end;
 if(id==='chapter43_end')return !!S.storyFlags?.q258;
 if(typeof CHAPTER43_STORIES!=='undefined'&&CHAPTER43_STORIES[id]){
  const hit=id.match(/^(q253|q254|q255|q256|q257|q258)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q253|q254|q255|q256|q257|q258)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter42_open')return !!S.storyFlags?.chapter41_end;
 if(id==='chapter42_end')return !!S.storyFlags?.q252;
 if(typeof CHAPTER42_STORIES!=='undefined'&&CHAPTER42_STORIES[id]){
  const hit=id.match(/^(q247|q248|q249|q250|q251|q252)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q247|q248|q249|q250|q251|q252)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter41_open')return !!S.storyFlags?.chapter40_end;
 if(id==='chapter41_end')return !!S.storyFlags?.q246;
 if(typeof CHAPTER41_STORIES!=='undefined'&&CHAPTER41_STORIES[id]){
  const hit=id.match(/^(q241|q242|q243|q244|q245|q246)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q241|q242|q243|q244|q245|q246)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter40_open')return !!S.storyFlags?.chapter39_end;
 if(id==='chapter40_end')return !!S.storyFlags?.q240;
 if(typeof CHAPTER40_STORIES!=='undefined'&&CHAPTER40_STORIES[id]){
  const hit=id.match(/^(q235|q236|q237|q238|q239|q240)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q235|q236|q237|q238|q239|q240)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter39_open')return !!S.storyFlags?.chapter38_end;
 if(id==='chapter39_end')return !!S.storyFlags?.q234;
 if(typeof CHAPTER39_STORIES!=='undefined'&&CHAPTER39_STORIES[id]){
  const hit=id.match(/^(q229|q230|q231|q232|q233|q234)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q229|q230|q231|q232|q233|q234)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter38_open')return !!S.storyFlags?.chapter37_end;
 if(id==='chapter38_end')return !!S.storyFlags?.q228;
 if(typeof CHAPTER38_STORIES!=='undefined'&&CHAPTER38_STORIES[id]){
  const hit=id.match(/^(q223|q224|q225|q226|q227|q228)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q223|q224|q225|q226|q227|q228)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter37_open')return !!S.storyFlags?.chapter36_end;
 if(id==='chapter37_end')return !!S.storyFlags?.q222;
 if(typeof CHAPTER37_STORIES!=='undefined'&&CHAPTER37_STORIES[id]){
  const hit=id.match(/^(q217|q218|q219|q220|q221|q222)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q217|q218|q219|q220|q221|q222)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter36_open')return !!S.storyFlags?.chapter35_end;
 if(id==='chapter36_end')return !!S.storyFlags?.q216;
 if(typeof CHAPTER36_STORIES!=='undefined'&&CHAPTER36_STORIES[id]){
  const hit=id.match(/^(q211|q212|q213|q214|q215|q216)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q211|q212|q213|q214|q215|q216)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter35_open')return !!S.storyFlags?.chapter34_end;
 if(id==='chapter35_end')return !!S.storyFlags?.q210;
 if(typeof CHAPTER35_STORIES!=='undefined'&&CHAPTER35_STORIES[id]){
  const hit=id.match(/^(q205|q206|q207|q208|q209|q210)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q205|q206|q207|q208|q209|q210)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter34_open')return !!S.storyFlags?.chapter33_end;
 if(id==='chapter34_end')return !!S.storyFlags?.q204;
 if(typeof CHAPTER34_STORIES!=='undefined'&&CHAPTER34_STORIES[id]){
  const hit=id.match(/^(q199|q200|q201|q202|q203|q204)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q199|q200|q201|q202|q203|q204)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter33_open')return !!S.storyFlags?.chapter32_end;
 if(id==='chapter33_end')return !!S.storyFlags?.q198;
 if(typeof CHAPTER33_STORIES!=='undefined'&&CHAPTER33_STORIES[id]){
  const hit=id.match(/^(q193|q194|q195|q196|q197|q198)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q193|q194|q195|q196|q197|q198)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter32_open')return !!S.storyFlags?.chapter31_end;
 if(id==='chapter32_end')return !!S.storyFlags?.q192;
 if(typeof CHAPTER32_STORIES!=='undefined'&&CHAPTER32_STORIES[id]){
  const hit=id.match(/^(q187|q188|q189|q190|q191|q192)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q187|q188|q189|q190|q191|q192)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter31_open')return !!S.storyFlags?.chapter30_end;
 if(id==='chapter31_end')return !!S.storyFlags?.q186;
 if(typeof CHAPTER31_STORIES!=='undefined'&&CHAPTER31_STORIES[id]){
  const hit=id.match(/^(q181|q182|q183|q184|q185|q186)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q181|q182|q183|q184|q185|q186)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter30_open')return !!S.storyFlags?.chapter29_end;
 if(id==='chapter30_end')return !!S.storyFlags?.q180;
 if(typeof CHAPTER30_STORIES!=='undefined'&&CHAPTER30_STORIES[id]){
  const hit=id.match(/^(q175|q176|q177|q178|q179|q180)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q175|q176|q177|q178|q179|q180)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter29_open')return !!S.storyFlags?.chapter28_end;
 if(id==='chapter29_end')return !!S.storyFlags?.q174;
 if(typeof CHAPTER29_STORIES!=='undefined'&&CHAPTER29_STORIES[id]){
  const hit=id.match(/^(q169|q170|q171|q172|q173|q174)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q169|q170|q171|q172|q173|q174)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter28_open')return !!S.storyFlags?.chapter27_end;
 if(id==='chapter28_end')return !!S.storyFlags?.q168;
 if(typeof CHAPTER28_STORIES!=='undefined'&&CHAPTER28_STORIES[id]){
  const hit=id.match(/^(q163|q164|q165|q166|q167|q168)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q163|q164|q165|q166|q167|q168)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter27_open')return !!S.storyFlags?.chapter26_end;
 if(id==='chapter27_end')return !!S.storyFlags?.q162;
 if(typeof CHAPTER27_STORIES!=='undefined'&&CHAPTER27_STORIES[id]){
  const hit=id.match(/^(q157|q158|q159|q160|q161|q162)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q157|q158|q159|q160|q161|q162)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter26_open')return !!S.storyFlags?.chapter25_end;
 if(id==='chapter26_end')return !!S.storyFlags?.q156;
 if(typeof CHAPTER26_STORIES!=='undefined'&&CHAPTER26_STORIES[id]){
  const hit=id.match(/^(q151|q152|q153|q154|q155|q156)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q151|q152|q153|q154|q155|q156)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter25_open')return !!S.storyFlags?.chapter24_end;
 if(id==='chapter25_end')return !!S.storyFlags?.q150;
 if(typeof CHAPTER25_STORIES!=='undefined'&&CHAPTER25_STORIES[id]){
  const hit=id.match(/^(q145|q146|q147|q148|q149|q150)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q145|q146|q147|q148|q149|q150)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter24_open')return !!S.storyFlags?.chapter23_end;
 if(id==='chapter24_end')return !!S.storyFlags?.q144;
 if(typeof CHAPTER24_STORIES!=='undefined'&&CHAPTER24_STORIES[id]){
  const hit=id.match(/^(q139|q140|q141|q142|q143|q144)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q139|q140|q141|q142|q143|q144)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter23_open')return !!S.storyFlags?.chapter22_end;
 if(id==='chapter23_end')return !!S.storyFlags?.q138;
 if(typeof CHAPTER23_STORIES!=='undefined'&&CHAPTER23_STORIES[id]){
  const hit=id.match(/^(q133|q134|q135|q136|q137|q138)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q133|q134|q135|q136|q137|q138)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter22_open')return !!S.storyFlags?.chapter21_end;
 if(id==='chapter22_end')return !!S.storyFlags?.q132;
 if(typeof CHAPTER22_STORIES!=='undefined'&&CHAPTER22_STORIES[id]){
  const hit=id.match(/^(q127|q128|q129|q130|q131|q132)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q127|q128|q129|q130|q131|q132)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter21_open')return !!S.storyFlags?.chapter20_end;
 if(id==='chapter21_end')return !!S.storyFlags?.q126;
 if(typeof CHAPTER21_STORIES!=='undefined'&&CHAPTER21_STORIES[id]){
  const hit=id.match(/^(q121|q122|q123|q124|q125|q126)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q121|q122|q123|q124|q125|q126)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter20_open')return !!S.storyFlags?.chapter19_end;
 if(id==='chapter20_end')return !!S.storyFlags?.q120;
 if(typeof CHAPTER20_STORIES!=='undefined'&&CHAPTER20_STORIES[id]){
  const hit=id.match(/^(q115|q116|q117|q118|q119|q120)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q115|q116|q117|q118|q119|q120)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter19_open')return !!S.storyFlags?.chapter18_end;
 if(id==='chapter19_end')return !!S.storyFlags?.q114;
 if(typeof CHAPTER19_STORIES!=='undefined'&&CHAPTER19_STORIES[id]){
  const hit=id.match(/^(q109|q110|q111|q112|q113|q114)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q109|q110|q111|q112|q113|q114)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter18_open')return !!S.storyFlags?.chapter17_end;
 if(id==='chapter18_end')return !!S.storyFlags?.q108;
 if(typeof CHAPTER18_STORIES!=='undefined'&&CHAPTER18_STORIES[id]){
  const hit=id.match(/^(q103|q104|q105|q106|q107|q108)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q103|q104|q105|q106|q107|q108)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter17_open')return !!S.storyFlags?.chapter16_end;
 if(id==='chapter17_end')return !!S.storyFlags?.q102;
 if(typeof CHAPTER17_STORIES!=='undefined'&&CHAPTER17_STORIES[id]){
  const hit=id.match(/^(q97|q98|q99|q100|q101|q102)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q97|q98|q99|q100|q101|q102)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter16_open')return !!S.storyFlags?.chapter15_end;
 if(id==='chapter16_end')return !!S.storyFlags?.q96;
 if(typeof CHAPTER16_STORIES!=='undefined'&&CHAPTER16_STORIES[id]){
  const hit=id.match(/^(q91|q92|q93|q94|q95|q96)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q91|q92|q93|q94|q95|q96)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter15_open')return !!S.storyFlags?.chapter14_end;
 if(id==='chapter15_end')return !!S.storyFlags?.q90;
 if(typeof CHAPTER15_STORIES!=='undefined'&&CHAPTER15_STORIES[id]){
  const hit=id.match(/^(q85|q86|q87|q88|q89|q90)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q85|q86|q87|q88|q89|q90)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter14_open')return !!S.storyFlags?.chapter13_end;
 if(id==='chapter14_end')return !!S.storyFlags?.q84;
 if(typeof CHAPTER14_STORIES!=='undefined'&&CHAPTER14_STORIES[id]){
  const hit=id.match(/^(q79|q80|q81|q82|q83|q84)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q79|q80|q81|q82|q83|q84)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter13_open')return !!S.storyFlags?.chapter12_end;
 if(id==='chapter13_end')return !!S.storyFlags?.q78;
 if(typeof CHAPTER13_STORIES!=='undefined'&&CHAPTER13_STORIES[id]){
  const hit=id.match(/^(q73|q74|q75|q76|q77|q78)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q73|q74|q75|q76|q77|q78)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter12_open')return !!S.storyFlags?.chapter11_end;
 if(id==='chapter12_end')return !!S.storyFlags?.q72;
 if(typeof CHAPTER12_STORIES!=='undefined'&&CHAPTER12_STORIES[id]){
  const hit=id.match(/^(q67|q68|q69|q70|q71|q72)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q67|q68|q69|q70|q71|q72)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter11_open')return !!S.storyFlags?.chapter10_end;
 if(id==='chapter11_end')return !!S.storyFlags?.q66;
 if(typeof CHAPTER11_STORIES!=='undefined'&&CHAPTER11_STORIES[id]){
  const hit=id.match(/^(q6[1-6])_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^q6[1-6]$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter10_open')return !!S.storyFlags?.chapter9_end;
 if(id==='chapter10_end')return !!S.storyFlags?.q60;
 if(typeof CHAPTER10_STORIES!=='undefined'&&CHAPTER10_STORIES[id]){
  const hit=id.match(/^(q5[5-9]|q60)_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q5[5-9]|q60)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter9_open')return !!S.storyFlags?.chapter8_end;
 if(id==='chapter9_end')return !!S.storyFlags?.q54;
 if(typeof CHAPTER9_STORIES!=='undefined'&&CHAPTER9_STORIES[id]){
  const hit=id.match(/^(q49|q5[0-4])_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q49|q5[0-4])$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter8_open')return !!S.storyFlags?.chapter7_end;
 if(id==='chapter8_end')return !!S.storyFlags?.q48;
 if(typeof CHAPTER8_STORIES!=='undefined'&&CHAPTER8_STORIES[id]){
  const hit=id.match(/^(q4[3-8])_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^q4[3-8]$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter7_open')return !!S.storyFlags?.chapter6_end;
 if(id==='chapter7_end')return !!S.storyFlags?.q42;
 if(typeof CHAPTER7_STORIES!=='undefined'&&CHAPTER7_STORIES[id]){
  const hit=id.match(/^(q3[7-9]|q4[0-2])_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^(q3[7-9]|q4[0-2])$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter6_open')return !!S.storyFlags?.chapter5_end;
 if(id==='chapter6_end')return !!S.storyFlags?.q36;
 if(typeof CHAPTER6_STORIES!=='undefined'&&CHAPTER6_STORIES[id]){
  const hit=id.match(/^(q3[1-6])_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^q3[1-6]$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='chapter5_open')return !!S.storyFlags?.chapter4_end;
 if(id==='chapter5_end')return !!S.storyFlags?.q30;
 if(CHAPTER5_STORIES[id]){
  const hit=id.match(/^(q(?:2[5-9]|30))_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  if(/^q(?:2[5-9]|30)$/.test(id))return !!S.quests?.[id]?.complete;
 }
 if(id==='yayoi_ep1')return !!S.storyFlags?.chapter3_end; // Ver.1.08.3.19: やよいが主役の物語「茶葉を買いに」
 if(id==='chapter4_open')return !!S.storyFlags?.chapter3_end&&(!CHAPTER_STORIES.yayoi_ep1||!!S.storyFlags?.yayoi_ep1||!!S.storyFlags?.chapter4_open);
 if(id==='chapter4_end')return !!S.storyFlags?.q24&&!!S.chapter4Met?.kurumi&&!!S.chapter4Met?.yuriko;
 if(CHAPTER4_STORIES[id]){
  const hit=id.match(/^(q(?:19|20|21|22|23|24))_(intro|pre)$/);
  if(hit)return hit[2]==='intro'?questNarrativeReady(QUEST_BY_ID[hit[1]]):S.investigations?.[hit[1]]?.phase==='ready'||!!S.storyFlags?.[id];
  const post=id.match(/^q(19|20|21|22|23|24)$/);
  if(post)return !!S.storyFlags?.chapter4_open&&!!S.quests?.[id]?.complete;
  if(id.endsWith('_meet')){const hero=id.slice(0,-5),quest=Object.entries(CHAPTER4_MEET_ORDER).find(([q,pair])=>pair.includes(hero))?.[0];return !!quest&&!!S.storyFlags?.[quest];}
 }
 if(id==='chapter3_open'&&!S.storyFlags?.chapter2_end)return false;
 if(/^q(?:1[3-8])_intro$/.test(id)&&!questNarrativeReady(QUEST_BY_ID[id.slice(0,3)]))return false;
 if(['q13','q14','q15','q16','q17','q18'].includes(id)&&!S.storyFlags?.chapter3_open)return false;
 if(id==='nazuna_meet'&&!S.quests.q16?.complete)return false;
 if(id==='chapter3_end'&&(!S.quests.q18?.complete||!S.storyFlags.q18))return false;
 if(id==='saki_yuzu_meet'&&!S.quests.q14?.complete)return false;
 if(id==='chiyo_meet'&&!S.quests.q14?.complete)return false;
 if(['reiko_meet','anzu_meet'].includes(id)&&!S.quests.q15?.complete)return false;
 if(id==='chapter2_open'&&!S.lighthouseMet)return false;
 if(id==='tsubaki_meet'&&!S.quests.q7?.complete)return false;
 if(id==='erika_meet'&&!S.quests.q8?.complete)return false;
 if(id==='kaname_meet'&&!S.quests.q11?.complete)return false;
 if(id==='kaede_meet'&&!S.quests.q12?.complete)return false;
 if(id==='chapter2_end'&&!S.kaedeMet)return false;
 if(id==='office_meet'&&!S.schoolMet)return false;
 if(id==='lighthouse_meet'&&!S.quests.q6?.complete)return false;
 const script=romanceScript(id);
 return !!script&&(BOND_STORY_CATALOG[id]?bondAvailable(script.person,(script.threshold/20)-1):script.requires.every(q=>S.quests[q]?.complete));
}
// v0.34.42.0: 物語を開いた画面を覚えておき、出会いの物語のあとはそこへ戻す（交流へ飛ばさない）
let storyOrigin='city';
function meetReturnView(){return ['records','talk'].includes(storyOrigin)?storyOrigin:'city';}
function openStory(id){
 if(typeof LATE_CHAPTERS_READY!=='undefined'&&!LATE_CHAPTERS_READY&&!romanceScript(id))return toast('データを読み込み中です。少し待ってから開いてください');
 if(!storyAllowed(id))return toast('前の依頼を完了すると読めます');
 if(view!=='story')storyOrigin=view;
 clearToast();storySession={id,step:id==='oldcafe_meet'&&!S.oldcafeMet?Math.min(S.oldcafeMeetingProgress||0,OLDCAFE_MEETING.lines.length-1):id==='station_meet'&&!S.stationMet?Math.min(S.stationMeetingProgress||0,STATION_MEETING.lines.length-1):id==='school_meet'&&!S.schoolMet?Math.min(S.schoolMeetingProgress||0,SCHOOL_MEETING.lines.length-1):id==='office_meet'&&!S.officeMet?Math.min(S.officeMeetingProgress||0,OFFICE_MEETING.lines.length-1):id==='seaside_meet'&&!S.seasideMet?Math.min(S.seasideMeetingProgress||0,SEASIDE_MEETING.lines.length-1):id==='lighthouse_meet'&&!S.lighthouseMet?Math.min(S.lighthouseMeetingProgress||0,LIGHTHOUSE_MEETING.lines.length-1):id==='tsubaki_meet'&&!S.tsubakiMet?Math.min(S.tsubakiMeetingProgress||0,CHAPTER2_MEETINGS.tsubaki.lines.length-1):id==='erika_meet'&&!S.erikaMet?Math.min(S.erikaMeetingProgress||0,CHAPTER2_MEETINGS.erika.lines.length-1):id==='kaname_meet'&&!S.kanameMet?Math.min(S.kanameMeetingProgress||0,CHAPTER2_LATE_MEETINGS.kaname.lines.length-1):id==='kaede_meet'&&!S.kaedeMet?Math.min(S.kaedeMeetingProgress||0,CHAPTER2_LATE_MEETINGS.kaede.lines.length-1):0,choice:null};preloadStoryBackgrounds(id);view='story';render();window.scrollTo(0,0);
}
// Three small callbacks to existing Chapter-1 choices; no branching quests or spoiler lines.
const CHAPTER_CHOICE_ECHO=Object.freeze({
 prologue_momoka:Object.freeze({episode:'prologue',people:'「責任者さん、最初に商店街のみんなの話を聞こうって言ってくれたよね。……なんだか、うれしかったんだ。」',place:'「最初に時計の音を確かめてくれたでしょ。怖い音でも、きちんと調べれば分かるかもしれないって思えたよ。」'}),
 prologue_milku:Object.freeze({episode:'prologue',people:'「お話を聞く前に、少しだけ待ってあげましょう。話す準備には、時間のいる方もいますから。」',place:'「この灯りの記録は、あとで一緒に確かめましょう。今は、消える前の明かりを見届けておきたいんです。」'}),
 chapter1_akane:Object.freeze({episode:'chapter1_open',field:'「相談室で現場を優先しようって決めてくれたよね。今回も安全な道を確保する。記録を取る場所は、それから一緒に考えよう！」',record:'「相談室で記録を優先しようって決めてくれたよね。玲奈の調査も大切だよ。だから、安全に調べられる場所を私が確保する！」'}),
 chapter2_aoi:Object.freeze({episode:'chapter1_open',field:'「椿さんのノートの時刻と、この家の反応を現地で照らしてみましょう。記録は、その場で取ります。」',record:'「椿さんのノートの時刻と星灯の波形を、一つずつ比較しましょう。ずれがあれば、その場で印を付けます。」'}),
 chapter2_reina:Object.freeze({episode:'chapter1_open',field:'「会場で見たものを、その場で記録と照らし合わせます。封蝋の模様も、正確に比べておきます。」',record:'「この封蝋の模様、椿さんのノートと正確に比べておきます。見落としがあれば、私が印を付けます。」'}),
 chapter2_akane:Object.freeze({episode:'chapter1_open',field:'「危ない場所は私が先に調べて、みんなに知らせる！　今日も同じだよ！」',record:'「今日は私が見回るから、気づいたことは全部、玲奈たちに伝えるよ！」'}),
 chapter3_aoi_lighthouse:Object.freeze({episode:'chapter1_open',field:'「帳面だけでなく、灯台の海側の反応も見落とさずに調べましょう。」',record:'「点灯記録の空白と、ノエルさんの夢の波形を先に比べてみます。」'}),
 chapter3_aoi_flames:Object.freeze({episode:'chapter1_open',field:'「星灯と灯火の違いも、実際の現象から調べたいです。」',record:'「星灯と灯火の違いも、観測値を並べて確かめたいです。」'}),
 chapter3_aoi_market:Object.freeze({episode:'chapter1_open',field:'「夜市でも、まず被害に遭った人の安全を見て、その場の手がかりを集めましょう。」',record:'「被害に遭った人を守りながら、結晶に残る波形を失わないうちに記録します。」'})
});
function chapterChoiceEcho(sc){
 const entry=CHAPTER_CHOICE_ECHO[sc?.chapterEcho],choice=entry&&S.chapterChoiceMemory?.[entry.episode];
 return entry&&['people','place','field','record'].includes(choice)?entry[choice]||'':'';
}

function storyLineText(sc){
 if(sc.chapterEcho)return substitutePlayerName(chapterChoiceEcho(sc));
 if(storySession?.id==='chapter1_open'){
  if(sc.text==='branch')return CHAPTER_CHOICE_REPLIES[storySession.choice]||CHAPTER_CHOICE_REPLIES.field;
  if(sc.text==='branch_followup')return CHAPTER_CHOICE_FOLLOWUPS[storySession.choice]||CHAPTER_CHOICE_FOLLOWUPS.field;
 }
 if(sc.choiceReplies)return substitutePlayerName(sc.choiceReplies[storySession?.choice]||Object.values(sc.choiceReplies)[0]);
 return substitutePlayerName(sc.text);
}
function storyChoicesPending(){
 if(!storySession)return false;
 const sc=romanceScript(storySession.id).lines[storySession.step];
 return !!sc.choices&&!storySession.choice;
}
function chooseChapterStory(choice){
 if(!storySession)return;
 const sc=romanceScript(storySession.id).lines[storySession.step];
 if(!sc?.choices?.some(option=>option[0]===choice))return;
 storySession.choice=choice;nextStory();
}
function nextStory(){
 if(!storySession||storyChoicesPending())return;
 storyLogOpen=false;
 storySession.step++;
 if(storySession.id==='kaname_meet'&&!S.kanameMet){S.kanameMeetingProgress=storySession.step;persist()}if(storySession.id==='kaede_meet'&&!S.kaedeMet){S.kaedeMeetingProgress=storySession.step;persist()}if(storySession.id==='tsubaki_meet'&&!S.tsubakiMet){S.tsubakiMeetingProgress=storySession.step;persist()}if(storySession.id==='erika_meet'&&!S.erikaMet){S.erikaMeetingProgress=storySession.step;persist()}if(storySession.id==='oldcafe_meet'&&!S.oldcafeMet){S.oldcafeMeetingProgress=storySession.step;persist()}if(storySession.id==='station_meet'&&!S.stationMet){S.stationMeetingProgress=storySession.step;persist()}if(storySession.id==='office_meet'&&!S.officeMet){S.officeMeetingProgress=storySession.step;persist()}if(storySession.id==='school_meet'&&!S.schoolMet){S.schoolMeetingProgress=storySession.step;persist()}if(storySession.id==='seaside_meet'&&!S.seasideMet){S.seasideMeetingProgress=storySession.step;persist()}if(storySession.id==='lighthouse_meet'&&!S.lighthouseMet){S.lighthouseMeetingProgress=storySession.step;persist()}
 const script=romanceScript(storySession.id);
 if(storySession.step>=script.lines.length){finishStory();return}render();
}
function previousStory(){
 if(!storySession||storySession.step<=0)return;
 storySession.step--;if(storySession.id==='tsubaki_meet'&&!S.tsubakiMet){S.tsubakiMeetingProgress=storySession.step;persist()}if(storySession.id==='erika_meet'&&!S.erikaMet){S.erikaMeetingProgress=storySession.step;persist()}if(storySession.id==='oldcafe_meet'&&!S.oldcafeMet){S.oldcafeMeetingProgress=storySession.step;persist()}if(storySession.id==='station_meet'&&!S.stationMet){S.stationMeetingProgress=storySession.step;persist()}if(storySession.id==='office_meet'&&!S.officeMet){S.officeMeetingProgress=storySession.step;persist()}if(storySession.id==='school_meet'&&!S.schoolMet){S.schoolMeetingProgress=storySession.step;persist()}if(storySession.id==='seaside_meet'&&!S.seasideMet){S.seasideMeetingProgress=storySession.step;persist()}if(storySession.id==='lighthouse_meet'&&!S.lighthouseMet){S.lighthouseMeetingProgress=storySession.step;persist()}render();
}
function storyTap(event){
 if(!storySession||event.target.closest('button,a,input,select,textarea,[role="button"]'))return;
 nextStory();
}
function skipChapterStory(){if(storySession)finishStory()}
function finishStory(){
 if(!storySession)return;
 const id=storySession.id;
 if(V0810_MEET_STORIES[id]||V0830_MEET_STORIES[id]||V0840_MEET_STORIES[id]||V0850_MEET_STORIES[id]||V0860_MEET_STORIES[id]||V0870_MEET_STORIES[id]||V0880_MEET_STORIES[id]||V0890_MEET_STORIES[id]||V0900_MEET_STORIES[id]||V0910_MEET_STORIES[id]||V0920_MEET_STORIES[id]||V0930_MEET_STORIES[id]||V0940_MEET_STORIES[id]||V0950_MEET_STORIES[id]||V0960_MEET_STORIES[id]||V0970_MEET_STORIES[id]||V1080_MEET_STORIES[id]||V1090_MEET_STORIES[id]||V1100_MEET_STORIES[id]||V1110_MEET_STORIES[id]||V1120_MEET_STORIES[id]){
  S.storyFlags[id]=true;persist();storySession=null;view='talk';render();
  toast('出会いの記録を読み終えました。交流は引き続き利用できます。');return;
 }
 if(id==='hero74_backlog'||(id.startsWith('hero74_')&&HERO74_ENCOUNTERS[id.slice('hero74_'.length)])){
  const qids=id==='hero74_backlog'?hero74PendingQuestIds(S):[id.slice('hero74_'.length)];
  if(!S.hero74MeetSeen||typeof S.hero74MeetSeen!=='object')S.hero74MeetSeen={};
  for(const qid of qids)S.hero74MeetSeen[qid]=true;
  persist();storySession=null;view=id==='hero74_backlog'?'home':'city';render();
  if(qids.length)toast('街で出会った人たちの記録を読み終えました。');
  return;
 }
 if(BOND_STORY_CATALOG[id]){
  const script=BOND_STORY_CATALOG[id],i=script.threshold/20-1;
  const first=!bondSeen(script.person,i);
  S.bondRead[script.person][i]=true;if(first)S.gems+=50;
  // Only the first completed read is authoritative; replay never changes memories.
  if(first&&CHOICE_MEMORY_LINES[script.person]?.key===id&&['a','b'].includes(storySession.choice)){
    S.choiceMemories[id]=storySession.choice;
    S.choiceMemoryDay[id]=loveState().day;
    S.choiceMemoryShown[id]=false;
  }
  persist();storySession=null;view='talk';render();
  if(first)toast(`${PEOPLE[script.person].name}の絆エピソード読了：星晶石50`);
  return;
 }
 if(CHAPTER4_STORIES[id]&&id.endsWith('_meet')){
  const hero=id.slice(0,-5),first=!S.chapter4Met?.[hero];
  if(!NEW_HERO_IDS_V028.includes(hero))return;
  S.chapter4Met[hero]=true;S.storyFlags[id]=true;
  if(first&&!pickupActive('chapter4_city')&&!Number.isSafeInteger(S.pickupStartDay?.chapter4_city))pickupStarted('chapter4_city');
  persist();storySession=null;view='story';render();
  if(first)toast(PEOPLE[hero].name+'と出会いました。次の物語は「ストーリー」で選んでください。');
  return;
 }
 if(['saki_yuzu_meet','chiyo_meet','reiko_meet','anzu_meet','nazuna_meet'].includes(id)){
  const ids=id==='saki_yuzu_meet'?['saki','yuzu']:id==='chiyo_meet'?['chiyo']:id==='reiko_meet'?['reiko']:id==='nazuna_meet'?['nazuna']:['anzu'];
  const first=ids.some(hero=>!S.chapter3Met?.[hero]);
  if(!S.chapter3Met)S.chapter3Met={};
  for(const hero of ids)S.chapter3Met[hero]=true;
  S.storyFlags[id]=true;if(first&&id==='saki_yuzu_meet')pickupStarted('chapter3_port');
  persist();storySession=null;view='story';render();
  if(first)toast(ids.map(h=>PEOPLE[h].name).join('・')+'と出会いました。');
  return;
 }
 const meet={
  lighthouse_meet:['lighthouseMet','lighthouse','lighthouseMeetingProgress'],
  tsubaki_meet:['tsubakiMet','tsubaki','tsubakiMeetingProgress'],
  erika_meet:['erikaMet','erika','erikaMeetingProgress'],
  kaname_meet:['kanameMet','kaname','kanameMeetingProgress'],
  kaede_meet:['kaedeMet','kaede','kaedeMeetingProgress'],
  seaside_meet:['seasideMet','seaside','seasideMeetingProgress'],
  school_meet:['schoolMet',null,'schoolMeetingProgress'],
  office_meet:['officeMet','school_new','officeMeetingProgress'],
  station_meet:['stationMet','station','stationMeetingProgress'],
  shinonome_meet:['shinonomeMet','shinonome',null],
  oldcafe_meet:['oldcafeMet','oldcafe','oldcafeMeetingProgress']
 };
 if(meet[id]){
  const [flag,pickup,progress]=meet[id],first=!S[flag];
  S[flag]=true;S.storyFlags[id]=true;applyMetPeople(id);
  if(progress)S[progress]=0;
  if(first&&pickup)pickupStarted(pickup);
  // Ver.1.09.2.0: 最初の出会いを読み終えたら、一度だけホームへ案内する（ガチャ・編成の案内がホームでしか出ないため）
  const goHome=onboardingHomeDue();
  persist();storySession=null;view=goHome?'home':'story';render();
  if(first)toast(goHome?'出会いの物語を読了しました。ホームで仲間を呼ぶ準備をしましょう。':'出会いの物語を読了しました。次の依頼はクエスト画面から開始してください。');
  return;
 }
 const first=!S.storyFlags[id];
 S.storyFlags[id]=true;applyMetPeople(id);
 if(first&&id==='chapter1_open'&&['field','record'].includes(storySession.choice))S.chapterChoiceMemory.chapter1_open=storySession.choice;
 if(first&&id==='chapter1_end'&&S.quests.q6?.complete)S.gems+=CHAPTER_CLEAR_GEMS;
 if(first&&id==='chapter2_end'&&S.quests.q12?.complete)S.gems+=CHAPTER_CLEAR_GEMS;
 const flow=questStoryFlow?.storyId===id?questStoryFlow:null;
 if(flow)questStoryFlow=null;
 persist();storySession=null;
 if(flow?.type==='q1Lead'){view='city';selectedQuestMapChapter=0;selectQuest(flow.qid);window.scrollTo(0,0);return;}
 if(flow?.type==='pre'){view='city';startBattle(flow.qid);return;}
 // An independent encounter starts after the original epilogue finishes.
 if(flow?.type==='post')citySheetQuest=''; // Ver.1.09.2.0: 後日談のあとは依頼シートを閉じて戻す（誤って再出撃しないように）
 view=flow?.type==='post'?'city':'story';render();
 if(first)toast(flow?.type==='post'?'後日談を読了しました。':'物語を読了しました。');
 if(first&&id==='q1'&&!S.shinonomeMet&&storyAllowed('shinonome_meet')){openStory('shinonome_meet');return;}
}

function chapterStoryCast(script,index){
 const storyId=storySession?.id||'';
 const current=script.lines[index]?.who;
 const {faces}=authoredStoryFaceState(storyId,script.lines,index);
 // Expression cues change facial expressions only; they never select who appears.
 // Keep a fixed center slot so switching speakers doesn't swap left/right places.
 let cast=(PEOPLE[current]||STORY_ONLY_CAST[current])&&!STORY_VOICE_ONLY.has(current)?[current]:[];
 if(current==='masked')cast=['kaname']; // マスクの契約者はカナメの既存の立ち絵で表示する
 // 第3章末の抱擁も2人並びにはしない（2026-12-11 本人判断「2人並びはしなくて良い」）。
 // ナレーション2行だけ、その行の主役を1人出す：泣き始めるノエル（次の行もノエルの台詞）／
 // 誰にも聞こえない声でつぶやく透子（次の行も透子の台詞）。本文は不変、表示だけ。
 const text=script.lines[index]?.text||'';
 if(storyId==='chapter3_end'&&current==='narrator'&&/透子/.test(text)&&/ノエル/.test(text)&&/抱/.test(text))cast=/泣き始めた/.test(text)?['noel']:['touko'];
 const cueLine=script.lines[index]||{};
 const sceneTag=cueLine.sceneTag||cueLine.tone||script.sceneTag||script.tone||'';
 // Historical 霧島ハルカ is a separate story NPC sharing 'haruka' with the new heroine.
 const legacyNpcHaruka=storyId.startsWith('chapter4')||storyId.startsWith('q2')&&current==='haruka';
 return cast.map(who=>expressionPortraitMarkup(who,faces[who]||'normal',`chapter:${storyId}`,{wrapperClass:'story-character',chapterStoryFit:true,stateClass:'is-speaking',alt:`${PEOPLE[who]?.name||STORY_ONLY_CAST[who]}の立ち絵`,eventKey:index,sceneTag,suppressSymbols:cueLine.suppressSymbols===true,legacyNpcHaruka:who==='haruka'&&legacyNpcHaruka})).join('');
}
// v0.34.37.0: 読み返しログ・オート送り・文字の大きさ（読みやすさの設定は端末ごとに保存し、セーブには含めない）
const READER_KEY='yoiboshi-reader-v1';
let storyLogOpen=false,storyAutoTimer=0,readerPrefsCache=null;
function readerPrefs(){
 if(readerPrefsCache)return readerPrefsCache;
 let v={};try{v=JSON.parse(localStorage.getItem(READER_KEY)||'{}')||{}}catch(_){v={}}
 readerPrefsCache={auto:false,size:['m','l','xl'].includes(v.size)?v.size:'m',speed:['slow','normal','fast'].includes(v.speed)?v.speed:'normal',ambient:v.ambient!==false};
 return readerPrefsCache;
}
function saveReaderPrefs(){try{localStorage.setItem(READER_KEY,JSON.stringify({size:readerPrefs().size,speed:readerPrefs().speed,ambient:readerPrefs().ambient}))}catch(_){}applyReaderSize();}
function applyReaderSize(){try{const el=document.documentElement;el.classList.remove('reader-size-l','reader-size-xl');const z=readerPrefs().size;if(z!=='m')el.classList.add('reader-size-'+z)}catch(_){}}
function setReaderSize(z){readerPrefs().size=z;saveReaderPrefs();render();}
function setReaderSpeed(v){readerPrefs().speed=v;saveReaderPrefs();render();}
function setAmbientOn(on){readerPrefs().ambient=!!on;saveReaderPrefs();try{AmbientDirector.applySettings()}catch(_){}}
function speakerNameFor(whoId){const p=PEOPLE[whoId];return p?.name||STORY_ONLY_CAST[whoId]||CHAPTER3_ONLY_VOICE[whoId]||(whoId==='you'?playerDisplayName():whoId==='masked'?'黒いマスクの人物':whoId==='sakuya'?'朔夜':'');}
function storyLogMarkup(story,index){
 const rows=story.lines.slice(0,index+1).filter(l=>!l.choices&&(l.text||'')).map(l=>{const n=l.who==='narrator'?'':speakerNameFor(l.who);return `<div class="vn-log-row ${n?'':'is-narration'}">${n?`<b>${esc(n)}</b>`:''}<p>${esc(storyLineText(l))}</p></div>`}).join('');
 return `<div class="vn-log" role="dialog" aria-label="読み返しログ" onclick="if(event.target===this)toggleStoryLog()"><div class="vn-log-panel"><div class="vn-log-head"><b>ログ</b><button type="button" class="vn-tool" onclick="toggleStoryLog()">閉じる</button></div><div class="vn-log-body" id="vn-log-body">${rows}</div></div></div>`;
}
function toggleStoryLog(){storyLogOpen=!storyLogOpen;clearTimeout(storyAutoTimer);render();if(storyLogOpen)setTimeout(()=>{const b=document.getElementById('vn-log-body');if(b)b.scrollTop=b.scrollHeight},0);}
function toggleStoryAuto(){readerPrefs().auto=!readerPrefs().auto;clearTimeout(storyAutoTimer);render();}
function scheduleStoryAuto(id,index,total,canAdvance,text){
 clearTimeout(storyAutoTimer);
 if(!readerPrefs().auto||storyLogOpen||!canAdvance||index>=total-1)return '';
 const base={slow:2600,normal:1700,fast:1000}[readerPrefs().speed]||1700;
 const per={slow:110,normal:75,fast:45}[readerPrefs().speed]||75;
 const wait=Math.min(9000,base+String(text||'').length*per);
 storyAutoTimer=setTimeout(()=>{if(view==='story'&&storySession&&storySession.id===id&&storySession.step===index&&readerPrefs().auto&&!storyLogOpen&&!dialog)nextStory();},wait);
 return '';
}
function readerSettingsCard(){
 const r=readerPrefs();
 const opt=(name,val,label,cur,fn)=>`<label><input type="radio" name="${name}" value="${val}" ${cur===val?'checked':''} onchange="${fn}('${val}')">${label}</label>`;
 return `<section class="card pad reader-settings" aria-label="読みやすさ"><h3>読みやすさ</h3><p class="desc">会話の文字の大きさと、オート送りの速さを選べます。この設定は端末ごとに保存されます。</p><div class="reader-row"><span>文字の大きさ</span>${opt('readerSize','m','標準',r.size,'setReaderSize')}${opt('readerSize','l','大',r.size,'setReaderSize')}${opt('readerSize','xl','特大',r.size,'setReaderSize')}</div><div class="reader-row"><span>オート送り</span>${opt('readerSpeed','slow','ゆっくり',r.speed,'setReaderSpeed')}${opt('readerSpeed','normal','ふつう',r.speed,'setReaderSpeed')}${opt('readerSpeed','fast','速い',r.speed,'setReaderSpeed')}</div><p class="tiny">オート送りは、会話画面の上の「オート」で切り替えます。</p></section>`;
}
applyReaderSize();
/* Ver.1.09.3（クロード案10・画面遷移）: 物語の最後のボタンを、解放順どおりの「次」へ直接つなぐ。
   次が依頼に紐づく話（q○○）なら「依頼へ進む：○○」、物語なら「続きを読む：○○」。
   併せて小さく「メニューに戻る」も出す。対象は物語メニューの並びに載る話だけ
   （絆・出会いの専用フローや、依頼前後で自動遷移する話には触らない）。
   判定は「今の話を読み終えた」前提でメニューと同じ並びを組み直して行い、セーブには触れない。 */
function storyNextAfter(currentId){
 // q1読了時は finishStory が出会い（shinonome_meet）を自動で開く。その場合はそちらが「次」。
 if(currentId==='q1'&&!S.shinonomeMet&&typeof storyAllowed==='function'&&storyAllowed('shinonome_meet')){
  const x=CHAPTER_STORIES.shinonome_meet;
  return {id:'shinonome_meet',label:(x&&x.title)||'東雲商店街の出会い',quest:false};
 }
 if(!S.storyFlags)S.storyFlags={};
 const had=Object.prototype.hasOwnProperty.call(S.storyFlags,currentId),old=S.storyFlags[currentId];
 S.storyFlags[currentId]=true;
 try{
  const chapters=buildStoryChapters();
  let listed=false;
  for(const c of chapters)for(const x of c.items)if(x.id===currentId)listed=true;
  if(!listed)return null;
  for(const c of chapters){
   for(const x of c.items){
    if(x.id===currentId||x.id==='__opening')continue;
    if(x.ok&&!x.read)return {id:x.id,label:x.label,quest:/^q\d+/.test(x.id)};
   }
  }
  return null;
 }finally{
  if(had)S.storyFlags[currentId]=old;else delete S.storyFlags[currentId];
 }
}
function finishStoryToNext(targetId){
 if(!storySession)return;
 finishStory();
 // finishStory が別の物語を自動で開いた／戦闘へ進んだ場合は、そちらを優先する
 if(storySession||view==='combat')return;
 if(targetId==='__prologue'){openPrologue();return;}
 if(targetId&&storyAllowed(targetId))openStory(targetId);
}
function storyEndActions(story,index,canAdvance){
 const isLast=index===story.lines.length-1;
 if(!isLast)return `<button type="button" class="vn-next" onclick="nextStory()" ${canAdvance?'':'disabled'}>次へ　▸</button>`;
 // 依頼の前後で自動遷移する話（questStoryFlow）は従来の終わり方のまま
 const flow=(typeof questStoryFlow!=='undefined'&&questStoryFlow&&storySession&&questStoryFlow.storyId===storySession.id);
 const target=flow?null:storyNextAfter(storySession.id);
 if(!target)return `<button type="button" class="vn-next" onclick="nextStory()" ${canAdvance?'':'disabled'}>読み終える</button>`;
 return `<button type="button" class="vn-menu-link" onclick="storyEndAdvance('')">メニューに戻る</button><button type="button" class="vn-next" onclick="storyEndAdvance('${target.id}')" ${canAdvance?'':'disabled'}>${target.quest?'依頼へ進む：':'続きを読む：'}${esc(target.label)}</button>`;
}
function storyEndAdvance(targetId){
 // 台詞の続きページが残っているあいだは、ページ送りを優先する（固定ページ分けと合わせる）
 const el=document.querySelector('.vn-story .story-dialogue .story-line');
 const st=el&&window.dialogueFixedV1?dialogueFixedV1.state(el):null;
 if(st&&st.pages&&st.page<st.pages.length-1){dialogueFixedV1.advancePage(el);return;}
 if(targetId)finishStoryToNext(targetId);else finishStory();
}
function chapterStoryPage(){
 if(!storySession)return storyMenu();
 const story=romanceScript(storySession.id),index=storySession.step,sc=story.lines[index];
 const p=PEOPLE[sc.who],who=p?.name||STORY_ONLY_CAST[sc.who]||CHAPTER3_ONLY_VOICE[sc.who]||(sc.who==='you'?playerDisplayName():sc.who==='masked'?'黒いマスクの人物':sc.who==='sakuya'?'朔夜':'ナレーション');
 const isChoices=!!sc.choices,choices=isChoices?`<div class="story-choices">${sc.choices.map(([id,label])=>`<button type="button" class="btn outline" onclick="chooseChapterStory('${id}')">${esc(label)}　↗</button>`).join('')}</div>`:'';
 const canAdvance=!storyChoicesPending();
 const sceneTime=CHAPTER_SCENE_TIMES[storySession.id]||'';
 const placeTime=sceneTime&&!story.place.includes(sceneTime)?`${story.place} · ${sceneTime}`:story.place;
 const firstCaption=index===0?`<span class="story-scene-label">${esc(placeTime)}</span>`:'';
 const castMarkup=chapterStoryCast(story,index);
 const bgPath=readyStoryBackground(storySession.id,index);
 const bgMarkup=bgPath?`<div class="story-bg" style="background-image:url('${bgPath}')" aria-hidden="true"></div>`:'';
 const isChapter5Story=!!CHAPTER5_STORIES[storySession.id];
 const isChapter4Story=!!CHAPTER4_STORIES[storySession.id];
 const isChapter3Story=!!CHAPTER3_STORIES[storySession.id]||!!CHAPTER3_LATE_STORIES[storySession.id];
 const isChapter2Story=['chapter2_open','q7','q8','q9','q10','q11','q12','chapter2_end','tsubaki_meet','erika_meet','kaname_meet','kaede_meet'].includes(storySession.id)||['tsubaki','erika','kaname','kaede'].includes(BOND_STORY_CATALOG[storySession.id]?.person);
 return `<div class="story-panel card chapter-story chapter-story-v071 vn-story" aria-label="物語の再生画面">
 <div class="story-scene ${castMarkup?'':'no-cast'} ${bgPath?'has-bg':''}">${bgMarkup}<div class="story-skyline" style="pointer-events:none"></div><div class="story-cast" style="pointer-events:none">${castMarkup}</div>
 <div class="vn-toolbar"><span class="vn-location">${esc(placeTime)}</span><div class="vn-top-actions"><button type="button" class="vn-tool" onclick="toggleStoryLog()">ログ</button><button type="button" class="vn-tool ${readerPrefs().auto?'is-on':''}" aria-pressed="${readerPrefs().auto?'true':'false'}" onclick="toggleStoryAuto()">オート</button><button type="button" class="vn-tool" onclick="skipChapterStory()">スキップ</button><button type="button" class="vn-tool" onclick="dialogueUiOff(event)">UIオフ</button></div></div>
 <div class="story-dialogue"><div class="vn-dialogue-head"><span class="vn-speaker">${sc.who==='narrator'?'':esc(who)}</span></div>
 <p class="story-line">${esc(storyLineText(sc))}</p>
 <div class="vn-dialogue-actions">${choices}${storyEndActions(story,index,canAdvance)}</div></div>${storyLogOpen?storyLogMarkup(story,index):''}</div></div>${scheduleStoryAuto(storySession.id,index,story.lines.length,canAdvance,storyLineText(sc))}`;
}
// v0.34.70.0: ストーリー画面。「次に読む話」を大きく1つ出し、章は折りたたむ。読めない話は出さない
let storyMenuOpen=null, storyPartOpen=null; // v0.66.0.0: 部→章→話のツリー
function toggleStoryChapter(i){storyMenuOpen=storyMenuOpen===i?-1:i;render();}
function toggleStoryPart(k){storyPartOpen=k||'';storyMenuOpen=-1;render();}
function openStoryChapterView(i){storyMenuOpen=i;render();}
function buildStoryChapters(){
  const st=id=>CHAPTER_STORIES[id]||(typeof romanceScript==='function'?romanceScript(id):null);
  const item=(id,okFn,label)=>{const x=st(id);return {id,label:label||x?.title||id,ok:!!okFn(),read:!!S.storyFlags?.[id]};};
  const auto=id=>item(id,()=>storyAllowed(id));
  const q=n=>!!S.quests['q'+n]?.complete;
  const meet=(id,cond,label,flag)=>{const it=item(id,cond,label);it.read=it.read||!!S[flag];return it;};
  const chapters=[
   {title:'序章',items:[{id:'__prologue',label:'第0話　相談室、はじめました。',ok:true,read:!!S.storyFlags?.prologue},auto('q1_lead'),auto('q1_ready'),auto('q1'),auto('q2_lead'),auto('q2'),
     meet('shinonome_meet',()=>q(1),'東雲商店街の出会い','shinonomeMet'),meet('oldcafe_meet',()=>q(2),'旧喫茶街の出会い','oldcafeMet')]},
   {title:'第1章　増幅する残響',items:[auto('chapter1_open'),auto('q3_lead'),auto('q3'),meet('station_meet',()=>q(3),'東雲駅前の出会い','stationMet'),auto('q4_lead'),auto('q4'),
     meet('school_meet',()=>q(4),'旧校舎の出会い','schoolMet'),meet('office_meet',()=>q(4)&&S.schoolMet,'相談室の新しい顔ぶれ','officeMet'),auto('q5_lead'),auto('q5'),
     meet('seaside_meet',()=>q(5),'臨海公園の出会い','seasideMet'),auto('q6_ready'),auto('q6'),meet('lighthouse_meet',()=>q(6),'旧灯台の目覚め','lighthouseMet'),auto('chapter1_end'),item('walk_shinonome',()=>!!S.storyFlags?.chapter1_end),item('walk_oldcafe',()=>!!S.storyFlags?.chapter1_end),item('walk_station',()=>!!S.storyFlags?.chapter1_end),item('walk_office',()=>!!S.storyFlags?.chapter1_end),item('walk_seaside',()=>!!S.storyFlags?.chapter1_end)]},
   {title:'第2章　契約者たち',items:[...['chapter2_open','q7_lead','q7'].map(auto),item('tsubaki_meet',()=>q(7),'椿との出会い'),...['q8_lead','q8'].map(auto),item('erika_meet',()=>q(8),'エリカとの出会い'),
     ...['q9_lead','q9','q10_lead','q10','q11_lead','q11'].map(auto),item('kaname_meet',()=>q(11),'カナメとの出会い'),...['q12_lead','q12'].map(auto),item('kaede_meet',()=>q(12),'楓との出会い'),auto('chapter2_end')]},
   {title:'第3章　白い星の行方',items:[...['chapter3_open','q13_intro','q13','q14_intro','q14','q15_intro','q15'].map(auto),
     ...[['saki_yuzu_meet','宵波の姉妹との出会い'],['chiyo_meet','恋塚ちよとの出会い'],['reiko_meet','鷹宮玲子との出会い'],['anzu_meet','七瀬あんずとの出会い']].map(([id,l])=>item(id,()=>storyAllowed(id),l)),
     ...['q16_intro','q16'].map(auto),item('nazuna_meet',()=>q(16),'月岡なずなとの出会い'),...['q17_intro','q17','q18_intro','q18','chapter3_end'].map(auto),...(CHAPTER_STORIES.yayoi_ep1?[item('yayoi_ep1',()=>storyAllowed('yayoi_ep1'),'茶葉を買いに')]:[])]},
   {title:'第4章　消えた灯の約束',items:['chapter4_open',...Object.keys(CHAPTER4_MEET_ORDER).flatMap(k=>[k+'_intro',k+'_pre',k,...CHAPTER4_MEET_ORDER[k].map(h=>h+'_meet')]),'chapter4_end'].map(auto)},
   {title:'第5章　試験点灯の夜',items:['chapter5_open',...['q25','q26','q27','q28','q29','q30'].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter5_end'].filter(id=>st(id)).map(auto)},
   {title:'第6章　星を読む人',items:['chapter6_open',...['q31','q32','q33','q34','q35','q36'].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter6_end'].filter(id=>st(id)).map(auto)},
   {title:'第7章　占いの館',items:['chapter7_open',...['q37','q38','q39','q40','q41','q42'].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter7_end'].filter(id=>st(id)).map(auto)},
   {title:'第8章　偽りの黒幕',items:['chapter8_open',...['q43','q44','q45','q46','q47','q48'].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter8_end'].filter(id=>st(id)).map(auto)},
   {title:'第9章　点灯式の夜',items:['chapter9_open',...['q49','q50','q51','q52','q53','q54'].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter9_end'].filter(id=>st(id)).map(auto)},
   {title:'第10章　宵星',items:['chapter10_open',...['q55','q56','q57','q58','q59','q60'].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter10_end'].filter(id=>st(id)).map(auto)},
   {title:'第2部 第1章　宝石店の灯石',items:['chapter11_open',...['q61','q62','q63','q64','q65','q66'].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter11_end'].filter(id=>st(id)).map(auto)},
   {title:'第2部 第2章　灯という名の情報屋',items:['chapter12_open',...["q67", "q68", "q69", "q70", "q71", "q72"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter12_end'].filter(id=>st(id)).map(auto)},
   {title:'第2部 第3章　蔦の館',items:['chapter13_open',...["q73", "q74", "q75", "q76", "q77", "q78"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter13_end'].filter(id=>st(id)).map(auto)},
   {title:'第2部 第4章　迎えの灯',items:['chapter14_open',...["q79", "q80", "q81", "q82", "q83", "q84"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter14_end'].filter(id=>st(id)).map(auto)},
   {title:'第2部 第5章　灯を売る人',items:['chapter15_open',...["q85", "q86", "q87", "q88", "q89", "q90"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter15_end'].filter(id=>st(id)).map(auto)},
   {title:'第2部 第6章　ジュリの選択',items:['chapter16_open',...["q91", "q92", "q93", "q94", "q95", "q96"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter16_end'].filter(id=>st(id)).map(auto)},
   {title:'第2部 第7章　冴子の古い夢',items:['chapter17_open',...["q97", "q98", "q99", "q100", "q101", "q102"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter17_end'].filter(id=>st(id)).map(auto)},
   {title:'第2部 第8章\u3000よぞらのパンやさん',items:['chapter18_open',...["q103", "q104", "q105", "q106", "q107", "q108"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter18_end'].filter(id=>st(id)).map(auto)},
   {title:'第2部 第9章\u3000浜の子守歌',items:['chapter19_open',...["q109", "q110", "q111", "q112", "q113", "q114"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter19_end'].filter(id=>st(id)).map(auto)},
   {title:'第2部 第10章\u3000灯の市',items:['chapter20_open',...["q115", "q116", "q117", "q118", "q119", "q120"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter20_end'].filter(id=>st(id)).map(auto)},
   {title:'第3部 第1章\u3000湯ノ花の噂',items:['chapter21_open',...["q121", "q122", "q123", "q124", "q125", "q126"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter21_end'].filter(id=>st(id)).map(auto)},
   {title:'第3部 第2章\u3000名前のない仲居',items:['chapter22_open',...["q127", "q128", "q129", "q130", "q131", "q132"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter22_end'].filter(id=>st(id)).map(auto)},
   {title:'第3部 第3章\u3000湯けむりの残響',items:['chapter23_open',...["q133", "q134", "q135", "q136", "q137", "q138"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter23_end'].filter(id=>st(id)).map(auto)},
   {title:'第3部 第4章\u3000灯籠職人',items:['chapter24_open',...["q139", "q140", "q141", "q142", "q143", "q144"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter24_end'].filter(id=>st(id)).map(auto)},
   {title:'第3部 第5章\u3000常夜、ふたたび',items:['chapter25_open',...["q145", "q146", "q147", "q148", "q149", "q150"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter25_end'].filter(id=>st(id)).map(auto)},
   {title:'第3部 第6章\u3000さっちゃんの笑顔',items:['chapter26_open',...["q151", "q152", "q153", "q154", "q155", "q156"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter26_end'].filter(id=>st(id)).map(auto)},
   {title:'第3部 第7章\u3000曇る灯籠',items:['chapter27_open',...["q157", "q158", "q159", "q160", "q161", "q162"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter27_end'].filter(id=>st(id)).map(auto)},
   {title:'第3部 第8章\u3000灯籠流しの夜',items:['chapter28_open',...["q163", "q164", "q165", "q166", "q167", "q168"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter28_end'].filter(id=>st(id)).map(auto)},
   {title:'第3部 第9章\u3000朔夜',items:['chapter29_open',...["q169", "q170", "q171", "q172", "q173", "q174"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter29_end'].filter(id=>st(id)).map(auto)},
   {title:'第3部 第10章\u3000送り火',items:['chapter30_open',...["q175", "q176", "q177", "q178", "q179", "q180"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter30_end'].filter(id=>st(id)).map(auto)},
   {title:'第4部 第1章\u3000ネオン坂の噂',items:['chapter31_open',...["q181", "q182", "q183", "q184", "q185", "q186"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter31_end'].filter(id=>st(id)).map(auto)},
   {title:'第4部 第2章\u3000凪の沈黙',items:['chapter32_open',...["q187", "q188", "q189", "q190", "q191", "q192"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter32_end'].filter(id=>st(id)).map(auto)},
   {title:'第4部 第3章\u3000白いお面',items:['chapter33_open',...["q193", "q194", "q195", "q196", "q197", "q198"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter33_end'].filter(id=>st(id)).map(auto)},
   {title:'第4部 第4章\u3000舞の憧れ',items:['chapter34_open',...["q199", "q200", "q201", "q202", "q203", "q204"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter34_end'].filter(id=>st(id)).map(auto)},
   {title:'第4部 第5章\u3000SHION∞',items:['chapter35_open',...["q205", "q206", "q207", "q208", "q209", "q210"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter35_end'].filter(id=>st(id)).map(auto)},
   {title:'第4部 第6章\u3000凪とシオン',items:['chapter36_open',...["q211", "q212", "q213", "q214", "q215", "q216"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter36_end'].filter(id=>st(id)).map(auto)},
   {title:'第4部 第7章\u3000残り火',items:['chapter37_open',...["q217", "q218", "q219", "q220", "q221", "q222"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter37_end'].filter(id=>st(id)).map(auto)},
   {title:'第4部 第8章\u3000二度目の火',items:['chapter38_open',...["q223", "q224", "q225", "q226", "q227", "q228"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter38_end'].filter(id=>st(id)).map(auto)},
   {title:'第4部 第9章\u3000最後の舞台',items:['chapter39_open',...["q229", "q230", "q231", "q232", "q233", "q234"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter39_end'].filter(id=>st(id)).map(auto)},
   {title:'第4部 第10章\u3000還る記憶',items:['chapter40_open',...["q235", "q236", "q237", "q238", "q239", "q240"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter40_end'].filter(id=>st(id)).map(auto)},
   {title:'第5部 第1章\u3000帰ってきた行商人',items:['chapter41_open',...["q241", "q242", "q243", "q244", "q245", "q246"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter41_end'].filter(id=>st(id)).map(auto)},
   {title:'第5部 第2章\u3000常夜の宣言',items:['chapter42_open',...["q247", "q248", "q249", "q250", "q251", "q252"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter42_end'].filter(id=>st(id)).map(auto)},
   {title:'第5部 第3章\u3000宵星の影',items:['chapter43_open',...["q253", "q254", "q255", "q256", "q257", "q258"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter43_end'].filter(id=>st(id)).map(auto)},
   {title:'第5部 第4章\u3000火種',items:['chapter44_open',...["q259", "q260", "q261", "q262", "q263", "q264"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter44_end'].filter(id=>st(id)).map(auto)},
   {title:'第5部 第5章\u3000透子と槐',items:['chapter45_open',...["q265", "q266", "q267", "q268", "q269", "q270"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter45_end'].filter(id=>st(id)).map(auto)},
   {title:'第5部 第6章\u3000火種を壊す',items:['chapter46_open',...["q271", "q272", "q273", "q274", "q275", "q276"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter46_end'].filter(id=>st(id)).map(auto)},
   {title:'第5部 第7章\u3000常夜の本拠',items:['chapter47_open',...["q277", "q278", "q279", "q280", "q281", "q282"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter47_end'].filter(id=>st(id)).map(auto)},
   {title:'第5部 第8章\u3000市守り・常夜',items:['chapter48_open',...["q283", "q284", "q285", "q286", "q287", "q288"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter48_end'].filter(id=>st(id)).map(auto)},
   {title:'第5部 第9章\u3000見る側',items:['chapter49_open',...["q289", "q290", "q291", "q292", "q293", "q294"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter49_end'].filter(id=>st(id)).map(auto)},
   {title:'第5部 第10章\u3000折り返し',items:['chapter50_open',...["q295", "q296", "q297", "q298", "q299", "q300"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter50_end'].filter(id=>st(id)).map(auto)},
   {title:'第6部 第1章\u3000差出人のない小包',items:['chapter51_open',...["q301", "q302", "q303", "q304", "q305", "q306"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter51_end'].filter(id=>st(id)).map(auto)},
   {title:'第6部 第2章\u3000織物の町',items:['chapter52_open',...["q307", "q308", "q309", "q310", "q311", "q312"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter52_end'].filter(id=>st(id)).map(auto)},
   {title:'第6部 第3章\u3000親切な仕立て屋',items:['chapter53_open',...["q313", "q314", "q315", "q316", "q317", "q318"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter53_end'].filter(id=>st(id)).map(auto)},
   {title:'第6部 第4章\u3000姉',items:['chapter54_open',...["q319", "q320", "q321", "q322", "q323", "q324"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter54_end'].filter(id=>st(id)).map(auto)},
   {title:'第6部 第5章\u3000縫いかけの衣装',items:['chapter55_open',...["q325", "q326", "q327", "q328", "q329", "q330"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter55_end'].filter(id=>st(id)).map(auto)},
   {title:'第6部 第6章\u3000綴の企み',items:['chapter56_open',...["q331", "q332", "q333", "q334", "q335", "q336"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter56_end'].filter(id=>st(id)).map(auto)},
   {title:'第6部 第7章\u3000お焚き上げの夜',items:['chapter57_open',...["q337", "q338", "q339", "q340", "q341", "q342"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter57_end'].filter(id=>st(id)).map(auto)},
   {title:'第6部 第8章\u3000白い提灯',items:['chapter58_open',...["q343", "q344", "q345", "q346", "q347", "q348"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter58_end'].filter(id=>st(id)).map(auto)},
   {title:'第6部 第9章\u3000できあがったら',items:['chapter59_open',...["q349", "q350", "q351", "q352", "q353", "q354"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter59_end'].filter(id=>st(id)).map(auto)},
   {title:'第6部 第10章\u3000ほどけない糸',items:['chapter60_open',...["q355", "q356", "q357", "q358", "q359", "q360"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter60_end'].filter(id=>st(id)).map(auto)},
   {title:'第7部 第1章\u3000白い提灯',items:['chapter61_open',...["q361", "q362", "q363", "q364", "q365", "q366"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter61_end'].filter(id=>st(id)).map(auto)},
   {title:'第7部 第2章\u3000夜市の子',items:['chapter62_open',...["q367", "q368", "q369", "q370", "q371", "q372"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter62_end'].filter(id=>st(id)).map(auto)},
   {title:'第7部 第3章\u3000待つ感覚',items:['chapter63_open',...["q373", "q374", "q375", "q376", "q377", "q378"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter63_end'].filter(id=>st(id)).map(auto)},
   {title:'第7部 第4章\u3000おぼえてもらえるよ',items:['chapter64_open',...["q379", "q380", "q381", "q382", "q383", "q384"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter64_end'].filter(id=>st(id)).map(auto)},
   {title:'第7部 第5章\u3000誘い',items:['chapter65_open',...["q385", "q386", "q387", "q388", "q389", "q390"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter65_end'].filter(id=>st(id)).map(auto)},
   {title:'第7部 第6章\u3000決裂',items:['chapter66_open',...["q391", "q392", "q393", "q394", "q395", "q396"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter66_end'].filter(id=>st(id)).map(auto)},
   {title:'第7部 第7章\u3000閉じ市',items:['chapter67_open',...["q397", "q398", "q399", "q400", "q401", "q402"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter67_end'].filter(id=>st(id)).map(auto)},
   {title:'第7部 第8章\u3000白い火',items:['chapter68_open',...["q403", "q404", "q405", "q406", "q407", "q408"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter68_end'].filter(id=>st(id)).map(auto)},
   {title:'第7部 第9章\u3000また来るね',items:['chapter69_open',...["q409", "q410", "q411", "q412", "q413", "q414"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter69_end'].filter(id=>st(id)).map(auto)},
   {title:'第7部 第10章\u3000名前',items:['chapter70_open',...["q415", "q416", "q417", "q418", "q419", "q420"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter70_end'].filter(id=>st(id)).map(auto)},
   {title:'第8部 第1章\u3000山のほうへ',items:['chapter71_open',...["q421", "q422", "q423", "q424", "q425", "q426"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter71_end'].filter(id=>st(id)).map(auto)},
   {title:'第8部 第2章\u3000眠れない村',items:['chapter72_open',...["q427", "q428", "q429", "q430", "q431", "q432"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter72_end'].filter(id=>st(id)).map(auto)},
   {title:'第8部 第3章\u3000白い提灯、ふたたび',items:['chapter73_open',...["q433", "q434", "q435", "q436", "q437", "q438"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter73_end'].filter(id=>st(id)).map(auto)},
   {title:'第8部 第4章\u3000ショール',items:['chapter74_open',...["q439", "q440", "q441", "q442", "q443", "q444"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter74_end'].filter(id=>st(id)).map(auto)},
   {title:'第8部 第5章\u3000夜市の帳面',items:['chapter75_open',...["q445", "q446", "q447", "q448", "q449", "q450"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter75_end'].filter(id=>st(id)).map(auto)},
   {title:'第8部 第6章\u3000おねえちゃんたち',items:['chapter76_open',...["q451", "q452", "q453", "q454", "q455", "q456"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter76_end'].filter(id=>st(id)).map(auto)},
   {title:'第8部 第7章\u3000回収人',items:['chapter77_open',...["q457", "q458", "q459", "q460", "q461", "q462"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter77_end'].filter(id=>st(id)).map(auto)},
   {title:'第8部 第8章\u3000雪の夜',items:['chapter78_open',...["q463", "q464", "q465", "q466", "q467", "q468"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter78_end'].filter(id=>st(id)).map(auto)},
   {title:'第8部 第9章\u3000口ずさむ',items:['chapter79_open',...["q469", "q470", "q471", "q472", "q473", "q474"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter79_end'].filter(id=>st(id)).map(auto)},
   {title:'第8部 第10章\u3000もういちど旅へ',items:['chapter80_open',...["q475", "q476", "q477", "q478", "q479", "q480"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter80_end'].filter(id=>st(id)).map(auto)},
   {title:'第9部 第1章\u3000つぎは、とうこ',items:['chapter81_open',...["q481", "q482", "q483", "q484", "q485", "q486"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter81_end'].filter(id=>st(id)).map(auto)},
   {title:'第9部 第2章\u3000紬ヶ丘から',items:['chapter82_open',...["q487", "q488", "q489", "q490", "q491", "q492"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter82_end'].filter(id=>st(id)).map(auto)},
   {title:'第9部 第3章\u3000おほしさまのボタン',items:['chapter83_open',...["q493", "q494", "q495", "q496", "q497", "q498"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter83_end'].filter(id=>st(id)).map(auto)},
   {title:'第9部 第4章\u3000燃えてもいい',items:['chapter84_open',...["q499", "q500", "q501", "q502", "q503", "q504"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter84_end'].filter(id=>st(id)).map(auto)},
   {title:'第9部 第5章\u3000身代わり',items:['chapter85_open',...["q505", "q506", "q507", "q508", "q509", "q510"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter85_end'].filter(id=>st(id)).map(auto)},
   {title:'第9部 第6章\u3000燃えながら',items:['chapter86_open',...["q511", "q512", "q513", "q514", "q515", "q516"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter86_end'].filter(id=>st(id)).map(auto)},
   {title:'第9部 第7章\u3000燃えるハルカ',items:['chapter87_open',...["q517", "q518", "q519", "q520", "q521", "q522"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter87_end'].filter(id=>st(id)).map(auto)},
   {title:'第9部 第8章\u3000大きくなったら',items:['chapter88_open',...["q523", "q524", "q525", "q526", "q527", "q528"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter88_end'].filter(id=>st(id)).map(auto)},
   {title:'第9部 第9章\u3000見送り',items:['chapter89_open',...["q529", "q530", "q531", "q532", "q533", "q534"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter89_end'].filter(id=>st(id)).map(auto)},
   {title:'第9部 第10章\u3000小さな服の跡',items:['chapter90_open',...["q535", "q536", "q537", "q538", "q539", "q540"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter90_end'].filter(id=>st(id)).map(auto)},
   {title:'第10部 第1章\u3000灯の部屋',items:['chapter91_open',...["q541", "q542", "q543", "q544", "q545", "q546"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter91_end'].filter(id=>st(id)).map(auto)},
   {title:'第10部 第2章\u3000忘れられたものの町',items:['chapter92_open',...["q547", "q548", "q549", "q550", "q551", "q552"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter92_end'].filter(id=>st(id)).map(auto)},
   {title:'第10部 第3章\u3000なぜ、お前が外にいる',items:['chapter93_open',...["q553", "q554", "q555", "q556", "q557", "q558"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter93_end'].filter(id=>st(id)).map(auto)},
   {title:'第10部 第4章\u3000願い',items:['chapter94_open',...["q559", "q560", "q561", "q562", "q563", "q564"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter94_end'].filter(id=>st(id)).map(auto)},
   {title:'第10部 第5章\u3000闇',items:['chapter95_open',...["q565", "q566", "q567", "q568", "q569", "q570"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter95_end'].filter(id=>st(id)).map(auto)},
   {title:'第10部 第6章\u3000星灯の中の灯',items:['chapter96_open',...["q571", "q572", "q573", "q574", "q575", "q576"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter96_end'].filter(id=>st(id)).map(auto)},
   {title:'第10部 第7章\u3000あの方',items:['chapter97_open',...["q577", "q578", "q579", "q580", "q581", "q582"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter97_end'].filter(id=>st(id)).map(auto)},
   {title:'第10部 第8章\u3000正体',items:['chapter98_open',...["q583", "q584", "q585", "q586", "q587", "q588"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter98_end'].filter(id=>st(id)).map(auto)},
   {title:'第10部 第9章\u3000ひかり',items:['chapter99_open',...["q589", "q590", "q591", "q592", "q593", "q594"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter99_end'].filter(id=>st(id)).map(auto)},
   {title:'第10部 第10章\u3000灯守り',items:['chapter100_open',...["q595", "q596", "q597", "q598", "q599", "q600"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter100_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第1部 第1話\u3000戻らない灯',items:['chapter101_open',...["q601", "q602", "q603", "q604", "q605", "q606"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter101_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第1部 第2話\u3000白波町',items:['chapter102_open',...["q607", "q608", "q609", "q610", "q611", "q612"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter102_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第1部 第3話\u3000灯台守',items:['chapter103_open',...["q613", "q614", "q615", "q616", "q617", "q618"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter103_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第1部 第4話\u3000さっちゃんのこえ',items:['chapter104_open',...["q619", "q620", "q621", "q622", "q623", "q624"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter104_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第1部 第5話\u3000忘れ潮',items:['chapter105_open',...["q625", "q626", "q627", "q628", "q629", "q630"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter105_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第1部 第6話\u3000灯台守の姿',items:['chapter106_open',...["q631", "q632", "q633", "q634", "q635", "q636"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter106_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第1部 第7話\u3000泣いていい',items:['chapter107_open',...["q637", "q638", "q639", "q640", "q641", "q642"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter107_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第1部 第8話\u3000灯を入れる',items:['chapter108_open',...["q643", "q644", "q645", "q646", "q647", "q648"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter108_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第1部 第9話\u3000海鳴り',items:['chapter109_open',...["q649", "q650", "q651", "q652", "q653", "q654"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter109_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第1部 第10話\u3000さっちゃん',items:['chapter110_open',...["q655", "q656", "q657", "q658", "q659", "q660"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter110_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第2部 第1話\u3000ネオンの拍子',items:['chapter111_open',...["q661", "q662", "q663", "q664", "q665", "q666"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter111_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第2部 第2話\u3000月兎島',items:['chapter112_open',...["q667", "q668", "q669", "q670", "q671", "q672"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter112_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第2部 第3話\u3000思い出のテーブル',items:['chapter113_open',...["q673", "q674", "q675", "q676", "q677", "q678"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter113_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第2部 第4話\u3000トップバニー',items:['chapter114_open',...["q679", "q680", "q681", "q682", "q683", "q684"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter114_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第2部 第5話\u3000黒いディーラー',items:['chapter115_open',...["q685", "q686", "q687", "q688", "q689", "q690"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter115_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第2部 第6話\u3000オーナーの取引',items:['chapter116_open',...["q691", "q692", "q693", "q694", "q695", "q696"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter116_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第2部 第7話\u3000龍美鈴',items:['chapter117_open',...["q697", "q698", "q699", "q700", "q701", "q702"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter117_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第2部 第8話\u3000最後のステージ',items:['chapter118_open',...["q703", "q704", "q705", "q706", "q707", "q708"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter118_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第2部 第9話\u3000踊る宵闇',items:['chapter119_open',...["q709", "q710", "q711", "q712", "q713", "q714"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter119_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第2部 第10話\u3000SHION∞',items:['chapter120_open',...["q715", "q716", "q717", "q718", "q719", "q720"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter120_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第3部 第1話\u3000橙色の灯',items:['chapter121_open',...["q721", "q722", "q723", "q724", "q725", "q726"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter121_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第3部 第2話\u3000ランプの女王',items:['chapter122_open',...["q727", "q728", "q729", "q730", "q731", "q732"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter122_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第3部 第3話\u3000女王の屋敷',items:['chapter123_open',...["q733", "q734", "q735", "q736", "q737", "q738"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter123_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第3部 第4話\u3000待つ灯',items:['chapter124_open',...["q739", "q740", "q741", "q742", "q743", "q744"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter124_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第3部 第5話\u3000千灯の残響',items:['chapter125_open',...["q745", "q746", "q747", "q748", "q749", "q750"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter125_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第3部 第6話\u3000市の最初の晩',items:['chapter126_open',...["q751", "q752", "q753", "q754", "q755", "q756"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter126_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第3部 第7話\u3000ランプの女王',items:['chapter127_open',...["q757", "q758", "q759", "q760", "q761", "q762"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter127_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第3部 第8話\u3000幻の夜市',items:['chapter128_open',...["q763", "q764", "q765", "q766", "q767", "q768"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter128_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第3部 第9話\u3000市を開く宵闇',items:['chapter129_open',...["q769", "q770", "q771", "q772", "q773", "q774"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter129_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第3部 第10話\u3000また来たよ',items:['chapter130_open',...["q775", "q776", "q777", "q778", "q779", "q780"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter130_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第4部 第1話\u3000白い糸',items:['chapter131_open',...["q781", "q782", "q783", "q784", "q785", "q786"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter131_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第4部 第2話\u3000ニードル通り',items:['chapter132_open',...["q787", "q788", "q789", "q790", "q791", "q792"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter132_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第4部 第3話\u3000なりたい誰か',items:['chapter133_open',...["q793", "q794", "q795", "q796", "q797", "q798"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter133_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第4部 第4話\u3000マギー',items:['chapter134_open',...["q799", "q800", "q801", "q802", "q803", "q804"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter134_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第4部 第5話\u3000トルソーの残響',items:['chapter135_open',...["q805", "q806", "q807", "q808", "q809", "q810"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter135_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第4部 第6話\u3000白いグレイ',items:['chapter136_open',...["q811", "q812", "q813", "q814", "q815", "q816"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter136_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第4部 第7話\u3000十一時五十九分',items:['chapter137_open',...["q817", "q818", "q819", "q820", "q821", "q822"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter137_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第4部 第8話\u3000縫う宵闇',items:['chapter138_open',...["q823", "q824", "q825", "q826", "q827", "q828"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter138_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第4部 第9話\u3000結び目',items:['chapter139_open',...["q829", "q830", "q831", "q832", "q833", "q834"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter139_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第4部 第10話\u3000始まりの町へ',items:['chapter140_open',...["q835", "q836", "q837", "q838", "q839", "q840"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter140_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第5部 第1話\u3000黒い提灯の列',items:['chapter141_open',...["q841", "q842", "q843", "q844", "q845", "q846"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter141_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第5部 第2話\u3000連れ戻す',items:['chapter142_open',...["q847", "q848", "q849", "q850", "q851", "q852"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter142_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第5部 第3話\u3000市の番人',items:['chapter143_open',...["q853", "q854", "q855", "q856", "q857", "q858"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter143_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第5部 第4話\u3000集まる灯',items:['chapter144_open',...["q859", "q860", "q861", "q862", "q863", "q864"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter144_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第5部 第5話\u3000常夜',items:['chapter145_open',...["q865", "q866", "q867", "q868", "q869", "q870"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter145_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第5部 第6話\u3000灯を入れる',items:['chapter146_open',...["q871", "q872", "q873", "q874", "q875", "q876"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter146_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第5部 第7話\u3000空に届く闇',items:['chapter147_open',...["q877", "q878", "q879", "q880", "q881", "q882"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter147_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第5部 第8話\u3000みんなの灯',items:['chapter148_open',...["q883", "q884", "q885", "q886", "q887", "q888"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter148_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第5部 第9話\u3000宵闇',items:['chapter149_open',...["q889", "q890", "q891", "q892", "q893", "q894"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter149_end'].filter(id=>st(id)).map(auto)},
   {title:'第2章 第5部 第10話\u3000宵星',items:['chapter150_open',...["q895", "q896", "q897", "q898", "q899", "q900"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter150_end'].filter(id=>st(id)).map(auto)},
   {title:'幕間「面祭りの夜」 第1話\u3000面の蔵',items:['chapter151_open',...["q901", "q902", "q903", "q904"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter151_end'].filter(id=>st(id)).map(auto)},
   {title:'幕間「面祭りの夜」 第2話\u3000狐の声',items:['chapter152_open',...["q905", "q906", "q907", "q908"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter152_end'].filter(id=>st(id)).map(auto)},
   {title:'幕間「面祭りの夜」 第3話\u3000おかめの笑顔',items:['chapter153_open',...["q909", "q910", "q911", "q912"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter153_end'].filter(id=>st(id)).map(auto)},
   {title:'幕間「面祭りの夜」 第4話\u3000隈取の舞台',items:['chapter154_open',...["q913", "q914", "q915", "q916"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter154_end'].filter(id=>st(id)).map(auto)},
   {title:'幕間「面祭りの夜」 第5話\u3000吠える阿形',items:['chapter155_open',...["q917", "q918", "q919", "q920"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter155_end'].filter(id=>st(id)).map(auto)},
   {title:'幕間「面祭りの夜」 第6話\u3000般若の訪問',items:['chapter156_open',...["q921", "q922", "q923", "q924"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter156_end'].filter(id=>st(id)).map(auto)},
   {title:'幕間「面祭りの夜」 第7話\u3000面祭りの夜',items:['chapter157_open',...["q925", "q926", "q927", "q928"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter157_end'].filter(id=>st(id)).map(auto)},
   {title:'第3章 第1話\u3000阿形が消えた',items:['chapter158_open',...["q929", "q930", "q931", "q932"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter158_end'].filter(id=>st(id)).map(auto)},
   {title:'第3章 第2話\u3000白い獣の面',items:['chapter159_open',...["q933", "q934", "q935", "q936"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter159_end'].filter(id=>st(id)).map(auto)},
   {title:'第3章 第3話\u3000取り立てた灯',items:['chapter160_open',...["q937", "q938", "q939", "q940"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter160_end'].filter(id=>st(id)).map(auto)},
   {title:'第3章 第4話\u3000契約書',items:['chapter161_open',...["q941", "q942", "q943", "q944"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter161_end'].filter(id=>st(id)).map(auto)},
   {title:'第3章 第5話\u3000チーム対チーム',items:['chapter162_open',...["q945", "q946", "q947", "q948"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter162_end'].filter(id=>st(id)).map(auto)},
   {title:'第3章 第6話\u3000燃えない灯',items:['chapter163_open',...["q949", "q950", "q951", "q952"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter163_end'].filter(id=>st(id)).map(auto)},
   {title:'第3章 第7話\u3000窓口の人',items:['chapter164_open',...["q953", "q954", "q955", "q956"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter164_end'].filter(id=>st(id)).map(auto)},
   {title:'第3章 第8話\u3000最後の公演',items:['chapter165_open',...["q957", "q958", "q959", "q960"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter165_end'].filter(id=>st(id)).map(auto)},
   {title:'第3章 第9話\u3000契約を切る',items:['chapter166_open',...["q961", "q962", "q963", "q964"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter166_end'].filter(id=>st(id)).map(auto)},
   {title:'第3章 第10話\u3000取り立て人の背後',items:['chapter167_open',...["q965", "q966", "q967", "q968"].flatMap(k=>[k+'_intro',k+'_pre',k]),'chapter167_end'].filter(id=>st(id)).map(auto)}
  ];
  for(const c of chapters){c.items=c.items.filter(x=>x&&(x.id==='__prologue'||x.id==='__opening'||st(x.id)));c.open=c.items.filter(x=>x.ok);c.unread=c.open.filter(x=>!x.read).length;c.locked=c.items.length-c.open.length;}
 return chapters;
}

function storyMenu(){
 const chapters=buildStoryChapters();
 const visible=chapters.map((c,i)=>({...c,i})).filter(c=>c.open.length);
 let next=null,nextCh=null;for(const c of visible){const x=c.open.find(y=>!y.read);if(x){next=x;nextCh=c;break;}}
 const current=nextCh?nextCh.i:(visible.length?visible[visible.length-1].i:0);
 const openIdx=storyMenuOpen===null?current:storyMenuOpen;
 const go=x=>x.id==='__opening'?'replayOpening()':x.id==='__prologue'?'openPrologue()':`openStory('${x.id}')`;
 const nextCard=next?`<section class="card pad story-next"><small>次に読む話・${esc(nextCh.title)}</small><h2>${esc(next.label)}</h2><button type="button" class="btn primary story-next-btn" onclick="${go(next)}">読む ▸</button></section>`
  :`<section class="card pad story-next is-done"><small>未読の物語はありません</small><h2>依頼を進めると、続きの物語が解放されます</h2><button type="button" class="btn outline" onclick="change('city')">クエスト画面へ ›</button></section>`;
 const STORY_PARTS=[{key:'p1',title:'第1部',sub:'宵星',from:0,to:10},{key:'p2',title:'第2部',sub:'灯を売る人',from:11,to:20},{key:'p3',title:'第3部',sub:'灯籠流しの町',from:21,to:30},{key:'p4',title:'第4部',sub:'仮面の舞台',from:31,to:40},{key:'p5',title:'第5部',sub:'見る側',from:41,to:50},{key:'p6',title:'第6部',sub:'縫いかけの衣装',from:51,to:60},{key:'p7',title:'第7部',sub:'つぎは、イブキ',from:61,to:70},{key:'p8',title:'第8部',sub:'子守歌',from:71,to:80},{key:'p9',title:'第9部',sub:'おほしさまのボタン',from:81,to:90},{key:'p10',title:'第10部',sub:'ひかり',from:91,to:100},{key:'s2p1',title:'第2章 第1部',sub:'つぎの、こころを',from:101,to:110},{key:'s2p2',title:'第2章 第2部',sub:'月兎島',from:111,to:120},{key:'s2p3',title:'第2章 第3部',sub:'千灯市',from:121,to:130},{key:'s2p4',title:'第2章 第4部',sub:'霧の都',from:131,to:140},{key:'s2p5',title:'第2章 第5部',sub:'最後の市',from:141,to:150},{key:'mm1',title:'幕間',sub:'面祭りの夜',from:151,to:157},{key:'s3',title:'第3章',sub:'白い獣の面',from:158,to:167}];
 const partOf=i=>(STORY_PARTS.find(p=>i>=p.from&&i<=p.to)||STORY_PARTS[0]).key;
 const openPart=storyPartOpen||'';
 const chapterLabel=t=>String(t).replace(/^第\d+部\s*/,'');
 const openingCard=`<section class="card story-part story-opening"><button type="button" class="story-part-head" onclick="replayOpening()"><span><b>オープニング</b><em>物語のはじまり</em></span><span class="story-chapter-arrow">▶</span></button></section>`;
 const badge=n=>n?`<i class="story-new">未読${n}</i>`:'';
 const part=STORY_PARTS.find(p=>p.key===openPart);
 const partChapters=p=>visible.filter(c=>c.i>=p.from&&c.i<=p.to);
 const chap=part?partChapters(part).find(c=>c.i===storyMenuOpen):null;
 let level='parts',panel='';
 if(part&&chap){
  level='episodes';
  panel=`<div class="os-level-head"><button type="button" class="os-back" onclick="toggleStoryPart('${part.key}')">‹ ${esc(part.title)}</button><b>${esc(chapterLabel(chap.title))}</b><em>${chap.open.length}話${chap.locked?`・あと${chap.locked}話`:''}</em></div>
  <ol class="os-grid os-ep-grid">${chap.open.map(x=>`<li><button type="button" class="story-ep ${x.read?'is-read':'is-unread'}" onclick="${go(x)}"><span>${esc(x.label)}</span>${x.read?'':'<b class="story-new">NEW</b>'}</button></li>`).join('')}</ol>`;
 }else if(part){
  level='chapters';
  panel=`<div class="os-level-head"><button type="button" class="os-back" onclick="toggleStoryPart('')">‹ 部の一覧</button><b>${esc(part.title)}　${esc(part.sub)}</b></div>
  <div class="os-grid os-chap-grid">${partChapters(part).map(c=>`<button type="button" class="os-chap ${c.unread?'has-unread':''}" onclick="openStoryChapterView(${c.i})"><b>${esc(chapterLabel(c.title))}</b><em>${c.open.length}話 ${badge(c.unread)}</em></button>`).join('')}</div>`;
 }else{
  panel=`<div class="os-grid os-part-grid">${STORY_PARTS.map(p=>{const cs=partChapters(p);if(!cs.length)return '';const un=cs.reduce((n,c)=>n+c.unread,0);
   return `<button type="button" class="os-part ${p.key===partOf(current)?'is-current':''}" onclick="toggleStoryPart('${p.key}')"><small>${esc(p.title)}</small><b>${esc(p.sub)}</b><em>${cs.length}${p.key.startsWith('s')?'話':'章'} ${badge(un)}</em><span class="story-chapter-arrow">›</span></button>`;}).join('')}</div>`;
 }
 return `<div class="os-page os-story" data-level="${level}"><div class="os-side">${heading('STORY / LIBRARY','ストーリー','')}${nextCard}${openingCard}</div><div class="os-tree">${panel}</div></div>`;
}
let lobbySelected=(typeof S.homeFavorite==='string'&&PEOPLE[S.homeFavorite]&&heroV0690Visible(S.homeFavorite,S)&&(HERO_IDS.includes(S.homeFavorite)||UNITS.some(u=>u.person===S.homeFavorite&&data(u.id))))?S.homeFavorite:'momoka',lobbyLine=0;
let candidatePreviewPose='standing';
let rosterFilter='all', rosterRoleFilter='all', rosterHighlight='';
// 編成画面だけの選択状態。保存データとは分離して管理する。
let rosterEditSlot=0, rosterRarityFilter='all', rosterPickerOpen=false, rosterCollectionOpen=false; // v0.34.69.x: 交代は押したときだけ一覧を開く
function selectRosterSlot(index){if(hiddenV0690Party())return toast('編成の保存内容を保持するため公開再開後に変更できます');if(!Number.isInteger(index)||index<0||index>3)return;rosterEditSlot=index;rosterPickerOpen=true;render();}
function closeRosterPicker(){rosterPickerOpen=false;render();}
function toggleRosterCollection(){rosterCollectionOpen=!rosterCollectionOpen;render();}
function changeRosterRarityFilter(value){if(!['all','R','SR','SSR','UR'].includes(value))return;rosterRarityFilter=value;render();}
function assignRosterOwnedUnit(id){if(hiddenV0690Party())return toast('元の一時非表示の編成を保持するため公開再開後に変更できます');if(!data(id)||!unit(id))return toast('未所持のユニットは編成できません');rosterPickerOpen=false;return setSlot(rosterEditSlot,id);}

const isConcept=personId=>personId.startsWith('concept')&&!DISTRICT_HERO_IDS.includes(personId);
const homeMembers=()=>Array.from(new Set([...HERO_IDS.filter(id=>romanceHeroAvailable(id)),...UNITS.filter(u=>data(u.id)&&heroV0690Visible(u.person,S)).map(u=>u.person)]));
function lobbyCycle(offset){const members=homeMembers();let current=members.indexOf(lobbySelected);lobbySwitch(members[(current+offset+members.length)%members.length]||members[0]||'momoka')}
function homeFromRoster(p){if(!homeMembers().includes(p))return; lobbySwitch(p);change('home')}
function changeRosterFilter(filter){if(!['all','owned','unowned','visual','trainable'].includes(filter))return;rosterFilter=filter;render();}
function changeRosterRoleFilter(role){if(!['all','attacker','tank','healer','support'].includes(role))return;rosterRoleFilter=role;render();}
// UI-only availability: never changes costs, owned data, or level/copy calculations.
function canTrainUnit(u){
 const d=u&&data(u.id);
 return !!(d&&((d.lv<levelCapFor(d)&&S.gold>=d.lv*ECONOMY.LEVEL_COST_PER_LV)||(d.lb<7&&d.copies>0)));
}
function setArtPose(pose){if(!['dynamic','neutral'].includes(pose))return;S.artPose=pose;persist();render();}
function poseSelector(personId){
 if(!hasDrivePose(personId))return '';
 return `<div class="art-pose-switch" role="group" aria-label="立ち絵ポーズを切り替える"><span>立ち絵</span><button class="${S.artPose==='dynamic'?'selected':''}" type="button" aria-pressed="${S.artPose==='dynamic'}" onclick="setArtPose('dynamic')">動きあり</button><button class="${S.artPose==='neutral'?'selected':''}" type="button" aria-pressed="${S.artPose==='neutral'}" onclick="setArtPose('neutral')">棒立ち</button></div>`;
}

function highlightUnit(id){if(!BYID[id])return;rosterHighlight=id;render();}

function lobbySwitch(p){if(!PEOPLE[p]||!homeMembers().includes(p))return;lobbySelected=p;lobbyLine=0;
 // Retain a hidden heroine's saved home choice while temporarily displaying others.
 if(heroV0690Visible(S.homeFavorite,S)){S.homeFavorite=p;S.homeUnitId=homeUnit(p)?.id||null;persist();}
 if(view==='home')render()}
// v0.68.6.0: ホームでキャラをタッチしたときの専用セリフ（頭をなでる／つつく／つつきすぎ）
let homeTouchLine=null,homeTouchLast={},homeTouchStage=0;
const HOME_TOUCH_LINES=Object.freeze({
 momoka:{head:['わっ、頭なでた!?　……えへへ、もう一回だけなら、いいよ。','なでなでされると、たい焼きより元気出るかも！','ちょ、ちょっと！　髪がくしゃくしゃになっちゃう〜。'],tap:['なになに？　呼んだ？','つんつんしないの！　くすぐったいってば。','ん？　今日のおすすめは、商店街のたい焼き屋さんだよ！'],many:['もー！　責任者さん、さっきからつつきすぎ！','……そんなに構ってほしいの？　しょうがないなあ。']},
 milku:{head:['あ……。撫でられるのは、少しだけ恥ずかしいです。','ふふ、子ども扱いですか？　……悪くはないですけど。','お、お茶がこぼれちゃいますから……！'],tap:['はい、なんでしょう？','ひゃっ……びっくりしました。','おかわりですか？　すぐに淹れますね。'],many:['も、もう……そんなにつつかれたら、手元が狂ってしまいます。','ふふ、今日はずいぶん甘えん坊さんですね。']},
 polite:{head:['あ……撫でられると、少し照れてしまいます。','ふふ、ありがとうございます。元気が出ました。','急にどうしたんですか？　……嫌じゃないですけど。'],tap:['はい、呼びましたか？','わっ……びっくりしました。','何かご用でしょうか？'],many:['も、もう……からかわないでください。','そんなにつつかれたら、困ってしまいます。']},
 casual:{head:['わっ、なに急に？　……まあ、悪くないけど。','えへへ、なでられるの、けっこう好きかも。','髪、くしゃくしゃになるってば〜。'],tap:['ん？　呼んだ？','わっ、びっくりした！','なになに、どうしたの？'],many:['もー、つつきすぎ！','ちょっと、さっきから何回目？　……ふふ、しょうがないなあ。']}
});
// v0.68.7.0: 胸のあたりを触ったとき。1回目は慌てる、続けると怒る、さらに続けると本気で引く（段階は10秒で元に戻る）
const HOME_TOUCH_CHEST=Object.freeze({
 momoka:[['ひゃっ!?　ど、どこ触ってるの、責任者さん！','わわっ……！　い、今のは事故だよね？　事故ってことにしてあげる！','ちょっ……!?　し、心臓に悪いから、そういうのナシ！'],['もー！　二回目は事故じゃないでしょ！　たい焼きおごりの刑だからね！','責任者さんのえっち！　……ほんとに怒るよ？'],['……責任者さん。しばらく口きいてあげない。','ねえ、玲奈さん呼んでこようか？　本気で。']],
 milku:[['きゃっ……！　あ、あの、そこは……その……。','ひゃい!?　お、お盆、落としそうになりました……！','……っ。い、今のは見なかったことにしますね。'],['あの……二度目は、さすがに怒りますよ？','もう……！　お茶、熱いのを淹れて差し上げましょうか？'],['……責任者さん。今日のおやつは、なしです。','そういうことをする方には、もうお茶は出せません。']],
 polite:[['ひゃっ……!?　ど、どこを触っているんですか！','い、今のは……手が滑っただけ、ですよね？','……っ！　急にそういうのは、困ります……！'],['二回目は、さすがに見過ごせませんよ？','怒りますよ……？　本当に。'],['……最低です。しばらく近づかないでください。','次やったら、本気で通報しますからね。']],
 casual:[['ひゃっ!?　ちょ、どこ触ってんの！','わっ……!?　い、今のはナシ！　ノーカン！','……っ、びっくりしたじゃん！　なに考えてんの！'],['ちょっと！　二回目はわざとでしょ！','いい加減にしないと、ほんとに怒るからね！'],['……最っ低。しばらく話しかけないで。','はい、次やったら絶交ね。本気で。']]
});
let homeChestCount=0,homeChestAt=0;
// v0.69.0.0: ヒロインごとのタッチ専用セリフ。h=頭をなでる, t=つつく, m=つつきすぎ, c=胸（[1回目, 続けて, さらに]）
const HOME_TOUCH_BY_ID=Object.freeze({
koharu:{h:['あ……撫でていただくなんて、恐縮です。……ご宿泊のお客様ではありませんよね？','ふふ、頭を撫でられるのは、お客様にもされたことがありません。'],t:['はい、ご用件を承ります。……あ、また接客口調に。','ひゃっ。お呼びでしょうか、責任者さん。'],m:['お、お客様……ではなくて、責任者さん。それ以上はフロントにご相談を……！'],c:[['ひゃっ!?　し、失礼ですが、そちらはサービスの対象外でございます……！','……っ！　お、お客様、困ります……あ、責任者さんでした。'],['二度目は、さすがに支配人に報告いたしますよ……？'],['……本日は、これにてチェックアウトとさせていただきます。']]},
lilith:{h:['なっ……我が髪に触れるとは。……べ、別に、嫌ではないぞ。','ふ、ふん。撫でる許可など出しておらぬが……もう少しだけなら、よい。'],t:['なんだ、我を呼んだか？','ひゃっ……!?　き、急に触れるでない、心臓が止まるかと思った……。'],m:['しつこいぞ！　黒薔薇の呪いをかけてやろうか……！'],c:[['なっ……なななっ!?　ど、どこに触れておる、無礼者っ！','ひゃああっ!?　そ、そこは結界の内側だぞ！'],['二度目だと!?　……本気で、怒るからな。……ほんとに。'],['……もう知らない。普通に、嫌。']]},
shio:{h:['わっ、先輩？　……えへへ、撫でられるの、好きかもです。','頭なでられると、泳ぎ切ったあとみたいにほっとします。'],t:['はい、先輩！　なんですか？','わっ、びっくりした！　プールサイドなら転んでますよ〜。'],m:['もー、先輩！　つつきすぎです、息継ぎさせてください！'],c:[['ひゃっ!?　せ、先輩!?　そこはダメです……！','わわっ……！　い、今のは水しぶきのせいってことに……なりませんよね!?'],['先輩、二回目はさすがにイエローカードです！'],['……先輩のこと、ちょっと見損ないました。']]},
kaname:{h:['……子ども扱い？　別に、いいけど。','撫でたって、何も出ないわよ。……少しは落ち着くけど。'],t:['何？　用があるなら言って。','……驚かせないで。反射で構えるところだった。'],m:['しつこい。マスク、つけ直すわよ。'],c:[['っ……!?　どこ触ってるの。','……今の、わざとじゃないなら黙っておくわ。'],['二度目は見逃さない。次は手を払うから。'],['……最低。しばらく私に近づかないで。']]},
koyori:{h:['えへへ、もっと撫でていいよ？　お姉ちゃんには内緒ね。','わ、なでなでだ。ケーキ一個分くらい元気出たかも！'],t:['なーに？　わたしに用？','ひゃっ、くすぐったい！　もう、責任者さんってば。'],m:['つつきすぎ〜！　ひよりお姉ちゃんに言いつけちゃうよ？'],c:[['ひゃっ!?　ちょ、ちょっと、どこ触ってるの!?','わっ……!?　い、今のはノーカンにしてあげる……今だけ！'],['二回目はダメ！　ほんとにお姉ちゃん呼ぶからね！'],['……責任者さん、さいてー。しばらく口きかない。']]},
marin:{h:['お、なになに？　頭なでるとか、ちょっと照れるんだけど。','へへ、悪くないじゃん。たまには甘やかされるのもアリかも。'],t:['んー？　呼んだ？　注文なら聞くよ〜。','わっ、びびった！　氷落とすとこだったじゃん。'],m:['ちょっと〜、つつきすぎ！　営業妨害だかんね？'],c:[['はっ!?　ちょ、どこ触ってんの！','わっ……!?　い、今のはナシ！　見なかったことにしたげる！'],['二回目はわざとっしょ！　店から叩き出すよ？'],['……マジでないわ。出禁ね、出禁。']]},
erika:{h:['あら、大胆ね。……でも、嫌いじゃないわ。','撫でるのは自由よ。その代わり、何をくれるのかしら？'],t:['なあに？　情報のご依頼？','ふふ、そんな触り方じゃ、私は驚かないわよ。'],m:['しつこい男は、情報の値段が上がるわよ？'],c:[['……あら。そこに触れる対価、払えるのかしら？','ふふ、今のは見なかったことにしてあげる。一度だけね。'],['二度目は高くつくわよ。覚悟はある？'],['……興ざめね。今日はもう店じまいよ。']]},
tsubaki:{h:['わっ、急になに？　……ふふ、撫でられるの、久しぶりかも。','楓にはよくやってたけど、される側って新鮮ね。'],t:['なに？　調査の話？　すぐ行くわよ！','ひゃっ、びっくりした！　背中つつかないでよ。'],m:['ちょっと、つつきすぎ！　足が先に出ちゃうわよ？'],c:[['ひゃっ!?　ちょ、ちょっと、どこ触ってるのよ！','わっ……!?　い、今のは事故ってことにしといてあげる！'],['二回目は事故じゃないでしょ！　本気で蹴るわよ？'],['……最低。楓にも近づかないでよね。']]},
kaede:{h:['あ……。撫でられると、少しだけ安心します。','ふふ……椿にもよくこうしてもらいました。'],t:['はい……呼びましたか？','ひゃっ……。す、すみません、驚いてしまって。'],m:['あ、あの……そんなにつつかれると、どうしたらいいか……。'],c:[['ひゃっ……!?　あ、あの、そこは……。','……っ。い、今のは、気づかなかったことにします……。'],['……二度目は、さすがに悲しいです。'],['……しばらく、ひとりにしてください。椿を呼びますね。']]},
riko:{h:['え、なにこれ、恋愛ドラマの導入？　……どきっとしたじゃん。','なでなでとか、反則でしょ。……もう一回だけね。'],t:['なになに？　恋バナ？','わっ、びっくり！　試着室ならカーテン閉めてるとこだよ。'],m:['もー、つつきすぎ！　ドラマならここで振られてるよ？'],c:[['ひゃっ!?　ちょっ、どこ触ってんの！','わっ……!?　い、今のはドラマ的にもアウトだから！'],['二回目は完全に悪役の動きだよ!?'],['……はい、最終回。打ち切りです。']]},
noel:{h:['あ……撫でられると、胸のあたりがあったかくなります。日記に書いておきますね。','ふふ、これ、好きかもしれません。……覚えておきたいです。'],t:['はい、なんでしょう？','ひゃっ……。いまのは、くすぐったいって感覚ですね。'],m:['そんなにつつかれたら、日記が「つつかれた」で埋まっちゃいます……。'],c:[['ひゃっ……!?　あ、あの……そこは、触っちゃいけないところだと思います。','……っ。い、今のは……びっくりしました。'],['二回目は、千夏さんに相談しますね……？'],['……今日の日記には、責任者さんのこと、書きません。']]},
mio:{h:['ぴゃっ……!?　あ、頭……。……い、いやじゃない、です。','な、撫でられると……配信のときより、声、出なくなります……。'],t:['……あ、は、はい。なん、でしょう……。','ひゃっ……！　き、急に触られると、心臓が……。'],m:['あ、あの……そんなにつつかれると、配信、切ります……。'],c:[['ぴゃああっ!?　ど、どど、どこ触って……!?','……っ！　い、いまの、配信してなくてよかった……。'],['に、二回目は……ブロック、します……っ。'],['……もう、オフラインです。話しかけないで……。']]},
jun:{h:['……なんだよ。ヘルメット越しじゃないと、照れるだろ。','撫でるとか、ガキ扱いか？　……まあ、別にいいけど。'],t:['なんだ。荷物か？','っ、急に触んな。反射で避けるとこだった。'],m:['しつこい。置いてくぞ。'],c:[['っ……!?　どこ触ってんだ、あんた。','……今のは見なかった。次はないからな。'],['二回目は、さすがにキレるぞ。'],['……しばらく顔見せんな。裏道で撒いてやる。']]},
yume:{h:['あら……撫でていただくなんて、子どもの頃以来です。','ふふ、こういうのは、八年経っても変わらず嬉しいものですね。'],t:['はい、なんでしょうか？','きゃっ……。驚きました、今の方は気軽に触れるのですね。'],m:['あの……今の時代では、それが普通なのでしょうか……？'],c:[['きゃっ……!?　そ、そこは……いけません……！','……っ。い、今のは、見なかったことにいたします。'],['二度目は、どの時代でもいけないことですよ……？'],['……少し、距離を置かせてください。']]},
shino:{h:['……撫でんな。値上げするぞ。','っ……。今のは、タダにしといてやる。一回だけな。'],t:['なんだ。取引の話か？','急に触るな。手、出るとこだったぞ。'],m:['しつこい。情報料、倍にすんぞ。'],c:[['っ……!?　どこ触ってんだ、てめえ。','……今のは記録に残さないでやる。借りだからな。'],['二度目はねえぞ。腕へし折る。'],['……取引は打ち切りだ。二度と来んな。']]},
hiyori:{h:['あら……撫でられるのなんて、いつぶりかしら。','ふふ、いつもこよりにしてあげる側だから……少し照れるわね。'],t:['はい、なあに？　手伝いが必要？','きゃっ。もう、クリーム絞ってたら大惨事よ？'],m:['もう、つつきすぎ。仕込みが進まないじゃない。'],c:[['きゃっ……!?　ど、どこ触ってるの……！','……っ。い、今のは、手が滑ったのよね？'],['二度目は怒るわよ。……こよりの前では絶対にやめてね。'],['……しばらく、お店に来ないで。']]},
ageha:{h:['……なに。撫でたら機嫌取れると思った？　……まあ、悪くないけど。','髪、崩れるんだけど。……五秒だけなら許す。'],t:['なに？　ネイルの予約？','っ、急に触んないでよ。手元狂うでしょ。'],m:['しつこい。指先、デコってやろうか？'],c:[['……は？　今どこ触った？','……今のは事故ってことにしといてあげる。貸しね。'],['二回目は嘘つけないでしょ。わざとね。'],['……あんた、最低。もう顔も見たくない。']]},
kirari:{h:['わっ!?　な、撫でてもらえるなんて！　が、頑張った甲斐がありました！','えへへ……全力で嬉しいです！'],t:['はいっ！　なんでしょう！','わわっ！　び、びっくりしました！'],m:['あの、あの！　つつきすぎです！　でも全力で受け止めます！'],c:[['ひゃっ!?　あ、あの、そ、そこは……！','わっ……!?　い、今のは……矢印の付け間違いみたいなものですよね!?'],['二回目は……さすがに全力で怒ります！'],['……振興会に、正式に抗議します。']]},
maron:{h:['……えへへ。今日のあなたは、かすみ草みたいにやさしいね。','撫でられると、ひなたぼっこしてる気分になるの……。'],t:['……ん？　呼んだ？','わ……びっくりした。お花、落とすとこだった。'],m:['そんなにつつくと……茎みたいに、折れちゃうよ……？'],c:[['ひゃっ……!?　あ、あの……そこは……。','……っ。いまのは……見なかったことにするね。'],['二回目は……弟切草をあげる。花言葉は「恨み」。'],['……もう、お花選んであげない。']]},
yui:{h:['……なんですか急に。撫でても、話は最後まで聞きますよ。','はいはい、撫でたいなら撫でてください。……照れますけど。'],t:['はい、なんですか？','わっ。本を落とすところでしたよ、もう。'],m:['つつきすぎです。ツッコミ待ちですか？'],c:[['ひゃっ!?　ちょ、ちょっと、どこ触ってるんですか！','……っ。今のは、さすがにツッコミじゃ済みませんよ？'],['二回目はアウトです。真剣に怒りますからね。'],['……出入り禁止です。この店にも、私にも。']]},
shizuku:{h:['お、撫でるの？　……いい画です、今の。撮っとけばよかった。','わ、これ好きかも。もう一回いいですか？'],t:['はい？　何か撮ってほしいものあります？','わっ、カメラ揺れた！　びっくりしました。'],m:['つつきすぎです。手ブレ補正でも追いつきませんよ？'],c:[['ひゃっ!?　ちょ、どこ触ってるんですか！','……っ。今のは、カメラ回ってなくてよかったです。'],['二回目は、証拠映像として残しますね。'],['……しばらく、撮影協力しません。']]},
suiran:{h:['……あら。撫でるなら、もう少し丁寧になさい。','ふふ、茶葉占いには出ていなかったわね、これは。'],t:['なに？　お茶のおかわり？','っ……驚かせないで。お湯、こぼすところだったわ。'],m:['しつこいわね。苦いお茶を淹れてあげましょうか？'],c:[['……っ!?　どこを触っているの。','……今のは、見逃してあげる。一度だけよ。'],['二度目は、その顔に熱いお茶ね。'],['……出ていって。しばらく店の敷居をまたがないで。']]},
kyoko:{h:['……何？　取材の見返りのつもり？　……まあ、受け取っておくわ。','撫でられるなんて、記事にもできないわね。'],t:['なに？　ネタ持ってきた？','っと、急に触らないで。メモ落としたでしょ。'],m:['しつこいわね。あなたのこと、記事にするわよ？'],c:[['っ……!?　どこ触ってるの。','……今のは、オフレコにしておいてあげる。'],['二度目は、一面記事にするわよ。'],['……最低。今後一切、取材協力しないから。']]},
cocoa:{h:['……お、お客様、それはオプションに含まれておりません♪　……で、でも、まあ。','撫でんなし。……べつに、嫌とは言ってないけど。'],t:['はい♪　ご注文はお決まりですか？','っ……なに。急に触んないで。'],m:['つつきすぎ。笑顔、もう営業終了だから。'],c:[['ひゃっ!?　お、お客様!?　お触りは厳禁です……！','……っ、今のは聞かなかったことにしたげる。今回だけ。'],['二回目は出禁ね。マジで。'],['……最低。もう二度とおかえりなさいって言わない。']]},
mai:{h:['あら、撫でてくれるの？　旅先で優しくされると、弱いのよね。','ふふ、悪くないわ。もう少しだけ、このままでいて。'],t:['なあに？　次の旅の相談？','ひゃっ、くすぐったい！　踊りの途中なら転んでたわよ。'],m:['もう、しつこい。そんなに構ってほしいの？'],c:[['きゃっ!?　ど、どこ触ってるの、もう！','……っ。今のは、旅の恥はかき捨てってことにしてあげる。'],['二回目は、さすがに怒るわよ？'],['……次の町に、ひとりで行こうかしら。']]},
luna:{h:['……なに。撫でるとか、柄じゃないんだけど。……もう少しなら、いい。','……ふん。悪くないメロディーね、これ。'],t:['……何。用ないなら黙ってて。','っ、急に触んないで。音外すとこだった。'],m:['しつこい。アンコールはないから。'],c:[['っ……!?　どこ触ってんの。','……今のは、なかったことにしてやる。'],['二回目は、マイクで殴る。'],['……最低。もうあんたのために歌わない。']]},
makoto:{h:['……何のつもり？　撫でても予算は増えないわよ。','……ふう。まあ、疲れていたのは事実ね。少しだけなら。'],t:['何？　報告書の件？','っ……驚かせないで。書類が散らばったじゃない。'],m:['つつく暇があるなら、報告書を出しなさい。'],c:[['……っ!?　どこを触っているの。','……今のは、記録には残さないでおくわ。'],['二度目は、正式に懲戒の手続きを取るわよ。'],['……あなたの予算、全額カットね。']]},
fumika:{h:['あら……撫でられるなんて、物語の中の出来事みたいです。','ふふ、こういう場面、昔の小説によく出てきますね。'],t:['はい、何か調べものですか？','きゃっ……。本を落とすところでした。'],m:['そんなにつつかれると、栞の場所を見失ってしまいます……。'],c:[['きゃっ……!?　そ、そこは……いけません……！','……っ。い、今のは、読み飛ばしたことにします……。'],['二度目は、物語でも許されませんよ……？'],['……しばらく、図書館には来ないでください。']]},
ena:{h:['わ、撫でてくれるの？　……拍手より、ちょっと嬉しいかも。','えへへ、ショーのあとのご褒美みたい。'],t:['はーい！　呼んだ？','わっ、びっくり！　台本飛んじゃうとこだった！'],m:['もー、つつきすぎ！　お客さん、マナーは守ってね？'],c:[['ひゃっ!?　ちょ、ちょっと、どこ触ってるの!?','わっ……!?　い、今のはアドリブってことにしとく！'],['二回目は、ショー中止です！'],['……退場。もう出禁ね。']]},
akane:{h:['わっ、頭なでた？　へへ、照れるなあ。','ありがと！　なでなでされると、もうひと頑張りできそう！'],t:['ん？　呼んだ？　何かあった!?','わっ、びっくりした！　防災訓練かと思った。'],m:['つつきすぎ！　体動かしたいなら、一緒に走る？'],c:[['ひゃっ!?　ちょ、どこ触ってるの！','わっ……!?　い、今のは事故ってことにしとく！　事故ね!?'],['二回目は事故じゃない！　本気で投げ飛ばすよ？'],['……最低。しばらく市役所にも来ないで。']]},
reina:{h:['……撫でる必要はありません。……ですが、止めはしません。','……任務の合間なら、少しだけ。'],t:['はい。調査の件ですか。','っ……背後から触れないでください。反射で構えます。'],m:['しつこいです。現場なら置いていきますよ。'],c:[['……っ!?　どこに触れているんですか。','……今のは、不問にします。一度だけです。'],['二度目は、容赦しません。'],['……軽蔑します。しばらく、任務以外で話しかけないでください。']]},
aoi:{h:['……撫でられると、心拍数が少し上がります。……観測結果です。','ふふ、これは……標準偏差の外かもしれません。'],t:['はい。何か資料が必要ですか？','ひゃっ……。い、今のは予測していませんでした。'],m:['つつく回数が有意に多いです。……理由を聞いても？'],c:[['ひゃっ……!?　ど、どこを触って……！','……っ。い、今のデータは、削除しておきます……。'],['二回目は、明確に意図的です。……怒っています。'],['……しばらく、解析の手伝いはしません。']]},
chinatsu:{h:['あら、撫でてくれるの？　ふふ、いつもと逆ね。','えらいえらいって、言われる側も悪くないわね。'],t:['なあに？　困ったことでもあった？','きゃっ。もう、びっくりさせないで。'],m:['もう、甘えん坊ね。そんなにつつかなくても話は聞くわよ。'],c:[['きゃっ……!?　こら、どこ触ってるの。','……っ。今のは、なかったことにしてあげる。'],['二回目は、さすがにお説教よ？'],['……ちょっと見損なったわ。しばらく距離を置かせて。']]},
nagi:{h:['……。……もう少し、続けて。','……撫でられるの、嫌いじゃない。'],t:['……なに。','……驚いた。気配、消さないで。'],m:['……しつこい。'],c:[['……っ!?　……どこ、触ってるの。','……今のは、聞かなかったことにする。'],['……次は、ない。'],['……もう、話さない。']]},
saki:{h:['……撫でるの？　……言葉より、伝わる。','……ユズには、内緒。'],t:['……何。','……驚いた。'],m:['……しつこい。'],c:[['っ……!?　……どこ、触ってる。','……今のは、歌詞にもしない。'],['……二度目。……許さない。'],['……あんたのための言葉は、もうない。']]},
yuzu:{h:['わっ！　なでなでされた！　お姉ちゃんにはされたことないのに！','えへへ、テンション上がる！　もう一回！'],t:['なになに？　セッションする？','わっ!?　びっくりした！　ビート飛んだじゃん！'],m:['つつきすぎ！　フロウ乱れるからやめて〜！'],c:[['ひゃっ!?　ちょ、どこ触ってんの！','わっ……!?　い、今のはノーカン！　ノーカンね!?'],['二回目はアウト！　お姉ちゃん呼ぶよ!?'],['……最低。お姉ちゃんにも全部言うから。']]},
anzu:{h:['わ、なでなで？　えへへ、疲れ取れるかも。','あんたの手、あったかいね。……ちょっと照れる。'],t:['ん？　どしたの？','わっ、びっくりした！　ネイル乾く前だったら大惨事だよ？'],m:['つつきすぎ〜！　指先固くなってるよ、あんた。'],c:[['ひゃっ!?　ちょ、どこ触ってんの！','わっ……!?　い、今のは見なかったことにしたげる！'],['二回目はダメ。あげは師匠に言いつけるよ？'],['……最低。もう手、見てあげない。']]},
reiko:{h:['あら……撫でられる側になるなんて、何年ぶりかしら。','ふふ、甘えるのは苦手なのよ。……でも、少しだけ。'],t:['なあに？　お水、持ってきましょうか？','あら、驚いた。急に触るものじゃないわよ。'],m:['もう、しつこい子ね。座ってなさい。'],c:[['……っ。あら、どこを触っているの。','……今のは、酔ってたってことにしてあげるわ。'],['二度目は、店から叩き出すわよ。'],['……出禁よ。ドックの敷居、二度とまたがないで。']]},
chiyo:{h:['あ……撫でられると、チョコが溶けるみたいにほっとします。','……ふふ、少し恥ずかしいです。'],t:['はい、なんでしょう？　試食ですか？','ひゃっ……。テンパリング中じゃなくてよかったです。'],m:['あ、あの……そんなにつつかれると、手元が……。'],c:[['ひゃっ……!?　あ、あの、そこは……！','……っ。い、今のは、見なかったことにします……。'],['二度目は……さすがに怒ります。本当です。'],['……もう、チョコは差し上げません。']]},
nazuna:{h:['あ……。撫でられるの、ちょっと嬉しいです。','……ふふ、椿先輩に見られたら、からかわれちゃいますね。'],t:['はい、なんでしょう？','ひゃっ……。びっくりしました。'],m:['そんなにつつかれると、メモが進みません……。'],c:[['ひゃっ……!?　ど、どこを触って……！','……っ。い、今のは、なかったことにします。'],['二度目は、だめです。私、決めたことは曲げませんから。'],['……しばらく、話しかけないでください。']]},
sena:{h:['お、撫でる？　髪のセット崩れるけど……まあ、許す。','ふふん、あたしに触れられるなんて光栄に思いなよ。'],t:['ん？　コーデの相談？','っと、急に触んないでよ。シルエット崩れる。'],m:['しつこい。似合わないことしないの。'],c:[['ひゃっ!?　ちょ、どこ触ってんの！','……っ、今のは撮影のアクシデントってことにしてあげる。'],['二回目はないでしょ。あたしの価値、下げないで。'],['……最低。スタイリングも、もうしてあげない。']]},
mizuki:{h:['お、撫でてくれるの？　へへ、もっと褒めてくれていいよ？','いいね、それ。リズム取りたくなる。'],t:['ん〜？　一緒に踊る？','わっ、びっくりした。ステップ踏み外すとこだったよ。'],m:['つつきすぎ。そんなに構ってほしいの？　かわいいね。'],c:[['ひゃっ!?　ちょっと、どこ触ってんの！','……っ、今のは振り付けにないんだけど!?'],['二回目は、さすがに笑えないよ？'],['……最低。もうレッスン来ないで。']]},
meru:{h:['ふぇ……なでなで、しあわせです……。','えへへ、はちみつより甘いかもです……。'],t:['はいっ、なんですか？','ひゃっ！　び、びっくりしましたぁ……。'],m:['つ、つつきすぎですぅ……配信で言いつけちゃいますよ……？'],c:[['ひゃああっ!?　ど、どこ触ってるんですかぁ！','……っ！　い、今のは……ゆ、夢だったことにします……！'],['に、二回目は……メルでも怒りますっ！'],['……もう、ハニーポットに来ないでください……。']]},
kagari:{h:['お、撫でてくれるの？　へへ、灯台磨いたご褒美ってことで。','職人の頭撫でるとか、変わってるね。……悪くないけど。'],t:['ん？　工具貸してほしいの？','わっ、びっくりした！　足場の上なら落ちてたよ。'],m:['つつきすぎ！　点検するなら灯台にしてよ。'],c:[['ひゃっ!?　ちょ、どこ触ってんの！','……っ、今のは手元が狂ったってことにしとく！'],['二回目は、レンチ持ち出すよ？'],['……最低。灯台にも近づかないで。']]},
chihiro:{h:['あら……撫でてくれるの？　ふふ、ありがとう。','咲くのを待ってもらってる蕾の気分ね。'],t:['なあに？　お花、選びましょうか？','あら、驚いた。花ばさみ持ってるから気をつけてね。'],m:['ふふ、そんなに急かしても、花は開かないわよ？'],c:[['……あら。どこを触っているのかしら。','……今のは、見なかったことにしてあげるわね。'],['二度目は、さすがに怒りますよ。'],['……まろんちゃんにも、近づかないでちょうだい。']]},
karen:{h:['お、撫でてくれるの？　ははっ、いい波来たね。','照れるじゃん。……でも、ありがと。'],t:['ん？　サーフィンやる？','わっ、びっくりした！　ボード落とすとこだった。'],m:['つつきすぎ！　乗れない波は見送るもんだよ？'],c:[['ひゃっ!?　ちょ、どこ触ってんの！','……っ、今のは波に流されたってことにしとくよ。'],['二回目は、海に投げ込むよ？'],['……最低。しばらく店に来ないで。']]},
miyabi:{h:['……まあ。殿方に髪を撫でられるなど、何年ぶりでしょう。','……今日だけですよ。……ふふ。'],t:['はい、何か御用でしょうか。','……驚きました。急に触れるのは、無作法ですよ。'],m:['いけません。そうしつこいのは、品がありませんよ。'],c:[['……っ!?　どこに触れておいでですか。','……今のは、見なかったことにいたします。一度きりですよ。'],['二度目は、宵星亭の敷居をまたがせません。'],['……お引き取りください。']]},
sanae:{h:['あらあら……撫でてもらうなんて、くすぐったいですね。','ふふ、いろはにはいつもしてあげる側なんですよ。'],t:['はい、なんでしょう？　おかわりですか？','あら、びっくりしました。お玉、落とすところでした。'],m:['もう……そんなにつつかれたら、困ってしまいます。'],c:[['きゃっ……!?　あ、あの……そこは……。','……っ。い、今のは、なかったことにしますね……。'],['二度目は……さすがに怒りますよ……？'],['……しばらく、お店に来ないでくださいね。']]},
kurumi:{h:['わっ、撫でてもらえるなんて！　キャラの気持ちが分かります！','えへへ、イベント明けの疲れが飛びました！'],t:['はい！　衣装見ます!?','ひゃっ！　縫い針持ってたら刺さってましたよ!?'],m:['つつきすぎです！　撮影はルールを守ってくださいね！'],c:[['ひゃっ!?　ど、どこ触ってるんですか！','……っ！　カメコさんでもそれはアウトです……！'],['二回目は、スタッフ呼びますよ！'],['……出禁です。イベントにも来ないでください。']]},
ritsu:{h:['……撫でるの？　……いい音がする手だね。','……ふふ。こういう沈黙も、悪くない。'],t:['……ん、何？','……驚いた。今の、ノイズみたいだった。'],m:['……しつこいね。ボリューム、絞ってくれる？'],c:[['……っ!?　どこ、触ってるの。','……今のは、オンエアしないでおく。'],['……二度目は、本気で怒るよ。'],['……もう、あなたの声は聴かない。']]},
towa:{h:['あ……撫でられると、古着みたいにほつれがほどけます。','えへへ……ちょっと、照れます。'],t:['あ、はい……何か探してます？','ひゃっ……。びっくりしました……。'],m:['あの……そんなにつつくと、話が止まらなくなりますよ……？'],c:[['ひゃっ……!?　あ、あの、そこは……。','……っ。い、今のは、見なかったことに……。'],['二回目は……セナに言いますよ……？'],['……もう、お店に来ないでください。']]},
yuriko:{h:['まあ……私を撫でるなんて、勇気がおありですのね。','……ふふ、悪い気はしませんわ。'],t:['はい、何かご用件ですの？','あら、驚きましたわ。急に触れるものではなくてよ。'],m:['しつこいですわね。朱音さんでもそこまではしませんわよ。'],c:[['……っ!?　どこに触れていらっしゃるの！','……今のは、不問にいたしますわ。一度きりですわよ。'],['二度目は、市役所の正式な手続きで処分いたしますわ。'],['……お引き取りくださいまし。']]},
natsume:{h:['……あら。撫でられるのは、生き物たちの特権だと思ってたわ。','……ふふ、静かにね。悪くないから。'],t:['なあに？　閉館後の見学？','……驚いた。水槽の前では静かにね。'],m:['しつこいと、この子たちも驚いちゃうわよ。'],c:[['……っ!?　どこを触っているの。','……今のは、見なかったことにしてあげる。'],['二度目は、水槽に放り込むわよ？'],['……出ていって。しばらく来ないでちょうだい。']]},
hotaru:{h:['あ……撫でられると、こと座のベガみたいに、ほわっとします。','ふふ……星の話じゃなくて、ごめんなさい。嬉しいです。'],t:['はい？　星座の話ですか？','ひゃっ……。暗いドームの中なら、悲鳴あげてました。'],m:['そんなにつつかれると、流れ星みたいに逃げちゃいますよ……？'],c:[['ひゃっ……!?　あ、あの、そこは……！','……っ。い、今のは、星の見間違いってことに……。'],['二回目は……さすがに怒ります。'],['……もう、プラネタリウムに来ないでください。']]},
minori:{h:['わっ、撫でてくれるの？　今の光、撮っとけばよかった！','えへへ、いいね、これ！'],t:['ん？　いい景色見つけた？','わっ、びっくりした！　シャッター押しちゃったじゃん！'],m:['つつきすぎ！　ピンボケになるってば〜！'],c:[['ひゃっ!?　ちょ、どこ触ってんの！','……っ、今のはピンボケってことにしといてあげる！'],['二回目は、カメラで殴るよ？'],['……最低。もう一緒に撮影行かない。']]},
ichika:{h:['わっ、なでなで！　えへへ、いちごも喜ぶかな？','うれしい！　もっと撫でてもいいよ？'],t:['なになに？　いちご食べる？','わっ、びっくりした！　いちご潰しちゃうとこだった！'],m:['つつきすぎ〜！　いちごだって傷んじゃうよ！'],c:[['ひゃっ!?　ちょ、ちょっと、どこ触ってるの!?','わっ……!?　い、今のは……ハウスの中が暑かったせい!?'],['二回目はダメ！　ほんとに怒るよ！'],['……もう、いちご狩りに連れていかない。']]},
juri:{h:['お、撫でんの？　へへ、あたし撫で心地いいっしょ？','悪くないじゃん。あと十秒ね。'],t:['ん〜？　なんか光るもん持ってる？','わっ、びっくりした！　ネックレス引っかけるとこだった！'],m:['つつきすぎ！　冴子おばさん呼ぶよ？'],c:[['ひゃっ!?　ちょ、どこ触ってんの！','……っ、今のは見なかったことにしたげる。貸しね。'],['二回目は冴子おばさんに言う。マジで怖いよ？'],['……最低。もう遊んであげない。']]},
saeko:{h:['あらあら、撫でてくれるの？　若い子は大胆ねえ。','ふふ、いい光の当て方ね。悪くないわ。'],t:['なあに？　指輪でも探してる？','あら、驚いた。ルーペ落とすところだったわ。'],m:['しつこいわねえ。ジュリでもそこまでしないわよ。'],c:[['……あら。どこを触っているのかしら。','……今のは、お世辞として受け取っておくわ。一度だけね。'],['二度目は、店から出ていってもらうわよ。'],['……出入り禁止ね。ジュリにも近づかないで。']]},
kaori:{h:['……あら。撫でられると、喉の力が抜けていくわ。','ふふ、本番前なら困るけど……今はいいわ。'],t:['なあに？　リハーサル、見に来たの？','っ……驚いた。声が裏返るところだったわ。'],m:['しつこいわね。静かにしていたいって言ったでしょう？'],c:[['……っ!?　どこを触っているの。','……今のは、聞かなかったことにしてあげる。'],['二度目は、許さないわよ。'],['……出ていって。楽屋にはもう入れないわ。']]},
rui:{h:['……え、なに。撫でんの？　……べ、別にいいけど。','……ふーん。悪くないじゃん。'],t:['なに？　締め切りの話はやめてね。','っ、びっくりした！　ペン入れ中だったら殺してたよ？'],m:['しつこい。はるかみたいなことしないで。'],c:[['ひゃっ!?　ちょ、どこ触ってんの！','……っ、今のは、ネームのボツってことにしといてあげる。'],['二回目はないでしょ。マジで。'],['……最低。もう原稿見せない。']]},
suzune:{h:['なっ……撫でるなんて、隙だらけだったってこと!?　……もう。','……べ、別に、嬉しくなんかないから。……少しだけよ。'],t:['なに？　稽古の相手してくれるの？','っ！　背後を取るなんて、やるじゃない。'],m:['しつこい！　型の練習台にするわよ！'],c:[['ひゃっ!?　ど、どこ触ってるのよ！','……っ、今のは、隙を見せた私が悪い……ってことにしてあげる。'],['二回目は、本気で打つわよ。'],['……最低。二度と稽古場に来ないで。']]},
chikage:{h:['あら……撫でてもらうなんて、子どもたちみたいですね。','ふふ、たまには撫でられる側もいいものですね。'],t:['はい、どうしました？','あら、びっくりしました。'],m:['もう、そんなにつつかなくても、ちゃんと聞いていますよ。'],c:[['きゃっ……!?　ど、どこを触っているんですか。','……っ。今のは、なかったことにしましょうね。'],['二度目は、先生でも怒りますよ？'],['……しばらく、反省していてください。']]},
sumire:{h:['……まあ。撫でていただけるなんて、身に余ります。','……ふふ。館では、誰もこうしてはくれませんでした。'],t:['はい、何か御用でしょうか。','……っ。驚きました。鍵束、落とすところでした。'],m:['あの……そんなにつつかれますと、お仕事に障ります。'],c:[['ひゃっ……!?　そ、そちらは……いけません……！','……っ。今のは、見なかったことにいたします。'],['二度目は、さすがにお暇をいただきます。'],['……館の扉は、もう開けません。']]},
wakaba:{h:['ひゃ……な、撫でられるの、初めてかもしれないです……。','……う、うれしい、です。……小さい声でごめんなさい。'],t:['は、はいっ……な、なんでしょう……。','ひゃっ……！　び、びっくりしました……。'],m:['あ、あの……つ、つつきすぎです……。'],c:[['ひゃああっ……!?　あ、あの、そ、そこは……！','……っ。い、今のは……投稿されなかったことに……。'],['に、二回目は……番組で、言っちゃいますよ……？'],['……もう、お便り、読んであげません……。']]},
mitsuki:{h:['あら……撫でていただけるなんて。機内では考えられなかったわ。','ふふ、少しだけ肩の力が抜けました。'],t:['はい、ご案内しましょうか？','あら、驚いたわ。スカーフが曲がるところだった。'],m:['しつこいお客様には、少し距離を置かせていただきますね。'],c:[['……っ!?　お客様、どちらに触れていらっしゃいますか。','……今のは、乱気流のせいということにしておきますね。'],['二度目は、到着後に然るべき対応をいたします。'],['……ご搭乗は、お断りいたします。']]},
komugi:{h:['ふぁ……撫でられるの、気持ちいいねぇ……眠くなってきちゃう。','えへへ、絵本のくまさんになった気分。'],t:['ん〜……？　なぁに？','わぁ、びっくりしたぁ。絵の具こぼすとこだったよぉ。'],m:['そんなにつつかれたら、お話が進まないよぉ……。'],c:[['ひゃぁっ!?　ど、どこ触ってるのぉ……！','……っ。い、今のは……夢の中のお話ってことにするね……。'],['二回目は……さすがに怒るよぉ？'],['……もう、絵本読んであげない。']]},
haruka:{h:['あら、撫でてくれるの？　いつも人の背中押してばっかりだから、嬉しいわ。','ふふ、段取りにない展開ね。悪くないわ。'],t:['なあに？　何か相談？','きゃっ。段取り表、落としちゃったじゃない。'],m:['もう、しつこいわね。るいみたいなことしないの。'],c:[['きゃっ……!?　ちょ、どこ触ってるの！','……っ。今のは、なかったことにしてあげるわ。'],['二度目は、さすがに怒るわよ？'],['……最低。結婚式にも呼んであげない。']]},
kirie:{h:['……撫でるの。……いいけど。','……鍵みたいに、ほどける。'],t:['……何。','……驚いた。'],m:['……しつこい。'],c:[['っ……!?　……どこ、触ってる。','……今のは、鍵をかけて忘れる。'],['……二度目は、ない。'],['……工房の鍵、二度と開けない。']]},
urara:{h:['おっ、撫でてくれんの？　あはは、照れるねえ！','いいねえ、たまには甘えるのも悪くない！'],t:['あいよ、何にする？','わっ、びっくりした！　だし巻き焦がすとこだったよ！'],m:['つつきすぎだよ！　とまり木から叩き出すよ？'],c:[['ひゃっ!?　ちょっと、どこ触ってんのさ！','……っ、今のは酔っ払いの手元ってことにしとくよ！'],['二回目はないよ。本気で怒るからね！'],['……出禁だよ。とまり木の暖簾、二度とくぐらせない。']]},
mizore:{h:['……なに。撫でるとか、映画なら安っぽい演出よ。……悪くないけど。','……ふん。エンドロールまでなら、いいわ。'],t:['何？　上映時間の確認？','っ、びっくりした。ポップコーンこぼすとこだった。'],m:['しつこい。上映中はお静かに。'],c:[['っ……!?　どこ触ってんの。','……今のは、カットされたシーンってことにしてあげる。'],['二回目は、劇場から叩き出す。'],['……最低。もう二度と映画の話、しないから。']]},
ayane:{h:['わ、撫でてくれるんですか？　えへへ、嬉しいです！','ちょっと照れますね……。ありがとうございます。'],t:['はい、なんですか？　ケース見ます？','ひゃっ！　パーツが散らばるところでした！'],m:['つつきすぎです〜！　ちよさんに言いつけますよ？'],c:[['ひゃっ!?　ど、どこ触ってるんですか！','……っ。い、今のは、なかったことにします……！'],['二回目は、さすがに怒りますよ！'],['……もう、ケース作ってあげません。']]},
arisa:{h:['あら、撫でてくれるの？　カーテンコールのご褒美みたいね。','ふふ、悪くないわ。もう少しだけ。'],t:['なあに？　ショーを見に来たの？','きゃっ。衣装のスパンコールが取れちゃうわよ。'],m:['しつこいわね。舞台の上ならつまみ出されてるわよ？'],c:[['きゃっ!?　ちょっと、どこ触ってるの！','……っ。今のは、演出の失敗ってことにしてあげる。'],['二度目は、ショーから降りてもらうわ。'],['……最低。もう、あなたのために踊らない。']]},
kotoha:{h:['……撫でるの？　……布を撫でるみたいに、やさしいのね。','……悪くない。'],t:['……何？　採寸？','……驚いた。針、刺さるところだった。'],m:['……しつこい。裁ちばさみ、持ってるのよ。'],c:[['っ……!?　……どこ、触ってるの。','……今のは、見なかったことにする。'],['……二度目は、裁ちばさみの出番ね。'],['……もう、あなたの服は仕立てない。']]},
yukino:{h:['わっ、撫でてくれるの？　旅先でこういうの、記事にしたくなっちゃう。','えへへ、悪くないね。メモしとこ。'],t:['ん？　何か取材ネタ？','わっ、びっくりした！　時刻表落とすとこだった！'],m:['つつきすぎ！　乗り遅れちゃうよ？'],c:[['ひゃっ!?　ちょ、どこ触ってんの！','……っ、今のは、取材メモには書かないでおくね。'],['二回目は、記事にして全国に晒すよ？'],['……最低。次の列車で帰る。']]},
nene:{h:['わわっ、撫でてもらえるなんて！　が、頑張ったご褒美ですか!?','えへへ……段取り、間違えなかった甲斐がありました！'],t:['はいっ！　何かご指示ですか!?','ひゃっ！　段取り表、落としました……！'],m:['あの、あの、つつきすぎです〜！　段取りが崩れます〜！'],c:[['ひゃああっ!?　ど、どこ触ってるんですか!?','わっ……!?　い、今のは段取りの確認ミスってことに……！'],['二回目は、百合子課長に報告します！'],['……もう、試験点灯に呼びません。']]},
miyu:{h:['え……撫でてもらえるんですか？　……役じゃない私でも、嬉しいです。','ふふ、撮影の待ち時間が、ちょっと楽しくなりました。'],t:['はい、なんでしょう？　台本の読み合わせですか？','ひゃっ……。びっくりしました、NGになっちゃいます。'],m:['あの……そんなにつつかれると、役に戻れなくなっちゃいます。']},
yukari:{h:['……撫でるの。……銀を磨くときみたい。','……悪くない。'],t:['……何。','……驚いた。'],m:['……しつこい。'],c:[['っ……!?　……どこ、触ってる。','……今のは、なかったことにする。'],['……二度目は、ない。すみれにも言う。'],['……もう、工房に来ないで。']]}
});

function homeTouchReact(zone){
 const id=lobbySelected;
 let set=HOME_TOUCH_LINES[id];
 if(!set){const ls=(isHero(id)?homeWords(id):PEOPLE[id]?.lines)||[];set=/です|ます|ません|でしょう/.test(ls.join(''))?HOME_TOUCH_LINES.polite:HOME_TOUCH_LINES.casual;}
 const own=HOME_TOUCH_BY_ID[id];
 let downgraded=false;
 if(own&&zone==='chest'&&!own.c){zone='tap';downgraded=true;} // 制服姿の役衣装のキャラは胸の反応を出さない
 if(own&&zone!=='chest'){
  const pool2=zone==='head'?own.h:zone==='many'?own.m:own.t;
  const key2=id+':'+zone;let k2=Math.floor(Math.random()*pool2.length);
  if(pool2.length>1&&k2===homeTouchLast[key2])k2=(k2+1)%pool2.length;
  homeTouchLast[key2]=k2;homeTouchLine=pool2[k2];
  if(view==='home')render();
  return downgraded?-1:0;
 }
 if(zone==='chest'){
  const now=Date.now();homeChestCount=(now-homeChestAt<10000)?homeChestCount+1:0;homeChestAt=now;
  const tone=HOME_TOUCH_CHEST[id]?id:(set===HOME_TOUCH_LINES.polite?'polite':'casual');
  const steps=own&&own.c?own.c:HOME_TOUCH_CHEST[tone],stage=Math.min(homeChestCount,steps.length-1),cpool=steps[stage];
  let cl=cpool[Math.floor(Math.random()*cpool.length)];
  if(isHero(id))cl=cl.replaceAll('責任者さん',heroCall(id));
  homeTouchLine=cl;homeTouchStage=stage;
  if(view==='home')render();
  return stage;
 }
 const pool=set[zone]||set.tap;
 const key=id+':'+zone;let k=Math.floor(Math.random()*pool.length);
 if(pool.length>1&&k===homeTouchLast[key])k=(k+1)%pool.length;
 homeTouchLast[key]=k;
 let line=pool[k];
 if(isHero(id))line=line.replaceAll('責任者さん',heroCall(id));
 homeTouchLine=line;
 if(view==='home')render();
}
function lobbyTalk(){homeTouchLine=null;const lines=isHero(lobbySelected)?homeWords(lobbySelected):PEOPLE[lobbySelected].lines;lobbyLine=(lobbyLine+1)%lines.length;if(view==='home')render()}
let homePickerOpen=false;
function toggleHomePicker(){homePickerOpen=!homePickerOpen;if(view==='home')render()}
function openHomeCharacterDetail(){const u=UNITS.find(u=>u.person===lobbySelected&&data(u.id)&&visibleUnitV026(u));if(u){S.selected=u.id;change('unit')}else change('roster')}
// Home UI read-only progression summary; does not write to the save.
function homeProgressSummary(){
 const completed=QUESTS.filter(q=>S.quests[q.id]?.complete).length;
 const next=QUESTS.find(q=>!S.quests[q.id]?.complete&&questSheetAction(q).kind!=='locked')||null;
 const owned=UNITS.filter(u=>data(u.id)&&heroV0690Visible(u.person,S));
 return {completed,total:QUESTS.length,next,owned:owned.length,trainable:owned.filter(canTrainUnit).length};
}
function homeGoToNextQuest(id){
 const q=QUEST_BY_ID[id];if(!q)return change('city');
 selectedQuestMapChapter=q.chapter;
 change('city');openQuestSheet(q.id);
}
// Ver.0.30.1.1: presentation-only home redesign based on supplied finished mockup.
// UI state intentionally lives outside S: the persistent save schema is unchanged.
let homeBannerIndex=0,homeNoticeOpen=false,homeMenuOpen=false,homeTouchX=null;
const HOME_NEWS=Object.freeze([
 {kind:'お知らせ',date:'2026/12/13',title:'周回でもらえる星晶石は1日300までになりました。ダンジョンでは星晶石はもらえません。'},
 {kind:'お知らせ',date:'2026/11/26',title:'試遊で見つかった表示・進行の問題をまとめて修正しました。'},
 {kind:'お知らせ',date:'2026/11/26',title:'第1話「商店街の時計音」に後日談を追加しました。'},
 {kind:'メンテナンス',date:'2026/11/26',title:'戦闘と調査のバランス調整を適用しました。'}
]);
function homeNoticeRead(){try{return localStorage.getItem('yoiboshi_home_news_read_v03010')==='1'}catch(_){return false}}
function showHomeNotice(){homeNoticeOpen=true;homeMenuOpen=false;try{localStorage.setItem('yoiboshi_home_news_read_v03010','1')}catch(_){}render()}
function hideHomeNotice(){homeNoticeOpen=false;render()}
function toggleHomeMenu(){homeMenuOpen=!homeMenuOpen;homeNoticeOpen=false;render()}
function homeBanners(next){
 const active=['chapter4_city','chapter3_port','kaede','kaname','erika','tsubaki','lighthouse','seaside','school_new','station','oldcafe','shinonome'].filter(group=>pickupActive(group));
 const pick=active[0];
 const remaining=pick?PICKUP_DAYS-(S.love.day-S.pickupStartDay[pick]):0;
 const cards=[];
 if(pick){cards.push({tag:'開催中',title:'期間限定ピックアップ',note:`ゲーム内あと${remaining}日`,sub:'新たな出会いへ',action:"change('gacha')",style:'pickup'});}
 cards.push({tag:'募集中',title:'星に願う、新しい出会い',note:'通常募集',sub:'仲間との契約を結ぶ',action:"change('gacha')",style:'recruit'});
 if(next)cards.push({tag:'次の依頼',title:next.name,note:next.id.toUpperCase(),sub:'宵星市の調査を続ける',action:`homeGoToNextQuest('${next.id}')`,style:'quest'});
 cards.push({tag:'交流',title:'大切な人とのひととき',note:'絆エピソード',sub:'想いを重ねる時間',action:"change('talk')",style:'bond'});
 return cards;
}
function homeBannerMove(delta){homeBannerIndex=(homeBannerIndex+delta+homeBanners(homeProgressSummary().next).length)%homeBanners(homeProgressSummary().next).length;render()}
function homeBannerSelect(index){homeBannerIndex=index;render()}
function homeBannerTouchStart(event){homeTouchX=event.touches?.[0]?.clientX??null}
function homeBannerTouchEnd(event){if(homeTouchX===null)return;const distance=(event.changedTouches?.[0]?.clientX??homeTouchX)-homeTouchX;homeTouchX=null;if(Math.abs(distance)>35)homeBannerMove(distance<0?1:-1)}
function homeNewsMarkup(){return HOME_NEWS.map(n=>`<div class="mock-news-line"><span class="mock-news-tag ${n.kind==='メンテナンス'?'maintenance':n.kind==='イベント'?'event':''}">${esc(n.kind)}</span><time datetime="${n.date.replace(/\//g,'-')}">${n.date.slice(5)}</time><span class="mock-news-title">${esc(n.title)}</span></div>`).join('')}
function home(){
 const members=homeMembers();
 if(!members.includes(lobbySelected)){lobbySelected=members.includes(S.homeFavorite)?S.homeFavorite:(members.includes('momoka')?'momoka':(members[0]||'momoka'));lobbyLine=0;}
 const who=PEOPLE[lobbySelected],temporary=isConcept(lobbySelected);
 const featured=homeUnit(lobbySelected),fullScene=!!featured&&unitHasScene(featured),homeArt=featured?unitArt(featured,'scene'):characterPortrait(lobbySelected);
 const progress=homeProgressSummary(),next=progress.next;
 const banners=homeBanners(next);homeBannerIndex=Math.min(homeBannerIndex,banners.length-1);
 const banner=banners[homeBannerIndex];
 const lines=isHero(lobbySelected)?homeWords(lobbySelected):who.lines;
 const phrase=homeTouchLine||lines[lobbyLine%lines.length]||'';
 const cardTitle=featured?.title||'ホームイラスト';
 const roman=(who.roman||who.en||who.nameEn||({momoka:'Momoka',milku:'Milku'}[lobbySelected]||lobbySelected)).toString();
 const displayName=who.name.split(/[ 　]/).pop()||who.name;
 const chapter=Number(S.storyFlags?.chapter167_open?167:S.storyFlags?.chapter166_open?166:S.storyFlags?.chapter165_open?165:S.storyFlags?.chapter164_open?164:S.storyFlags?.chapter163_open?163:S.storyFlags?.chapter162_open?162:S.storyFlags?.chapter161_open?161:S.storyFlags?.chapter160_open?160:S.storyFlags?.chapter159_open?159:S.storyFlags?.chapter158_open?158:S.storyFlags?.chapter157_open?157:S.storyFlags?.chapter156_open?156:S.storyFlags?.chapter155_open?155:S.storyFlags?.chapter154_open?154:S.storyFlags?.chapter153_open?153:S.storyFlags?.chapter152_open?152:S.storyFlags?.chapter151_open?151:S.storyFlags?.chapter150_open?150:S.storyFlags?.chapter149_open?149:S.storyFlags?.chapter148_open?148:S.storyFlags?.chapter147_open?147:S.storyFlags?.chapter146_open?146:S.storyFlags?.chapter145_open?145:S.storyFlags?.chapter144_open?144:S.storyFlags?.chapter143_open?143:S.storyFlags?.chapter142_open?142:S.storyFlags?.chapter141_open?141:S.storyFlags?.chapter140_open?140:S.storyFlags?.chapter139_open?139:S.storyFlags?.chapter138_open?138:S.storyFlags?.chapter137_open?137:S.storyFlags?.chapter136_open?136:S.storyFlags?.chapter135_open?135:S.storyFlags?.chapter134_open?134:S.storyFlags?.chapter133_open?133:S.storyFlags?.chapter132_open?132:S.storyFlags?.chapter131_open?131:S.storyFlags?.chapter130_open?130:S.storyFlags?.chapter129_open?129:S.storyFlags?.chapter128_open?128:S.storyFlags?.chapter127_open?127:S.storyFlags?.chapter126_open?126:S.storyFlags?.chapter125_open?125:S.storyFlags?.chapter124_open?124:S.storyFlags?.chapter123_open?123:S.storyFlags?.chapter122_open?122:S.storyFlags?.chapter121_open?121:S.storyFlags?.chapter120_open?120:S.storyFlags?.chapter119_open?119:S.storyFlags?.chapter118_open?118:S.storyFlags?.chapter117_open?117:S.storyFlags?.chapter116_open?116:S.storyFlags?.chapter115_open?115:S.storyFlags?.chapter114_open?114:S.storyFlags?.chapter113_open?113:S.storyFlags?.chapter112_open?112:S.storyFlags?.chapter111_open?111:S.storyFlags?.chapter110_open?110:S.storyFlags?.chapter109_open?109:S.storyFlags?.chapter108_open?108:S.storyFlags?.chapter107_open?107:S.storyFlags?.chapter106_open?106:S.storyFlags?.chapter105_open?105:S.storyFlags?.chapter104_open?104:S.storyFlags?.chapter103_open?103:S.storyFlags?.chapter102_open?102:S.storyFlags?.chapter101_open?101:S.storyFlags?.chapter100_open?100:S.storyFlags?.chapter99_open?99:S.storyFlags?.chapter98_open?98:S.storyFlags?.chapter97_open?97:S.storyFlags?.chapter96_open?96:S.storyFlags?.chapter95_open?95:S.storyFlags?.chapter94_open?94:S.storyFlags?.chapter93_open?93:S.storyFlags?.chapter92_open?92:S.storyFlags?.chapter91_open?91:S.storyFlags?.chapter90_open?90:S.storyFlags?.chapter89_open?89:S.storyFlags?.chapter88_open?88:S.storyFlags?.chapter87_open?87:S.storyFlags?.chapter86_open?86:S.storyFlags?.chapter85_open?85:S.storyFlags?.chapter84_open?84:S.storyFlags?.chapter83_open?83:S.storyFlags?.chapter82_open?82:S.storyFlags?.chapter81_open?81:S.storyFlags?.chapter80_open?80:S.storyFlags?.chapter79_open?79:S.storyFlags?.chapter78_open?78:S.storyFlags?.chapter77_open?77:S.storyFlags?.chapter76_open?76:S.storyFlags?.chapter75_open?75:S.storyFlags?.chapter74_open?74:S.storyFlags?.chapter73_open?73:S.storyFlags?.chapter72_open?72:S.storyFlags?.chapter71_open?71:S.storyFlags?.chapter70_open?70:S.storyFlags?.chapter69_open?69:S.storyFlags?.chapter68_open?68:S.storyFlags?.chapter67_open?67:S.storyFlags?.chapter66_open?66:S.storyFlags?.chapter65_open?65:S.storyFlags?.chapter64_open?64:S.storyFlags?.chapter63_open?63:S.storyFlags?.chapter62_open?62:S.storyFlags?.chapter61_open?61:S.storyFlags?.chapter60_open?60:S.storyFlags?.chapter59_open?59:S.storyFlags?.chapter58_open?58:S.storyFlags?.chapter57_open?57:S.storyFlags?.chapter56_open?56:S.storyFlags?.chapter55_open?55:S.storyFlags?.chapter54_open?54:S.storyFlags?.chapter53_open?53:S.storyFlags?.chapter52_open?52:S.storyFlags?.chapter51_open?51:S.storyFlags?.chapter50_open?50:S.storyFlags?.chapter49_open?49:S.storyFlags?.chapter48_open?48:S.storyFlags?.chapter47_open?47:S.storyFlags?.chapter46_open?46:S.storyFlags?.chapter45_open?45:S.storyFlags?.chapter44_open?44:S.storyFlags?.chapter43_open?43:S.storyFlags?.chapter42_open?42:S.storyFlags?.chapter41_open?41:S.storyFlags?.chapter40_open?40:S.storyFlags?.chapter39_open?39:S.storyFlags?.chapter38_open?38:S.storyFlags?.chapter37_open?37:S.storyFlags?.chapter36_open?36:S.storyFlags?.chapter35_open?35:S.storyFlags?.chapter34_open?34:S.storyFlags?.chapter33_open?33:S.storyFlags?.chapter32_open?32:S.storyFlags?.chapter31_open?31:S.storyFlags?.chapter30_open?30:S.storyFlags?.chapter29_open?29:S.storyFlags?.chapter28_open?28:S.storyFlags?.chapter27_open?27:S.storyFlags?.chapter26_open?26:S.storyFlags?.chapter25_open?25:S.storyFlags?.chapter24_open?24:S.storyFlags?.chapter23_open?23:S.storyFlags?.chapter22_open?22:S.storyFlags?.chapter21_open?21:S.storyFlags?.chapter20_open?20:S.storyFlags?.chapter19_open?19:S.storyFlags?.chapter18_open?18:S.storyFlags?.chapter17_open?17:S.storyFlags?.chapter16_open?16:S.storyFlags?.chapter15_open?15:S.storyFlags?.chapter14_open?14:S.storyFlags?.chapter13_open?13:S.storyFlags?.chapter12_open?12:S.storyFlags?.chapter11_open?11:S.storyFlags?.chapter10_open?10:S.storyFlags?.chapter9_open?9:S.storyFlags?.chapter8_open?8:S.storyFlags?.chapter7_open?7:S.storyFlags?.chapter6_open?6:S.storyFlags?.chapter5_open?5:S.storyFlags?.chapter4_open?4:S.storyFlags?.chapter3_open?3:S.storyFlags?.chapter2_open?2:S.storyFlags?.chapter1_open?1:0);
 const stagePct=Math.round(progress.completed/Math.max(1,progress.total)*100);
 const cards=[['story','物語','STORY','✧',"change('story')"],['quest','クエスト','QUEST','⚔',"change('city')"],['contact','交流','COMMUNICATION','♡',"change('talk')"],['summon','募集','RECRUIT','✦',"change('gacha')"]];
 const units=UNITS.filter(u=>u.person===lobbySelected&&visibleUnitV026(u)&&data(u.id));
 return `<div class="home-v067 home-v0671 home-mock-v301" aria-label="宵星の契約者 ホーム画面">
  <section class="mock-hero ${fullScene?'mock-hero-scene':''}" aria-label="${esc(who.name)}のホーム">
   <div class="mock-harbor" aria-hidden="true"><span class="mock-harbor-sun"></span><span class="mock-harbor-quay"></span><span class="mock-harbor-light"></span><span class="mock-harbor-sea"></span></div>
   <img class="mock-character" src="${homeArt}" alt="${esc(who.name)}のホーム画像">
   <div class="mock-sky-wash" aria-hidden="true"></div>
   <div class="mock-spark spark-a" aria-hidden="true">✦</div><div class="mock-spark spark-b" aria-hidden="true">✧</div>
   <header class="mock-header">
    <div class="mock-top-row">
    <div class="mock-currency-row"><button type="button" class="mock-pill" onclick="change('gacha')" aria-label="星晶石 ${S.gems}。募集へ">✧ <b>${S.gems.toLocaleString()}</b><span>＋</span></button><button type="button" class="mock-pill" onclick="change('training')" aria-label="育成コイン ${S.gold}。育成へ">◈ <b>${S.gold.toLocaleString()}</b><span>＋</span></button><button type="button" class="mock-icon-button" aria-label="お知らせ" onclick="showHomeNotice()">✉${homeNoticeRead()?'':'<i class="mock-unread"></i>'}</button><button type="button" class="mock-icon-button" aria-label="メニュー" aria-expanded="${homeMenuOpen}" onclick="toggleHomeMenu()">▦</button></div></div>
    <div class="mock-profile mock-profile-picker" role="button" tabindex="0" onclick="toggleHomePicker()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleHomePicker()}" aria-label="ホームのキャラを変更" aria-expanded="${homePickerOpen}"><img src="${characterIcon(lobbySelected)}" alt="${esc(who.name)}の顔アイコン"><div><strong>宵星相談室</strong><small>${chapter===0?'序章':`第${chapter}章`}まで到達 · 依頼 ${progress.completed}/${progress.total}</small><div class="mock-exp-track" role="progressbar" aria-valuenow="${progress.completed}" aria-valuemin="0" aria-valuemax="${progress.total}"><i style="width:${stagePct}%"></i></div></div><span class="mock-profile-hint">♡ キャラ変更</span></div>
   </header>
   
   <button type="button" class="mock-dialogue" onclick="lobbyTalk()" aria-label="次のセリフへ"><span class="mock-dialogue-name">${esc(who.name)}</span><span class="mock-dialogue-text">${esc(phrase)}</span><span class="mock-dialogue-next" aria-hidden="true">⌄</span></button>
  <section class="mock-feature" aria-label="イベントと募集">
   <div class="mock-feature-card ${banner.style}" ontouchstart="homeBannerTouchStart(event)" ontouchend="homeBannerTouchEnd(event)"><span class="mock-feature-tag">${esc(banner.tag)}</span><div class="mock-feature-text"><strong>${esc(banner.title)}</strong><span>${esc(banner.sub)}</span><small>${esc(banner.note)}</small></div><button type="button" onclick="${banner.action}" aria-label="${esc(banner.title)}を開く">›</button></div>
   <div class="mock-dots" role="group" aria-label="バナー切り替え"><button class="mock-banner-prev" onclick="homeBannerMove(-1)" aria-label="前のバナー">‹</button>${banners.map((b,i)=>`<button class="${i===homeBannerIndex?'on':''}" aria-label="${i+1}枚目: ${esc(b.title)}" aria-pressed="${i===homeBannerIndex}" onclick="homeBannerSelect(${i})"></button>`).join('')}<button class="mock-banner-next" onclick="homeBannerMove(1)" aria-label="次のバナー">›</button></div>
  </section>
  </section>
  ${homeMenuOpen?`<nav class="mock-drawer" aria-label="その他のメニュー"><button onclick="change('roster')">編成 ›</button><button onclick="change('training')">育成 ›</button><button onclick="change('records')">記録・設定 ›</button><button onclick="openAchievements('home')">実績・報酬 ›</button><button onclick="toggleHomePicker()">お気に入り変更 ›</button><button onclick="openHomeCharacterDetail()">キャラクター詳細 ›</button></nav>`:''}
  ${units.length>1?`<div class="mock-unit-picker" aria-label="ホームのカード絵を選択">${units.map(u=>`<button type="button" class="${featured?.id===u.id?'active':''}" onclick="setHomeUnit('${u.id}')">${u.rarity} · ${esc(u.title)}</button>`).join('')}</div>`:''}
  ${homePickerOpen?`<section class="home-chooser mock-favorite-chooser"><div class="home-chooser-head"><strong>お気に入りキャラを選択</strong><button type="button" onclick="toggleHomePicker()">× 閉じる</button></div><div class="lobby-people home-favorites-rail">${members.map(p=>`<button type="button" class="lobby-face ${lobbySelected===p?'active':''}" aria-pressed="${lobbySelected===p}" onclick="lobbySwitch('${p}')"><img src="${characterIcon(p)}" alt=""><span>${esc(PEOPLE[p].name)}</span></button>`).join('')}</div></section>`:''}

  <section class="mock-shortcuts" aria-label="メインメニュー">${cards.map(([cls,title,en,ico,click])=>`<button type="button" class="mock-menu-card ${cls} home-picture-card ${cls==='quest'?'story':cls==='contact'?'contact':cls==='summon'?'summon':'form'}" onclick="${click}" aria-label="${title}へ移動"><span class="mock-menu-icon">${ico}</span><span class="mock-menu-title">${title}<small>${en}</small></span><span class="mock-menu-arrow">›</span></button>`).join('')}</section>
  ${hero74PendingQuestIds(S).length?`<section class="card hero74-home-meetings" aria-label="街で出会った人" style="display:flex;align-items:center;gap:10px;padding:8px 12px"><h3 style="margin:0;font-size:14px;white-space:nowrap">街で出会った人</h3><button type="button" class="btn primary" style="margin-left:auto;padding:5px 14px;white-space:nowrap" onclick="openStory('hero74_backlog')">読む（${hero74PendingQuestIds(S).reduce((n,qid)=>n+HERO74_ENCOUNTERS[qid].heroes.length,0)}人）</button></section>`:''}
  ${teamRuleError()?`<button class="mock-team-warning" onclick="change('roster')">編成の見直しが必要です。編成画面へ ›</button>`:''}
  <section class="mock-news-area"><div class="mock-news-board"><div class="mock-news-header"><h2>♧ お知らせ</h2><button type="button" onclick="showHomeNotice()">もっと見る　›</button></div>${homeNewsMarkup()}</div>${homeAchievementCard()}</section>
  ${homeNoticeOpen?`<div class="mock-notice-overlay" role="dialog" aria-modal="true" aria-label="お知らせ一覧"><div class="mock-notice-sheet"><div class="mock-news-header"><h2>お知らせ</h2><button type="button" onclick="hideHomeNotice()">× 閉じる</button></div>${homeNewsMarkup()}</div></div>`:''}
 </div>`;
}

function questStage(q){const s=S.quests[q.id]||{clues:0,complete:false};return s.complete?'解決済み':s.clues===2?'鎮静作戦へ':s.clues?'調査中':'新着依頼'}
function questMapState(q){
 const st=S.quests[q.id]||{clues:0,complete:false};
 if(st.complete)return 'done';
 if(!questUnlocked(q))return 'locked';
 if(st.clues>=2)return 'battle';
 if(st.clues>=1)return 'active';
 return 'new';
}
function questUnlockReason(q){
  {const n=Number(String(q.id).slice(1));if(n>=929&&n<=965&&(n-929)%4===0){const c=158+(n-929)/4;if(S.storyFlags?.['chapter'+(c-1)+'_end']&&!S.storyFlags?.['chapter'+c+'_open'])return '次の章の開幕を読むと解放されます。';}}
  if(q.id==='q925'&&S.storyFlags?.chapter156_end&&!S.storyFlags?.chapter157_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q921'&&S.storyFlags?.chapter155_end&&!S.storyFlags?.chapter156_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q917'&&S.storyFlags?.chapter154_end&&!S.storyFlags?.chapter155_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q913'&&S.storyFlags?.chapter153_end&&!S.storyFlags?.chapter154_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q909'&&S.storyFlags?.chapter152_end&&!S.storyFlags?.chapter153_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q905'&&S.storyFlags?.chapter151_end&&!S.storyFlags?.chapter152_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q901'&&S.storyFlags?.chapter150_end&&!S.storyFlags?.chapter151_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q895'&&S.storyFlags?.chapter149_end&&!S.storyFlags?.chapter150_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q889'&&S.storyFlags?.chapter148_end&&!S.storyFlags?.chapter149_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q883'&&S.storyFlags?.chapter147_end&&!S.storyFlags?.chapter148_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q877'&&S.storyFlags?.chapter146_end&&!S.storyFlags?.chapter147_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q871'&&S.storyFlags?.chapter145_end&&!S.storyFlags?.chapter146_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q865'&&S.storyFlags?.chapter144_end&&!S.storyFlags?.chapter145_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q859'&&S.storyFlags?.chapter143_end&&!S.storyFlags?.chapter144_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q853'&&S.storyFlags?.chapter142_end&&!S.storyFlags?.chapter143_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q847'&&S.storyFlags?.chapter141_end&&!S.storyFlags?.chapter142_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q841'&&S.storyFlags?.chapter140_end&&!S.storyFlags?.chapter141_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q835'&&S.storyFlags?.chapter139_end&&!S.storyFlags?.chapter140_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q829'&&S.storyFlags?.chapter138_end&&!S.storyFlags?.chapter139_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q823'&&S.storyFlags?.chapter137_end&&!S.storyFlags?.chapter138_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q817'&&S.storyFlags?.chapter136_end&&!S.storyFlags?.chapter137_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q811'&&S.storyFlags?.chapter135_end&&!S.storyFlags?.chapter136_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q805'&&S.storyFlags?.chapter134_end&&!S.storyFlags?.chapter135_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q799'&&S.storyFlags?.chapter133_end&&!S.storyFlags?.chapter134_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q793'&&S.storyFlags?.chapter132_end&&!S.storyFlags?.chapter133_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q787'&&S.storyFlags?.chapter131_end&&!S.storyFlags?.chapter132_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q781'&&S.storyFlags?.chapter130_end&&!S.storyFlags?.chapter131_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q775'&&S.storyFlags?.chapter129_end&&!S.storyFlags?.chapter130_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q769'&&S.storyFlags?.chapter128_end&&!S.storyFlags?.chapter129_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q763'&&S.storyFlags?.chapter127_end&&!S.storyFlags?.chapter128_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q757'&&S.storyFlags?.chapter126_end&&!S.storyFlags?.chapter127_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q751'&&S.storyFlags?.chapter125_end&&!S.storyFlags?.chapter126_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q745'&&S.storyFlags?.chapter124_end&&!S.storyFlags?.chapter125_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q739'&&S.storyFlags?.chapter123_end&&!S.storyFlags?.chapter124_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q733'&&S.storyFlags?.chapter122_end&&!S.storyFlags?.chapter123_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q727'&&S.storyFlags?.chapter121_end&&!S.storyFlags?.chapter122_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q721'&&S.storyFlags?.chapter120_end&&!S.storyFlags?.chapter121_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q715'&&S.storyFlags?.chapter119_end&&!S.storyFlags?.chapter120_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q709'&&S.storyFlags?.chapter118_end&&!S.storyFlags?.chapter119_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q703'&&S.storyFlags?.chapter117_end&&!S.storyFlags?.chapter118_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q697'&&S.storyFlags?.chapter116_end&&!S.storyFlags?.chapter117_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q691'&&S.storyFlags?.chapter115_end&&!S.storyFlags?.chapter116_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q685'&&S.storyFlags?.chapter114_end&&!S.storyFlags?.chapter115_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q679'&&S.storyFlags?.chapter113_end&&!S.storyFlags?.chapter114_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q673'&&S.storyFlags?.chapter112_end&&!S.storyFlags?.chapter113_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q667'&&S.storyFlags?.chapter111_end&&!S.storyFlags?.chapter112_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q661'&&S.storyFlags?.chapter110_end&&!S.storyFlags?.chapter111_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q655'&&S.storyFlags?.chapter109_end&&!S.storyFlags?.chapter110_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q649'&&S.storyFlags?.chapter108_end&&!S.storyFlags?.chapter109_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q643'&&S.storyFlags?.chapter107_end&&!S.storyFlags?.chapter108_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q637'&&S.storyFlags?.chapter106_end&&!S.storyFlags?.chapter107_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q631'&&S.storyFlags?.chapter105_end&&!S.storyFlags?.chapter106_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q625'&&S.storyFlags?.chapter104_end&&!S.storyFlags?.chapter105_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q619'&&S.storyFlags?.chapter103_end&&!S.storyFlags?.chapter104_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q613'&&S.storyFlags?.chapter102_end&&!S.storyFlags?.chapter103_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q607'&&S.storyFlags?.chapter101_end&&!S.storyFlags?.chapter102_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q601'&&S.storyFlags?.chapter100_end&&!S.storyFlags?.chapter101_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q595'&&S.storyFlags?.chapter99_end&&!S.storyFlags?.chapter100_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q589'&&S.storyFlags?.chapter98_end&&!S.storyFlags?.chapter99_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q583'&&S.storyFlags?.chapter97_end&&!S.storyFlags?.chapter98_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q577'&&S.storyFlags?.chapter96_end&&!S.storyFlags?.chapter97_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q571'&&S.storyFlags?.chapter95_end&&!S.storyFlags?.chapter96_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q565'&&S.storyFlags?.chapter94_end&&!S.storyFlags?.chapter95_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q559'&&S.storyFlags?.chapter93_end&&!S.storyFlags?.chapter94_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q553'&&S.storyFlags?.chapter92_end&&!S.storyFlags?.chapter93_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q547'&&S.storyFlags?.chapter91_end&&!S.storyFlags?.chapter92_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q541'&&S.storyFlags?.chapter90_end&&!S.storyFlags?.chapter91_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q535'&&S.storyFlags?.chapter89_end&&!S.storyFlags?.chapter90_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q529'&&S.storyFlags?.chapter88_end&&!S.storyFlags?.chapter89_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q523'&&S.storyFlags?.chapter87_end&&!S.storyFlags?.chapter88_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q517'&&S.storyFlags?.chapter86_end&&!S.storyFlags?.chapter87_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q511'&&S.storyFlags?.chapter85_end&&!S.storyFlags?.chapter86_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q505'&&S.storyFlags?.chapter84_end&&!S.storyFlags?.chapter85_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q499'&&S.storyFlags?.chapter83_end&&!S.storyFlags?.chapter84_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q493'&&S.storyFlags?.chapter82_end&&!S.storyFlags?.chapter83_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q487'&&S.storyFlags?.chapter81_end&&!S.storyFlags?.chapter82_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q481'&&S.storyFlags?.chapter80_end&&!S.storyFlags?.chapter81_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q475'&&S.storyFlags?.chapter79_end&&!S.storyFlags?.chapter80_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q469'&&S.storyFlags?.chapter78_end&&!S.storyFlags?.chapter79_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q463'&&S.storyFlags?.chapter77_end&&!S.storyFlags?.chapter78_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q457'&&S.storyFlags?.chapter76_end&&!S.storyFlags?.chapter77_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q451'&&S.storyFlags?.chapter75_end&&!S.storyFlags?.chapter76_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q445'&&S.storyFlags?.chapter74_end&&!S.storyFlags?.chapter75_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q439'&&S.storyFlags?.chapter73_end&&!S.storyFlags?.chapter74_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q433'&&S.storyFlags?.chapter72_end&&!S.storyFlags?.chapter73_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q427'&&S.storyFlags?.chapter71_end&&!S.storyFlags?.chapter72_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q421'&&S.storyFlags?.chapter70_end&&!S.storyFlags?.chapter71_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q415'&&S.storyFlags?.chapter69_end&&!S.storyFlags?.chapter70_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q409'&&S.storyFlags?.chapter68_end&&!S.storyFlags?.chapter69_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q403'&&S.storyFlags?.chapter67_end&&!S.storyFlags?.chapter68_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q397'&&S.storyFlags?.chapter66_end&&!S.storyFlags?.chapter67_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q391'&&S.storyFlags?.chapter65_end&&!S.storyFlags?.chapter66_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q385'&&S.storyFlags?.chapter64_end&&!S.storyFlags?.chapter65_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q379'&&S.storyFlags?.chapter63_end&&!S.storyFlags?.chapter64_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q373'&&S.storyFlags?.chapter62_end&&!S.storyFlags?.chapter63_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q367'&&S.storyFlags?.chapter61_end&&!S.storyFlags?.chapter62_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q361'&&S.storyFlags?.chapter60_end&&!S.storyFlags?.chapter61_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q355'&&S.storyFlags?.chapter59_end&&!S.storyFlags?.chapter60_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q349'&&S.storyFlags?.chapter58_end&&!S.storyFlags?.chapter59_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q343'&&S.storyFlags?.chapter57_end&&!S.storyFlags?.chapter58_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q337'&&S.storyFlags?.chapter56_end&&!S.storyFlags?.chapter57_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q331'&&S.storyFlags?.chapter55_end&&!S.storyFlags?.chapter56_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q325'&&S.storyFlags?.chapter54_end&&!S.storyFlags?.chapter55_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q319'&&S.storyFlags?.chapter53_end&&!S.storyFlags?.chapter54_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q313'&&S.storyFlags?.chapter52_end&&!S.storyFlags?.chapter53_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q307'&&S.storyFlags?.chapter51_end&&!S.storyFlags?.chapter52_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q301'&&S.storyFlags?.chapter50_end&&!S.storyFlags?.chapter51_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q295'&&S.storyFlags?.chapter49_end&&!S.storyFlags?.chapter50_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q289'&&S.storyFlags?.chapter48_end&&!S.storyFlags?.chapter49_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q283'&&S.storyFlags?.chapter47_end&&!S.storyFlags?.chapter48_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q277'&&S.storyFlags?.chapter46_end&&!S.storyFlags?.chapter47_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q271'&&S.storyFlags?.chapter45_end&&!S.storyFlags?.chapter46_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q265'&&S.storyFlags?.chapter44_end&&!S.storyFlags?.chapter45_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q259'&&S.storyFlags?.chapter43_end&&!S.storyFlags?.chapter44_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q253'&&S.storyFlags?.chapter42_end&&!S.storyFlags?.chapter43_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q247'&&S.storyFlags?.chapter41_end&&!S.storyFlags?.chapter42_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q241'&&S.storyFlags?.chapter40_end&&!S.storyFlags?.chapter41_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q235'&&S.storyFlags?.chapter39_end&&!S.storyFlags?.chapter40_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q229'&&S.storyFlags?.chapter38_end&&!S.storyFlags?.chapter39_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q223'&&S.storyFlags?.chapter37_end&&!S.storyFlags?.chapter38_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q217'&&S.storyFlags?.chapter36_end&&!S.storyFlags?.chapter37_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q211'&&S.storyFlags?.chapter35_end&&!S.storyFlags?.chapter36_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q205'&&S.storyFlags?.chapter34_end&&!S.storyFlags?.chapter35_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q199'&&S.storyFlags?.chapter33_end&&!S.storyFlags?.chapter34_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q193'&&S.storyFlags?.chapter32_end&&!S.storyFlags?.chapter33_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q187'&&S.storyFlags?.chapter31_end&&!S.storyFlags?.chapter32_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q181'&&S.storyFlags?.chapter30_end&&!S.storyFlags?.chapter31_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q175'&&S.storyFlags?.chapter29_end&&!S.storyFlags?.chapter30_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q169'&&S.storyFlags?.chapter28_end&&!S.storyFlags?.chapter29_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q163'&&S.storyFlags?.chapter27_end&&!S.storyFlags?.chapter28_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q157'&&S.storyFlags?.chapter26_end&&!S.storyFlags?.chapter27_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q151'&&S.storyFlags?.chapter25_end&&!S.storyFlags?.chapter26_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q145'&&S.storyFlags?.chapter24_end&&!S.storyFlags?.chapter25_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q139'&&S.storyFlags?.chapter23_end&&!S.storyFlags?.chapter24_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q133'&&S.storyFlags?.chapter22_end&&!S.storyFlags?.chapter23_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q127'&&S.storyFlags?.chapter21_end&&!S.storyFlags?.chapter22_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q121'&&S.storyFlags?.chapter20_end&&!S.storyFlags?.chapter21_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q115'&&S.storyFlags?.chapter19_end&&!S.storyFlags?.chapter20_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q109'&&S.storyFlags?.chapter18_end&&!S.storyFlags?.chapter19_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q103'&&S.storyFlags?.chapter17_end&&!S.storyFlags?.chapter18_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q97'&&S.storyFlags?.chapter16_end&&!S.storyFlags?.chapter17_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q91'&&S.storyFlags?.chapter15_end&&!S.storyFlags?.chapter16_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q85'&&S.storyFlags?.chapter14_end&&!S.storyFlags?.chapter15_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q79'&&S.storyFlags?.chapter13_end&&!S.storyFlags?.chapter14_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q73'&&S.storyFlags?.chapter12_end&&!S.storyFlags?.chapter13_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q67'&&S.storyFlags?.chapter11_end&&!S.storyFlags?.chapter12_open)return '次の章の開幕を読むと解放されます。';
  if(q.id==='q61'&&S.storyFlags?.chapter10_end&&!S.storyFlags?.chapter11_open)return '第2部の開幕を読むと解放されます。';
  if(q.id==='q55'&&S.storyFlags?.chapter9_end&&!S.storyFlags?.chapter10_open)return '第10章の開幕を読むと解放されます。';
  if(q.id==='q49'&&S.storyFlags?.chapter8_end&&!S.storyFlags?.chapter9_open)return '第9章の開幕を読むと解放されます。';
  if(q.id==='q43'&&S.storyFlags?.chapter7_end&&!S.storyFlags?.chapter8_open)return '第8章の開幕を読むと解放されます。';
  if(q.id==='q37'&&S.storyFlags?.chapter6_end&&!S.storyFlags?.chapter7_open)return '第7章の開幕を読むと解放されます。';
  if(q.id==='q31'&&S.storyFlags?.chapter5_end&&!S.storyFlags?.chapter6_open)return '第6章の開幕を読むと解放されます。';
  if(q.id==='q25'&&S.storyFlags?.chapter4_end&&!S.storyFlags?.chapter5_open)return '第5章の開幕を読むと解放されます。';
  if(q.id==='q19'&&S.storyFlags?.chapter3_end&&!S.storyFlags?.chapter4_open)return '第4章の開幕を読むと解放されます。';
  if(q.chapter===4&&S.quests?.['q'+(Number(q.id.slice(1))-1)]?.complete){const before=CHAPTER4_MEET_ORDER['q'+(Number(q.id.slice(1))-1)]||[];if(before.some(id=>!S.chapter4Met?.[id]))return '前の依頼で出会った2人の出会いイベントを読んでください。';}
  if(q.id==='q13'&&S.storyFlags?.chapter2_end&&!S.storyFlags?.chapter3_open)return '第3章の開幕を読むと解放されます。';
  if(q.id==='q15'&&S.quests.q14?.complete&&(!S.chapter3Met?.saki||!S.chapter3Met?.yuzu))return 'サキ・ユズとの出会いイベントを読むと解放されます。';
  if(q.id==='q3'&&S.quests.q2?.complete&&!S.storyFlags?.chapter1_open)return '第1章の開幕を読むと解放されます。';
  if(q.id==='q7'&&S.lighthouseMet&&!S.storyFlags?.chapter2_open)return '第2章の開幕を読むと解放されます。';
  if(q.id==='q7'&&!S.lighthouseMet)return '旧灯台の目覚めを読むと解放されます。';
  if(q.id==='q8'&&S.quests.q7?.complete&&!S.tsubakiMet)return '椿の出会いイベントを読むと解放されます。';
  if(q.id==='q9'&&S.quests.q8?.complete&&!S.erikaMet)return 'エリカの出会いイベントを読むと解放されます。';
  if(q.id==='q12'&&S.quests.q11?.complete&&!S.kanameMet)return 'カナメの出会いイベントを読むと解放されます。';
 const missing=questPreviousStory(q)||(!S.storyFlags?.[questIntroStory(q)]?questIntroStory(q):null);
 if(missing)return missing==='prologue'?'序章を「ストーリー」画面で読んでください。':`「ストーリー」画面で${esc(romanceScript(missing)?.title||missing)}を読了すると解放されます。`;
 if(q.requires.length){
  const prev=QUEST_BY_ID[q.requires[q.requires.length-1]];
  return `${prev?.name||'前の依頼'}をクリアすると解放されます。`;
 }
 return 'まだ解放されていません。';
}
let selectedQuestMapChapter=null;
function selectQuestMapChapter(chapter){const max=currentChapterStatus().maxChapter;if(!Number.isInteger(chapter)||chapter<0||chapter>max)return;selectedQuestMapChapter=chapter;citySheetQuest='';render();}
function currentChapterStatus(){
 const hasChapter1=!!S.storyFlags?.chapter1_open||QUESTS.some(q=>q.chapter===1&&(S.quests[q.id]?.complete||S.quests[q.id]?.clues));
 const maxChapter=S.storyFlags?.chapter167_open?167:S.storyFlags?.chapter166_open?166:S.storyFlags?.chapter165_open?165:S.storyFlags?.chapter164_open?164:S.storyFlags?.chapter163_open?163:S.storyFlags?.chapter162_open?162:S.storyFlags?.chapter161_open?161:S.storyFlags?.chapter160_open?160:S.storyFlags?.chapter159_open?159:S.storyFlags?.chapter158_open?158:S.storyFlags?.chapter157_open?157:S.storyFlags?.chapter156_open?156:S.storyFlags?.chapter155_open?155:S.storyFlags?.chapter154_open?154:S.storyFlags?.chapter153_open?153:S.storyFlags?.chapter152_open?152:S.storyFlags?.chapter151_open?151:S.storyFlags?.chapter150_open?150:S.storyFlags?.chapter149_open?149:S.storyFlags?.chapter148_open?148:S.storyFlags?.chapter147_open?147:S.storyFlags?.chapter146_open?146:S.storyFlags?.chapter145_open?145:S.storyFlags?.chapter144_open?144:S.storyFlags?.chapter143_open?143:S.storyFlags?.chapter142_open?142:S.storyFlags?.chapter141_open?141:S.storyFlags?.chapter140_open?140:S.storyFlags?.chapter139_open?139:S.storyFlags?.chapter138_open?138:S.storyFlags?.chapter137_open?137:S.storyFlags?.chapter136_open?136:S.storyFlags?.chapter135_open?135:S.storyFlags?.chapter134_open?134:S.storyFlags?.chapter133_open?133:S.storyFlags?.chapter132_open?132:S.storyFlags?.chapter131_open?131:S.storyFlags?.chapter130_open?130:S.storyFlags?.chapter129_open?129:S.storyFlags?.chapter128_open?128:S.storyFlags?.chapter127_open?127:S.storyFlags?.chapter126_open?126:S.storyFlags?.chapter125_open?125:S.storyFlags?.chapter124_open?124:S.storyFlags?.chapter123_open?123:S.storyFlags?.chapter122_open?122:S.storyFlags?.chapter121_open?121:S.storyFlags?.chapter120_open?120:S.storyFlags?.chapter119_open?119:S.storyFlags?.chapter118_open?118:S.storyFlags?.chapter117_open?117:S.storyFlags?.chapter116_open?116:S.storyFlags?.chapter115_open?115:S.storyFlags?.chapter114_open?114:S.storyFlags?.chapter113_open?113:S.storyFlags?.chapter112_open?112:S.storyFlags?.chapter111_open?111:S.storyFlags?.chapter110_open?110:S.storyFlags?.chapter109_open?109:S.storyFlags?.chapter108_open?108:S.storyFlags?.chapter107_open?107:S.storyFlags?.chapter106_open?106:S.storyFlags?.chapter105_open?105:S.storyFlags?.chapter104_open?104:S.storyFlags?.chapter103_open?103:S.storyFlags?.chapter102_open?102:S.storyFlags?.chapter101_open?101:S.storyFlags?.chapter100_open?100:S.storyFlags?.chapter99_open?99:S.storyFlags?.chapter98_open?98:S.storyFlags?.chapter97_open?97:S.storyFlags?.chapter96_open?96:S.storyFlags?.chapter95_open?95:S.storyFlags?.chapter94_open?94:S.storyFlags?.chapter93_open?93:S.storyFlags?.chapter92_open?92:S.storyFlags?.chapter91_open?91:S.storyFlags?.chapter90_open?90:S.storyFlags?.chapter89_open?89:S.storyFlags?.chapter88_open?88:S.storyFlags?.chapter87_open?87:S.storyFlags?.chapter86_open?86:S.storyFlags?.chapter85_open?85:S.storyFlags?.chapter84_open?84:S.storyFlags?.chapter83_open?83:S.storyFlags?.chapter82_open?82:S.storyFlags?.chapter81_open?81:S.storyFlags?.chapter80_open?80:S.storyFlags?.chapter79_open?79:S.storyFlags?.chapter78_open?78:S.storyFlags?.chapter77_open?77:S.storyFlags?.chapter76_open?76:S.storyFlags?.chapter75_open?75:S.storyFlags?.chapter74_open?74:S.storyFlags?.chapter73_open?73:S.storyFlags?.chapter72_open?72:S.storyFlags?.chapter71_open?71:S.storyFlags?.chapter70_open?70:S.storyFlags?.chapter69_open?69:S.storyFlags?.chapter68_open?68:S.storyFlags?.chapter67_open?67:S.storyFlags?.chapter66_open?66:S.storyFlags?.chapter65_open?65:S.storyFlags?.chapter64_open?64:S.storyFlags?.chapter63_open?63:S.storyFlags?.chapter62_open?62:S.storyFlags?.chapter61_open?61:S.storyFlags?.chapter60_open?60:S.storyFlags?.chapter59_open?59:S.storyFlags?.chapter58_open?58:S.storyFlags?.chapter57_open?57:S.storyFlags?.chapter56_open?56:S.storyFlags?.chapter55_open?55:S.storyFlags?.chapter54_open?54:S.storyFlags?.chapter53_open?53:S.storyFlags?.chapter52_open?52:S.storyFlags?.chapter51_open?51:S.storyFlags?.chapter50_open?50:S.storyFlags?.chapter49_open?49:S.storyFlags?.chapter48_open?48:S.storyFlags?.chapter47_open?47:S.storyFlags?.chapter46_open?46:S.storyFlags?.chapter45_open?45:S.storyFlags?.chapter44_open?44:S.storyFlags?.chapter43_open?43:S.storyFlags?.chapter42_open?42:S.storyFlags?.chapter41_open?41:S.storyFlags?.chapter40_open?40:S.storyFlags?.chapter39_open?39:S.storyFlags?.chapter38_open?38:S.storyFlags?.chapter37_open?37:S.storyFlags?.chapter36_open?36:S.storyFlags?.chapter35_open?35:S.storyFlags?.chapter34_open?34:S.storyFlags?.chapter33_open?33:S.storyFlags?.chapter32_open?32:S.storyFlags?.chapter31_open?31:S.storyFlags?.chapter30_open?30:S.storyFlags?.chapter29_open?29:S.storyFlags?.chapter28_open?28:S.storyFlags?.chapter27_open?27:S.storyFlags?.chapter26_open?26:S.storyFlags?.chapter25_open?25:S.storyFlags?.chapter24_open?24:S.storyFlags?.chapter23_open?23:S.storyFlags?.chapter22_open?22:S.storyFlags?.chapter21_open?21:S.storyFlags?.chapter20_open?20:S.storyFlags?.chapter19_open?19:S.storyFlags?.chapter18_open?18:S.storyFlags?.chapter17_open?17:S.storyFlags?.chapter16_open?16:S.storyFlags?.chapter15_open?15:S.storyFlags?.chapter14_open?14:S.storyFlags?.chapter13_open?13:S.storyFlags?.chapter12_open?12:S.storyFlags?.chapter11_open?11:S.storyFlags?.chapter10_open?10:S.storyFlags?.chapter9_open?9:S.storyFlags?.chapter8_open?8:S.storyFlags?.chapter7_open?7:S.storyFlags?.chapter6_open?6:S.storyFlags?.chapter5_open?5:S.storyFlags?.chapter4_open?4:S.storyFlags?.chapter3_open?3:S.lighthouseMet||!!S.storyFlags?.chapter2_open||QUESTS.some(q=>q.chapter===2&&(S.quests[q.id]?.complete||S.quests[q.id]?.clues))?2:hasChapter1?1:0;
 const chapter=Number.isInteger(selectedQuestMapChapter)&&selectedQuestMapChapter>=0&&selectedQuestMapChapter<=maxChapter?selectedQuestMapChapter:maxChapter;
 const quests=QUESTS.filter(q=>q.chapter===chapter);
 const done=quests.filter(q=>S.quests[q.id]?.complete).length;
 const title=CHAPTER_TITLES_ALL[chapter]||CHAPTERS[chapter]||'';
 return {chapter,title,done,total:quests.length,maxChapter};
}
function activeMapQuest(){return QUESTS.find(q=>questUnlocked(q)&&!S.quests[q.id]?.complete)||QUESTS[0]}
function questMapIcon(name){
 const icons={
  home:'<path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/><path d="M10 19v-5h4v5"/>',
  clock:'<circle cx="12" cy="12" r="7.5"/><path d="M12 8v4.5l3 1.8"/><path d="M7 4.5 5.5 3"/><path d="M17 4.5 18.5 3"/>',
  cup:'<path d="M6 8.5h9.5v4.5A4.5 4.5 0 0 1 11 17.5h-.5A4.5 4.5 0 0 1 6 13Z"/><path d="M15.5 9.5h2a2 2 0 0 1 0 4h-1.5"/><path d="M5 19h11"/>',
  rail:'<path d="M8 5.5h8a2 2 0 0 1 2 2v5.5a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V7.5a2 2 0 0 1 2-2Z"/><path d="M8.5 9h7"/><path d="M9.5 16.5 8 19"/><path d="M14.5 16.5 16 19"/>',
  board:'<rect x="5" y="5" width="14" height="10" rx="1.8"/><path d="M9 19h6"/><path d="M12 15v4"/><path d="M8 9h8"/>',
  ferris:'<circle cx="12" cy="11.5" r="5.8"/><path d="M12 5.7V17.3M6.2 11.5h11.6M8 7.5l8 8M16 7.5l-8 8"/><path d="M9.2 17.5 7 20h10l-2.2-2.5"/>',
  lighthouse:'<path d="M9.5 19h5L13.5 7h-3Z"/><path d="M10.2 7h3.6V4.5h-3.6Z"/><path d="M8.5 9.5H15"/><path d="M13.8 6.3 18 4.8"/><path d="M10.2 6.3 6 4.8"/>'
 };
 return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]||icons.home}</svg>`;
}
// 出撃の直後に実際に再生される戦闘前ストーリーのID（読了・クリア状況は見ない）。
// 調査の残響と台詞が重ならないようにするための照合にも使う。
function questPreBattleStoryId(qid){
 const q=QUEST_BY_ID[qid];
 if(!q)return null;
 return (q.chapter>=4&&q.chapter<=150)?qid+'_pre':FLESHOUT_PREBATTLE[qid+'_ready']?qid+'_ready':null;
}
function questPreBattleStory(qid){
 const q=QUEST_BY_ID[qid];
 if(!q||S.quests?.[qid]?.complete)return null;
 const id=questPreBattleStoryId(qid);
 // q1_ready は推理が当たったときだけ（storyAllowed と同じ門。片方だけだと出撃で詰まる）。
 if(id==='q1_ready'&&!investigationState(qid)?.solved)return null;
 return id&&!S.storyFlags?.[id]?id:null;
}
function questAfterStory(qid){
 return !S.storyFlags?.[qid]&&romanceScript(qid)&&storyAllowed(qid)?qid:null;
}
function questSheetAction(q){
 const st=S.quests[q.id]||{clues:0,complete:false};
 if(st.complete){
  const after=questAfterStory(q.id);
  if(after)return {label:'後日談を読む',click:`openStory('${after}')`,disabled:false,kind:'story'};
  return {label:'もう一度出撃する',click:`startBattle('${q.id}')`,disabled:false,kind:'done'};
 }
 if(!questUnlocked(q))return {label:'ストーリー画面で解放条件を読む',click:"change('story')",disabled:false,kind:'story'};
 const state=S.investigations?.[q.id];
 if(state?.phase==='ready'&&questPreBattleStory(q.id))
  return {label:'戦闘直前の物語から出撃する',click:`startBattle('${q.id}')`,disabled:false,kind:'story'};
 if(state?.phase==='ready')return {label:state.solved?'弱点を見抜いて出撃する':'現場へ出撃する',click:`startBattle('${q.id}')`,disabled:false,kind:'phase2'};
 return {label:state?'調査の続きを始める':'同行者を選んで調査する',click:`startInvestigation('${q.id}')`,disabled:false,kind:'phase0'};
}
function openQuestSheet(id,event){
 event?.stopPropagation?.();
 if(!QUEST_BY_ID[id])return;
 S.currentQuest=id;citySheetQuest=id;
 if(id==='q1'&&activeOnboardGuide()==='map'){S.onboarding.seen.map=true;S.questGuideSeen=true;}
 if(!S.questGuideSeen){S.questGuideSeen=true;persist();} else persist();
 render();
}
function closeQuestSheet(force=false){
 if(!citySheetQuest&&!force)return;citySheetQuest='';render();
}
function openMapHome(event){event?.stopPropagation?.();if(!S.questGuideSeen){S.questGuideSeen=true;persist();}change('home')}
function dismissQuestGuide(event){event?.stopPropagation?.();S.questGuideSeen=true;persist();render()}
function selectQuest(id){if(!QUEST_BY_ID[id])return;S.currentQuest=id;citySheetQuest=id;persist();render()}
const qmapSpreadCacheV1095={};
function qmapSpreadV1095(ch){
 if(qmapSpreadCacheV1095[ch])return qmapSpreadCacheV1095[ch];
 const qs=QUESTS.filter(q=>q.chapter===ch&&QUEST_MAP_META[q.id]);
 const pos=qs.map(q=>{const m=QUEST_MAP_META[q.id];return ch>=21&&ch<=30?{x:5+(m.x-3)/30*90,y:5+(m.y-1)/46*88}:{x:m.x,y:m.y}});
 let crowded=false;
 for(let a=0;a<pos.length&&!crowded;a++)for(let b=a+1;b<pos.length;b++){if(Math.hypot(pos[a].x-pos[b].x,(pos[a].y-pos[b].y)*0.66)<7){crowded=true;break}}
 const out={};
 if(crowded&&qs.length>1){const n=qs.length;qs.forEach((q,k)=>{out[q.id]={x:Math.round((14+(n===1?36:k*72/(n-1)))*10)/10,y:k%2?60:34}})}
 return qmapSpreadCacheV1095[ch]=out;
}
function qmapPinLabelV1095(q,meta){
 const area=meta.area||'';
 const dup=QUESTS.filter(x=>x.chapter===q.chapter&&QUEST_MAP_META[x.id]&&QUEST_MAP_META[x.id].area===QUEST_MAP_META[q.id]?.area).length>1;
 if(!dup)return area;
 const nm=String(q.name||area);
 return nm.length>12?nm.slice(0,11)+'…':nm;
}
function questPinMarkup(q){
 const meta0=QUEST_MAP_META[q.id],state=questMapState(q),selected=citySheetQuest===q.id;
 // v0.67.1.0: 第3部（湯ノ花）は専用の地図に、宵星市の地図で左上に寄せていた位置を全体へ広げて並べる
 const meta1=q.chapter>=21&&q.chapter<=30&&meta0?{...meta0,x:Math.round((5+(meta0.x-3)/30*90)*10)/10,y:Math.round((5+(meta0.y-1)/46*88)*10)/10}:meta0;
 const meta2=meta1?{...meta1,x:Math.min(95,Math.max(4,meta1.x)),y:Math.min(92,Math.max(5,meta1.y))}:meta1;
 const spread=meta2?qmapSpreadV1095(q.chapter)[q.id]:null;
 const meta=spread?{...meta2,...spread}:meta2;
 const stateLabel=state==='done'?'解決済み':state==='locked'?'未解放':'進行中';
 const badge=state==='done'?'<span class="qmap-pin-state qmap-done-mark">✓</span>':state==='locked'?'<span class="qmap-pin-state qmap-lock-mark" aria-label="未解放"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="10" width="12" height="10" rx="2"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/></svg></span>':'<span class="qmap-pin-state qmap-new-mark">NEW</span>';
 return `<button type="button" class="qmap-pin ${q.id==='q1'?'qmap-main-clock':''} ${state} ${selected?'selected':''}" style="left:${meta.x}%;top:${meta.y}%;--pin:${meta.color};--pin-accent:${meta.accent}" onclick="openQuestSheet('${q.id}',event)" aria-pressed="${selected}" aria-label="${esc(q.name)}：${stateLabel}">${badge}<span class="qmap-pin-core">${questMapIcon(meta.icon)}</span><span class="qmap-pin-name">${esc(q.id==='q1'?q.name:qmapPinLabelV1095(q,meta))}</span></button>`;
}
function mapIntroGuide(){
 if(S.questGuideSeen||S.onboarding?.enabled||onboardingSuppressed)return '';
 return `<button type="button" class="qmap-guide" onclick="dismissQuestGuide(event)" aria-label="初回ガイドを閉じる"><strong>初回案内</strong><span>光っているピンをタップして依頼を確認しよう</span><span class="qmap-guide-arrow" aria-hidden="true">↓</span></button>`;
}

// Ver.0.34.59.0: One battle system for all normal quests; no player-facing battle-mode selector.
function battleModeChoiceMarkup(qid){
 return '<p class="qmap-card-note">戦闘方式：'+(tbSelected()?'ターン制（標準）':'旧リアルタイム方式')+'。変更は「記録と設定」から行えます。</p>';
}
function questPowerRecommendation(qid){
 const value=Number.isFinite(QUEST_POWER[qid])?QUEST_POWER[qid]:null;
 return {value,text:value===null?'未設定':value.toLocaleString()};
}
function cityBottomSheet(q){
 const st=S.quests[q.id]||{clues:0,complete:false},meta=QUEST_MAP_META[q.id],state=questMapState(q),power=teamPower();
 // The recommendation may be absent in older builds or future quest data. Never throw while displaying a quest.
 const {value:recommended,text:recommendedText}=questPowerRecommendation(q.id);
 const powerOkay=recommended===null||power>=recommended,powerRatio=recommended?power/recommended:1,powerNear=!powerOkay&&!((q.id==='q35'||q.id==='q52'||q.id==='q53'))&&powerRatio>=0.6,phase=st.complete?3:Math.min(st.clues||0,2),action=questSheetAction(q);
 const chapterLabel=q.chapter===0?'序章':`第${q.chapter}章`;
 const powerContext=(q.id==='q35'||q.id==='q52')?'（勝利不要のイベント戦・参考値）':q.id==='q53'?'（脱出戦・参考値）':'';
 const status=state==='done'?'解決済み':state==='locked'?'未解放':questStage(q);
 const stageRow=QUEST_STAGE_LABELS.map((name,i)=>{const kind=st.complete||phase>i?'done':phase===i&&state!=='locked'?'current':'wait';return `<div class="qmap-step ${kind}"><span class="qmap-step-dot">${st.complete||phase>i?'✓':i+1}</span><small>${esc(name)}</small></div>${i<QUEST_STAGE_LABELS.length-1?'<i class="qmap-step-line"></i>':''}`}).join('');
 const lead=state==='locked'?questUnlockReason(q):q.lead;
 const rewardText=`✧ 30 ／ ◈ ${(q.id==='q6'?1000:ECONOMY.FIRST_CLEAR_GOLD).toLocaleString()}`;
 const progressText=st.complete?'3 / 3 段階 完了':`${Math.min((st.clues||0)+1,3)} / 3 段階`;
 const extras=st.complete?`<div class="qmap-card-subactions"><button type="button" class="btn outline" onclick="startAutoRepeat('${q.id}')">オート周回 ×3</button><button type="button" class="btn outline" onclick="skipClear('${q.id}',1)">スキップ ×1</button><button type="button" class="btn outline" onclick="skipClear('${q.id}',5)">スキップ ×5</button></div><button type="button" class="btn outline mini" onclick="openInvestigationReview('${q.id}')">調査メモを見る</button><p class="qmap-card-note">本日のスキップ残り ${skipsRemaining()}回（毎日0時に回復）</p>`:'';
 // Ver.1.09.3.9: 弱点の統一（案A）。挑戦前に、そのクエストの弱点色（敵共通）を表示する。
 const weakColor=(typeof tbSelected==='function'&&tbSelected()&&typeof tbQuestWeakColor==='function'&&typeof tbColorName==='function')?tbQuestWeakColor(q):null;
 // Ver.1.09.3.13: ボスのいる依頼では、弱点の段階変化（ボスHP半分で第2色へ）も事前に表示する。
 const bossColors=(weakColor&&typeof tbBossPhaseColors==='function'&&typeof tbQuestHasBoss==='function'&&tbQuestHasBoss(q))?tbBossPhaseColors(q):null;
 const weakNote=weakColor?(bossColors?`<p class="qmap-card-note qmap-weak-note">弱点：<span class="qmap-weak-chip qmap-weak-${bossColors[0]}">${esc(tbColorName(bossColors[0]))}</span> → <span class="qmap-weak-chip qmap-weak-${bossColors[1]}">${esc(tbColorName(bossColors[1]))}</span> ボスのHPが半分を切ると、敵全員の弱点が第2の色に変わります。ボスは大技を溜める・お供を呼ぶ仕掛けを使います（大技は弱点を突くと遅れ、ブレイクで止まります）。</p>`:`<p class="qmap-card-note qmap-weak-note">弱点：<span class="qmap-weak-chip qmap-weak-${weakColor}">${esc(tbColorName(weakColor))}</span> この依頼の敵は全員この色が弱点です。同じ色の編成が有利です。</p>`):'';
 return `<section class="qmap-sheet open" onclick="event.stopPropagation()" aria-label="${esc(q.name)}の詳細"><div class="qmap-sheet-handle"></div><div class="qmap-card-band" style="--band:${meta.color};--band-deep:${meta.accent}"><div class="qmap-card-icon">${questMapIcon(meta.icon)}</div><div><strong>${esc(q.location)}</strong></div><button type="button" class="qmap-close" onclick="closeQuestSheet(true)" aria-label="閉じる">×</button></div><div class="qmap-card-body"><div class="qmap-card-head"><div><p class="qmap-card-kicker">${q.id.toUpperCase()} · ${esc(chapterLabel)}</p><h2>${esc(q.name)}</h2><p class="qmap-card-lead">${esc(lead)}</p></div><span class="qmap-state-pill ${state}">${esc(status)}</span></div><div class="qmap-card-info"><div><small>推奨戦力${powerContext}${RECOMMENDED_LV[q.id]?' ／ 推奨Lv '+RECOMMENDED_LV[q.id]:''}</small><strong>${recommendedText}</strong></div><div><small>編成合計</small><strong class="${powerOkay?'ok':powerNear?'near':'warn'}">${power.toLocaleString()}</strong></div><div><small>調査進行</small><strong>${progressText}</strong></div><div><small>初回報酬</small><strong>${rewardText}</strong></div></div>${weakNote}<div class="qmap-track" aria-label="調査の進み具合">${stageRow}</div>${!powerOkay&&state!=='locked'?(powerNear?'<p class="qmap-card-note">推奨戦力には届いていませんが、今の編成でも挑戦できます。</p>':'<p class="qmap-card-note warn">推奨戦力に届いていません。育成推奨です。</p>'):''}${state==='locked'?`<p class="qmap-card-note">${esc(questUnlockReason(q))}</p>`:''}${st.complete?`<p class="qmap-card-note">この依頼は解決済みです。周回やスキップで素材と通貨を集められます。</p>`:''}${extras}</div><div class="qmap-sheet-footer">${(action.kind==='phase2'||action.kind==='done')?battleModeChoiceMarkup(q.id):''}<button type="button" class="btn primary full qmap-main-action" ${action.disabled?'disabled':''} ${action.disabled?'':`onclick="${action.click}"`}>${esc(action.label)}</button></div></section>`;
}
const QMAP_GROUPS_V1095=[['第1部',0,10],['第2部',11,20],['第3部',21,30],['第4部',31,40],['第5部',41,50],['第6部',51,60],['第7部',61,70],['第8部',71,80],['第9部',81,90],['第10部',91,100],['第2章 第1部',101,110],['第2章 第2部',111,120],['第2章 第3部',121,130],['第2章 第4部',131,140],['第2章 第5部',141,150],['幕間',151,157],['第3章',158,167]];
let qmapTitleCacheV1095=null;
function qmapChapterTitleV1095(n){
 if(!qmapTitleCacheV1095){qmapTitleCacheV1095={};try{buildStoryChapters().forEach((c,i)=>{if(c&&c.title)qmapTitleCacheV1095[i]=c.title})}catch(e){}}
 let t=String(CHAPTER_TITLES_ALL[n]||qmapTitleCacheV1095[n]||('第'+n+'章'));
 if(n>=158)t=t.replace(/^第3章\s*/,'');
 else if(n>=151)t=t.replace(/^幕間\s*/,'').replace(/^「[^」]*」\s*/,'');
 else if(n>=101)t=t.replace(/^第2章\s*第\d+部\s*/,'');
 else t=t.replace(/^第\d+部\s*/,'');
 return t;
}
const QMAP_TOWNS_V1095=['湯ノ花','鳴海','紬ヶ丘','雪待','海の底','白波町','月兎島','マルカ','エルムズ','宵星'];
function questMapInfoV1095(ch){
 const qs=Object.values(QUEST_BY_ID).filter(q=>q.chapter===ch);
 const count={};
 qs.forEach(q=>{const loc=String(q.location||'');const pre=loc.includes('・')?loc.split('・')[0]:'';const t=QMAP_TOWNS_V1095.includes(pre)?pre:(QMAP_TOWNS_V1095.find(x=>loc.startsWith(x))||'宵星');count[t]=(count[t]||0)+1});
 const town=Object.keys(count).sort((a,b)=>count[b]-count[a])[0]||'宵星';
 if(town==='宵星')return {name:'宵星市',cls:'is-yoiboshi',src:'assets/ART_V2/maps/map_yoiboshi_night.webp?v=0.67.1.0',fit:''};
 if(town==='湯ノ花')return {name:'湯ノ花',cls:'is-yunohana',src:'assets/ART_V2/maps/map_yunohana_night.webp?v=0.67.1.0',fit:''};
 let src='';
 try{const q=qs[0];const ids=[q&&q.id+'_lead',q&&q.id+'_intro'];for(const id of ids){if(!id)continue;const r=resolveStoryBackground(id,0);const s=typeof r==='string'?r:(r&&(r.src||r.file||r.url));if(s){src=s;break}}}catch(e){}
 return {name:town,cls:'is-town',src:src||'assets/ART_V2/maps/map_yoiboshi_night.webp?v=0.67.1.0',fit:src?'object-fit:cover;filter:brightness(.72) saturate(.9)':''};
}
function city(){
 const chapter=currentChapterStatus();
 const qmapInfo=questMapInfoV1095(chapter.chapter);
 const current=citySheetQuest?QUEST_BY_ID[citySheetQuest]:null;
 return `<section class="qmap-view os-page os-quest"><div class="os-quest-head"><div class="qmap-topline"><div><span class="qmap-top-kicker">QUEST MAP</span><h1>${esc(qmapInfo.name)}マップ</h1></div><div class="qmap-chapter-box"><small>現在の章</small><strong>${esc(chapter.title)}</strong><span>${chapter.done} / ${chapter.total}</span></div></div><nav class="qmap-chapter-switch os-chapter-picker" aria-label="章の切り替え"><button type="button" class="btn mini outline" ${chapter.chapter<=0?'disabled':''} onclick="selectQuestMapChapter(${chapter.chapter-1})" aria-label="前の章">‹</button><select class="os-chapter-select" onchange="selectQuestMapChapter(Number(this.value))">${QMAP_GROUPS_V1095.filter(([g,a,b])=>a<=chapter.maxChapter).map(([g,a,b])=>`<optgroup label="${g}">${Array.from({length:b-a+1},(_,k)=>a+k).filter(n=>n<=chapter.maxChapter&&QUESTS.some(q=>q.chapter===n)).map(n=>`<option value="${n}" ${n===chapter.chapter?'selected':''}>${esc(qmapChapterTitleV1095(n))}</option>`).join('')}</optgroup>`).join('')}</select><button type="button" class="btn mini outline" ${chapter.chapter>=chapter.maxChapter?'disabled':''} onclick="selectQuestMapChapter(${chapter.chapter+1})" aria-label="次の章">›</button></nav><div class="os-quest-note"><small><b class="os-progress">解決 ${chapter.done} / ${chapter.total}</b>　クエストはストーリーを読むと解放されます</small><button type="button" class="btn outline mini" onclick="change('story')">ストーリーへ</button></div></div><div class="qmap-stage" onclick="closeQuestSheet()" aria-label="${esc(qmapInfo.name)}のクエストマップ"><div class="qmap-scroll"><div class="qmap-map ${qmapInfo.cls}"><img class="qmap-art" src="${qmapInfo.src}" alt="" draggable="false" style="${qmapInfo.fit}"><svg class="qmap-svg" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true"><rect width="1000" height="700" rx="34" fill="#f5f9ff"/><path d="M716 0h284v700H628c20-74 17-127-7-186-27-64-22-136 9-204 34-74 58-130 86-310Z" fill="#d7effd"/><path d="M654 0h28c-18 118-49 183-73 235-25 56-22 95-2 148 23 62 27 121 11 196l-31-4c14-64 12-114-9-171-23-62-22-113 5-173 28-62 54-120 71-231Z" fill="#91cbe9" opacity=".8"/><path d="M42 99c155-45 300-54 436-26 117 24 209 21 280 1v91c-78 19-159 21-267-3C364 133 214 144 42 199Z" fill="#fff7d6" opacity=".9"/><path d="M0 250c125-36 224-21 300 42 58 48 95 60 172 58 55-2 95 9 128 47 38 43 89 59 138 51 88-14 164 9 262 76v176H0Z" fill="#e9f3df"/><path d="M0 447c124-28 224-5 299 48 67 47 137 51 218 13 64-30 122-31 183 5 61 35 132 42 300 16v171H0Z" fill="#fdf0e6" opacity=".9"/><path d="M94 182 420 224" stroke="#cfdae7" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M309 116 261 586" stroke="#d6e1ee" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M412 332 749 289" stroke="#cad8e6" stroke-width="24" stroke-linecap="round" fill="none"/><path d="M502 292 870 606" stroke="#ceddeb" stroke-width="18" stroke-linecap="round" stroke-dasharray="3 28" fill="none"/><path d="M118 523 563 527" stroke="#d3dfeb" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M740 451 910 452" stroke="#d3dfeb" stroke-width="18" stroke-linecap="round" fill="none"/><circle cx="321" cy="140" r="34" fill="#fff" opacity=".9"/><circle cx="638" cy="493" r="44" fill="#fff" opacity=".65"/><path d="M807 552c34-23 78-64 98-119" stroke="#74afd0" stroke-width="6" stroke-dasharray="2 12" stroke-linecap="round" fill="none"/></svg>${qmapInfo.cls!=='is-yoiboshi'?'':`<button type="button" class="qmap-home-pin" style="left:${QUEST_MAP_META.home.x}%;top:${QUEST_MAP_META.home.y}%" onclick="openMapHome(event)" aria-label="宵星相談室へ戻る"><span class="qmap-home-core">${questMapIcon('home')}</span><span class="qmap-home-label">相談室</span></button>`}${QUESTS.filter(q=>q.chapter===chapter.chapter).map(questPinMarkup).join('')}${mapIntroGuide()}</div></div>${current?cityBottomSheet(current):''}</div><p class="qmap-caption">光るピンから依頼を確認し、カード下部の大きなボタンで次の行動へ進みます。</p></section>`
}

function farmGold(q){return ECONOMY.FARM_GOLD[q.id]??Math.round(q.reward*.15/10)*10}
// Ver.1.09.3: 周回の星晶石は ECONOMY.FARM_GEMS の表の値を使い、ダンジョンでは0、1日300まで。
const FARM_GEMS_DAILY_MAX=300;
function farmGemsBase(q){if(!q||String(q.id).startsWith('dungeon_'))return 0;return ECONOMY.FARM_GEMS[q.id]??8}
function farmGemsToday(){const d=S.farmGemsDaily;return d&&d.date===todayLocal()?Math.max(0,Math.min(FARM_GEMS_DAILY_MAX,Number(d.amount)||0)):0}
function farmGemsLeftToday(){return Math.max(0,FARM_GEMS_DAILY_MAX-farmGemsToday())}
function farmGems(q){return Math.min(farmGemsBase(q),farmGemsLeftToday())}
function addFarmGems(n){if(n>0)S.farmGemsDaily={date:todayLocal(),amount:farmGemsToday()+n}}
let lastFarmGemsGrant={qid:'',amount:0},farmGemsGrindTotal=0;
function todayLocal(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function skipCountToday(){const d=S.dailySkips;return d?.date===todayLocal()?Math.max(0,Math.min(ECONOMY.SKIP_DAILY_MAX,Number(d.count)||0)):0}
function skipsRemaining(){return Math.max(0,ECONOMY.SKIP_DAILY_MAX-skipCountToday())}
function chatCountToday(id){const row=S.dailyChats?.[unit(id)?.person||id];return row&&row.date===todayLocal()?Math.max(0,Math.min(ECONOMY.DAILY_CHAT_MAX,Number(row.count)||0)):0}

// v0.33.2.0: Chapter 5 displayed benchmarks are tied to tested party power at Lv10≈1487 / Lv15≈1965,
// not extrapolated from the incompatible chapter-4 recommendations (which need a separate system-wide audit).
// q28 is victory-optional and q29 is an escape battle, so their values are informational, not difficulty guarantees.
const RECOMMENDED_LV=Object.freeze({q1:1,q2:5,q3:7,q4:8,q5:10,q6:11,q7:12,q8:14,q9:15,q10:16,q11:17,q12:18,q13:19,q14:20,q15:22,q16:23,q17:24,q18:25,q19:26,q20:27,q21:27,q22:28,q23:28,q24:29,q25:29,q26:30,q27:30,q28:30,q29:30,q30:30,q31:30,q32:30,q33:30,q34:30,q35:30,q36:30,q37:30,q38:30,q39:30,q40:30,q41:30,q42:30,q43:30,q44:30,q45:30,q46:30,q47:30,q48:30,q49:30,q50:30,q51:30,q52:30,q53:30,q54:30,q55:30,q56:30,q57:30,q58:30,q59:30,q60:30,q61:30,q62:30,q63:30,q64:30,q65:30,q66:30,q67:30,q68:30,q69:30,q70:30,q71:30,q72:30,q73:30,q74:30,q75:30,q76:30,q77:30,q78:30,q79:30,q80:30,q81:30,q82:30,q83:30,q84:30,q85:30,q86:30,q87:30,q88:30,q89:30,q90:30,q91:30,q92:30,q93:30,q94:30,q95:30,q96:30,q97:30,q98:30,q99:30,q100:30,q101:30,q102:30,q103:30,q104:30,q105:30,q106:30,q107:30,q108:30,q109:30,q110:30,q111:30,q112:30,q113:30,q114:30,q115:30,q116:30,q117:30,q118:30,q119:30,q120:30,q121:30,q122:30,q123:30,q124:30,q125:30,q126:30,q127:30,q128:30,q129:30,q130:30,q131:30,q132:30,q133:30,q134:30,q135:30,q136:30,q137:30,q138:30,q139:30,q140:30,q141:30,q142:30,q143:30,q144:30,q145:30,q146:30,q147:30,q148:30,q149:30,q150:30,q151:30,q152:30,q153:30,q154:30,q155:30,q156:30,q157:30,q158:30,q159:30,q160:30,q161:30,q162:30,q163:30,q164:30,q165:30,q166:30,q167:30,q168:30,q169:30,q170:30,q171:30,q172:30,q173:30,q174:30,q175:30,q176:30,q177:30,q178:30,q179:30,q180:30,q181:30,q182:30,q183:30,q184:30,q185:30,q186:30,q187:30,q188:30,q189:30,q190:30,q191:30,q192:30,q193:30,q194:30,q195:30,q196:30,q197:30,q198:30,q199:30,q200:30,q201:30,q202:30,q203:30,q204:30,q205:30,q206:30,q207:30,q208:30,q209:30,q210:30,q211:30,q212:30,q213:30,q214:30,q215:30,q216:30,q217:30,q218:30,q219:30,q220:30,q221:30,q222:30,q223:30,q224:30,q225:30,q226:30,q227:30,q228:30,q229:30,q230:30,q231:30,q232:30,q233:30,q234:30,q235:30,q236:30,q237:30,q238:30,q239:30,q240:30,q241:30,q242:30,q243:30,q244:30,q245:30,q246:30,q247:30,q248:30,q249:30,q250:30,q251:30,q252:30,q253:30,q254:30,q255:30,q256:30,q257:30,q258:30,q259:30,q260:30,q261:30,q262:30,q263:30,q264:30,q265:30,q266:30,q267:30,q268:30,q269:30,q270:30,q271:30,q272:30,q273:30,q274:30,q275:30,q276:30,q277:30,q278:30,q279:30,q280:30,q281:30,q282:30,q283:30,q284:30,q285:30,q286:30,q287:30,q288:30,q289:30,q290:30,q291:30,q292:30,q293:30,q294:30,q295:30,q296:30,q297:30,q298:30,q299:30,q300:30,q301:30,q302:30,q303:30,q304:30,q305:30,q306:30,q307:30,q308:30,q309:30,q310:30,q311:30,q312:30,q313:30,q314:30,q315:30,q316:30,q317:30,q318:30,q319:30,q320:30,q321:30,q322:30,q323:30,q324:30,q325:30,q326:30,q327:30,q328:30,q329:30,q330:30,q331:30,q332:30,q333:30,q334:30,q335:30,q336:30,q337:30,q338:30,q339:30,q340:30,q341:30,q342:30,q343:30,q344:30,q345:30,q346:30,q347:30,q348:30,q349:30,q350:30,q351:30,q352:30,q353:30,q354:30,q355:30,q356:30,q357:30,q358:30,q359:30,q360:30,q361:30,q362:30,q363:30,q364:30,q365:30,q366:30,q367:30,q368:30,q369:30,q370:30,q371:30,q372:30,q373:30,q374:30,q375:30,q376:30,q377:30,q378:30,q379:30,q380:30,q381:30,q382:30,q383:30,q384:30,q385:30,q386:30,q387:30,q388:30,q389:30,q390:30,q391:30,q392:30,q393:30,q394:30,q395:30,q396:30,q397:30,q398:30,q399:30,q400:30,q401:30,q402:30,q403:30,q404:30,q405:30,q406:30,q407:30,q408:30,q409:30,q410:30,q411:30,q412:30,q413:30,q414:30,q415:30,q416:30,q417:30,q418:30,q419:30,q420:30,q421:30,q422:30,q423:30,q424:30,q425:30,q426:30,q427:30,q428:30,q429:30,q430:30,q431:30,q432:30,q433:30,q434:30,q435:30,q436:30,q437:30,q438:30,q439:30,q440:30,q441:30,q442:30,q443:30,q444:30,q445:30,q446:30,q447:30,q448:30,q449:30,q450:30,q451:30,q452:30,q453:30,q454:30,q455:30,q456:30,q457:30,q458:30,q459:30,q460:30,q461:30,q462:30,q463:30,q464:30,q465:30,q466:30,q467:30,q468:30,q469:30,q470:30,q471:30,q472:30,q473:30,q474:30,q475:30,q476:30,q477:30,q478:30,q479:30,q480:30,q481:30,q482:30,q483:30,q484:30,q485:30,q486:30,q487:30,q488:30,q489:30,q490:30,q491:30,q492:30,q493:30,q494:30,q495:30,q496:30,q497:30,q498:30,q499:30,q500:30,q501:30,q502:30,q503:30,q504:30,q505:30,q506:30,q507:30,q508:30,q509:30,q510:30,q511:30,q512:30,q513:30,q514:30,q515:30,q516:30,q517:30,q518:30,q519:30,q520:30,q521:30,q522:30,q523:30,q524:30,q525:30,q526:30,q527:30,q528:30,q529:30,q530:30,q531:30,q532:30,q533:30,q534:30,q535:30,q536:30,q537:30,q538:30,q539:30,q540:30,q541:30,q542:30,q543:30,q544:30,q545:30,q546:30,q547:30,q548:30,q549:30,q550:30,q551:30,q552:30,q553:30,q554:30,q555:30,q556:30,q557:30,q558:30,q559:30,q560:30,q561:30,q562:30,q563:30,q564:30,q565:30,q566:30,q567:30,q568:30,q569:30,q570:30,q571:30,q572:30,q573:30,q574:30,q575:30,q576:30,q577:30,q578:30,q579:30,q580:30,q581:30,q582:30,q583:30,q584:30,q585:30,q586:30,q587:30,q588:30,q589:30,q590:30,q591:30,q592:30,q593:30,q594:30,q595:30,q596:30,q597:30,q598:30,q599:30,q600:30,q601:30,q602:30,q603:30,q604:30,q605:30,q606:30,q607:30,q608:30,q609:30,q610:30,q611:30,q612:30,q613:30,q614:30,q615:30,q616:30,q617:30,q618:30,q619:30,q620:30,q621:30,q622:30,q623:30,q624:30,q625:30,q626:30,q627:30,q628:30,q629:30,q630:30,q631:30,q632:30,q633:30,q634:30,q635:30,q636:30,q637:30,q638:30,q639:30,q640:30,q641:30,q642:30,q643:30,q644:30,q645:30,q646:30,q647:30,q648:30,q649:30,q650:30,q651:30,q652:30,q653:30,q654:30,q655:30,q656:30,q657:30,q658:30,q659:30,q660:30,q661:30,q662:30,q663:30,q664:30,q665:30,q666:30,q667:30,q668:30,q669:30,q670:30,q671:30,q672:30,q673:30,q674:30,q675:30,q676:30,q677:30,q678:30,q679:30,q680:30,q681:30,q682:30,q683:30,q684:30,q685:30,q686:30,q687:30,q688:30,q689:30,q690:30,q691:30,q692:30,q693:30,q694:30,q695:30,q696:30,q697:30,q698:30,q699:30,q700:30,q701:30,q702:30,q703:30,q704:30,q705:30,q706:30,q707:30,q708:30,q709:30,q710:30,q711:30,q712:30,q713:30,q714:30,q715:30,q716:30,q717:30,q718:30,q719:30,q720:30,q721:30,q722:30,q723:30,q724:30,q725:30,q726:30,q727:30,q728:30,q729:30,q730:30,q731:30,q732:30,q733:30,q734:30,q735:30,q736:30,q737:30,q738:30,q739:30,q740:30,q741:30,q742:30,q743:30,q744:30,q745:30,q746:30,q747:30,q748:30,q749:30,q750:30,q751:30,q752:30,q753:30,q754:30,q755:30,q756:30,q757:30,q758:30,q759:30,q760:30,q761:30,q762:30,q763:30,q764:30,q765:30,q766:30,q767:30,q768:30,q769:30,q770:30,q771:30,q772:30,q773:30,q774:30,q775:30,q776:30,q777:30,q778:30,q779:30,q780:30,q781:30,q782:30,q783:30,q784:30,q785:30,q786:30,q787:30,q788:30,q789:30,q790:30,q791:30,q792:30,q793:30,q794:30,q795:30,q796:30,q797:30,q798:30,q799:30,q800:30,q801:30,q802:30,q803:30,q804:30,q805:30,q806:30,q807:30,q808:30,q809:30,q810:30,q811:30,q812:30,q813:30,q814:30,q815:30,q816:30,q817:30,q818:30,q819:30,q820:30,q821:30,q822:30,q823:30,q824:30,q825:30,q826:30,q827:30,q828:30,q829:30,q830:30,q831:30,q832:30,q833:30,q834:30,q835:30,q836:30,q837:30,q838:30,q839:30,q840:30,q841:30,q842:30,q843:30,q844:30,q845:30,q846:30,q847:30,q848:30,q849:30,q850:30,q851:30,q852:30,q853:30,q854:30,q855:30,q856:30,q857:30,q858:30,q859:30,q860:30,q861:30,q862:30,q863:30,q864:30,q865:30,q866:30,q867:30,q868:30,q869:30,q870:30,q871:30,q872:30,q873:30,q874:30,q875:30,q876:30,q877:30,q878:30,q879:30,q880:30,q881:30,q882:30,q883:30,q884:30,q885:30,q886:30,q887:30,q888:30,q889:30,q890:30,q891:30,q892:30,q893:30,q894:30,q895:30,q896:30,q897:30,q898:30,q899:30,q900:30,q901:30,q902:30,q903:30,q904:30,q905:30,q906:30,q907:30,q908:30,q909:30,q910:30,q911:30,q912:30,q913:30,q914:30,q915:30,q916:30,q917:30,q918:30,q919:30,q920:30,q921:30,q922:30,q923:30,q924:30,q925:30,q926:30,q927:30,q928:30,q929:30,q930:30,q931:30,q932:30,q933:30,q934:30,q935:30,q936:30,q937:30,q938:30,q939:30,q940:30,q941:30,q942:30,q943:30,q944:30,q945:30,q946:30,q947:30,q948:30,q949:30,q950:30,q951:30,q952:30,q953:30,q954:30,q955:30,q956:30,q957:30,q958:30,q959:30,q960:30,q961:30,q962:30,q963:30,q964:30,q965:30,q966:30,q967:30,q968:30})
const QUEST_POWER=Object.freeze({q1:11000,q2:15000,q3:21000,q4:22700,q5:26000,q6:27700,q7:29400,q8:32700,q9:34400,q10:36100,q11:37800,q12:39400,q13:41100,q14:42800,q15:46100,q16:47800,q17:49500,q18:51200,q19:52900,q20:54600,q21:54600,q22:56200,q23:56200,q24:57900,q25:57900,q26:59600,q27:59600,q28:59600,q29:59600,q30:59600,q31:59600,q32:59600,q33:59600,q34:59600,q35:59600,q36:59600,q37:59600,q38:59600,q39:59600,q40:59600,q41:59600,q42:59600,q43:59600,q44:59600,q45:59600,q46:59600,q47:59600,q48:59600,q49:59600,q50:59600,q51:59600,q52:59600,q53:59600,q54:59600,q55:59600,q56:59600,q57:59600,q58:59600,q59:59600,q60:59600,q61:59600,q62:59600,q63:59600,q64:59600,q65:59600,q66:59600,q67:59600,q68:59600,q69:59600,q70:59600,q71:59600,q72:59600,q73:59600,q74:59600,q75:59600,q76:59600,q77:59600,q78:59600,q79:59600,q80:59600,q81:59600,q82:59600,q83:59600,q84:59600,q85:59600,q86:59600,q87:59600,q88:59600,q89:59600,q90:59600,q91:59600,q92:59600,q93:59600,q94:59600,q95:59600,q96:59600,q97:59600,q98:59600,q99:59600,q100:59600,q101:59600,q102:59600,q103:59600,q104:59600,q105:59600,q106:59600,q107:59600,q108:59600,q109:59600,q110:59600,q111:59600,q112:59600,q113:59600,q114:59600,q115:59600,q116:59600,q117:59600,q118:59600,q119:59600,q120:59600,q121:59600,q122:59600,q123:59600,q124:59600,q125:59600,q126:59600,q127:59600,q128:59600,q129:59600,q130:59600,q131:59600,q132:59600,q133:59600,q134:59600,q135:59600,q136:59600,q137:59600,q138:59600,q139:59600,q140:59600,q141:59600,q142:59600,q143:59600,q144:59600,q145:59600,q146:59600,q147:59600,q148:59600,q149:59600,q150:59600,q151:59600,q152:59600,q153:59600,q154:59600,q155:59600,q156:59600,q157:59600,q158:59600,q159:59600,q160:59600,q161:59600,q162:59600,q163:59600,q164:59600,q165:59600,q166:59600,q167:59600,q168:59600,q169:59600,q170:59600,q171:59600,q172:59600,q173:59600,q174:59600,q175:59600,q176:59600,q177:59600,q178:59600,q179:59600,q180:59600,q181:59600,q182:59600,q183:59600,q184:59600,q185:59600,q186:59600,q187:59600,q188:59600,q189:59600,q190:59600,q191:59600,q192:59600,q193:59600,q194:59600,q195:59600,q196:59600,q197:59600,q198:59600,q199:59600,q200:59600,q201:59600,q202:59600,q203:59600,q204:59600,q205:59600,q206:59600,q207:59600,q208:59600,q209:59600,q210:59600,q211:59600,q212:59600,q213:59600,q214:59600,q215:59600,q216:59600,q217:59600,q218:59600,q219:59600,q220:59600,q221:59600,q222:59600,q223:59600,q224:59600,q225:59600,q226:59600,q227:59600,q228:59600,q229:59600,q230:59600,q231:59600,q232:59600,q233:59600,q234:59600,q235:59600,q236:59600,q237:59600,q238:59600,q239:59600,q240:59600,q241:59600,q242:59600,q243:59600,q244:59600,q245:59600,q246:59600,q247:59600,q248:59600,q249:59600,q250:59600,q251:59600,q252:59600,q253:59600,q254:59600,q255:59600,q256:59600,q257:59600,q258:59600,q259:59600,q260:59600,q261:59600,q262:59600,q263:59600,q264:59600,q265:59600,q266:59600,q267:59600,q268:59600,q269:59600,q270:59600,q271:59600,q272:59600,q273:59600,q274:59600,q275:59600,q276:59600,q277:59600,q278:59600,q279:59600,q280:59600,q281:59600,q282:59600,q283:59600,q284:59600,q285:59600,q286:59600,q287:59600,q288:59600,q289:59600,q290:59600,q291:59600,q292:59600,q293:59600,q294:59600,q295:59600,q296:59600,q297:59600,q298:59600,q299:59600,q300:59600,q301:59600,q302:59600,q303:59600,q304:59600,q305:59600,q306:59600,q307:59600,q308:59600,q309:59600,q310:59600,q311:59600,q312:59600,q313:59600,q314:59600,q315:59600,q316:59600,q317:59600,q318:59600,q319:59600,q320:59600,q321:59600,q322:59600,q323:59600,q324:59600,q325:59600,q326:59600,q327:59600,q328:59600,q329:59600,q330:59600,q331:59600,q332:59600,q333:59600,q334:59600,q335:59600,q336:59600,q337:59600,q338:59600,q339:59600,q340:59600,q341:59600,q342:59600,q343:59600,q344:59600,q345:59600,q346:59600,q347:59600,q348:59600,q349:59600,q350:59600,q351:59600,q352:59600,q353:59600,q354:59600,q355:59600,q356:59600,q357:59600,q358:59600,q359:59600,q360:59600,q361:59600,q362:59600,q363:59600,q364:59600,q365:59600,q366:59600,q367:59600,q368:59600,q369:59600,q370:59600,q371:59600,q372:59600,q373:59600,q374:59600,q375:59600,q376:59600,q377:59600,q378:59600,q379:59600,q380:59600,q381:59600,q382:59600,q383:59600,q384:59600,q385:59600,q386:59600,q387:59600,q388:59600,q389:59600,q390:59600,q391:59600,q392:59600,q393:59600,q394:59600,q395:59600,q396:59600,q397:59600,q398:59600,q399:59600,q400:59600,q401:59600,q402:59600,q403:59600,q404:59600,q405:59600,q406:59600,q407:59600,q408:59600,q409:59600,q410:59600,q411:59600,q412:59600,q413:59600,q414:59600,q415:59600,q416:59600,q417:59600,q418:59600,q419:59600,q420:59600,q421:59600,q422:59600,q423:59600,q424:59600,q425:59600,q426:59600,q427:59600,q428:59600,q429:59600,q430:59600,q431:59600,q432:59600,q433:59600,q434:59600,q435:59600,q436:59600,q437:59600,q438:59600,q439:59600,q440:59600,q441:59600,q442:59600,q443:59600,q444:59600,q445:59600,q446:59600,q447:59600,q448:59600,q449:59600,q450:59600,q451:59600,q452:59600,q453:59600,q454:59600,q455:59600,q456:59600,q457:59600,q458:59600,q459:59600,q460:59600,q461:59600,q462:59600,q463:59600,q464:59600,q465:59600,q466:59600,q467:59600,q468:59600,q469:59600,q470:59600,q471:59600,q472:59600,q473:59600,q474:59600,q475:59600,q476:59600,q477:59600,q478:59600,q479:59600,q480:59600,q481:59600,q482:59600,q483:59600,q484:59600,q485:59600,q486:59600,q487:59600,q488:59600,q489:59600,q490:59600,q491:59600,q492:59600,q493:59600,q494:59600,q495:59600,q496:59600,q497:59600,q498:59600,q499:59600,q500:59600,q501:59600,q502:59600,q503:59600,q504:59600,q505:59600,q506:59600,q507:59600,q508:59600,q509:59600,q510:59600,q511:59600,q512:59600,q513:59600,q514:59600,q515:59600,q516:59600,q517:59600,q518:59600,q519:59600,q520:59600,q521:59600,q522:59600,q523:59600,q524:59600,q525:59600,q526:59600,q527:59600,q528:59600,q529:59600,q530:59600,q531:59600,q532:59600,q533:59600,q534:59600,q535:59600,q536:59600,q537:59600,q538:59600,q539:59600,q540:59600,q541:59600,q542:59600,q543:59600,q544:59600,q545:59600,q546:59600,q547:59600,q548:59600,q549:59600,q550:59600,q551:59600,q552:59600,q553:59600,q554:59600,q555:59600,q556:59600,q557:59600,q558:59600,q559:59600,q560:59600,q561:59600,q562:59600,q563:59600,q564:59600,q565:59600,q566:59600,q567:59600,q568:59600,q569:59600,q570:59600,q571:59600,q572:59600,q573:59600,q574:59600,q575:59600,q576:59600,q577:59600,q578:59600,q579:59600,q580:59600,q581:59600,q582:59600,q583:59600,q584:59600,q585:59600,q586:59600,q587:59600,q588:59600,q589:59600,q590:59600,q591:59600,q592:59600,q593:59600,q594:59600,q595:59600,q596:59600,q597:59600,q598:59600,q599:59600,q600:59600,q601:59600,q602:59600,q603:59600,q604:59600,q605:59600,q606:59600,q607:59600,q608:59600,q609:59600,q610:59600,q611:59600,q612:59600,q613:59600,q614:59600,q615:59600,q616:59600,q617:59600,q618:59600,q619:59600,q620:59600,q621:59600,q622:59600,q623:59600,q624:59600,q625:59600,q626:59600,q627:59600,q628:59600,q629:59600,q630:59600,q631:59600,q632:59600,q633:59600,q634:59600,q635:59600,q636:59600,q637:59600,q638:59600,q639:59600,q640:59600,q641:59600,q642:59600,q643:59600,q644:59600,q645:59600,q646:59600,q647:59600,q648:59600,q649:59600,q650:59600,q651:59600,q652:59600,q653:59600,q654:59600,q655:59600,q656:59600,q657:59600,q658:59600,q659:59600,q660:59600,q661:59600,q662:59600,q663:59600,q664:59600,q665:59600,q666:59600,q667:59600,q668:59600,q669:59600,q670:59600,q671:59600,q672:59600,q673:59600,q674:59600,q675:59600,q676:59600,q677:59600,q678:59600,q679:59600,q680:59600,q681:59600,q682:59600,q683:59600,q684:59600,q685:59600,q686:59600,q687:59600,q688:59600,q689:59600,q690:59600,q691:59600,q692:59600,q693:59600,q694:59600,q695:59600,q696:59600,q697:59600,q698:59600,q699:59600,q700:59600,q701:59600,q702:59600,q703:59600,q704:59600,q705:59600,q706:59600,q707:59600,q708:59600,q709:59600,q710:59600,q711:59600,q712:59600,q713:59600,q714:59600,q715:59600,q716:59600,q717:59600,q718:59600,q719:59600,q720:59600,q721:59600,q722:59600,q723:59600,q724:59600,q725:59600,q726:59600,q727:59600,q728:59600,q729:59600,q730:59600,q731:59600,q732:59600,q733:59600,q734:59600,q735:59600,q736:59600,q737:59600,q738:59600,q739:59600,q740:59600,q741:59600,q742:59600,q743:59600,q744:59600,q745:59600,q746:59600,q747:59600,q748:59600,q749:59600,q750:59600,q751:59600,q752:59600,q753:59600,q754:59600,q755:59600,q756:59600,q757:59600,q758:59600,q759:59600,q760:59600,q761:59600,q762:59600,q763:59600,q764:59600,q765:59600,q766:59600,q767:59600,q768:59600,q769:59600,q770:59600,q771:59600,q772:59600,q773:59600,q774:59600,q775:59600,q776:59600,q777:59600,q778:59600,q779:59600,q780:59600,q781:59600,q782:59600,q783:59600,q784:59600,q785:59600,q786:59600,q787:59600,q788:59600,q789:59600,q790:59600,q791:59600,q792:59600,q793:59600,q794:59600,q795:59600,q796:59600,q797:59600,q798:59600,q799:59600,q800:59600,q801:59600,q802:59600,q803:59600,q804:59600,q805:59600,q806:59600,q807:59600,q808:59600,q809:59600,q810:59600,q811:59600,q812:59600,q813:59600,q814:59600,q815:59600,q816:59600,q817:59600,q818:59600,q819:59600,q820:59600,q821:59600,q822:59600,q823:59600,q824:59600,q825:59600,q826:59600,q827:59600,q828:59600,q829:59600,q830:59600,q831:59600,q832:59600,q833:59600,q834:59600,q835:59600,q836:59600,q837:59600,q838:59600,q839:59600,q840:59600,q841:59600,q842:59600,q843:59600,q844:59600,q845:59600,q846:59600,q847:59600,q848:59600,q849:59600,q850:59600,q851:59600,q852:59600,q853:59600,q854:59600,q855:59600,q856:59600,q857:59600,q858:59600,q859:59600,q860:59600,q861:59600,q862:59600,q863:59600,q864:59600,q865:59600,q866:59600,q867:59600,q868:59600,q869:59600,q870:59600,q871:59600,q872:59600,q873:59600,q874:59600,q875:59600,q876:59600,q877:59600,q878:59600,q879:59600,q880:59600,q881:59600,q882:59600,q883:59600,q884:59600,q885:59600,q886:59600,q887:59600,q888:59600,q889:59600,q890:59600,q891:59600,q892:59600,q893:59600,q894:59600,q895:59600,q896:59600,q897:59600,q898:59600,q899:59600,q900:59600,q901:59600,q902:59600,q903:59600,q904:59600,q905:59600,q906:59600,q907:59600,q908:59600,q909:59600,q910:59600,q911:59600,q912:59600,q913:59600,q914:59600,q915:59600,q916:59600,q917:59600,q918:59600,q919:59600,q920:59600,q921:59600,q922:59600,q923:59600,q924:59600,q925:59600,q926:59600,q927:59600,q928:59600,q929:60000,q930:60100,q931:60200,q932:60300,q933:60400,q934:60500,q935:60600,q936:60700,q937:60800,q938:60900,q939:61000,q940:61100,q941:61200,q942:61300,q943:61400,q944:61500,q945:61600,q946:61700,q947:61800,q948:61900,q949:62000,q950:62100,q951:62200,q952:62300,q953:62400,q954:62500,q955:62600,q956:62700,q957:62800,q958:62900,q959:63000,q960:63100,q961:63200,q962:63300,q963:63400,q964:63500,q965:63600,q966:63700,q967:63800,q968:63900})
function skipClear(id,count=1){
  const q=QUESTS.find(x=>x.id===id),v=S.quests[id];
  if(!q||!v?.complete||battle)return toast('スキップはクリア済みの依頼のみ利用できます');
  if(![1,5].includes(count))return;
  const remaining=skipsRemaining();
  if(remaining===0)return toast('本日のスキップ上限です。翌日のローカル日付で再利用できます');
  // For the five-clear action, award only the actual remaining clears.
  const actual=Math.min(count,remaining),gold=farmGold(q)*actual,gems=Math.min(farmGemsBase(q)*actual,farmGemsLeftToday());
  const today=todayLocal();
  S.dailySkips={date:today,count:skipCountToday()+actual};
  S.gold+=gold;S.gems+=gems;addFarmGems(gems);S.grindRuns[id]=(S.grindRuns[id]||0)+actual;
  persist();render();
  toast(`${q.name}を${actual}回スキップ。◈ ${gold} ＋ ✧ ${gems}を獲得（本日残り${skipsRemaining()}回）`);
}
function startAutoRepeat(id){
  farmGemsGrindTotal=0;
  if(!requireValidParty())return;
  const q=QUESTS.find(x=>x.id===id);
  if(!q||!S.quests[id]?.complete)return toast('オート周回はクリア済みの依頼のみ対応しています');
  startBattle(id,{repeatLeft:3,repeatWon:0});
}
function progressQuest(){const id=S.currentQuest;if(!id)return;startInvestigation(id)}
// Ver.0.26.1.0 — team composition rules. Never normalize saved party data on load.
const PARTY_ROLE_LIMIT=2;
/* Temporary display/battle overlay; do NOT assign to S.party. */
function hiddenV0690Party(save=S){
 return Array.isArray(save?.party)&&save.party.some(id=>BYID[id]&&!heroV0690Visible(BYID[id].person,save));
}
function visibleParty(save=S){
 return hiddenV0690Party(save)?fresh().party.slice():(Array.isArray(save?.party)?save.party:[]);
}
function partyRoleCounts(ids=visibleParty()){
 const counts=Object.fromEntries(Object.keys(ROLES).map(role=>[role,0]));
 for(const id of ids){const role=unit(id)?.role;if(Object.prototype.hasOwnProperty.call(counts,role))counts[role]++;}
 return counts;
}
// 物語の都合で離脱中のヒロイン（本編の初回依頼と調査には出られない。周回・育成ダンジョンは可。カードや育成状況には触れない）
const STORY_ABSENCES=Object.freeze([
 {person:'noel',label:'行方不明中',gone:()=>!!(S.storyFlags?.q53_intro||S.quests?.q53?.complete),back:()=>!!S.quests?.q59?.complete}
]);
function storyAbsence(personId){const a=STORY_ABSENCES.find(x=>x.person===personId);return a&&a.gone()&&!a.back()?a:null;}
function absentPartyError(qid){
 const q=QUEST_BY_ID[qid];if(!q)return '';
 if(S.quests?.[qid]?.complete)return '';
 if(q.chapter===999)return '';
 for(const id of visibleParty()){const u=unit(id);if(!u)continue;const ab=storyAbsence(u.person);if(ab)return `${person(u).name}は${ab.label}のため、本編の依頼には出撃できません。編成を変更してください（周回・育成ダンジョンでは出撃できます）。`;}
 return '';
}
function teamRuleError(ids=visibleParty()){
 if(!Array.isArray(ids)||ids.length!==4||ids.some(id=>!unit(id)||!data(id)))return '所持している4人のユニットを編成してください。';
 const persons=new Set(),roles=partyRoleCounts(ids);
 for(const id of ids){const personId=unit(id).person;if(persons.has(personId))return '同じヒロインは1人までです。重複している編成枠を変更してください。';persons.add(personId);}
 for(const [role,count] of Object.entries(roles)){if(count>PARTY_ROLE_LIMIT)return `${ROLES[role].name}は2人までです。編成を変更してください。`;}
 return '';
}
function slotRuleReason(slot,id){
 if(!Number.isInteger(slot)||slot<0||slot>=4||!data(id)||!unit(id))return '所持していないユニットです';
 const chosen=unit(id),others=visibleParty().filter((_,i)=>i!==slot).map(unit).filter(Boolean);
 if(others.some(u=>u.person===chosen.person))return '同じヒロインが編成中';
 if(others.filter(u=>u.role===chosen.role).length>=PARTY_ROLE_LIMIT)return 'このロールは2人まで';
 return '';
}
function openTeamFix(){
 dialog=null;change('roster');
 // Render completes synchronously; scroll the formation section into view after the dialog closes.
 requestAnimationFrame(()=>{const team=document.getElementById('v0241-team');if(team){team.scrollIntoView({behavior:'smooth',block:'start'});team.setAttribute('tabindex','-1');team.focus({preventScroll:true});}});
}
function requireValidParty(){
 const error=teamRuleError();if(!error)return true;
 dialog={title:'出撃チームの見直しが必要です',message:error,html:'<button type="button" class="btn primary full" onclick="openTeamFix()">編成画面へ移動する →</button>'};render();return false;
}
function roleCountMarkup(){const counts=partyRoleCounts();return `<div class="v0253-role-counts" aria-label="編成中のロール人数">${Object.keys(ROLES).map(role=>`<span class="${counts[role]>PARTY_ROLE_LIMIT?'over':''}">${ROLES[role].name} ${counts[role]}/${PARTY_ROLE_LIMIT}</span>`).join('')}</div>`}
function teamPower(){return visibleParty().reduce((sum,id)=>{if(!data(id))return sum;const st=unitPower(id);return sum+Math.round(st.hp/12+st.atk*8+st.def*12)},0)}
function unitPower(id){const u=unit(id),d=data(id),r=NEW_UNIT_BASE_STATS_V0850[id]||ROLES[u.role];let stats={hp:r.hp+Math.round((d.lv-1)*r.hp*.055),atk:r.atk+(d.lv-1)*2,def:r.def+Math.floor((d.lv-1)/2),rate:r.rate};for(let i=1;i<=d.lb;i++){if(u.role==='attacker')stats.atk+=2;else if(u.role==='tank'){stats.hp+=12;stats.def+=1}else if(u.role==='healer'){stats.hp+=6;stats.atk+=1}else{stats.hp+=8;stats.atk+=1}}stats.hp*=20;stats.atk*=25;return stats}
function skillRank(id){return Math.max(0,(data(id)?.lb||0)-3)}
function roster(){
 const party=visibleParty();
 const owned=UNITS.filter(u=>data(u.id)&&visibleUnitV026(u));
 const roleChoices=[['all','すべて'],['attacker','アタッカー'],['tank','タンク'],['healer','ヒーラー'],['support','サポーター']];
 const rarityChoices=['all','R','SR','SSR','UR'];
 const rarityOrder={UR:0,SSR:1,SR:2,R:3};
 const shown=owned.filter(u=>(rosterRoleFilter==='all'||u.role===rosterRoleFilter)&&(rosterRarityFilter==='all'||u.rarity===rosterRarityFilter))
   .sort((a,b)=>{const ai=party.includes(a.id)?0:1,bi=party.includes(b.id)?0:1;return ai-bi || (rarityOrder[a.rarity]??9)-(rarityOrder[b.rarity]??9) || (data(b.id)?.lv||1)-(data(a.id)?.lv||1) || person(a).name.localeCompare(person(b).name,'ja');});
 const totalPeople=new Set(owned.map(u=>u.person)).size;
 const editing=Math.max(0,Math.min(3,rosterEditSlot));
 const roleCount=roleCountMarkup();
 const warning=teamRuleError();
 const slots=[0,1,2,3].map(i=>{
   const id=party[i],u=unit(id),d=id?data(id):null;
   const name=u?person(u).name:'空き枠';
   return `<button type="button" class="roster-vnew-slot ${rosterPickerOpen&&editing===i?'is-editing':''}" onclick="selectRosterSlot(${i})" aria-pressed="${editing===i}" aria-label="${i+1}枠目 ${esc(name)} ${u?u.rarity:'空き'} を選択">
       <span class="roster-vnew-slotnum">SLOT ${i+1} ${rosterPickerOpen&&editing===i?'<b>交代中</b>':''}</span>
       ${u?`<span class="roster-vnew-portrait"><img src="${unitCardArt(u)}" class="${unitHasScene(u)?'unit-card-scene':''}" alt="${esc(name)}のイラスト" loading="lazy">${rarityBadge(u)}</span>
       <span class="roster-vnew-name">${esc(name)} <em class="roster-vnew-rarity rarity-${u.rarity.toLowerCase()}">${u.rarity}</em></span>
       ${u&&storyAbsence(u.person)?`<span class="roster-vnew-absence">${storyAbsence(u.person).label}（本編の依頼には出撃できません）</span>`:''}
       <span class="roster-vnew-meta">Lv.${d?.lv??'—'} · ${ROLES[u.role].name}</span>`:
       '<span class="roster-vnew-empty">＋<small>仲間を選ぶ</small></span>'}
       <span class="roster-vnew-slotfoot">交代する ›</span>
     </button>`;
 }).join('');
 const cards=shown.map(u=>{
   const d=data(u.id),reason=slotRuleReason(editing,u.id),inParty=party.includes(u.id),inCurrent=party[editing]===u.id;
   return `<article class="roster-vnew-unit ${inCurrent?'is-current':''}" data-unit-id="${u.id}" data-person-id="${u.person}">
     <button type="button" class="roster-vnew-pick" onclick="assignRosterOwnedUnit('${u.id}')" ${reason?'disabled':''} title="${esc(reason||'選択中の編成枠へ入れる')}" aria-label="${esc(person(u).name)} ${u.rarity} Lv.${d.lv} ${reason?'選択不可 '+reason:'を編成枠'+(editing+1)+'へ'}">
       <span class="roster-vnew-art"><img src="${unitCardArt(u)}" class="${unitHasScene(u)?'unit-card-scene':''}" alt="" loading="lazy">${rarityBadge(u)}</span>
       <span class="roster-vnew-cardbody">
         <strong class="roster-vnew-cardname">${esc(person(u).name)}</strong>
         <span class="roster-vnew-subtitle">${esc(u.title)}</span>${storyAbsence(u.person)?`<span class="roster-vnew-absence">${storyAbsence(u.person).label}（本編の依頼には出撃できません）</span>`:''}
         <span class="roster-vnew-info"><b class="roster-vnew-rarity rarity-${u.rarity.toLowerCase()}">${u.rarity}</b><span>Lv.${d.lv}</span><span>${ROLES[u.role].name}</span></span>
         <span class="roster-vnew-action">${inCurrent?'この枠に編成中':reason?esc(reason):inParty?'他の枠から交代':'この枠に編成する'} ›</span>
       </span>
     </button><div class="roster-vnew-cardtools"><button type="button" class="roster-vnew-detail" onclick="openUnit('${u.id}')">詳細を見る</button></div>
   </article>`;
 }).join('');
 const filters=`<div class="roster-vnew-filters"><div class="roster-vnew-filterrow" role="group" aria-label="ロールで絞り込み">${roleChoices.map(([id,label])=>`<button type="button" class="roster-vnew-filter ${rosterRoleFilter===id?'active':''}" aria-pressed="${rosterRoleFilter===id}" onclick="changeRosterRoleFilter('${id}')">${label}</button>`).join('')}</div>
     <div class="roster-vnew-filterrow" role="group" aria-label="レアリティで絞り込み">${rarityChoices.map(id=>`<button type="button" class="roster-vnew-filter ${rosterRarityFilter===id?'active':''}" aria-pressed="${rosterRarityFilter===id}" onclick="changeRosterRarityFilter('${id}')">${id==='all'?'全レア':id}</button>`).join('')}</div></div>`;
 const browse=shown.map(u=>{const d=data(u.id);return `<article class="roster-vnew-unit roster-browse-unit"><button type="button" class="roster-vnew-pick" onclick="openUnit('${u.id}')" aria-label="${esc(person(u).name)} ${u.rarity} の詳細"><span class="roster-vnew-art"><img src="${unitCardArt(u)}" class="${unitHasScene(u)?'unit-card-scene':''}" alt="" loading="lazy">${rarityBadge(u)}</span><span class="roster-vnew-cardbody"><strong class="roster-vnew-cardname">${esc(person(u).name)}</strong><span class="roster-vnew-subtitle">${esc(u.title)}</span>${storyAbsence(u.person)?`<span class="roster-vnew-absence">${storyAbsence(u.person).label}（本編の依頼には出撃できません）</span>`:''}<span class="roster-vnew-info"><b class="roster-vnew-rarity rarity-${u.rarity.toLowerCase()}">${u.rarity}</b><span>Lv.${d.lv}</span><span>${ROLES[u.role].name}</span></span>${party.includes(u.id)?'<span class="roster-vnew-action">出撃チームに編成中</span>':''}</span></button><div class="roster-vnew-cardtools"><button type="button" class="roster-vnew-detail" onclick="openUnit('${u.id}')">詳細を見る</button></div></article>`;}).join('');
 const picker=rosterPickerOpen?`<div class="roster-picker-backdrop" onclick="if(event.target===this)closeRosterPicker()"><section class="roster-picker card" role="dialog" aria-modal="true" aria-label="SLOT ${editing+1}に入れる仲間を選ぶ">
     <div class="roster-picker-head"><div><small>SLOT ${editing+1}</small><h3>入れる仲間を選ぶ</h3></div><button type="button" class="btn outline roster-picker-close" onclick="closeRosterPicker()">閉じる ✕</button></div>
     ${filters}
     <div class="roster-vnew-grid roster-picker-grid">${cards}</div>
     ${shown.length?'':'<p class="notice">この条件で所持しているユニットはありません。絞り込みを変更してください。</p>'}
   </section></div>`:'';
 return `${heading('FORMATION / OWNED UNITS','出撃編成','枠の「交代する」を押すと、入れる仲間を選べます。経験値は出撃した4人だけに入ります。ガチャで迎えた仲間は、編成に入れて出撃すると育ちます。')}
   <nav class="roster-tabs" aria-label="編成と育成の切り替え"><button type="button" class="roster-tab is-active" aria-current="page">編成</button><button type="button" class="roster-tab" onclick="change('training')">育成</button></nav>
   <section class="roster-vnew-team card" id="v0241-team" aria-label="出撃チーム">
     <div class="roster-vnew-head"><div><small>YOUR TEAM</small><h3>出撃チーム <span>${party.filter(id=>!!data(id)).length} / 4</span></h3></div><strong>編成戦力 ${teamPower().toLocaleString()}</strong></div>
     <p class="roster-vnew-rules">同じヒロインは1人まで・同じロールは2人まで</p>
     ${roleCount}
     ${warning?`<p class="v0253-team-warning" role="status">${esc(warning)}<br>枠の「交代する」から編成を変更してください。</p>`:''}
     <div class="roster-vnew-slots">${slots}</div>
     <p class="roster-vnew-hint">枠の「交代する」を押すと、所持ユニットから選べます</p>
   </section>
   <section class="roster-vnew-owned roster-collection ${rosterCollectionOpen?'is-open':''}" id="v0241-list" aria-label="所持ユニット一覧">
     <button type="button" class="roster-collection-toggle" onclick="toggleRosterCollection()" aria-expanded="${rosterCollectionOpen}"><span><small>YOUR COLLECTION</small><b>所持ユニット一覧</b><em>${owned.length}体 / ${totalPeople}人</em></span><i>${rosterCollectionOpen?'閉じる ▲':'開く ▼'}</i></button>
     ${rosterCollectionOpen?`${filters}<p class="roster-vnew-listcount">表示 ${shown.length} / 所持 ${owned.length}体</p><div class="roster-vnew-grid">${browse}</div>${shown.length?'':'<p class="notice">この条件で所持しているユニットはありません。</p>'}`:''}
   </section>${picker}`;
}
function chooseSlot(i){
 const options=UNITS.filter(u=>visibleUnitV026(u)&&data(u.id));
 const visible=onePortraitPerPerson(options);
 dialog={title:`編成枠 ${i+1} — 仲間を選ぶ`,message:'画像は人物ごとに1枚。バージョンごとの役割と育成は別々です。',html:`<div class="slot-choice-grid">${visible.map(u=>{
 if(COMPACT_PEOPLE.has(u.person)){
 const group=options.filter(x=>x.person===u.person);
 return `<div class="slot-person-group" data-person="${u.person}"><img class="slot-person-main-image" src="${characterPortrait(u.person)}" alt="${person(u).name}の代表イラスト"><strong>${person(u).name}</strong><div class="slot-person-versions">${group.map(x=>{const reason=slotRuleReason(i,x.id);return `<button type="button" ${reason?'disabled':''} title="${esc(reason)}" onclick="setSlot(${i},'${x.id}')">${x.rarity} · ${esc(x.title)} · ${ROLES[x.role].name}${reason?`（${esc(reason)}）`:''}</button>`}).join('')}</div></div>`;
 }
 const reason=slotRuleReason(i,u.id);
 return `<button type="button" class="slot-choice" ${reason?'disabled':''} title="${esc(reason)}" onclick="setSlot(${i},'${u.id}')"><img src="${rarityCharacterPortrait(u)}" alt=""><strong>${person(u).name}</strong><span>${ROLES[u.role].name}${isConcept(u.person)?'（仮）':''}</span>${reason?`<small>${esc(reason)}</small>`:''}</button>`;
 }).join('')}</div><button class="btn outline full" onclick="setSlot(${i},'')">この枠を空ける</button>`};render();
}
function setSlot(i,id){if(hiddenV0690Party())return toast('一時非表示中の編成を保存したままにするため公開再開後に変更できます');if(!Number.isInteger(i)||i<0||i>=4)return;if(id){const reason=slotRuleReason(i,id);if(reason)return toast(reason);}S.party[i]=id;S.party=S.party.filter(Boolean);persist();dialog=null;render()}
function openUnit(id){if(!visibleUnitV026(unit(id)))return;S.selected=id;persist();view='unit';render();window.scrollTo(0,0)}
// Dedicated training menu. These filters and selection are UI-only; no save fields are added.
let trainingSelectedUnit='',trainingRoleFilter='all',trainingRarityFilter='all';
function openTrainingFor(id){
 const u=unit(id);
 if(!u||!data(id)||!visibleUnitV026(u))return toast('未所持のユニットは育成できません');
 trainingSelectedUnit=id;
 change('training');
}
function selectTrainingUnit(id){
 const u=unit(id);
 if(!u||!data(id)||!visibleUnitV026(u))return toast('未所持のユニットは選べません');
 trainingSelectedUnit=id;render();
}
function trainingSetFilter(kind,value){
 if(kind==='role'&&['all','attacker','tank','healer','support'].includes(value))trainingRoleFilter=value;
 else if(kind==='rarity'&&['all','R','SR','SSR','UR'].includes(value))trainingRarityFilter=value;
 else return;
 render();
}
function trainingPage(){
 const owned=UNITS.filter(u=>visibleUnitV026(u)&&!!data(u.id));
 const order={UR:0,SSR:1,SR:2,R:3};
 owned.sort((a,b)=>(order[a.rarity]??4)-(order[b.rarity]??4)||((data(b.id)?.lv||0)-(data(a.id)?.lv||0))||person(a).name.localeCompare(person(b).name,'ja'));
 const selected=owned.find(u=>u.id===trainingSelectedUnit)||owned.find(u=>u.id===S.selected)||owned.find(u=>S.party.includes(u.id))||owned[0];
 const roles=[['all','すべて'],['attacker','アタッカー'],['tank','タンク'],['healer','ヒーラー'],['support','サポーター']];
 const rarities=['all','R','SR','SSR','UR'];
 const filt=(kind,rows,current)=>rows.map(([key,text])=>`<button type="button" class="train-filter ${current===key?'active':''}" aria-pressed="${current===key}" onclick="trainingSetFilter('${kind}','${key}')">${text}</button>`).join('');
 const shown=owned.filter(u=>(trainingRoleFilter==='all'||u.role===trainingRoleFilter)&&(trainingRarityFilter==='all'||u.rarity===trainingRarityFilter));
 const cards=shown.map(u=>{const d=data(u.id);return `<button type="button" class="train-unit ${u.id===selected?.id?'active':''}" aria-pressed="${u.id===selected?.id}" onclick="openUnit('${u.id}')"><span class="train-unit-art"><img src="${unitCardArt(u)}" class="${unitHasScene(u)?'unit-card-scene':''}" loading="lazy" alt="">${rarityBadge(u)}</span><span class="train-unit-label"><b>${esc(person(u).name)}</b><span><em class="roster-vnew-rarity rarity-${u.rarity.toLowerCase()}">${u.rarity}</em> Lv.${d.lv} · ${ROLES[u.role].name}</span><small>${esc(u.title)}</small></span></button>`}).join('');
 const title=heading('UNIT TRAINING / GROWTH','仲間の育成','所持ユニットを選び、育成内容・消費コイン・スキルを確認できます。経験値は出撃した4人だけに入るので、育てたい仲間は編成に入れて出撃させましょう（ここでは育成コインでもレベルを上げられます）。');
 if(!selected)return `${title}<div class="train-page-links"><nav class="roster-tabs" aria-label="編成と育成の切り替え"><button type="button" class="roster-tab" onclick="change('roster')">編成</button><button type="button" class="roster-tab is-active" aria-current="page">育成</button></nav></div><div class="card pad">所持しているユニットがありません。募集で仲間を迎えると育成できます。</div>`;
 return `${title}
 <div class="train-page-links"><nav class="roster-tabs" aria-label="編成と育成の切り替え"><button type="button" class="roster-tab" onclick="change('roster')">編成</button><button type="button" class="roster-tab is-active" aria-current="page">育成</button></nav><span>育成用コイン <b>◈ ${S.gold.toLocaleString()}</b></span></div>
 <section class="train-collection" aria-label="所持ユニットから育成対象を選択"><div class="train-section-head"><h3>育成するユニットを選ぶ</h3><span>所持 ${owned.length}体</span></div>
  <div class="train-filterbar" role="group" aria-label="ロールで絞り込む">${filt('role',roles,trainingRoleFilter)}</div>
  <div class="train-filterbar" role="group" aria-label="レアリティで絞り込む">${filt('rarity',rarities.map(x=>[x,x==='all'?'すべて':x]),trainingRarityFilter)}</div>
  <p class="train-result-count">表示 ${shown.length} / ${owned.length}体　※未所持ユニットは表示しません・タップでキャラ詳細（育成）へ</p>
  ${shown.length?`<div class="train-owned-grid">${cards}</div>`:'<p class="notice">この条件で育成できる所持ユニットはありません。</p>'}
 </section>`;
}
function unitDetail(){
 const u=(heroV0690Visible(unit(S.selected)?.person,S)?unit(S.selected):UNITS.find(x=>heroV0690Visible(x.person,S)&&data(x.id)))||UNITS[0],d=data(u.id),p=person(u),s=d?unitPower(u.id):(NEW_UNIT_BASE_STATS_V0850[u.id]||ROLES[u.role]),rank=d?skillRank(u.id):0;
 const temp=isConcept(u.person);
 const status=d?`所持中 · Lv.${d.lv}`:'未所持';
 const lv=d?.lv||1, nextCost=lv*ECONOMY.LEVEL_COST_PER_LV;
 const levelCostMissing=d&&lv<levelCapFor(d)?Math.max(0,nextCost-S.gold):0;
 const nextLevelText=!d?'仲間を迎えると育成できます':lv>=levelCapFor(d)?'レベル上限に到達':levelCostMissing?`コインが ◈ ${levelCostMissing.toLocaleString()} 不足`:`次の育成費用 ◈ ${nextCost.toLocaleString()}`;
 const lbText=!d?'未所持':d.lb>=7?'限界突破 MAX':d.copies>0?'限界突破できます':`重複ユニットが必要（所持 ${d.copies}）`;
  const trainNextLv=d?Math.min(levelCapFor(d),affordableLevel(d.lv,S.gold,levelCapFor(d))):lv, trainBatchCost=d?totalLevelCost(d.lv,trainNextLv,levelCapFor(d)):0, trainLvPossible=!!d&&d.lv<levelCapFor(d)&&S.gold>=nextCost, trainLbPossible=!!d&&d.lb<7&&d.copies>0, trainLevelStatus=!d?'':d.lv>=levelCapFor(d)?'レベルMAX':trainLvPossible?'レベルアップ可能':'コイン不足', trainUnlockStatus=!d?'':d.lb>=7?'限界突破MAX':d.copies>0?'限界突破可能':'重複ユニットが必要';
 return `${heading('CHARACTER ARCHIVE / PROFILE','キャラクター詳細','立ち絵・能力の確認と育成ができます。')}<nav class="v0241-detail-nav" aria-label="キャラ画面内の案内"><button type="button" class="btn outline" onclick="change('roster')">‹ キャラ一覧へ</button><a class="v0241-shortcut" href="#v0241-skills">スキルへ ↓</a></nav>
 <section class="v675-profile" aria-label="${esc(p.name)}のキャラクター詳細">
  <div class="v675-portrait-stage ${unitHasScene(u)?'unit-full-illustration':''} ${NEW_VISUAL_LABELS[u.person]?'new-candidate-portrait':''}">
   ${urDetailMedia(u)}
   ${rarityBadge(u,'detail')}
   <span class="v675-portrait-label">YOIBOSHI · CHARACTER FILE</span>
   <span class="v675-portrait-role">${ROLES[u.role].name}${temp?'（仮）':''}</span>
  </div>
  <div class="v675-profile-body">
   <div class="v675-overline"><span class="v675-rarity v675-${u.rarity.toLowerCase()}">${u.rarity}</span><span>${status}${temp?' · 設定暫定':''}</span></div>
   <h2>${esc(p.name)}</h2><p class="v675-version-title">${esc(u.title)}</p>
   <p class="v675-intro">${esc(p.intro)}</p>${tomoshibiMarkup(u.person)}${NEW_VISUAL_LABELS[u.person]?`<div class="new-candidate-pose-switch"><button type="button" class="btn ${candidatePreviewPose==='standing'?'primary':'outline'}" onclick="candidatePoseChange('standing')">${Number(u.person.slice(7))>=28?'採用立ち絵':'棒立ち'}</button>${ART_V2.full_body_dynamic?.[u.person]?`<button type="button" class="btn ${candidatePreviewPose==='dynamic'?'primary':'outline'}" onclick="candidatePoseChange('dynamic')">動きあり</button>`:''}${ART_V2.full_body_mask?.[u.person]?`<button type="button" class="btn ${candidatePreviewPose==='mask'?'primary':'outline'}" onclick="candidatePoseChange('mask')">マスクあり旧版</button>`:''}</div>`:''}
   <div class="v675-statgrid" aria-label="基礎能力">
     <div><span>HP</span><strong>${s.hp}</strong></div>
     <div><span>攻撃</span><strong>${s.atk}</strong></div>
     <div><span>防御</span><strong>${s.def}</strong></div>
   </div>
   <div class="v675-growth"><span>親密度 <b>${d?.aff||0}</b></span><span>限界突破 <b>${d?.lb||0} / 7</b></span></div>
   <section class="v0241-training-hub" id="v0241-training" aria-label="育成状況と費用" aria-live="polite"><div class="v0241-training-head"><span class="v675-eyebrow">UNIT GROWTH</span><span class="v0241-train-state">${!d?'未所持':lv>=levelCapFor(d)?'Lv.MAX':levelCostMissing?'コイン不足':'レベルアップ可能'}</span></div><div class="v0241-level-line"><strong>Lv.${d?lv:'—'}</strong><span> / ${d?levelCapFor(d):30}</span></div><div class="v0241-level-meter" role="progressbar" aria-label="レベル進行度" aria-valuemin="0" aria-valuemax="${d?levelCapFor(d):30}" aria-valuenow="${d?lv:0}"><i style="width:${d?Math.max(0,Math.min(100,lv/levelCapFor(d)*100)):0}%"></i></div><div class="v0241-training-notes"><p><span>次のレベル</span><strong>${nextLevelText}</strong></p><p><span>限界突破</span><strong>${lbText}</strong></p><p><span>手持ちコイン</span><strong>◈ ${S.gold.toLocaleString()}</strong></p></div>${d?`<div class="train-action-row"><div><b>レベルアップ</b><small>${trainLevelStatus} · 次の費用 ◈ ${d.lv>=levelCapFor(d)?0:nextCost.toLocaleString()}</small></div><button type="button" class="btn primary" onclick="levelUp('${u.id}')" ${trainLvPossible?'':'disabled'}>Lv +1</button></div><div class="train-action-row"><div><b>一括育成</b><small>${trainNextLv>d.lv?`Lv.${d.lv} → ${trainNextLv} · ◈ ${trainBatchCost.toLocaleString()}`:d.lv>=levelCapFor(d)?'レベル上限に到達':'コイン不足'}</small></div><button type="button" class="btn primary" onclick="levelMax('${u.id}')" ${trainNextLv>d.lv?'':'disabled'}>まとめて育成</button></div><div class="train-action-row"><div><b>限界突破 ${d.lb} / 7</b><small>${trainUnlockStatus} · 重複所持 ${d.copies}</small></div><button type="button" class="btn rose" onclick="limitBreak('${u.id}')" ${trainLbPossible?'':'disabled'}>限界突破</button></div><p class="train-explain">最大Lv.30。限界突破1回ごとに上限が5上がります（最大7回・Lv.65）。4回目からはスキルも強くなります。</p>`:''}</section>
   <div class="v675-profile-actions"><button class="btn outline" onclick="change('roster')">編成に戻る</button></div>
  </div>
 </section>
 <section class="v675-skills card pad" id="v0241-skills" aria-label="キャラクタースキル"><div class="v675-section-heading"><div><span class="v675-eyebrow">BATTLE SKILLS</span><h3>戦闘スキル</h3></div><span class="chip">2つの独立スキル</span></div>
 <div class="v675-skill-grid">${u.s.map((name,i)=>`<article class="v675-skill"><span class="v675-skill-glyph">${i===0?'✧':'✦'}</span><div><span class="v675-skill-number">SKILL 0${i+1}</span><h4>${esc(name)}</h4><p>手動発動 · 独立クールタイム ${i===0?'9':'14'}秒</p><p class="v016-skill-effect">${esc(skillDescription(u,i,rank))}</p><small>スキル強化 ${d?rank:0}/4 · 4〜7凸で強化</small></div></article>`).join('')}</div></section>
 <section class="card pad v016-passive-card"><h3>特性（常時発動）</h3><p><b>${esc(unitPassive(u).name)}</b>：${esc(passiveDescription(u))}</p></section>
 <p class="notice v675-notice">同じキャラでも、カードごとにレベルと育成は別々です。</p>`;
}
function levelCapFor(d){return 30+5*((d&&d.lb)||0)}
function levelUp(id){const d=data(id);if(!d||d.lv>=levelCapFor(d))return toast('レベル上限です');const cost=d.lv*ECONOMY.LEVEL_COST_PER_LV;if(S.gold<cost)return toast('育成用コインが不足しています');S.gold-=cost;d.lv++;persist();render();toast('レベルが上がりました')}
function totalLevelCost(from,to,cap){
  cap=cap||30;from=Math.max(1,Math.min(cap,Math.floor(from)));to=Math.max(from,Math.min(cap,Math.floor(to)));
  return (from+to-1)*(to-from)*ECONOMY.LEVEL_COST_PER_LV/2;
}
function affordableLevel(level,gold,cap){
  cap=cap||30;let next=Math.max(1,Math.min(cap,Math.floor(level))),remaining=Math.max(0,gold);
  while(next<cap&&remaining>=next*ECONOMY.LEVEL_COST_PER_LV){remaining-=next*ECONOMY.LEVEL_COST_PER_LV;next++}
  return next;
}
function levelMax(id){
  const d=data(id);if(!d||d.lv>=levelCapFor(d))return toast('レベル上限です');
  const before=d.lv,to=affordableLevel(before,S.gold,levelCapFor(d)),cost=totalLevelCost(before,to,levelCapFor(d));
  if(to===before)return toast('育成用コインが不足しています');
  S.gold-=cost;d.lv=to;persist();render();toast(`Lv.${before} → Lv.${to} に一括育成（◈ ${cost}）`);
}
function limitBreak(id){const d=data(id);if(!d||d.lb>=7||d.copies<=0)return;d.copies--;d.lb++;persist();render();toast(`${d.lb}回目の限界突破！${d.lb>=4?' スキル強化解放！':''}`)}
// Ver.1.09.3.8: ガチャで同じユニットを引いたら、その場で自動合成して上限レベルを上げる。
// lb が最大(7)のときだけ従来どおり copies として残す（上限はもう上がらない）。
function applyGachaDuplicate(id){const d=data(id);if(!d)return {id,isCopy:true};const lbB=d.lb||0,capB=levelCapFor(d);if(lbB<7){d.lb=lbB+1;return {id,isCopy:true,capUp:true,lbBefore:lbB,lbAfter:d.lb,capBefore:capB,capAfter:levelCapFor(d)}}d.copies=(d.copies||0)+1;return {id,isCopy:true,capMax:true,lbBefore:lbB,lbAfter:lbB,capBefore:capB,capAfter:capB}}
function revertGachaDuplicate(result){const d=data(result&&result.id);if(!d)return;if(result.capUp)d.lb=Math.max(0,(d.lb||0)-1);else if(result.isCopy)d.copies=Math.max(0,(d.copies||0)-1)}
function summonHero(){
 const mode=gachaMode==='new19'?'new19':gachaMode!=='normal'&&pickupActive(gachaMode)?gachaMode:'normal';
 const label=mode==='normal'?'通常募集':mode==='new19'?'新ヒロイン19人募集':'期間限定ピックアップ';
 const rates=mode==='new19'?NEW19_RATE:RATE;
 return `<section class="recruit-stage gacha-v030-stage" aria-label="星灯募集ステージ" style="background-image:linear-gradient(rgba(14,20,40,.42),rgba(14,20,40,.78)),url('assets/UNIT_ART/momoka_sky.webp');background-size:cover;background-position:center 18%"><div class="gacha-v030-stage-top"><span class="mini-overline">YOIBOSHI · STELLAR RECRUIT</span><span class="gacha-v030-mode">${label}</span></div><div class="recruit-sigil" aria-hidden="true">✦</div><h2>星々の導き、仲間との出会い</h2><p>星灯の光で新しい仲間と出会おう。</p><div class="recruit-balance">所持 星晶石 ✧ <b>${S.gems.toLocaleString()}</b></div><div class="recruit-actions"><button class="btn summon-one" onclick="pull(1)">✧ 1回募集<small>星晶石 ${GACHA_CONFIG.ONE_COST.toLocaleString()}</small></button><button class="btn summon-ten" onclick="pull(10)">✦ 10回募集<small>星晶石 ${GACHA_CONFIG.TEN_COST.toLocaleString()}</small></button></div></section>`;
}

function ticketSelectMarkup(){
 const options=ticketEligibleUnits();
 return `<section class="ticket-select card pad" aria-label="初回限定ヒロイン選択チケット"><h3>✦ 初回限定・ヒロイン選択チケット <small>残り ${S.heroSelectTickets||0}枚</small></h3><p>出会ったヒロインのSSRカードを1つ選んで迎えられます。すでに持っているカードは、重ねて迎えます。受け取った後は交流できます。</p>${S.heroSelectTickets&&options.length?`<div class="ticket-choice-grid">${options.map(u=>`<button class="ticket-choice" onclick="grantTicketHero('${u.id}')"><img src="${unitIcon(u)}" alt=""><b>${esc(PEOPLE[u.person].name)}</b><small>${u.rarity} · ${esc(u.title)}</small></button>`).join('')}</div>`:S.heroSelectTickets?'<p>現時点では選べるSSRカードがありません。出会いイベントや募集を確認してください。</p>':'<p>選択チケットは使用済みです。</p>'}</section>`
}
function pickupMarkup(){
 const active=['shinonome','oldcafe','station','school_new','seaside','lighthouse','tsubaki','erika','kaname','kaede','chapter3_port','chapter4_city'].filter(group=>pickupActive(group));
 const chosen=gachaMode==='new19'?'new19':gachaMode!=='normal'&&pickupActive(gachaMode)?gachaMode:'normal';
 const labels={shinonome:'東雲商店街',oldcafe:'旧喫茶街',station:'東雲駅前',school_new:'旧校舎・相談室',seaside:'臨海公園',lighthouse:'旧灯台',tsubaki:'神楽坂 椿',erika:'城ヶ崎 エリカ',kaname:'紫藤 カナメ',kaede:'神楽坂 楓',chapter3_port:'第3章・港',chapter4_city:'第4章・点灯式',new19:'新ヒロイン19人（仮）'};
 return `<section class="gacha-v030-mode-picker" aria-label="募集バナーの選択"><div class="gacha-v030-picker-heading"><b>募集バナー</b><small>出会い済みの対象のみ表示</small></div><div class="gacha-v030-mode-scroll"><button class="gacha-v030-choice ${chosen==='normal'?'selected':''}" aria-pressed="${chosen==='normal'}" onclick="setGachaMode('normal')">通常募集</button>${NEW_HERO_IDS_V0500.some(id=>isV0500Revealed(id))?`<button class="gacha-v030-choice ${chosen==='new19'?'selected':''}" aria-pressed="${chosen==='new19'}" onclick="setGachaMode('new19')">新ヒロイン19人 <small>仮配分</small></button>`:''}${active.map(group=>`<button class="gacha-v030-choice ${chosen===group?'selected':''}" aria-pressed="${chosen===group}" onclick="setGachaMode('${group}')">${labels[group]} <small>残り${PICKUP_DAYS-(S.love.day-S.pickupStartDay[group])}日</small></button>`).join('')}</div>${chosen==='normal'?'':`<p class="gacha-v030-pickup-info">${chosen==='new19'?'新しく出会ったヒロインの募集です。':labels[chosen]+'で出会った仲間が出やすくなっています（SSRなどが出る確率は通常と同じです）。'}</p>`}</section>`;
}
function shareGame(){
 const url='https://rin3939kagamine-a11y.github.io/yoiboshi/';
 const text='宵星の契約者 RE:START｜街の小さな相談室が舞台の、育成・バトル物語。';
 if(navigator.share){navigator.share({title:'宵星の契約者 | RE:START',text,url}).catch(()=>{});}
 else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text+' '+url).then(()=>toast('リンクをコピーしました')).catch(()=>toast('コピーできませんでした'));}
 else toast('このブラウザでは共有が使えません');
}
function homeScreenCard(){return `<section class="card pad" aria-label="ホーム画面に追加"><h3>ホーム画面に追加</h3><p class="desc">ホーム画面に追加すると、アプリのように開けて、続きからすぐ遊べます。</p><p class="desc">iPhone：ブラウザの共有ボタンから「ホーム画面に追加」<br>Android：ブラウザのメニューから「ホーム画面に追加」または「アプリをインストール」</p><button type="button" class="btn outline" onclick="shareGame()">このゲームを共有する</button></section>`}
function unseenPeopleMarkup(pool){
 const fullPool=gachaMode==='new19'?NEW19_GACHA_POOL:NORMAL_GACHA_POOL;
 const avail=new Set(pool.map(u=>u.person));
 const seen=new Set();const unseen=[];
 for(const u of fullPool){if(HIDDEN_PERSONS_V109310.has(u.person))continue;if(avail.has(u.person)||seen.has(u.person))continue;if(typeof STORY_UNAPPEARED_149!=='undefined'&&STORY_UNAPPEARED_149.has(u.person))continue;seen.add(u.person);unseen.push(u.person);}
 if(!unseen.length)return '';
 const tiles=unseen.slice(0,12).map(pid=>`<div class="gacha-v030-unit-item unseen"><img loading="lazy" src="${characterIcon(pid)}" alt=""><span><b>？？？</b><small>まだ見ぬ人</small></span><em>？</em></div>`).join('');
 return `<section class="gacha-v030-rarity-block"><h4>まだ見ぬ人 <small>${unseen.length}人</small></h4><p class="gacha-v030-small-note">物語を進めると、この募集で出会える人が増えていきます。</p><div class="gacha-v030-unit-grid">${tiles}</div></section>`;
}
function recruitmentLineupMarkup(){
 const pool=availableNormalPool();
 const rarities=gachaMode==='new19'?['UR','SSR','R']:['UR','SSR','SR','R'];
 return `<details class="recruit-directory gacha-v030-directory"><summary>募集可能ユニット <small>${pool.length}体・タップして確認</small></summary><div class="directory-content"><p class="gacha-v030-small-note">現在のストーリー進行で、選択中の募集枠から排出されるユニットです。</p>${rarities.map(rarity=>{const group=pool.filter(u=>u.rarity===rarity);return group.length?`<section class="gacha-v030-rarity-block"><h4>${rarity} <small>${group.length}体</small></h4><div class="gacha-v030-unit-grid">${group.map(u=>`<div class="gacha-v030-unit-item"><img loading="lazy" src="${unitIcon(u)||unitCardArt(u)}" alt=""><span><b>${esc(person(u).name)}</b><small>${esc(u.title)}</small></span><em>${u.rarity}</em></div>`).join('')}</div></section>`:''}).join('')}${unseenPeopleMarkup(pool)}</div></details>`;
}
function recruitmentDetailsMarkup(){
 const rates=gachaMode==='new19'?NEW19_RATE:RATE;
 const rarities=gachaMode==='new19'?RARITIES.filter(r=>r!=='SR'):RARITIES;
 return `<details class="recruit-directory gacha-v030-directory"><summary>提供割合・募集ルール <small>確率・天井を確認</small></summary><div class="directory-content"><div class="gacha-v030-rate-grid">${rarities.map(r=>`<div><strong>${r}</strong><b>${rates[r]}%</b></div>`).join('')}</div><p class="gacha-v030-small-note">同じレアリティ内から対象ユニットを抽選します。${gachaMode==='new19'?'':'SR以上は'+GACHA_CONFIG.SR_GUARANTEE_EVERY+'回以内に確定。'}${gachaMode==='new19'?'新ヒロイン募集はR84.999%・SSR15%・UR0.001%です。':'通常募集にはRも含まれます。'}課金・購入機能はありません。</p></div></details>`;
}

function nagiTrialBanner(){return S.quests.q6?.complete?`<div class="gachahero nagi-banner"><img src="${characterPortrait('nagi')}" alt="白峰 凪"><div class="words"><span class="chip pink">新キャラ登場・試遊版</span><h2>白峰 凪 ／ 紅の境界</h2><p>寡黙な外部協力者が、新たに募集ラインナップへ。<br>初回限定のお試し募集で、すぐに編成・交流を体験できます。</p><button class="btn nagi-trial" ${S.nagiTrial?'disabled':''} onclick="trialNagiRecruit()">${S.nagiTrial?'お試し募集済み':'凪の無料お試し募集（1回限り）'}</button></div></div>`:''}
function introPullBanner(){if(!(S.onboarding&&S.onboarding.enabled&&!S.onboarding.introPull))return '';return `<div class="section intro-pull"><h3>初めての募集</h3><p>透子さんのメモ：星灯は、出会った人の灯火を覚えています。まずは<strong>選択チケット</strong>（育成画面のアイテム欄から使えます）で1人選んで迎えてから、下のボタンで<strong>10連募集</strong>を1回引いて、力を貸してくれる人を呼んでみましょう。</p></div>`}
function gacha(){
 return `${heading('RECRUITMENT / GACHA','キャラクター募集','')}${introPullBanner()}${summonHero()}<div class="gacha-v030-tools" aria-label="募集の詳細メニュー">${recruitmentDetailsMarkup()}${recruitmentLineupMarkup()}</div>`;
}

function previewRecruit(id){
 const u=BYID[id];if(!u||!VISUAL_CANDIDATES.some(v=>v.id===id))return;
 if(!S.visualCandidateTrials||typeof S.visualCandidateTrials!=='object')S.visualCandidateTrials={};
 if(S.visualCandidateTrials[id]||data(id))return toast('この候補はすでに加入済みです');
 S.visualCandidateTrials[id]=true;
 S.owned[id]={lv:1,aff:isHero(unit(id)?.person)?heroAff(unit(id).person):0,lb:0,copies:0};
 S.selected=id;drawResults=[{id,isCopy:false}];S.pulls++;
 persist();render();toast(person(u).name+'が試遊用の仲間として加入しました');
}
function candidatePoseChange(mode){if(!['standing','dynamic','mask'].includes(mode))return;candidatePreviewPose=mode;render()}
function candidateShowcase(){
 const candidateLooks=['茶色ニット','ピースサイン','白チャイナ服','ベレー帽とコート','レースのメイド服','青と金の衣装','紫色の毛先','オフィススタイル','イルミネーション','カメラと緑の衣装'];
 return `<section class="visual-showcase" aria-label="ビジュアル候補${VISUAL_CANDIDATES.length}人">
 <div class="section"><h3>ビジュアル候補${VISUAL_CANDIDATES.length}人 ／ イラスト先行枠</h3></div>
 <p class="notice">登録キャラクターのうち、東雲商店街4人・旧喫茶街4人・東雲駅前6人を除いたイラスト先行枠です。候補29は背景透過済みです。未設定の候補は通常ガチャの対象外で、無料で試遊加入できます。恋愛対象は全${HERO_IDS.filter(id=>heroV0690Visible(id,S)).length}人です。</p>
 <div class="new-candidate-pose-switch" role="group" aria-label="立ち絵ポーズ切り替え"><button type="button" class="btn ${candidatePreviewPose==='standing'?'primary':'outline'}" onclick="candidatePoseChange('standing')">棒立ち</button><button type="button" class="btn ${candidatePreviewPose==='dynamic'?'primary':'outline'}" onclick="candidatePoseChange('dynamic')">動きあり</button><small>動きありは候補11〜27のうち対応画像がある人物のみです。今回の候補28〜36は採用静止画です</small></div>
 <div class="visual-cards">${VISUAL_CANDIDATES.map((u,i)=>{const p=person(u),has=!!data(u.id),newLabel=NEW_VISUAL_LABELS[u.person],desc=newLabel||candidateLooks[i]||'外見仮登録',poseArt=newLabel?candidateDisplayArt(u.person):characterPortrait(u.person);return `<article class="visual-card"><img src="${poseArt}" alt="${esc(p.name)}の採用キャラクター画像" loading="${newLabel?'eager':'lazy'}"><div class="visual-info"><b>${esc(p.name)}</b><span>${esc(desc)}</span><small>設定・能力は試遊用の仮登録</small><button type="button" class="btn mini full" ${has?'disabled':''} onclick="previewRecruit('${u.id}')">${has?'試遊加入済み':'無料で試遊加入'}</button><button type="button" class="btn mini full" onclick="openUnit('${u.id}')">立ち絵・詳細を見る</button></div></article>`}).join('')}</div></section>`;
}
function trialNagiRecruit(){
  if(!S.quests.q6?.complete)return toast('物語を進めると募集が解放されます');
  if(S.nagiTrial)return toast('お試し募集は完了しています');
  // Provisional, non-monetized onboarding gacha only. One new version, no rerolls.
  S.nagiTrial=true;
  const id=R2SR('nagi_dusk'),d=data(id);
  if(d){drawResults=[applyGachaDuplicate(id)]}else{S.owned[id]={lv:newCardJoinLv(),aff:isHero(unit(id)?.person)?heroAff(unit(id).person):0,lb:0,copies:0};drawResults=[{id,isCopy:false}]}
  S.selected=id;S.pulls++;persist();render();toast('新しい仲間・白峰 凪が加入しました');
}
function trialReinaRecruit(){
 if(S.reinaTrial)return toast('玲奈のお試し募集は完了しています');
 S.reinaTrial=true;
 const id=R2SR('reina_daily'),d=data(id);
 if(d){drawResults=[applyGachaDuplicate(id)]}
 else{S.owned[id]={lv:newCardJoinLv(),aff:isHero(unit(id)?.person)?heroAff(unit(id).person):0,lb:0,copies:0};drawResults=[{id,isCopy:false}]}
 S.selected=id;S.pulls++;persist();render();toast('新しい仲間・黒瀬 玲奈が加入しました');
}
function trialAkaneRecruit(){
 if(S.akaneTrial||data(R2SR('akane_daily')))return toast('朱音は加入済みです。お試し募集はできません');
 S.akaneTrial=true;
 const id=R2SR('akane_daily'),d=data(id);
 if(d){drawResults=[applyGachaDuplicate(id)]}
 else{S.owned[id]={lv:newCardJoinLv(),aff:isHero(unit(id)?.person)?heroAff(unit(id).person):0,lb:0,copies:0};drawResults=[{id,isCopy:false}]}
 S.selected=id;S.pulls++;persist();render();toast('新しい仲間・藤崎 朱音が加入しました');
}
function trialAoiRecruit(){
 if(S.aoiTrial||data(R2SR('aoi_daily')))return toast('葵は加入済みです。お試し募集はできません');
 S.aoiTrial=true;
 const id=R2SR('aoi_daily'),d=data(id);
 if(d){drawResults=[applyGachaDuplicate(id)]}
 else{S.owned[id]={lv:newCardJoinLv(),aff:isHero(unit(id)?.person)?heroAff(unit(id).person):0,lb:0,copies:0};drawResults=[{id,isCopy:false}]}
 S.selected=id;S.pulls++;persist();render();toast('新しい仲間・瀬名 葵が加入しました');
}
function trialChinatsuRecruit(){
 if(S.chinatsuTrial)return toast('千夏のお試し募集は完了しています');
 S.chinatsuTrial=true;
 const id=R2SR('chinatsu_daily'),d=data(id);
 if(d){drawResults=[applyGachaDuplicate(id)]}
 else{S.owned[id]={lv:newCardJoinLv(),aff:isHero(unit(id)?.person)?heroAff(unit(id).person):0,lb:0,copies:0};drawResults=[{id,isCopy:false}]}
 S.selected=id;S.pulls++;persist();render();toast('新しい仲間・篠原 千夏が加入しました');
}
function pull(n){if(document.getElementById('recruit-reveal'))return;if(![1,10].includes(n))return;const cost=n===10?GACHA_CONFIG.TEN_COST:GACHA_CONFIG.ONE_COST;if(S.gems<cost)return toast('星晶石が足りません');AudioDirector.sfx('gacha');const snap={gems:S.gems,pulls:S.pulls,pity:S.gachaPity,streak:S.gachaSrStreak,owned:JSON.stringify(S.owned)};const firstTen=n===10&&(S.pulls||0)<10;
try{S.gems-=cost;drawResults=[];for(let i=0;i<n;i++){S.pulls++;const u=drawNormalGachaUnit();const d=data(u.id);if(d){drawResults.push(applyGachaDuplicate(u.id))}else{S.owned[u.id]={lv:newCardJoinLv(),aff:isHero(u.person)?heroAff(u.person):0,lb:0,copies:0};drawResults.push({id:u.id,isCopy:false})}}
if(firstTen){const hasHigh=drawResults.some(r=>{const u=unit(r.id);return u&&(u.rarity==='SSR'||u.rarity==='UR')});if(!hasHigh){const ssrPool=availableNormalPool().filter(u=>u.rarity==='SSR');if(ssrPool.length){let idx=-1;for(let i=drawResults.length-1;i>=0;i--){const u=unit(drawResults[i].id);if(u&&u.rarity==='R'){idx=i;break}}if(idx<0)idx=drawResults.length-1;const old=drawResults[idx];if(old.isCopy){revertGachaDuplicate(old)}else{delete S.owned[old.id];}const nu=ssrPool[Math.floor(Math.random()*ssrPool.length)];const nd=data(nu.id);if(nd){drawResults[idx]=applyGachaDuplicate(nu.id);}else{S.owned[nu.id]={lv:newCardJoinLv(),aff:isHero(nu.person)?heroAff(nu.person):0,lb:0,copies:0};drawResults[idx]={id:nu.id,isCopy:false};}}}}
if(n===10&&S.onboarding&&S.onboarding.enabled&&!S.onboarding.introPull)S.onboarding.introPull=true;
}catch(e){S.gems=snap.gems;S.pulls=snap.pulls;S.gachaPity=snap.pity;S.gachaSrStreak=snap.streak;try{S.owned=JSON.parse(snap.owned);}catch(_){}drawResults=[];persist();render();return toast('募集でエラーが発生しました。星晶石は戻されました');}
persist();render();openRecruitReveal(drawResults.slice());}
// Ver.1.09.3.19: ランダムチケット（アイテム欄から使う。星晶石を消費せず、通常募集を1回引く。抽選・重複処理は pull と同じ経路）
function pullRandomTicket(){if(document.getElementById('recruit-reveal'))return;if(!S.items||(Number(S.items.random_ticket)||0)<1)return toast('ランダムチケットがありません');gachaMode='normal';AudioDirector.sfx('gacha');const snap={pulls:S.pulls,pity:S.gachaPity,streak:S.gachaSrStreak,owned:JSON.stringify(S.owned),ticket:Number(S.items.random_ticket)||0};
try{S.items.random_ticket=snap.ticket-1;S.pulls++;const u=drawNormalGachaUnit();const d=data(u.id);if(d){drawResults=[applyGachaDuplicate(u.id)]}else{S.owned[u.id]={lv:newCardJoinLv(),aff:isHero(u.person)?heroAff(u.person):0,lb:0,copies:0};drawResults=[{id:u.id,isCopy:false}]}}
catch(e){S.pulls=snap.pulls;S.gachaPity=snap.pity;S.gachaSrStreak=snap.streak;try{S.owned=JSON.parse(snap.owned);}catch(_){}S.items.random_ticket=snap.ticket;drawResults=[];persist();render();return toast('募集でエラーが発生しました。チケットは戻されました');}
persist();render();openRecruitReveal(drawResults.slice());}

// Transient UI only: no write to save data here; pull() already commits its full result.
let recruitPresentation=null;
function rarityColor(r){return ({R:'#83a2b2',SR:'#619dd8',SSR:'#a274d4',UR:'#d8a953'})[r]||'#83a2b2'}
// Ver.1.09.3.17: レア度バッジ（画面側の重ね表示のみ。カード絵そのものには焼き込まない）
function rarityBadge(u,variant){return u&&u.rarity?`<span class="rarity-badge rb-${u.rarity.toLowerCase()}${variant?' rb-'+variant:''}">${u.rarity}</span>`:''}
function urAnimSrc(u){return (u&&typeof UR_ANIM_IDS!=='undefined'&&UR_ANIM_IDS.indexOf(u.id)>=0)?'assets/UR_ANIM/'+u.id+'.webm':null}
function urRevealMedia(u){const s=urAnimSrc(u),art=unitArt(u,'scene');return s?'<video src="'+s+'" poster="'+art+'" autoplay muted loop playsinline></video>':'<img src="'+art+'" alt="'+esc(person(u).name)+'のイラスト">'}
function urDetailMedia(u){const s=urAnimSrc(u),art=unitArt(u,'scene'),cls='v675-portrait '+(unitHasScene(u)?'unit-scene-art':'')+' '+(u.person==='chinatsu'?'portrait-top':'');return s?'<video src="'+s+'" poster="'+art+'" class="'+cls+'" autoplay muted loop playsinline></video>':'<img src="'+art+'" alt="'+esc(person(u).name)+'のキャラクター画像" class="'+cls+'">'}
function openRecruitReveal(results){
 if(!Array.isArray(results)||!results.length)return;
 recruitPresentation={results,index:-1,done:false};
 const root=document.createElement('div');root.id='recruit-reveal';root.className='recruit-reveal';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','募集結果');
 document.body.appendChild(root);root.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();skipRecruitReveal()}});
 root.tabIndex=-1;renderRecruitReveal();root.focus();
}
function recruitCardMarkup(result){const u=unit(result.id),p=person(u);const status=result.capUp?`自動合成で上限レベルアップ`:result.capMax?'重複（上限レベルは最大です）':result.isCopy?'重複':'新しい仲間';const capLine=result.capUp?`<span class="recruit-capup-badge">上限レベルアップ</span><small class="recruit-capup-line">上限 Lv.${result.capBefore} → Lv.${result.capAfter}（限界突破 ${result.lbAfter} / 7）</small>`:result.capMax?`<span class="recruit-capmax-badge">上限レベル MAX</span>`:'';return `<article class="recruit-stagecard v024-stagecard ${unitHasScene(u)?'unit-full-illustration':''}"><div class="v024-reveal-flare" aria-hidden="true"></div>${urRevealMedia(u)}${rarityBadge(u)}<div class="detail"><span class="recruit-rarity">${u.rarity}</span><b>${esc(p.name)}</b><small>${esc(u.title)} ｜ ${status}</small>${capLine}</div></article>`}
function recruitSummaryMarkup(results){return `<div class="recruit-all-grid" aria-label="${results.length}件の募集結果">${results.map(r=>{const u=unit(r.id);const st=r.capUp?{t:`上限UP Lv.${r.capAfter}`,c:'mini-capup'}:r.capMax?{t:'上限MAX',c:'mini-capmax'}:r.isCopy?{t:'重複',c:''}:{t:'新加入',c:''};return `<div class="recruit-mini-card" data-rarity="${u.rarity}" role="button" tabindex="0" title="押すと詳細が見られます" onclick="openRecruitUnitDetail('${u.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openRecruitUnitDetail('${u.id}')}" style="--mini-color:${rarityColor(u.rarity)}">${rarityBadge(u)}<img src="${unitCardArt(u)}" class="${unitHasScene(u)?'unit-card-scene':''}" alt="${esc(person(u).name)}"><b>${u.rarity} ${esc(person(u).name)}</b><small class="${st.c}">${st.t}</small></div>`}).join('')}</div>`}
// Ver.1.09.3.8: 結果一覧のカードを押したときの詳細（出現画面の上に重ねて出す。閉じれば結果に戻る）
function recruitResultFor(id){if(typeof recruitPresentation==='undefined'||!recruitPresentation||!Array.isArray(recruitPresentation.results))return null;for(let i=recruitPresentation.results.length-1;i>=0;i--){if(recruitPresentation.results[i].id===id)return recruitPresentation.results[i]}return null}
function recruitUnitDetailMarkup(id){const u=unit(id);if(!u)return '';const p=person(u),d=data(id),rank=d?skillRank(id):0,cap=d?levelCapFor(d):30,st=d?unitPower(id):null,r=recruitResultFor(id);const rLabel=r?(r.capUp?`<span class="recruit-capup-badge">上限レベルアップ（上限 Lv.${r.capBefore} → Lv.${r.capAfter}）</span>`:r.capMax?'<span class="recruit-capmax-badge">上限レベル MAX</span>':r.isCopy?'<span class="recruit-detail-state">重複</span>':'<span class="recruit-detail-state new">新しい仲間</span>'):'';return `<div class="recruit-detail-panel" role="document"><button type="button" class="recruit-detail-close" onclick="closeRecruitUnitDetail()" aria-label="詳細を閉じる">×</button><img class="recruit-detail-art" src="${unitCardArt(u)}" alt="${esc(p.name)}のイラスト">${rarityBadge(u,'panel')}<div class="recruit-detail-head"><span class="recruit-rarity">${u.rarity}</span><span class="recruit-detail-role">${ROLES[u.role].name}</span>${rLabel}</div><h3>${esc(p.name)}</h3><p class="recruit-detail-title">${esc(u.title)}</p><p class="recruit-detail-status">${d?`所持中 · Lv.${d.lv} / 上限 Lv.${cap} · 限界突破 ${d.lb||0} / 7`:'未所持'}</p>${st?`<div class="recruit-detail-stats"><span>HP <b>${st.hp}</b></span><span>攻撃 <b>${st.atk}</b></span><span>防御 <b>${st.def}</b></span></div>`:''}<div class="recruit-detail-skills">${u.s.map((name,i)=>`<p><b>${esc(name)}</b><br>${esc(skillDescription(u,i,rank))}</p>`).join('')}<p><b>特性：${esc(unitPassive(u).name)}</b><br>${esc(passiveDescription(u))}</p></div><button type="button" class="btn primary recruit-detail-back" onclick="closeRecruitUnitDetail()">結果に戻る</button></div>`}
function openRecruitUnitDetail(id){const root=$('recruit-reveal');if(!root||!unit(id))return;closeRecruitUnitDetail();const ov=document.createElement('div');ov.id='recruit-unit-detail';ov.className='recruit-unit-detail';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','ユニット詳細');ov.innerHTML=recruitUnitDetailMarkup(id);ov.addEventListener('click',function(e){if(e.target===ov)closeRecruitUnitDetail()});ov.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeRecruitUnitDetail()}});root.appendChild(ov);const btn=ov.querySelector('.recruit-detail-close');if(btn)btn.focus()}
function closeRecruitUnitDetail(){const ov=$('recruit-unit-detail');if(ov)ov.remove()}
function renderRecruitReveal(){const state=recruitPresentation,root=$('recruit-reveal');if(!root||!state)return;const index=state.index,all=index>=state.results.length, r=!all&&index>=0?state.results[index]:null,rar=r?unit(r.id).rarity:'';root.dataset.rarity=rar;const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Ver.1.09.3.19: 最初は「タップ」だけを出し、タップのたびに1枚ずつ見せる。スキップは右上に小さく置き、押すと結果一覧へ進む。
 const skipBtn=all?'':`<button type="button" class="recruit-skip" onclick="event.stopPropagation();skipRecruitReveal()" aria-label="演出をスキップして結果一覧へ">スキップ</button>`;
 root.innerHTML=`<div class="recruit-box v024-recruit-box"${all?'':' onclick="recruitRevealTap(event)"'}>${skipBtn}<div class="v024-summon-circles" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="caption">✦ YOIBOSHI CONTRACT · STELLAR RECRUIT ✦</div>${all?`<h2>募集結果一覧</h2>${recruitSummaryMarkup(state.results)}<p class="recruit-progress" aria-live="polite">${state.results.length}件の結果・カードを押すと詳細が見られます</p><div class="recruit-reveal-actions"><button type="button" onclick="closeRecruitReveal()">結果を閉じる</button></div>`:index<0?`<div class="recruit-spark v024-recruit-spark" aria-hidden="true"><span class="v024-spark-orbit">✦</span>✧</div><p class="recruit-tap-hint">タップ</p>`:recruitCardMarkup(r)+`<p class="recruit-progress" aria-live="polite">${index+1} / ${state.results.length} ・ タップで次へ</p>`}</div>`;
}
function recruitRevealTap(event){if(!recruitPresentation)return;if(event&&event.target&&event.target.closest&&event.target.closest('.recruit-skip'))return;nextRecruitReveal()}
function nextRecruitReveal(){if(!recruitPresentation)return;recruitPresentation.index++;renderRecruitReveal()}
function skipRecruitReveal(){if(!recruitPresentation)return;recruitPresentation.index=recruitPresentation.results.length;renderRecruitReveal()}
function closeRecruitReveal(){const root=$('recruit-reveal');if(root)root.remove();recruitPresentation=null}


function showTalkPanel(h){if(!HERO_IDS.includes(h)||!heroineOwned(h))return;window.__talkPanelFor=h;S.love.activeHero=h;const rank={UR:4,SSR:3,SR:2,R:1};const owned=UNITS.filter(u=>u.person===h&&data(u.id));owned.sort((a,b)=>(rank[b.rarity]||0)-(rank[a.rarity]||0));if(owned.length)S.selected=owned[0].id;persist();render();setTimeout(()=>{try{const el=document.querySelector('.v676-talk-shell');if(el)el.scrollIntoView({behavior:'smooth',block:'start'});}catch(_){}},30);}
function heroTalkPage(u){
 if(!romanceHeroAvailable(u.person))u={person:HERO_IDS.find(x=>romanceHeroAvailable(x))||'momoka'};
 const id=u.person,p=PEOPLE[id],aff=heroAff(id),stage=heroStage(aff),l=loveState();
 const owned=UNITS.filter(x=>data(x.id)&&heroV0690Visible(x.person,S)),members=onePortraitPerPerson(owned);
 const nextEpisodes=[0,1,2,3,4].map(i=>{
  const req=(i+1)*20,entry=BOND_STORY_CATALOG[`bond_${id}_${i}`],available=bondAvailable(id,i),read=bondSeen(id,i),missing=bondMemoryHint(id,i);
  if(!entry)return `<div class="v676-episode romance-episode"><span class="v676-episode-no">0${i+1}</span><div><strong>第${i+1}話 · 制作予定</strong><small>親密度${req}以上 · 次回追加</small></div><button disabled>準備中</button></div>`;
  return `<div class="v676-episode romance-episode"><span class="v676-episode-no">0${i+1}</span><div><strong>${esc(entry.title.replace(/^.*?・第\d+話/,`第${i+1}話`))}</strong><small>親密度${req}以上${missing?' · '+esc(missing):''}${available&&!read?' · NEW':read?' · 既読':''}</small></div><button ${available?'':'disabled'} onclick="openBondEpisode('${id}',${i})">${available?read?'再読':'NEW · 読む':'未解放'}</button></div>`;
 }).join('');
 return `${heading('BONDS / DAY BY DAY','交流・日常','誰と、どこへ出かけるか。相手の今日の様子を見て決めましょう。')}
 ${romanceMeetNotices()}<div class="romance-daybar"><strong>${l.day}日目 · 残り行動 ${l.actions}/${ROMANCE_RULES.ACTIONS_PER_DAY}回 · ${ROMANCE_WEATHER_LABELS[l.weather]}</strong>${l.invitation&&romanceHeroAvailable(l.invitation.person)?`<p class="romance-invite">✦ ${esc(PEOPLE[l.invitation.person].name)}からのお誘い：今日は${esc(ROMANCE_PLACES.find(p=>p.id===l.invitation.place).short)}に行きたい${l.invitation.used?'（お出かけ済み）':''}</p>`:''}<div class="romance-day-actions"><button class="btn outline" onclick="change('notebook')">ヒロイン手帳を見る</button><button class="btn primary" ${l.pending?'disabled':''} onclick="finishRomanceDay()">一日を終える →</button></div></div>
 <div class="v676-talk-shell"><section class="v676-talk-main" aria-label="${esc(heroineDisplayName(id))}と交流"><div class="v676-talk-portrait expression-stage">${expressionPortraitMarkup(id,moodFaceForHero(id),`hero-mood:${id}:${l.day}:${l.mood[id]}:${l.sulking[id]?'sulk':'calm'}`,{wrapperClass:'expr-character-layer',imageClass:'portrait',alt:`${p.name}の立ち絵`})}<span class="v676-portrait-caption">YOIBOSHI · PERSONAL BOND</span></div>
 <div class="v676-talk-dialog"><div class="v676-talk-nameplate"><span>♡ ${esc(heroineDisplayName(id))}</span><small>${esc(stage)}</small></div><p>${esc(loveMoodDescription(id))}</p></div>
 ${romanceTodayCard(id)}<div class="v676-talk-summary"><div><span class="v676-eyebrow">BOND LEVEL · ${esc(stage)}</span><h3>親密度 <b>${aff}</b> <small>/ 100</small></h3><div class="v676-affinity-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${aff}"><i style="width:${aff}%"></i></div></div>
 <button class="v676-chat-button" ${!romanceHeroAvailable(id)||l.actions<=0&&!l.pending?'disabled':''} onclick="${l.pending?'openRomancePending()':`openRomancePlacePicker('${id}')`}">${l.pending?'♡ 帰り道の会話を続ける':'♡ '+heroineDisplayName(id)+'とお出かけ'} <small>${l.pending?'会話の続きがあります':l.actions<=0?'今日の行動は終わりです':`残り${l.actions}回 ・ 行き先を選びます`}</small></button></div></section>
 <section class="romance-quick-switch"><div class="romance-quick-head"><strong>誰と出かける？</strong><small>いっしょに出かける相手を選びます · 1日3行動 · タップで切り替え</small></div><div class="v676-companions" role="group" aria-label="交流可能なヒロインの選択">${HERO_IDS.filter(h=>heroineVisibleInTalk(h)&&heroineOwned(h)).map(h=>`<button class=\"v676-companion romance-pick ${h===id?'active':''}\" aria-pressed=\"${h===id}\" onclick=\"showTalkPanel('${h}')\"><img src=\"${characterIcon(h)}\" alt=\"\">${l.met[h]?'<i class=\"romance-pick-met\">今日お出かけ済み</i>':l.sulking[h]?'<i class=\"romance-pick-sulk\">ごきげん斜め</i>':l.invitation&&l.invitation.person===h&&!l.invitation.used?'<i class=\"romance-pick-invite\">お誘いあり</i>':''}<span>${esc(heroineDisplayName(h))}<em class=\"romance-pick-aff\"><i style=\"width:${heroAff(h)}%\"></i></em><small>${heroAff(h)}/100 · ${esc(romanceMoodShort(h))}</small></span></button>`).join('')}</div></section>
 <p class="romance-unowned-help">通常のヒロインはガチャで迎えると交流できます。榊原夏帆と水瀬莉々花は、それぞれ指定クエストのクリア後に交流できます。</p>
 <aside class="v676-talk-aside">
 ${NEW_HERO_IDS_V0810.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0810_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
 ${NEW_HERO_IDS_V0830.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0830_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
  ${NEW_HERO_IDS_V0840.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0840_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
  ${NEW_HERO_IDS_V0850.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0850_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
  ${['tokiwa_aone','chiyozaki_suzuha','sakuraba_renka','ginjo_cecil','hasegawa_honoka','ueda_kana'].includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>AFTER MEETING</span><h3>その後の話</h3></div><button class="btn outline" onclick="openStory('ep2_${id}')">その後の話を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
 ${NEW_HERO_IDS_V0860.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0860_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
  ${NEW_HERO_IDS_V0870.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0870_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
  ${NEW_HERO_IDS_V0880.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0880_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
  ${NEW_HERO_IDS_V0890.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0890_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
  ${NEW_HERO_IDS_V0900.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0900_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
  ${NEW_HERO_IDS_V0910.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0910_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
 ${NEW_HERO_IDS_V0920.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0920_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
 ${NEW_HERO_IDS_V0930.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0930_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
 ${NEW_HERO_IDS_V0940.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0940_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
 ${NEW_HERO_IDS_V0950.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0950_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
 ${NEW_HERO_IDS_V0960.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0960_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
 ${NEW_HERO_IDS_V0970.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v0970_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
 ${NEW_HERO_IDS_V1080.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v1080_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
 ${NEW_HERO_IDS_V1090.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v1090_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
 ${NEW_HERO_IDS_V1100.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v1100_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}${NEW_HERO_IDS_V1110.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v1110_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}${NEW_HERO_IDS_V1120.includes(id)?`<section class="v676-talk-card"><div class="v676-side-title"><span>FIRST MEETING</span><h3>出会いの日</h3></div><button class="btn outline" onclick="openStory('v1120_meet_${id}')">出会いの物語を読む</button><small>本編のクエスト・報酬には影響しません。</small></section>`:''}
 ${characterDepthCard(id,aff)}
 ${extraHero(id)?`<section class="v676-talk-card romance-topics"><div class="v676-side-title"><span>DAILY TOPICS</span><h3>日常の話題 · 8話題</h3></div><div class="romance-topic-grid">${romanceTopicLines(id).map((topic,i)=>`<button type="button" class="btn outline mini" onclick="showRomanceTopic('${id}',${i})">${esc(topic.title)}</button>`).join('')}</div><small>話題は自由に読み返せます。行動回数と親密度は変わりません。</small></section>`:''}<section class="v676-talk-card v676-episode-card"><div class="v676-side-title"><span>PERSONAL STORIES</span><h3>絆エピソード · ${esc(stage)}</h3></div>${nextEpisodes}</section><p class="v676-talk-disclaimer">恋愛会話は試作用。好みは訪問後の手帳に記録されます。</p></aside></div>`;
}
function showRomanceTopic(id,index){
 if(!isHero(id)||!romanceHeroAvailable(id))return;
 const topic=romanceTopicLines(id)[index];if(!topic)return;
 dialog={title:`${heroineDisplayName(id)}：${topic.title}`,message:topic.text,html:`<div class="expression-repair">${expressionPortraitMarkup(id,romanceStagePack(loveState(),id)?.topicFaces?.[index]||EXPRESSION_CUES.conversation[id]?.[index]?.[0]||(symbolReactionEnabledV0500(id)?moodFaceForHero(id):'normal'),`topic:${id}:${index}`,{wrapperClass:'expr-character-layer',alt:PEOPLE[id].name})}</div><button type="button" class="btn primary" onclick="dialog=null;render()">交流に戻る</button>`};render();
}
function startHeroChat(id){const u=unit(id);if(u&&isHero(u.person))return startRomanceOuting(u.person)}

function chooseHeroChat(){return toast('おでかけの帰り道で返事を選んでください')}

function talk(){
 // When a previously selected V0.69 heroine is temporarily hidden, show an
 // existing owned heroine without overwriting the player's saved selection.
 if(!heroV0690Visible(loveState()?.activeHero,S)||!heroV0690Visible(unit(S.selected)?.person,S)){
   const fallback=HERO_IDS.find(id=>romanceHeroAvailable(id))||'momoka';
   return heroTalkPage({person:fallback});
 }
 const selectedHero=unit(S.selected);if(loveState()?.activeHero&&isHero(loveState().activeHero))return heroTalkPage({person:loveState().activeHero});if(selectedHero&&isHero(selectedHero.person)&&data(selectedHero.id))return heroTalkPage(selectedHero);
 const units=UNITS.filter(u=>data(u.id)&&heroV0690Visible(u.person,S));const u=heroV0690Visible(unit(S.selected)?.person,S)&&data(S.selected)?unit(S.selected):units[0],d=data(u.id),p=person(u),temp=isConcept(u.person);const people=onePortraitPerPerson(units), variants=units.filter(x=>x.person===u.person);
 const stories=['出会いの日','少しだけ近い距離','相談室の帰り道','ふたりの大切な約束'];
 return `${heading('BONDS / DAILY LIFE','交流・日常','お気に入りの仲間と会話して、親密度を深めましょう。')}
 <div class="v676-talk-shell">
 <section class="v676-talk-main" aria-label="${esc(heroineDisplayName(id))}と交流">
   <div class="v676-talk-portrait"><img src="${rarityCharacterPortrait(u)}" alt="${esc(p.name)}の立ち絵"><span class="v676-portrait-caption">YOIBOSHI · DAILY LIFE</span></div>
   <div class="v676-talk-dialog"><div class="v676-talk-nameplate"><span>♡ ${esc(heroineDisplayName(id))}</span><small>${temp?'設定暫定':esc(p.note)}</small></div><p>${esc(p.lines[Math.min(2,Math.floor(d.aff/35))])}</p></div>
   <div class="v676-talk-summary"><div><span class="v676-eyebrow">BOND LEVEL</span><h3>親密度 <b>${d.aff}</b> <small>/ 100</small></h3><div class="v676-affinity-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${d.aff}"><i style="width:${d.aff}%"></i></div></div><button class="v676-chat-button" ${chatCountToday(u.id)>=ECONOMY.DAILY_CHAT_MAX?'disabled':''} onclick="chat('${u.id}')">♡ 会話する <small>${chatCountToday(u.id)}/${ECONOMY.DAILY_CHAT_MAX}回 · ${chatCountToday(u.id)>=ECONOMY.DAILY_CHAT_MAX?'本日上限':'+8'}</small></button></div>
 </section>
 <aside class="v676-talk-aside">
   <section class="v676-talk-card"><div class="v676-side-title"><span>YOUR COMPANIONS</span><h3>交流する相手</h3></div><div class="v676-companions" role="group" aria-label="交流相手一覧">${people.map(x=>`<button class="v676-companion ${x.person===u.person?'active':''}" aria-pressed="${x.person===u.person}" onclick="selectTalk('${x.id}')"><img src="${characterIcon(x.person)}" alt=""><span>${esc(person(x).name)}</span></button>`).join('')}</div>
   ${variants.length>1?`<div class="v676-talk-versions"><span>キャラクターバージョン</span><div>${variants.map(x=>`<button class="v676-variant ${x.id===u.id?'active':''}" aria-pressed="${x.id===u.id}" onclick="selectTalk('${x.id}')">${x.rarity} · ${esc(x.title)}</button>`).join('')}</div></div>`:''}</section>
   <section class="v676-talk-card v676-episode-card"><div class="v676-side-title"><span>PERSONAL STORIES</span><h3>個別エピソード</h3></div>${[0,30,60,100].map((req,i)=>`<div class="v676-episode"><span class="v676-episode-no">0${i+1}</span><div><strong>${esc(stories[i])}</strong><small>親密度 ${req}以上 ${i===3?'· 特別編準備中':''}</small></div><button ${d.aff<req||i===3?'disabled':''} onclick="episode('${u.id}',${i})">${d.aff>=req&&i!==3?'読む':'未解放'}</button></div>`).join('')}</section>
   <p class="v676-talk-disclaimer">会話・エピソードの一部は試作です。未決定の人物設定は正式仕様には追加していません。各バージョンの親密度は独立しています。</p>
 </aside>
 </div>`;
}

function selectTalk(id){if(isHero(unit(id)?.person)&&!romanceHeroAvailable(unit(id).person))return;S.selected=id;if(isHero(unit(id)?.person))S.love.activeHero=unit(id).person;persist();render()}
function chat(id){const d=data(id);if(!d)return;
 if(isHero(unit(id)?.person))return startHeroChat(id);
 if(chatCountToday(id)>=ECONOMY.DAILY_CHAT_MAX)return toast('このキャラは本日の会話上限（3回）です');
 d.aff=Math.min(100,d.aff+8);S.talks++;
 S.dailyChats[unit(id)?.person||id]={date:todayLocal(),count:chatCountToday(id)+1};
 persist();render();toast('親密度が上がりました ♡');}
function episode(id,i){
 if(isHero(unit(id)?.person))return openBondEpisode(unit(id).person,i);
  if(id===R2SR('reina_daily')){
    const d=data(id),req=[0,30,60][i];if(!d||i>2||d.aff<req)return;
    const parts=[
      '現場調査の資料を整理していた玲奈が、こちらに目を向ける。\n「気になる記録があります。一緒に見てもらえますか？」\n静かな声の奥に、確かな好奇心が感じられた。',
      '細い路地を抜けた夕暮れ。玲奈は調査結果を見直していた。\n「もう一度だけ、確かめたいんです」\n柔らかな笑みの奥に、負けず嫌いな一面が見えた。',
      '任務が終わった帰り道、玲奈は少しだけ歩調を緩めた。\n「今日はあなたのおかげで頑張れました。でも次は、私ももっと力になります」\nその言葉には静かな決意が宿っていた。'
    ];dialog={title:'黒瀬 玲奈・個別エピソード（試作）',message:parts[i]};render();return;
  }
  if(id===R2SR('akane_daily')){
    const d=data(id),req=[0,30,60][i];if(!d||i>2||d.aff<req)return;
    const parts=[
      '防災倉庫で、朱音が備品の点検をしていた。\n「困った人がいたら、まず自分が動かなくちゃ！」\nその声に迷いはなかった。',
      '避難訓練が終わった夕暮れ。朱音は水を一口飲んで笑う。\n「みんなが安心して帰れるのが、私のいちばんのご褒美だよ！」\n夕日がオレンジのジャケットを照らした。',
      'ある夜、調査を終えた帰り道。朱音がそっとつぶやく。\n「怖くないわけじゃないよ。でも、誰かを守りたい気持ちが勝つんだ」\n笑顔の奥に、彼女の強い覚悟が見えた。'
    ];dialog={title:'藤崎 朱音・個別エピソード（試作）',message:parts[i]};render();return;
  }

  if(id===R2SR('aoi_daily')){
    const d=data(id),req=[0,30,60][i];if(!d||i>2||d.aff<req)return;
    const parts=[
      '相談室の机に、葵が小さな救護用品を並べている。\n「困ったときは、遠慮せず声をかけてくださいね」\n丁寧な言葉に、肩の力が少し抜けた。',
      '調査を終えた夕方、葵は疲れた仲間に温かな飲み物を配っていた。\n「今日は頑張りすぎです。みんなで休みましょう」\n自分のことより人を気にかける姿が、印象に残る。',
      '相談室の窓辺で、葵は星灯の記録を静かに見返している。\n「小さな違和感を見逃したくないんです。みんなのためにも」\nその穏やかな声には、確かな意志が宿っていた。'
    ];dialog={title:'瀬名 葵・個別エピソード（試作）',message:parts[i]};render();return;
  }

  if(id===R2SR('chinatsu_daily')){
    const d=data(id),req=[0,30,60][i];if(!d||i>2||d.aff<req)return;
    const parts=[
      '調査の帰り、千夏は相談室に立ち寄った。\n「お疲れ！ 頑張ったね。何かあったら、いつでも声をかけて」\n笑顔につられて、部屋の空気が少しやわらいだ。',
      'いつもの街角で、千夏と偶然出会う。\n「一人で何でもやろうとしなくていいよ。ちゃんと頼って？」\nそう言うと、彼女はいつもの調子で笑った。',
      '調査が長引いた夜。最後まで残っていた千夏が温かい飲み物を差し出す。\n「ほら、ひと休み。明日はみんなで考えよう」\nその明るさに、何度も救われてきた気がする。'
    ];dialog={title:'篠原 千夏・個別エピソード（試作）',message:parts[i]};render();return;
  }
  if(id===R2SR('nagi_dusk')){
    const u=unit(id),d=data(id),req=[0,30,60][i];if(!d||i>2||d.aff<req)return;
    const parts=[
      '星灯の解析端末に、見覚えのない署名が記録されていた。\n「……その波形、消さないで。確認しておきたい」\n彼女は短く告げ、相談室の端で静かに画面を見つめた。',
      '現場の撤収後、凪は遅れて相談室に戻った。\n「……無事だったのね。それなら、いい」\n安堵の気配だけを残し、彼女はまた窓の外へ目を向けた。',
      '夜の相談室。灯りを落とした部屋で、彼女が小さくつぶやく。\n「……何も話さないのは、隠したいからじゃない」\n続きはまだ聞けない。彼女が自分から話せる日を待とう。'
    ];
    dialog={title:'白峰 凪・個別エピソード（試作）',message:parts[i]};render();return;
  }
const u=unit(id),p=person(u),d=data(id),req=[0,30,60][i];if(!d||d.aff<req)return;dialog={title:`${p.name}・個別エピソード`,message:[`相談室の窓から、柔らかな日差しが差し込む。\n「${p.intro}」\n初めて会った日の何気ない会話が、新しい物語のはじまりだった。`,`依頼を終えた帰り道。${p.name}はあなたの歩幅に合わせて歩く。\n「少し遠回りしても、いいですか？」\nいつもと違う景色が見えた。`,`夕暮れの宵星市。${p.name}は星灯をそっとしまう。\n「今日は仕事の話じゃなくて、あなたとお話ししたいな」\n穏やかな時間が流れた。`][i]};render()}
function archive(){
 const owned=UNITS.filter(u=>visibleUnitV026(u)&&data(u.id)&&(!NEW_HERO_IDS_V027.includes(u.person)||isV027HeroRevealed(u.person)));
 const people=Array.from(new Set(owned.map(u=>u.person)));
 const personId=people.includes(archiveSelected)?archiveSelected:people[0];
 const p=personId?PEOPLE[personId]:null;
 const variants=owned.filter(u=>u.person===personId);
 return `${heading('COLLECTION / CHARACTER LIBRARY','キャラクター図鑑','入手した仲間の立ち絵、既存の人物設定、セリフと所持バージョンを見返せます。')}
 <div class="v680-jumpbar"><button class="btn" onclick="change('roster')">キャラ・編成へ戻る</button><span class="chip">登録 ${people.length}人 / ${Object.keys(PEOPLE).filter(id=>!HIDDEN_PERSONS_V109310.has(id)&&(!NEW_HERO_IDS_V027.includes(id)||isV027HeroRevealed(id))).length}人 · 所持 ${owned.length}版</span></div>
 ${p?`<section class="v680-archive-feature card"><div class="v680-archive-picture"><img src="${characterArt(personId)}" alt="${esc(p.name)}の立ち絵"></div><div class="v680-archive-copy"><span class="v675-eyebrow">COLLECTION / ${isConcept(personId)?'PROVISIONAL':'PROFILE'}</span><h2>${esc(p.name)}</h2><p>${esc(p.intro)}</p>${tomoshibiMarkup(personId)}<p class="notice">${esc(p.note)}</p><h3>所持バージョン</h3><div class="v680-archive-versions">${variants.map(u=>`<button class="btn" onclick="openUnit('${u.id}')">${rarityBadge(u,'chip')} · ${esc(u.title)}（Lv.${data(u.id).lv}）</button>`).join('')}</div><h3>セリフ・会話テキスト</h3><div class="v680-quote-list">${(p.lines||[]).map(line=>`<blockquote>「${esc(line)}」</blockquote>`).join('')}</div>${isConcept(personId)?'<small>仮設定の人物です。未決定のプロフィールは創作していません。</small>':''}</div></section>`:'<div class="card pad">まだ所持キャラクターがいません。</div>'}
 <div class="v680-archive-grid">${people.map(id=>{const x=PEOPLE[id];return `<button class="v680-archive-tile ${id===personId?'selected':''}" onclick="archiveSelect('${id}')" aria-pressed="${id===personId}"><img src="${characterIcon(id)}" alt=""><span>${esc(x.name)}</span><small>${owned.filter(u=>u.person===id).length}バージョン</small></button>`}).join('')}</div>`;
}
function archiveSelect(id){if(!heroV0690Visible(id,S))return;if(NEW_HERO_IDS_V027.includes(id)&&!isV027HeroRevealed(id))return;if(!UNITS.some(u=>u.person===id&&data(u.id)))return;archiveSelected=id;render()}
const ACH_ITEM_NAMES={exp_s:'星灯の雫・小',exp_m:'星灯の雫・中',exp_l:'星灯の雫・大',exp_xl:'星灯の雫・特大'};
function achItemText(a){return a.items?Object.entries(a.items).map(([k,n])=>ACH_ITEM_NAMES[k]+' ×'+n).join(' '):''}
const ACHIEVEMENTS=[
 {id:'draw_1',name:'最初の出会い',detail:'累計ガチャ1回',type:'pulls',target:1,gems:100,gold:0},
 {id:'draw_10',name:'星灯の仲間',detail:'累計ガチャ10回',type:'pulls',target:10,gems:200,gold:0},
 {id:'draw_30',name:'続く縁',detail:'累計ガチャ30回',type:'pulls',target:30,gems:300,gold:0},
 {id:'levels_8',name:'初めての鍛錬',detail:'所持ユニットのレベル合計8',type:'levels',target:8,gems:0,gold:300},
 {id:'levels_20',name:'頼れる相談室',detail:'所持ユニットのレベル合計20',type:'levels',target:20,gems:150,gold:400},
 {id:'quest_q1',name:'時計音の謎',detail:'商店街の時計音をクリア',type:'q1',target:1,gems:100,gold:100},
 {id:'quest_q2',name:'残された灯り',detail:'閉店したカフェの灯りをクリア',type:'q2',target:1,gems:200,gold:150},
 {id:'levels_50',name:'育成の達人',detail:'所持ユニットのレベル合計50',type:'levels',target:50,gems:0,gold:500,items:{exp_l:1}},
 {id:'quest_q6',name:'宵の星灯台',detail:'宵の星灯台をクリア',type:'q6',target:1,gems:300,gold:0,items:{exp_xl:1}}
];
function achievementProgress(a){
 if(a.type==='pulls')return Math.max(0,S.pulls||0);
 if(a.type==='levels')return Object.values(S.owned).reduce((n,d)=>n+(Number.isFinite(d.lv)?d.lv:1),0);
 return S.quests[a.type]?.complete?1:0;
}
function claimAchievement(id){
 const a=ACHIEVEMENTS.find(x=>x.id===id);
 if(!a||S.achievements[id]||achievementProgress(a)<a.target)return toast('実績が未達成、または受取済みです');
 S.achievements[id]=true;S.gems+=a.gems;S.gold+=a.gold;if(a.items){S.items=S.items&&typeof S.items==='object'?S.items:{};for(const k in a.items)S.items[k]=(Number(S.items[k])||0)+a.items[k];}persist();render();
 toast(`${a.name}の報酬を受領：${a.gems?'✧ '+a.gems+' ':''}${a.gold?'◈ '+a.gold+' ':''}${achItemText(a)}`);
}
let achievementsOrigin='records';
function openAchievements(from){achievementsOrigin=from||'records';change('achievementsPage')}
function achievementCounts(){const claimed=ACHIEVEMENTS.filter(a=>S.achievements[a.id]).length,claimable=ACHIEVEMENTS.filter(a=>!S.achievements[a.id]&&achievementProgress(a)>=a.target).length;return {claimed,claimable,total:ACHIEVEMENTS.length}}
function homeAchievementCard(){const c=achievementCounts();return `<button type="button" class="mock-side-memo mock-achievement-memo${c.claimable?' has-reward':''}" onclick="openAchievements('home')" aria-label="実績・報酬一覧を開く"><span>✦ 実績・報酬</span><strong>${c.claimable?`受け取れる報酬 ${c.claimable}件`:`受取済み ${c.claimed} / ${c.total}`}</strong><small>一覧を見る　›</small></button>`}
function achievementsPage(){
 const complete=ACHIEVEMENTS.filter(a=>S.achievements[a.id]).length;
 return `${heading('MILESTONES / REWARDS','実績と報酬','ガチャ・育成・ステージ達成で報酬を獲得できます。各報酬は一度だけ受取可能です。')}
 <div class="v680-jumpbar">${achievementsOrigin==='home'?`<button class="btn" onclick="change('home')">ホームへ戻る</button>`:`<button class="btn" onclick="change('records')">記録・設定へ戻る</button>`}<span class="chip">受取済み ${complete} / ${ACHIEVEMENTS.length}</span></div>
 <div class="v680-achievement-grid">${ACHIEVEMENTS.map(a=>{const n=achievementProgress(a),done=n>=a.target,claimed=!!S.achievements[a.id];return `<article class="card pad v680-achievement"><div class="flex space"><h3>${esc(a.name)}</h3><span class="chip">${claimed?'受取済み':done?'達成':'進行中'}</span></div><p>${esc(a.detail)}</p><div class="progress"><i style="width:${Math.min(100,n/a.target*100)}%"></i></div><div class="flex space"><small>${Math.min(n,a.target)} / ${a.target}</small><strong>報酬 ${a.gems?'✧ '+a.gems+' ':''}${a.gold?'◈ '+a.gold+' ':''}${achItemText(a)}</strong></div><button class="btn ${done&&!claimed?'primary':''}" ${!done||claimed?'disabled':''} onclick="claimAchievement('${a.id}')">${claimed?'受取済み':done?'報酬を受け取る':'達成後に受取'}</button></article>`}).join('')}</div>`;
}
function setAudioLevel(kind,value){
 if(kind!=='bgm'&&kind!=='sfx')return;
 S.audio=validAudioSettings({...S.audio,[kind]:Number(value)});
 persist();AudioDirector.applySettings();try{AmbientDirector.applySettings()}catch(_){}
 const out=$(kind+'-volume-value');if(out)out.textContent=String(S.audio[kind]);
}
function setAudioMute(checked){
 S.audio=validAudioSettings({...S.audio,muted:!!checked});
 persist();AudioDirector.applySettings();try{AmbientDirector.applySettings()}catch(_){}
}
function audioSettingsCard(){const a=validAudioSettings(S.audio);return `<section class="card pad audio-settings" aria-label="音の設定"><h3>音の設定</h3><p class="desc">音は最初の操作後に有効になります。</p><div class="audio-controls"><label for="bgm-volume">BGM音量 <output id="bgm-volume-value">${a.bgm}</output>%</label><input id="bgm-volume" type="range" min="0" max="100" step="1" value="${a.bgm}" oninput="setAudioLevel('bgm',this.value)"><label for="sfx-volume">効果音音量 <output id="sfx-volume-value">${a.sfx}</output>%</label><input id="sfx-volume" type="range" min="0" max="100" step="1" value="${a.sfx}" oninput="setAudioLevel('sfx',this.value)"><label class="audio-mute"><input id="audio-muted" type="checkbox" ${a.muted?'checked':''} onchange="setAudioMute(this.checked)">すべての音を消す</label><label class="ambient-toggle"><input type="checkbox" ${readerPrefs().ambient?'checked':''} onchange="setAmbientOn(this.checked)">会話中の環境音（波・雨・風など）を鳴らす</label></div></section>`}
function records(){const hasOld=SaveStore.readLegacy()!==null;return `${heading('RECORD / SETTINGS','記録と設定','')}<section class="card pad tb-setting"><h3>戦闘方式</h3><p>標準はターン制です。すべての本編クエストと自動周回に適用します。旧リアルタイム戦闘も残しておき、ここで切り替えられます。</p><label><input type="radio" name="battleMode" value="turn" ${tbSelected()?'checked':''} onchange="tbSetMode('turn')"> ターン制（標準・推奨）</label><label><input type="radio" name="battleMode" value="legacy" ${!tbSelected()?'checked':''} onchange="tbSetMode('legacy')"> 旧方式（リアルタイム）</label><p class="notice">選択は保存され、次の出撃から適用されます。自動周回はターン制AUTO／旧方式の自動戦闘を切り替えます。ターン制模擬戦とボス試遊は検証用のためターン制固定です。</p></section><div class="v680-jumpbar"><button class="btn primary" onclick="change('archive')">キャラクター図鑑</button><button class="btn primary" onclick="change('zankyoBook')">残響図鑑</button><button class="btn primary" onclick="openAchievements('records')">実績・報酬一覧</button></div>${playerNameSettingCard()}${audioSettingsCard()}${readerSettingsCard()}${homeScreenCard()}<section class="card pad tb-training-card" aria-label="灯火・共鳴の模擬戦"><div><span class="v025-demo-label">BATTLE TRAINING</span><h3>ターン制・模擬戦（1ウェーブ）</h3><p>現在の4人編成で、敵選択・弱点・ブレイク・1灯の固有灯火・2灯/3灯共鳴を練習できます。「閉店したカフェの灯り」の戦闘データを使いますが、依頼の解放条件は必要ありません。<strong>勝敗による報酬・クリア記録・セーブ変更はありません。</strong></p></div><button type="button" class="btn primary" onclick="startTurnTraining()">模擬戦を始める →</button></section>${bossTrialCard()}${saveDataCard()}<details class="card pad dev-tools"><summary>開発者向けの項目</summary><div class="dev-tools-body"><section class="card pad v025-demo-card"><div><span class="v025-demo-label">BATTLE PROTOTYPE / Ver.0.27.2.0</span><h3>「残響の檻」ボス戦を試す</h3><p>朔夜・残響の檻・行動予告・3段階のフェーズを、クエスト未解放でも体験できます。体験専用の一時的な能力補正を使用し、セーブ・クリア状況・報酬は変更しません。</p></div><button class="btn primary" type="button" onclick="startQ12Demo()">ボス戦を体験する　→</button></section><div class="grid2"><div class="card pad"><h3>データの状態</h3><div class="statline"><div class="infoitem">旧版セーブ<b>${hasOld?'保存あり':'なし'}</b></div><div class="infoitem">新版セーブ<b>別領域</b></div></div><p class="notice" style="margin:15px 0">旧版の保存キー：${OLD_KEY}<br>新版の保存キー：${KEY}<br>旧版データは読み取り確認のみで、一切書き込み・消去をしません。</p><button class="btn primary" onclick="backup()">旧版＋新版のデータを書き出す</button><button class="btn outline" onclick="downloadSpec()">実装対応表を見る</button><div class="separator"></div><h3>開発中の項目</h3><p class="desc">試遊版のため、今後の更新で内容が変わることがあります。</p></div><div class="card pad"><h3>現在の正式仕様</h3><div class="barelist">${['現代都市＋超常ミステリー／主人公は相談室の責任者','異変は過去の痕跡・感情・人為的増幅が関係','星灯：真鍮の台座に小さな石をはめた灯具／プロローグで透子から託される','相談室は市役所と共同運営／対応権限を分担','ガチャ：R・SR・SSR・UR／レアリティ性能差なし','同一人物の複数バージョン・育成は完全別管理','重複は同版の限界突破、最大7回','限界突破：毎回ステータス・4〜7回目にスキル強化','4人編成／同じ人物1人まで・各ロール2人まで／通常戦闘はターン制',`現在の恋愛対象${Object.keys(HEROINE_PROFILES).length}人＋試遊可能なビジュアル候補${VISUAL_CANDIDATES.length}人`,'2スキル・ターン経過による再使用待ち・対象指定'].map(t=>`<div class="bareitem">✓ ${t}</div>`).join('')}</div></div></div><section class="card pad"><h3>音声テスト</h3><button class="btn outline" type="button" onclick="AudioTrial.toggle()">音声テスト（候補A/Bを比較）</button>${AudioTrial.markup()}</section></div></details>`}
function download(name,txt){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([txt],{type:'application/json;charset=utf-8'}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),700)}
// v0.34.37.0: セーブの書き出し・読み込み・保存の維持
let pendingImportSave=null,storagePersistState='unknown';
function saveDataCard(){
 const st=storagePersistState==='granted'?'このブラウザに保存の維持を許可されています。':storagePersistState==='denied'?'保存の維持は許可されませんでした。定期的に書き出しておくと安心です。':storagePersistState==='unsupported'?'このブラウザは保存の維持に対応していません。定期的に書き出しておくと安心です。':'';
 const confirm=pendingImportSave?`<div class="save-import-confirm" role="alertdialog"><p><b>このセーブを読み込みますか？</b><br>今の進行は、読み込んだセーブに置き換わります。今の進行を残したいときは、先に「セーブを書き出す」を押してください。<br>音量・消音はこの端末の設定を維持します。</p><div class="btnrow"><button class="btn primary" type="button" onclick="applyImportSave()">読み込む</button><button class="btn outline" type="button" onclick="cancelImportSave()">やめる</button></div></div>`:'';
 return `<section class="card pad save-data-card" aria-label="セーブデータ"><h3>セーブデータ</h3><p class="desc">進行はこの端末のブラウザの中に保存されています。ブラウザのデータが消えると進行も消えるため、ときどき書き出しておくと安心です。書き出したファイルは、別の端末やブラウザで読み込んで続きから遊べます。</p><div class="btnrow"><button class="btn primary" type="button" onclick="exportSaveData()">セーブを書き出す</button><button class="btn outline" type="button" onclick="openImportSave()">セーブを読み込む</button><button class="btn outline" type="button" onclick="requestStoragePersist()">保存の維持をブラウザに頼む</button></div><input id="save-import-input" type="file" accept=".json,application/json" hidden onchange="importSaveFile(this)">${st?`<p class="tiny save-persist-state">${esc(st)}</p>`:''}${confirm}</section>`;
}
function exportSaveData(){
 persist();
 const d=new Date(),pad=n=>String(n).padStart(2,'0');
 const stamp=`${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
 download(`yoiboshi-save-${stamp}.json`,JSON.stringify({app:'yoiboshi-restart',key:KEY,date:d.toISOString(),save:S},null,1));
 toast('セーブを書き出しました');
}
function openImportSave(){const el=document.getElementById('save-import-input');if(el)el.click();}
function importSaveFile(input){
 const f=input&&input.files&&input.files[0];if(input)input.value='';if(!f)return;
 if(f.size>8*1024*1024)return toast('ファイルが大きすぎます');
 const r=new FileReader();
 r.onload=()=>{try{
  const data=JSON.parse(String(r.result||''));
  const raw=data&&typeof data==='object'?(data.save||data.newSave||data):null;
  if(!raw||typeof raw!=='object'||typeof raw.owned!=='object'||!Array.isArray(raw.party))throw new Error('not a save');
  const migrated=migrateSave(JSON.parse(JSON.stringify(raw)));
  fleshoutMigrateV03413(migrated);
  pendingImportSave=migrated;render();
 }catch(e){pendingImportSave=null;render();toast('このファイルはセーブとして読み込めません');}};
 r.onerror=()=>toast('ファイルを読めませんでした');
 r.readAsText(f);
}
function cancelImportSave(){pendingImportSave=null;render();}
function applyImportSave(){
 if(!pendingImportSave)return;
 // Audio preferences belong to the current device, not the imported progression.
 // migrateSave always inserts an audio object, so `S.audio || audio` cannot
 // preserve the receiver's BGM/SFX/mute settings.
 const deviceAudio=validAudioSettings(S.audio);
 S=pendingImportSave;pendingImportSave=null;
 S.audio=deviceAudio;
 storySession=null;battle=null;dialog=null;
 if(!persist())return;
 AudioDirector.applySettings();try{AmbientDirector.applySettings()}catch(_){}
 toast('セーブを読み込みました');change('home');
}
function requestStoragePersist(){
 try{
  if(!navigator.storage||!navigator.storage.persist){storagePersistState='unsupported';render();return;}
  navigator.storage.persist().then(ok=>{storagePersistState=ok?'granted':'denied';render();}).catch(()=>{storagePersistState='denied';render();});
 }catch(_){storagePersistState='unsupported';render();}
}
try{if(navigator.storage&&navigator.storage.persisted)navigator.storage.persisted().then(ok=>{if(ok)storagePersistState='granted';}).catch(()=>{});}catch(_){}
function backup(){const raw=SaveStore.readLegacy();let old=raw;try{if(raw!==null)old=JSON.parse(raw)}catch(e){}download('yoiboshi-save-backup-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify({date:new Date().toISOString(),oldKey:OLD_KEY,oldSave:old,newKey:KEY,newSave:S},null,2));toast('バックアップファイルを作成しました')}
function downloadSpec(){dialog={title:'実装確認',message:'現在は現代都市UI、星灯調査、加入ガチャ、4レアリティ、別版独立育成、重複による7凸、4役割・4枠編成、ターン制の通常戦闘、各キャラの2スキル、弱点・ブレイク・灯火・共鳴を実装しています。\n\n特殊ボス戦と自動周回にはまだ従来戦闘エンジンを使用します。敵の細部やガチャ確率は検証用です。'};render()}
function dialogMarkup(){const d=dialog;return `<div class="overlay" role="dialog" aria-modal="true"><div class="dialog"><div class="eyebrow">YOIBOSHI CITY</div><h2>${esc(d.title)}</h2><p>${esc(d.message)}</p>${d.html||''}<div style="text-align:right;margin-top:17px"><button class="btn primary" onclick="closeDialog()">閉じる</button>${isSessionLocked()?'<button type="button" class="btn outline" onclick="requestInterrupt()">中断</button>':''}</div></div></div>`}
function closeDialog(){
 const after=pendingStory;
 dialog=null;questActionInProgress=false;romanceSelectionInProgress=false;pendingStory=null;
 if(after?.type==='post'&&!S.storyFlags?.[after.storyId]&&storyAllowed(after.storyId)){
  questStoryFlow=after;openStory(after.storyId);return;
 }
 if(S.onboarding?.enabled&&S.onboarding.stage==='home'&&!onboardingSuppressed){view='home';render();return}render()}
function syncLobbyRail(){requestAnimationFrame(()=>{const rail=document.querySelector('.lobby-people'),current=rail?.querySelector('.lobby-face.active');if(!rail||!current)return;const rr=rail.getBoundingClientRect(),cr=current.getBoundingClientRect();rail.scrollLeft+=cr.left-rr.left-(rr.width-cr.width)/2;})}
const SCREENS=Object.freeze({opening:openingPage,nameEntry:playerNameEntryPage,nameGreeting:playerNameGreetingPage,home,city,investigation:investigationPage,notebook:romanceNotebook,date:dateScenePage,prologue:prologuePage,story:()=>storySession?chapterStoryPage():storyMenu(),roster,unit:unitDetail,training:trainingPage,gacha,talk,records,archive,zankyoBook:()=>typeof zankyoBookPage==='function'?zankyoBookPage():'',achievementsPage});
function installBreathingArt(root){
 const imgs=root.querySelectorAll('.home-backdrop-char,.title-hero img,.spotlight-portrait img,.v675-portrait,.charcard .art img,.v676-talk-portrait>img,.story-character img,.story-character>.expr-character-img,.expr-character-layer img,.team-preview-item .art img,.slot-choice img');
 imgs.forEach((img,index)=>{img.classList.add('breathing-art');img.style.setProperty('--breath-delay',`${(index%11)*-.43}s`);});
}
function showRuntimeFallback(error){
  console.error('[Yoiboshi] Render failed:',error);
  const root=$('app');if(!root)return;
  root.innerHTML='<section class="runtime-fallback" role="alert"><h2>画面を表示できませんでした</h2><p>保存データは削除していません。ホームへ戻って再試行できます。</p><button type="button" onclick="recoverHome()">ホームに戻る</button></section>';
}
function recoverHome(){
  cancelAnimationFrame(activeTimer);battle=null;dialog=null;view='home';
  render();
}
function render(){const _bl=document.getElementById('boot-loading');if(_bl)_bl.remove();

  try {
    if(view==='combat'&&battle&&!battle.done){renderCombatFrame(true);return}
    const screen=SCREENS[view]||SCREENS.home;
    const root=$('app'); if(!root)throw new Error('Missing #app root');
    root.innerHTML=view==='title'?titlePage():['opening','nameEntry','nameGreeting'].includes(view)?screen():mainShell(screen());
    if(!['opening','nameEntry','nameGreeting','title'].includes(view))root.insertAdjacentHTML('beforeend',onboardingGuideMarkup());
    if(activeOnboardGuide()==='map')root.querySelector('.qmap-pin')?.classList.add('onb-target');
    const homeGuide=activeOnboardGuide();
    const homeTabLabels={home_gacha:'ガチャ',home_talk:'交流',home_roster:'キャラ・編成',home_city:'クエスト'};
    if(homeTabLabels[homeGuide])root.querySelectorAll('.sidebar .navbtn,.bottomnav button').forEach(tab=>{if(tab.getAttribute('aria-label')===homeTabLabels[homeGuide])tab.classList.add('onb-nav-target')});
    if(interruptConfirm&&view!=='title')root.insertAdjacentHTML('beforeend',interruptMarkup());
    installBreathingArt(root);
    if(dialog)clearToast();
    if(view==='home')syncLobbyRail();
    AudioDirector.sync(currentAudioContext());
    try{AmbientDirector.sync(currentAudioContext())}catch(_){}
  }catch(error){showRuntimeFallback(error)}
}
// Provisional balance details; approved initial battle camera is 2D top-down, wave-based.
// RE:START F09–F12: combat data and simulation are independent of 2D rendering.
const STAGE_TRAVEL_TIME=2.7;
// v0.6.9.0 enemy-only balance coefficients; ally stats and combat rules are unchanged.
const ENEMY_BALANCE=Object.freeze({q1:Object.freeze({hp:1.4,atk:2}),q2:Object.freeze({hp:1.73,atk:1.96}),q3:Object.freeze({hp:1.95,atk:2.1,eliteHp:.4}),q4:Object.freeze({hp:2.21,atk:2.3,eliteHp:.35}),q5:Object.freeze({hp:1.85,atk:1.7,eliteHp:.4}),q6:Object.freeze({hp:1.85,atk:2.05,eliteHp:.5}),q7:Object.freeze({hp:1.91,atk:2.21}),q8:Object.freeze({hp:1.87,atk:2.19}),q9:Object.freeze({hp:1.68,atk:1.9}),q10:Object.freeze({hp:1.68,atk:1.91}),q11:Object.freeze({hp:1.76,atk:2.0}),q12:Object.freeze({hp:1.55,atk:1.75}),q13:Object.freeze({hp:1.6,atk:1.76}),q14:Object.freeze({hp:1.47,atk:1.62}),q15:Object.freeze({hp:1.5,atk:1.62}),q16:Object.freeze({hp:1.56,atk:1.74}),q17:Object.freeze({hp:1.3,atk:1.6}),q18:Object.freeze({hp:1.3,atk:1.44}),q19:Object.freeze({hp:1.779,atk:1.607}),q20:Object.freeze({hp:1.859,atk:1.673}),q21:Object.freeze({hp:1.823,atk:1.635}),q22:Object.freeze({hp:1.705,atk:1.525}),q23:Object.freeze({hp:1.504,atk:1.342}),q24:Object.freeze({hp:1.597,atk:1.421}),q25:Object.freeze({hp:1.652,atk:1.652}),q26:Object.freeze({hp:1.626,atk:1.626}),q27:Object.freeze({hp:1.26,atk:1.26}),q29:Object.freeze({hp:3.647,atk:3.647}),q30:Object.freeze({hp:1.586,atk:1.586}),q31:Object.freeze({hp:1.6,atk:1.6}),q32:Object.freeze({hp:1.62,atk:1.62}),q33:Object.freeze({hp:1.64,atk:1.64}),q34:Object.freeze({hp:1.3,atk:1.6}),q36:Object.freeze({hp:1.66,atk:1.66}),q37:Object.freeze({hp:1.66,atk:1.66}),q38:Object.freeze({hp:1.68,atk:1.68}),q39:Object.freeze({hp:1.7,atk:1.7}),q40:Object.freeze({hp:1.4,atk:1.6}),q41:Object.freeze({hp:1.47,atk:1.56}),q42:Object.freeze({hp:1.49,atk:1.57}),q43:Object.freeze({hp:1.68,atk:1.7}),q44:Object.freeze({hp:1.7,atk:1.72}),q45:Object.freeze({hp:1.4,atk:1.62}),q46:Object.freeze({hp:1.35,atk:1.66}),q47:Object.freeze({hp:1.6,atk:1.7}),q48:Object.freeze({hp:1.66,atk:1.72}),q49:Object.freeze({hp:1.68,atk:1.72}),q50:Object.freeze({hp:1.7,atk:1.74}),q51:Object.freeze({hp:1.7,atk:1.74}),q53:Object.freeze({hp:3.0,atk:2.6}),q54:Object.freeze({hp:1.72,atk:1.76}),q55:Object.freeze({hp:1.41,atk:1.51}),q56:Object.freeze({hp:1.04,atk:1.12}),q57:Object.freeze({hp:1.04,atk:1.12}),q58:Object.freeze({hp:0.53,atk:0.72}),q59:Object.freeze({hp:1.04,atk:1.12}),q60:Object.freeze({hp:1.04,atk:1.12}),q61:Object.freeze({hp:1.05,atk:1.13}),q62:Object.freeze({hp:1.05,atk:1.13}),q63:Object.freeze({hp:1.05,atk:1.13}),q64:Object.freeze({hp:1.05,atk:1.13}),q65:Object.freeze({hp:0.57,atk:0.61}),q66:Object.freeze({hp:0.57,atk:0.61}),q67:Object.freeze({hp:1.07,atk:1.14}),q68:Object.freeze({hp:1.07,atk:1.14}),q69:Object.freeze({hp:1.07,atk:1.14}),q70:Object.freeze({hp:1.07,atk:1.14}),q71:Object.freeze({hp:0.58,atk:0.62}),q72:Object.freeze({hp:1.07,atk:1.14}),q73:Object.freeze({hp:1.08,atk:1.15}),q74:Object.freeze({hp:1.08,atk:1.15}),q75:Object.freeze({hp:1.08,atk:1.15}),q76:Object.freeze({hp:1.08,atk:1.15}),q77:Object.freeze({hp:0.59,atk:0.62}),q78:Object.freeze({hp:1.08,atk:1.15}),q79:Object.freeze({hp:1.09,atk:1.16}),q80:Object.freeze({hp:1.09,atk:1.16}),q81:Object.freeze({hp:0.55,atk:0.62}),q82:Object.freeze({hp:1.09,atk:1.16}),q83:Object.freeze({hp:0.59,atk:0.63}),q84:Object.freeze({hp:1.09,atk:1.16}),q85:Object.freeze({hp:1.11,atk:1.17}),q86:Object.freeze({hp:1.11,atk:1.17}),q87:Object.freeze({hp:0.6,atk:0.63}),q88:Object.freeze({hp:1.11,atk:1.17}),q89:Object.freeze({hp:0.59,atk:0.64}),q90:Object.freeze({hp:1.11,atk:1.17}),q91:Object.freeze({hp:1.12,atk:1.18}),q92:Object.freeze({hp:1.12,atk:1.18}),q93:Object.freeze({hp:1.12,atk:1.18}),q94:Object.freeze({hp:1.12,atk:1.18}),q95:Object.freeze({hp:0.61,atk:0.64}),q96:Object.freeze({hp:1.12,atk:1.18}),q97:Object.freeze({hp:1.14,atk:1.19}),q98:Object.freeze({hp:1.14,atk:1.19}),q99:Object.freeze({hp:1.14,atk:1.19}),q100:Object.freeze({hp:0.62,atk:0.64}),q101:Object.freeze({hp:0.62,atk:0.64}),q102:Object.freeze({hp:1.14,atk:1.19}),q103:Object.freeze({hp:1.15,atk:1.2}),q104:Object.freeze({hp:1.15,atk:1.2}),q105:Object.freeze({hp:1.15,atk:1.2}),q106:Object.freeze({hp:0.62,atk:0.65}),q107:Object.freeze({hp:0.62,atk:0.65}),q108:Object.freeze({hp:1.15,atk:1.2}),q109:Object.freeze({hp:0.99,atk:1.03}),q110:Object.freeze({hp:0.99,atk:1.03}),q111:Object.freeze({hp:0.84,atk:0.88}),q112:Object.freeze({hp:0.63,atk:0.65}),q113:Object.freeze({hp:0.7,atk:0.73}),q114:Object.freeze({hp:0.99,atk:1.03}),q115:Object.freeze({hp:1.0,atk:1.04}),q116:Object.freeze({hp:0.64,atk:0.66}),q117:Object.freeze({hp:1.0,atk:1.04}),q118:Object.freeze({hp:0.64,atk:0.66}),q119:Object.freeze({hp:0.62,atk:0.66}),q120:Object.freeze({hp:0.85,atk:0.88}),q121:Object.freeze({hp:2.23,atk:2.26}),q122:Object.freeze({hp:2.24,atk:2.27}),q123:Object.freeze({hp:2.25,atk:2.28}),q124:Object.freeze({hp:2.26,atk:2.28}),q125:Object.freeze({hp:2.27,atk:2.29}),q126:Object.freeze({hp:2.3,atk:2.31}),q127:Object.freeze({hp:2.31,atk:2.32}),q128:Object.freeze({hp:2.32,atk:2.33}),q129:Object.freeze({hp:2.33,atk:2.34}),q130:Object.freeze({hp:2.34,atk:2.34}),q131:Object.freeze({hp:2.35,atk:2.35}),q132:Object.freeze({hp:2.38,atk:2.38}),q133:Object.freeze({hp:2.39,atk:2.39}),q134:Object.freeze({hp:2.4,atk:2.4}),q135:Object.freeze({hp:2.41,atk:2.41}),q136:Object.freeze({hp:2.42,atk:2.42}),q137:Object.freeze({hp:2.46,atk:2.46}),q138:Object.freeze({hp:2.43,atk:2.44}),q139:Object.freeze({hp:2.44,atk:2.45}),q140:Object.freeze({hp:2.45,atk:2.46}),q141:Object.freeze({hp:2.46,atk:2.47}),q142:Object.freeze({hp:2.47,atk:2.47}),q143:Object.freeze({hp:2.51,atk:2.51}),q144:Object.freeze({hp:2.48,atk:2.49}),q145:Object.freeze({hp:2.49,atk:2.5}),q146:Object.freeze({hp:2.5,atk:2.51}),q147:Object.freeze({hp:2.51,atk:2.52}),q148:Object.freeze({hp:2.52,atk:2.52}),q149:Object.freeze({hp:2.56,atk:2.56}),q150:Object.freeze({hp:2.53,atk:2.54}),q151:Object.freeze({hp:2.54,atk:2.55}),q152:Object.freeze({hp:2.55,atk:2.56}),q153:Object.freeze({hp:2.56,atk:2.57}),q154:Object.freeze({hp:2.57,atk:2.57}),q155:Object.freeze({hp:2.61,atk:2.61}),q156:Object.freeze({hp:2.58,atk:2.59}),q157:Object.freeze({hp:2.59,atk:2.6}),q158:Object.freeze({hp:2.6,atk:2.61}),q159:Object.freeze({hp:2.61,atk:2.62}),q160:Object.freeze({hp:2.62,atk:2.62}),q161:Object.freeze({hp:2.66,atk:2.66}),q162:Object.freeze({hp:2.63,atk:2.64}),q163:Object.freeze({hp:2.64,atk:2.65}),q164:Object.freeze({hp:2.65,atk:2.66}),q165:Object.freeze({hp:2.66,atk:2.67}),q166:Object.freeze({hp:2.67,atk:2.67}),q167:Object.freeze({hp:2.71,atk:2.71}),q168:Object.freeze({hp:2.68,atk:2.69}),q169:Object.freeze({hp:2.69,atk:2.7}),q170:Object.freeze({hp:2.7,atk:2.71}),q171:Object.freeze({hp:2.71,atk:2.72}),q172:Object.freeze({hp:2.72,atk:2.72}),q173:Object.freeze({hp:2.8,atk:2.78}),q174:Object.freeze({hp:2.73,atk:2.74}),q175:Object.freeze({hp:2.74,atk:2.75}),q176:Object.freeze({hp:2.75,atk:2.76}),q177:Object.freeze({hp:2.76,atk:2.77}),q178:Object.freeze({hp:2.77,atk:2.77}),q179:Object.freeze({hp:2.81,atk:2.81}),q180:Object.freeze({hp:2.78,atk:2.79}),q181:Object.freeze({hp:2.79,atk:2.8}),q182:Object.freeze({hp:2.8,atk:2.81}),q183:Object.freeze({hp:2.81,atk:2.82}),q184:Object.freeze({hp:2.82,atk:2.82}),q185:Object.freeze({hp:2.86,atk:2.86}),q186:Object.freeze({hp:2.83,atk:2.84}),q187:Object.freeze({hp:2.84,atk:2.85}),q188:Object.freeze({hp:2.85,atk:2.86}),q189:Object.freeze({hp:2.86,atk:2.87}),q190:Object.freeze({hp:2.87,atk:2.87}),q191:Object.freeze({hp:2.91,atk:2.91}),q192:Object.freeze({hp:2.88,atk:2.89}),q193:Object.freeze({hp:2.89,atk:2.9}),q194:Object.freeze({hp:2.9,atk:2.91}),q195:Object.freeze({hp:2.91,atk:2.92}),q196:Object.freeze({hp:2.92,atk:2.92}),q197:Object.freeze({hp:2.96,atk:2.96}),q198:Object.freeze({hp:2.93,atk:2.94}),q199:Object.freeze({hp:2.94,atk:2.95}),q200:Object.freeze({hp:2.95,atk:2.96}),q201:Object.freeze({hp:2.96,atk:2.97}),q202:Object.freeze({hp:2.97,atk:2.97}),q203:Object.freeze({hp:3.01,atk:3.01}),q204:Object.freeze({hp:2.98,atk:2.99}),q205:Object.freeze({hp:2.99,atk:3.0}),q206:Object.freeze({hp:3.0,atk:3.01}),q207:Object.freeze({hp:3.01,atk:3.02}),q208:Object.freeze({hp:3.02,atk:3.02}),q209:Object.freeze({hp:3.06,atk:3.06}),q210:Object.freeze({hp:3.03,atk:3.04}),q211:Object.freeze({hp:3.04,atk:3.05}),q212:Object.freeze({hp:3.05,atk:3.06}),q213:Object.freeze({hp:3.06,atk:3.07}),q214:Object.freeze({hp:3.07,atk:3.07}),q215:Object.freeze({hp:3.11,atk:3.11}),q216:Object.freeze({hp:3.08,atk:3.09}),q217:Object.freeze({hp:3.09,atk:3.1}),q218:Object.freeze({hp:3.1,atk:3.11}),q219:Object.freeze({hp:3.11,atk:3.12}),q220:Object.freeze({hp:3.12,atk:3.12}),q221:Object.freeze({hp:3.16,atk:3.16}),q222:Object.freeze({hp:3.13,atk:3.14}),q223:Object.freeze({hp:3.14,atk:3.15}),q224:Object.freeze({hp:3.15,atk:3.16}),q225:Object.freeze({hp:3.16,atk:3.17}),q226:Object.freeze({hp:3.2,atk:3.2}),q227:Object.freeze({hp:3.18,atk:3.18}),q228:Object.freeze({hp:3.18,atk:3.19}),q229:Object.freeze({hp:3.19,atk:3.2}),q230:Object.freeze({hp:3.2,atk:3.21}),q231:Object.freeze({hp:3.21,atk:3.22}),q232:Object.freeze({hp:3.22,atk:3.22}),q233:Object.freeze({hp:3.28,atk:3.27}),q234:Object.freeze({hp:3.23,atk:3.24}),q235:Object.freeze({hp:3.24,atk:3.25}),q236:Object.freeze({hp:3.25,atk:3.26}),q237:Object.freeze({hp:3.26,atk:3.27}),q238:Object.freeze({hp:3.27,atk:3.27}),q239:Object.freeze({hp:3.31,atk:3.31}),q240:Object.freeze({hp:3.28,atk:3.29}),q241:Object.freeze({hp:3.29,atk:3.3}),q242:Object.freeze({hp:3.3,atk:3.31}),q243:Object.freeze({hp:3.31,atk:3.32}),q244:Object.freeze({hp:3.32,atk:3.32}),q245:Object.freeze({hp:3.36,atk:3.36}),q246:Object.freeze({hp:3.33,atk:3.34}),q247:Object.freeze({hp:3.34,atk:3.35}),q248:Object.freeze({hp:3.35,atk:3.36}),q249:Object.freeze({hp:3.36,atk:3.37}),q250:Object.freeze({hp:3.37,atk:3.37}),q251:Object.freeze({hp:3.41,atk:3.41}),q252:Object.freeze({hp:3.38,atk:3.39}),q253:Object.freeze({hp:3.39,atk:3.4}),q254:Object.freeze({hp:3.4,atk:3.41}),q255:Object.freeze({hp:3.41,atk:3.42}),q256:Object.freeze({hp:3.42,atk:3.42}),q257:Object.freeze({hp:3.46,atk:3.46}),q258:Object.freeze({hp:3.43,atk:3.44}),q259:Object.freeze({hp:3.44,atk:3.45}),q260:Object.freeze({hp:3.45,atk:3.46}),q261:Object.freeze({hp:3.46,atk:3.47}),q262:Object.freeze({hp:3.47,atk:3.47}),q263:Object.freeze({hp:3.51,atk:3.51}),q264:Object.freeze({hp:3.48,atk:3.49}),q265:Object.freeze({hp:3.49,atk:3.5}),q266:Object.freeze({hp:3.5,atk:3.51}),q267:Object.freeze({hp:3.54,atk:3.54}),q268:Object.freeze({hp:3.51,atk:3.52}),q269:Object.freeze({hp:3.52,atk:3.53}),q270:Object.freeze({hp:3.56,atk:3.56}),q271:Object.freeze({hp:3.57,atk:3.57}),q272:Object.freeze({hp:3.58,atk:3.59}),q273:Object.freeze({hp:3.62,atk:3.62}),q274:Object.freeze({hp:3.7,atk:3.7}),q275:Object.freeze({hp:3.6,atk:3.61}),q276:Object.freeze({hp:3.59,atk:3.6}),q277:Object.freeze({hp:3.6,atk:3.61}),q278:Object.freeze({hp:3.61,atk:3.62}),q279:Object.freeze({hp:3.65,atk:3.65}),q280:Object.freeze({hp:3.62,atk:3.63}),q281:Object.freeze({hp:3.66,atk:3.66}),q282:Object.freeze({hp:3.64,atk:3.65}),q283:Object.freeze({hp:3.67,atk:3.67}),q284:Object.freeze({hp:3.68,atk:3.69}),q285:Object.freeze({hp:3.72,atk:3.72}),q286:Object.freeze({hp:3.69,atk:3.7}),q287:Object.freeze({hp:3.85,atk:3.85}),q288:Object.freeze({hp:3.7,atk:3.71}),q289:Object.freeze({hp:3.72,atk:3.72}),q290:Object.freeze({hp:3.73,atk:3.74}),q291:Object.freeze({hp:3.8,atk:3.8}),q292:Object.freeze({hp:3.74,atk:3.75}),q293:Object.freeze({hp:3.75,atk:3.76}),q294:Object.freeze({hp:3.74,atk:3.75}),q295:Object.freeze({hp:3.75,atk:3.76}),q296:Object.freeze({hp:3.76,atk:3.77}),q297:Object.freeze({hp:3.79,atk:3.79}),q298:Object.freeze({hp:3.77,atk:3.78}),q299:Object.freeze({hp:3.8,atk:3.8}),q300:Object.freeze({hp:3.82,atk:3.82}),q301:Object.freeze({hp:3.83,atk:3.84}),q302:Object.freeze({hp:3.84,atk:3.85}),q303:Object.freeze({hp:3.84,atk:3.85}),q304:Object.freeze({hp:3.85,atk:3.86}),q305:Object.freeze({hp:3.85,atk:3.86}),q306:Object.freeze({hp:3.86,atk:3.87}),q307:Object.freeze({hp:3.87,atk:3.88}),q308:Object.freeze({hp:3.87,atk:3.88}),q309:Object.freeze({hp:3.88,atk:3.89}),q310:Object.freeze({hp:3.88,atk:3.89}),q311:Object.freeze({hp:3.89,atk:3.9}),q312:Object.freeze({hp:3.9,atk:3.91}),q313:Object.freeze({hp:3.9,atk:3.91}),q314:Object.freeze({hp:3.91,atk:3.92}),q315:Object.freeze({hp:3.91,atk:3.92}),q316:Object.freeze({hp:3.92,atk:3.93}),q317:Object.freeze({hp:3.93,atk:3.94}),q318:Object.freeze({hp:3.93,atk:3.94}),q319:Object.freeze({hp:3.94,atk:3.95}),q320:Object.freeze({hp:3.94,atk:3.95}),q321:Object.freeze({hp:3.95,atk:3.96}),q322:Object.freeze({hp:3.96,atk:3.97}),q323:Object.freeze({hp:3.96,atk:3.97}),q324:Object.freeze({hp:3.97,atk:3.98}),q325:Object.freeze({hp:3.97,atk:3.98}),q326:Object.freeze({hp:3.98,atk:3.99}),q327:Object.freeze({hp:3.99,atk:4.0}),q328:Object.freeze({hp:3.99,atk:4.0}),q329:Object.freeze({hp:4.0,atk:4.01}),q330:Object.freeze({hp:4.0,atk:4.01}),q331:Object.freeze({hp:4.01,atk:4.02}),q332:Object.freeze({hp:4.02,atk:4.03}),q333:Object.freeze({hp:4.02,atk:4.03}),q334:Object.freeze({hp:4.03,atk:4.04}),q335:Object.freeze({hp:4.03,atk:4.04}),q336:Object.freeze({hp:4.04,atk:4.05}),q337:Object.freeze({hp:4.05,atk:4.06}),q338:Object.freeze({hp:4.05,atk:4.06}),q339:Object.freeze({hp:4.06,atk:4.07}),q340:Object.freeze({hp:4.06,atk:4.07}),q341:Object.freeze({hp:4.0,atk:4.0}),q342:Object.freeze({hp:4.08,atk:4.09}),q343:Object.freeze({hp:4.08,atk:4.09}),q344:Object.freeze({hp:4.09,atk:4.1}),q345:Object.freeze({hp:4.09,atk:4.1}),q346:Object.freeze({hp:4.1,atk:4.11}),q347:Object.freeze({hp:4.05,atk:4.05}),q348:Object.freeze({hp:4.11,atk:4.12}),q349:Object.freeze({hp:4.12,atk:4.13}),q350:Object.freeze({hp:4.12,atk:4.13}),q351:Object.freeze({hp:4.13,atk:4.14}),q352:Object.freeze({hp:4.14,atk:4.15}),q353:Object.freeze({hp:4.14,atk:4.15}),q354:Object.freeze({hp:4.15,atk:4.16}),q355:Object.freeze({hp:4.15,atk:4.16}),q356:Object.freeze({hp:4.16,atk:4.17}),q357:Object.freeze({hp:4.17,atk:4.18}),q358:Object.freeze({hp:4.17,atk:4.18}),q359:Object.freeze({hp:4.18,atk:4.19}),q360:Object.freeze({hp:4.18,atk:4.19}),q361:Object.freeze({hp:4.19,atk:4.2}),q362:Object.freeze({hp:4.195,atk:4.205}),q363:Object.freeze({hp:4.2,atk:4.21}),q364:Object.freeze({hp:4.205,atk:4.215}),q365:Object.freeze({hp:4.21,atk:4.22}),q366:Object.freeze({hp:4.215,atk:4.225}),q367:Object.freeze({hp:4.22,atk:4.23}),q368:Object.freeze({hp:4.225,atk:4.235}),q369:Object.freeze({hp:4.23,atk:4.24}),q370:Object.freeze({hp:4.235,atk:4.245}),q371:Object.freeze({hp:4.24,atk:4.25}),q372:Object.freeze({hp:4.245,atk:4.255}),q373:Object.freeze({hp:4.25,atk:4.26}),q374:Object.freeze({hp:4.255,atk:4.265}),q375:Object.freeze({hp:4.26,atk:4.27}),q376:Object.freeze({hp:4.265,atk:4.275}),q377:Object.freeze({hp:4.27,atk:4.28}),q378:Object.freeze({hp:4.275,atk:4.285}),q379:Object.freeze({hp:4.28,atk:4.29}),q380:Object.freeze({hp:4.285,atk:4.295}),q381:Object.freeze({hp:4.29,atk:4.3}),q382:Object.freeze({hp:4.295,atk:4.305}),q383:Object.freeze({hp:4.3,atk:4.31}),q384:Object.freeze({hp:4.305,atk:4.315}),q385:Object.freeze({hp:4.31,atk:4.32}),q386:Object.freeze({hp:4.315,atk:4.325}),q387:Object.freeze({hp:4.32,atk:4.33}),q388:Object.freeze({hp:4.325,atk:4.335}),q389:Object.freeze({hp:4.33,atk:4.34}),q390:Object.freeze({hp:4.335,atk:4.345}),q391:Object.freeze({hp:4.34,atk:4.35}),q392:Object.freeze({hp:4.345,atk:4.355}),q393:Object.freeze({hp:4.35,atk:4.36}),q394:Object.freeze({hp:4.355,atk:4.365}),q395:Object.freeze({hp:4.36,atk:4.37}),q396:Object.freeze({hp:4.365,atk:4.375}),q397:Object.freeze({hp:4.37,atk:4.38}),q398:Object.freeze({hp:4.375,atk:4.385}),q399:Object.freeze({hp:4.38,atk:4.39}),q400:Object.freeze({hp:4.385,atk:4.395}),q401:Object.freeze({hp:4.39,atk:4.4}),q402:Object.freeze({hp:4.395,atk:4.405}),q403:Object.freeze({hp:4.4,atk:4.41}),q404:Object.freeze({hp:4.405,atk:4.415}),q405:Object.freeze({hp:4.41,atk:4.42}),q406:Object.freeze({hp:4.415,atk:4.425}),q407:Object.freeze({hp:4.42,atk:4.43}),q408:Object.freeze({hp:4.425,atk:4.435}),q409:Object.freeze({hp:4.43,atk:4.44}),q410:Object.freeze({hp:4.435,atk:4.445}),q411:Object.freeze({hp:4.44,atk:4.45}),q412:Object.freeze({hp:4.445,atk:4.455}),q413:Object.freeze({hp:4.45,atk:4.46}),q414:Object.freeze({hp:4.455,atk:4.465}),q415:Object.freeze({hp:4.46,atk:4.47}),q416:Object.freeze({hp:4.465,atk:4.475}),q417:Object.freeze({hp:4.47,atk:4.48}),q418:Object.freeze({hp:4.475,atk:4.485}),q419:Object.freeze({hp:4.48,atk:4.49}),q420:Object.freeze({hp:4.485,atk:4.495}),q421:Object.freeze({hp:4.49,atk:4.5}),q422:Object.freeze({hp:4.495,atk:4.505}),q423:Object.freeze({hp:4.5,atk:4.51}),q424:Object.freeze({hp:4.505,atk:4.515}),q425:Object.freeze({hp:4.51,atk:4.52}),q426:Object.freeze({hp:4.515,atk:4.525}),q427:Object.freeze({hp:4.52,atk:4.53}),q428:Object.freeze({hp:4.525,atk:4.535}),q429:Object.freeze({hp:4.53,atk:4.54}),q430:Object.freeze({hp:4.535,atk:4.545}),q431:Object.freeze({hp:4.54,atk:4.55}),q432:Object.freeze({hp:4.545,atk:4.555}),q433:Object.freeze({hp:4.55,atk:4.56}),q434:Object.freeze({hp:4.555,atk:4.565}),q435:Object.freeze({hp:4.56,atk:4.57}),q436:Object.freeze({hp:4.565,atk:4.575}),q437:Object.freeze({hp:4.57,atk:4.58}),q438:Object.freeze({hp:4.575,atk:4.585}),q439:Object.freeze({hp:4.58,atk:4.59}),q440:Object.freeze({hp:4.585,atk:4.595}),q441:Object.freeze({hp:4.59,atk:4.6}),q442:Object.freeze({hp:4.595,atk:4.605}),q443:Object.freeze({hp:4.6,atk:4.61}),q444:Object.freeze({hp:4.605,atk:4.615}),q445:Object.freeze({hp:4.61,atk:4.62}),q446:Object.freeze({hp:4.615,atk:4.625}),q447:Object.freeze({hp:4.62,atk:4.63}),q448:Object.freeze({hp:4.625,atk:4.635}),q449:Object.freeze({hp:4.63,atk:4.64}),q450:Object.freeze({hp:4.635,atk:4.645}),q451:Object.freeze({hp:4.64,atk:4.65}),q452:Object.freeze({hp:4.645,atk:4.655}),q453:Object.freeze({hp:4.65,atk:4.66}),q454:Object.freeze({hp:4.655,atk:4.665}),q455:Object.freeze({hp:4.66,atk:4.67}),q456:Object.freeze({hp:4.665,atk:4.675}),q457:Object.freeze({hp:4.67,atk:4.68}),q458:Object.freeze({hp:4.675,atk:4.685}),q459:Object.freeze({hp:4.68,atk:4.69}),q460:Object.freeze({hp:4.685,atk:4.695}),q461:Object.freeze({hp:4.69,atk:4.7}),q462:Object.freeze({hp:4.695,atk:4.705}),q463:Object.freeze({hp:4.7,atk:4.71}),q464:Object.freeze({hp:4.705,atk:4.715}),q465:Object.freeze({hp:4.71,atk:4.72}),q466:Object.freeze({hp:4.715,atk:4.725}),q467:Object.freeze({hp:4.72,atk:4.73}),q468:Object.freeze({hp:4.725,atk:4.735}),q469:Object.freeze({hp:4.73,atk:4.74}),q470:Object.freeze({hp:4.735,atk:4.745}),q471:Object.freeze({hp:4.74,atk:4.75}),q472:Object.freeze({hp:4.745,atk:4.755}),q473:Object.freeze({hp:4.75,atk:4.76}),q474:Object.freeze({hp:4.755,atk:4.765}),q475:Object.freeze({hp:4.76,atk:4.77}),q476:Object.freeze({hp:4.765,atk:4.775}),q477:Object.freeze({hp:4.77,atk:4.78}),q478:Object.freeze({hp:4.775,atk:4.785}),q479:Object.freeze({hp:4.78,atk:4.79}),q480:Object.freeze({hp:4.785,atk:4.795}),q481:Object.freeze({hp:4.79,atk:4.8}),q482:Object.freeze({hp:4.795,atk:4.805}),q483:Object.freeze({hp:4.8,atk:4.81}),q484:Object.freeze({hp:4.805,atk:4.815}),q485:Object.freeze({hp:4.81,atk:4.82}),q486:Object.freeze({hp:4.815,atk:4.825}),q487:Object.freeze({hp:4.82,atk:4.83}),q488:Object.freeze({hp:4.825,atk:4.835}),q489:Object.freeze({hp:4.83,atk:4.84}),q490:Object.freeze({hp:4.835,atk:4.845}),q491:Object.freeze({hp:4.84,atk:4.85}),q492:Object.freeze({hp:4.845,atk:4.855}),q493:Object.freeze({hp:4.85,atk:4.86}),q494:Object.freeze({hp:4.855,atk:4.865}),q495:Object.freeze({hp:4.86,atk:4.87}),q496:Object.freeze({hp:4.865,atk:4.875}),q497:Object.freeze({hp:4.87,atk:4.88}),q498:Object.freeze({hp:4.875,atk:4.885}),q499:Object.freeze({hp:4.88,atk:4.89}),q500:Object.freeze({hp:4.885,atk:4.895}),q501:Object.freeze({hp:4.89,atk:4.9}),q502:Object.freeze({hp:4.895,atk:4.905}),q503:Object.freeze({hp:4.9,atk:4.91}),q504:Object.freeze({hp:4.905,atk:4.915}),q505:Object.freeze({hp:4.91,atk:4.92}),q506:Object.freeze({hp:4.915,atk:4.925}),q507:Object.freeze({hp:4.92,atk:4.93}),q508:Object.freeze({hp:4.925,atk:4.935}),q509:Object.freeze({hp:4.93,atk:4.94}),q510:Object.freeze({hp:4.935,atk:4.945}),q511:Object.freeze({hp:4.94,atk:4.95}),q512:Object.freeze({hp:4.945,atk:4.955}),q513:Object.freeze({hp:4.95,atk:4.96}),q514:Object.freeze({hp:4.955,atk:4.965}),q515:Object.freeze({hp:4.96,atk:4.97}),q516:Object.freeze({hp:4.965,atk:4.975}),q517:Object.freeze({hp:4.97,atk:4.98}),q518:Object.freeze({hp:4.975,atk:4.985}),q519:Object.freeze({hp:4.98,atk:4.99}),q520:Object.freeze({hp:4.985,atk:4.995}),q521:Object.freeze({hp:4.99,atk:5.0}),q522:Object.freeze({hp:4.995,atk:5.005}),q523:Object.freeze({hp:5.0,atk:5.01}),q524:Object.freeze({hp:5.005,atk:5.015}),q525:Object.freeze({hp:5.01,atk:5.02}),q526:Object.freeze({hp:5.015,atk:5.025}),q527:Object.freeze({hp:5.02,atk:5.03}),q528:Object.freeze({hp:5.025,atk:5.035}),q529:Object.freeze({hp:5.03,atk:5.04}),q530:Object.freeze({hp:5.035,atk:5.045}),q531:Object.freeze({hp:5.04,atk:5.05}),q532:Object.freeze({hp:5.045,atk:5.055}),q533:Object.freeze({hp:5.05,atk:5.06}),q534:Object.freeze({hp:5.055,atk:5.065}),q535:Object.freeze({hp:5.06,atk:5.07}),q536:Object.freeze({hp:5.065,atk:5.075}),q537:Object.freeze({hp:5.07,atk:5.08}),q538:Object.freeze({hp:5.075,atk:5.085}),q539:Object.freeze({hp:5.08,atk:5.09}),q540:Object.freeze({hp:5.085,atk:5.095}),q541:Object.freeze({hp:5.09,atk:5.1}),q542:Object.freeze({hp:5.095,atk:5.105}),q543:Object.freeze({hp:5.1,atk:5.11}),q544:Object.freeze({hp:5.105,atk:5.115}),q545:Object.freeze({hp:5.11,atk:5.12}),q546:Object.freeze({hp:5.115,atk:5.125}),q547:Object.freeze({hp:5.12,atk:5.13}),q548:Object.freeze({hp:5.125,atk:5.135}),q549:Object.freeze({hp:5.13,atk:5.14}),q550:Object.freeze({hp:5.135,atk:5.145}),q551:Object.freeze({hp:5.14,atk:5.15}),q552:Object.freeze({hp:5.145,atk:5.155}),q553:Object.freeze({hp:5.15,atk:5.16}),q554:Object.freeze({hp:5.155,atk:5.165}),q555:Object.freeze({hp:5.16,atk:5.17}),q556:Object.freeze({hp:5.165,atk:5.175}),q557:Object.freeze({hp:5.17,atk:5.18}),q558:Object.freeze({hp:5.175,atk:5.185}),q559:Object.freeze({hp:5.18,atk:5.19}),q560:Object.freeze({hp:5.185,atk:5.195}),q561:Object.freeze({hp:5.19,atk:5.2}),q562:Object.freeze({hp:5.195,atk:5.205}),q563:Object.freeze({hp:5.2,atk:5.21}),q564:Object.freeze({hp:5.205,atk:5.215}),q565:Object.freeze({hp:5.21,atk:5.22}),q566:Object.freeze({hp:5.215,atk:5.225}),q567:Object.freeze({hp:5.22,atk:5.23}),q568:Object.freeze({hp:5.225,atk:5.235}),q569:Object.freeze({hp:5.23,atk:5.24}),q570:Object.freeze({hp:5.235,atk:5.245}),q571:Object.freeze({hp:5.24,atk:5.25}),q572:Object.freeze({hp:5.245,atk:5.255}),q573:Object.freeze({hp:5.25,atk:5.26}),q574:Object.freeze({hp:5.255,atk:5.265}),q575:Object.freeze({hp:5.26,atk:5.27}),q576:Object.freeze({hp:5.265,atk:5.275}),q577:Object.freeze({hp:5.27,atk:5.28}),q578:Object.freeze({hp:5.275,atk:5.285}),q579:Object.freeze({hp:5.28,atk:5.29}),q580:Object.freeze({hp:5.285,atk:5.295}),q581:Object.freeze({hp:5.29,atk:5.3}),q582:Object.freeze({hp:5.295,atk:5.305}),q583:Object.freeze({hp:5.3,atk:5.31}),q584:Object.freeze({hp:5.305,atk:5.315}),q585:Object.freeze({hp:5.31,atk:5.32}),q586:Object.freeze({hp:5.315,atk:5.325}),q587:Object.freeze({hp:5.32,atk:5.33}),q588:Object.freeze({hp:5.325,atk:5.335}),q589:Object.freeze({hp:5.33,atk:5.34}),q590:Object.freeze({hp:5.335,atk:5.345}),q591:Object.freeze({hp:5.34,atk:5.35}),q592:Object.freeze({hp:5.345,atk:5.355}),q593:Object.freeze({hp:5.35,atk:5.36}),q594:Object.freeze({hp:5.355,atk:5.365}),q595:Object.freeze({hp:5.36,atk:5.37}),q596:Object.freeze({hp:5.365,atk:5.375}),q597:Object.freeze({hp:5.37,atk:5.38}),q598:Object.freeze({hp:5.375,atk:5.385}),q599:Object.freeze({hp:5.38,atk:5.39}),q600:Object.freeze({hp:5.385,atk:5.395}),q601:Object.freeze({hp:5.39,atk:5.4}),q602:Object.freeze({hp:5.395,atk:5.405}),q603:Object.freeze({hp:5.4,atk:5.41}),q604:Object.freeze({hp:5.405,atk:5.415}),q605:Object.freeze({hp:5.41,atk:5.42}),q606:Object.freeze({hp:5.415,atk:5.425}),q607:Object.freeze({hp:5.42,atk:5.43}),q608:Object.freeze({hp:5.425,atk:5.435}),q609:Object.freeze({hp:5.43,atk:5.44}),q610:Object.freeze({hp:5.435,atk:5.445}),q611:Object.freeze({hp:5.44,atk:5.45}),q612:Object.freeze({hp:5.445,atk:5.455}),q613:Object.freeze({hp:5.45,atk:5.46}),q614:Object.freeze({hp:5.455,atk:5.465}),q615:Object.freeze({hp:5.46,atk:5.47}),q616:Object.freeze({hp:5.465,atk:5.475}),q617:Object.freeze({hp:5.47,atk:5.48}),q618:Object.freeze({hp:5.475,atk:5.485}),q619:Object.freeze({hp:5.48,atk:5.49}),q620:Object.freeze({hp:5.485,atk:5.495}),q621:Object.freeze({hp:5.49,atk:5.5}),q622:Object.freeze({hp:5.495,atk:5.505}),q623:Object.freeze({hp:5.5,atk:5.51}),q624:Object.freeze({hp:5.505,atk:5.515}),q625:Object.freeze({hp:5.51,atk:5.52}),q626:Object.freeze({hp:5.515,atk:5.525}),q627:Object.freeze({hp:5.52,atk:5.53}),q628:Object.freeze({hp:5.525,atk:5.535}),q629:Object.freeze({hp:5.53,atk:5.54}),q630:Object.freeze({hp:5.535,atk:5.545}),q631:Object.freeze({hp:5.54,atk:5.55}),q632:Object.freeze({hp:5.545,atk:5.555}),q633:Object.freeze({hp:5.55,atk:5.56}),q634:Object.freeze({hp:5.555,atk:5.565}),q635:Object.freeze({hp:5.56,atk:5.57}),q636:Object.freeze({hp:5.565,atk:5.575}),q637:Object.freeze({hp:5.57,atk:5.58}),q638:Object.freeze({hp:5.575,atk:5.585}),q639:Object.freeze({hp:5.58,atk:5.59}),q640:Object.freeze({hp:5.585,atk:5.595}),q641:Object.freeze({hp:5.59,atk:5.6}),q642:Object.freeze({hp:5.595,atk:5.605}),q643:Object.freeze({hp:5.6,atk:5.61}),q644:Object.freeze({hp:5.605,atk:5.615}),q645:Object.freeze({hp:5.61,atk:5.62}),q646:Object.freeze({hp:5.615,atk:5.625}),q647:Object.freeze({hp:5.62,atk:5.63}),q648:Object.freeze({hp:5.625,atk:5.635}),q649:Object.freeze({hp:5.63,atk:5.64}),q650:Object.freeze({hp:5.635,atk:5.645}),q651:Object.freeze({hp:5.64,atk:5.65}),q652:Object.freeze({hp:5.645,atk:5.655}),q653:Object.freeze({hp:5.65,atk:5.66}),q654:Object.freeze({hp:5.655,atk:5.665}),q655:Object.freeze({hp:5.66,atk:5.67}),q656:Object.freeze({hp:5.665,atk:5.675}),q657:Object.freeze({hp:5.67,atk:5.68}),q658:Object.freeze({hp:5.675,atk:5.685}),q659:Object.freeze({hp:5.68,atk:5.69}),q660:Object.freeze({hp:5.685,atk:5.695}),q661:Object.freeze({hp:5.69,atk:5.7}),q662:Object.freeze({hp:5.695,atk:5.705}),q663:Object.freeze({hp:5.7,atk:5.71}),q664:Object.freeze({hp:5.705,atk:5.715}),q665:Object.freeze({hp:5.71,atk:5.72}),q666:Object.freeze({hp:5.715,atk:5.725}),q667:Object.freeze({hp:5.72,atk:5.73}),q668:Object.freeze({hp:5.725,atk:5.735}),q669:Object.freeze({hp:5.73,atk:5.74}),q670:Object.freeze({hp:5.735,atk:5.745}),q671:Object.freeze({hp:5.74,atk:5.75}),q672:Object.freeze({hp:5.745,atk:5.755}),q673:Object.freeze({hp:5.75,atk:5.76}),q674:Object.freeze({hp:5.755,atk:5.765}),q675:Object.freeze({hp:5.76,atk:5.77}),q676:Object.freeze({hp:5.765,atk:5.775}),q677:Object.freeze({hp:5.77,atk:5.78}),q678:Object.freeze({hp:5.775,atk:5.785}),q679:Object.freeze({hp:5.78,atk:5.79}),q680:Object.freeze({hp:5.785,atk:5.795}),q681:Object.freeze({hp:5.79,atk:5.8}),q682:Object.freeze({hp:5.795,atk:5.805}),q683:Object.freeze({hp:5.8,atk:5.81}),q684:Object.freeze({hp:5.805,atk:5.815}),q685:Object.freeze({hp:5.81,atk:5.82}),q686:Object.freeze({hp:5.815,atk:5.825}),q687:Object.freeze({hp:5.82,atk:5.83}),q688:Object.freeze({hp:5.825,atk:5.835}),q689:Object.freeze({hp:5.83,atk:5.84}),q690:Object.freeze({hp:5.835,atk:5.845}),q691:Object.freeze({hp:5.84,atk:5.85}),q692:Object.freeze({hp:5.845,atk:5.855}),q693:Object.freeze({hp:5.85,atk:5.86}),q694:Object.freeze({hp:5.855,atk:5.865}),q695:Object.freeze({hp:5.86,atk:5.87}),q696:Object.freeze({hp:5.865,atk:5.875}),q697:Object.freeze({hp:5.87,atk:5.88}),q698:Object.freeze({hp:5.875,atk:5.885}),q699:Object.freeze({hp:5.88,atk:5.89}),q700:Object.freeze({hp:5.885,atk:5.895}),q701:Object.freeze({hp:5.89,atk:5.9}),q702:Object.freeze({hp:5.895,atk:5.905}),q703:Object.freeze({hp:5.9,atk:5.91}),q704:Object.freeze({hp:5.905,atk:5.915}),q705:Object.freeze({hp:5.91,atk:5.92}),q706:Object.freeze({hp:5.915,atk:5.925}),q707:Object.freeze({hp:5.92,atk:5.93}),q708:Object.freeze({hp:5.925,atk:5.935}),q709:Object.freeze({hp:5.93,atk:5.94}),q710:Object.freeze({hp:5.935,atk:5.945}),q711:Object.freeze({hp:5.94,atk:5.95}),q712:Object.freeze({hp:5.945,atk:5.955}),q713:Object.freeze({hp:5.95,atk:5.96}),q714:Object.freeze({hp:5.955,atk:5.965}),q715:Object.freeze({hp:5.96,atk:5.97}),q716:Object.freeze({hp:5.965,atk:5.975}),q717:Object.freeze({hp:5.97,atk:5.98}),q718:Object.freeze({hp:5.975,atk:5.985}),q719:Object.freeze({hp:5.98,atk:5.99}),q720:Object.freeze({hp:5.985,atk:5.995}),q721:Object.freeze({hp:5.99,atk:6.0}),q722:Object.freeze({hp:5.995,atk:6.005}),q723:Object.freeze({hp:6.0,atk:6.01}),q724:Object.freeze({hp:6.005,atk:6.015}),q725:Object.freeze({hp:6.01,atk:6.02}),q726:Object.freeze({hp:6.015,atk:6.025}),q727:Object.freeze({hp:6.02,atk:6.03}),q728:Object.freeze({hp:6.025,atk:6.035}),q729:Object.freeze({hp:6.03,atk:6.04}),q730:Object.freeze({hp:6.035,atk:6.045}),q731:Object.freeze({hp:6.04,atk:6.05}),q732:Object.freeze({hp:6.045,atk:6.055}),q733:Object.freeze({hp:6.05,atk:6.06}),q734:Object.freeze({hp:6.055,atk:6.065}),q735:Object.freeze({hp:6.06,atk:6.07}),q736:Object.freeze({hp:6.065,atk:6.075}),q737:Object.freeze({hp:6.07,atk:6.08}),q738:Object.freeze({hp:6.075,atk:6.085}),q739:Object.freeze({hp:6.08,atk:6.09}),q740:Object.freeze({hp:6.085,atk:6.095}),q741:Object.freeze({hp:6.09,atk:6.1}),q742:Object.freeze({hp:6.095,atk:6.105}),q743:Object.freeze({hp:6.1,atk:6.11}),q744:Object.freeze({hp:6.105,atk:6.115}),q745:Object.freeze({hp:6.11,atk:6.12}),q746:Object.freeze({hp:6.115,atk:6.125}),q747:Object.freeze({hp:6.12,atk:6.13}),q748:Object.freeze({hp:6.125,atk:6.135}),q749:Object.freeze({hp:6.13,atk:6.14}),q750:Object.freeze({hp:6.135,atk:6.145}),q751:Object.freeze({hp:6.14,atk:6.15}),q752:Object.freeze({hp:6.145,atk:6.155}),q753:Object.freeze({hp:6.15,atk:6.16}),q754:Object.freeze({hp:6.155,atk:6.165}),q755:Object.freeze({hp:6.16,atk:6.17}),q756:Object.freeze({hp:6.165,atk:6.175}),q757:Object.freeze({hp:6.17,atk:6.18}),q758:Object.freeze({hp:6.175,atk:6.185}),q759:Object.freeze({hp:6.18,atk:6.19}),q760:Object.freeze({hp:6.185,atk:6.195}),q761:Object.freeze({hp:6.19,atk:6.2}),q762:Object.freeze({hp:6.195,atk:6.205}),q763:Object.freeze({hp:6.2,atk:6.21}),q764:Object.freeze({hp:6.205,atk:6.215}),q765:Object.freeze({hp:6.21,atk:6.22}),q766:Object.freeze({hp:6.215,atk:6.225}),q767:Object.freeze({hp:6.22,atk:6.23}),q768:Object.freeze({hp:6.225,atk:6.235}),q769:Object.freeze({hp:6.23,atk:6.24}),q770:Object.freeze({hp:6.235,atk:6.245}),q771:Object.freeze({hp:6.24,atk:6.25}),q772:Object.freeze({hp:6.245,atk:6.255}),q773:Object.freeze({hp:6.25,atk:6.26}),q774:Object.freeze({hp:6.255,atk:6.265}),q775:Object.freeze({hp:6.26,atk:6.27}),q776:Object.freeze({hp:6.265,atk:6.275}),q777:Object.freeze({hp:6.27,atk:6.28}),q778:Object.freeze({hp:6.275,atk:6.285}),q779:Object.freeze({hp:6.28,atk:6.29}),q780:Object.freeze({hp:6.285,atk:6.295}),q781:Object.freeze({hp:6.29,atk:6.3}),q782:Object.freeze({hp:6.295,atk:6.305}),q783:Object.freeze({hp:6.3,atk:6.31}),q784:Object.freeze({hp:6.305,atk:6.315}),q785:Object.freeze({hp:6.31,atk:6.32}),q786:Object.freeze({hp:6.315,atk:6.325}),q787:Object.freeze({hp:6.32,atk:6.33}),q788:Object.freeze({hp:6.325,atk:6.335}),q789:Object.freeze({hp:6.33,atk:6.34}),q790:Object.freeze({hp:6.335,atk:6.345}),q791:Object.freeze({hp:6.34,atk:6.35}),q792:Object.freeze({hp:6.345,atk:6.355}),q793:Object.freeze({hp:6.35,atk:6.36}),q794:Object.freeze({hp:6.355,atk:6.365}),q795:Object.freeze({hp:6.36,atk:6.37}),q796:Object.freeze({hp:6.365,atk:6.375}),q797:Object.freeze({hp:6.37,atk:6.38}),q798:Object.freeze({hp:6.375,atk:6.385}),q799:Object.freeze({hp:6.38,atk:6.39}),q800:Object.freeze({hp:6.385,atk:6.395}),q801:Object.freeze({hp:6.39,atk:6.4}),q802:Object.freeze({hp:6.395,atk:6.405}),q803:Object.freeze({hp:6.4,atk:6.41}),q804:Object.freeze({hp:6.405,atk:6.415}),q805:Object.freeze({hp:6.41,atk:6.42}),q806:Object.freeze({hp:6.415,atk:6.425}),q807:Object.freeze({hp:6.42,atk:6.43}),q808:Object.freeze({hp:6.425,atk:6.435}),q809:Object.freeze({hp:6.43,atk:6.44}),q810:Object.freeze({hp:6.435,atk:6.445}),q811:Object.freeze({hp:6.44,atk:6.45}),q812:Object.freeze({hp:6.445,atk:6.455}),q813:Object.freeze({hp:6.45,atk:6.46}),q814:Object.freeze({hp:6.455,atk:6.465}),q815:Object.freeze({hp:6.46,atk:6.47}),q816:Object.freeze({hp:6.465,atk:6.475}),q817:Object.freeze({hp:6.47,atk:6.48}),q818:Object.freeze({hp:6.475,atk:6.485}),q819:Object.freeze({hp:6.48,atk:6.49}),q820:Object.freeze({hp:6.485,atk:6.495}),q821:Object.freeze({hp:6.49,atk:6.5}),q822:Object.freeze({hp:6.495,atk:6.505}),q823:Object.freeze({hp:6.5,atk:6.51}),q824:Object.freeze({hp:6.505,atk:6.515}),q825:Object.freeze({hp:6.51,atk:6.52}),q826:Object.freeze({hp:6.515,atk:6.525}),q827:Object.freeze({hp:6.52,atk:6.53}),q828:Object.freeze({hp:6.525,atk:6.535}),q829:Object.freeze({hp:6.53,atk:6.54}),q830:Object.freeze({hp:6.535,atk:6.545}),q831:Object.freeze({hp:6.54,atk:6.55}),q832:Object.freeze({hp:6.545,atk:6.555}),q833:Object.freeze({hp:6.55,atk:6.56}),q834:Object.freeze({hp:6.555,atk:6.565}),q835:Object.freeze({hp:6.56,atk:6.57}),q836:Object.freeze({hp:6.565,atk:6.575}),q837:Object.freeze({hp:6.57,atk:6.58}),q838:Object.freeze({hp:6.575,atk:6.585}),q839:Object.freeze({hp:6.58,atk:6.59}),q840:Object.freeze({hp:6.585,atk:6.595}),q841:Object.freeze({hp:6.59,atk:6.6}),q842:Object.freeze({hp:6.595,atk:6.605}),q843:Object.freeze({hp:6.6,atk:6.61}),q844:Object.freeze({hp:6.605,atk:6.615}),q845:Object.freeze({hp:6.61,atk:6.62}),q846:Object.freeze({hp:6.615,atk:6.625}),q847:Object.freeze({hp:6.62,atk:6.63}),q848:Object.freeze({hp:6.625,atk:6.635}),q849:Object.freeze({hp:6.63,atk:6.64}),q850:Object.freeze({hp:6.635,atk:6.645}),q851:Object.freeze({hp:6.64,atk:6.65}),q852:Object.freeze({hp:6.645,atk:6.655}),q853:Object.freeze({hp:6.65,atk:6.66}),q854:Object.freeze({hp:6.655,atk:6.665}),q855:Object.freeze({hp:6.66,atk:6.67}),q856:Object.freeze({hp:6.665,atk:6.675}),q857:Object.freeze({hp:6.67,atk:6.68}),q858:Object.freeze({hp:6.675,atk:6.685}),q859:Object.freeze({hp:6.68,atk:6.69}),q860:Object.freeze({hp:6.685,atk:6.695}),q861:Object.freeze({hp:6.69,atk:6.7}),q862:Object.freeze({hp:6.695,atk:6.705}),q863:Object.freeze({hp:6.7,atk:6.71}),q864:Object.freeze({hp:6.705,atk:6.715}),q865:Object.freeze({hp:6.71,atk:6.72}),q866:Object.freeze({hp:6.715,atk:6.725}),q867:Object.freeze({hp:6.72,atk:6.73}),q868:Object.freeze({hp:6.725,atk:6.735}),q869:Object.freeze({hp:6.73,atk:6.74}),q870:Object.freeze({hp:6.735,atk:6.745}),q871:Object.freeze({hp:6.74,atk:6.75}),q872:Object.freeze({hp:6.745,atk:6.755}),q873:Object.freeze({hp:6.75,atk:6.76}),q874:Object.freeze({hp:6.755,atk:6.765}),q875:Object.freeze({hp:6.76,atk:6.77}),q876:Object.freeze({hp:6.765,atk:6.775}),q877:Object.freeze({hp:6.77,atk:6.78}),q878:Object.freeze({hp:6.775,atk:6.785}),q879:Object.freeze({hp:6.78,atk:6.79}),q880:Object.freeze({hp:6.785,atk:6.795}),q881:Object.freeze({hp:6.79,atk:6.8}),q882:Object.freeze({hp:6.795,atk:6.805}),q883:Object.freeze({hp:6.8,atk:6.81}),q884:Object.freeze({hp:6.805,atk:6.815}),q885:Object.freeze({hp:6.81,atk:6.82}),q886:Object.freeze({hp:6.815,atk:6.825}),q887:Object.freeze({hp:6.82,atk:6.83}),q888:Object.freeze({hp:6.825,atk:6.835}),q889:Object.freeze({hp:6.83,atk:6.84}),q890:Object.freeze({hp:6.835,atk:6.845}),q891:Object.freeze({hp:6.84,atk:6.85}),q892:Object.freeze({hp:6.845,atk:6.855}),q893:Object.freeze({hp:6.85,atk:6.86}),q894:Object.freeze({hp:6.855,atk:6.865}),q895:Object.freeze({hp:6.86,atk:6.87}),q896:Object.freeze({hp:6.865,atk:6.875}),q897:Object.freeze({hp:6.87,atk:6.88}),q898:Object.freeze({hp:6.875,atk:6.885}),q899:Object.freeze({hp:6.88,atk:6.89}),q900:Object.freeze({hp:6.885,atk:6.895}),q901:Object.freeze({hp:6.89,atk:6.9}),q902:Object.freeze({hp:6.895,atk:6.905}),q903:Object.freeze({hp:6.9,atk:6.91}),q904:Object.freeze({hp:6.905,atk:6.915}),q905:Object.freeze({hp:6.91,atk:6.92}),q906:Object.freeze({hp:6.915,atk:6.925}),q907:Object.freeze({hp:7.02,atk:6.93}),q908:Object.freeze({hp:6.925,atk:6.935}),q909:Object.freeze({hp:6.93,atk:6.94}),q910:Object.freeze({hp:6.935,atk:6.945}),q911:Object.freeze({hp:7.04,atk:6.95}),q912:Object.freeze({hp:6.945,atk:6.955}),q913:Object.freeze({hp:6.95,atk:6.96}),q914:Object.freeze({hp:6.955,atk:6.965}),q915:Object.freeze({hp:7.06,atk:6.97}),q916:Object.freeze({hp:6.965,atk:6.975}),q917:Object.freeze({hp:6.97,atk:6.98}),q918:Object.freeze({hp:6.975,atk:6.985}),q919:Object.freeze({hp:7.08,atk:6.99}),q920:Object.freeze({hp:6.985,atk:6.995}),q921:Object.freeze({hp:6.99,atk:7.0}),q922:Object.freeze({hp:6.995,atk:7.005}),q923:Object.freeze({hp:7.1,atk:7.01}),q924:Object.freeze({hp:7.005,atk:7.015}),q925:Object.freeze({hp:7.01,atk:7.02}),q926:Object.freeze({hp:7.015,atk:7.025}),q927:Object.freeze({hp:7.02,atk:7.03}),q928:Object.freeze({hp:7.025,atk:7.035}),q929:Object.freeze({hp:7.030,atk:7.040}),q930:Object.freeze({hp:7.035,atk:7.045}),q931:Object.freeze({hp:7.040,atk:7.050}),q932:Object.freeze({hp:7.045,atk:7.055}),q933:Object.freeze({hp:7.050,atk:7.060}),q934:Object.freeze({hp:7.055,atk:7.065}),q935:Object.freeze({hp:7.060,atk:7.070}),q936:Object.freeze({hp:7.065,atk:7.075}),q937:Object.freeze({hp:7.070,atk:7.080}),q938:Object.freeze({hp:7.075,atk:7.085}),q939:Object.freeze({hp:7.080,atk:7.090}),q940:Object.freeze({hp:7.085,atk:7.095}),q941:Object.freeze({hp:7.090,atk:7.100}),q942:Object.freeze({hp:7.095,atk:7.105}),q943:Object.freeze({hp:7.100,atk:7.110}),q944:Object.freeze({hp:7.105,atk:7.115}),q945:Object.freeze({hp:7.110,atk:7.120}),q946:Object.freeze({hp:7.115,atk:7.125}),q947:Object.freeze({hp:7.120,atk:7.130}),q948:Object.freeze({hp:7.125,atk:7.135}),q949:Object.freeze({hp:7.130,atk:7.140}),q950:Object.freeze({hp:7.135,atk:7.145}),q951:Object.freeze({hp:7.140,atk:7.150}),q952:Object.freeze({hp:7.145,atk:7.155}),q953:Object.freeze({hp:7.150,atk:7.160}),q954:Object.freeze({hp:7.155,atk:7.165}),q955:Object.freeze({hp:7.160,atk:7.170}),q956:Object.freeze({hp:7.165,atk:7.175}),q957:Object.freeze({hp:7.170,atk:7.180}),q958:Object.freeze({hp:7.175,atk:7.185}),q959:Object.freeze({hp:7.180,atk:7.190}),q960:Object.freeze({hp:7.185,atk:7.195}),q961:Object.freeze({hp:7.190,atk:7.200}),q962:Object.freeze({hp:7.195,atk:7.205}),q963:Object.freeze({hp:7.200,atk:7.210}),q964:Object.freeze({hp:7.205,atk:7.215}),q965:Object.freeze({hp:7.210,atk:7.220}),q966:Object.freeze({hp:7.215,atk:7.225}),q967:Object.freeze({hp:7.220,atk:7.230}),q968:Object.freeze({hp:7.225,atk:7.235})});
// Creature parameters come from QUESTS and ENEMY_BALANCE; q1/q2 formulas are unchanged.
const ENEMY_TYPES=Object.freeze({normal:{icon:'✧',hp:1,atk:1,interval:2.1,damageReduction:0},swift:{icon:'↯',hp:.67,atk:.8,interval:1.22,damageReduction:0},armored:{icon:'▣',hp:1.45,atk:1.02,interval:2.5,damageReduction:.25},boss:{icon:'◈',hp:4,atk:1.18,interval:2.1,damageReduction:.12}});
function enemyType(q,idx,i,elite){
 if(q.chapter===0)return 'normal';
 if(elite)return 'boss'; // v0.34.37.0: 第1章以降は、各依頼の最後の敵をボスにする
 if(Number(q.id.slice(1))>=4&&(idx+i)%3===1)return 'armored';
 return (idx+i)%2===0?'swift':'normal';
}
const HUMAN_BOSS_QUEST_IDS=new Set(['q12','q17','q24','q28','q34','q35','q40','q45','q46','q52','q58','q81','q89','q113','q119','q173','q233','q287','q291','q341','q347','q401','q407','q467','q521','q577','q685','q697','q757','q811','q853','q865','q_shian']); // 人間のボスの依頼（ボス演出側のボス一覧から、人のボスの依頼だけを抜き出したもの。人のボス＝際どい4体も含む。ユーザーの分け方2026-11-25）
function makeWave(q,idx){
 if(q.id==='q52')return [{id:'touko-boss',name:'白鷺透子',max:999999999,hp:999999999,x:83,y:49,atk:560,attackTimer:2,elite:true,kind:'boss',icon:'◈',interval:2.1,damageReduction:.995,shield:0,taunt:0,regenUntil:0,regenNext:0,regenAmount:0,rallyUntil:0,rallyMult:1,healBuffUntil:0,healBuffMult:1,damageReduceUntil:0,damageReduceMult:1,defenseBuffUntil:0,defenseBuffMult:1,counterUntil:0,counterPower:0,coverUntil:0,coveredBy:-1}];
 if(q.id==='q35')return [{id:'aoi-dark-boss',name:'若葉の残響',max:999999999,hp:999999999,x:83,y:49,atk:520,attackTimer:2,elite:true,kind:'boss',icon:'◈',interval:2.1,damageReduction:.995,shield:0,taunt:0,regenUntil:0,regenNext:0,regenAmount:0,rallyUntil:0,rallyMult:1,healBuffUntil:0,healBuffMult:1,damageReduceUntil:0,damageReduceMult:1,defenseBuffUntil:0,defenseBuffMult:1,counterUntil:0,counterPower:0,coverUntil:0,coveredBy:-1}];

 const last=idx===q.waves-1;
 // 気づき19番: 道中の敵を増やす（序盤3〜4体、第1章以降4〜5体、第2部以降5〜6体）。最終ウェーブはボス+取り巻き2体（人型ボスは後の絞り込みで単体になる）。ダンジョンとシアン試遊は従来通り。
 const isFixedCount=q.id==='q_shian'||q.id.indexOf('dungeon_')===0;
 const chN=(typeof q.chapter==='number'&&q.chapter<900)?q.chapter:0;
 const mobBonus=chN>=11?2:chN>=1?1:0;
 const count=isFixedCount?(last?2:(idx%2===0?2:3)):(last?3:Math.min(6,3+mobBonus+(idx%2))),factor=ENEMY_BALANCE[q.id]||{hp:1,atk:1};
 const wave=Array.from({length:count},(_,i)=>{
  const elite=last&&i===count-1,kind=enemyType(q,idx,i,elite),type=ENEMY_TYPES[kind];
  // For q1/q2 type multipliers are 1 and keep precisely the previous arithmetic.
  const hpBase=q.baseHp+idx*23+(elite?72:0)+i*9;
  const max=Math.round(hpBase*factor.hp*type.hp*40*(elite&&factor.eliteHp?factor.eliteHp:1));
  const atk=(q.baseAtk+idx*2+(elite?3:0))*factor.atk*type.atk*20;
  const name=kind==='boss'?q.enemy:kind==='swift'?'疾走する残響':kind==='armored'?'装甲の擬似体':elite?q.enemy:i===0?'残響の影':'小さな擬似体';
  return {id:`w${idx}e${i}`,name,max,hp:max,x:74+(i%2)*15,y:26+(i/Math.max(1,count-1))*49,
    atk,attackTimer:1.1+i*.34,elite,kind,icon:type.icon,interval:type.interval,damageReduction:type.damageReduction,enraged:false};
 });
 // 人間のボス戦はボス単体にする（最終ウェーブの雑魚を出さない。道中のウェーブは今まで通り）
 if(last&&HUMAN_BOSS_QUEST_IDS.has(q.id))return wave.filter(e=>e.kind==='boss');
 return wave;
}
function enemyDamage(e,raw){return Math.max(1,Math.round(raw*(1-(e.damageReduction||0))))}
function allyAttackDamage(e,raw,options={}){
 const reduction=options.pierce?Math.max(1,Math.round(raw)):enemyDamage(e,raw);
 const damage=reduction*(e.vulnerableUntil>battle?.sim?(e.vulnerableMult||1.2):1);
 const effective=Math.max(1,Math.round(Q12HD.damage(battle,e,damage*(battle?.investigation?.weakness?1.3:1))));
 if(options.pierce)return effective;
 if((e.shield||0)>0){const absorbed=Math.min(e.shield,effective);e.shield-=absorbed;return effective-absorbed}
 return effective;
}
function investigationIncomingDamage(raw){return battle?.investigation?.safety?Math.max(0,Math.round(raw*.7)):raw;}
function bossRage(e){if(battle?.qid==='q12')return;if(e?.kind==='boss'&&!e.enraged&&e.hp>0&&e.hp<e.max*.5){e.enraged=true;e.attackTimer=Math.min(e.attackTimer,e.interval*.65);if(battle)logBattle(`${e.name}が怒り状態！ 攻撃間隔が短くなった。`)}}
function startQ12Demo(){
 if(view==='combat'||!S.gameStarted)return;
 if(!requireValidParty())return;
 startBattle('q12',null,true);
 if(!battle||!battle.preview)return;
 // Demo-only stat adjustment is transient. S.owned / S.party / save data are unchanged.
 for(const ally of battle.allies){ally.hp*=4;ally.max*=4;ally.atk*=3.8;ally.def*=2.0;ally.attackTimer=.25}
 battle.wave=battle.totalWaves-1;
 if(battle.turnBattle){tbNewWave(QUEST_BY_ID.q12);}
 else{battle.phase='advance';launchWave();}
 if(battle?.q12hd?.cage){for(const foe of battle.enemies.filter(e=>e.kind==='boss'||e.kind==='cage')){foe.max=Math.round(foe.max*3);foe.hp=foe.max}}
 if(battle){battle.log.unshift('体験モード：ボス戦から開始。編成・育成・報酬・クリア記録への反映はありません。');renderCombatFrame(true)}
}
// v03430: repeatable, reward-free turn training. No progression or save writes.
// v0.34.64.0: 設定画面の「ボス戦の試遊」。最終ウェーブ（ボス）から始め、報酬・進行・セーブは変えない
function bossTrials(){return [{qid:'q12',name:'朔夜',sub:'第2章・旧灯台地下「残響の檻」',img:'assets/enemies/boss_stand/sakuya.webp'},{qid:'q17',name:'売人イブキ',sub:'第3章・埋立地の夜市',img:'assets/enemies/boss_stand/ibuki.webp'},{qid:'q24',name:'霧島ハルカ',sub:'第4章・点灯式の準備会場',img:'assets/enemies/boss_stand/haruka_gothic.webp'},{qid:'q28',name:'氷室沙耶',sub:'第5章・旧灯台の灯室',img:'assets/enemies/boss_stand/saya.webp'},{qid:'q34',name:'売人イブキ（再戦）',sub:'第6章・夜市の跡',img:'assets/enemies/boss_stand/ibuki.webp'},{qid:'q35',name:'若葉の残響',sub:'第6章・勝利不要のイベント戦',img:'assets/enemies/wakaba_zankyo.webp'},{qid:'q40',name:'若葉の残響（撃退戦）',sub:'第7章・相談室の裏通り',img:'assets/enemies/wakaba_zankyo.webp'},{qid:'q45',name:'黒い灯のやよい（対話）',sub:'第8章・灯台の扉',img:'assets/enemies/yayoi_dark_fade.webp'},{qid:'q46',name:'久遠ルリ',sub:'第8章・星読みの決戦',img:'assets/enemies/boss_stand/ruri.webp'},{qid:'q52',name:'白鷺透子',sub:'第9章・勝利不要のイベント戦',img:'assets/enemies/boss_stand/touko.webp'},{qid:'q58',name:'白鷺透子（最終決戦）',sub:'第10章・灯の部屋',img:'assets/enemies/boss_stand/touko.webp'},{qid:'q81',name:'白鷺透子（迎えの灯）',sub:'第2部第4章・坑道の最奥',img:'assets/enemies/boss_stand/touko.webp'},{qid:'q89',name:'宵宮槐',sub:'第2部第5章・旧灯台の灯室',img:'assets/enemies/boss_stand/enju.webp'},{qid:'q113',name:'宵宮槐（本気の槐）',sub:'第2部第9章・旧灯台の灯室',img:'assets/enemies/boss_stand/enju.webp'},{qid:'q119',name:'市守り・常夜',sub:'第2部第10章・灯の市',img:'assets/enemies/boss_stand/tokoyo.webp'},{qid:'q173',name:'朔夜（灯に呑まれた朔夜）',sub:'第3部第9章・灯籠流しの夜',img:'assets/enemies/boss_stand/sakuya_burn.webp'},{qid:'q233',name:'燃え上がるSHION∞',sub:'第4部第9章・鳴海座の最後の舞台',img:'assets/enemies/boss_stand/kasumi_shion.webp'},{qid:'q287',name:'市守り・常夜（素）',sub:'第5部第8章・灯の市の跡',img:'assets/enemies/boss_stand/tokoyo.webp'},{qid:'q291',name:'燃える常夜',sub:'第5部第9章・灯の市の跡',img:'assets/enemies/boss_stand/tokoyo.webp'},{qid:'q341',name:'仕立て屋・綴',sub:'第6部第7章・紬ヶ丘のお焚き上げ祭',img:'assets/enemies/boss_stand/tsuzuri.webp'},{qid:'q347',name:'火のつきかけたハルカ',sub:'第6部第8章・櫓の頂',img:'assets/enemies/boss_stand/haruka_smolder.webp'},{qid:'q401',name:'夜市のイブキ',sub:'第7部第7章・閉じ市の夜',img:'assets/enemies/boss_stand/ibuki.webp'},{qid:'q407',name:'燃えるイブキ',sub:'第7部第8章・白い火',img:'assets/enemies/boss_stand/ibuki.webp'},{qid:'q467',name:'白い火の槐',sub:'第8部第8章・雪待の社',img:'assets/enemies/boss_stand/enju.webp'},{qid:'q521',name:'燃えるハルカ',sub:'第9部第7章・宵星の浜',img:'assets/enemies/boss_stand/haruka_smolder.webp'},{qid:'q565',name:'闇',sub:'第10部第5章・灯室の底',img:'assets/enemies/yami.webp'},{qid:'q577',name:'あの方',sub:'第10部第7章・灯室の底',img:'assets/enemies/anokata.webp'},{qid:'q589',name:'宵闇',sub:'第10部第9章・灯室の底',img:'assets/enemies/yoiyami.webp'},{qid:'q625',name:'忘れ潮',sub:'第2章第1部第5話・白波町の岬',img:'assets/enemies/wasureshio.webp'},{qid:'q632',name:'灯台守の姿をした宵闇',sub:'第2章第1部第6話・白波の灯室',img:'assets/enemies/toudaimori_yoiyami.webp'},{qid:'q649',name:'海鳴りの宵闇',sub:'第2章第1部第9話・白波町の岬',img:'assets/enemies/yoiyami.webp'},{qid:'q685',name:'黒いディーラー',sub:'第2章第2部第5話・思い出のテーブル',img:'assets/enemies/kuroi_dealer.webp'},{qid:'q697',name:'龍美鈴',sub:'第2章第2部第7話・地下金庫',img:'assets/enemies/meirin.webp'},{qid:'q709',name:'踊る宵闇',sub:'第2章第2部第9話・ムーンシアター',img:'assets/enemies/odoru_yoiyami.webp'},{qid:'q745',name:'千灯の残響',sub:'第2章第3部第5話・隊商宿の跡',img:'assets/enemies/sentou_zankyo.webp'},{qid:'q757',name:'ランプの女王ザフラ',sub:'第2章第3部第7話・千灯市の路地',img:'assets/enemies/zafra.webp'},{qid:'q769',name:'市を開く宵闇',sub:'第2章第3部第9話・幻の夜市',img:'assets/enemies/ichi_yoiyami.webp'},{qid:'q805',name:'トルソーの残響',sub:'第2章第4部第5話・霧の展示館',img:'assets/enemies/torso_zankyo.webp'},{qid:'q811',name:'白いグレイ',sub:'第2章第4部第6話・グレイのアトリエ',img:'assets/enemies/shiroi_gray.webp'},{qid:'q823',name:'縫う宵闇',sub:'第2章第4部第8話・時計塔',img:'assets/enemies/nuu_yoiyami.webp'},{qid:'q853',name:'市の番人',sub:'第2章第5部第3話・新月の市の跡',img:'assets/enemies/ichi_bannin.webp'},{qid:'q865',name:'黒い日傘の常夜',sub:'第2章第5部第5話・新月の市の跡',img:'assets/enemies/boss_stand/tokoyo.webp'},{qid:'q889',name:'宵闇',sub:'第2章第5部第9話・宵星の岬',img:'assets/enemies/yoiyami.webp'},{qid:'q907',name:'狐の残響',sub:'幕間「面祭りの夜」第2話',img:'assets/enemies/omen_kitsune.webp'},{qid:'q911',name:'おかめの残響',sub:'幕間「面祭りの夜」第3話',img:'assets/enemies/omen_okame.webp'},{qid:'q915',name:'隈取の残響',sub:'幕間「面祭りの夜」第4話',img:'assets/enemies/omen_kumadori.webp'},{qid:'q919',name:'阿形の残響',sub:'幕間「面祭りの夜」第5話',img:'assets/enemies/omen_agyo.webp'},{qid:'q923',name:'般若の残響',sub:'幕間「面祭りの夜」第6話',img:'assets/enemies/omen_hannya.webp'},{qid:'q_shian',name:'シアン',sub:'新規ボス・試遊専用',img:'assets/enemies/boss_stand/shian.webp'}];}
function startBossTrial(qid){
  if(view!=='records'||!S.gameStarted)return;
  if(!bossTrials().some(t=>t.qid===qid))return;
  // v1.01.4.0: 試遊では、育っていない編成でも最初の一撃で全滅しないよう、開始直後の被ダメージを止め、味方を敵の強さに合わせて補正する（試遊の中だけ）
  const pim=passiveIncomingMultiplier;passiveIncomingMultiplier=()=>0;
  try{
   startBattle(qid,null,'boss-trial');
   if(!battle||!battle.preview)return;
   battle.bossTrial=true;
   if(battle.turnBattle&&typeof tbNewWave==='function'){battle.wave=battle.totalWaves-1;tbNewWave(QUEST_BY_ID[qid]);}
   const foes=(battle.enemies||[]).filter(e=>e.hp>0);
   const maxAtk=Math.max(1,...foes.map(e=>Number(e.atk)||0));
   const minMax=Math.max(1,Math.min(...battle.allies.map(a=>Number(a.max)||1)));
   const hpK=Math.max(1,Math.ceil(maxAtk*5/minMax));
   const bossHp=Math.max(1,...foes.filter(e=>e.kind==='boss'&&Number(e.max)<1e8).map(e=>Number(e.max)||1));
   const avgAtk=Math.max(1,battle.allies.reduce((s,a)=>s+(Number(a.atk)||1),0)/battle.allies.length);
   const atkK=Math.max(1,bossHp/24/avgAtk);
   for(const a of battle.allies){a.max=Math.round(a.max*hpK);a.hp=a.max;a.atk=a.atk*atkK;}
  }finally{passiveIncomingMultiplier=pim;}
  render();
}
function bossTrialCard(){return `<section class="card pad boss-trial-card" aria-label="ボス戦の試遊"><div><span class="v025-demo-label">BOSS TRIAL</span><h3>ボス戦の試遊</h3><p>今の4人編成で、ボスの最終ウェーブから戦えます。登場演出・掛け合い・第2形態・必殺技・専用BGMを確認できます。依頼の解放条件は必要ありません。<strong>報酬・依頼の進行・セーブデータは変わりません。</strong></p></div><div class="boss-trial-list">${bossTrials().map(t=>`<button type="button" class="boss-trial-btn" onclick="startBossTrial('${t.qid}')">${t.img?`<img src="${t.img}" alt="">`:`<span class="boss-trial-noimg" aria-hidden="true" style="display:grid;place-items:center;width:56px;height:56px;border-radius:12px;background:#2a2340;color:#f3c66a;font-size:26px;flex:none">◈</span>`}<span><b>${t.name}</b><small>${t.sub}</small></span></button>`).join('')}</div></section>`;}
function startTurnTraining(){
  if(view!=='records'||!S.gameStarted)return;
  // UI-only: short landscape view opens the already-available experimental two-column mode.
  if(typeof tbWidePreview!=='undefined'&&window.innerWidth>window.innerHeight&&window.innerHeight<=500)tbWidePreview=true;
  startBattle('q2',null,'turn-training');
}
function startBattle(id,grind=null,preview=false){
  defeatResult=null;
  const isTraining=preview==='turn-training';
  if(!requireValidParty())return;
  if(!grind&&!preview){const absentError=absentPartyError(id);if(absentError)return toast(absentError);}
  if(preview&&id!=='q12'&&!isTraining&&!(preview==='boss-trial'&&bossTrials().some(t=>t.qid===id)))return;
  if(isTraining&&(id!=='q2'||grind))return;
  const q=QUEST_BY_ID[id];if(!q||(!preview&&!questUnlocked(q)))return toast('前の依頼を解決すると解放されます');
  if(grind&&!S.quests[id]?.complete)return toast('未クリアの依頼は自動周回できません');
  if(!grind&&!preview&&!S.quests[id]?.complete&&S.investigations?.[id]?.phase!=='ready'){startInvestigation(id);return;}
  if(!grind&&!preview&&!S.quests[id]?.complete){
   const pre=questPreBattleStory(id);
   if(pre){questStoryFlow={type:'pre',qid:id,storyId:pre};openStory(pre);return;}
  }
  const heroes=visibleParty().map((v,i)=>{const s=unitPower(v);return {
    id:v,hp:s.hp,max:s.hp,x:18+(i%2)*22,y:30+Math.floor(i/2)*45,
    atk:s.atk,def:s.def,spd:s.rate,attackTimer:.4+i*.19,cooldowns:[0,0],shield:0,taunt:0,regenUntil:0,regenNext:0,regenAmount:0,rallyUntil:0,rallyMult:1,healBuffUntil:0,healBuffMult:1,damageReduceUntil:0,damageReduceMult:1,defenseBuffUntil:0,defenseBuffMult:1,counterUntil:0,counterPower:0,coverUntil:0,coveredBy:-1
  }});
  questActionInProgress=false;
  AudioDirector.sfx('confirm');
  if(typeof ycBattleReset==='function')ycBattleReset();
  battle={effect:null,qid:id,allies:heroes,enemies:[],phase:'advance',wave:0,totalWaves:isTraining?1:q.waves,training:isTraining,
    travel:0,progress:0,sim:0,wall:0,done:false,auto:true,selection:null,preview:!!preview,
    log:[isTraining?'模擬戦：セーブ・報酬・依頼進行に影響しません。':'住民の安全を確認。現場へ進みます。'],investigation:isTraining?null:!S.quests[id]?.complete?{weakness:!!S.investigations?.[id]?.solved,safety:!!(S.investigations?.[id]?.hero==='akane'&&S.investigations?.[id]?.skillUsed),hero:S.investigations?.[id]?.hero||null}:null,buff:0,slow:false,grind,autoSkills:!!grind,popups:[],logOpen:false,stats:{}};
  Q12HD.init(battle);Q12C.init(battle);applyBattleStartPassives();view='combat';lastFrame=0;cancelAnimationFrame(activeTimer);
  if(typeof tbEligible==='function'&&tbEligible(id,grind,preview)){tbInit();tbRender();window.scrollTo(0,0);return;}
  renderCombatFrame(true);activeTimer=requestAnimationFrame(tick);window.scrollTo(0,0);
}
function launchWave(){
  if(!battle||battle.done||battle.phase!=='advance')return;
  const q=QUESTS.find(x=>x.id===battle.qid);
  battle.phase='fight';battle.travel=STAGE_TRAVEL_TIME;battle.enemies=makeWave(q,battle.wave);battle.popups=[];
  battle.allies.forEach((a,i)=>{a.x=22+(i%2)*22;a.y=30+Math.floor(i/2)*45; a.attackTimer=Math.max(.18,a.attackTimer)});
  Q12HD.spawn(battle);
  logBattle(`WAVE ${battle.wave+1}/${battle.totalWaves}｜敵を確認、前進停止！`);
  renderCombatFrame(true);
}
function advanceNextWave(){
  if(!battle||battle.done)return;
  battle.wave++;
  if(battle.wave>=battle.totalWaves){finishBattle(true);return}
  battle.phase='advance';battle.travel=0;battle.enemies=[];battle.popups=[];
  battle.selection=null;battle.slow=false;
  battle.allies.forEach((a,i)=>{a.x=18+(i%2)*22;a.y=30+Math.floor(i/2)*45});
  logBattle('敵全滅。隊列を整え、自動前進を再開します。');
  renderCombatFrame(true);
}
function cancellation(){if(battle){battle.selection=null;battle.slow=false}renderCombatFrame(true)}
function rememberBattleLog(open){if(battle)battle.logOpen=!!open}
function battlePage(){
  const q=QUESTS.find(x=>x.id===battle.qid),progress=battle.wave;
  return `${battle.qid==='q12'?heading('CHAPTER 2 / FINAL BOSS','残響の檻 — 決戦',`旧灯台地下・全${battle.totalWaves}ウェーブ。朔夜と残響の檻を突破し、楓を救出せよ。`):heading('FIELD OPERATION / TOP-DOWN','星灯・現場対応',`${q.name}｜2D見下ろし・自動前進＋${battle.totalWaves}ウェーブ。敵が出現すると前進を停止します。`)}
   <div class="battle-layout wave-battle ${battle.qid==='q12'?'v025-q12':''} ${Q12C.scene(battle)?'qcin-active':''}"><div class="card pad">
    <div class="wave-header"><div><b class="wave-main">WAVE <span id="wave-now">${Math.min(battle.wave+1,battle.totalWaves)}</span> <small>/ ${battle.totalWaves}</small></b><span id="wave-phase" class="chip pink">移動中</span></div><span class="tiny" id="clock">${battle.sim.toFixed(1)}秒</span></div>
    ${Q12HD.panel(battle)}${Q12C.controls(battle)}
    ${battle.grind?`<div class="v680-loop-status" role="status">オート周回 ${battle.grind.repeatWon+1}/3 · 通常攻撃とスキルを自動実行 · 中断可能</div>`:''}
    <div class="wave-steps" aria-label="ウェーブ進行">${Array.from({length:battle.totalWaves},(_,i)=>`<span class="wave-step ${i<progress?'cleared':i===progress?'current':''}" data-wave="${i}">${i===battle.totalWaves-1?'BOSS':`${i+1}`}</span>`).join('')}</div>
    <div class="v024-battle-stage"><div class="arena overhead" id="arena" aria-label="見下ろし型戦闘フィールド"></div><div id="ycLegacyStage" class="yc-legacy-stage" aria-label="味方のちびキャラ"></div><div class="v024-wave-callout" id="v024-wave-callout" aria-live="polite" aria-atomic="true"></div></div>
    <div class="travel-bar"><div id="travel-fill"></div></div>
    <div id="battle-brief" class="hint">進行中は自動移動。敵を発見すると停止して戦闘します。</div>
    
   </div><div class="card battlehud"><div class="flex space" style="margin-bottom:8px"><b>スキル指示</b><span class="tiny">2個 × 4人</span></div>
    ${battle.qid==='q58'?'<div class="ibuki-boss-panel" id="ibuki-boss-panel" hidden><img src="assets/enemies/boss_stand/touko.webp" alt="白鷺透子"><div><strong>白鷺 透子</strong><small>灯の部屋・最終決戦</small></div></div>':battle.qid==='q52'?'<div class="ibuki-boss-panel" id="ibuki-boss-panel" hidden><img src="assets/enemies/boss_stand/touko.webp" alt="白鷺透子・正体の姿"><div><strong>白鷺 透子</strong><small>灯室の戦い・耐えるか全滅で進行</small></div></div>':battle.qid==='q46'?'<div class="ibuki-boss-panel" id="ibuki-boss-panel" hidden><img src="assets/enemies/boss_stand/ruri.webp" alt="久遠ルリ"><div><strong>久遠 ルリ</strong><small>星読みの決戦・灯室</small></div></div>':battle.qid==='q45'?'<div class="ibuki-boss-panel" id="ibuki-boss-panel" hidden><img src="assets/enemies/yayoi_dark_fade.webp" alt="黒い灯のやよい"><div><strong>黒い灯のやよい</strong><small>受付帳・灯台の扉</small></div></div>':battle.qid==='q40'?'<div class="ibuki-boss-panel" id="ibuki-boss-panel" hidden><img src="assets/enemies/wakaba_zankyo.webp" alt="若葉の残響"><div><strong>若葉の残響</strong><small>沙耶の警告・二度目の対峙</small></div></div>':battle.qid==='q35'?'<div class="ibuki-boss-panel" id="ibuki-boss-panel" hidden><img src="assets/enemies/wakaba_zankyo.webp" alt="若葉の残響"><div><strong>若葉の残響</strong><small>勝利不要・耐えるか全滅で進行</small></div></div>':battle.qid==='q34'?'<div class="ibuki-boss-panel" id="ibuki-boss-panel" hidden><img src="assets/enemies/boss_stand/ibuki.webp" alt="売人イブキ"><div><strong>売人イブキ</strong><small>裏切りの夜市・最終ウェーブ</small></div></div>':battle.qid==='q28'?'<div class="ibuki-boss-panel" id="ibuki-boss-panel" hidden><img src="assets/enemies/boss_stand/saya.webp" alt="氷室沙耶"><div><strong>氷室 沙耶</strong><small>灯室の副会長・銀の星灯</small></div></div>':battle.qid==='q17'?'<div class="ibuki-boss-panel" id="ibuki-boss-panel" hidden><img src="assets/enemies/boss_stand/ibuki.webp" alt="売人イブキ"><div><strong>売人イブキ</strong><small>夜市の最終ウェーブ</small></div></div>':''}
    <div class="toggle"><button onclick="toggleTarget('auto')" class="${battle.auto?'selected':''}">対象自動</button><button onclick="toggleTarget('manual')" class="${!battle.auto?'selected':''}">対象指定</button></div>
    <div id="ally-skills" class="v688-ally-skills"></div><div id="v016-skill-help" class="v016-skill-help" role="status" aria-live="polite"></div><div class="v688-combat-actions"><button class="btn outline mini" onclick="requestInterrupt()">作戦中断</button><button id="target-cancel" class="btn outline mini" hidden onclick="cancellation()">ターゲット選択をキャンセル</button></div><details class="v688-combat-log" id="combat-log-details" ${battle.logOpen?'open':''} ontoggle="rememberBattleLog(this.open)"><summary>行動ログ <span class="tiny">開いて確認</span></summary><div id="battle-log" class="battlelog"></div></details>
   </div></div>`;
}
function battleStatuses(entity,enemy=false){
 if(!battle)return [];
 const t=battle.sim,out=[];
 if(!enemy){
  if(entity.shield>0)out.push(['shield','◇',`防護 ${Math.ceil(entity.shield)}`]);
  if(entity.regenUntil>t)out.push(['heal','✚',`継続回復 残り${Math.ceil(entity.regenUntil-t)}秒`]);
  if(entity.rallyUntil>t)out.push(['up','↑',`攻撃強化 残り${Math.ceil(entity.rallyUntil-t)}秒`]);
  if(entity.taunt>t)out.push(['taunt','◎',`挑発 残り${Math.ceil(entity.taunt-t)}秒`]);
  if(entity.healBuffUntil>t)out.push(['heal','✚',`回復量アップ 残り${Math.ceil(entity.healBuffUntil-t)}秒`]);
  if(entity.damageReduceUntil>t)out.push(['shield','◇',`被ダメージ軽減 残り${Math.ceil(entity.damageReduceUntil-t)}秒`]);
  if(entity.defenseBuffUntil>t)out.push(['shield','◇',`防御アップ 残り${Math.ceil(entity.defenseBuffUntil-t)}秒`]);
  if(entity.counterUntil>t)out.push(['up','↩',`反撃態勢 残り${Math.ceil(entity.counterUntil-t)}秒`]);
  if(entity.coverUntil>t)out.push(['shield','◇',`身代わり 残り${Math.ceil(entity.coverUntil-t)}秒`]);
 }else{
  if(entity.weakenUntil>t)out.push(['down','↓',`攻撃低下 残り${Math.ceil(entity.weakenUntil-t)}秒`]);
  if(entity.vulnerableUntil>t)out.push(['down',entity.charmedUntil>t?'♡':'▽',`${entity.charmedUntil>t?'見とれ中・':''}防御低下 残り${Math.ceil(entity.vulnerableUntil-t)}秒`]);
  if(entity.staggerUntil>t)out.push(['delay','◷',`行動遅延 残り${Math.ceil(entity.staggerUntil-t)}秒`]);
 }
 return out;
}
function statusMarkup(entity,enemy=false){const states=battleStatuses(entity,enemy);
 return states.length?`<span class="v680-statuses" aria-label="状態効果">${states.map(([cls,symbol,desc])=>`<span class="v680-status ${cls}" title="${esc(desc)}" aria-label="${esc(desc)}">${symbol}</span>`).join('')}</span>`:'';
}
function battlePopup(entity,amount,kind='enemy',critical=false){
 if(!battle||!entity||!Number.isFinite(amount)||amount<=0)return;
 if(kind==='enemy'||kind==='ally')AudioDirector.sfx('hit');
 const big=amount>=900||amount>=entity.max*.23;
 battle.popups.push({x:entity.x,y:entity.y,amount:Math.round(amount),kind,critical,big,time:battle.sim});
 if(battle.popups.length>30)battle.popups.splice(0,battle.popups.length-30);Q12C.onPopup(entity,kind);
 if(typeof ycEvent==='function'&&battle.allies.includes(entity))ycEvent(kind==='heal'?'heal':'hurt',entity,amount);
}
function popupMarkup(){
 battle.popups=battle.popups.filter(p=>battle.sim-p.time<1.05);
 return battle.popups.map(p=>{const a=Math.max(0,battle.sim-p.time),f=a/1.05;
 const dy=10-52*f-12*Math.sin(Math.PI*Math.min(1,f*2)),sc=1+.3*Math.sin(Math.PI*Math.min(1,f*1.35));
 return `<span class="v680-damage ${p.kind==='ally'?'taken':''} ${p.critical?'critical':''} ${p.big?'massive':''}" style="left:${p.x}%;top:${p.y}%;opacity:${Math.max(0,1-Math.pow(f,2)).toFixed(2)};transform:translate(-50%,${dy.toFixed(0)}px) scale(${sc.toFixed(2)})">${p.critical?'CRITICAL! ':''}${p.amount}</span>`}).join('');
}
function renderCombatFrame(full){
  if(!battle)return;
  if(battle.turnBattle){tbRender();return;}
  AudioDirector.sync(currentAudioContext());
  try{AmbientDirector.sync(currentAudioContext())}catch(_){}
  if(full||!$('arena'))$('app').innerHTML=mainShell(battlePage())+onboardingGuideMarkup();
  const arena=$('arena'),bars=$('ally-skills'),log=$('battle-log');if(!arena||!bars)return;
  const fighting=battle.phase==='fight',selected=battle.selection;
   const stage=$('v024-wave-callout');
   if(stage){
     const hasBoss=fighting&&battle.enemies.some(e=>e.hp>0&&e.kind==='boss');
     const phaseKey=`${battle.qid}-${battle.wave}-${battle.phase}-${hasBoss?'boss':'normal'}`;
     if(stage.dataset.phaseKey!==phaseKey){
       stage.dataset.phaseKey=phaseKey;
       stage.classList.remove('v024-callout-show','v024-callout-boss');
       stage.textContent=hasBoss?'BOSS ENCOUNTER':fighting?`WAVE ${battle.wave+1} · ENGAGE`:`WAVE ${Math.min(battle.wave+1,battle.totalWaves)} · APPROACH`;
       stage.classList.toggle('v024-callout-boss',hasBoss);
       // Re-trigger only on wave/phase changes, not on each combat animation frame.
       void stage.offsetWidth;
       stage.classList.add('v024-callout-show');
     }
   }
  arena.classList.toggle('marching',!fighting);arena.classList.toggle('v025-boss-arena',Q12HD.active(battle));
  arena.style.setProperty('--travel',`${Math.floor((battle.wave+battle.travel/STAGE_TRAVEL_TIME)*84)}px`);
  if(Q12C.scene(battle)){if(!arena.querySelector('.qcin-world'))arena.innerHTML=Q12C.arena(battle,selected,'',statusMarkup);Q12C.syncScene(arena,battle,selected,popupMarkup());}else arena.innerHTML=(Q12HD.active(battle)?'<div class="v025-mist"></div>':'')+`<div class="field-legend"><span>✦ 宵星市・${esc(QUEST_BY_ID[battle.qid]?.location||'宵星市')}</span><strong>${fighting?'交戦中・前進停止':'現場へ自動前進中 →'}</strong></div>`+
  battle.allies.map((a,i)=>{const u=unit(a.id);return `<button class="token ally rarity-${u.rarity.toLowerCase()} ${a.hp<=0?'dead':''} ${selected?.kind==='ally'?'targetable':''}" style="left:${a.x}%;top:${a.y}%" onclick="clickTarget('ally',${i})" aria-label="味方${person(u).name}"><div class="face"><img src="${unitIcon(u)}" alt=""></div><div class="health"><i style="width:${Math.max(0,a.hp/a.max*100)}%"></i></div><span class="nm">${esc(person(u).name)}</span><span class="v688-token-rarity">${u.rarity} · ${esc(u.title)}</span>${statusMarkup(a)}</button>`}).join('')+
  battle.enemies.map((e,i)=>`<button class="token enemy v024-enemy ${e.hp<=0?'dead':''} ${selected?.kind==='enemy'?'targetable':''} ${e.elite?'elite':''} ${e.kind||''} ${e.enraged?'enraged':''} ${e.charmedUntil>battle.sim?'v016-charmed':''}" style="left:${e.x}%;top:${e.y}%" onclick="clickTarget('enemy',${i})" aria-label="敵${e.name}"><div class="face">${battle.qid==='q12'?Q12HD.enemyFace(e):(battle.qid==='q17'&&e.kind==='boss'?'<img class="ibuki-token-icon" src="assets/enemies/boss_stand/ibuki.webp" alt="売人イブキ">':(e.icon|| (e.elite?'◈':'✧')))}</div><div class="health"><i style="width:${Math.max(0,e.hp/e.max*100)}%"></i></div><span class="nm">${e.name}</span>${statusMarkup(e,true)}</button>`).join('')+
  popupMarkup()+(battle.effect&&battle.sim-battle.effect.time<.85?`<div class="battle-fx ${battle.effect.kind==='enemy'?'hit':'heal'}">${esc(battle.effect.name)} ✧</div>`:'');
  const ibukiPanel=$('ibuki-boss-panel');if(ibukiPanel)ibukiPanel.hidden=!battle.enemies.some(e=>e.kind==='boss'&&e.hp>0);
  const help=$('v016-skill-help');if(help)help.innerHTML=battle.skillInfo?`<b>${esc(battle.skillInfo.title)}</b><p>${esc(battle.skillInfo.description)}</p><button class="btn mini" onclick="showSkillHelp(-1,-1)">閉じる</button>`:'';
  const skillHtml=battle.allies.map((a,i)=>{const u=unit(a.id),left=a.cooldowns.map(t=>Math.max(0,t-battle.sim));return `<div class="unitline v688-unitline rarity-${u.rarity.toLowerCase()}"><div class="v688-unit-identity"><img class="v688-unit-face" src="${unitIcon(u)}" alt=""><div class="v688-unit-data"><strong>${esc(person(u).name)} <span class="v688-rarity-label">${u.rarity}</span></strong><small title="${esc(u.title)}">${esc(u.title)}</small><div class="v688-hp"><i style="width:${Math.max(0,a.hp/a.max*100)}%"></i></div><small class="v688-hp-numeric">HP ${Math.ceil(a.hp)}/${a.max}</small>${statusMarkup(a)}</div></div><div class="v688-skill-pair">${u.s.map((name,j)=>`<div class="v016-skill-cell"><button type="button" class="skillbtn v688-skillbtn" ${a.hp<=0||left[j]>0||battle.done||!fighting?'disabled':''} onclick="pressSkill(${i},${j})"><span class="v688-skill-name">${esc(name)}</span>${left[j]>0?`<span class="v688-cooldown" aria-label="残り${left[j].toFixed(1)}秒">${left[j].toFixed(1)}s</span><span class="v688-cooldown-track" style="--remain:${Math.min(100,left[j]/(j===0?9:14)*100)}%"></span>`:''}</button><button type="button" class="v016-info-button" onclick="showSkillHelp(${i},${j})" aria-label="${esc(name)}の効果を見る">ⓘ</button></div>`).join('')}</div></div>`}).join('');
  if(!Q12C.scene(battle)||full||!bars.children.length)bars.innerHTML=skillHtml;else Q12C.syncSkills(bars,battle);
  Q12HD.updateHud(battle);Q12C.refresh(battle);
  if(log){log.innerHTML=battle.log.slice(-12).map(s=>`<div>${esc(s)}</div>`).join('');if(battle.logOpen)log.scrollTop=log.scrollHeight;}
   const cancelTarget=$('target-cancel');if(cancelTarget)cancelTarget.hidden=!(selected&&!battle.auto);
  const label=$('wave-phase');if(label)label.textContent=battle.slow?'対象指定中：スローモーション':fighting?'交戦中・前進停止':'移動中・自動前進';
  const b=$('battle-brief');if(b)b.textContent=battle.slow?'スロー中：光る対象をタップするとスキル発動。キャンセル可能。':fighting?'敵を全滅させると次のウェーブへ自動前進します。':'自動前進中。次の交戦地点まで進んでいます。';
  const fill=$('travel-fill');if(fill)fill.style.width=(fighting?100:Math.min(100,battle.travel/STAGE_TRAVEL_TIME*100))+'%';
  if($('clock'))$('clock').textContent=battle.sim.toFixed(1)+'秒';
  if($('wave-now'))$('wave-now').textContent=Math.min(battle.wave+1,battle.totalWaves);
  document.querySelectorAll('.wave-step').forEach((el,i)=>{el.classList.toggle('cleared',i<battle.wave);el.classList.toggle('current',i===battle.wave)});
  if(typeof ycRenderLegacy==='function')ycRenderLegacy();
}
function logBattle(text){battle.log.push(text);if(battle.log.length>70)battle.log.shift()}
// Explicit effect targeting replaces the old role-and-slot switch.
function skillTarget(u,j){return SKILL_TARGET[unitSkillType(u,j)]||'enemy'}
function toggleTarget(mode){if(!battle)return;battle.auto=mode==='auto';if(battle.auto){battle.selection=null;battle.slow=false}renderCombatFrame(true)}
function showSkillHelp(i,j){if(!battle)return;if(i<0){battle.skillInfo=null;renderCombatFrame(true);return}const a=battle.allies[i];if(!a)return;const u=unit(a.id);battle.skillInfo={title:person(u).name+'「'+u.s[j]+'」',description:skillDescription(u,j,skillRank(a.id))+' / 特性：'+passiveDescription(u)};renderCombatFrame(true)}
function pressSkill(i,j){if(!battle||battle.done||battle.phase!=='fight')return;const a=battle.allies[i],u=unit(a.id);if(a.hp<=0||a.cooldowns[j]>battle.sim)return;const kind=skillTarget(u,j);if(!battle.auto){battle.selection={i,j,kind};battle.slow=true;renderCombatFrame(true);return}let index=skillAutoTarget(kind,i,j);if(index<0)return;applySkill(i,j,kind,index);if(battle)renderCombatFrame(true)}
function skillAutoTarget(kind,i,j){
 const type=unitSkillType(unit(battle.allies[i].id),j);
 if(type==='reset_one'||type==='cover'){
  const allies=battle.allies.map((a,n)=>({a,n})).filter(v=>v.n!==i&&v.a.hp>0);
  if(!allies.length)return -1;
  allies.sort((x,y)=>type==='reset_one'?(y.a.cooldowns.reduce((n,v)=>n+Math.max(0,v-battle.sim),0)-x.a.cooldowns.reduce((n,v)=>n+Math.max(0,v-battle.sim),0)):(x.a.hp/x.a.max-y.a.hp/y.a.max));
  return allies[0].n;
 }
 return autoTarget(kind,i);
}
function autoTarget(kind,i){if(kind==='enemy'){const pool=battle.enemies.map((e,n)=>({...e,n})).filter(e=>e.hp>0).sort((a,b)=>a.hp/a.max-b.hp/b.max);if(Q12HD.active(battle)){const want=Q12HD.choose(battle,battle.enemies.filter(e=>e.hp>0));if(want)return battle.enemies.indexOf(want)}return pool.length?pool[0].n:-1}const pool=battle.allies.map((a,n)=>({...a,n})).filter(a=>a.hp>0).sort((a,b)=>a.hp/a.max-b.hp/b.max);return pool.length?pool[0].n:-1}
function clickTarget(kind,i){const sl=battle?.selection;if(!sl||sl.kind!==kind||battle.phase!=='fight')return;if(kind==='enemy'&&(!battle.enemies[i]||battle.enemies[i].hp<=0))return;if(kind==='ally'&&(!battle.allies[i]||battle.allies[i].hp<=0))return;applySkill(sl.i,sl.j,kind,i);if(battle){battle.selection=null;battle.slow=false;renderCombatFrame(true)}}
function applyBattleStartPassives(){
 if(!battle)return;
 const allies=battle.allies;
 for(const a of allies){
  const u=unit(a.id),pass=unitPassive(u),strength=passiveValue(u);
  if(pass.type==='start_shield')a.shield+=strength*20;
  if(pass.type==='team_start_atk')for(const ally of allies){ally.rallyUntil=Math.max(ally.rallyUntil||0,10);ally.rallyMult=Math.max(ally.rallyMult||1,1+strength/100)};
 }
}
function passiveAttackMultiplier(a,e){
 const u=unit(a.id),p=unitPassive(u),v=passiveValue(u)/100;
 if(p.type==='attack'||p.type==='renka_attack'||p.type==='honoka_attack'||p.type==='rio_attack'||p.type==='v0950_attack')return 1+v;
 if(p.type==='finish'&&e.hp/e.max<=.5)return 1+v;
 if(p.type==='weaken_finish'&&e.vulnerableUntil>battle.sim)return 1+v;
 return 1;
}
function passiveHealMultiplier(a,teammate){const u=unit(a.id),p=unitPassive(u),v=passiveValue(u)/100;return 1+((p.type==='heal'||p.type==='v0950_heal')?v:(((p.type==='rescue'||p.type==='marika_rescue')&&teammate.hp/teammate.max<=.5)?v:0))}
function passiveShieldMultiplier(a,teammate){const u=unit(a.id),p=unitPassive(u),v=passiveValue(u)/100;return 1+((p.type==='shield_low'&&teammate.hp/teammate.max<=.5)||p.type==='shield'?v:0)}
function passiveIncomingMultiplier(a){const p=unitPassive(unit(a.id));return p.type==='guard'?1-passiveValue(unit(a.id))/100:1}
function tickTimedEffects(){
 if(!battle)return;
 const t=battle.sim;
 for(const a of battle.allies){
  if(a.regenUntil>0&&a.regenNext>0){
   while(a.regenNext<=t&&a.regenNext<=a.regenUntil&&a.hp>0){const amt=Math.min(a.max-a.hp,Math.round((a.regenAmount||0)*(a.healBuffUntil>t?(a.healBuffMult||1):1)));bstatAdd(a,'healed',amt);a.hp+=amt;a.regenNext+=2;if(amt>0){battlePopup(a,amt,'heal');logBattle(`${person(unit(a.id)).name}の継続回復 +${amt}HP`)}}
   if(t>=a.regenUntil){a.regenUntil=0;a.regenNext=0;a.regenAmount=0}
  }
  if(a.rallyUntil<=t)a.rallyMult=1;
  if((a.healBuffUntil||0)<=t)a.healBuffMult=1;
  if((a.damageReduceUntil||0)<=t)a.damageReduceMult=1;
  if((a.defenseBuffUntil||0)<=t)a.defenseBuffMult=1;
  if(a.counterUntil&&a.counterUntil<=t){a.counterUntil=0;a.counterPower=0}
  if(a.coverUntil&&a.coverUntil<=t){a.coverUntil=0;a.coveredBy=-1}
 }
 for(const e of battle.enemies){
  if(e.vulnerableUntil&&t>=e.vulnerableUntil){e.vulnerableUntil=0;e.vulnerableMult=1;e.charmedUntil=0}
  if(e.weakenUntil&&t>=e.weakenUntil){e.weakenUntil=0;e.weakenMult=1}
  if(e.staggerUntil&&t>=e.staggerUntil)e.staggerUntil=0;
 }
}
function applySkill(i,j,kind,target){
 if(!battle||battle.done||battle.phase!=='fight')return;
 const a=battle.allies[i];if(!a||a.hp<=0||a.cooldowns[j]>battle.sim)return;
 const u=unit(a.id),type=unitSkillType(u,j),expected=skillTarget(u,j),rank=skillRank(a.id),boost=1+rank*.13;
 if(kind!==expected)return;
 const enemy=kind==='enemy'?battle.enemies[target]:null,teammate=kind==='ally'?battle.allies[target]:null;
 if(kind==='enemy'&&(!enemy||enemy.hp<=0)||kind==='ally'&&(!teammate||teammate.hp<=0))return;
 if((type==='cover'||type==='reset_one')&&teammate===a)return;
 if(typeof ycEvent==='function')ycEvent(kind==='enemy'?'attack':'glow',a);
 a.cooldowns[j]=battle.sim+(j===0?9:14);Q12C.onStrike(a,kind==='enemy'?enemy:{id:'ally'},'skill');
 battle.effect={kind,who:person(u).name,name:u.s[j],time:battle.sim};
 const log=(str)=>logBattle(`${person(u).name}「${u.s[j]}」 ${str}`);
 const strike=(e,base,mult=1,options={})=>{
  if(!e||e.hp<=0)return 0;
  const critical=Math.random()<.12;
  const finisher=u.id==='ageha_daily'&&j===1&&e.vulnerableUntil>battle.sim?1.35:1;
  const raw=Math.max(1,Math.round(base*(a.atk/18)*boost*(a.rallyUntil>battle.sim?a.rallyMult||1:1)*passiveAttackMultiplier(a,e)*mult*finisher*(critical?1.5:1)));
  const damage=allyAttackDamage(e,raw,options);const actual=Math.min(e.hp,damage);e.hp=Math.max(0,e.hp-damage);bossRage(e);battlePopup(e,actual,'enemy',critical);bstatAdd(a,'dealt',actual);return actual;
 };
 const heal=(ally,base)=>{const n=Math.round(base*20*boost*passiveHealMultiplier(a,ally)*(ally.healBuffUntil>battle.sim?(ally.healBuffMult||1):1));const gain=Math.min(ally.max-ally.hp,n);ally.hp+=gain;if(gain>0)battlePopup(ally,gain,'heal');bstatAdd(a,'healed',gain);return gain};
 const shield=(ally,base)=>{const n=Math.round(base*20*boost*passiveShieldMultiplier(a,ally));ally.shield+=n;bstatAdd(a,'shield',n);return n};
 switch(type){

 // v0960: composite effects built on existing heal/strike/buff mechanics.
 case 'v0960_hana_heal_def':{
   const amount=heal(teammate,NEW_UNIT_EFFECTS_V0960.healBig),rate=NEW_UNIT_EFFECTS_V0960.hanaDefensePercent/100*boost;
   teammate.defenseBuffMult=Math.max(teammate.defenseBuffMult||1,1+rate);
   teammate.defenseBuffUntil=Math.max(teammate.defenseBuffUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0960.hanaDefenseSeconds);
   log(person(unit(teammate.id)).name+'を'+amount+'回復／防御+'+Math.round(rate*100)+'%／8秒');break;
 }
 case 'v0960_nemu_strike_atk':{
   const damage=strike(enemy,NEW_UNIT_EFFECTS_V0960.nemuStrike),rate=NEW_UNIT_EFFECTS_V0960.nemuAttackPercent/100*boost;
   a.rallyMult=Math.max(a.rallyMult||1,1+rate);
   a.rallyUntil=Math.max(a.rallyUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0960.nemuAttackSeconds);
   log(enemy.name+'に'+damage+'ダメージ／自身攻撃+'+Math.round(rate*100)+'%／6秒');break;
 }
 case 'v0960_single_22':{
   log(enemy.name+'に'+strike(enemy,22)+'ダメージ');break;
 }
 case 'v0960_miku_defense':{
   const rate=NEW_UNIT_EFFECTS_V0960.mikuDefensePercent/100*boost*
    (unitPassive(u).type==='v0950_buff'?1+passiveValue(u)/100:1);
   for(const ally of battle.allies.filter(x=>x.hp>0)){
    ally.defenseBuffMult=Math.max(ally.defenseBuffMult||1,1+rate);
    ally.defenseBuffUntil=Math.max(ally.defenseBuffUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0960.mikuDefenseSeconds);
   }
   log('味方全体の防御+'+(rate*100).toFixed(2)+'%／8秒（特性込み）');break;
 }
 case 'v0960_maki_heal_atk':{
   let total=0;const rate=NEW_UNIT_EFFECTS_V0960.makiAttackPercent/100*boost;
   for(const ally of battle.allies.filter(x=>x.hp>0)){
    total+=heal(ally,NEW_UNIT_EFFECTS_V0960.healSmall);
    ally.rallyMult=Math.max(ally.rallyMult||1,1+rate);
    ally.rallyUntil=Math.max(ally.rallyUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0960.makiAttackSeconds);
   }
   log('味方全体を合計'+total+'回復／攻撃+'+Math.round(rate*100)+'%／8秒');break;
 }

 // v0950: combinations reuse existing strike, heal, buffs, cooldown and cleanse primitives.
 case 'v0950_kotori_heal_atk':{
  const amount=heal(teammate,NEW_UNIT_EFFECTS_V0950.bigHeal),rate=NEW_UNIT_EFFECTS_V0950.healAttackPercent/100*boost;
  teammate.rallyMult=Math.max(teammate.rallyMult||1,1+rate);
  teammate.rallyUntil=Math.max(teammate.rallyUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0950.healAttackSeconds);
  log(person(unit(teammate.id)).name+'を'+amount+'回復／攻撃+'+(rate*100).toFixed(1)+'%／8秒');break;
 }
 case 'v0950_kotori_heal_ct':{
  let total=0;const secs=NEW_UNIT_EFFECTS_V0950.teamCtSeconds*boost;
  for(const ally of battle.allies.filter(x=>x.hp>0)){
   total+=heal(ally,NEW_UNIT_EFFECTS_V0950.smallHeal);
   ally.cooldowns=ally.cooldowns.map(t=>Math.max(battle.sim,t-secs));
  }
  log('全体を合計'+total+'回復／残りスキルCT-'+secs.toFixed(1)+'秒');break;
 }
 case 'v0950_aoba_strike_def':{
  const damage=strike(enemy,NEW_UNIT_EFFECTS_V0950.aobaStrike);
  // Existing battle semantics express defense-down as extra received damage.
  const rate=NEW_UNIT_EFFECTS_V0950.aobaDefenseDownPercent/100*boost;
  enemy.vulnerableMult=Math.max(enemy.vulnerableMult||1,1+rate);
  enemy.vulnerableUntil=Math.max(enemy.vulnerableUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0950.aobaDefenseDownSeconds);
  log(enemy.name+'に'+damage+'ダメージ／防御低下（被ダメージ+'+Math.round(rate*100)+'%）／6秒');break;
 }
 case 'v0950_mia_attack':{
  const rate=NEW_UNIT_EFFECTS_V0950.miaAttackPercent/100*boost*(unitPassive(u).type==='v0950_buff'?1+passiveValue(u)/100:1);
  for(const ally of battle.allies.filter(x=>x.hp>0)){
   ally.rallyMult=Math.max(ally.rallyMult||1,1+rate);
   ally.rallyUntil=Math.max(ally.rallyUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0950.miaAttackSeconds);
  }
  log('味方全体の攻撃+'+(rate*100).toFixed(2)+'%／8秒（特性込み）');break;
 }
 case 'v0950_yua_strike_atk':{
  const damage=strike(enemy,NEW_UNIT_EFFECTS_V0950.yuaStrike),rate=NEW_UNIT_EFFECTS_V0950.yuaAttackPercent/100*boost;
  a.rallyMult=Math.max(a.rallyMult||1,1+rate);
  a.rallyUntil=Math.max(a.rallyUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0950.yuaAttackSeconds);
  log(enemy.name+'に'+damage+'ダメージ／自身の攻撃+'+Math.round(rate*100)+'%／6秒');break;
 }
 case 'v0950_ayaka_heal_def':{
  let total=0;const rate=NEW_UNIT_EFFECTS_V0950.ayakaDefensePercent/100*boost;
  for(const ally of battle.allies.filter(x=>x.hp>0)){
   total+=heal(ally,NEW_UNIT_EFFECTS_V0950.smallHeal);
   ally.defenseBuffMult=Math.max(ally.defenseBuffMult||1,1+rate);
   ally.defenseBuffUntil=Math.max(ally.defenseBuffUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0950.ayakaDefenseSeconds);
  }
  log('味方全体を合計'+total+'回復／防御+'+Math.round(rate*100)+'%／8秒');break;
 }
 case 'v0950_ayaka_heal_cleanse':{
  for(const key of ['weakenUntil','vulnerableUntil','staggerUntil','attackDownUntil','defenseDownUntil','healDownUntil'])teammate[key]=0;
  teammate.weakenMult=1;teammate.vulnerableMult=1;
  const amount=heal(teammate,NEW_UNIT_EFFECTS_V0950.bigHeal);
  log(person(unit(teammate.id)).name+'の弱体を解除／'+amount+'回復');break;
 }

 // PR32/PR36 stage2: three isolated new effects; old cases unchanged.
 case 'rena_defense_up_22':{
  const value=NEW_UNIT_EFFECTS_V0870.renaDefensePercent/100*boost*
   (unitPassive(u).type==='sayaka_buff'?1+passiveValue(u)/100:1);
  for(const ally of battle.allies.filter(x=>x.hp>0)){
   ally.defenseBuffMult=Math.max(ally.defenseBuffMult||1,1+value);
   ally.defenseBuffUntil=Math.max(ally.defenseBuffUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0870.renaDefenseSeconds);
  }
  log('味方全体の防御+'+(value*100).toFixed(2)+'%／'+NEW_UNIT_EFFECTS_V0870.renaDefenseSeconds+'秒');break;
 }
 case 'rena_cleanse_heal_all_30':{
  let total=0;
  for(const ally of battle.allies.filter(x=>x.hp>0)){
   for(const key of ['weakenUntil','vulnerableUntil','staggerUntil','attackDownUntil','defenseDownUntil','healDownUntil'])ally[key]=0;
   ally.weakenMult=1;ally.vulnerableMult=1;
   total+=heal(ally,NEW_UNIT_EFFECTS_V0870.renaHealAll);
  }
  log('味方全体の弱体を解除／合計'+total+'回復');break;
 }
 case 'rino_cleanse_heal_one_57':{
  for(const key of ['weakenUntil','vulnerableUntil','staggerUntil','attackDownUntil','defenseDownUntil','healDownUntil'])teammate[key]=0;
  teammate.weakenMult=1;teammate.vulnerableMult=1;
  log(person(unit(teammate.id)).name+'の弱体を解除／'+heal(teammate,NEW_UNIT_EFFECTS_V0870.rinoCleanseHealOne)+'回復');break;
 }
 // PR #59 formally adopted four SR units (v0860). Legacy skill cases unchanged.
 case 'sayaka_team_attack_up':{
  const rate=NEW_UNIT_EFFECTS_V0860.sayakaAttackPercent/100*boost*
   (unitPassive(u).type==='sayaka_buff'?1+passiveValue(u)/100:1);
  const duration=NEW_UNIT_EFFECTS_V0860.sayakaBuffSeconds;
  for(const ally of battle.allies.filter(x=>x.hp>0)){
   ally.rallyMult=Math.max(ally.rallyMult||1,1+rate);
   ally.rallyUntil=Math.max(ally.rallyUntil||0,battle.sim+duration);
  }
  log(`味方全員の攻撃+${(rate*100).toFixed(2)}%／${duration}秒`);break;
 }
 case 'sayaka_team_defense_up':{
  const rate=NEW_UNIT_EFFECTS_V0860.sayakaDefensePercent/100*boost*
   (unitPassive(u).type==='sayaka_buff'?1+passiveValue(u)/100:1);
  const duration=NEW_UNIT_EFFECTS_V0860.sayakaBuffSeconds;
  for(const ally of battle.allies.filter(x=>x.hp>0)){
   ally.defenseBuffMult=Math.max(ally.defenseBuffMult||1,1+rate);
   ally.defenseBuffUntil=Math.max(ally.defenseBuffUntil||0,battle.sim+duration);
  }
  log(`味方全員の防御+${(rate*100).toFixed(2)}%／${duration}秒`);break;
 }
 case 'marika_heal_all_22':{
  let total=0;
  for(const ally of battle.allies.filter(x=>x.hp>0))total+=heal(ally,NEW_UNIT_EFFECTS_V0860.marikaHealAll);
  log(`味方全体を計${total}回復`);break;
 }
 case 'marika_heal_one_65':{
  log(`${person(unit(teammate.id)).name}を${heal(teammate,NEW_UNIT_EFFECTS_V0860.marikaHealOne)}回復`);break;
 }
 case 'nanami_strike_26':{
  log(`${enemy.name}に${strike(enemy,NEW_UNIT_EFFECTS_V0860.nanamiStrikeBase)}ダメージ`);break;
 }
 case 'nanami_attack_down':{
  const value=NEW_UNIT_EFFECTS_V0860.nanamiAttackDownPercent/100*boost;
  const seconds=NEW_UNIT_EFFECTS_V0860.nanamiAttackDownSeconds+
   (unitPassive(u).type==='nanami_debuff_extend'?passiveValue(u):0);
  enemy.weakenMult=Math.min(enemy.weakenMult||1,Math.max(.5,1-value));
  enemy.weakenUntil=Math.max(enemy.weakenUntil||0,battle.sim+seconds);
  log(`${enemy.name}の攻撃-${Math.round(value*100)}%／${seconds}秒`);break;
 }
 case 'rio_strike_self_attack':{
  // Deal damage first, then enable the self-buff for subsequent attacks.
  const dealt=strike(enemy,NEW_UNIT_EFFECTS_V0860.rioStrikeBase);
  const rate=NEW_UNIT_EFFECTS_V0860.rioSelfAttackPercent/100*boost;
  a.rallyMult=Math.max(a.rallyMult||1,1+rate);
  a.rallyUntil=Math.max(a.rallyUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0860.rioSelfAttackSeconds);
  log(`${enemy.name}に${dealt}ダメージ／自身の攻撃+${Math.round(rate*100)}%／${NEW_UNIT_EFFECTS_V0860.rioSelfAttackSeconds}秒`);break;
 }
 case 'rio_aoe_18':{
  let n=0,total=0;
  for(const e of battle.enemies.filter(x=>x.hp>0)){
   total+=strike(e,NEW_UNIT_EFFECTS_V0860.rioAoeBase);n++;
  }
  log(`敵${n}体に威力${NEW_UNIT_EFFECTS_V0860.rioAoeBase}で合計${total}ダメージ`);break;
 }
 // PR #95 adopted trio: isolated approved SR effects; no legacy case changes.
 case 'cecil_defense_up':{
  const v=NEW_UNIT_EFFECTS_V0850.cecilDefensePercent/100*boost*
   (unitPassive(u).type==='cecil_buff'?1+passiveValue(u)/100:1);
  for(const ally of battle.allies.filter(x=>x.hp>0)){
   ally.defenseBuffMult=Math.max(ally.defenseBuffMult||1,1+v);
   ally.defenseBuffUntil=Math.max(ally.defenseBuffUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0850.cecilDefenseSeconds);
  }
  log(`味方全体の防御力+${(v*100).toFixed(2)}%／${NEW_UNIT_EFFECTS_V0850.cecilDefenseSeconds}秒`);break;
 }
 case 'cecil_team_ct':{
  const n=NEW_UNIT_EFFECTS_V0850.cecilTeamCtSeconds*boost;
  for(const ally of battle.allies.filter(x=>x.hp>0))ally.cooldowns=ally.cooldowns.map(t=>Math.max(battle.sim,t-n));
  log(`味方全体の残りCTを${n.toFixed(1)}秒短縮`);break;
 }
 case 'honoka_strike_ct':{
  const damage=strike(enemy,NEW_UNIT_EFFECTS_V0850.honokaStrikeBase);
  enemy.attackTimer=Math.max(0,enemy.attackTimer)+NEW_UNIT_EFFECTS_V0850.honokaEnemyCtSeconds*boost;
  log(`${enemy.name}に${damage}ダメージ／次回攻撃CT+${(NEW_UNIT_EFFECTS_V0850.honokaEnemyCtSeconds*boost).toFixed(1)}秒`);break;
 }
 case 'honoka_enemy_attack_down_all':{
  const value=NEW_UNIT_EFFECTS_V0850.honokaEnemyAttackDownPercent/100*boost;
  const alive=battle.enemies.filter(x=>x.hp>0);
  for(const e of alive){
   e.weakenMult=Math.min(e.weakenMult||1,Math.max(.5,1-value));
   e.weakenUntil=Math.max(e.weakenUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0850.honokaEnemyAttackDownSeconds);
  }
  log(`生存敵${alive.length}体の攻撃-${Math.round(value*100)}%／${NEW_UNIT_EFFECTS_V0850.honokaEnemyAttackDownSeconds}秒`);break;
 }
 case 'kana_heal_all_25':{
  let total=0;
  for(const ally of battle.allies.filter(x=>x.hp>0))total+=heal(ally,NEW_UNIT_EFFECTS_V0850.kanaAllHeal);
  log(`味方全員を計${total}回復`);break;
 }
 // Dedicated SR effects only; existing skill cases are unchanged.
 case 'suzuha_defense_up':{
  const v=NEW_UNIT_EFFECTS_V0840.suzuhaDefensePercent/100*boost*
   (unitPassive(u).type==='suzuha_defense_focus'?1+passiveValue(u)/100:1);
  for(const ally of battle.allies.filter(x=>x.hp>0)){
   ally.defenseBuffMult=Math.max(ally.defenseBuffMult||1,1+v);
   ally.defenseBuffUntil=Math.max(ally.defenseBuffUntil||0,battle.sim+NEW_UNIT_EFFECTS_V0840.suzuhaDefenseSeconds);
  }
  log(`味方全体の防御力+${(v*100).toFixed(2)}%／${NEW_UNIT_EFFECTS_V0840.suzuhaDefenseSeconds}秒`);break;
 }
 case 'suzuha_cleanse_heal':{
  for(const key of ['weakenUntil','vulnerableUntil','staggerUntil','attackDownUntil','defenseDownUntil','healDownUntil'])teammate[key]=0;
  teammate.weakenMult=1;teammate.vulnerableMult=1;
  log(`${person(unit(teammate.id)).name}の弱体を解除／${heal(teammate,NEW_UNIT_EFFECTS_V0840.suzuhaCleanseHeal)}回復`);break;
 }
 case 'renka_strike_down':{
  const shion=u.id==='fujimiya_shion_work';
  const strikeBase=shion?NEW_UNIT_EFFECTS_V0930.strikeBase:NEW_UNIT_EFFECTS_V0840.renkaStrikeBase;
  const attackDown=shion?NEW_UNIT_EFFECTS_V0930.attackDownPercent:NEW_UNIT_EFFECTS_V0840.renkaAttackDownPercent;
  const duration=shion?NEW_UNIT_EFFECTS_V0930.attackDownSeconds:NEW_UNIT_EFFECTS_V0840.renkaAttackDownSeconds;
  const damage=strike(enemy,strikeBase);
  const value=attackDown/100*boost;
  enemy.weakenMult=Math.min(enemy.weakenMult||1,Math.max(.5,1-value));
  enemy.weakenUntil=Math.max(enemy.weakenUntil||0,battle.sim+duration);
  log(`${enemy.name}に${damage}ダメージ／攻撃-${Math.round(value*100)}%／${duration}秒`);break;
 }
 case 'renka_enemy_ct_all':{
  const seconds=NEW_UNIT_EFFECTS_V0840.renkaEnemyCtAllSeconds*boost;
  const enemies=battle.enemies.filter(x=>x.hp>0);
  for(const e of enemies)e.attackTimer=Math.max(0,e.attackTimer)+seconds;
  log(`生存敵${enemies.length}体の次回攻撃CTを${seconds.toFixed(1)}秒延長`);break;
 }
 case 'single':log(`${enemy.name}に${strike(enemy,34)}ダメージ`);break;
 case 'drain':{const damage=strike(enemy,30),value=Math.min(a.max-a.hp,Math.round(damage*.30*(unitPassive(u).type==='drain_heal_focus'?1+passiveValue(u)/100:1)));bstatAdd(a,'healed',value);a.hp+=value;if(value)battlePopup(a,value,'heal');log(`${enemy.name}に${damage}ダメージ／自身を${value}回復`);break}
 case 'pierce':log(`${enemy.name}に防護貫通で${strike(enemy,31,unitPassive(u).type==='pierce_focus'?1+passiveValue(u)/100:1,{pierce:true})}ダメージ`);break;
 case 'finisher':{const remaining=enemy.hp/enemy.max;const multiplier=1+.75*(1-remaining);log(`${enemy.name}にとどめ${strike(enemy,28,multiplier)}ダメージ`);break}
 case 'aoe':{let n=0,tot=0;for(const e of battle.enemies.filter(x=>x.hp>0)){tot+=strike(e,21,unitPassive(u).type==='aoe_focus'?1+passiveValue(u)/100:1);n++}log(`敵${n}体に計${tot}ダメージ`);break}
 case 'combo':{let n=0;for(let k=0;k<3;k++){if(enemy.hp<=0)break;n+=strike(enemy,16,unitPassive(u).type==='combo_focus'?1+passiveValue(u)/100:1)}log(`${enemy.name}に3連撃（計${n}ダメージ）`);break}
 case 'def_down':enemy.vulnerableMult=1+.2*boost;enemy.vulnerableUntil=Math.max(enemy.vulnerableUntil||0,battle.sim+7+(unitPassive(u).type==='scan_extend'?passiveValue(u):0));if(u.id==='cocoa_daily')enemy.charmedUntil=enemy.vulnerableUntil;log(`${enemy.name}を7秒間防御低下（被ダメージ+${Math.round(20*boost)}%）${u.id==='cocoa_daily'?'・見とれる演出':''}`);break;
 case 'heal_one':log(`${person(unit(teammate.id)).name}を${heal(teammate,57)}回復`);break;
 case 'cleanse':{for(const key of ['weakenUntil','vulnerableUntil','staggerUntil','attackDownUntil','defenseDownUntil','healDownUntil'])teammate[key]=0;teammate.weakenMult=1;teammate.vulnerableMult=1;log(`${person(unit(teammate.id)).name}の弱体を解除／${heal(teammate,20)}回復`);break}
 case 'heal_boost':{const v=.18*boost;for(const ally of battle.allies.filter(x=>x.hp>0)){ally.healBuffMult=Math.max(ally.healBuffMult||1,1+v);ally.healBuffUntil=Math.max(ally.healBuffUntil||0,battle.sim+8)}log(`味方全体の受ける回復量+${Math.round(v*100)}%／8秒`);break}
 case 'heal_shield':{const focus=unitPassive(u).type==='heal_shield_focus'?1+passiveValue(u)/100:1;const h=heal(teammate,24*focus),sh=shield(teammate,18*focus);log(`${person(unit(teammate.id)).name}を${h}回復＋防護${sh}`);break}
 case 'heal_all':{let total=0;for(const ally of battle.allies.filter(x=>x.hp>0))total+=heal(ally,27*(unitPassive(u).type==='heal_all_focus'?1+passiveValue(u)/100:1));log(`味方全員を計${total}回復`);break}
 case 'regen':{const amount=Math.round(11*boost*passiveHealMultiplier(a,teammate)*(unitPassive(u).type==='regen_focus'?1+passiveValue(u)/100:1));teammate.regenAmount=Math.max(teammate.regenAmount||0,amount);teammate.regenUntil=Math.max(teammate.regenUntil||0,battle.sim+8+(unitPassive(u).type==='regen_duration'?passiveValue(u):0));teammate.regenNext=battle.sim+2;log(`${person(unit(teammate.id)).name}に2秒ごと${amount}回復／${8+(unitPassive(u).type==='regen_duration'?passiveValue(u):0)}秒`);break}
 case 'shield_one':log(`${person(unit(teammate.id)).name}に防護${shield(teammate,56*(unitPassive(u).type==='shield_one_focus'?1+passiveValue(u)/100:1))}`);break;
 case 'shield_all':{let total=0;for(const ally of battle.allies.filter(x=>x.hp>0))total+=shield(ally,25*(unitPassive(u).type==='shield_all_focus'?1+passiveValue(u)/100:1));log(`味方全員に防護（計${total}）`);break}
 case 'counter':{a.counterUntil=Math.max(a.counterUntil||0,battle.sim+8*boost);a.counterPower=.45*boost;log(`自身に${(8*boost).toFixed(1)}秒の反撃態勢`);break}
 case 'damage_reduce':{const value=.18*boost;for(const ally of battle.allies.filter(x=>x.hp>0)){ally.damageReduceMult=Math.min(ally.damageReduceMult||1,Math.max(.4,1-value));ally.damageReduceUntil=Math.max(ally.damageReduceUntil||0,battle.sim+8)}log(`味方全体の被ダメージを${Math.round(value*100)}%軽減／8秒`);break}
 case 'cover':{teammate.coveredBy=i;teammate.coverUntil=Math.max(teammate.coverUntil||0,battle.sim+8*boost);log(`${person(unit(teammate.id)).name}の攻撃を${(8*boost).toFixed(1)}秒肩代わり`);break}
 case 'taunt':{const duration=6*boost;const n=shield(a,24);a.taunt=Math.max(a.taunt||0,battle.sim+duration);log(`自身が${duration.toFixed(1)}秒挑発、防護${n}`);break}
 case 'defense_up':{const value=.30*boost*(unitPassive(u).type==='defense_up_focus'?1+passiveValue(u)/100:1);for(const ally of battle.allies.filter(x=>x.hp>0)){ally.defenseBuffMult=Math.max(ally.defenseBuffMult||1,1+value);ally.defenseBuffUntil=Math.max(ally.defenseBuffUntil||0,battle.sim+8)}log(`味方全体の防御力+${Math.round(value*100)}%／8秒`);break}
 case 'enemy_ct':{const seconds=2.6*boost*(unitPassive(u).type==='enemy_ct_focus'?1+passiveValue(u)/100:1);enemy.attackTimer=Math.max(0,enemy.attackTimer)+seconds;log(`${enemy.name}の次回攻撃CTを${seconds.toFixed(1)}秒延長`);break}
 case 'reset_one':{teammate.cooldowns=[battle.sim,battle.sim];if(unitPassive(u).type==='reset_one_guard'){const guard=.01*passiveValue(u);teammate.defenseBuffMult=Math.max(teammate.defenseBuffMult||1,1+guard);teammate.defenseBuffUntil=Math.max(teammate.defenseBuffUntil||0,battle.sim+8);}log(`${person(unit(teammate.id)).name}のスキルCTを即時回復`);break}
 case 'attack_up':{const value=.18*boost;for(const ally of battle.allies.filter(x=>x.hp>0)){ally.rallyMult=Math.max(ally.rallyMult||1,1+value);ally.rallyUntil=Math.max(ally.rallyUntil||0,battle.sim+8)}log(`味方全員の攻撃+${Math.round(value*100)}%／8秒`);break}
 case 'ct':{const n=2.3*boost*(unitPassive(u).type==='ct_focus'?1+passiveValue(u)/100:1);for(const ally of battle.allies.filter(x=>x.hp>0))ally.cooldowns=ally.cooldowns.map(t=>Math.max(battle.sim,t-n));log(`味方全員の残りCTを${n.toFixed(1)}秒短縮`);break}
 case 'attack_down':{const value=.28*boost;enemy.weakenMult=Math.max(.5,1-value);enemy.weakenUntil=Math.max(enemy.weakenUntil||0,battle.sim+8+(unitPassive(u).type==='attack_down_extend'?passiveValue(u):0));log(`${enemy.name}の攻撃-${Math.round(value*100)}%／${8+(unitPassive(u).type==='attack_down_extend'?passiveValue(u):0)}秒`);break}
 case 'stun':{const seconds=1.8*boost;enemy.staggerUntil=Math.max(enemy.staggerUntil||0,battle.sim+seconds+(unitPassive(u).type==='stun_extend'?passiveValue(u):0));log(`${enemy.name}を${seconds.toFixed(1)}秒足止め`);break}
 default:log('スキル設定を確認してください');break;
 }
 checkBattleDone();
}

function tick(t){
  if(!battle||battle.done||view!=='combat')return;
  const frameBattle=battle;
  if(!lastFrame)lastFrame=t;const dt=Math.min(.07,(t-lastFrame)/1000);lastFrame=t;
  if(Q12C.paused(battle)){activeTimer=requestAnimationFrame(tick);return}const d=dt*(battle.slow?.15:1)*Q12C.speed(battle);battle.sim+=d;if(battle.qid==='q35'&&battle.sim>=60){finishBattle(true);return;}if(battle.qid==='q52'&&battle.sim>=75){finishBattle(true);return;}tickTimedEffects();
  if(battle.phase==='advance'){
    battle.travel+=d;
    battle.allies.forEach((a,i)=>{if(a.hp>0){a.x=Math.min(36+(i%2)*18,18+(i%2)*22+14*(battle.travel/STAGE_TRAVEL_TIME));a.y=30+Math.floor(i/2)*45;}});
    if(battle.travel>=STAGE_TRAVEL_TIME)launchWave();
  }else if(battle.phase==='fight'){
    Q12HD.update(battle);
    let enemyLive=battle.enemies.filter(e=>e.hp>0),alliesLive=battle.allies.filter(a=>a.hp>0);
    for(const a of alliesLive){
      const target=Q12HD.choose(battle,enemyLive);if(!target)break;
      // Move inside the fixed top-down arena to close distance, never advance the stage camera during fighting.
      a.x=Math.min(31+(battle.allies.indexOf(a)%2)*21,a.x+d*3.1);a.y=30+Math.floor(battle.allies.indexOf(a)/2)*45;
      a.attackTimer-=d;
      if(a.attackTimer<=0){Q12C.onStrike(a,target,'attack');const crit=Math.random()<.12,damage=allyAttackDamage(target,Math.max(1,Math.round(a.atk*.57*(a.rallyUntil>battle.sim?a.rallyMult||1.18:1)*passiveAttackMultiplier(a,target)*(crit?1.5:1))));bstatAdd(a,'dealt',Math.min(target.hp,damage));target.hp=Math.max(0,target.hp-damage);bossRage(target);battlePopup(target,damage,'enemy',crit);if(typeof ycEvent==='function')ycEvent('attack',a);a.attackTimer=ROLES[unit(a.id).role].rate;logBattle(`${person(unit(a.id)).name}の通常攻撃 ${damage}ダメージ${crit?'（クリティカル）':''}`);enemyLive=battle.enemies.filter(e=>e.hp>0)}
    }
    for(const e of enemyLive){
      if(e.kind==='cage')continue;
      e.attackTimer-=d;
      if(e.attackTimer<=0&&alliesLive.length){if(e.staggerUntil>battle.sim)continue;if(Q12HD.specialAttack(battle,e)){alliesLive=battle.allies.filter(a=>a.hp>0);continue;}const provoker=alliesLive.find(a=>a.taunt>battle.sim);const tank=alliesLive.find(a=>unit(a.id).role==='tank');const chosen=provoker||(tank&&Math.random()<.55?tank:alliesLive[Math.floor(Math.random()*alliesLive.length)]);
        const protecting=chosen.coverUntil>battle.sim&&Number.isInteger(chosen.coveredBy)?battle.allies[chosen.coveredBy]:null;
        const target=protecting&&protecting!==chosen&&protecting.hp>0?protecting:chosen;
        const effectiveDef=target.def*(target.defenseBuffUntil>battle.sim?(target.defenseBuffMult||1):1);
        let damage=Math.max(1,Math.round(e.atk*(e.weakenUntil>battle.sim?(e.weakenMult||.7):1))-effectiveDef);
        damage=investigationIncomingDamage(damage);damage=Math.max(0,Math.round(damage*passiveIncomingMultiplier(target)*(target.damageReduceUntil>battle.sim?(target.damageReduceMult||1):1)));
        let blk=0;if(target.shield>0){blk=Math.min(target.shield,damage);target.shield-=blk;damage-=blk}bstatAdd(target,'blocked',blk);bstatAdd(target,'taken',damage);target.hp=Math.max(0,target.hp-damage);battlePopup(target,damage,'ally');e.attackTimer=(e.interval||2.1)*(e.enraged?.65:1);logBattle(`${e.name}の攻撃 ${damage}ダメージ`);
        if(target.counterUntil>battle.sim&&e.hp>0){const base=Math.max(1,Math.round(target.atk*(target.counterPower||.45)));const counter=allyAttackDamage(e,base);const hit=Math.min(e.hp,counter);e.hp=Math.max(0,e.hp-hit);bossRage(e);battlePopup(e,hit,'enemy');bstatAdd(target,'dealt',hit);logBattle(`${person(unit(target.id)).name}の反撃 ${hit}ダメージ`)}
        alliesLive=battle.allies.filter(a=>a.hp>0)}
    }
    // Repeated-clear mode drives skill targeting automatically; standard battle remains player-controlled.
    if(battle?.autoSkills&&battle.phase==='fight'&&!battle.done){
      for(let i=0;i<frameBattle.allies.length;i++){
        if(!battle||battle.done||battle.phase!=='fight')break;
        for(let j=0;j<2;j++){
          if(!battle||battle.done||battle.phase!=='fight')break;
          const a=battle.allies[i];if(a.hp<=0||a.cooldowns[j]>battle.sim)continue;
          const kind=skillTarget(unit(a.id),j),target=skillAutoTarget(kind,i,j);
          if(target>=0)applySkill(i,j,kind,target);
        }
      }
    }
    checkBattleDone();
  }
  if(battle===frameBattle&&!battle.done){if(battle.sim-battle.wall>.18){battle.wall=battle.sim;renderCombatFrame(false)}activeTimer=requestAnimationFrame(tick)}
}
function checkBattleDone(){
  if(!battle||battle.done||battle.phase!=='fight')return;
  if(battle.allies.every(a=>a.hp<=0)){finishBattle(false);return}
  if(battle.enemies.length>0&&battle.enemies.every(e=>e.hp<=0)){if(!Q12C.victory(battle))advanceNextWave();}
}
// Choice memory v0.3: only completed, real, non-repeat operation wins can produce
// a one-time callback. No fictional MVP, damage, kill or combat achievement claims.
const CHOICE_BATTLE_LINES=Object.freeze({
 momoka:Object.freeze({a:'「おかえり、責任者さん！ 無事に帰れてよかった！ ……帰りにたい焼き、半分こしよ？」',b:'「やった、無事に帰還！ ごほうびはたい焼きだね。頭派の責任者さん、今日も譲らないんでしょ？」'}),
 milku:Object.freeze({a:'「無事に帰れて安心しました。お茶と、あの試作タルトを用意しています。今度は味見、見つからないようにしますね。」',b:'「お疲れさまでした。あのとき二人で食べたように、今日は帰還のお祝いを一緒にいただきませんか？」'}),
 reina:Object.freeze({a:'「帰還しましたね、責任者さん。約束の再戦はまた今度。今日は無事に戻れたことを喜ばせてください。」',b:'「作戦成功ですね。前に話した好手の教え合い、今夜の反省会で続きを聞いてもいいですか？」'}),
 akane:Object.freeze({a:'「全員、戻れたね！ 前は競争したけど、帰還するまでが勝負だもん。今日は一緒に歩こう！」',b:'「任務完了！ あのとき一緒に息を整えたの、思い出したよ。今日はちょっと休もうか。」'}),
 aoi:Object.freeze({a:'「任務成功を確認しました。……あのときと同じ席で、帰還記録を一緒にまとめませんか。」',b:'「無事の帰還を確認しました。記録はあとにして、前に話した本の続きを少しだけ聞きたいです。」'}),
 chinatsu:Object.freeze({a:'「お疲れさま、責任者くん。無事に戻れたご褒美に、前に選んでくれたお店に寄ってみない？」',b:'「帰還、おめでとう。前は席を取ってくれたでしょう？ 今日は私が席を用意しておくね。」'}),
 nagi:Object.freeze({a:'「……おかえり。無事でよかった。……前みたいに、少しだけ波の音を聞きに行く？」',b:'「……戻ったんだね。……今日のことも、前みたいに少し聞かせて。」'})
});
function claimChoiceBattleCallback(allies,won,qid,grind,preview){
 if(!won||preview||grind||qid==='q35'||qid==='q52'||!Array.isArray(allies))return null;
 for(const ally of allies){
  // Ignore stale/removed unit references; only a currently owned participant counts.
  if(!data(ally?.id))continue;
  const id=unit(ally?.id)?.person,entry=CHOICE_MEMORY_LINES[id];
  if(!entry||!CHOICE_BATTLE_LINES[id]||!romanceHeroAvailable(id)||!bondSeen(id,0))continue;
  const choice=S.choiceMemories?.[entry.key],day=S.choiceMemoryDay?.[entry.key];
  if(!['a','b'].includes(choice)||!Number.isSafeInteger(day)||day<1||S.choiceBattleShown?.[entry.key])continue;
  if(!S.choiceBattleShown)S.choiceBattleShown={};
  S.choiceBattleShown[entry.key]=true;
  return {id,choice,text:CHOICE_BATTLE_LINES[id][choice]};
 }
 return null;
}

// Battle result screen (v1): stats are observed only; no battle math changes.
let battleResult=null;
let defeatResult=null;
function bstat(ally){if(!battle||!ally||!ally.id)return null;if(!battle.stats)battle.stats={};return battle.stats[ally.id]||(battle.stats[ally.id]={dealt:0,taken:0,blocked:0,shield:0,healed:0})}
function bstatAdd(ally,kind,amount){const s=bstat(ally);if(s&&amount>0)s[kind]+=amount}
function buildBattleResult(b,first,compName,compGain,callback){
 const q=QUESTS.find(x=>x.id===b.qid);if(!q)return null;
 const stats=b.stats||{};
 const rows=b.allies.map(a=>{const u=unit(a.id),p=u?u.person:null;const s=stats[a.id]||{dealt:0,taken:0,blocked:0,shield:0,healed:0};
  return {person:p,name:p?(PEOPLE[p]?.name||p):'',art:p?characterArt(p):'',dealt:s.dealt||0,defence:(s.taken||0)+(s.blocked||0)+(s.shield||0),healed:s.healed||0}});
 if(!rows.length)return null;
 const best=key=>{let w=null;for(const r of rows)if(r[key]>0&&(!w||r[key]>w[key]))w=r;return w};
 const atk=best('dealt'),def=best('defence'),heal=best('healed');
 const rewards=[];
 if(first){rewards.push(`✧ 星晶石 +30`,`◈ 育成コイン +${q.id==='q6'?1000:ECONOMY.FIRST_CLEAR_GOLD}`,'全員の親密度 +4');
  if(S.insightRewards?.[q.id])rewards.push('推理成功 ✧ +100');if(S.investigations?.[q.id]?.firstTryBonus)rewards.push('一発正解 ✧ +20');
  if(compName)rewards.push(`同行者 ${compName}の親密度 ${compGain?'+'+compGain:'上限100'}`);
 }else{rewards.push(`✧ 星晶石 +${lastFarmGemsGrant.qid===q.id?lastFarmGemsGrant.amount:farmGems(q)}`,`◈ 育成コイン +${farmGold(q)}`)}
 return {quest:q.name,waves:b.totalWaves,mvp:atk||rows[0],atk,def,heal,rewards,
  callback:callback?{name:PEOPLE[callback.id]?.name||'',text:callback.text}:null,story:!!pendingStory};
}
function defeatCapped(){try{return !!(S.party&&S.party.length&&S.party.every(id=>((S.owned[id]&&S.owned[id].lv)||1)>=levelCapFor(S.owned[id])));}catch(_){return false}}
// Ver.1.09.3（クロード任意案を本人の指示で採用）: ガチャで新しく引いたカードは編成の平均Lv-2で加入する。
// 編成平均は partyAvgLv()（編成の所持Lvの平均・四捨五入）。下限1、上限は新規カードのレベル上限30。
// 重複（既存カードの copies 加算）には触れない。チケット・試遊加入などガチャ以外は対象外。
function newCardJoinLv(){return 1}
function partyAvgLv(){try{const ids=(S.party||[]).filter(id=>S.owned&&S.owned[id]);if(!ids.length)return 0;return Math.round(ids.reduce((a,id)=>a+((S.owned[id]&&S.owned[id].lv)||1),0)/ids.length);}catch(_){return 0}}
function defeatResultMarkup(){const d=defeatResult;if(!d)return '';
 return `<div class="df-overlay" role="dialog" aria-modal="true" aria-label="敗北"><style>
.df-overlay{position:fixed;inset:0;z-index:120;display:flex;align-items:center;justify-content:center;background:radial-gradient(120% 120% at 50% 0%,rgba(52,60,86,.93),rgba(5,8,18,.96));padding:10px;box-sizing:border-box}
.df-panel{width:min(680px,96vw);max-height:96vh;overflow:auto;text-align:center;color:#eef2ff;background:rgba(10,14,26,.35);border:1px solid rgba(160,175,220,.25);border-radius:16px;padding:18px 20px 16px;box-sizing:border-box}
.df-title{font-size:clamp(40px,9vw,72px);font-weight:900;letter-spacing:.08em;line-height:1;background:linear-gradient(92deg,#aebadd,#7f8fc4 55%,#5f74ad);-webkit-background-clip:text;background-clip:text;color:transparent}
.df-quest{margin-top:4px;color:#b9c6ea;font-size:clamp(13px,2.4vw,16px)}
.df-msg{margin-top:8px;color:#dbe4ff;font-size:14px}
.df-guide{margin:12px auto 0;max-width:560px;text-align:left;background:rgba(120,140,200,.10);border:1px solid rgba(160,175,220,.22);border-radius:12px;padding:10px 14px;font-size:13px;line-height:1.65;color:#cfdaf8}
.df-guide strong{color:#fff}
.df-btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px}
@media (max-height:520px){.df-panel{padding:10px 14px}.df-title{font-size:38px}.df-msg{font-size:12px;margin-top:4px}.df-guide{font-size:11.5px;line-height:1.5;margin-top:8px;padding:7px 11px}.df-btns{margin-top:9px;gap:8px}}
</style><div class="df-panel"><div class="df-title">敗北</div><div class="df-quest">${esc(d.name)}</div><p class="df-msg">WAVE ${d.wave}/${d.totalWaves} で全滅しました。この依頼は失敗です。あきらめず、もう一度挑戦できます。</p><div class="df-guide">${d.qid==='q1'?'<strong>戦い方のコツ</strong><br>・弱点を突く：敵の弱点と同じ色の味方で攻撃すると、ダメージが増えて「ほころび」がたまります。ほころびをためるとブレイクして、敵の行動を止められます。<br>・灯す・スキルを使う：灯火がたまったら「灯す」で味方を強くしたり、スキルで大きなダメージを与えましょう。<br>・的を絞る：敵を1体ずつ倒すと、受ける攻撃が減って粘りやすくなります。':(defeatCapped()?'<strong>強くなる方法（レベルは上限です）</strong><br>・限界突破する：同じユニットを重ねると限界突破できて、レベル上限の先へ伸ばせます。<br>・親密度を上げる：交流で親密度が上がると、戦闘でも少しずつ強くなります。<br>・弱点を突く：調査で仮説を当てると、戦闘で敵の弱点が見えるようになります。弱点と同じ色で攻撃すると、ダメージが増えてブレイクも狙えます。<br>・編成を見直す：タンクやヒーラーを入れると粘りやすくなります。役割の偏りもチェックしましょう。':'<strong>強くなる方法</strong><br>・レベルを上げる：経験値は出撃した4人だけに入ります。育成ダンジョンや、クリア済みの依頼の周回で育てましょう。<br>・編成を見直す：タンクやヒーラーを入れると粘りやすくなります。役割の偏りもチェックしましょう。<br>・新しい仲間を育てる：ガチャで迎えた仲間は、編成に入れて出撃すると育ちます。')}</div>${(typeof RECOMMENDED_LV!=='undefined'&&RECOMMENDED_LV[d.qid])?'<p class="df-msg">推奨Lv '+RECOMMENDED_LV[d.qid]+' ／ 現在の編成の平均 Lv '+partyAvgLv()+'</p>':''}<div class="df-btns"><button type="button" class="btn primary" onclick="closeDefeatResult('retry')">もう一度挑戦</button><button type="button" class="btn outline" onclick="closeDefeatResult('roster')">編成を変える</button>${(S.quests&&S.quests.q2&&S.quests.q2.complete&&!(d.qid||'').startsWith('dungeon_'))?'<button type="button" class="btn outline" onclick="closeDefeatResult(\'dungeon\')">育成ダンジョンへ</button>':''}<button type="button" class="btn outline" onclick="closeDefeatResult('map')">マップに戻る</button></div></div></div>`;
}
function closeDefeatResult(act){
 const d=defeatResult;defeatResult=null;questActionInProgress=false;
 if(act==='retry'&&d){startBattle(d.qid);return;}
 if(act==='roster'){change('roster');return;}
 if(act==='dungeon'){view='home';render();if(window.ybDungeonOpen)window.ybDungeonOpen();return;}
 view='city';render();
}
function battleResultMarkup(){const r=battleResult;if(!r)return '';
 const card=(label,cls,row,text)=>`<div class="br-card"><span class="br-tag ${cls}">${label}</span>${row?`<img class="br-face" src="${esc(row.art)}" alt=""><div class="br-who"><strong>${esc(row.name)}</strong><span>${esc(text)}</span></div>`:`<div class="br-none">—</div>`}</div>`;
 return `<div class="br-overlay" role="dialog" aria-modal="true"><style>
.br-overlay{position:fixed;inset:0;z-index:120;display:flex;align-items:center;justify-content:center;background:radial-gradient(120% 120% at 50% 0%,rgba(38,52,96,.92),rgba(5,8,18,.96));padding:10px;box-sizing:border-box}
.br-panel{width:min(980px,96vw);max-height:96vh;overflow:auto;text-align:center;color:#eef2ff}
.br-victory{font-size:clamp(46px,10vw,96px);font-weight:900;letter-spacing:.06em;line-height:1;background:linear-gradient(92deg,#ffe066,#ff5f8f 55%,#ff8a5c);-webkit-background-clip:text;background-clip:text;color:transparent}
.br-quest{margin-top:2px;color:#b9c6ea;font-size:clamp(13px,2.4vw,17px)}
.br-main{display:flex;gap:18px;justify-content:center;align-items:stretch;margin-top:14px;flex-wrap:wrap}
.br-mvp{position:relative;width:min(300px,80vw)}
.br-mvp img{width:100%;height:min(52vh,480px);object-fit:contain;filter:drop-shadow(0 10px 24px rgba(0,0,0,.5))}
.br-mvp-badge{position:absolute;top:6px;left:6px;z-index:2;background:linear-gradient(135deg,#b06bff,#ff5f8f);color:#fff;font-weight:900;border-radius:999px;padding:5px 14px;font-size:15px}
.br-mvp-name{font-size:22px;font-weight:800;margin-top:4px}
.br-mvp-val{color:#ffd76a;font-weight:700}
.br-side{flex:1;min-width:min(320px,88vw);max-width:520px;display:flex;flex-direction:column;gap:10px;text-align:left}
.br-card{display:flex;align-items:center;gap:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:10px 14px;min-height:64px}
.br-tag{font-weight:900;font-size:12px;color:#fff;border-radius:7px;padding:4px 9px;letter-spacing:.05em}
.br-tag.atk{background:#e5484d}.br-tag.def{background:#3e63dd}.br-tag.heal{background:#30a46c}
.br-face{width:52px;height:52px;border-radius:50%;object-fit:cover;object-position:50% 0%}
.br-who{display:flex;flex-direction:column}.br-who strong{font-size:17px}.br-who span{color:#c8d3f2;font-size:13px}
.br-none{color:#8b96b8;font-weight:700;letter-spacing:.2em}
.br-rewards,.br-callback{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:10px 14px}
.br-rewards h3,.br-callback h3{margin:0 0 6px;font-size:14px;color:#ffd76a}
.br-rewards p,.br-callback p{margin:2px 0;font-size:14px}
.br-next{margin-top:16px;background:linear-gradient(92deg,#ff5f8f,#ff8a5c);color:#fff;border:none;font-size:19px;font-weight:900;border-radius:999px;padding:13px 64px;cursor:pointer;box-shadow:0 8px 22px rgba(255,95,143,.35)} @media (max-height:560px){.br-overlay{padding:6px}.br-victory{font-size:34px}.br-quest{font-size:12px}.br-main{gap:10px;margin-top:8px;flex-wrap:nowrap}.br-mvp{width:150px}.br-mvp img{height:29vh}.br-mvp-name{font-size:16px;margin-top:2px}.br-mvp-val{font-size:13px}.br-card{min-height:0;padding:6px 10px}.br-face{width:38px;height:38px}.br-who strong{font-size:15px}.br-who span{font-size:12px}.br-rewards,.br-callback{padding:6px 10px}.br-rewards h3,.br-callback h3{font-size:12px;margin-bottom:3px}.br-rewards p,.br-callback p{font-size:12px;margin:1px 0}.br-next{margin-top:8px;font-size:16px;padding:9px 44px}}
</style><div class="br-panel">
<div class="br-victory">VICTORY</div>
<div class="br-quest">${esc(r.quest)} ― 全${r.waves}ウェーブ突破</div>
<div class="br-main">
<div class="br-mvp"><span class="br-mvp-badge">MVP</span><img src="${esc(r.mvp.art)}" alt="${esc(r.mvp.name)}"><div class="br-mvp-name">${esc(r.mvp.name)}</div><div class="br-mvp-val">与ダメージ ${r.mvp.dealt.toLocaleString()}</div></div>
<div class="br-side">
${card('こうげき','atk',r.atk,r.atk?`与ダメージ ${r.atk.dealt.toLocaleString()}`:'')}
${card('まもり','def',r.def,r.def?`守り ${r.def.defence.toLocaleString()}`:'')}
${card('かいふく','heal',r.heal,r.heal?`回復 ${r.heal.healed.toLocaleString()}`:'')}
<div class="br-rewards"><h3>報酬</h3>${r.rewards.map(x=>`<p>${esc(x)}</p>`).join('')}</div>
${r.callback?`<div class="br-callback"><h3>帰還後のひと言</h3><p>【${esc(r.callback.name)}】<br>${esc(r.callback.text)}</p></div>`:''}
</div></div>
<button class="br-next" onclick="closeBattleResult()">${r.story?'次へ（後日談へ）':'次へ'}</button>
</div></div>`;
}
function closeBattleResult(){
 const after=pendingStory;
 battleResult=null;dialog=null;questActionInProgress=false;romanceSelectionInProgress=false;pendingStory=null;
 if(after?.type==='post'&&!S.storyFlags?.[after.storyId]&&storyAllowed(after.storyId)){questStoryFlow=after;openStory(after.storyId);return}
 if(S.onboarding?.enabled&&S.onboarding.stage==='home'&&!onboardingSuppressed){view='home';render();return}
 render();
}
function finishBattle(won){
  if(!battle||battle.done)return;
  if(battle.turnBattle)tbClearTimer();
  if(typeof ycBattleReset==='function')ycBattleReset();
  if(battle.qid==='q35'||battle.qid==='q52')won=true; // v0.37.0.0: 若葉の残響（q35）は勝利不要のイベント戦
  AudioDirector.sfx(won?'victory':'defeat');
  battle.done=true;cancelAnimationFrame(activeTimer);
  if(battle.preview){
    const training=!!battle.training,trial=!!battle.bossTrial,trialName=trial?(bossTrials().find(t=>t.qid===battle.qid)?.name||'ボス'):'';
    battle=null;questActionInProgress=false;lastFrame=0;view='records';
    dialog=trial
      ?{title:won?`試遊・${trialName}戦 撃破！`:`試遊・${trialName}戦 終了`,message:'試遊のため、報酬・依頼の進行・セーブデータは変更していません。何度でも挑戦できます。'}
      :training
      ?{title:won?'模擬戦・突破！':'模擬戦・終了',message:won?'模擬戦を1ウェーブ突破しました。灯火・共鳴・弱点とブレイクの練習は完了です。報酬・依頼進行・セーブデータは変更していません。':'模擬戦が終了しました。報酬・依頼進行・セーブデータは変更していません。編成や戦術を見直して再挑戦できます。'}
      :{title:won?'朔夜戦・体験完了':'朔夜戦・体験終了',message:won?'ボスと残響の檻の両方を突破しました。体験モードのため報酬・クエストクリア・セーブは変更していません。':'体験モードでは報酬・セーブ・クエスト進行に影響しません。育成・編成を整えると本編の戦闘を攻略しやすくなります。'};
    render();if(trial)setTimeout(()=>{try{document.querySelector('.boss-trial-card')?.scrollIntoView({block:'start'})}catch(_){}},60);return;
  }
  // Claim before the existing win-path persist(); preserve callback on reload.
  const callback=claimChoiceBattleCallback(battle.allies,won,battle.qid,battle.grind,battle.preview);
  const firstClear=won&&!S.quests[battle.qid]?.complete;
  let investigationAffinityGain=0;
  let investigationCompanionName='';
  if(won){const q=QUESTS.find(x=>x.id===battle.qid),st=S.quests[q.id]||{clues:2},first=!st.complete;st.complete=true;st.clues=2;S.quests[q.id]=st;
    if(first){if(q.id==='q1'&&S.onboarding?.enabled)S.onboarding.stage='home';S.gems+=30;S.gold+=q.id==='q6'?1000:ECONOMY.FIRST_CLEAR_GOLD;const solved=!!S.investigations?.[q.id]?.solved;if(solved&&!S.insightRewards?.[q.id]){S.gems+=100+(S.investigations?.[q.id]?.firstTryBonus?20:0);S.insightRewards[q.id]=true;}const companion=S.investigations?.[q.id]?.hero;if(companion&&HERO_IDS.includes(companion)&&heroineOwned(companion)){const before=heroAff(companion);setHeroAff(companion,before+5);investigationAffinityGain=heroAff(companion)-before;investigationCompanionName=PEOPLE[companion]?.name||companion;}for(const a of battle.allies){const d=data(a.id);d.aff=Math.min(100,d.aff+4)}}
    else{const fg=farmGems(q);S.gold+=farmGold(q);S.gems+=fg;addFarmGems(fg);lastFarmGemsGrant={qid:q.id,amount:fg};if(battle.grind)farmGemsGrindTotal+=fg;S.grindRuns[q.id]=(S.grindRuns[q.id]||0)+1}
    persist();
    const rewardText=first
      ? `\n初回報酬：✧ 30 ／ ◈ ${q.id==='q6'?1000:ECONOMY.FIRST_CLEAR_GOLD} ／ 親密度 +4${S.insightRewards?.[q.id]?` ／ 推理成功 +100${S.investigations?.[q.id]?.firstTryBonus?' ／ 一発正解 +20':''}`:''}${investigationCompanionName?` ／ 同行者 ${investigationCompanionName}の親密度 ${investigationAffinityGain?'+'+investigationAffinityGain:'上限100'}`:''}`
      : `\n周回報酬：✧ ${lastFarmGemsGrant.qid===q.id?lastFarmGemsGrant.amount:farmGems(q)} ／ ◈ ${farmGold(q)}`;
    dialog={title:'全ウェーブ突破！',message:`${battle.totalWaves}ウェーブを突破し、異変を鎮静しました。記録を市役所へ提出済み。${rewardText}`};
  }else{defeatResult={qid:battle.qid,wave:battle.wave+1,totalWaves:battle.totalWaves,name:QUEST_BY_ID[battle.qid]?.name||battle.qid};dialog=null;}
  const next=won&&battle.grind&&battle.grind.repeatLeft>1?{
    repeatLeft:battle.grind.repeatLeft-1,repeatWon:battle.grind.repeatWon+1}:null;
  const totalDone=battle.grind?.repeatWon+1||0;
  const questId=battle.qid;
  if(questId==='q52')dialog={title:'灯室の戦い・終了',message:'圧倒的な光に抗った。灯室に異変が起き、物語が続きます。勝利は不要です。'};
  if(questId==='q35')dialog={title:'若葉の残響・終了',message:'残響は尽きなかった。……若葉色の糸は、どこかへ続いている。勝利は不要です。'};
  if(callback)dialog.message+=`\n\n【${PEOPLE[callback.id].name}／帰還後のひと言】\n${callback.text}`;
  if(won&&firstClear&&!battle.grind){
  const after=questAfterStory(questId);
  const meet=null; // v0.99.3.0: 街での出会いは物語の途中に自動で挟まない（ホームの「街で出会った人」から読める）
  const nextStoryId=after||meet;
  pendingStory=nextStoryId?{type:'post',qid:questId,storyId:nextStoryId}:null;
  dialog.message+=after?'\n閉じると後日談が始まります。':meet?'\n閉じると街での出会いが始まります。':'\n続きの物語は「ストーリー」画面から読めます。';
 }
  if(won&&!battle.grind&&questId!=='q35'&&questId!=='q52'){const br=buildBattleResult(battle,firstClear,investigationCompanionName,investigationAffinityGain,callback);if(br){battleResult=br;dialog=null}}
  battle=null;questActionInProgress=false;view='city';lastFrame=0; // v0.34.41.0: 勝利後はホームへ飛ばさず、続きの物語→（初回案内中なら）ホームの順にする
  if(next){dialog=null;startBattle(questId,next);return}
  if(won&&totalDone){const q=QUESTS.find(x=>x.id===questId);
    dialog={title:'オート周回完了',message:`${q.name}を${totalDone}回連続クリア。周回報酬：◈ ${farmGold(q)*totalDone}＋ ✧ ${farmGemsGrindTotal}（周回専用報酬）`};}
  render();
}
function cancelBattle(ask){if(!battle)return;const training=!!battle.training,trial=!!(battle.bossTrial||battle.preview==='boss-trial'),demo=!!battle.preview&&!training&&!trial;if(typeof ycBattleReset==='function')ycBattleReset();if(battle.turnBattle)tbClearTimer();if(Q12C.victoryTimer){clearTimeout(Q12C.victoryTimer);Q12C.victoryTimer=0}cancelAnimationFrame(activeTimer);battle=null;questActionInProgress=false;lastFrame=0;view=(training||trial||demo)?'records':'city';if(ask)dialog=training?{title:'模擬戦を中断',message:'模擬戦を終了しました。クエスト・報酬・セーブに変更はありません。'}:trial?{title:'試遊を中断',message:'ボス戦の試遊を終了しました。報酬・依頼の進行・セーブデータは変わりません。'}:{title:'作戦中断',message:'作戦を中断しました。報酬は獲得していません。'};render();if(trial)setTimeout(()=>{try{document.querySelector('.boss-trial-card')?.scrollIntoView({block:'start'})}catch(_){}},60)}


// Passive fallbacks and actionable diagnostics: runtime exceptions are not swallowed.
window.addEventListener('unhandledrejection',event=>{
  console.error('[Yoiboshi] Unhandled async rejection:',event.reason);
  toast('一部の処理に失敗しました。操作を再試行してください。');
});
document.addEventListener('error',event=>{
  const img=event.target;
  if(!(img instanceof HTMLImageElement))return;
  // v0.34.5.0: Enemy artwork has its own silent fallback handler.
  // This capture listener runs BEFORE <img>.onerror, so replacing an enemy
  // image here would prevent its original silhouette/icon from returning.
  if(img.matches('.yc-enemy-art, .tb-enemy-art-thumb'))return;
  // v1.09.0.0: 表情差分の絵は、まだ無いときに自分で通常の立ち絵へ戻る（onerror）。
  if(img.hasAttribute('data-expression-art'))return;
  const fallback=document.createElement('div');
  fallback.className='image-fallback';fallback.setAttribute('role','img');
  fallback.setAttribute('aria-label',img.alt||'画像を読み込めませんでした');
  fallback.textContent=img.alt||'画像を表示できません';
  img.replaceWith(fallback);
},true);

/* Ver.0.13.0.0 — investigation engine. No changes to approved QUESTS/ENEMY_BALANCE. */
/* Conversation display is transient; S.investigations retains its existing shape. */
let investigationDialogue=null;
/* Ver.1.09.1.60 — 調査を物語と同じ会話画面で読む。
 * 変えるのは描画だけ。S.investigations の形・聞き込み3か所まで・推理の判定・特技・
 * 報酬・弱点・戦闘・掃討と再挑戦は今までのまま。新しく保存するのは任意の項目2つだけ:
 * 会話の途中位置 st.talkPos と、読み終えた手がかり整理の本文 st.hintSeen
 * （古いセーブに無ければ、整理の台詞を1回だけ会話で読んでから推理に入る）。 */
let investigationLogOpen=false,investigationMemoOpen=false,investigationAutoTimer=0;
// 地点の説明文は各章の CHAPTERn_SITE_LINES にある。第6章以降は起動後に裏で読み込むため、
// js/investigation.js の適用が間に合わず q31〜q900 の説明が空白のままだった（4,350行）。
// ここでは表示のときに引くだけにして、手がかりの補完（難易度が変わる部分）には触らない。
const INVESTIGATION_SITE_LINES_BY_CHAPTER=Object.freeze({
 6:()=>typeof CHAPTER6_SITE_LINES!=='undefined'?CHAPTER6_SITE_LINES:null,7:()=>typeof CHAPTER7_SITE_LINES!=='undefined'?CHAPTER7_SITE_LINES:null,8:()=>typeof CHAPTER8_SITE_LINES!=='undefined'?CHAPTER8_SITE_LINES:null,
 9:()=>typeof CHAPTER9_SITE_LINES!=='undefined'?CHAPTER9_SITE_LINES:null,10:()=>typeof CHAPTER10_SITE_LINES!=='undefined'?CHAPTER10_SITE_LINES:null,11:()=>typeof CHAPTER11_SITE_LINES!=='undefined'?CHAPTER11_SITE_LINES:null,
 12:()=>typeof CHAPTER12_SITE_LINES!=='undefined'?CHAPTER12_SITE_LINES:null,13:()=>typeof CHAPTER13_SITE_LINES!=='undefined'?CHAPTER13_SITE_LINES:null,14:()=>typeof CHAPTER14_SITE_LINES!=='undefined'?CHAPTER14_SITE_LINES:null,
 15:()=>typeof CHAPTER15_SITE_LINES!=='undefined'?CHAPTER15_SITE_LINES:null,16:()=>typeof CHAPTER16_SITE_LINES!=='undefined'?CHAPTER16_SITE_LINES:null,17:()=>typeof CHAPTER17_SITE_LINES!=='undefined'?CHAPTER17_SITE_LINES:null,
 18:()=>typeof CHAPTER18_SITE_LINES!=='undefined'?CHAPTER18_SITE_LINES:null,19:()=>typeof CHAPTER19_SITE_LINES!=='undefined'?CHAPTER19_SITE_LINES:null,20:()=>typeof CHAPTER20_SITE_LINES!=='undefined'?CHAPTER20_SITE_LINES:null,
 21:()=>typeof CHAPTER21_SITE_LINES!=='undefined'?CHAPTER21_SITE_LINES:null,22:()=>typeof CHAPTER22_SITE_LINES!=='undefined'?CHAPTER22_SITE_LINES:null,23:()=>typeof CHAPTER23_SITE_LINES!=='undefined'?CHAPTER23_SITE_LINES:null,
 24:()=>typeof CHAPTER24_SITE_LINES!=='undefined'?CHAPTER24_SITE_LINES:null,25:()=>typeof CHAPTER25_SITE_LINES!=='undefined'?CHAPTER25_SITE_LINES:null,26:()=>typeof CHAPTER26_SITE_LINES!=='undefined'?CHAPTER26_SITE_LINES:null,
 27:()=>typeof CHAPTER27_SITE_LINES!=='undefined'?CHAPTER27_SITE_LINES:null,28:()=>typeof CHAPTER28_SITE_LINES!=='undefined'?CHAPTER28_SITE_LINES:null,29:()=>typeof CHAPTER29_SITE_LINES!=='undefined'?CHAPTER29_SITE_LINES:null,
 30:()=>typeof CHAPTER30_SITE_LINES!=='undefined'?CHAPTER30_SITE_LINES:null,31:()=>typeof CHAPTER31_SITE_LINES!=='undefined'?CHAPTER31_SITE_LINES:null,32:()=>typeof CHAPTER32_SITE_LINES!=='undefined'?CHAPTER32_SITE_LINES:null,
 33:()=>typeof CHAPTER33_SITE_LINES!=='undefined'?CHAPTER33_SITE_LINES:null,34:()=>typeof CHAPTER34_SITE_LINES!=='undefined'?CHAPTER34_SITE_LINES:null,35:()=>typeof CHAPTER35_SITE_LINES!=='undefined'?CHAPTER35_SITE_LINES:null,
 36:()=>typeof CHAPTER36_SITE_LINES!=='undefined'?CHAPTER36_SITE_LINES:null,37:()=>typeof CHAPTER37_SITE_LINES!=='undefined'?CHAPTER37_SITE_LINES:null,38:()=>typeof CHAPTER38_SITE_LINES!=='undefined'?CHAPTER38_SITE_LINES:null,
 39:()=>typeof CHAPTER39_SITE_LINES!=='undefined'?CHAPTER39_SITE_LINES:null,40:()=>typeof CHAPTER40_SITE_LINES!=='undefined'?CHAPTER40_SITE_LINES:null,41:()=>typeof CHAPTER41_SITE_LINES!=='undefined'?CHAPTER41_SITE_LINES:null,
 42:()=>typeof CHAPTER42_SITE_LINES!=='undefined'?CHAPTER42_SITE_LINES:null,43:()=>typeof CHAPTER43_SITE_LINES!=='undefined'?CHAPTER43_SITE_LINES:null,44:()=>typeof CHAPTER44_SITE_LINES!=='undefined'?CHAPTER44_SITE_LINES:null,
 45:()=>typeof CHAPTER45_SITE_LINES!=='undefined'?CHAPTER45_SITE_LINES:null,46:()=>typeof CHAPTER46_SITE_LINES!=='undefined'?CHAPTER46_SITE_LINES:null,47:()=>typeof CHAPTER47_SITE_LINES!=='undefined'?CHAPTER47_SITE_LINES:null,
 48:()=>typeof CHAPTER48_SITE_LINES!=='undefined'?CHAPTER48_SITE_LINES:null,49:()=>typeof CHAPTER49_SITE_LINES!=='undefined'?CHAPTER49_SITE_LINES:null,50:()=>typeof CHAPTER50_SITE_LINES!=='undefined'?CHAPTER50_SITE_LINES:null,
 51:()=>typeof CHAPTER51_SITE_LINES!=='undefined'?CHAPTER51_SITE_LINES:null,52:()=>typeof CHAPTER52_SITE_LINES!=='undefined'?CHAPTER52_SITE_LINES:null,53:()=>typeof CHAPTER53_SITE_LINES!=='undefined'?CHAPTER53_SITE_LINES:null,
 54:()=>typeof CHAPTER54_SITE_LINES!=='undefined'?CHAPTER54_SITE_LINES:null,55:()=>typeof CHAPTER55_SITE_LINES!=='undefined'?CHAPTER55_SITE_LINES:null,56:()=>typeof CHAPTER56_SITE_LINES!=='undefined'?CHAPTER56_SITE_LINES:null,
 57:()=>typeof CHAPTER57_SITE_LINES!=='undefined'?CHAPTER57_SITE_LINES:null,58:()=>typeof CHAPTER58_SITE_LINES!=='undefined'?CHAPTER58_SITE_LINES:null,59:()=>typeof CHAPTER59_SITE_LINES!=='undefined'?CHAPTER59_SITE_LINES:null,
 60:()=>typeof CHAPTER60_SITE_LINES!=='undefined'?CHAPTER60_SITE_LINES:null,61:()=>typeof CHAPTER61_SITE_LINES!=='undefined'?CHAPTER61_SITE_LINES:null,62:()=>typeof CHAPTER62_SITE_LINES!=='undefined'?CHAPTER62_SITE_LINES:null,
 63:()=>typeof CHAPTER63_SITE_LINES!=='undefined'?CHAPTER63_SITE_LINES:null,64:()=>typeof CHAPTER64_SITE_LINES!=='undefined'?CHAPTER64_SITE_LINES:null,65:()=>typeof CHAPTER65_SITE_LINES!=='undefined'?CHAPTER65_SITE_LINES:null,
 66:()=>typeof CHAPTER66_SITE_LINES!=='undefined'?CHAPTER66_SITE_LINES:null,67:()=>typeof CHAPTER67_SITE_LINES!=='undefined'?CHAPTER67_SITE_LINES:null,68:()=>typeof CHAPTER68_SITE_LINES!=='undefined'?CHAPTER68_SITE_LINES:null,
 69:()=>typeof CHAPTER69_SITE_LINES!=='undefined'?CHAPTER69_SITE_LINES:null,70:()=>typeof CHAPTER70_SITE_LINES!=='undefined'?CHAPTER70_SITE_LINES:null,71:()=>typeof CHAPTER71_SITE_LINES!=='undefined'?CHAPTER71_SITE_LINES:null,
 72:()=>typeof CHAPTER72_SITE_LINES!=='undefined'?CHAPTER72_SITE_LINES:null,73:()=>typeof CHAPTER73_SITE_LINES!=='undefined'?CHAPTER73_SITE_LINES:null,74:()=>typeof CHAPTER74_SITE_LINES!=='undefined'?CHAPTER74_SITE_LINES:null,
 75:()=>typeof CHAPTER75_SITE_LINES!=='undefined'?CHAPTER75_SITE_LINES:null,76:()=>typeof CHAPTER76_SITE_LINES!=='undefined'?CHAPTER76_SITE_LINES:null,77:()=>typeof CHAPTER77_SITE_LINES!=='undefined'?CHAPTER77_SITE_LINES:null,
 78:()=>typeof CHAPTER78_SITE_LINES!=='undefined'?CHAPTER78_SITE_LINES:null,79:()=>typeof CHAPTER79_SITE_LINES!=='undefined'?CHAPTER79_SITE_LINES:null,80:()=>typeof CHAPTER80_SITE_LINES!=='undefined'?CHAPTER80_SITE_LINES:null,
 81:()=>typeof CHAPTER81_SITE_LINES!=='undefined'?CHAPTER81_SITE_LINES:null,82:()=>typeof CHAPTER82_SITE_LINES!=='undefined'?CHAPTER82_SITE_LINES:null,83:()=>typeof CHAPTER83_SITE_LINES!=='undefined'?CHAPTER83_SITE_LINES:null,
 84:()=>typeof CHAPTER84_SITE_LINES!=='undefined'?CHAPTER84_SITE_LINES:null,85:()=>typeof CHAPTER85_SITE_LINES!=='undefined'?CHAPTER85_SITE_LINES:null,86:()=>typeof CHAPTER86_SITE_LINES!=='undefined'?CHAPTER86_SITE_LINES:null,
 87:()=>typeof CHAPTER87_SITE_LINES!=='undefined'?CHAPTER87_SITE_LINES:null,88:()=>typeof CHAPTER88_SITE_LINES!=='undefined'?CHAPTER88_SITE_LINES:null,89:()=>typeof CHAPTER89_SITE_LINES!=='undefined'?CHAPTER89_SITE_LINES:null,
 90:()=>typeof CHAPTER90_SITE_LINES!=='undefined'?CHAPTER90_SITE_LINES:null,91:()=>typeof CHAPTER91_SITE_LINES!=='undefined'?CHAPTER91_SITE_LINES:null,92:()=>typeof CHAPTER92_SITE_LINES!=='undefined'?CHAPTER92_SITE_LINES:null,
 93:()=>typeof CHAPTER93_SITE_LINES!=='undefined'?CHAPTER93_SITE_LINES:null,94:()=>typeof CHAPTER94_SITE_LINES!=='undefined'?CHAPTER94_SITE_LINES:null,95:()=>typeof CHAPTER95_SITE_LINES!=='undefined'?CHAPTER95_SITE_LINES:null,
 96:()=>typeof CHAPTER96_SITE_LINES!=='undefined'?CHAPTER96_SITE_LINES:null,97:()=>typeof CHAPTER97_SITE_LINES!=='undefined'?CHAPTER97_SITE_LINES:null,98:()=>typeof CHAPTER98_SITE_LINES!=='undefined'?CHAPTER98_SITE_LINES:null,
 99:()=>typeof CHAPTER99_SITE_LINES!=='undefined'?CHAPTER99_SITE_LINES:null,100:()=>typeof CHAPTER100_SITE_LINES!=='undefined'?CHAPTER100_SITE_LINES:null,101:()=>typeof CHAPTER101_SITE_LINES!=='undefined'?CHAPTER101_SITE_LINES:null,
 102:()=>typeof CHAPTER102_SITE_LINES!=='undefined'?CHAPTER102_SITE_LINES:null,103:()=>typeof CHAPTER103_SITE_LINES!=='undefined'?CHAPTER103_SITE_LINES:null,104:()=>typeof CHAPTER104_SITE_LINES!=='undefined'?CHAPTER104_SITE_LINES:null,
 105:()=>typeof CHAPTER105_SITE_LINES!=='undefined'?CHAPTER105_SITE_LINES:null,106:()=>typeof CHAPTER106_SITE_LINES!=='undefined'?CHAPTER106_SITE_LINES:null,107:()=>typeof CHAPTER107_SITE_LINES!=='undefined'?CHAPTER107_SITE_LINES:null,
 108:()=>typeof CHAPTER108_SITE_LINES!=='undefined'?CHAPTER108_SITE_LINES:null,109:()=>typeof CHAPTER109_SITE_LINES!=='undefined'?CHAPTER109_SITE_LINES:null,110:()=>typeof CHAPTER110_SITE_LINES!=='undefined'?CHAPTER110_SITE_LINES:null,
 111:()=>typeof CHAPTER111_SITE_LINES!=='undefined'?CHAPTER111_SITE_LINES:null,112:()=>typeof CHAPTER112_SITE_LINES!=='undefined'?CHAPTER112_SITE_LINES:null,113:()=>typeof CHAPTER113_SITE_LINES!=='undefined'?CHAPTER113_SITE_LINES:null,
 114:()=>typeof CHAPTER114_SITE_LINES!=='undefined'?CHAPTER114_SITE_LINES:null,115:()=>typeof CHAPTER115_SITE_LINES!=='undefined'?CHAPTER115_SITE_LINES:null,116:()=>typeof CHAPTER116_SITE_LINES!=='undefined'?CHAPTER116_SITE_LINES:null,
 117:()=>typeof CHAPTER117_SITE_LINES!=='undefined'?CHAPTER117_SITE_LINES:null,118:()=>typeof CHAPTER118_SITE_LINES!=='undefined'?CHAPTER118_SITE_LINES:null,119:()=>typeof CHAPTER119_SITE_LINES!=='undefined'?CHAPTER119_SITE_LINES:null,
 120:()=>typeof CHAPTER120_SITE_LINES!=='undefined'?CHAPTER120_SITE_LINES:null,121:()=>typeof CHAPTER121_SITE_LINES!=='undefined'?CHAPTER121_SITE_LINES:null,122:()=>typeof CHAPTER122_SITE_LINES!=='undefined'?CHAPTER122_SITE_LINES:null,
 123:()=>typeof CHAPTER123_SITE_LINES!=='undefined'?CHAPTER123_SITE_LINES:null,124:()=>typeof CHAPTER124_SITE_LINES!=='undefined'?CHAPTER124_SITE_LINES:null,125:()=>typeof CHAPTER125_SITE_LINES!=='undefined'?CHAPTER125_SITE_LINES:null,
 126:()=>typeof CHAPTER126_SITE_LINES!=='undefined'?CHAPTER126_SITE_LINES:null,127:()=>typeof CHAPTER127_SITE_LINES!=='undefined'?CHAPTER127_SITE_LINES:null,128:()=>typeof CHAPTER128_SITE_LINES!=='undefined'?CHAPTER128_SITE_LINES:null,
 129:()=>typeof CHAPTER129_SITE_LINES!=='undefined'?CHAPTER129_SITE_LINES:null,130:()=>typeof CHAPTER130_SITE_LINES!=='undefined'?CHAPTER130_SITE_LINES:null,131:()=>typeof CHAPTER131_SITE_LINES!=='undefined'?CHAPTER131_SITE_LINES:null,
 132:()=>typeof CHAPTER132_SITE_LINES!=='undefined'?CHAPTER132_SITE_LINES:null,133:()=>typeof CHAPTER133_SITE_LINES!=='undefined'?CHAPTER133_SITE_LINES:null,134:()=>typeof CHAPTER134_SITE_LINES!=='undefined'?CHAPTER134_SITE_LINES:null,
 135:()=>typeof CHAPTER135_SITE_LINES!=='undefined'?CHAPTER135_SITE_LINES:null,136:()=>typeof CHAPTER136_SITE_LINES!=='undefined'?CHAPTER136_SITE_LINES:null,137:()=>typeof CHAPTER137_SITE_LINES!=='undefined'?CHAPTER137_SITE_LINES:null,
 138:()=>typeof CHAPTER138_SITE_LINES!=='undefined'?CHAPTER138_SITE_LINES:null,139:()=>typeof CHAPTER139_SITE_LINES!=='undefined'?CHAPTER139_SITE_LINES:null,140:()=>typeof CHAPTER140_SITE_LINES!=='undefined'?CHAPTER140_SITE_LINES:null,
 141:()=>typeof CHAPTER141_SITE_LINES!=='undefined'?CHAPTER141_SITE_LINES:null,142:()=>typeof CHAPTER142_SITE_LINES!=='undefined'?CHAPTER142_SITE_LINES:null,143:()=>typeof CHAPTER143_SITE_LINES!=='undefined'?CHAPTER143_SITE_LINES:null,
 144:()=>typeof CHAPTER144_SITE_LINES!=='undefined'?CHAPTER144_SITE_LINES:null,145:()=>typeof CHAPTER145_SITE_LINES!=='undefined'?CHAPTER145_SITE_LINES:null,146:()=>typeof CHAPTER146_SITE_LINES!=='undefined'?CHAPTER146_SITE_LINES:null,
 147:()=>typeof CHAPTER147_SITE_LINES!=='undefined'?CHAPTER147_SITE_LINES:null,148:()=>typeof CHAPTER148_SITE_LINES!=='undefined'?CHAPTER148_SITE_LINES:null,149:()=>typeof CHAPTER149_SITE_LINES!=='undefined'?CHAPTER149_SITE_LINES:null,
 150:()=>typeof CHAPTER150_SITE_LINES!=='undefined'?CHAPTER150_SITE_LINES:null,151:()=>typeof CHAPTER151_SITE_LINES!=='undefined'?CHAPTER151_SITE_LINES:null,152:()=>typeof CHAPTER152_SITE_LINES!=='undefined'?CHAPTER152_SITE_LINES:null,
 153:()=>typeof CHAPTER153_SITE_LINES!=='undefined'?CHAPTER153_SITE_LINES:null,154:()=>typeof CHAPTER154_SITE_LINES!=='undefined'?CHAPTER154_SITE_LINES:null,155:()=>typeof CHAPTER155_SITE_LINES!=='undefined'?CHAPTER155_SITE_LINES:null,
 156:()=>typeof CHAPTER156_SITE_LINES!=='undefined'?CHAPTER156_SITE_LINES:null,157:()=>typeof CHAPTER157_SITE_LINES!=='undefined'?CHAPTER157_SITE_LINES:null,158:()=>typeof CHAPTER158_SITE_LINES!=='undefined'?CHAPTER158_SITE_LINES:null,159:()=>typeof CHAPTER159_SITE_LINES!=='undefined'?CHAPTER159_SITE_LINES:null,160:()=>typeof CHAPTER160_SITE_LINES!=='undefined'?CHAPTER160_SITE_LINES:null,161:()=>typeof CHAPTER161_SITE_LINES!=='undefined'?CHAPTER161_SITE_LINES:null,162:()=>typeof CHAPTER162_SITE_LINES!=='undefined'?CHAPTER162_SITE_LINES:null,163:()=>typeof CHAPTER163_SITE_LINES!=='undefined'?CHAPTER163_SITE_LINES:null,164:()=>typeof CHAPTER164_SITE_LINES!=='undefined'?CHAPTER164_SITE_LINES:null,165:()=>typeof CHAPTER165_SITE_LINES!=='undefined'?CHAPTER165_SITE_LINES:null,166:()=>typeof CHAPTER166_SITE_LINES!=='undefined'?CHAPTER166_SITE_LINES:null,167:()=>typeof CHAPTER167_SITE_LINES!=='undefined'?CHAPTER167_SITE_LINES:null
});
function investigationSiteLine(qid,site,index){
 if(typeof site?.line==='string'&&site.line.trim())return site.line;
 const chapter=QUEST_BY_ID[qid]?.chapter;
 const table=INVESTIGATION_SITE_LINES_BY_CHAPTER[chapter]?.();
 const line=table?.[qid]?.[index];
 return typeof line==='string'?line:'';
}
// 残響の行のうち、直後の出撃で実際に再生される戦闘前ストーリーと一字一句同じものは、
// そちらに一本化して残響では読まない（同じ台詞を2回読ませない）。重複でない行は消さない。
// 戦闘前ストーリーが再生されない依頼（第151章以降など）は、残響の行をそのまま残す。
function investigationEchoLines(st,q){
 const lines=(q.release||[]).filter(text=>typeof text==='string'&&text.trim());
 const preId=questPreBattleStoryId(st.qid);
 if(!preId)return lines;
 let pre=null;try{pre=romanceScript(preId)}catch(_){}
 if(!pre?.lines?.length)return lines;
 const inPre=new Set(pre.lines.map(line=>line.text));
 return lines.filter(text=>!inPre.has(text));
}
// 会話の途中位置だけを保存する（中断して戻ってきても、読んでいた行から続けられる）。
function setInvestigationDialogue(st,scene){
 investigationDialogue=scene;
 if(scene)st.talkPos={kind:scene.kind,siteIndex:scene.siteIndex??null,clues:scene.clues?[...scene.clues]:[],step:scene.step||0,...(scene.replay?{replay:true}:{})};
 else delete st.talkPos;
}
function restoreInvestigationDialogue(st,q){
 if(investigationDialogue?.qid===st.qid)return;
 const pos=st.talkPos;
 if(!pos||typeof pos!=='object')return;
 // クリア済みの調査メモ表示や、段階と合わない古い位置では会話を蒸し返さない。
 if(S.quests?.[st.qid]?.complete){delete st.talkPos;return;}
 if(pos.kind==='site'&&['interview','deduce'].includes(st.phase)&&Number.isInteger(pos.siteIndex)&&q.sites[pos.siteIndex]&&st.chosen.includes(pos.siteIndex)){
  investigationDialogue={qid:st.qid,kind:'site',siteIndex:pos.siteIndex,clues:(Array.isArray(pos.clues)?pos.clues:[]).filter(id=>q.clues.some(c=>c.id===id)),step:0};
 }else if(pos.kind==='wrong'&&st.phase==='ready'&&st.deductionFeedback){
  setInvestigationDialogue(st,{qid:st.qid,kind:'wrong',step:0});
 }else if(pos.kind==='analysis'&&st.phase==='deduce'&&!(st.failedChoices||[]).length){
  investigationDialogue={qid:st.qid,kind:'analysis',step:0,...(pos.replay?{replay:true,consult:true}:{})};
 }else if(pos.kind==='feedback'&&st.phase==='interview'&&st.deductionFeedback){
  investigationDialogue={qid:st.qid,kind:'feedback',step:0};
 }else{delete st.talkPos;return;}
 const lines=investigationDialogueLines(st,q);
 if(!lines.length){investigationDialogue=null;delete st.talkPos;return;}
 investigationDialogue.step=Math.max(0,Math.min(Number(pos.step)||0,lines.length-1));
}
// いま1行ずつ読んでいる場面（証言・振り返り・残響）。選択中は null で、
// オートとスキップが推理や特技を飛ばすことはない。
function investigationTalkState(st,q){
 const lines=investigationDialogueLines(st,q);
 if(lines.length&&investigationDialogue)return {kind:'scene',lines,step:Math.max(0,Math.min(investigationDialogue.step||0,lines.length-1))};
 if(st.phase==='echo'){
  const echo=investigationEchoLines(st,q);
  if(echo.length)return {kind:'echo',lines:echo.map(text=>({who:'',text})),step:Math.max(0,Math.min(st.echoIndex||0,echo.length-1))};
 }
 return null;
}
function advanceInvestigationTalk(){
 const st=investigationState(S.currentQuest),q=st&&INVESTIGATION_CASES[st.qid];
 if(!st||!q)return;
 const talk=investigationTalkState(st,q);
 if(!talk)return;
 if(talk.kind==='scene')advanceInvestigationDialogue();else advanceInvestigationEcho();
}
function previousInvestigationLine(){
 const st=investigationState(S.currentQuest),q=st&&INVESTIGATION_CASES[st.qid];
 if(!st||!q)return;
 const talk=investigationTalkState(st,q);
 if(!talk||talk.step<=0)return;
 clearTimeout(investigationAutoTimer);
 if(talk.kind==='scene'){investigationDialogue.step=talk.step-1;setInvestigationDialogue(st,investigationDialogue);}
 else st.echoIndex=talk.step-1;
 persist();render();
}
function skipInvestigationTalk(){
 const st=investigationState(S.currentQuest),q=st&&INVESTIGATION_CASES[st.qid];
 if(!st||!q)return;
 const talk=investigationTalkState(st,q);
 if(!talk)return; // 選択中はスキップで推理・特技を飛ばさない
 clearTimeout(investigationAutoTimer);
 if(talk.kind==='scene'){finishInvestigationScene(st,investigationDialogue);setInvestigationDialogue(st,null);}
 else{st.echoIndex=talk.lines.length;st.phase='ready';}
 investigationLogOpen=false;persist();render();
}
function toggleInvestigationLog(){investigationLogOpen=!investigationLogOpen;investigationMemoOpen=false;clearTimeout(investigationAutoTimer);render();if(investigationLogOpen)setTimeout(()=>{const b=document.getElementById('inq-log-body');if(b)b.scrollTop=b.scrollHeight},0);}
function toggleInvestigationMemo(){investigationMemoOpen=!investigationMemoOpen;investigationLogOpen=false;clearTimeout(investigationAutoTimer);render();}
function toggleInvestigationAuto(){readerPrefs().auto=!readerPrefs().auto;clearTimeout(investigationAutoTimer);render();}
function investigationTap(event){
 if(investigationLogOpen||investigationMemoOpen||interruptConfirm||dialog)return;
 if(event.target.closest('button,a,input,select,textarea,[role="button"],.inq-vn-panel,.vn-log'))return;
 advanceInvestigationTalk();
}
function scheduleInvestigationAuto(st,talk){
 clearTimeout(investigationAutoTimer);
 // 物語のオートと同じ速さ・同じ止まり方（最後の行では止まる）。選択中は予約しない。
 if(!talk||!readerPrefs().auto||investigationLogOpen||investigationMemoOpen||talk.step>=talk.lines.length-1)return '';
 const base={slow:2600,normal:1700,fast:1000}[readerPrefs().speed]||1700;
 const per={slow:110,normal:75,fast:45}[readerPrefs().speed]||75;
 const wait=Math.min(9000,base+String(talk.lines[talk.step]?.text||'').length*per);
 const qid=st.qid,kind=talk.kind,step=talk.step;
 investigationAutoTimer=setTimeout(()=>{
  const now=investigationState(S.currentQuest),q=now&&INVESTIGATION_CASES[now.qid];
  if(view!=='investigation'||!now||now.qid!==qid||!q||!readerPrefs().auto||investigationLogOpen||investigationMemoOpen||interruptConfirm||dialog)return;
  const current=investigationTalkState(now,q);
  if(current&&current.kind===kind&&current.step===step)advanceInvestigationTalk();
 },wait);
 return '';
}
function investigationLogMarkup(talk){
 const rows=talk.lines.slice(0,talk.step+1).map(line=>`<div class="vn-log-row ${line.who?'':'is-narration'}">${line.who?`<b>${esc(line.who)}</b>`:''}<p>${esc(substitutePlayerName(line.text))}</p></div>`).join('');
 return `<div class="vn-log" role="dialog" aria-label="読み返しログ" onclick="if(event.target===this)toggleInvestigationLog()"><div class="vn-log-panel"><div class="vn-log-head"><b>ログ</b><button type="button" class="vn-tool" onclick="toggleInvestigationLog()">閉じる</button></div><div class="vn-log-body" id="inq-log-body">${rows}</div></div></div>`;
}
function investigationMemoOverlay(st){
 return `<div class="vn-log inq-memo-overlay" role="dialog" aria-label="調査メモ" onclick="if(event.target===this)toggleInvestigationMemo()"><div class="vn-log-panel"><div class="vn-log-head"><b>調査メモ</b><button type="button" class="vn-tool" onclick="toggleInvestigationMemo()">閉じる</button></div><div class="vn-log-body">${investigationMemo(st)}</div></div></div>`;
}
// Temporary generic text; dedicated dialogue is authored separately by the story team.
const INVESTIGATION_GENERIC_LINES=Object.freeze({
 interview:['「今の話、記録しておきましょう。」','「ほかの手がかりとも比べてみましょう。」','「小さな違いも見逃さないようにします。」'],
 reflect:['「もう一度、集めた情報を整理したいです。」','「この手がかりとの違いを覚えておきましょう。」','「次につなげられるよう、記録を残します。」']
});
// fix22: 推奨は「その調査で実際に役立つ特技を持つ」1〜2人だけに付ける（全員★の解消）
const INVESTIGATION_RECOMMENDED=Object.freeze({q1:['momoka','milku'],q2:['milku','aoi'],q3:['reina','akane'],q4:['chinatsu','aoi'],q5:['aoi','milku'],q6:['aoi','nagi'],q7:['reina','chinatsu'],q8:['akane','reina'],q9:['nagi','reina'],q10:['aoi','milku'],q11:['akane','nagi'],q12:['akane','milku']});
const INVESTIGATION_RECOMMENDED_DEFAULT=Object.freeze(['milku','reina']);
function investigationCompanionLine(st,q,kind='interview',index=0){
 if(kind==='reflect'&&typeof q.companionReflect?.[st.hero]==='string'&&q.companionReflect[st.hero].trim())return q.companionReflect[st.hero];
 const existing=q.companion?.[st.hero];
 if(typeof existing==='string'&&existing.trim())return existing;
 const lines=INVESTIGATION_GENERIC_LINES[kind]||INVESTIGATION_GENERIC_LINES.interview;
 return lines[Math.abs(index)%lines.length];
}
function investigationTestimonyLines(site){
 const entries=Array.isArray(site.testimony)?site.testimony:[site.testimony];
 return entries.flatMap(entry=>{
  if(typeof entry==='string')return entry.trim()?[{who:site.name,text:entry}]:[];
  if(entry&&typeof entry==='object'&&typeof entry.text==='string'&&entry.text.trim())return [{who:typeof entry.who==='string'&&entry.who.trim()?entry.who:site.name,text:entry.text}];
  return [];
 });
}
// 名前札に葵と出るので、本文の頭の「葵」は表示のときだけ外す（記録そのものは変えない）。
function investigationAoiLine(text){return {who:'葵',text:String(text||'').replace(/^葵(?=「)/,'')};}
// 葵の台詞の場面を読み終えた／スキップしたときの後始末。整理は本文で既読にするので、
// 再訪・再挑戦・証拠不足の救済から戻っても同じ台詞を強制せず、手がかりが増えて
// 本文が変わったときだけ新しく読む。指摘の台詞は読んだら消す（パネルに残さない）。
function finishInvestigationScene(st,scene){
 if(!scene)return;
 if(scene.kind==='analysis'){if(scene.consult||scene.replay)st.hintSeen=investigationPairHint(st);st.deductionFeedback='';}
 else if(scene.kind==='feedback')st.deductionFeedback='';
}
function replayInvestigationHint(){
 const st=investigationState(S.currentQuest);
 if(!st||st.phase!=='deduce'||(st.failedChoices||[]).length)return;
 if(!st.hintUsed)st.hintUsed=true; // 葵に相談すると一発正解ボーナスはなくなる
 setInvestigationDialogue(st,{qid:st.qid,kind:'analysis',step:0,replay:true,consult:true});
 investigationLogOpen=false;persist();render();
}
function investigationDialogueLines(st,q){
 const scene=investigationDialogue;
 if(!scene||scene.qid!==st.qid)return [];
 if(scene.kind==='site'){
  const site=q.sites[scene.siteIndex];
  if(!site)return [];
  const clues=(scene.clues||[]).map(id=>q.clues.find(c=>c.id===id)).filter(Boolean);
  return [
   {who:'',text:investigationSiteLine(st.qid,site,scene.siteIndex)},
   ...investigationTestimonyLines(site),
   ...(st.chosen.length===1?[{who:PEOPLE[st.hero]?.name||'',text:investigationCompanionLine(st,q,'interview',scene.siteIndex)}]:[]),
   ...clues.map(c=>({who:'手がかり：'+c.title,text:c.text}))
  ].filter(line=>typeof line.text==='string'&&line.text.trim());
 }
 if(scene.kind==='analysis'){
  // 推理の前に会話で読む葵の台詞。選択パネルには台詞を置かない。
  // 裏付け不足の指摘があれば先にそれを読み、手がかり整理は未読（本文が変わった）ときか、
  // パネルのボタンで自分から聞き直したときだけ読む。本文は今までのまま。
  const lines=[];
  if(st.deductionFeedback)lines.push(investigationAoiLine(st.deductionFeedback));
  // 手がかり整理は、推理パネルで「葵に相談する」を押したときだけ読む（自動表示はしない）。
  if(scene.consult||scene.replay)lines.push(investigationAoiLine(investigationPairHint(st)));
  return lines.filter(line=>typeof line.text==='string'&&line.text.trim());
 }
 if(scene.kind==='feedback'){
  return st.deductionFeedback?[investigationAoiLine(st.deductionFeedback)]:[];
 }
 if(scene.kind==='wrong'){
  const lines=[investigationAoiLine(st.deductionFeedback)];
  if(typeof q.companionReflect?.[st.hero]==='string'&&q.companionReflect[st.hero].trim())lines.push({who:PEOPLE[st.hero]?.name||'',text:q.companionReflect[st.hero]});
  return lines.filter(line=>typeof line.text==='string'&&line.text.trim());
 }
 return [];
}
function advanceInvestigationDialogue(){
 const st=investigationState(S.currentQuest),q=st&&INVESTIGATION_CASES[st.qid];
 if(!st||!q||!investigationDialogue||investigationDialogue.qid!==st.qid)return;
 investigationDialogue.step++;
 if(investigationDialogue.step>=investigationDialogueLines(st,q).length){finishInvestigationScene(st,investigationDialogue);setInvestigationDialogue(st,null);}
 else setInvestigationDialogue(st,investigationDialogue);
 investigationLogOpen=false;persist();render();
}
function finishLegacyInvestigationFailure(){
 const st=investigationState(S.currentQuest);
 if(!st||st.phase!=='deduce'||!(st.failedChoices||[]).length)return;
 st.phase='ready';st.solved=false;st.firstTryBonus=false;
 S.quests[st.qid]={...(S.quests[st.qid]||{}),clues:2,complete:false};
 setInvestigationDialogue(st,{qid:st.qid,kind:'wrong',step:0});
 persist();render();
}
function openInvestigationReview(qid){if(!S.quests?.[qid]?.complete||!investigationState(qid))return;investigationDialogue=null;investigationLogOpen=false;investigationMemoOpen=true;clearTimeout(investigationAutoTimer);S.currentQuest=qid;view='investigation';render();}
function investigationFresh(qid){return {qid,phase:'companion',hero:null,chosen:[],clues:[],skillUsed:false,markedIrrelevant:[],removedOption:null,answer:null,solved:false,echoIndex:0,failedChoices:[],rescueUsed:false,skillMessage:'',deductionFeedback:'',firstTryBonus:false,hintUsed:false}}
function investigationState(qid){const state=S.investigations?.[qid];return state&&state.qid===qid?state:null}
function startInvestigation(qid){
 const leadId=qid+'_lead';
 const q=QUEST_BY_ID[qid];if(!q||S.quests[qid]?.complete)return;
 if(!questUnlocked(q))return toast(questUnlockReason(q));
 if(!S.investigations)S.investigations={};
 if(!investigationState(qid)||investigationState(qid).phase==='ready'){
  const hintSeen=investigationState(qid)?.hintSeen;
  S.investigations[qid]=investigationFresh(qid);
  if(typeof hintSeen==='string'&&hintSeen)S.investigations[qid].hintSeen=hintSeen; // 再挑戦でも同じ整理の台詞を強制しない
  S.quests[qid]={...(S.quests[qid]||{}),clues:0,complete:false};
 }
 investigationDialogue=null;investigationLogOpen=false;investigationMemoOpen=false;clearTimeout(investigationAutoTimer);
 S.currentQuest=qid;citySheetQuest=qid;view='investigation';persist();render();
}
// Choose relevant companions from the existing seven skill-bearing investigation heroes.
// Others are not shown as disabled portraits. The two original protagonists are
// safe fallbacks if a save has none of the scene-specific companions recruited.
const INVESTIGATION_SCENE_PARTY=Object.freeze({
 q1:['momoka','milku','akane','aoi'],q2:['milku','momoka','aoi','akane'],
 q3:['reina','akane','aoi','momoka'],q4:['chinatsu','aoi','momoka','milku'],
 q5:['akane','aoi','momoka'],q6:['nagi','aoi','akane','momoka'],
 q7:['aoi','chinatsu','momoka'],q8:['aoi','akane','milku'],
 q9:['aoi','reina','akane'],q10:['aoi','chinatsu','milku'],
 q11:['aoi','akane','reina'],q12:['aoi','akane','chinatsu'],
 q13:['aoi','chinatsu','milku'],q14:['akane','aoi','momoka'],
 q15:['akane','aoi','milku'],q16:['aoi','chinatsu','milku'],
 q17:['akane','aoi','reina'],q18:['aoi','chinatsu','milku'],
 q19:['aoi','akane','momoka'],q20:['aoi','reina','milku'],
 q21:['akane','aoi','momoka'],q22:['momoka','milku','chinatsu'],
 q23:['aoi','chinatsu','akane'],q24:['akane','aoi','momoka'],
 q25:['aoi','chinatsu','milku'],q26:['akane','aoi','momoka'],
 q27:['akane','aoi','chinatsu'],q28:['aoi','akane','reina'],
 q29:['aoi','akane','chinatsu'],q30:['reina','chinatsu','momoka'],
 q31:['reina','akane','momoka'],q32:['reina','momoka','chinatsu'],q33:['reina','akane','chinatsu'],q34:['reina','akane','momoka'],q35:['reina','momoka','akane'],q36:['reina','akane','chinatsu'],
 q37:['reina','akane','momoka'],q38:['reina','momoka','chinatsu'],q39:['reina','akane','momoka'],q40:['reina','akane','momoka'],q41:['reina','akane','chinatsu'],q42:['reina','momoka','chinatsu'],
 q43:['reina','akane','chinatsu'],q44:['reina','akane','momoka'],q45:['reina','momoka','akane'],q46:['aoi','reina','momoka'],q47:['aoi','reina','akane'],q48:['aoi','reina','momoka'],
 q49:['aoi','akane','chinatsu'],q50:['aoi','reina','momoka'],q51:['aoi','akane','chinatsu'],q52:['aoi','reina','chinatsu'],q53:['aoi','chinatsu','reina'],q54:['aoi','reina','chinatsu'],
 q55:['aoi','reina','akane'],q56:['aoi','reina','momoka'],q57:['aoi','momoka','chinatsu'],q58:['aoi','reina','chinatsu'],q59:['aoi','chinatsu','momoka'],q60:['aoi','reina','akane'],
 q61:['aoi','reina','momoka'],q62:['aoi','reina','akane'],q63:['aoi','reina','akane'],q64:['aoi','reina','momoka'],q65:['aoi','reina','akane'],q66:['aoi','reina','chinatsu'],
 q67:['aoi','reina','akane'],q68:['aoi','reina','momoka'],q69:['aoi','reina','akane'],q70:['aoi','reina','momoka'],q71:['aoi','reina','akane'],q72:['aoi','reina','chinatsu'],
 q73:['aoi','reina','akane'],q74:['aoi','reina','momoka'],q75:['aoi','reina','momoka'],q76:['aoi','reina','akane'],q77:['aoi','reina','akane'],q78:['aoi','reina','chinatsu'],
 q79:['aoi','reina','akane'],q80:['aoi','reina','momoka'],q81:['aoi','reina','chinatsu'],q82:['aoi','reina','akane'],q83:['aoi','reina','akane'],q84:['aoi','reina','momoka'],
 q85:['aoi','reina','akane'],q86:['aoi','reina','momoka'],q87:['aoi','akane','momoka'],q88:['aoi','reina','akane'],q89:['aoi','reina','chinatsu'],q90:['aoi','reina','momoka'],
 q91:['aoi','reina','momoka'],q92:['aoi','akane','momoka'],q93:['aoi','reina','akane'],q94:['aoi','reina','akane'],q95:['aoi','reina','momoka'],q96:['aoi','akane','momoka'],
 q97:['aoi','reina','akane'],q98:['aoi','reina','momoka'],q99:['aoi','akane','momoka'],q100:['aoi','reina','akane'],q101:['aoi','reina','akane'],q102:['aoi','akane','momoka'],
 q103:['aoi','reina','momoka'],q104:['aoi','akane','momoka'],q105:['aoi','reina','akane'],q106:['aoi','reina','akane'],q107:['aoi','akane','momoka'],q108:['aoi','reina','momoka'],
 q109:['aoi','akane','momoka'],q110:['aoi','reina','akane'],q111:['aoi','reina','akane'],q112:['aoi','reina','momoka'],q113:['aoi','akane','momoka'],q114:['aoi','reina','momoka'],
 q115:['aoi','reina','momoka'],q116:['aoi','reina','akane'],q117:['aoi','reina','akane'],q118:['aoi','akane','momoka'],q119:['aoi','reina','akane'],q120:['aoi','reina','momoka'],
 q121:['aoi','akane','momoka'],q122:['aoi','akane','momoka'],q123:['aoi','reina','momoka'],q124:['aoi','reina','momoka'],q125:['aoi','reina','akane'],q126:['aoi','reina','akane'],
 q127:['aoi', 'akane', 'momoka'],q128:['aoi', 'reina', 'momoka'],q129:['aoi', 'akane', 'momoka'],q130:['aoi', 'reina', 'akane'],q131:['aoi', 'reina', 'akane'],q132:['aoi', 'reina', 'momoka'],
 q133:['aoi','akane','momoka'],q134:['aoi','reina','momoka'],q135:['aoi','reina','akane'],q136:['aoi','reina','akane'],q137:['aoi','akane','momoka'],q138:['aoi','reina','momoka'],
 q139:['aoi','akane','momoka'],q140:['aoi','reina','momoka'],q141:['aoi','reina','akane'],q142:['aoi','akane','momoka'],q143:['aoi','reina','akane'],q144:['aoi','reina','momoka'],
 q145:['aoi','reina','akane'],q146:['aoi','akane','momoka'],q147:['aoi','reina','akane'],q148:['aoi','akane','momoka'],q149:['aoi','reina','akane'],q150:['aoi','reina','momoka'],
 q151:['aoi','akane','momoka'],q152:['aoi','reina','akane'],q153:['aoi','akane','momoka'],q154:['aoi','reina','akane'],q155:['aoi','reina','momoka'],q156:['aoi','reina','momoka'],
 q157:['aoi','reina','momoka'],q158:['aoi','akane','momoka'],q159:['aoi','reina','akane'],q160:['aoi','reina','akane'],q161:['aoi','akane','momoka'],q162:['aoi','reina','momoka'],
 q163:['aoi','akane','momoka'],q164:['aoi','reina','momoka'],q165:['aoi','reina','akane'],q166:['aoi','reina','akane'],q167:['aoi','akane','momoka'],q168:['aoi','reina','momoka'],
 q169:['aoi','akane','momoka'],q170:['aoi','reina','akane'],q171:['aoi','reina','momoka'],q172:['aoi','reina','akane'],q173:['aoi','akane','momoka'],q174:['aoi','reina','momoka'],
 q175:['aoi','akane','momoka'],q176:['aoi','akane','momoka'],q177:['aoi','reina','akane'],q178:['aoi','reina','momoka'],q179:['aoi','reina','momoka'],q180:['aoi','reina','akane'],
 q181:['aoi','reina','akane'],q182:['aoi','akane','momoka'],q183:['aoi','reina','momoka'],q184:['aoi','reina','akane'],q185:['aoi','reina','momoka'],q186:['aoi','akane','momoka'],
 q187:['aoi','reina','akane'],q188:['aoi','reina','akane'],q189:['aoi','reina','momoka'],q190:['aoi','reina','akane'],q191:['aoi','akane','momoka'],q192:['aoi','reina','momoka'],
 q193:['aoi','reina','momoka'],q194:['aoi','akane','momoka'],q195:['aoi','reina','akane'],q196:['aoi','reina','momoka'],q197:['aoi','reina','akane'],q198:['aoi','akane','momoka'],
 q199:['aoi','akane','momoka'],q200:['aoi','reina','momoka'],q201:['aoi','reina','akane'],q202:['aoi','akane','momoka'],q203:['aoi','reina','akane'],q204:['aoi','reina','momoka'],
 q205:['aoi','reina','akane'],q206:['aoi','reina','momoka'],q207:['aoi','akane','momoka'],q208:['aoi','reina','akane'],q209:['aoi','reina','momoka'],q210:['aoi','akane','momoka'],
 q211:['aoi','reina','akane'],q212:['aoi','reina','momoka'],q213:['aoi','reina','akane'],q214:['aoi','akane','momoka'],q215:['aoi','reina','momoka'],q216:['aoi','reina','akane'],
 q217:['aoi','reina','akane'],q218:['aoi','reina','momoka'],q219:['aoi','akane','momoka'],q220:['aoi','reina','akane'],q221:['aoi','reina','momoka'],q222:['aoi','reina','akane'],
 q223:['aoi','reina','akane'],q224:['aoi','reina','akane'],q225:['aoi','akane','momoka'],q226:['aoi','reina','akane'],q227:['aoi','akane','momoka'],q228:['aoi','reina','momoka'],
 q229:['aoi','akane','momoka'],q230:['aoi','reina','akane'],q231:['aoi','reina','momoka'],q232:['aoi','reina','akane'],q233:['aoi','akane','momoka'],q234:['aoi','reina','momoka'],
 q235:['aoi','reina','akane'],q236:['aoi','reina','akane'],q237:['aoi','akane','momoka'],q238:['aoi','reina','momoka'],q239:['aoi','reina','akane'],q240:['aoi','reina','momoka'],
 q241:['aoi','reina','momoka'],q242:['aoi','reina','akane'],q243:['aoi','akane','momoka'],q244:['aoi','reina','akane'],q245:['aoi','reina','akane'],q246:['aoi','reina','momoka'],
 q247:['aoi','reina','akane'],q248:['aoi','reina','momoka'],q249:['aoi','reina','akane'],q250:['aoi','akane','momoka'],q251:['aoi','akane','momoka'],q252:['aoi','reina','momoka'],
 q253:['aoi','akane','momoka'],q254:['aoi','reina','momoka'],q255:['aoi','akane','momoka'],q256:['aoi','reina','akane'],q257:['aoi','reina','akane'],q258:['aoi','akane','momoka'],
 q259:['aoi','reina','momoka'],q260:['aoi','reina','akane'],q261:['aoi','reina','akane'],q262:['aoi','reina','momoka'],q263:['aoi','reina','akane'],q264:['aoi','akane','momoka'],
 q265:['aoi','reina','akane'],q266:['aoi','reina','momoka'],q267:['aoi','akane','momoka'],q268:['aoi','reina','akane'],q269:['aoi','akane','momoka'],q270:['aoi','reina','akane'],
 q271:['aoi','akane','momoka'],q272:['aoi','reina','akane'],q273:['aoi','reina','momoka'],q274:['aoi','reina','akane'],q275:['aoi','akane','momoka'],q276:['aoi','reina','akane'],
 q277:['aoi','reina','akane'],q278:['aoi','akane','momoka'],q279:['aoi','reina','momoka'],q280:['aoi','reina','akane'],q281:['aoi','akane','momoka'],q282:['aoi','reina','momoka'],
 q283:['aoi','reina','akane'],q284:['aoi','reina','momoka'],q285:['aoi','akane','momoka'],q286:['aoi','reina','akane'],q287:['aoi','reina','akane'],q288:['aoi','akane','momoka'],
 q289:['aoi','reina','akane'],q290:['aoi','akane','momoka'],q291:['aoi','reina','momoka'],q292:['aoi','reina','akane'],q293:['aoi','reina','momoka'],q294:['aoi','akane','momoka'],
 q295:['aoi','reina','momoka'],q296:['aoi','akane','momoka'],q297:['aoi','reina','akane'],q298:['aoi','reina','momoka'],q299:['aoi','reina','akane'],q300:['aoi','akane','momoka'],
 q301:['aoi','reina','akane'],q302:['aoi','akane','momoka'],q303:['aoi','reina','momoka'],q304:['aoi','reina','akane'],q305:['aoi','akane','momoka'],q306:['aoi','reina','momoka'],
 q307:['aoi','reina','akane'],q308:['aoi','akane','momoka'],q309:['aoi','reina','momoka'],q310:['aoi','reina','akane'],q311:['aoi','akane','momoka'],q312:['aoi','reina','momoka'],
 q313:['aoi','reina','akane'],q314:['aoi','akane','momoka'],q315:['aoi','reina','momoka'],q316:['aoi','reina','akane'],q317:['aoi','akane','momoka'],q318:['aoi','reina','momoka'],
 q319:['aoi','reina','akane'],q320:['aoi','akane','momoka'],q321:['aoi','reina','momoka'],q322:['aoi','reina','akane'],q323:['aoi','akane','momoka'],q324:['aoi','reina','momoka'],
 q325:['aoi','reina','akane'],q326:['aoi','akane','momoka'],q327:['aoi','reina','momoka'],q328:['aoi','reina','akane'],q329:['aoi','akane','momoka'],q330:['aoi','reina','momoka'],
 q331:['aoi','reina','akane'],q332:['aoi','akane','momoka'],q333:['aoi','reina','momoka'],q334:['aoi','reina','akane'],q335:['aoi','akane','momoka'],q336:['aoi','reina','momoka'],
 q337:['aoi','reina','akane'],q338:['aoi','akane','momoka'],q339:['aoi','reina','momoka'],q340:['aoi','reina','akane'],q341:['aoi','akane','momoka'],q342:['aoi','reina','momoka'],
 q343:['aoi','reina','akane'],q344:['aoi','akane','momoka'],q345:['aoi','reina','momoka'],q346:['aoi','reina','akane'],q347:['aoi','akane','momoka'],q348:['aoi','reina','momoka'],
 q349:['aoi','reina','akane'],q350:['aoi','akane','momoka'],q351:['aoi','reina','momoka'],q352:['aoi','reina','akane'],q353:['aoi','akane','momoka'],q354:['aoi','reina','momoka'],
 q355:['aoi','reina','akane'],q356:['aoi','akane','momoka'],q357:['aoi','reina','momoka'],q358:['aoi','reina','akane'],q359:['aoi','akane','momoka'],q360:['aoi','reina','momoka'],
 q361:['aoi','reina','akane'],q362:['aoi','akane','momoka'],q363:['aoi','reina','momoka'],q364:['aoi','reina','akane'],q365:['aoi','akane','momoka'],q366:['aoi','reina','momoka'],
 q367:['aoi','reina','akane'],q368:['aoi','akane','momoka'],q369:['aoi','reina','momoka'],q370:['aoi','reina','akane'],q371:['aoi','akane','momoka'],q372:['aoi','reina','momoka'],
 q373:['aoi','reina','akane'],q374:['aoi','akane','momoka'],q375:['aoi','reina','momoka'],q376:['aoi','reina','akane'],q377:['aoi','akane','momoka'],q378:['aoi','reina','momoka'],
 q379:['aoi','reina','akane'],q380:['aoi','akane','momoka'],q381:['aoi','reina','momoka'],q382:['aoi','reina','akane'],q383:['aoi','akane','momoka'],q384:['aoi','reina','momoka'],
 q385:['aoi','reina','akane'],q386:['aoi','akane','momoka'],q387:['aoi','reina','momoka'],q388:['aoi','reina','akane'],q389:['aoi','akane','momoka'],q390:['aoi','reina','momoka'],
 q391:['aoi','reina','akane'],q392:['aoi','akane','momoka'],q393:['aoi','reina','momoka'],q394:['aoi','reina','akane'],q395:['aoi','akane','momoka'],q396:['aoi','reina','momoka'],
 q397:['aoi','reina','akane'],q398:['aoi','akane','momoka'],q399:['aoi','reina','momoka'],q400:['aoi','reina','akane'],q401:['aoi','akane','momoka'],q402:['aoi','reina','momoka'],
 q403:['aoi','reina','akane'],q404:['aoi','akane','momoka'],q405:['aoi','reina','momoka'],q406:['aoi','reina','akane'],q407:['aoi','akane','momoka'],q408:['aoi','reina','momoka'],
 q409:['aoi','reina','akane'],q410:['aoi','akane','momoka'],q411:['aoi','reina','momoka'],q412:['aoi','reina','akane'],q413:['aoi','akane','momoka'],q414:['aoi','reina','momoka'],
 q415:['aoi','reina','akane'],q416:['aoi','akane','momoka'],q417:['aoi','reina','momoka'],q418:['aoi','reina','akane'],q419:['aoi','akane','momoka'],q420:['aoi','reina','momoka'],
 q421:['aoi','reina','akane'],q422:['aoi','akane','momoka'],q423:['aoi','reina','momoka'],q424:['aoi','reina','akane'],q425:['aoi','akane','momoka'],q426:['aoi','reina','momoka'],
 q427:['aoi','reina','akane'],q428:['aoi','akane','momoka'],q429:['aoi','reina','momoka'],q430:['aoi','reina','akane'],q431:['aoi','akane','momoka'],q432:['aoi','reina','momoka'],
 q433:['aoi','reina','akane'],q434:['aoi','akane','momoka'],q435:['aoi','reina','momoka'],q436:['aoi','reina','akane'],q437:['aoi','akane','momoka'],q438:['aoi','reina','momoka'],
 q439:['aoi','reina','akane'],q440:['aoi','akane','momoka'],q441:['aoi','reina','momoka'],q442:['aoi','reina','akane'],q443:['aoi','akane','momoka'],q444:['aoi','reina','momoka'],
 q445:['aoi','reina','akane'],q446:['aoi','akane','momoka'],q447:['aoi','reina','momoka'],q448:['aoi','reina','akane'],q449:['aoi','akane','momoka'],q450:['aoi','reina','momoka'],
 q451:['aoi','reina','akane'],q452:['aoi','akane','momoka'],q453:['aoi','reina','momoka'],q454:['aoi','reina','akane'],q455:['aoi','akane','momoka'],q456:['aoi','reina','momoka'],
 q457:['aoi','reina','akane'],q458:['aoi','akane','momoka'],q459:['aoi','reina','momoka'],q460:['aoi','reina','akane'],q461:['aoi','akane','momoka'],q462:['aoi','reina','momoka'],
 q463:['aoi','reina','akane'],q464:['aoi','akane','momoka'],q465:['aoi','reina','momoka'],q466:['aoi','reina','akane'],q467:['aoi','akane','momoka'],q468:['aoi','reina','momoka'],
 q469:['aoi','reina','akane'],q470:['aoi','akane','momoka'],q471:['aoi','reina','momoka'],q472:['aoi','reina','akane'],q473:['aoi','akane','momoka'],q474:['aoi','reina','momoka'],
 q475:['aoi','reina','akane'],q476:['aoi','akane','momoka'],q477:['aoi','reina','momoka'],q478:['aoi','reina','akane'],q479:['aoi','akane','momoka'],q480:['aoi','reina','momoka'],
 q481:['aoi','reina','akane'],q482:['aoi','akane','momoka'],q483:['aoi','reina','momoka'],q484:['aoi','reina','akane'],q485:['aoi','akane','momoka'],q486:['aoi','reina','momoka'],
 q487:['aoi','reina','akane'],q488:['aoi','akane','momoka'],q489:['aoi','reina','momoka'],q490:['aoi','reina','akane'],q491:['aoi','akane','momoka'],q492:['aoi','reina','momoka'],
 q493:['aoi','reina','akane'],q494:['aoi','akane','momoka'],q495:['aoi','reina','momoka'],q496:['aoi','reina','akane'],q497:['aoi','akane','momoka'],q498:['aoi','reina','momoka'],
 q499:['aoi','reina','akane'],q500:['aoi','akane','momoka'],q501:['aoi','reina','momoka'],q502:['aoi','reina','akane'],q503:['aoi','akane','momoka'],q504:['aoi','reina','momoka'],
 q505:['aoi','reina','akane'],q506:['aoi','akane','momoka'],q507:['aoi','reina','momoka'],q508:['aoi','reina','akane'],q509:['aoi','akane','momoka'],q510:['aoi','reina','momoka'],
 q511:['aoi','reina','akane'],q512:['aoi','akane','momoka'],q513:['aoi','reina','momoka'],q514:['aoi','reina','akane'],q515:['aoi','akane','momoka'],q516:['aoi','reina','momoka'],
 q517:['aoi','reina','akane'],q518:['aoi','akane','momoka'],q519:['aoi','reina','momoka'],q520:['aoi','reina','akane'],q521:['aoi','akane','momoka'],q522:['aoi','reina','momoka'],
 q523:['aoi','reina','akane'],q524:['aoi','akane','momoka'],q525:['aoi','reina','momoka'],q526:['aoi','reina','akane'],q527:['aoi','akane','momoka'],q528:['aoi','reina','momoka'],
 q529:['aoi','reina','akane'],q530:['aoi','akane','momoka'],q531:['aoi','reina','momoka'],q532:['aoi','reina','akane'],q533:['aoi','akane','momoka'],q534:['aoi','reina','momoka'],
 q535:['aoi','reina','akane'],q536:['aoi','akane','momoka'],q537:['aoi','reina','momoka'],q538:['aoi','reina','akane'],q539:['aoi','akane','momoka'],q540:['aoi','reina','momoka'],
 q541:['aoi','reina','akane'],q542:['aoi','akane','momoka'],q543:['aoi','reina','momoka'],q544:['aoi','reina','akane'],q545:['aoi','akane','momoka'],q546:['aoi','reina','momoka'],
 q547:['aoi','reina','akane'],q548:['aoi','akane','momoka'],q549:['aoi','reina','momoka'],q550:['aoi','reina','akane'],q551:['aoi','akane','momoka'],q552:['aoi','reina','momoka'],
 q553:['aoi','reina','akane'],q554:['aoi','akane','momoka'],q555:['aoi','reina','momoka'],q556:['aoi','reina','akane'],q557:['aoi','akane','momoka'],q558:['aoi','reina','momoka'],
 q559:['aoi','reina','akane'],q560:['aoi','akane','momoka'],q561:['aoi','reina','momoka'],q562:['aoi','reina','akane'],q563:['aoi','akane','momoka'],q564:['aoi','reina','momoka'],
 q565:['aoi','reina','akane'],q566:['aoi','akane','momoka'],q567:['aoi','reina','momoka'],q568:['aoi','reina','akane'],q569:['aoi','akane','momoka'],q570:['aoi','reina','momoka'],
 q571:['aoi','reina','akane'],q572:['aoi','akane','momoka'],q573:['aoi','reina','momoka'],q574:['aoi','reina','akane'],q575:['aoi','akane','momoka'],q576:['aoi','reina','momoka'],
 q577:['aoi','reina','akane'],q578:['aoi','akane','momoka'],q579:['aoi','reina','momoka'],q580:['aoi','reina','akane'],q581:['aoi','akane','momoka'],q582:['aoi','reina','momoka'],
 q583:['aoi','reina','akane'],q584:['aoi','akane','momoka'],q585:['aoi','reina','momoka'],q586:['aoi','reina','akane'],q587:['aoi','akane','momoka'],q588:['aoi','reina','momoka'],
 q589:['aoi','reina','akane'],q590:['aoi','akane','momoka'],q591:['aoi','reina','momoka'],q592:['aoi','reina','akane'],q593:['aoi','akane','momoka'],q594:['aoi','reina','momoka'],
 q595:['aoi','reina','akane'],q596:['aoi','akane','momoka'],q597:['aoi','reina','momoka'],q598:['aoi','reina','akane'],q599:['aoi','akane','momoka'],q600:['aoi','reina','momoka'],
 q601:['aoi','reina','akane'],q602:['aoi','akane','momoka'],q603:['aoi','reina','momoka'],q604:['aoi','reina','akane'],q605:['aoi','akane','momoka'],q606:['aoi','reina','momoka'],
 q607:['aoi','reina','akane'],q608:['aoi','akane','momoka'],q609:['aoi','reina','momoka'],q610:['aoi','reina','akane'],q611:['aoi','akane','momoka'],q612:['aoi','reina','momoka'],
 q613:['aoi','reina','akane'],q614:['aoi','akane','momoka'],q615:['aoi','reina','momoka'],q616:['aoi','reina','akane'],q617:['aoi','akane','momoka'],q618:['aoi','reina','momoka'],
 q619:['aoi','reina','akane'],q620:['aoi','akane','momoka'],q621:['aoi','reina','momoka'],q622:['aoi','reina','akane'],q623:['aoi','akane','momoka'],q624:['aoi','reina','momoka'],
 q625:['aoi','reina','akane'],q626:['aoi','akane','momoka'],q627:['aoi','reina','momoka'],q628:['aoi','reina','akane'],q629:['aoi','akane','momoka'],q630:['aoi','reina','momoka'],
 q631:['aoi','reina','akane'],q632:['aoi','akane','momoka'],q633:['aoi','reina','momoka'],q634:['aoi','reina','akane'],q635:['aoi','akane','momoka'],q636:['aoi','reina','momoka'],
 q637:['aoi','reina','akane'],q638:['aoi','akane','momoka'],q639:['aoi','reina','momoka'],q640:['aoi','reina','akane'],q641:['aoi','akane','momoka'],q642:['aoi','reina','momoka'],
 q643:['aoi','reina','akane'],q644:['aoi','akane','momoka'],q645:['aoi','reina','momoka'],q646:['aoi','reina','akane'],q647:['aoi','akane','momoka'],q648:['aoi','reina','momoka'],
 q649:['aoi','reina','akane'],q650:['aoi','akane','momoka'],q651:['aoi','reina','momoka'],q652:['aoi','reina','akane'],q653:['aoi','akane','momoka'],q654:['aoi','reina','momoka'],
 q655:['aoi','reina','akane'],q656:['aoi','akane','momoka'],q657:['aoi','reina','momoka'],q658:['aoi','reina','akane'],q659:['aoi','akane','momoka'],q660:['aoi','reina','momoka'],
 q661:['aoi','reina','akane'],q662:['aoi','akane','momoka'],q663:['aoi','reina','momoka'],q664:['aoi','reina','akane'],q665:['aoi','akane','momoka'],q666:['aoi','reina','momoka'],
 q667:['aoi','reina','akane'],q668:['aoi','akane','momoka'],q669:['aoi','reina','momoka'],q670:['aoi','reina','akane'],q671:['aoi','akane','momoka'],q672:['aoi','reina','momoka'],
 q673:['aoi','reina','akane'],q674:['aoi','akane','momoka'],q675:['aoi','reina','momoka'],q676:['aoi','reina','akane'],q677:['aoi','akane','momoka'],q678:['aoi','reina','momoka'],
 q679:['aoi','reina','akane'],q680:['aoi','akane','momoka'],q681:['aoi','reina','momoka'],q682:['aoi','reina','akane'],q683:['aoi','akane','momoka'],q684:['aoi','reina','momoka'],
 q685:['aoi','reina','akane'],q686:['aoi','akane','momoka'],q687:['aoi','reina','momoka'],q688:['aoi','reina','akane'],q689:['aoi','akane','momoka'],q690:['aoi','reina','momoka'],
 q691:['aoi','reina','akane'],q692:['aoi','akane','momoka'],q693:['aoi','reina','momoka'],q694:['aoi','reina','akane'],q695:['aoi','akane','momoka'],q696:['aoi','reina','momoka'],
 q697:['aoi','reina','akane'],q698:['aoi','akane','momoka'],q699:['aoi','reina','momoka'],q700:['aoi','reina','akane'],q701:['aoi','akane','momoka'],q702:['aoi','reina','momoka'],
 q703:['aoi','reina','akane'],q704:['aoi','akane','momoka'],q705:['aoi','reina','momoka'],q706:['aoi','reina','akane'],q707:['aoi','akane','momoka'],q708:['aoi','reina','momoka'],
 q709:['aoi','reina','akane'],q710:['aoi','akane','momoka'],q711:['aoi','reina','momoka'],q712:['aoi','reina','akane'],q713:['aoi','akane','momoka'],q714:['aoi','reina','momoka'],
 q715:['aoi','reina','akane'],q716:['aoi','akane','momoka'],q717:['aoi','reina','momoka'],q718:['aoi','reina','akane'],q719:['aoi','akane','momoka'],q720:['aoi','reina','momoka'],
 q721:['aoi','reina','akane'],q722:['aoi','akane','momoka'],q723:['aoi','reina','momoka'],q724:['aoi','reina','akane'],q725:['aoi','akane','momoka'],q726:['aoi','reina','momoka'],
 q727:['aoi','reina','akane'],q728:['aoi','akane','momoka'],q729:['aoi','reina','momoka'],q730:['aoi','reina','akane'],q731:['aoi','akane','momoka'],q732:['aoi','reina','momoka'],
 q733:['aoi','reina','akane'],q734:['aoi','akane','momoka'],q735:['aoi','reina','momoka'],q736:['aoi','reina','akane'],q737:['aoi','akane','momoka'],q738:['aoi','reina','momoka'],
 q739:['aoi','reina','akane'],q740:['aoi','akane','momoka'],q741:['aoi','reina','momoka'],q742:['aoi','reina','akane'],q743:['aoi','akane','momoka'],q744:['aoi','reina','momoka'],
 q745:['aoi','reina','akane'],q746:['aoi','akane','momoka'],q747:['aoi','reina','momoka'],q748:['aoi','reina','akane'],q749:['aoi','akane','momoka'],q750:['aoi','reina','momoka'],
 q751:['aoi','reina','akane'],q752:['aoi','akane','momoka'],q753:['aoi','reina','momoka'],q754:['aoi','reina','akane'],q755:['aoi','akane','momoka'],q756:['aoi','reina','momoka'],
 q757:['aoi','reina','akane'],q758:['aoi','akane','momoka'],q759:['aoi','reina','momoka'],q760:['aoi','reina','akane'],q761:['aoi','akane','momoka'],q762:['aoi','reina','momoka'],
 q763:['aoi','reina','akane'],q764:['aoi','akane','momoka'],q765:['aoi','reina','momoka'],q766:['aoi','reina','akane'],q767:['aoi','akane','momoka'],q768:['aoi','reina','momoka'],
 q769:['aoi','reina','akane'],q770:['aoi','akane','momoka'],q771:['aoi','reina','momoka'],q772:['aoi','reina','akane'],q773:['aoi','akane','momoka'],q774:['aoi','reina','momoka'],
 q775:['aoi','reina','akane'],q776:['aoi','akane','momoka'],q777:['aoi','reina','momoka'],q778:['aoi','reina','akane'],q779:['aoi','akane','momoka'],q780:['aoi','reina','momoka'],
 q781:['aoi','reina','akane'],q782:['aoi','akane','momoka'],q783:['aoi','reina','momoka'],q784:['aoi','reina','akane'],q785:['aoi','akane','momoka'],q786:['aoi','reina','momoka'],
 q787:['aoi','reina','akane'],q788:['aoi','akane','momoka'],q789:['aoi','reina','momoka'],q790:['aoi','reina','akane'],q791:['aoi','akane','momoka'],q792:['aoi','reina','momoka'],
 q793:['aoi','reina','akane'],q794:['aoi','akane','momoka'],q795:['aoi','reina','momoka'],q796:['aoi','reina','akane'],q797:['aoi','akane','momoka'],q798:['aoi','reina','momoka'],
 q799:['aoi','reina','akane'],q800:['aoi','akane','momoka'],q801:['aoi','reina','momoka'],q802:['aoi','reina','akane'],q803:['aoi','akane','momoka'],q804:['aoi','reina','momoka'],
 q805:['aoi','reina','akane'],q806:['aoi','akane','momoka'],q807:['aoi','reina','momoka'],q808:['aoi','reina','akane'],q809:['aoi','akane','momoka'],q810:['aoi','reina','momoka'],
 q811:['aoi','reina','akane'],q812:['aoi','akane','momoka'],q813:['aoi','reina','momoka'],q814:['aoi','reina','akane'],q815:['aoi','akane','momoka'],q816:['aoi','reina','momoka'],
 q817:['aoi','reina','akane'],q818:['aoi','akane','momoka'],q819:['aoi','reina','momoka'],q820:['aoi','reina','akane'],q821:['aoi','akane','momoka'],q822:['aoi','reina','momoka'],
 q823:['aoi','reina','akane'],q824:['aoi','akane','momoka'],q825:['aoi','reina','momoka'],q826:['aoi','reina','akane'],q827:['aoi','akane','momoka'],q828:['aoi','reina','momoka'],
 q829:['aoi','reina','akane'],q830:['aoi','akane','momoka'],q831:['aoi','reina','momoka'],q832:['aoi','reina','akane'],q833:['aoi','akane','momoka'],q834:['aoi','reina','momoka'],
 q835:['aoi','reina','akane'],q836:['aoi','akane','momoka'],q837:['aoi','reina','momoka'],q838:['aoi','reina','akane'],q839:['aoi','akane','momoka'],q840:['aoi','reina','momoka'],
 q841:['aoi','reina','akane'],q842:['aoi','akane','momoka'],q843:['aoi','reina','momoka'],q844:['aoi','reina','akane'],q845:['aoi','akane','momoka'],q846:['aoi','reina','momoka'],
 q847:['aoi','reina','akane'],q848:['aoi','akane','momoka'],q849:['aoi','reina','momoka'],q850:['aoi','reina','akane'],q851:['aoi','akane','momoka'],q852:['aoi','reina','momoka'],
 q853:['aoi','reina','akane'],q854:['aoi','akane','momoka'],q855:['aoi','reina','momoka'],q856:['aoi','reina','akane'],q857:['aoi','akane','momoka'],q858:['aoi','reina','momoka'],
 q859:['aoi','reina','akane'],q860:['aoi','akane','momoka'],q861:['aoi','reina','momoka'],q862:['aoi','reina','akane'],q863:['aoi','akane','momoka'],q864:['aoi','reina','momoka'],
 q865:['aoi','reina','akane'],q866:['aoi','akane','momoka'],q867:['aoi','reina','momoka'],q868:['aoi','reina','akane'],q869:['aoi','akane','momoka'],q870:['aoi','reina','momoka'],
 q871:['aoi','reina','akane'],q872:['aoi','akane','momoka'],q873:['aoi','reina','momoka'],q874:['aoi','reina','akane'],q875:['aoi','akane','momoka'],q876:['aoi','reina','momoka'],
 q877:['aoi','reina','akane'],q878:['aoi','akane','momoka'],q879:['aoi','reina','momoka'],q880:['aoi','reina','akane'],q881:['aoi','akane','momoka'],q882:['aoi','reina','momoka'],
 q883:['aoi','reina','akane'],q884:['aoi','akane','momoka'],q885:['aoi','reina','momoka'],q886:['aoi','reina','akane'],q887:['aoi','akane','momoka'],q888:['aoi','reina','momoka'],
 q889:['aoi','reina','akane'],q890:['aoi','akane','momoka'],q891:['aoi','reina','momoka'],q892:['aoi','reina','akane'],q893:['aoi','akane','momoka'],q894:['aoi','reina','momoka'],
 q895:['aoi','reina','akane'],q896:['aoi','akane','momoka'],q897:['aoi','reina','momoka'],q898:['aoi','reina','akane'],q899:['aoi','akane','momoka'],q900:['aoi','reina','momoka'],
 q901:['aoi', 'reina', 'akane'],q902:['aoi', 'akane', 'momoka'],q903:['aoi', 'reina', 'momoka'],q904:['aoi', 'reina', 'akane'],q905:['aoi', 'akane', 'momoka'],q906:['aoi', 'reina', 'momoka'],q907:['aoi', 'reina', 'akane'],q908:['aoi', 'akane', 'momoka'],q909:['aoi', 'reina', 'momoka'],q910:['aoi', 'reina', 'akane'],q911:['aoi', 'akane', 'momoka'],q912:['aoi', 'reina', 'momoka'],q913:['aoi', 'reina', 'akane'],q914:['aoi', 'akane', 'momoka'],q915:['aoi', 'reina', 'momoka'],q916:['aoi', 'reina', 'akane'],q917:['aoi', 'akane', 'momoka'],q918:['aoi', 'reina', 'momoka'],q919:['aoi', 'reina', 'akane'],q920:['aoi', 'akane', 'momoka'],q921:['aoi', 'reina', 'momoka'],q922:['aoi', 'reina', 'akane'],q923:['aoi', 'akane', 'momoka'],q924:['aoi', 'reina', 'momoka'],q925:['aoi', 'reina', 'akane'],q926:['aoi', 'akane', 'momoka'],q927:['aoi', 'reina', 'momoka'],q928:['aoi', 'reina', 'akane'],q929:['aoi', 'reina', 'akane'],q930:['aoi', 'akane', 'momoka'],q931:['aoi', 'reina', 'momoka'],q932:['aoi', 'reina', 'akane'],q933:['aoi', 'reina', 'akane'],q934:['aoi', 'akane', 'momoka'],q935:['aoi', 'reina', 'momoka'],q936:['aoi', 'reina', 'akane'],q937:['aoi', 'reina', 'akane'],q938:['aoi', 'akane', 'momoka'],q939:['aoi', 'reina', 'momoka'],q940:['aoi', 'reina', 'akane'],q941:['aoi', 'reina', 'akane'],q942:['aoi', 'akane', 'momoka'],q943:['aoi', 'reina', 'momoka'],q944:['aoi', 'reina', 'akane'],q945:['aoi', 'reina', 'akane'],q946:['aoi', 'akane', 'momoka'],q947:['aoi', 'reina', 'momoka'],q948:['aoi', 'reina', 'akane'],q949:['aoi', 'reina', 'akane'],q950:['aoi', 'akane', 'momoka'],q951:['aoi', 'reina', 'momoka'],q952:['aoi', 'reina', 'akane'],q953:['aoi', 'reina', 'akane'],q954:['aoi', 'akane', 'momoka'],q955:['aoi', 'reina', 'momoka'],q956:['aoi', 'reina', 'akane'],q957:['aoi', 'reina', 'akane'],q958:['aoi', 'akane', 'momoka'],q959:['aoi', 'reina', 'momoka'],q960:['aoi', 'reina', 'akane'],q961:['aoi', 'reina', 'akane'],q962:['aoi', 'akane', 'momoka'],q963:['aoi', 'reina', 'momoka'],q964:['aoi', 'reina', 'akane'],q965:['aoi', 'reina', 'akane'],q966:['aoi', 'akane', 'momoka'],q967:['aoi', 'reina', 'momoka'],q968:['aoi', 'reina', 'akane']
});
function investigationSelectableHeroes(qid){
 // Every owned heroine is selectable; case companion keys determine recommendations.
 // 物語の都合で離脱中のヒロインは同行できない。
 return HERO_IDS.filter(id=>heroineOwned(id)&&!storyAbsence(id));
}
function chooseInvestigationHero(id){
 const st=investigationState(S.currentQuest);if(!st||st.phase!=='companion'||!investigationSelectableHeroes(st.qid).includes(id))return;
 st.hero=id;st.phase='interview';persist();render();
}
function investigationClues(st){const q=INVESTIGATION_CASES[st.qid];return st.clues.map(id=>q.clues.find(x=>x.id===id)).filter(Boolean)}
function addInvestigationClue(st,id){if(!st.clues.includes(id))st.clues.push(id)}
function investigationInterviewLimit(st){return st.rescueUsed?(st.rescueTarget||4):3;}
function investigationRealClues(st){return investigationClues(st).filter(c=>c.real);}
function investigationStartDeductions(st){
 st.phase='deduce';
 S.quests[st.qid]={...(S.quests[st.qid]||{}),clues:1,complete:false};
}
function investigateAt(index){
 const st=investigationState(S.currentQuest),caseData=st&&INVESTIGATION_CASES[st.qid];
 if(!st||st.phase!=='interview'||st.chosen.length>=investigationInterviewLimit(st)||!caseData.sites[index]||st.chosen.includes(index))return;
 st.chosen.push(index);
 const gained=[];caseData.sites[index].clues.forEach(id=>{if(!st.clues.includes(id)){addInvestigationClue(st,id);gained.push(id)}});
 st.lastClueId=gained[gained.length-1]||null;
 st.skillMessage=gained.length?`${caseData.sites[index].name}で、手がかりを${gained.length}件見つけた。`:`${caseData.sites[index].name}では、新しい手がかりは見つからなかった。`;
 setInvestigationDialogue(st,{qid:st.qid,kind:'site',siteIndex:index,clues:gained,step:0});
 if(st.chosen.length>=investigationInterviewLimit(st))investigationStartDeductions(st);
 AudioDirector.sfx('confirm');persist();render();
}
function investigationExtraInterview(){
 const st=investigationState(S.currentQuest),q=st&&INVESTIGATION_CASES[st.qid];
 if(!st||st.phase!=='deduce'||st.rescueUsed||investigationRealClues(st).length>=2||st.chosen.length>=q.sites.length)return;
 st.rescueUsed=true;st.rescueTarget=Math.min(st.chosen.length+1,q.sites.length);st.phase='interview';st.deductionFeedback='葵「別の場所も調べて、記録を照合しましょう。」';
 setInvestigationDialogue(st,{qid:st.qid,kind:'feedback',step:0});
 AudioDirector.sfx('confirm');persist();render();
}
function finishInvestigationWithoutClues(){
 const st=investigationState(S.currentQuest);
 if(!st||st.phase!=='deduce'||investigationRealClues(st).length>=2||(!st.rescueUsed&&st.chosen.length<INVESTIGATION_CASES[st.qid].sites.length))return;
 st.solved=false;st.firstTryBonus=false;st.phase='ready';
 S.quests[st.qid]={...(S.quests[st.qid]||{}),clues:2,complete:false};
 persist();render();
}
function useInvestigationSkill(){
 const st=investigationState(S.currentQuest);if(!st||!st.hero||!INVESTIGATION_HERO_IDS.includes(st.hero)||st.skillUsed||!['interview','deduce'].includes(st.phase))return;
 const caseData=INVESTIGATION_CASES[st.qid],id=st.hero;
 st.skillUsed=true;let msg='';
 if(id==='nagi'){
  const option=caseData.answers.find(a=>a.id!==caseData.correct&&!(st.failedChoices||[]).includes(a.id));
  st.removedOption=option?.id||null;
  msg=option?'誤った仮説を一つ除外しました。':'除外できる仮説は残っていません。';
 }else if(id==='aoi'){
  const irrelevant=investigationClues(st).find(c=>!c.real&&!st.markedIrrelevant.includes(c.id));
  if(irrelevant){st.markedIrrelevant.push(irrelevant.id);msg=`「${irrelevant.title}」は推理と関係が薄いと分かりました。`;}
  else{st.skillUsed=false;msg='現在のメモには、無関係と判定できる手がかりがありません。';}
 }else if(id==='akane')msg='現場の避難導線を確保しました。次の戦闘の被ダメージを30％軽減します。';
 else if((id==='momoka'&&['q1','q2'].includes(st.qid))||id==='milku'||id==='reina'||id==='chinatsu'){
   const missing=caseData.clues.filter(c=>c.real&&!st.clues.includes(c.id));
   const found=missing.slice(0,id==='chinatsu'&&st.qid==='q4'?2:1);
   found.forEach(clue=>addInvestigationClue(st,clue.id));
   msg=found.length?`新しい手がかりを${found.length}件見つけました。`:'未発見の手がかりはありませんでした。';
 }else msg='現場の情報を整理しました。';
 st.skillMessage=`${PEOPLE[id].name}の特技：${msg}`;
 AudioDirector.sfx('confirm');persist();render();
}
function investigationPairHint(st){
 const q=INVESTIGATION_CASES[st.qid],allReal=q.clues.filter(c=>c.real);
 const collected=allReal.filter(c=>st.clues.includes(c.id));
 if(collected.length<2)return '葵「まだ結びつけられる手がかりがありません。」';
 // Pair is based on the two most recently obtained distinct genuine leads.
 const latest=collected.slice().sort((a,b)=>st.clues.indexOf(a.id)-st.clues.indexOf(b.id)).slice(-2);
 const key=latest.map(c=>allReal.indexOf(c)).sort((a,b)=>a-b);
 const pairs=[];for(let i=0;i<allReal.length;i++)for(let j=i+1;j<allReal.length;j++)pairs.push(`${i}-${j}`);
 const note=INVESTIGATION_PAIR_NOTES_V03020[st.qid]?.[pairs.indexOf(key.join('-'))];
 if(note)return `葵「${note}」`;
 // ペア文が用意されていない依頼（q31以降）では、実際に集めた2件の記録そのものを並べる。
 const siteName=id=>q.sites.find(site=>site.clues.includes(id))?.name||'現場';
 return `葵「集めた記録を並べます。『${latest[0].title}』は${siteName(latest[0].id)}の記録です。${latest[0].text} 『${latest[1].title}』は${siteName(latest[1].id)}の記録です。${latest[1].text}」`;
}
function resolveInvestigation(choice){
 const st=investigationState(S.currentQuest),q=st&&INVESTIGATION_CASES[st.qid];
 if(!st||st.phase!=='deduce'||!q||!q.answers.some(a=>a.id===choice)||choice===st.removedOption||(st.failedChoices||[]).length>0)return;
 if(investigationRealClues(st).length<2){st.deductionFeedback='葵「手がかりの裏付けがまだ足りません。別の場所を調べてください。」';setInvestigationDialogue(st,{qid:st.qid,kind:'analysis',step:0});persist();render();return;}
 st.answer=choice;
 if(choice!==q.correct){
  st.failedChoices=st.failedChoices||[];st.failedChoices.push(choice);
  const real=q.clues.filter(c=>c.real&&st.clues.includes(c.id));
  const item=real[(st.failedChoices.length-1)%real.length];
  const contextual=q.answerReactions?.[choice];
  st.deductionFeedback=`葵「その仮説は『${item.title}』と噛み合いません。${contextual?contextual+' ':''}別の可能性を考えましょう。」`;
  st.solved=false;st.firstTryBonus=false;st.phase='ready';
  S.quests[st.qid]={...(S.quests[st.qid]||{}),clues:2,complete:false};
  setInvestigationDialogue(st,{qid:st.qid,kind:'wrong',step:0});
  AudioDirector.sfx('cancel');persist();render();return;
 }
 st.solved=true;st.firstTryBonus=(st.failedChoices||[]).length===0&&!st.hintUsed;
 st.echoIndex=0;st.phase=investigationEchoLines(st,q).length?'echo':'ready';st.deductionFeedback='';
 S.quests[st.qid]={...(S.quests[st.qid]||{}),clues:2,complete:false};
 AudioDirector.sfx('affection');persist();render();
}

function advanceInvestigationEcho(){
 const st=investigationState(S.currentQuest),q=st&&INVESTIGATION_CASES[st.qid];
 if(!st||!q||st.phase!=='echo')return;
 st.echoIndex=(st.echoIndex||0)+1;
 if(st.echoIndex>=investigationEchoLines(st,q).length)st.phase='ready';
 investigationLogOpen=false;persist();render();
}
function investigationMemo(st){
 const entries=investigationClues(st);
 return `<section class="inq-memo"><h3>調査メモ <small>${entries.length}件</small></h3>${entries.length?entries.map(c=>`<article class="inq-evidence ${st.markedIrrelevant.includes(c.id)?'irrelevant':''} ${st.lastClueId===c.id?'is-new':''}">${st.lastClueId===c.id?'<span class="inq-evidence-new">NEW</span>':''}<strong>${esc(c.title)}</strong><p>${esc(c.text)}</p>${st.markedIrrelevant.includes(c.id)?'<span>葵の見解：この推理には関係が薄い</span>':''}</article>`).join(''):'<p class="inq-empty">現場で得た手がかりが、ここに記録されます。</p>'}</section>`;
}
// v0.35.3.0 調査画面：場所の背景と同行者の立ち絵を出し、手がかりの獲得を分かりやすくする
const INVESTIGATION_BG=Object.freeze({
 shotengai:'bg_shotengai_day',kissa:'bg_kissa_day',ekimae:'bg_ekimae_day',kyoushitsu:'bg_kyoushitsu_day',
 shiyakusho:'bg_shiyakusho_night',kaihin:'bg_kaihin_day',yuenchi:'bg_yuenchi_night',lighthouse:'bg_lighthouse_day',
 chousa:'bg_chousa_night',soko:'bg_soko_dusk',dock:'bg_dock_pre',yoichi:'bg_yoichi_night',hatsuden:'bg_hatsuden_night',
 chika:'bg_chika_dawn',matsuri:'bg_matsuri_dusk',toshokan:'bg_toshokan_day',studio:'bg_studio_day',ryotei:'bg_ryotei_day',
 lumiere:'bg_lumiere_night',ruby:'bg_ruby_dusk',shop:'bg_shop_day',soudan:'bg_soudan_day',tokeiten:'bg_tokeiten_night',
 toushitsu:'bg_toushitsu',yume:'bg_yume_dawn',kaede:'bg_kaede_dusk'
});
function investigationBg(qid){
 try{
  const key=qid+'_intro';
  const b=typeof STORY_BACKGROUNDS!=='undefined'?(STORY_BACKGROUNDS[key]||STORY_BACKGROUNDS[qid]||STORY_BACKGROUNDS[qid+'_lead']||STORY_BACKGROUNDS[qid+'_pre']):null;
  if(b&&typeof storyBackgroundFile==='function'){const f=storyBackgroundFile(b.bg,b.time);if(f)return f;}
  if(b&&INVESTIGATION_BG[b.bg])return `assets/ART_V2/backgrounds/${INVESTIGATION_BG[b.bg]}.webp`;
 }catch(_){}
 return 'assets/ART_V2/backgrounds/bg_soudan_day.webp';
}
function investigationFace(st){
 if(st.phase==='echo'||st.phase==='ready'&&st.solved)return 'smile';
 if(st.phase==='ready'&&!st.solved)return 'sad';
 if(st.deductionFeedback)return 'surprise';
 if(st.phase==='deduce')return 'normal';
 if(st.chosen&&st.chosen.length)return 'smile';
 return 'normal';
}
function investigationCastMarkup(st,talk){
 if(!st.hero)return '';
 // 葵が喋る場面（手がかり整理・指摘・振り返り）は葵の立ち絵を出す。
 // 証言者には立ち絵がないので別人には差し替えず、同行者を聞き手としてそのまま残す。
 const speakerId=talk?.kind==='scene'&&talk.lines[talk.step]?.who==='葵'?'aoi':st.hero;
 return expressionPortraitMarkup(speakerId,investigationFace(st),`inq:${st.qid}:${st.phase}:${(st.chosen||[]).length}:${speakerId}`,{wrapperClass:'story-character',stateClass:'is-speaking',alt:`${PEOPLE[speakerId].name}の立ち絵`,chapterStoryFit:true});
}
function investigationPage(){
 const st=investigationState(S.currentQuest),q=st&&INVESTIGATION_CASES[st.qid],quest=st&&QUEST_BY_ID[st.qid];
 if(!st||!q)return `<section class="card pad"><h2>調査が見つかりません</h2><button class="btn" onclick="confirmInterrupt()">マップに戻る</button></section>`;
 restoreInvestigationDialogue(st,q);
 // 残響が戦闘前ストーリーとの重複だけで出来ていた依頼は、空の残響画面を挟まず結果へ進む。
 // 旧セーブで残響の途中だった場合もここで正規化するので、詰まることはない。
 if(st.phase==='echo'&&!investigationDialogueLines(st,q).length&&!investigationEchoLines(st,q).length){st.phase='ready';persist();}
 // 推理の選択パネルには台詞を置かない。未読の手がかり整理（手がかりが増えて本文が
 // 変わった場合を含む）と葵の指摘は、パネルの前に会話で1行ずつ読む。既読の整理は
 // 再訪・再挑戦・救済から戻っても強制せず、パネルのボタンから聞き直せる。
 // クリア済みの調査メモ表示と、旧セーブの失敗済み（振り返りへ進む形）では挟まない。
 // 手がかり整理は自動では出さない。推理パネルの「葵に相談する」から自分で聞く形にする。
 // （裏付け不足の指摘は resolveInvestigation 側で会話として直接差し込まれる。）
 const talk=investigationTalkState(st,q);
 const stages=['同行者選択','聞き込み 3か所','星灯解析','出撃準備'];
 const at=st.phase==='companion'?0:st.phase==='interview'?1:st.phase==='deduce'?2:3;
 const stepper=`<div class="inq-steps">${stages.map((label,i)=>`<div class="${i===at?'current':i<at?'done':''}"><i>${i<at?'✓':i+1}</i><span>${esc(label)}</span></div>`).join('')}</div>`;
 const skill=st.hero&&INVESTIGATION_HERO_IDS.includes(st.hero)&&!talk&&['interview','deduce'].includes(st.phase)?`<button class="inq-skill" ${st.skillUsed?'disabled':''} onclick="useInvestigationSkill()"><strong>特技：${esc(INVESTIGATION_HERO_SKILLS[st.hero].name)}</strong><small>${st.skillUsed?'この調査では使用済み':esc(INVESTIGATION_HERO_SKILLS[st.hero].text)}</small></button>`:'';
 const notice=st.skillMessage&&!talk?`<p class="inq-skill-notice" role="status">${esc(st.skillMessage)}</p>`:'';
 let panel='',speaker='',line='',count='',nextButton='',sceneTitle='',dialogueClass='';
 if(talk){
  const current=talk.lines[talk.step],last=talk.step===talk.lines.length-1;
  speaker=current.who||'';line=current.text;count=`${talk.step+1} / ${talk.lines.length}`;
  if(talk.kind==='scene'){
   sceneTitle={site:q.sites[investigationDialogue.siteIndex]?.name,analysis:'葵の手がかり整理',feedback:'星灯解析',wrong:'星灯解析の振り返り'}[investigationDialogue.kind]||'';
   dialogueClass='inq-echo inq-conversation';
   const doneLabel={analysis:'推理へ進む',feedback:'聞き込みへ進む'}[investigationDialogue.kind]||'調査を続ける';
   nextButton=`<button type="button" class="vn-next" onclick="advanceInvestigationDialogue()">${last?doneLabel:'続きを読む　→'}</button>`;
  }else{
   sceneTitle='未練の響きがほどけていく';
   dialogueClass='inq-echo';
   nextButton=`<button type="button" class="vn-next" onclick="advanceInvestigationEcho()">${last?'調査結果へ':'続きを読む　→'}</button>`;
  }
 }
 else if(st.phase==='companion'){
  // 選択中はセリフ枠を出さない。依頼の導入文（地の文）だけパネルの頭に置く。
  panel=`<div class="inq-vn-panel inq-vn-companions inq-main"><h2>誰と一緒に調査する？</h2>${quest.lead?`<p class="inq-vn-lead">${esc(substitutePlayerName(quest.lead))}</p>`:''}<p class="inq-small">所持しているヒロインから選べます。特技のある同行者は1回だけ使えます。恋愛パートの1日3行動は消費しません。</p><div class="inq-hero-grid">${investigationSelectableHeroes(st.qid).map(id=>`<button class="inq-hero" onclick="chooseInvestigationHero('${id}')"><img src="${characterIcon(id)}" alt=""><strong>${esc(PEOPLE[id].name)}</strong><small>${(INVESTIGATION_RECOMMENDED[st.qid]||INVESTIGATION_RECOMMENDED_DEFAULT).includes(id)?'★ 推奨 · ':''}${INVESTIGATION_HERO_SKILLS[id]?esc(INVESTIGATION_HERO_SKILLS[id].name):'同行者'}</small></button>`).join('')}</div></div>`;
 }
 else if(st.phase==='interview'){
  const limit=investigationInterviewLimit(st),extra=st.rescueUsed;
  // 同行者の1行は最初の聞き込み会話で読むので、選択画面の下に残さない。
  panel=`<div class="inq-vn-panel inq-vn-choices inq-main"><div class="inq-vn-side"><div class="inq-vn-head"><h2>${extra?'追加の聞き込み：残り1か所':'聞き込み先を3か所選ぶ'}</h2><span class="inq-vn-chip">選択済み ${st.chosen.length}/${limit}</span>${skill}</div><p class="inq-small">${q.sites.length}か所のうち、${extra?'もう1か所だけ追加調査できます。':'3か所を選んで、証言と記録を照らし合わせましょう。'} 気になる説明を読んで選んでください。</p>${notice}</div><div class="inq-vn-list"><div class="inq-site-grid">${q.sites.map((site,i)=>`<button class="inq-site" ${st.chosen.includes(i)||st.chosen.length>=limit?'disabled':''} onclick="investigateAt(${i})"><span>${st.chosen.includes(i)?'✓ 調査済み':`調査先 ${i+1}`}</span><strong>${esc(site.name)}</strong><small>${esc(investigationSiteLine(st.qid,site,i))}</small></button>`).join('')}</div></div></div>`;
 }
 else if(st.phase==='deduce'){
  if((st.failedChoices||[]).length){
   panel=`<div class="inq-vn-panel inq-vn-choices inq-main"><div class="inq-echo"><h2>星灯解析：過去の検討結果</h2><button class="btn primary full" onclick="finishLegacyInvestigationFailure()">振り返りを確認して出撃準備へ</button></div></div>`;
  }else{
   const canRescue=investigationRealClues(st).length<2 && !st.rescueUsed && st.chosen.length<q.sites.length;
   const noClues=investigationRealClues(st).length<2;
   const hypotheses=q.answers.map((a,i)=>`<button ${a.id===st.removedOption?'disabled aria-disabled="true"':''} onclick="resolveInvestigation('${a.id}')"><span>仮説 ${i+1}${a.id===st.removedOption?' · 除外':''}</span><strong>${esc(a.text)}</strong></button>`).join('');
   panel=`<div class="inq-vn-panel inq-vn-choices inq-vn-deduce inq-main"><div class="inq-vn-side"><div class="inq-vn-head"><h2>星灯解析：未練を見抜く</h2><button type="button" class="btn outline inq-vn-replay" onclick="replayInvestigationHint()">${st.hintUsed?'葵の手がかり整理を聞く':'葵に相談する'}</button>${skill}</div>${notice}<p class="inq-question">${esc(q.prompt)}</p><p class="inq-small">正解で得られるもの：戦闘開始時から弱点が見える／初回クリア時に星晶石＋100（一発正解ならさらに＋20）</p><p class="inq-small">${st.hintUsed?'葵に相談済みです（一発正解ボーナス＋20は対象外）。':'葵に相談すると手がかり整理を聞けますが、一発正解ボーナス（＋20）はなくなります。'}</p>${canRescue?'<p class="inq-small">本命の手がかりがまだ足りません。もう一か所、聞き込みに行けます。</p>':''}</div><div class="inq-vn-list"><div class="inq-answers">${hypotheses}</div>${canRescue?'<button class="btn outline full inq-rescue" onclick="investigationExtraInterview()">もう一か所、聞き込みに行く（1回のみ）</button>':''}${noClues&&(st.rescueUsed||st.chosen.length>=q.sites.length)?'<button class="btn outline full inq-rescue" onclick="finishInvestigationWithoutClues()">証拠不足のまま出撃準備へ進む</button>':''}<p class="inq-small inq-vn-count">仮説の選択は1回で確定します。</p></div></div>`;
  }
 }
 else if(st.phase==='ready'){
  // 結果表示中も古い同行者台詞のセリフ枠は残さない。
  // 結果パネルは弱点の解明・ボーナス・出撃だけ（戦闘方式の注意書きはクエストの詳細と設定にある）。
  panel=`<div class="inq-vn-panel inq-vn-result"><div class="inq-result ${st.solved?'success':''}"><h2>${st.solved?'弱点を見抜いた！':'手がかりを結びつけられなかった'}</h2><p>${st.solved?(tbSelected()?'未練の弱点色を解明。ターン制では敵の弱点色が戦闘開始時から表示されます。':'現場の未練を読み解いた。戦闘では味方の与ダメージが30%上昇します。'):'推理に必要な証拠が足りないか、仮説が違ったようです。弱点なしで戦闘へ進めます。'}</p>${st.solved&&st.firstTryBonus?'<p>推理成功：初回クリア時に星晶石＋100（一発正解ならさらに＋20）</p>':''}${st.hero==='akane'&&st.skillUsed?'<p>朱音の避難誘導：味方の被ダメージ30%減少</p>':''}<button class="btn primary full" onclick="startBattle('${st.qid}')">${S.quests?.[st.qid]?.complete?'もう一度出撃する':`弱点${st.solved?'あり':'なし'}で出撃する`}</button></div></div>`;
 }
 const castMarkup=investigationCastMarkup(st,talk);
 const clueCount=investigationClues(st).length;
 const place=`${quest.location} · ${quest.name}${sceneTitle?` · ${sceneTitle}`:''}`;
 return `<section class="investigation-view story-panel card chapter-story chapter-story-v071 vn-story inq-vn" aria-label="${esc(quest.name)}の調査" onclick="investigationTap(event)">
 <div class="story-scene ${castMarkup?'':'no-cast'} has-bg"><div class="story-bg" style="background-image:url('${investigationBg(st.qid)}')" aria-hidden="true"></div><div class="story-skyline" style="pointer-events:none"></div><div class="story-cast" style="pointer-events:none">${castMarkup}</div>
 <div class="inq-vn-top"><div class="vn-toolbar"><span class="vn-location">${esc(place)}</span><div class="vn-top-actions"><button type="button" class="vn-tool" onclick="toggleInvestigationLog()" ${talk?'':'disabled'}>ログ</button><button type="button" class="vn-tool ${readerPrefs().auto?'is-on':''}" aria-pressed="${readerPrefs().auto?'true':'false'}" onclick="toggleInvestigationAuto()" ${talk?'':'disabled'}>オート</button><button type="button" class="vn-tool" onclick="skipInvestigationTalk()" ${talk?'':'disabled'}>スキップ</button><button type="button" class="vn-tool" onclick="dialogueUiOff(event)">UIオフ</button><button type="button" class="vn-tool" onclick="requestInterrupt()">中断</button></div></div>
 <div class="inq-vn-status">${stepper}<button type="button" class="inq-clue-chip" onclick="toggleInvestigationMemo()">手がかり ${clueCount}件</button></div></div>
 ${panel}
 ${talk?`<div class="story-dialogue ${dialogueClass}"><div class="vn-dialogue-head"><span class="vn-speaker">${esc(speaker)}</span>${count?`<span class="vn-count">${esc(count)}</span>`:''}</div>
 <p class="story-line">${esc(substitutePlayerName(line))}</p>
 <div class="vn-dialogue-actions">${nextButton}</div></div>`:''}${investigationLogOpen&&talk?investigationLogMarkup(talk):''}${investigationMemoOpen?investigationMemoOverlay(st):''}</div></section>${scheduleInvestigationAuto(st,talk)}`;
}

render();
