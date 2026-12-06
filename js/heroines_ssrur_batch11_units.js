/* 2026-12-06: SSR/UR costumes batch 11 (aika, komachi, moe, seira). Card-art concepts by Claude, approved by the user. Preserve original R/SR units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH11_UNIT_IDS=Object.freeze(["komachi_sky", "komachi_star", "seira_sky", "seira_star", "aika_sky", "aika_star", "moe_sky", "moe_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH11=Object.freeze([
  {"id": "komachi_sky", "person": "komachi", "title": "夜明けの一本線", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["靴ひもの集中", "朝の疾走"]},
  {"id": "komachi_star", "person": "komachi", "title": "銀鋏の守り手", "rarity": "UR", "role": "attacker", "color": "#8e8ea8", "s": ["銀鋏のレイピア", "小さな命の守り"]},
  {"id": "seira_sky", "person": "seira", "title": "結露に描いた星", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["指先の星", "ふっと笑う瞬間"]},
  {"id": "seira_star", "person": "seira", "title": "ひかりの指揮者", "rarity": "UR", "role": "support", "color": "#4a5a9e", "s": ["光の線の指揮", "灯台までの旋律"]},
  {"id": "aika_sky", "person": "aika", "title": "本気のストライク", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["小さなガッツポーズ", "本気の一投"]},
  {"id": "aika_star", "person": "aika", "title": "星便り、あなたへ", "rarity": "UR", "role": "healer", "color": "#b84a5a", "s": ["星便りの配達", "空へ放つ一通"]},
  {"id": "moe_sky", "person": "moe", "title": "蔵の秘密基地", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["刷毛のひと塗り", "ばれた笑顔"]},
  {"id": "moe_star", "person": "moe", "title": "わたし流の家紋", "rarity": "UR", "role": "tank", "color": "#6a4a7a", "s": ["家紋の光盾", "門を守る構え"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH11=Object.freeze({
  "komachi_sky": {"skills": ["combo", "single"], "passive": ["attack", "真剣な眼差し"]},
  "komachi_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "整える手つき"]},
  "seira_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "ほころぶ顔のために"]},
  "seira_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "光を作る者"]},
  "aika_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "届ける責任感"]},
  "aika_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "想いを届ける"]},
  "moe_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "自分流のやり方"]},
  "moe_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "型にはまらない守り"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH11=Object.freeze({
  "komachi_sky": {"scene": "assets/UNIT_ART/komachi_sky.webp?v=20261206-ssrur-batch11"},
  "komachi_star": {"scene": "assets/UNIT_ART/komachi_star.webp?v=20261206-ssrur-batch11"},
  "seira_sky": {"scene": "assets/UNIT_ART/seira_sky.webp?v=20261206-ssrur-batch11"},
  "seira_star": {"scene": "assets/UNIT_ART/seira_star.webp?v=20261206-ssrur-batch11"},
  "aika_sky": {"scene": "assets/UNIT_ART/aika_sky.webp?v=20261206-ssrur-batch11"},
  "aika_star": {"scene": "assets/UNIT_ART/aika_star.webp?v=20261206-ssrur-batch11"},
  "moe_sky": {"scene": "assets/UNIT_ART/moe_sky.webp?v=20261206-ssrur-batch11"},
  "moe_star": {"scene": "assets/UNIT_ART/moe_star.webp?v=20261206-ssrur-batch11"}
});
/* 2026-12-06: per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "komachi_sky": "assets/ART_V2/unit_icons/komachi_sky.webp?v=20261206-unit-icons11",
    "komachi_star": "assets/ART_V2/unit_icons/komachi_star.webp?v=20261206-unit-icons11",
    "seira_sky": "assets/ART_V2/unit_icons/seira_sky.webp?v=20261206-unit-icons11",
    "seira_star": "assets/ART_V2/unit_icons/seira_star.webp?v=20261206-unit-icons11",
    "aika_sky": "assets/ART_V2/unit_icons/aika_sky.webp?v=20261206-unit-icons11",
    "aika_star": "assets/ART_V2/unit_icons/aika_star.webp?v=20261206-unit-icons11",
    "moe_sky": "assets/ART_V2/unit_icons/moe_sky.webp?v=20261206-unit-icons11",
    "moe_star": "assets/ART_V2/unit_icons/moe_star.webp?v=20261206-unit-icons11"
  });
}
