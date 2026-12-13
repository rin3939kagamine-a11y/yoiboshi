/* SSR/UR costumes batch 14 (Plan-A five: hibari, soyoka, temari, izumi, mafuyu). Titles by Claude proposals (PROPOSALS.md groups 9-10), production started 2026-12-13 under the user's "全部進めて".
   Titles are from the approved proposals. Roles follow each person's registered role in heroines_v1080.js / heroines_v1080_units.js (PROPOSALS.md lists different roles for hibari/soyoka/mafuyu; the registered data wins, per the registration decision recorded in CHECKPOINT.md).
   Skill/design patterns were cross-checked at registration against batches 12-13 by role x rarity: 9 of 10 matched as drafted; chidori_hibari_star (tank UR) was aligned to the established tank-UR pattern (skills shield_all + heal_all, passive start_shield).
   Preserve original R units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH14_UNIT_IDS=Object.freeze(["chidori_hibari_sky", "chidori_hibari_star", "hamano_soyoka_sky", "hamano_soyoka_star", "taiga_temari_sky", "taiga_temari_star", "toda_izumi_sky", "toda_izumi_star", "yukishiro_mafuyu_sky", "yukishiro_mafuyu_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH14=Object.freeze([
  {"id": "chidori_hibari_sky", "person": "chidori_hibari", "title": "はじめての朝市", "rarity": "SSR", "role": "tank", "color": "#a08a64", "s": ["朝市の見張り", "双眼鏡の合図"]},
  {"id": "chidori_hibari_star", "person": "chidori_hibari", "title": "渡り鳥の帰る灯", "rarity": "UR", "role": "tank", "color": "#5a4a6e", "s": ["帰る群れの盾", "灯台の見守り"]},
  {"id": "hamano_soyoka_sky", "person": "hamano_soyoka", "title": "ガイドはお休み、波打ち際", "rarity": "SSR", "role": "support", "color": "#79c3c8", "s": ["波打ち際の案内", "帽子の合図"]},
  {"id": "hamano_soyoka_star", "person": "hamano_soyoka", "title": "潮騒の星、夜の海を案内します", "rarity": "UR", "role": "support", "color": "#2a4a7a", "s": ["星の航路案内", "夜の海の灯"]},
  {"id": "taiga_temari_sky", "person": "taiga_temari", "title": "まかない、いっちょあがり", "rarity": "SSR", "role": "attacker", "color": "#e2a34c", "s": ["まかないアタック", "てんこ盛りの一皿"]},
  {"id": "taiga_temari_star", "person": "taiga_temari", "title": "鉄板に灯る、橙の一番星", "rarity": "UR", "role": "attacker", "color": "#b85a1e", "s": ["鉄板の炎", "一番星の決めヘラ"]},
  {"id": "toda_izumi_sky", "person": "toda_izumi", "title": "お休みの日の、お手紙", "rarity": "SSR", "role": "healer", "color": "#a49ec2", "s": ["手紙の癒し", "記念切手のおまもり"]},
  {"id": "toda_izumi_star", "person": "toda_izumi", "title": "星便り、あなたへ", "rarity": "UR", "role": "healer", "color": "#4a3a6e", "s": ["星便りの配達", "届く気持ち"]},
  {"id": "yukishiro_mafuyu_sky", "person": "yukishiro_mafuyu", "title": "ミニシアターの最前列", "rarity": "SSR", "role": "attacker", "color": "#b9b9c8", "s": ["最前列の閃光", "モノクロの一場面"]},
  {"id": "yukishiro_mafuyu_star", "person": "yukishiro_mafuyu", "title": "白銀のフィルム", "rarity": "UR", "role": "attacker", "color": "#6e6e82", "s": ["白銀の映写", "フィルムの渦"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH14=Object.freeze({
  "chidori_hibari_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "観察の目"]},
  "chidori_hibari_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "帰る場所の灯"]},
  "hamano_soyoka_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "よく通る声"]},
  "hamano_soyoka_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "星の案内"]},
  "taiga_temari_sky": {"skills": ["combo", "single"], "passive": ["attack", "焼きたての勢い"]},
  "taiga_temari_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "鉄板の熱"]},
  "toda_izumi_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "届ける気持ち"]},
  "toda_izumi_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "星便りの加護"]},
  "yukishiro_mafuyu_sky": {"skills": ["combo", "single"], "passive": ["attack", "白黒の集中"]},
  "yukishiro_mafuyu_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "白銀の残光"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH14=Object.freeze({
  "chidori_hibari_sky": {"scene": "assets/UNIT_ART/chidori_hibari_sky.webp?v=20261213-ssrur-batch14"},
  "chidori_hibari_star": {"scene": "assets/UNIT_ART/chidori_hibari_star.webp?v=20261213-ssrur-batch14"},
  "hamano_soyoka_sky": {"scene": "assets/UNIT_ART/hamano_soyoka_sky.webp?v=20261213-ssrur-batch14"},
  "hamano_soyoka_star": {"scene": "assets/UNIT_ART/hamano_soyoka_star.webp?v=20261213-ssrur-batch14"},
  "taiga_temari_sky": {"scene": "assets/UNIT_ART/taiga_temari_sky.webp?v=20261213-ssrur-batch14"},
  "taiga_temari_star": {"scene": "assets/UNIT_ART/taiga_temari_star.webp?v=20261213-ssrur-batch14"},
  "toda_izumi_sky": {"scene": "assets/UNIT_ART/toda_izumi_sky.webp?v=20261213-ssrur-batch14"},
  "toda_izumi_star": {"scene": "assets/UNIT_ART/toda_izumi_star.webp?v=20261213-ssrur-batch14"},
  "yukishiro_mafuyu_sky": {"scene": "assets/UNIT_ART/yukishiro_mafuyu_sky.webp?v=20261213-ssrur-batch14"},
  "yukishiro_mafuyu_star": {"scene": "assets/UNIT_ART/yukishiro_mafuyu_star.webp?v=20261213-ssrur-batch14"}
});
/* per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "chidori_hibari_sky": "assets/ART_V2/unit_icons/chidori_hibari_sky.webp?v=20261213-unit-icons14",
    "chidori_hibari_star": "assets/ART_V2/unit_icons/chidori_hibari_star.webp?v=20261213-unit-icons14",
    "hamano_soyoka_sky": "assets/ART_V2/unit_icons/hamano_soyoka_sky.webp?v=20261213-unit-icons14",
    "hamano_soyoka_star": "assets/ART_V2/unit_icons/hamano_soyoka_star.webp?v=20261213-unit-icons14",
    "taiga_temari_sky": "assets/ART_V2/unit_icons/taiga_temari_sky.webp?v=20261213-unit-icons14",
    "taiga_temari_star": "assets/ART_V2/unit_icons/taiga_temari_star.webp?v=20261213-unit-icons14",
    "toda_izumi_sky": "assets/ART_V2/unit_icons/toda_izumi_sky.webp?v=20261213-unit-icons14",
    "toda_izumi_star": "assets/ART_V2/unit_icons/toda_izumi_star.webp?v=20261213-unit-icons14",
    "yukishiro_mafuyu_sky": "assets/ART_V2/unit_icons/yukishiro_mafuyu_sky.webp?v=20261213-unit-icons14",
    "yukishiro_mafuyu_star": "assets/ART_V2/unit_icons/yukishiro_mafuyu_star.webp?v=20261213-unit-icons14"
  });
}
