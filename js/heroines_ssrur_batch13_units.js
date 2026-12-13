/* 2026-12-13: SSR/UR costumes batch 13 (kazusa, maya, nana, roze). Card-art concepts by Claude, approved by the user 2026-12-13. Skill/design patterns verified against batch 12 same-role units at registration. Preserve original R/SR units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH13_UNIT_IDS=Object.freeze(["kazusa_sky", "kazusa_star", "maya_sky", "maya_star", "nana_sky", "nana_star", "roze_sky", "roze_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH13=Object.freeze([
  {"id": "kazusa_sky", "person": "kazusa", "title": "地図にない休日", "rarity": "SSR", "role": "support", "color": "#b5893c", "s": ["路地の案内板", "手描きマップ"]},
  {"id": "kazusa_star", "person": "kazusa", "title": "星図をひらく案内人", "rarity": "UR", "role": "support", "color": "#3f4a7a", "s": ["星図の矢印", "地図にない道"]},
  {"id": "maya_sky", "person": "maya", "title": "日曜日のコップ一杯", "rarity": "SSR", "role": "attacker", "color": "#7ab8c9", "s": ["朝のひと息", "整える水"]},
  {"id": "maya_star", "person": "maya", "title": "満ちる水灯", "rarity": "UR", "role": "attacker", "color": "#4a7ab8", "s": ["水灯の回し蹴り", "星になるしずく"]},
  {"id": "nana_sky", "person": "nana", "title": "余白のラクガキ", "rarity": "SSR", "role": "healer", "color": "#c98ab0", "s": ["余白の星", "色ペンの落書き"]},
  {"id": "nana_star", "person": "nana", "title": "星を描く夜のノート", "rarity": "UR", "role": "healer", "color": "#5a4a9e", "s": ["星座になる線", "光の落書き"]},
  {"id": "roze_sky", "person": "roze", "title": "支配人のお休み", "rarity": "SSR", "role": "tank", "color": "#c97a8a", "s": ["焼きたての香り", "差し入れの心"]},
  {"id": "roze_star", "person": "roze", "title": "薔薇灯の夜会", "rarity": "UR", "role": "tank", "color": "#8a2a3a", "s": ["薔薇灯の盾", "夜会の守り"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH13=Object.freeze({
  "kazusa_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "路地の勘"]},
  "kazusa_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "星図の導き"]},
  "maya_sky": {"skills": ["combo", "single"], "passive": ["attack", "休日の回復力"]},
  "maya_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "満ちる水の勢い"]},
  "nana_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "余白のやさしさ"]},
  "nana_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "星を描く手"]},
  "roze_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "支配人の気配り"]},
  "roze_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "薔薇灯の加護"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH13=Object.freeze({
  "kazusa_sky": {"scene": "assets/UNIT_ART/kazusa_sky.webp?v=20261213-ssrur-batch13"},
  "kazusa_star": {"scene": "assets/UNIT_ART/kazusa_star.webp?v=20261213-ssrur-batch13"},
  "maya_sky": {"scene": "assets/UNIT_ART/maya_sky.webp?v=20261213-ssrur-batch13"},
  "maya_star": {"scene": "assets/UNIT_ART/maya_star.webp?v=20261213-ssrur-batch13"},
  "nana_sky": {"scene": "assets/UNIT_ART/nana_sky.webp?v=20261213-ssrur-batch13"},
  "nana_star": {"scene": "assets/UNIT_ART/nana_star.webp?v=20261213-ssrur-batch13"},
  "roze_sky": {"scene": "assets/UNIT_ART/roze_sky.webp?v=20261213-ssrur-batch13"},
  "roze_star": {"scene": "assets/UNIT_ART/roze_star.webp?v=20261213-ssrur-batch13"}
});
/* per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "kazusa_sky": "assets/ART_V2/unit_icons/kazusa_sky.webp?v=20261213-unit-icons13",
    "kazusa_star": "assets/ART_V2/unit_icons/kazusa_star.webp?v=20261213-unit-icons13",
    "maya_sky": "assets/ART_V2/unit_icons/maya_sky.webp?v=20261213-unit-icons13",
    "maya_star": "assets/ART_V2/unit_icons/maya_star.webp?v=20261213-unit-icons13",
    "nana_sky": "assets/ART_V2/unit_icons/nana_sky.webp?v=20261213-unit-icons13",
    "nana_star": "assets/ART_V2/unit_icons/nana_star.webp?v=20261213-unit-icons13",
    "roze_sky": "assets/ART_V2/unit_icons/roze_sky.webp?v=20261213-unit-icons13",
    "roze_star": "assets/ART_V2/unit_icons/roze_star.webp?v=20261213-unit-icons13"
  });
}
