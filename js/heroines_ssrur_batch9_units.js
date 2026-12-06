/* 2026-12-06: SSR/UR costumes batch 9 (risa, minami, noriko, kozue). Card-art concepts by Claude, approved by the user. Preserve original R/SR units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH9_UNIT_IDS=Object.freeze(["risa_sky", "risa_star", "minami_sky", "minami_star", "noriko_sky", "noriko_star", "kozue_sky", "kozue_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH9=Object.freeze([
  {"id": "risa_sky", "person": "risa", "title": "ひと目ずつ、届くように", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["編み目の集中", "照れ笑いの合図"]},
  {"id": "risa_star", "person": "risa", "title": "その声を、あなたの隣で", "rarity": "UR", "role": "attacker", "color": "#7a4a56", "s": ["光の弁論", "小さな灯の弁護"]},
  {"id": "minami_sky", "person": "minami", "title": "瓶の中の小さな艦隊", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["ボトルシップの夢", "目が輝く瞬間"]},
  {"id": "minami_star", "person": "minami", "title": "全部の船に、帰り道を", "rarity": "UR", "role": "support", "color": "#3f6d8e", "s": ["帰り道の灯", "嵐を越える号令"]},
  {"id": "noriko_sky", "person": "noriko", "title": "着物を脱いだ日曜日", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["日曜のご挨拶", "坂道の追い風"]},
  {"id": "noriko_star", "person": "noriko", "title": "ひと口ぶんの、春をどうぞ", "rarity": "UR", "role": "healer", "color": "#d9a7b8", "s": ["春のひと口", "花びらのおもてなし"]},
  {"id": "kozue_sky", "person": "kozue", "title": "誰も笑わせなくていい朝", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["朝日の深呼吸", "素顔のひと息"]},
  {"id": "kozue_star", "person": "kozue", "title": "幕は、私が下ろさせない", "rarity": "UR", "role": "tank", "color": "#8e3b46", "s": ["幕を守る一喝", "客席への盾"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH9=Object.freeze({
  "risa_sky": {"skills": ["combo", "single"], "passive": ["attack", "細やかな気配り"]},
  "risa_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "隣に立つ覚悟"]},
  "minami_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "好きな話の熱"]},
  "minami_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "全船への責任感"]},
  "noriko_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "努力家の手際"]},
  "noriko_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "春を届ける心"]},
  "kozue_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "素顔の落ち着き"]},
  "kozue_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "幕は下ろさせない"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH9=Object.freeze({
  "risa_sky": {"scene": "assets/UNIT_ART/risa_sky.webp?v=20261206-ssrur-batch9"},
  "risa_star": {"scene": "assets/UNIT_ART/risa_star.webp?v=20261206-ssrur-batch9"},
  "minami_sky": {"scene": "assets/UNIT_ART/minami_sky.webp?v=20261206-ssrur-batch9"},
  "minami_star": {"scene": "assets/UNIT_ART/minami_star.webp?v=20261206-ssrur-batch9"},
  "noriko_sky": {"scene": "assets/UNIT_ART/noriko_sky.webp?v=20261206-ssrur-batch9"},
  "noriko_star": {"scene": "assets/UNIT_ART/noriko_star.webp?v=20261206-ssrur-batch9"},
  "kozue_sky": {"scene": "assets/UNIT_ART/kozue_sky.webp?v=20261206-ssrur-batch9"},
  "kozue_star": {"scene": "assets/UNIT_ART/kozue_star.webp?v=20261206-ssrur-batch9"}
});
/* 2026-12-06: per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "risa_sky": "assets/ART_V2/unit_icons/risa_sky.webp?v=20261206-unit-icons9",
    "risa_star": "assets/ART_V2/unit_icons/risa_star.webp?v=20261206-unit-icons9",
    "minami_sky": "assets/ART_V2/unit_icons/minami_sky.webp?v=20261206-unit-icons9",
    "minami_star": "assets/ART_V2/unit_icons/minami_star.webp?v=20261206-unit-icons9",
    "noriko_sky": "assets/ART_V2/unit_icons/noriko_sky.webp?v=20261206-unit-icons9",
    "noriko_star": "assets/ART_V2/unit_icons/noriko_star.webp?v=20261206-unit-icons9",
    "kozue_sky": "assets/ART_V2/unit_icons/kozue_sky.webp?v=20261206-unit-icons9",
    "kozue_star": "assets/ART_V2/unit_icons/kozue_star.webp?v=20261206-unit-icons9"
  });
}
