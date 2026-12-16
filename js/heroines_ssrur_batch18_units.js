/* SSR/UR costumes batch 18 (ramu, noi, sumika, reika, hono, nodoka, aki, shigure, mashiro, yura).
   Registered 2026-12-17. Titles by Claude proposals (PROPOSALS.md groups 3-4), verbatim.
   Roles follow each person's REGISTERED role (the R units in heroines_v0690.js /
   heroines_v0692.js / heroines_v0750.js and the SR units in
   heroines_sr_batch10_units.js / heroines_sr_batch11_units.js agree for all ten).
   PROPOSALS.md lists different roles for 5 of the 10 (sumika healer, hono healer,
   nodoka support, aki tank, mashiro attacker); the registered data wins, per the
   batch 13/14/15/16/17 precedent.
   Skill/design patterns follow the established role x rarity pattern verified
   across batches 13-17 (attacker SSR combo+single / UR finisher+aoe, passive attack;
   support SSR attack_up+ct / UR shield_all+attack_up, passives team_start_atk / start_shield;
   healer SSR heal_one+attack_up / UR heal_all+shield_all, passive heal;
   tank SSR defense_up+shield_one / UR shield_all+heal_all, passives guard / start_shield).
   Colors: SSR uses the SR unit's color (the role-standard color; decided by the
   user on 2026-12-16 after the display-only nature of lamp colors was explained);
   UR uses the deepened shade of the same hue (same mapping as batches 15/16/17
   for these four base colors). For 8 of the 10 (all except ramu and noi) the R
   unit carries a different individual color, recorded in ssrur_batch18_draft.json
   (r_color); the SR color wins.
   All 20 new unit IDs were mechanically checked against every unit ID in the
   current main tree (exact quoted-string search over all 214 js files of the
   PR #315-era main snapshot plus the batch 17 registration files): no collisions.
   Note: a raw substring search also matches "misaki_sky"/"misaki_star",
   "saki_sky"/"saki_star", "tamaki_sky"/"tamaki_star" and
   "tsubaki_sky"/"tsubaki_star" (different persons) - those are not collisions
   with "aki_sky"/"aki_star".
   Preserve original R units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH18_UNIT_IDS=Object.freeze(["ramu_sky", "ramu_star", "noi_sky", "noi_star", "sumika_sky", "sumika_star", "reika_sky", "reika_star", "hono_sky", "hono_star", "nodoka_sky", "nodoka_star", "aki_sky", "aki_star", "shigure_sky", "shigure_star", "mashiro_sky", "mashiro_star", "yura_sky", "yura_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH18=Object.freeze([
  {"id": "ramu_sky", "person": "ramu", "title": "黒とピンクの日曜日", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["黒ピンクの連打", "日曜の一撃"]},
  {"id": "ramu_star", "person": "ramu", "title": "リボンの星", "rarity": "UR", "role": "attacker", "color": "#6e4a72", "s": ["リボンの終撃", "星結びの全力"]},
  {"id": "noi_sky", "person": "noi", "title": "音のない日曜日", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["静寂の合図", "音のない応援"]},
  {"id": "noi_star", "person": "noi", "title": "低音の星", "rarity": "UR", "role": "support", "color": "#3d5a78", "s": ["低音の守護", "星の士気"]},
  {"id": "sumika_sky", "person": "sumika", "title": "紫のチェックの日", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["紫チェックの合図", "仕立ての応援"]},
  {"id": "sumika_star", "person": "sumika", "title": "紫の小さな星", "rarity": "UR", "role": "support", "color": "#3d5a78", "s": ["小さな星の守護", "紫の士気"]},
  {"id": "reika_sky", "person": "reika", "title": "記録のない日", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["記録係の手当て", "資料の鼓舞"]},
  {"id": "reika_star", "person": "reika", "title": "青い紙の星", "rarity": "UR", "role": "healer", "color": "#7d5540", "s": ["青い紙の全回復", "記録の守護"]},
  {"id": "hono_sky", "person": "hono", "title": "笑顔の裏側", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["笑顔の守り", "裏側の盾"]},
  {"id": "hono_star", "person": "hono", "title": "金のカップの星", "rarity": "UR", "role": "tank", "color": "#4f7057", "s": ["金のカップの全面守護", "星の回復"]},
  {"id": "nodoka_sky", "person": "nodoka", "title": "針のない日", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["針休めの手当て", "小花の鼓舞"]},
  {"id": "nodoka_star", "person": "nodoka", "title": "青い小花の星", "rarity": "UR", "role": "healer", "color": "#7d5540", "s": ["青い小花の全回復", "星の守護"]},
  {"id": "aki_sky", "person": "aki", "title": "坂道ノンストップ", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["坂道の連打", "ノンストップの一撃"]},
  {"id": "aki_star", "person": "aki", "title": "琥珀の一歩", "rarity": "UR", "role": "attacker", "color": "#6e4a72", "s": ["琥珀の終撃", "一歩の全力"]},
  {"id": "shigure_sky", "person": "shigure", "title": "客席側の日曜日", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["客席の合図", "日曜の応援"]},
  {"id": "shigure_star", "person": "shigure", "title": "藍の幕間", "rarity": "UR", "role": "support", "color": "#3d5a78", "s": ["藍の守護", "幕間の士気"]},
  {"id": "mashiro_sky", "person": "mashiro", "title": "まっしろ休日計画", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["まっしろの守り", "休日計画の盾"]},
  {"id": "mashiro_star", "person": "mashiro", "title": "溶けない白", "rarity": "UR", "role": "tank", "color": "#4f7057", "s": ["溶けない全面守護", "白の回復"]},
  {"id": "yura_sky", "person": "yura", "title": "潮見表どおりのお昼寝", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["お昼寝の手当て", "潮見表の鼓舞"]},
  {"id": "yura_star", "person": "yura", "title": "満ちる灯", "rarity": "UR", "role": "healer", "color": "#7d5540", "s": ["満ちる灯の全回復", "潮の守護"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH18=Object.freeze({
  "ramu_sky": {"skills": ["combo", "single"], "passive": ["attack", "ゴスの目利き"]},
  "ramu_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "リボンの残光"]},
  "noi_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "DJの選曲"]},
  "noi_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "クラブの灯"]},
  "sumika_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "コーディネートの目"]},
  "sumika_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "夜想の加護"]},
  "reika_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "紙の記憶"]},
  "reika_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "資料館の加護"]},
  "hono_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "アウトドアの目利き"]},
  "hono_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "キャンプの灯"]},
  "nodoka_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "刺しゅうの約束"]},
  "nodoka_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "糸ぐるまの加護"]},
  "aki_sky": {"skills": ["combo", "single"], "passive": ["attack", "ダンサーの足さばき"]},
  "aki_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "琥珀の残光"]},
  "shigure_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "照明の目"]},
  "shigure_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "鳴海座の加護"]},
  "mashiro_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "店長の目利き"]},
  "mashiro_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "クレープ屋の灯"]},
  "yura_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "若女将の心配り"]},
  "yura_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "浜木綿荘の加護"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH18=Object.freeze({
  "ramu_sky": {"scene": "assets/UNIT_ART/ramu_sky.webp?v=20261216-ssrur-batch18"},
  "ramu_star": {"scene": "assets/UNIT_ART/ramu_star.webp?v=20261216-ssrur-batch18"},
  "noi_sky": {"scene": "assets/UNIT_ART/noi_sky.webp?v=20261216-ssrur-batch18"},
  "noi_star": {"scene": "assets/UNIT_ART/noi_star.webp?v=20261216-ssrur-batch18"},
  "sumika_sky": {"scene": "assets/UNIT_ART/sumika_sky.webp?v=20261216-ssrur-batch18"},
  "sumika_star": {"scene": "assets/UNIT_ART/sumika_star.webp?v=20261216-ssrur-batch18"},
  "reika_sky": {"scene": "assets/UNIT_ART/reika_sky.webp?v=20261216-ssrur-batch18"},
  "reika_star": {"scene": "assets/UNIT_ART/reika_star.webp?v=20261216-ssrur-batch18"},
  "hono_sky": {"scene": "assets/UNIT_ART/hono_sky.webp?v=20261216-ssrur-batch18"},
  "hono_star": {"scene": "assets/UNIT_ART/hono_star.webp?v=20261216-ssrur-batch18"},
  "nodoka_sky": {"scene": "assets/UNIT_ART/nodoka_sky.webp?v=20261216-ssrur-batch18"},
  "nodoka_star": {"scene": "assets/UNIT_ART/nodoka_star.webp?v=20261216-ssrur-batch18"},
  "aki_sky": {"scene": "assets/UNIT_ART/aki_sky.webp?v=20261216-ssrur-batch18"},
  "aki_star": {"scene": "assets/UNIT_ART/aki_star.webp?v=20261216-ssrur-batch18"},
  "shigure_sky": {"scene": "assets/UNIT_ART/shigure_sky.webp?v=20261216-ssrur-batch18"},
  "shigure_star": {"scene": "assets/UNIT_ART/shigure_star.webp?v=20261216-ssrur-batch18"},
  "mashiro_sky": {"scene": "assets/UNIT_ART/mashiro_sky.webp?v=20261216-ssrur-batch18"},
  "mashiro_star": {"scene": "assets/UNIT_ART/mashiro_star.webp?v=20261216-ssrur-batch18"},
  "yura_sky": {"scene": "assets/UNIT_ART/yura_sky.webp?v=20261216-ssrur-batch18"},
  "yura_star": {"scene": "assets/UNIT_ART/yura_star.webp?v=20261216-ssrur-batch18"}
});
/* per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "ramu_sky": "assets/ART_V2/unit_icons/ramu_sky.webp?v=20261216-unit-icons18",
    "ramu_star": "assets/ART_V2/unit_icons/ramu_star.webp?v=20261216-unit-icons18",
    "noi_sky": "assets/ART_V2/unit_icons/noi_sky.webp?v=20261216-unit-icons18",
    "noi_star": "assets/ART_V2/unit_icons/noi_star.webp?v=20261216-unit-icons18",
    "sumika_sky": "assets/ART_V2/unit_icons/sumika_sky.webp?v=20261216-unit-icons18",
    "sumika_star": "assets/ART_V2/unit_icons/sumika_star.webp?v=20261216-unit-icons18",
    "reika_sky": "assets/ART_V2/unit_icons/reika_sky.webp?v=20261216-unit-icons18",
    "reika_star": "assets/ART_V2/unit_icons/reika_star.webp?v=20261216-unit-icons18",
    "hono_sky": "assets/ART_V2/unit_icons/hono_sky.webp?v=20261216-unit-icons18",
    "hono_star": "assets/ART_V2/unit_icons/hono_star.webp?v=20261216-unit-icons18",
    "nodoka_sky": "assets/ART_V2/unit_icons/nodoka_sky.webp?v=20261216-unit-icons18",
    "nodoka_star": "assets/ART_V2/unit_icons/nodoka_star.webp?v=20261216-unit-icons18",
    "aki_sky": "assets/ART_V2/unit_icons/aki_sky.webp?v=20261216-unit-icons18",
    "aki_star": "assets/ART_V2/unit_icons/aki_star.webp?v=20261216-unit-icons18",
    "shigure_sky": "assets/ART_V2/unit_icons/shigure_sky.webp?v=20261216-unit-icons18",
    "shigure_star": "assets/ART_V2/unit_icons/shigure_star.webp?v=20261216-unit-icons18",
    "mashiro_sky": "assets/ART_V2/unit_icons/mashiro_sky.webp?v=20261216-unit-icons18",
    "mashiro_star": "assets/ART_V2/unit_icons/mashiro_star.webp?v=20261216-unit-icons18",
    "yura_sky": "assets/ART_V2/unit_icons/yura_sky.webp?v=20261216-unit-icons18",
    "yura_star": "assets/ART_V2/unit_icons/yura_star.webp?v=20261216-unit-icons18"
  });
}
