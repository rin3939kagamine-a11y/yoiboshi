/* 2026-12-08: SSR/UR costumes batch 12 (chako, sora, tamaki, yuna). Card-art concepts by Claude, approved by the user. Preserve original R/SR units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH12_UNIT_IDS=Object.freeze(["chako_sky", "chako_star", "sora_sky", "sora_star", "tamaki_sky", "tamaki_star", "yuna_sky", "yuna_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH12=Object.freeze([
  {"id": "chako_sky", "person": "chako", "title": "似合うと思って", "rarity": "SSR", "role": "attacker", "color": "#c19a3f", "s": ["編み目の連なり", "ほどけない結び目"]},
  {"id": "chako_star", "person": "chako", "title": "ほどけない灯", "rarity": "UR", "role": "attacker", "color": "#7a5aa0", "s": ["星座を編む糸", "灯の結び目"]},
  {"id": "sora_sky", "person": "sora", "title": "この話になると止まらない", "rarity": "SSR", "role": "support", "color": "#5a7ec9", "s": ["熱弁のマイク", "コメントの後押し"]},
  {"id": "sora_star", "person": "sora", "title": "ひとりじゃない画面", "rarity": "UR", "role": "support", "color": "#4a4a9e", "s": ["流れ星コメント", "みんなのアイコン"]},
  {"id": "tamaki_sky", "person": "tamaki", "title": "張り込み明けの一本", "rarity": "SSR", "role": "healer", "color": "#8a6a4f", "s": ["おつかれの一本", "朝日の回復"]},
  {"id": "tamaki_star", "person": "tamaki", "title": "夜明けまで見守る灯", "rarity": "UR", "role": "healer", "color": "#3f4a6a", "s": ["夜明けの見守り", "星バッジの灯"]},
  {"id": "yuna_sky", "person": "yuna", "title": "本番前の、ひと針", "rarity": "SSR", "role": "tank", "color": "#c9a0b4", "s": ["ひと針の手当て", "もう大丈夫"]},
  {"id": "yuna_star", "person": "yuna", "title": "受け継ぐベール", "rarity": "UR", "role": "tank", "color": "#8a7ab8", "s": ["星座のベール", "受け継ぐ祈り"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH12=Object.freeze({
  "chako_sky": {"skills": ["combo", "single"], "passive": ["attack", "気配りの目配り"]},
  "chako_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "人と人をつなぐ"]},
  "sora_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "好きの熱量"]},
  "sora_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "画面の向こうの灯"]},
  "tamaki_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "証拠が先"]},
  "tamaki_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "街を守る目"]},
  "yuna_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "手際のよさ"]},
  "yuna_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "幸せを願う心"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH12=Object.freeze({
  "chako_sky": {"scene": "assets/UNIT_ART/chako_sky.webp?v=20261208-ssrur-batch12"},
  "chako_star": {"scene": "assets/UNIT_ART/chako_star.webp?v=20261208-ssrur-batch12"},
  "sora_sky": {"scene": "assets/UNIT_ART/sora_sky.webp?v=20261208-ssrur-batch12"},
  "sora_star": {"scene": "assets/UNIT_ART/sora_star.webp?v=20261208-ssrur-batch12"},
  "tamaki_sky": {"scene": "assets/UNIT_ART/tamaki_sky.webp?v=20261208-ssrur-batch12"},
  "tamaki_star": {"scene": "assets/UNIT_ART/tamaki_star.webp?v=20261208-ssrur-batch12"},
  "yuna_sky": {"scene": "assets/UNIT_ART/yuna_sky.webp?v=20261208-ssrur-batch12"},
  "yuna_star": {"scene": "assets/UNIT_ART/yuna_star.webp?v=20261208-ssrur-batch12"}
});
/* 2026-12-08: per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "chako_sky": "assets/ART_V2/unit_icons/chako_sky.webp?v=20261208-unit-icons12",
    "chako_star": "assets/ART_V2/unit_icons/chako_star.webp?v=20261208-unit-icons12",
    "sora_sky": "assets/ART_V2/unit_icons/sora_sky.webp?v=20261208-unit-icons12",
    "sora_star": "assets/ART_V2/unit_icons/sora_star.webp?v=20261208-unit-icons12",
    "tamaki_sky": "assets/ART_V2/unit_icons/tamaki_sky.webp?v=20261208-unit-icons12",
    "tamaki_star": "assets/ART_V2/unit_icons/tamaki_star.webp?v=20261208-unit-icons12",
    "yuna_sky": "assets/ART_V2/unit_icons/yuna_sky.webp?v=20261208-unit-icons12",
    "yuna_star": "assets/ART_V2/unit_icons/yuna_star.webp?v=20261208-unit-icons12"
  });
}
