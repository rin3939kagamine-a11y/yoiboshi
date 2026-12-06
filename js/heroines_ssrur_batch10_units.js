/* 2026-12-06: SSR/UR costumes batch 10 (azusa, rion, tsukasa, yuu). Card-art concepts by Claude, approved by the user. Preserve original R/SR units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH10_UNIT_IDS=Object.freeze(["yuu_sky", "yuu_star", "tsukasa_sky", "tsukasa_star", "azusa_sky", "azusa_star", "rion_sky", "rion_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH10=Object.freeze([
  {"id": "yuu_sky", "person": "yuu", "title": "休日は、エフェクターの中身", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["はんだごての集中", "照れ隠しの袖口"]},
  {"id": "yuu_star", "person": "yuu", "title": "借りものじゃない、わたしの音", "rarity": "UR", "role": "attacker", "color": "#6a5a8e", "s": ["光の弦の疾走", "わたしの音の証明"]},
  {"id": "tsukasa_sky", "person": "tsukasa", "title": "ログアウトの朝", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["指ほぐしの朝", "小さなあくび"]},
  {"id": "tsukasa_star", "person": "tsukasa", "title": "全員の視界を、わたしが繋ぐ", "rarity": "UR", "role": "support", "color": "#3f8e7a", "s": ["視界の連結", "光点の采配"]},
  {"id": "azusa_sky", "person": "azusa", "title": "帳簿を閉じたら、恋の続き", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["内緒の照れ笑い", "こたつの回復"]},
  {"id": "azusa_star", "person": "azusa", "title": "おかえりの灯をともす", "rarity": "UR", "role": "healer", "color": "#c98a5a", "s": ["おかえりの灯", "光の猫の群れ"]},
  {"id": "rion_sky", "person": "rion", "title": "悲鳴のタイミングは、知ってる", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["悪い笑みの予告", "クッションの構え"]},
  {"id": "rion_star", "person": "rion", "title": "最後まで立つのは、わたし", "rarity": "UR", "role": "tank", "color": "#7a3040", "s": ["リールの盾", "最後の一人"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH10=Object.freeze({
  "yuu_sky": {"skills": ["combo", "single"], "passive": ["attack", "研究肌のこだわり"]},
  "yuu_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "自分の音への誇り"]},
  "tsukasa_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "朝のルーティン"]},
  "tsukasa_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "全員を見る目"]},
  "azusa_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "猫の見守り"]},
  "azusa_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "迎える温もり"]},
  "rion_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "怖さを知る者"]},
  "rion_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "ファイナルガール"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH10=Object.freeze({
  "yuu_sky": {"scene": "assets/UNIT_ART/yuu_sky.webp?v=20261206-ssrur-batch10"},
  "yuu_star": {"scene": "assets/UNIT_ART/yuu_star.webp?v=20261206-ssrur-batch10"},
  "tsukasa_sky": {"scene": "assets/UNIT_ART/tsukasa_sky.webp?v=20261206-ssrur-batch10"},
  "tsukasa_star": {"scene": "assets/UNIT_ART/tsukasa_star.webp?v=20261206-ssrur-batch10"},
  "azusa_sky": {"scene": "assets/UNIT_ART/azusa_sky.webp?v=20261206-ssrur-batch10"},
  "azusa_star": {"scene": "assets/UNIT_ART/azusa_star.webp?v=20261206-ssrur-batch10"},
  "rion_sky": {"scene": "assets/UNIT_ART/rion_sky.webp?v=20261206-ssrur-batch10"},
  "rion_star": {"scene": "assets/UNIT_ART/rion_star.webp?v=20261206-ssrur-batch10"}
});
/* 2026-12-06: per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "yuu_sky": "assets/ART_V2/unit_icons/yuu_sky.webp?v=20261206-unit-icons10",
    "yuu_star": "assets/ART_V2/unit_icons/yuu_star.webp?v=20261206-unit-icons10",
    "tsukasa_sky": "assets/ART_V2/unit_icons/tsukasa_sky.webp?v=20261206-unit-icons10",
    "tsukasa_star": "assets/ART_V2/unit_icons/tsukasa_star.webp?v=20261206-unit-icons10",
    "azusa_sky": "assets/ART_V2/unit_icons/azusa_sky.webp?v=20261206-unit-icons10",
    "azusa_star": "assets/ART_V2/unit_icons/azusa_star.webp?v=20261206-unit-icons10",
    "rion_sky": "assets/ART_V2/unit_icons/rion_sky.webp?v=20261206-unit-icons10",
    "rion_star": "assets/ART_V2/unit_icons/rion_star.webp?v=20261206-unit-icons10"
  });
}
