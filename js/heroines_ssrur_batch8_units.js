/* 2026-12-06: SSR/UR costumes batch 8 (mao, himeka, misaki, himari). Card-art concepts by Claude, approved by the user. Preserve original R/SR units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH8_UNIT_IDS=Object.freeze(["mao_sky","mao_star","himeka_sky","himeka_star","misaki_sky","misaki_star","himari_sky","himari_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH8=Object.freeze([
  {"id": "mao_sky", "person": "mao", "title": "日曜九時、ランドリーにて", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["折り目正しい休日", "振り向きざまの一手"]},
  {"id": "mao_star", "person": "mao", "title": "一線の灯（ルミエール）", "rarity": "UR", "role": "attacker", "color": "#8e4a63", "s": ["星灯の刃", "一線を守る構え"]},
  {"id": "himeka_sky", "person": "himeka", "title": "変装中、観察中", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["しーっ、の合図", "笑顔の観察メモ"]},
  {"id": "himeka_star", "person": "himeka", "title": "きみの顔が見えるステージ", "rarity": "UR", "role": "support", "color": "#b39ddb", "s": ["鈴の音の輪", "全員へのレスポンス"]},
  {"id": "misaki_sky", "person": "misaki", "title": "定休日の偵察", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["偵察の一口", "悔しさのメモ"]},
  {"id": "misaki_star", "person": "misaki", "title": "夜明けのひと皿", "rarity": "UR", "role": "healer", "color": "#e3cf9e", "s": ["光のスープ", "夜明けのひと皿"]},
  {"id": "himari_sky", "person": "himari", "title": "行き先は決めない日", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["いいの撮れた", "路地の最前線"]},
  {"id": "himari_star", "person": "himari", "title": "宵星市、まだ白紙のページ", "rarity": "UR", "role": "tank", "color": "#5b7fa6", "s": ["白紙の盾", "羽ペンの号外"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH8=Object.freeze({
  "mao_sky": {"skills": ["combo", "single"], "passive": ["attack", "几帳面な仕切り"]},
  "mao_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "店を守る覚悟"]},
  "himeka_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "観察眼"]},
  "himeka_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "顔の見える距離"]},
  "misaki_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "負けず嫌いの味見"]},
  "misaki_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "立ち上がらせる一皿"]},
  "himari_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "自由な取材魂"]},
  "himari_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "街を残す執念"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH8=Object.freeze({
  "mao_sky": {"scene": "assets/UNIT_ART/mao_sky.webp?v=20261206-ssrur-batch8"},
  "mao_star": {"scene": "assets/UNIT_ART/mao_star.webp?v=20261206-ssrur-batch8"},
  "himeka_sky": {"scene": "assets/UNIT_ART/himeka_sky.webp?v=20261206-ssrur-batch8"},
  "himeka_star": {"scene": "assets/UNIT_ART/himeka_star.webp?v=20261206-ssrur-batch8"},
  "misaki_sky": {"scene": "assets/UNIT_ART/misaki_sky.webp?v=20261206-ssrur-batch8"},
  "misaki_star": {"scene": "assets/UNIT_ART/misaki_star.webp?v=20261206-ssrur-batch8"},
  "himari_sky": {"scene": "assets/UNIT_ART/himari_sky.webp?v=20261206-ssrur-batch8"},
  "himari_star": {"scene": "assets/UNIT_ART/himari_star.webp?v=20261206-ssrur-batch8"}
});
/* 2026-12-06: per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "mao_sky": "assets/ART_V2/unit_icons/mao_sky.webp?v=20261206-unit-icons8",
    "mao_star": "assets/ART_V2/unit_icons/mao_star.webp?v=20261206-unit-icons8",
    "himeka_sky": "assets/ART_V2/unit_icons/himeka_sky.webp?v=20261206-unit-icons8",
    "himeka_star": "assets/ART_V2/unit_icons/himeka_star.webp?v=20261206-unit-icons8",
    "misaki_sky": "assets/ART_V2/unit_icons/misaki_sky.webp?v=20261206-unit-icons8",
    "misaki_star": "assets/ART_V2/unit_icons/misaki_star.webp?v=20261206-unit-icons8",
    "himari_sky": "assets/ART_V2/unit_icons/himari_sky.webp?v=20261206-unit-icons8",
    "himari_star": "assets/ART_V2/unit_icons/himari_star.webp?v=20261206-unit-icons8"
  });
}
