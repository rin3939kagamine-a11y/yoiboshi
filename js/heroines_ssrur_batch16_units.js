/* SSR/UR costumes batch 16 (mahiru, airi, shieru, tsumugi, mirei, ui, miharu, konatsu, rinka, michiru).
   Registered 2026-12-15. Titles by Claude proposals (PROPOSALS.md groups 1-2), verbatim.
   Roles follow each person's REGISTERED role (heroines_v0690.js R units and
   heroines_sr_batch8/9_units.js SR units agree for all ten). PROPOSALS.md lists
   different roles for 7 of the 10 (mahiru support, airi healer, shieru attacker,
   tsumugi attacker, mirei tank, ui healer, miharu support); the registered data
   wins, per the batch 13/14/15 precedent.
   Skill/design patterns follow the established role x rarity pattern verified
   across batches 13-15 (attacker SSR combo+single / UR finisher+aoe, passive attack;
   support SSR attack_up+ct / UR shield_all+attack_up, passives team_start_atk / start_shield;
   healer SSR heal_one+attack_up / UR heal_all+shield_all, passive heal;
   tank SSR defense_up+shield_one / UR shield_all+heal_all, passives guard / start_shield).
   Colors: SSR uses each person's registered lamp color; UR uses the deepened shade
   of the same hue (same mapping as batch 15 for these four base colors).
   All 20 new unit IDs were mechanically checked against every unit ID in the
   current main tree (3,950 IDs collected): no collisions.
   Preserve original R units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH16_UNIT_IDS=Object.freeze(["mahiru_sky", "mahiru_star", "airi_sky", "airi_star", "shieru_sky", "shieru_star", "tsumugi_sky", "tsumugi_star", "mirei_sky", "mirei_star", "ui_sky", "ui_star", "miharu_sky", "miharu_star", "konatsu_sky", "konatsu_star", "rinka_sky", "rinka_star", "michiru_sky", "michiru_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH16=Object.freeze([
  {"id": "mahiru_sky", "person": "mahiru", "title": "窓際の午後の講義", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["窓際の集中", "午後の連撃"]},
  {"id": "mahiru_star", "person": "mahiru", "title": "学びの星の灯", "rarity": "UR", "role": "attacker", "color": "#6e4a72", "s": ["星の灯の講義", "学びの全力"]},
  {"id": "airi_sky", "person": "airi", "title": "パンケーキの甘い午後", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["甘い午後の合図", "パンケーキの応援"]},
  {"id": "airi_star", "person": "airi", "title": "星屑のパンケーキ", "rarity": "UR", "role": "support", "color": "#3d5a78", "s": ["星屑の守護", "焼きたての士気"]},
  {"id": "shieru_sky", "person": "shieru", "title": "リハーサルの合間", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["合間の癒し声", "静かな高揚"]},
  {"id": "shieru_star", "person": "shieru", "title": "深夜の星屑ボーカル", "rarity": "UR", "role": "healer", "color": "#7d5540", "s": ["星屑の全回復", "深夜の守護歌"]},
  {"id": "tsumugi_sky", "person": "tsumugi", "title": "港のスケッチブック", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["波止場の守り", "スケッチの盾"]},
  {"id": "tsumugi_star", "person": "tsumugi", "title": "青い星屑のキャンバス", "rarity": "UR", "role": "tank", "color": "#4f7057", "s": ["星屑の全面守護", "青の回復"]},
  {"id": "mirei_sky", "person": "mirei", "title": "ピザの配達の合間", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["焼きたての連打", "近道ダッシュ"]},
  {"id": "mirei_star", "person": "mirei", "title": "夕焼けの星屑配達", "rarity": "UR", "role": "attacker", "color": "#6e4a72", "s": ["星屑の特急便", "夕焼けの全力"]},
  {"id": "ui_sky", "person": "ui", "title": "甘味処の午後", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["午後の甘い合図", "白玉の応援"]},
  {"id": "ui_star", "person": "ui", "title": "白玉の星屑甘味", "rarity": "UR", "role": "support", "color": "#3d5a78", "s": ["星屑の守護", "甘味の士気"]},
  {"id": "miharu_sky", "person": "miharu", "title": "秘書はお休みです", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["休日の手当て", "段取りの鼓舞"]},
  {"id": "miharu_star", "person": "miharu", "title": "灯す順番、あなたへ", "rarity": "UR", "role": "healer", "color": "#7d5540", "s": ["順番どおりの全回復", "灯の守護"]},
  {"id": "konatsu_sky", "person": "konatsu", "title": "中の人、休憩中", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["休憩明けの守り", "着ぐるみの盾"]},
  {"id": "konatsu_star", "person": "konatsu", "title": "星降るパレードの開演ベル", "rarity": "UR", "role": "tank", "color": "#4f7057", "s": ["開演の全面守護", "パレードの回復"]},
  {"id": "rinka_sky", "person": "rinka", "title": "放課後のソナチネ", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["鍵盤の連打", "ソナチネの一撃"]},
  {"id": "rinka_star", "person": "rinka", "title": "星鍵のノクターン", "rarity": "UR", "role": "attacker", "color": "#6e4a72", "s": ["ノクターンの終撃", "星鍵の全力"]},
  {"id": "michiru_sky", "person": "michiru", "title": "寄り道のガイドブック", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["寄り道の合図", "車窓の応援"]},
  {"id": "michiru_star", "person": "michiru", "title": "星座めぐり夜行便", "rarity": "UR", "role": "support", "color": "#3d5a78", "s": ["夜行の守護", "星座の士気"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH16=Object.freeze({
  "mahiru_sky": {"skills": ["combo", "single"], "passive": ["attack", "窓際席の常連"]},
  "mahiru_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "灯る知識"]},
  "airi_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "ご褒美の香り"]},
  "airi_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "星屑シロップの加護"]},
  "shieru_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "歌声の余韻"]},
  "shieru_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "ボーカルの加護"]},
  "tsumugi_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "画家の観察眼"]},
  "tsumugi_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "キャンバスの灯"]},
  "mirei_sky": {"skills": ["combo", "single"], "passive": ["attack", "配達の脚力"]},
  "mirei_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "橋の残光"]},
  "ui_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "看板娘の笑顔"]},
  "ui_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "白玉の加護"]},
  "miharu_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "秘書の段取り"]},
  "miharu_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "市庁舎の加護"]},
  "konatsu_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "中の人の笑顔"]},
  "konatsu_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "開演ベルの灯"]},
  "rinka_sky": {"skills": ["combo", "single"], "passive": ["attack", "講師の集中"]},
  "rinka_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "鍵盤の残響"]},
  "michiru_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "ガイドの笑顔"]},
  "michiru_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "夜行便の加護"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH16=Object.freeze({
  "mahiru_sky": {"scene": "assets/UNIT_ART/mahiru_sky.webp?v=20261215-ssrur-batch16"},
  "mahiru_star": {"scene": "assets/UNIT_ART/mahiru_star.webp?v=20261215-ssrur-batch16"},
  "airi_sky": {"scene": "assets/UNIT_ART/airi_sky.webp?v=20261215-ssrur-batch16"},
  "airi_star": {"scene": "assets/UNIT_ART/airi_star.webp?v=20261215-ssrur-batch16"},
  "shieru_sky": {"scene": "assets/UNIT_ART/shieru_sky.webp?v=20261215-ssrur-batch16"},
  "shieru_star": {"scene": "assets/UNIT_ART/shieru_star.webp?v=20261215-ssrur-batch16"},
  "tsumugi_sky": {"scene": "assets/UNIT_ART/tsumugi_sky.webp?v=20261215-ssrur-batch16"},
  "tsumugi_star": {"scene": "assets/UNIT_ART/tsumugi_star.webp?v=20261215-ssrur-batch16"},
  "mirei_sky": {"scene": "assets/UNIT_ART/mirei_sky.webp?v=20261215-ssrur-batch16"},
  "mirei_star": {"scene": "assets/UNIT_ART/mirei_star.webp?v=20261215-ssrur-batch16"},
  "ui_sky": {"scene": "assets/UNIT_ART/ui_sky.webp?v=20261215-ssrur-batch16"},
  "ui_star": {"scene": "assets/UNIT_ART/ui_star.webp?v=20261215-ssrur-batch16"},
  "miharu_sky": {"scene": "assets/UNIT_ART/miharu_sky.webp?v=20261215-ssrur-batch16"},
  "miharu_star": {"scene": "assets/UNIT_ART/miharu_star.webp?v=20261215-ssrur-batch16"},
  "konatsu_sky": {"scene": "assets/UNIT_ART/konatsu_sky.webp?v=20261215-ssrur-batch16"},
  "konatsu_star": {"scene": "assets/UNIT_ART/konatsu_star.webp?v=20261215-ssrur-batch16"},
  "rinka_sky": {"scene": "assets/UNIT_ART/rinka_sky.webp?v=20261215-ssrur-batch16"},
  "rinka_star": {"scene": "assets/UNIT_ART/rinka_star.webp?v=20261215-ssrur-batch16"},
  "michiru_sky": {"scene": "assets/UNIT_ART/michiru_sky.webp?v=20261215-ssrur-batch16"},
  "michiru_star": {"scene": "assets/UNIT_ART/michiru_star.webp?v=20261215-ssrur-batch16"}
});
/* per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "mahiru_sky": "assets/ART_V2/unit_icons/mahiru_sky.webp?v=20261215-unit-icons16",
    "mahiru_star": "assets/ART_V2/unit_icons/mahiru_star.webp?v=20261215-unit-icons16",
    "airi_sky": "assets/ART_V2/unit_icons/airi_sky.webp?v=20261215-unit-icons16",
    "airi_star": "assets/ART_V2/unit_icons/airi_star.webp?v=20261215-unit-icons16",
    "shieru_sky": "assets/ART_V2/unit_icons/shieru_sky.webp?v=20261215-unit-icons16",
    "shieru_star": "assets/ART_V2/unit_icons/shieru_star.webp?v=20261215-unit-icons16",
    "tsumugi_sky": "assets/ART_V2/unit_icons/tsumugi_sky.webp?v=20261215-unit-icons16",
    "tsumugi_star": "assets/ART_V2/unit_icons/tsumugi_star.webp?v=20261215-unit-icons16",
    "mirei_sky": "assets/ART_V2/unit_icons/mirei_sky.webp?v=20261215-unit-icons16",
    "mirei_star": "assets/ART_V2/unit_icons/mirei_star.webp?v=20261215-unit-icons16",
    "ui_sky": "assets/ART_V2/unit_icons/ui_sky.webp?v=20261215-unit-icons16",
    "ui_star": "assets/ART_V2/unit_icons/ui_star.webp?v=20261215-unit-icons16",
    "miharu_sky": "assets/ART_V2/unit_icons/miharu_sky.webp?v=20261215-unit-icons16",
    "miharu_star": "assets/ART_V2/unit_icons/miharu_star.webp?v=20261215-unit-icons16",
    "konatsu_sky": "assets/ART_V2/unit_icons/konatsu_sky.webp?v=20261215-unit-icons16",
    "konatsu_star": "assets/ART_V2/unit_icons/konatsu_star.webp?v=20261215-unit-icons16",
    "rinka_sky": "assets/ART_V2/unit_icons/rinka_sky.webp?v=20261215-unit-icons16",
    "rinka_star": "assets/ART_V2/unit_icons/rinka_star.webp?v=20261215-unit-icons16",
    "michiru_sky": "assets/ART_V2/unit_icons/michiru_sky.webp?v=20261215-unit-icons16",
    "michiru_star": "assets/ART_V2/unit_icons/michiru_star.webp?v=20261215-unit-icons16"
  });
}
