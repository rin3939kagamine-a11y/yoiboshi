/* SSR/UR costumes batch 15 (manatsu, ren, chitose, mikan). Titles by Claude proposals (PROPOSALS.md group 1), production started 2026-12-14 under the user's "進めて".
   Titles are from the proposals verbatim. Roles follow each person's registered role in heroines_v0690.js / heroines_sr_batch7_units.js / heroines_sr_batch8_units.js (PROPOSALS.md lists different roles for manatsu/mikan; the registered data wins, per the batch13/14 precedent).
   Skill/design patterns were cross-checked at registration against batches 13-14 by role x rarity: all 8 matched the established pattern as drafted (attacker SSR combo+single/UR finisher+aoe, support SSR attack_up+ct/UR shield_all+attack_up, healer SSR heal_one+attack_up/UR heal_all+shield_all, tank SSR defense_up+shield_one/UR shield_all+heal_all; passives attack/team_start_atk/heal/guard for SSR and attack/start_shield/heal/start_shield for UR).
   Colors: SSR uses each person's registered lamp color; UR uses a deepened shade of the same hue.
   Preserve original R units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH15_UNIT_IDS=Object.freeze(["manatsu_sky", "manatsu_star", "ren_sky", "ren_star", "chitose_sky", "chitose_star", "mikan_sky", "mikan_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH15=Object.freeze([
  {"id": "manatsu_sky", "person": "manatsu", "title": "ラムネの夕涼み", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["ラムネの開栓", "夕涼みの突撃"]},
  {"id": "manatsu_star", "person": "manatsu", "title": "夕焼けの灯台娘", "rarity": "UR", "role": "attacker", "color": "#6e4a72", "s": ["灯台の灯し火", "夕焼けの全力"]},
  {"id": "ren_sky", "person": "ren", "title": "ベースを置いた午後", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["午後の静寂", "ケースの休息"]},
  {"id": "ren_star", "person": "ren", "title": "低音の星屑", "rarity": "UR", "role": "support", "color": "#3d5a78", "s": ["星屑の低音", "夜空のリズム"]},
  {"id": "chitose_sky", "person": "chitose", "title": "時計の針の休日", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["針の休日", "陽だまりの手当て"]},
  {"id": "chitose_star", "person": "chitose", "title": "星屑の歯車", "rarity": "UR", "role": "healer", "color": "#7d5540", "s": ["星屑の修復", "満ちる時計塔"]},
  {"id": "mikan_sky", "person": "mikan", "title": "オレンジの放課後", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["放課後の見送り", "夕日のガード"]},
  {"id": "mikan_star", "person": "mikan", "title": "オレンジの星屑ステージ", "rarity": "UR", "role": "tank", "color": "#4f7057", "s": ["星屑のフィナーレ", "ペンライトの守護"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH15=Object.freeze({
  "manatsu_sky": {"skills": ["combo", "single"], "passive": ["attack", "海の家の看板"]},
  "manatsu_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "岬の残光"]},
  "ren_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "休日の余韻"]},
  "ren_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "低音の加護"]},
  "chitose_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "職人の休息"]},
  "chitose_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "歯車の加護"]},
  "mikan_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "駅前の笑顔"]},
  "mikan_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "オレンジの灯"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH15=Object.freeze({
  "manatsu_sky": {"scene": "assets/UNIT_ART/manatsu_sky.webp?v=20261214-ssrur-batch15"},
  "manatsu_star": {"scene": "assets/UNIT_ART/manatsu_star.webp?v=20261214-ssrur-batch15"},
  "ren_sky": {"scene": "assets/UNIT_ART/ren_sky.webp?v=20261214-ssrur-batch15"},
  "ren_star": {"scene": "assets/UNIT_ART/ren_star.webp?v=20261214-ssrur-batch15"},
  "chitose_sky": {"scene": "assets/UNIT_ART/chitose_sky.webp?v=20261214-ssrur-batch15"},
  "chitose_star": {"scene": "assets/UNIT_ART/chitose_star.webp?v=20261214-ssrur-batch15"},
  "mikan_sky": {"scene": "assets/UNIT_ART/mikan_sky.webp?v=20261214-ssrur-batch15"},
  "mikan_star": {"scene": "assets/UNIT_ART/mikan_star.webp?v=20261214-ssrur-batch15"}
});
/* per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "manatsu_sky": "assets/ART_V2/unit_icons/manatsu_sky.webp?v=20261214-unit-icons15",
    "manatsu_star": "assets/ART_V2/unit_icons/manatsu_star.webp?v=20261214-unit-icons15",
    "ren_sky": "assets/ART_V2/unit_icons/ren_sky.webp?v=20261214-unit-icons15",
    "ren_star": "assets/ART_V2/unit_icons/ren_star.webp?v=20261214-unit-icons15",
    "chitose_sky": "assets/ART_V2/unit_icons/chitose_sky.webp?v=20261214-unit-icons15",
    "chitose_star": "assets/ART_V2/unit_icons/chitose_star.webp?v=20261214-unit-icons15",
    "mikan_sky": "assets/ART_V2/unit_icons/mikan_sky.webp?v=20261214-unit-icons15",
    "mikan_star": "assets/ART_V2/unit_icons/mikan_star.webp?v=20261214-unit-icons15"
  });
}
