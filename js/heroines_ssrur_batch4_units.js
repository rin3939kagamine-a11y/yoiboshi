/* 2026-12-04: SSR/UR costumes batch 4 (raimu, yuria, leona, mimi). Card-art concepts by Claude, approved by the user. Preserve original R/SR units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH4_UNIT_IDS=Object.freeze(["raimu_sky","raimu_star","yuria_sky","yuria_star","leona_sky","leona_star","mimi_sky","mimi_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH4=Object.freeze([
  {"id": "raimu_sky", "person": "raimu", "title": "夜明けの音を集めに", "rarity": "SSR", "role": "attacker", "color": "#c9a0d8", "s": ["波音のサンプリング", "朝録りの一撃"]},
  {"id": "raimu_star", "person": "raimu", "title": "波形の向こうで、きみを呼ぶ", "rarity": "UR", "role": "attacker", "color": "#e3b8f0", "s": ["波形オーバードライブ", "初ステージの響き"]},
  {"id": "yuria_sky", "person": "yuria", "title": "休日はセロファン越しに", "rarity": "SSR", "role": "support", "color": "#93b8d4", "s": ["色温度の調律", "休日の灯り"]},
  {"id": "yuria_star", "person": "yuria", "title": "今夜だけは、光の真ん中に", "rarity": "UR", "role": "support", "color": "#c4dcf2", "s": ["真ん中のスポット", "偏光の加護"]},
  {"id": "leona_sky", "person": "leona", "title": "買い出しついでの一輪", "rarity": "SSR", "role": "healer", "color": "#d9a184", "s": ["一輪の手当て", "寄り道の癒やし"]},
  {"id": "leona_star", "person": "leona", "title": "ラストダンスは、あなたと", "rarity": "UR", "role": "healer", "color": "#f0b49a", "s": ["ラストダンスの誘い", "月夜の回復"]},
  {"id": "mimi_sky", "person": "mimi", "title": "いちばん乗りの朝練", "rarity": "SSR", "role": "tank", "color": "#a5c7ae", "s": ["朝練の構え", "ふたり分の用意"]},
  {"id": "mimi_star", "person": "mimi", "title": "満月の盾、きみの前に", "rarity": "UR", "role": "tank", "color": "#c2dfc9", "s": ["満月の盾", "守り手の一撃"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH4=Object.freeze({
  "raimu_sky": {"skills": ["single", "combo"], "passive": ["attack", "いい音への耳"]},
  "raimu_star": {"skills": ["finisher", "single"], "passive": ["attack", "緊張をほどく音"]},
  "yuria_sky": {"skills": ["attack_up", "heal_one"], "passive": ["team_start_atk", "好きな色のこだわり"]},
  "yuria_star": {"skills": ["shield_all", "ct"], "passive": ["start_shield", "照らす側の誇り"]},
  "leona_sky": {"skills": ["heal_one", "heal_all"], "passive": ["heal", "現実派の優しさ"]},
  "leona_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "包みこむ笑み"]},
  "mimi_sky": {"skills": ["defense_up", "taunt"], "passive": ["guard", "いちばん乗りの責任感"]},
  "mimi_star": {"skills": ["single", "combo"], "passive": ["finish", "後ろは任せて"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH4=Object.freeze({
  "raimu_sky": {"scene": "assets/UNIT_ART/raimu_sky.webp?v=20261204-ssrur-batch4"},
  "raimu_star": {"scene": "assets/UNIT_ART/raimu_star.webp?v=20261204-ssrur-batch4"},
  "yuria_sky": {"scene": "assets/UNIT_ART/yuria_sky.webp?v=20261204-ssrur-batch4"},
  "yuria_star": {"scene": "assets/UNIT_ART/yuria_star.webp?v=20261204-ssrur-batch4"},
  "leona_sky": {"scene": "assets/UNIT_ART/leona_sky.webp?v=20261204-ssrur-batch4"},
  "leona_star": {"scene": "assets/UNIT_ART/leona_star.webp?v=20261204-ssrur-batch4"},
  "mimi_sky": {"scene": "assets/UNIT_ART/mimi_sky.webp?v=20261204-ssrur-batch4"},
  "mimi_star": {"scene": "assets/UNIT_ART/mimi_star.webp?v=20261204-ssrur-batch4"}
});
/* 2026-12-04: per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "raimu_sky": "assets/ART_V2/unit_icons/raimu_sky.webp?v=20261204-unit-icons4",
    "raimu_star": "assets/ART_V2/unit_icons/raimu_star.webp?v=20261204-unit-icons4",
    "yuria_sky": "assets/ART_V2/unit_icons/yuria_sky.webp?v=20261204-unit-icons4",
    "yuria_star": "assets/ART_V2/unit_icons/yuria_star.webp?v=20261204-unit-icons4",
    "leona_sky": "assets/ART_V2/unit_icons/leona_sky.webp?v=20261204-unit-icons4",
    "leona_star": "assets/ART_V2/unit_icons/leona_star.webp?v=20261204-unit-icons4",
    "mimi_sky": "assets/ART_V2/unit_icons/mimi_sky.webp?v=20261204-unit-icons4",
    "mimi_star": "assets/ART_V2/unit_icons/mimi_star.webp?v=20261204-unit-icons4"
  });
}
