/* SSR/UR costumes batch 19 (setsuna, emiri, yue, madoka, seri, hatsune, minto, nagomi, ribon, chiaki).
   Registered 2026-12-17. Titles by Claude proposals (PROPOSALS.md groups 4-5), verbatim.
   Roles follow each person's REGISTERED role (the R units in heroines_v0750.js /
   heroines_v0760.js / heroines_v0780.js and the SR units in
   heroines_sr_batch11_units.js / heroines_sr_batch12_units.js agree for all ten).
   PROPOSALS.md lists different roles for 7 of the 10 (setsuna healer, emiri support,
   hatsune tank, minto attacker, nagomi tank, ribon attacker, chiaki healer);
   the registered data wins, per the batch 13-18 precedent.
   Note: the person ID for 天羽ミント is "minto" (not "mint"), as registered.
   Skill/design patterns follow the established role x rarity pattern verified
   across batches 13-18 (attacker SSR combo+single / UR finisher+aoe, passive attack;
   support SSR attack_up+ct / UR shield_all+attack_up, passives team_start_atk / start_shield;
   healer SSR heal_one+attack_up / UR heal_all+shield_all, passive heal;
   tank SSR defense_up+shield_one / UR shield_all+heal_all, passives guard / start_shield).
   Colors: for all 10 the R unit carries an individual color while the SR unit
   carries the role-standard color. Per the rule the user approved for batch 18,
   SSR here uses the SR unit's color (role-standard); UR uses the deepened shade
   of the same hue (attacker #a87ca8->#6e4a72, support #668eaf->#3d5a78,
   healer #ba8b77->#7d5540, tank #82a68b->#4f7057). The R individual colors are
   recorded in ssrur_batch19_draft.json (r_color) and in PROPOSAL_CHECK.md.
   All 20 new unit IDs were mechanically checked against every unit ID in the
   current main tree (exact quoted-string search over all 211 js files of the
   current-main tree plus its index.html): no collisions. A looser substring scan
   also found no existing SSR/UR unit ID containing any of the 10 person IDs.
   Preserve original R units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH19_UNIT_IDS=Object.freeze(["setsuna_sky", "setsuna_star", "emiri_sky", "emiri_star", "yue_sky", "yue_star", "madoka_sky", "madoka_star", "seri_sky", "seri_star", "hatsune_sky", "hatsune_star", "minto_sky", "minto_star", "nagomi_sky", "nagomi_star", "ribon_sky", "ribon_star", "chiaki_sky", "chiaki_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH19=Object.freeze([
  {"id": "setsuna_sky", "person": "setsuna", "title": "懺悔係はお休みです", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["懺悔係の守り", "お休みの防壁"]},
  {"id": "setsuna_star", "person": "setsuna", "title": "色硝子の祈り", "rarity": "UR", "role": "tank", "color": "#4f7057", "s": ["色硝子の全面守護", "祈りの回復"]},
  {"id": "emiri_sky", "person": "emiri", "title": "ひとりカラオケ、本気モード", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["本気モードの連打", "ひとりカラオケの一撃"]},
  {"id": "emiri_star", "person": "emiri", "title": "薔薇色のアンコール", "rarity": "UR", "role": "attacker", "color": "#6e4a72", "s": ["薔薇色の終撃", "アンコールの全力"]},
  {"id": "yue_sky", "person": "yue", "title": "研究はお休み（のつもり）", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["研究休みの合図", "民俗調査の応援"]},
  {"id": "yue_star", "person": "yue", "title": "深紅の余白", "rarity": "UR", "role": "support", "color": "#3d5a78", "s": ["深紅の守護", "余白の士気"]},
  {"id": "madoka_sky", "person": "madoka", "title": "撮られる側の日", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["看板娘の連打", "撮られる側の一撃"]},
  {"id": "madoka_star", "person": "madoka", "title": "一射、橙の星", "rarity": "UR", "role": "attacker", "color": "#6e4a72", "s": ["橙の終撃", "一射の全力"]},
  {"id": "seri_sky", "person": "seri", "title": "試聴機の前で", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["ドラムの連打", "試聴機前の一撃"]},
  {"id": "seri_star", "person": "seri", "title": "紅の鼓動", "rarity": "UR", "role": "attacker", "color": "#6e4a72", "s": ["紅の終撃", "鼓動の全力"]},
  {"id": "hatsune_sky", "person": "hatsune", "title": "台所に立たない朝", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["大家さんの手当て", "朝の鼓舞"]},
  {"id": "hatsune_star", "person": "hatsune", "title": "飴色の灯をともす人", "rarity": "UR", "role": "healer", "color": "#7d5540", "s": ["飴色の全回復", "灯をともす守護"]},
  {"id": "minto_sky", "person": "minto", "title": "にゃんこの昼下がり", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["にゃんこの合図", "昼下がりの応援"]},
  {"id": "minto_star", "person": "minto", "title": "鈴の灯、桃色の夜", "rarity": "UR", "role": "support", "color": "#3d5a78", "s": ["鈴の守護", "桃色の士気"]},
  {"id": "nagomi_sky", "person": "nagomi", "title": "香りの休日", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["香りの手当て", "休日の鼓舞"]},
  {"id": "nagomi_star", "person": "nagomi", "title": "霧ほどける銀の灯", "rarity": "UR", "role": "healer", "color": "#7d5540", "s": ["銀の灯の全回復", "霧の守護"]},
  {"id": "ribon_sky", "person": "ribon", "title": "推し活デー！", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["推し活の合図", "応援のエール"]},
  {"id": "ribon_star", "person": "ribon", "title": "桃のペンライト、星の海へ", "rarity": "UR", "role": "support", "color": "#3d5a78", "s": ["ペンライトの守護", "星の海の士気"]},
  {"id": "chiaki_sky", "person": "chiaki", "title": "甘党のオフ", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["甘党の守り", "オフの防壁"]},
  {"id": "chiaki_star", "person": "chiaki", "title": "墨色の灯、守る誓い", "rarity": "UR", "role": "tank", "color": "#4f7057", "s": ["墨色の全面守護", "誓いの回復"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH19=Object.freeze({
  "setsuna_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "バーの目利き"]},
  "setsuna_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "LUNAの灯"]},
  "emiri_sky": {"skills": ["combo", "single"], "passive": ["attack", "店長の耳"]},
  "emiri_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "薔薇の残響"]},
  "yue_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "研究室の知恵"]},
  "yue_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "宵星大学の加護"]},
  "madoka_sky": {"skills": ["combo", "single"], "passive": ["attack", "射的の目利き"]},
  "madoka_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "まとやの残光"]},
  "seri_sky": {"skills": ["combo", "single"], "passive": ["attack", "ドラマーの耳"]},
  "seri_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "紅の残響"]},
  "hatsune_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "大家さんの心配り"]},
  "hatsune_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "ひなた荘の加護"]},
  "minto_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "猫カフェの目"]},
  "minto_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "こたつ猫の加護"]},
  "nagomi_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "調香師の感覚"]},
  "nagomi_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "Lienの加護"]},
  "ribon_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "推しを見る目"]},
  "ribon_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "ミルクリボンの加護"]},
  "chiaki_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "弁護士の目"]},
  "chiaki_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "法律事務所の灯"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH19=Object.freeze({
  "setsuna_sky": {"scene": "assets/UNIT_ART/setsuna_sky.webp?v=20261217-ssrur-batch19"},
  "setsuna_star": {"scene": "assets/UNIT_ART/setsuna_star.webp?v=20261217-ssrur-batch19"},
  "emiri_sky": {"scene": "assets/UNIT_ART/emiri_sky.webp?v=20261217-ssrur-batch19"},
  "emiri_star": {"scene": "assets/UNIT_ART/emiri_star.webp?v=20261217-ssrur-batch19"},
  "yue_sky": {"scene": "assets/UNIT_ART/yue_sky.webp?v=20261217-ssrur-batch19"},
  "yue_star": {"scene": "assets/UNIT_ART/yue_star.webp?v=20261217-ssrur-batch19"},
  "madoka_sky": {"scene": "assets/UNIT_ART/madoka_sky.webp?v=20261217-ssrur-batch19"},
  "madoka_star": {"scene": "assets/UNIT_ART/madoka_star.webp?v=20261217-ssrur-batch19"},
  "seri_sky": {"scene": "assets/UNIT_ART/seri_sky.webp?v=20261217-ssrur-batch19"},
  "seri_star": {"scene": "assets/UNIT_ART/seri_star.webp?v=20261217-ssrur-batch19"},
  "hatsune_sky": {"scene": "assets/UNIT_ART/hatsune_sky.webp?v=20261217-ssrur-batch19"},
  "hatsune_star": {"scene": "assets/UNIT_ART/hatsune_star.webp?v=20261217-ssrur-batch19"},
  "minto_sky": {"scene": "assets/UNIT_ART/minto_sky.webp?v=20261217-ssrur-batch19"},
  "minto_star": {"scene": "assets/UNIT_ART/minto_star.webp?v=20261217-ssrur-batch19"},
  "nagomi_sky": {"scene": "assets/UNIT_ART/nagomi_sky.webp?v=20261217-ssrur-batch19"},
  "nagomi_star": {"scene": "assets/UNIT_ART/nagomi_star.webp?v=20261217-ssrur-batch19"},
  "ribon_sky": {"scene": "assets/UNIT_ART/ribon_sky.webp?v=20261217-ssrur-batch19"},
  "ribon_star": {"scene": "assets/UNIT_ART/ribon_star.webp?v=20261217-ssrur-batch19"},
  "chiaki_sky": {"scene": "assets/UNIT_ART/chiaki_sky.webp?v=20261217-ssrur-batch19"},
  "chiaki_star": {"scene": "assets/UNIT_ART/chiaki_star.webp?v=20261217-ssrur-batch19"}
});
/* per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "setsuna_sky": "assets/ART_V2/unit_icons/setsuna_sky.webp?v=20261217-unit-icons19",
    "setsuna_star": "assets/ART_V2/unit_icons/setsuna_star.webp?v=20261217-unit-icons19",
    "emiri_sky": "assets/ART_V2/unit_icons/emiri_sky.webp?v=20261217-unit-icons19",
    "emiri_star": "assets/ART_V2/unit_icons/emiri_star.webp?v=20261217-unit-icons19",
    "yue_sky": "assets/ART_V2/unit_icons/yue_sky.webp?v=20261217-unit-icons19",
    "yue_star": "assets/ART_V2/unit_icons/yue_star.webp?v=20261217-unit-icons19",
    "madoka_sky": "assets/ART_V2/unit_icons/madoka_sky.webp?v=20261217-unit-icons19",
    "madoka_star": "assets/ART_V2/unit_icons/madoka_star.webp?v=20261217-unit-icons19",
    "seri_sky": "assets/ART_V2/unit_icons/seri_sky.webp?v=20261217-unit-icons19",
    "seri_star": "assets/ART_V2/unit_icons/seri_star.webp?v=20261217-unit-icons19",
    "hatsune_sky": "assets/ART_V2/unit_icons/hatsune_sky.webp?v=20261217-unit-icons19",
    "hatsune_star": "assets/ART_V2/unit_icons/hatsune_star.webp?v=20261217-unit-icons19",
    "minto_sky": "assets/ART_V2/unit_icons/minto_sky.webp?v=20261217-unit-icons19",
    "minto_star": "assets/ART_V2/unit_icons/minto_star.webp?v=20261217-unit-icons19",
    "nagomi_sky": "assets/ART_V2/unit_icons/nagomi_sky.webp?v=20261217-unit-icons19",
    "nagomi_star": "assets/ART_V2/unit_icons/nagomi_star.webp?v=20261217-unit-icons19",
    "ribon_sky": "assets/ART_V2/unit_icons/ribon_sky.webp?v=20261217-unit-icons19",
    "ribon_star": "assets/ART_V2/unit_icons/ribon_star.webp?v=20261217-unit-icons19",
    "chiaki_sky": "assets/ART_V2/unit_icons/chiaki_sky.webp?v=20261217-unit-icons19",
    "chiaki_star": "assets/ART_V2/unit_icons/chiaki_star.webp?v=20261217-unit-icons19"
  });
}
