/* 2026-12-04: SSR/UR costumes batch 6 (subaru, mira, nozomi, tomoe). Card-art concepts by Claude, approved by the user. Preserve original R/SR units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH6_UNIT_IDS=Object.freeze(["subaru_sky","subaru_star","mira_sky","mira_star","nozomi_sky","nozomi_star","tomoe_sky","tomoe_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH6=Object.freeze([
  {"id": "subaru_sky", "person": "subaru", "title": "休日の処方箋はカモミール", "rarity": "SSR", "role": "attacker", "color": "#b98fc0", "s": ["ハーブの香り袋", "よく眠れる一服"]},
  {"id": "subaru_star", "person": "subaru", "title": "星の調剤師", "rarity": "UR", "role": "attacker", "color": "#dcb0e8", "s": ["星屑の調剤", "不調を弾く光"]},
  {"id": "mira_sky", "person": "mira", "title": "好きなものの前では、少しだけ早口", "rarity": "SSR", "role": "support", "color": "#7fa3c0", "s": ["骨董市の目利き", "夢中で語る声"]},
  {"id": "mira_star", "person": "mira", "title": "夜想曲を、あなたに", "rarity": "UR", "role": "support", "color": "#b3cfe4", "s": ["星夜のオルゴール", "五線譜の光"]},
  {"id": "nozomi_sky", "person": "nozomi", "title": "すっぴんで、朝の海へ", "rarity": "SSR", "role": "healer", "color": "#cfa08c", "s": ["朝ラン後の笑顔", "潮風のリズム"]},
  {"id": "nozomi_star", "person": "nozomi", "title": "あなたに、星のひと刷け", "rarity": "UR", "role": "healer", "color": "#f2c4a8", "s": ["星のひと刷け", "自分を好きになる光"]},
  {"id": "tomoe_sky", "person": "tomoe", "title": "焚き火のそばの、いちばん頼れるひと", "rarity": "SSR", "role": "tank", "color": "#9cc2a5", "s": ["焚き火の番", "温かいマグの守り"]},
  {"id": "tomoe_star", "person": "tomoe", "title": "みんなの居場所は、わたしが建てる", "rarity": "UR", "role": "tank", "color": "#c6e3cd", "s": ["星の大盾", "居場所を建てる槌"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH6=Object.freeze({
  "subaru_sky": {"skills": ["combo", "single"], "passive": ["attack", "細やかな気配り"]},
  "subaru_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "不調を見逃さない目"]},
  "mira_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "好きへの集中"]},
  "mira_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "分け合う音楽"]},
  "nozomi_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "こつこつ続ける努力"]},
  "nozomi_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "自信を灯す手つき"]},
  "tomoe_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "手際のよさ"]},
  "tomoe_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "居場所を守る心"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH6=Object.freeze({
  "subaru_sky": {"scene": "assets/UNIT_ART/subaru_sky.webp?v=20261204-ssrur-batch6"},
  "subaru_star": {"scene": "assets/UNIT_ART/subaru_star.webp?v=20261204-ssrur-batch6"},
  "mira_sky": {"scene": "assets/UNIT_ART/mira_sky.webp?v=20261204-ssrur-batch6"},
  "mira_star": {"scene": "assets/UNIT_ART/mira_star.webp?v=20261204-ssrur-batch6"},
  "nozomi_sky": {"scene": "assets/UNIT_ART/nozomi_sky.webp?v=20261204-ssrur-batch6"},
  "nozomi_star": {"scene": "assets/UNIT_ART/nozomi_star.webp?v=20261204-ssrur-batch6"},
  "tomoe_sky": {"scene": "assets/UNIT_ART/tomoe_sky.webp?v=20261204-ssrur-batch6"},
  "tomoe_star": {"scene": "assets/UNIT_ART/tomoe_star.webp?v=20261204-ssrur-batch6"}
});
/* 2026-12-04: per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "subaru_sky": "assets/ART_V2/unit_icons/subaru_sky.webp?v=20261204-unit-icons6",
    "subaru_star": "assets/ART_V2/unit_icons/subaru_star.webp?v=20261204-unit-icons6",
    "mira_sky": "assets/ART_V2/unit_icons/mira_sky.webp?v=20261204-unit-icons6",
    "mira_star": "assets/ART_V2/unit_icons/mira_star.webp?v=20261204-unit-icons6",
    "nozomi_sky": "assets/ART_V2/unit_icons/nozomi_sky.webp?v=20261204-unit-icons6",
    "nozomi_star": "assets/ART_V2/unit_icons/nozomi_star.webp?v=20261204-unit-icons6",
    "tomoe_sky": "assets/ART_V2/unit_icons/tomoe_sky.webp?v=20261204-unit-icons6",
    "tomoe_star": "assets/ART_V2/unit_icons/tomoe_star.webp?v=20261204-unit-icons6"
  });
}
