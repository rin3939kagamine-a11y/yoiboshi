/* 2026-12-04: SSR/UR costumes batch 5 (tia, kanon, mikoto, sakura). Card-art concepts by Claude, approved by the user. Preserve original R/SR units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH5_UNIT_IDS=Object.freeze(["tia_sky","tia_star","kanon_sky","kanon_star","mikoto_sky","mikoto_star","sakura_sky","sakura_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH5=Object.freeze([
  {"id": "tia_sky", "person": "tia", "title": "日付順に、きれいに並べて", "rarity": "SSR", "role": "attacker", "color": "#b98fc0", "s": ["プリ帳の整理術", "日付順の一撃"]},
  {"id": "tia_star", "person": "tia", "title": "その笑顔、永久保存", "rarity": "UR", "role": "attacker", "color": "#dcb0e8", "s": ["永久保存の瞬き", "最高の一枚"]},
  {"id": "kanon_sky", "person": "kanon", "title": "あなたの顔に書いてある", "rarity": "SSR", "role": "support", "color": "#7fa3c0", "s": ["観察日記", "顔に書いてある"]},
  {"id": "kanon_star", "person": "kanon", "title": "ようこそ、穴の底の夜会へ", "rarity": "UR", "role": "support", "color": "#b3cfe4", "s": ["穴の底の夜会", "嘘をつかない表情"]},
  {"id": "mikoto_sky", "person": "mikoto", "title": "いちばんいいのは、わたしのもの", "rarity": "SSR", "role": "healer", "color": "#cfa08c", "s": ["朝五時の目利き", "勝ち取った木箱"]},
  {"id": "mikoto_star", "person": "mikoto", "title": "勝利の一杯、搾りたて", "rarity": "UR", "role": "healer", "color": "#f2c4a8", "s": ["勝利の一杯", "果実のはじける星"]},
  {"id": "sakura_sky", "person": "sakura", "title": "桜色のひらめき", "rarity": "SSR", "role": "tank", "color": "#9cc2a5", "s": ["桜色のひらめき", "寄り道の守り"]},
  {"id": "sakura_star", "person": "sakura", "title": "夜桜は、眠りを見守る", "rarity": "UR", "role": "tank", "color": "#c6e3cd", "s": ["夜桜のランタン", "眠りを見守る灯"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH5=Object.freeze({
  "tia_sky": {"skills": ["combo", "single"], "passive": ["attack", "几帳面な段取り"]},
  "tia_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "一瞬を逃さない目"]},
  "kanon_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "人を見る目"]},
  "kanon_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "見透かす微笑み"]},
  "mikoto_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "負けず嫌いの手際"]},
  "mikoto_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "みんなに配る一杯"]},
  "sakura_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "自由な発想"]},
  "sakura_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "見守る優しさ"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH5=Object.freeze({
  "tia_sky": {"scene": "assets/UNIT_ART/tia_sky.webp?v=20261204-ssrur-batch5"},
  "tia_star": {"scene": "assets/UNIT_ART/tia_star.webp?v=20261204-ssrur-batch5"},
  "kanon_sky": {"scene": "assets/UNIT_ART/kanon_sky.webp?v=20261204-ssrur-batch5"},
  "kanon_star": {"scene": "assets/UNIT_ART/kanon_star.webp?v=20261204-ssrur-batch5"},
  "mikoto_sky": {"scene": "assets/UNIT_ART/mikoto_sky.webp?v=20261204-ssrur-batch5"},
  "mikoto_star": {"scene": "assets/UNIT_ART/mikoto_star.webp?v=20261204-ssrur-batch5"},
  "sakura_sky": {"scene": "assets/UNIT_ART/sakura_sky.webp?v=20261204-ssrur-batch5"},
  "sakura_star": {"scene": "assets/UNIT_ART/sakura_star.webp?v=20261204-ssrur-batch5"}
});
/* 2026-12-04: per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "tia_sky": "assets/ART_V2/unit_icons/tia_sky.webp?v=20261204-unit-icons5",
    "tia_star": "assets/ART_V2/unit_icons/tia_star.webp?v=20261204-unit-icons5",
    "kanon_sky": "assets/ART_V2/unit_icons/kanon_sky.webp?v=20261204-unit-icons5",
    "kanon_star": "assets/ART_V2/unit_icons/kanon_star.webp?v=20261204-unit-icons5",
    "mikoto_sky": "assets/ART_V2/unit_icons/mikoto_sky.webp?v=20261204-unit-icons5",
    "mikoto_star": "assets/ART_V2/unit_icons/mikoto_star.webp?v=20261204-unit-icons5",
    "sakura_sky": "assets/ART_V2/unit_icons/sakura_sky.webp?v=20261204-unit-icons5",
    "sakura_star": "assets/ART_V2/unit_icons/sakura_star.webp?v=20261204-unit-icons5"
  });
}
