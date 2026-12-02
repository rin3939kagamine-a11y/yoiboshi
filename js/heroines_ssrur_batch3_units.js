/* 2026-12-02: SSR/UR costumes batch 3 (hinako, lira, nonoka, kohaku). Card-art concepts by Claude, approved by the user. Preserve original R/SR units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH3_UNIT_IDS=Object.freeze(["hinako_sky","hinako_star","lira_sky","lira_star","nonoka_sky","nonoka_star","kohaku_sky","kohaku_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH3=Object.freeze([
  {"id": "hinako_sky", "person": "hinako", "title": "あなたの分も、買ってきたよ", "rarity": "SSR", "role": "attacker", "color": "#f0c8a0", "s": ["ラテの追撃", "気配りの一杯"]},
  {"id": "hinako_star", "person": "hinako", "title": "一筋の星を注ぐ", "rarity": "UR", "role": "attacker", "color": "#ffd9a0", "s": ["星注ぎの一撃", "ロゼッタの星座"]},
  {"id": "lira_sky", "person": "lira", "title": "この盤だけは聞いてほしい", "rarity": "SSR", "role": "support", "color": "#a89ae8", "s": ["熱弁の采配", "レコードの響き"]},
  {"id": "lira_star", "person": "lira", "title": "グラスの向こうの紫晶", "rarity": "UR", "role": "support", "color": "#d9b8f0", "s": ["紫晶の加護", "静寂の号令"]},
  {"id": "nonoka_sky", "person": "nonoka", "title": "焼きたて、配達中!", "rarity": "SSR", "role": "healer", "color": "#f5d98a", "s": ["配達の手当て", "駆け足の癒やし"]},
  {"id": "nonoka_star", "person": "nonoka", "title": "黄金のパンを分け合う夜", "rarity": "UR", "role": "healer", "color": "#ffe9a8", "s": ["分け合う癒やし", "窯の加護"]},
  {"id": "kohaku_sky", "person": "kohaku", "title": "雨上がり、ちゃんと入って", "rarity": "SSR", "role": "tank", "color": "#9fb8a8", "s": ["傘の盾", "雨上がりの壁"]},
  {"id": "kohaku_star", "person": "kohaku", "title": "深煎りの灯台守", "rarity": "UR", "role": "tank", "color": "#e8b98a", "s": ["灯台の守り", "深煎りの一撃"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH3=Object.freeze({
  "hinako_sky": {"skills": ["single", "combo"], "passive": ["attack", "窓際の気配り"]},
  "hinako_star": {"skills": ["finisher", "single"], "passive": ["attack", "狙いを外さない集中"]},
  "lira_sky": {"skills": ["attack_up", "heal_one"], "passive": ["team_start_atk", "好きな話の熱"]},
  "lira_star": {"skills": ["shield_all", "ct"], "passive": ["start_shield", "グラスの静けさ"]},
  "nonoka_sky": {"skills": ["heal_one", "heal_all"], "passive": ["heal", "商店街の笑顔"]},
  "nonoka_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "黄金のぬくもり"]},
  "kohaku_sky": {"skills": ["defense_up", "taunt"], "passive": ["guard", "言われる前の手際"]},
  "kohaku_star": {"skills": ["single", "combo"], "passive": ["finish", "一歩も引かない"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH3=Object.freeze({
  "hinako_sky": {"scene": "assets/UNIT_ART/hinako_sky.webp?v=20261202-ssrur-batch3"},
  "hinako_star": {"scene": "assets/UNIT_ART/hinako_star.webp?v=20261202-ssrur-batch3"},
  "lira_sky": {"scene": "assets/UNIT_ART/lira_sky.webp?v=20261202-ssrur-batch3"},
  "lira_star": {"scene": "assets/UNIT_ART/lira_star.webp?v=20261202-ssrur-batch3"},
  "nonoka_sky": {"scene": "assets/UNIT_ART/nonoka_sky.webp?v=20261202-ssrur-batch3"},
  "nonoka_star": {"scene": "assets/UNIT_ART/nonoka_star.webp?v=20261202-ssrur-batch3"},
  "kohaku_sky": {"scene": "assets/UNIT_ART/kohaku_sky.webp?v=20261202-ssrur-batch3"},
  "kohaku_star": {"scene": "assets/UNIT_ART/kohaku_star.webp?v=20261202-ssrur-batch3"}
});
/* 2026-12-02: per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "hinako_sky": "assets/ART_V2/unit_icons/hinako_sky.webp?v=20261202-unit-icons3",
    "hinako_star": "assets/ART_V2/unit_icons/hinako_star.webp?v=20261202-unit-icons3",
    "lira_sky": "assets/ART_V2/unit_icons/lira_sky.webp?v=20261202-unit-icons3",
    "lira_star": "assets/ART_V2/unit_icons/lira_star.webp?v=20261202-unit-icons3",
    "nonoka_sky": "assets/ART_V2/unit_icons/nonoka_sky.webp?v=20261202-unit-icons3",
    "nonoka_star": "assets/ART_V2/unit_icons/nonoka_star.webp?v=20261202-unit-icons3",
    "kohaku_sky": "assets/ART_V2/unit_icons/kohaku_sky.webp?v=20261202-unit-icons3",
    "kohaku_star": "assets/ART_V2/unit_icons/kohaku_star.webp?v=20261202-unit-icons3"
  });
}
