/* 2026-12-01: SSR/UR costumes batch 2 (ruru, kei, rara, ryo). Preserve original R/SR units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH2_UNIT_IDS=Object.freeze(["ruru_sky","ruru_star","kei_sky","kei_star","rara_sky","rara_star","ryo_sky","ryo_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH2=Object.freeze([
  {"id": "ruru_sky", "person": "ruru", "title": "青空のドールティー", "rarity": "SSR", "role": "attacker", "color": "#a8d4f0", "s": ["旋回の舞踏", "レースエッジ"]},
  {"id": "ruru_star", "person": "ruru", "title": "星屑のドールハウス", "rarity": "UR", "role": "attacker", "color": "#f7c98a", "s": ["星屑の秘儀", "ドールハウスの裁き"]},
  {"id": "kei_sky", "person": "kei", "title": "青空の仕入れ旅", "rarity": "SSR", "role": "support", "color": "#9fb8e8", "s": ["目利きの采配", "港の段取り"]},
  {"id": "kei_star", "person": "kei", "title": "星の一点物", "rarity": "UR", "role": "support", "color": "#e8c98a", "s": ["一点物の加護", "夜店の号令"]},
  {"id": "rara_sky", "person": "rara", "title": "青空の看板娘", "rarity": "SSR", "role": "healer", "color": "#a8e0c8", "s": ["看板娘の手当て", "駆け足の癒やし"]},
  {"id": "rara_star", "person": "rara", "title": "星屑亭の夜番", "rarity": "UR", "role": "healer", "color": "#ffe9a8", "s": ["夜番の癒やし", "星ランプの加護"]},
  {"id": "ryo_sky", "person": "ryo", "title": "青空のストリートライン", "rarity": "SSR", "role": "tank", "color": "#e88a7a", "s": ["滑走の盾", "ラインの壁"]},
  {"id": "ryo_star", "person": "ryo", "title": "星降るプール", "rarity": "UR", "role": "tank", "color": "#f5b971", "s": ["星降る守り", "プールの番人"]},
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH2=Object.freeze({
  "ruru_sky": {"skills": ["single", "combo"], "passive": ["attack", "回る裾の勢い"]},
  "ruru_star": {"skills": ["finisher", "single"], "passive": ["attack", "人形守りの祈り"]},
  "kei_sky": {"skills": ["attack_up", "heal_one"], "passive": ["team_start_atk", "バイヤーの目利き"]},
  "kei_star": {"skills": ["shield_all", "ct"], "passive": ["start_shield", "一点物の輝き"]},
  "rara_sky": {"skills": ["heal_one", "heal_all"], "passive": ["heal", "星屑亭の笑顔"]},
  "rara_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "閉店後の星屑"]},
  "ryo_sky": {"skills": ["defense_up", "taunt"], "passive": ["guard", "ラインの守り"]},
  "ryo_star": {"skills": ["single", "combo"], "passive": ["finish", "星降る一撃"]},
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH2=Object.freeze({
  "ruru_sky": {"scene": "assets/UNIT_ART/ruru_sky.webp?v=20261201-ssrur-batch2"},
  "ruru_star": {"scene": "assets/UNIT_ART/ruru_star.webp?v=20261201-ssrur-batch2"},
  "kei_sky": {"scene": "assets/UNIT_ART/kei_sky.webp?v=20261201-ssrur-batch2"},
  "kei_star": {"scene": "assets/UNIT_ART/kei_star.webp?v=20261201-ssrur-batch2"},
  "rara_sky": {"scene": "assets/UNIT_ART/rara_sky.webp?v=20261201-ssrur-batch2"},
  "rara_star": {"scene": "assets/UNIT_ART/rara_star.webp?v=20261201-ssrur-batch2"},
  "ryo_sky": {"scene": "assets/UNIT_ART/ryo_sky.webp?v=20261201-ssrur-batch2"},
  "ryo_star": {"scene": "assets/UNIT_ART/ryo_star.webp?v=20261201-ssrur-batch2"},
});
/* 2026-12-01: per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "ruru_sky": "assets/ART_V2/unit_icons/ruru_sky.webp?v=20261201-unit-icons2",
    "ruru_star": "assets/ART_V2/unit_icons/ruru_star.webp?v=20261201-unit-icons2",
    "kei_sky": "assets/ART_V2/unit_icons/kei_sky.webp?v=20261201-unit-icons2",
    "kei_star": "assets/ART_V2/unit_icons/kei_star.webp?v=20261201-unit-icons2",
    "rara_sky": "assets/ART_V2/unit_icons/rara_sky.webp?v=20261201-unit-icons2",
    "rara_star": "assets/ART_V2/unit_icons/rara_star.webp?v=20261201-unit-icons2",
    "ryo_sky": "assets/ART_V2/unit_icons/ryo_sky.webp?v=20261201-unit-icons2",
    "ryo_star": "assets/ART_V2/unit_icons/ryo_star.webp?v=20261201-unit-icons2"
  });
}
