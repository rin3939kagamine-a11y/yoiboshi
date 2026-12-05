/* 2026-12-05: SSR/UR costumes batch 7 (chisato, kanoko, nao, miki). Card-art concepts by Claude, approved by the user. Preserve original R/SR units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH7_UNIT_IDS=Object.freeze(["chisato_sky","chisato_star","kanoko_sky","kanoko_star","nao_sky","nao_star","miki_sky","miki_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH7=Object.freeze([
  {"id": "chisato_sky", "person": "chisato", "title": "付箋だらけの休日", "rarity": "SSR", "role": "attacker", "color": "#b0c4de", "s": ["付箋の目印", "誤りのない一手"]},
  {"id": "chisato_star", "person": "chisato", "title": "星降る帳簿に、誤りなし", "rarity": "UR", "role": "attacker", "color": "#e3cf9e", "s": ["星降る帳簿", "誤りなしの裁定"]},
  {"id": "kanoko_sky", "person": "kanoko", "title": "葉っぱ一枚ぶんの深呼吸", "rarity": "SSR", "role": "support", "color": "#a9c6a4", "s": ["ミントの深呼吸", "痛みに寄り添う声"]},
  {"id": "kanoko_star", "person": "kanoko", "title": "言えない痛みを、聴かせて", "rarity": "UR", "role": "support", "color": "#cdeeda", "s": ["鈴の音に耳を澄ます", "言えない痛みを包む光"]},
  {"id": "nao_sky", "person": "nao", "title": "誰も見ていない指揮台", "rarity": "SSR", "role": "healer", "color": "#c08a94", "s": ["内緒の指揮", "最初の一音"]},
  {"id": "nao_star", "person": "nao", "title": "最初の一音を、みんなで", "rarity": "UR", "role": "healer", "color": "#a9b7e8", "s": ["みんなの合唱", "星灯のタクト"]},
  {"id": "miki_sky", "person": "miki", "title": "湯上がり、ひと休み", "rarity": "SSR", "role": "tank", "color": "#cbb7a6", "s": ["湯上がりの笑顔", "遅いよー、の声かけ"]},
  {"id": "miki_star", "person": "miki", "title": "この手は、もう震えない", "rarity": "UR", "role": "tank", "color": "#c5b3e6", "s": ["泡の盾", "震えない手"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH7=Object.freeze({
  "chisato_sky": {"skills": ["combo", "single"], "passive": ["attack", "几帳面な目"]},
  "chisato_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "照れを消す集中"]},
  "kanoko_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "穏やかな流儀"]},
  "kanoko_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "声なき声を聴く耳"]},
  "nao_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "音楽への憧れ"]},
  "nao_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "声を集める指揮"]},
  "miki_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "仲間思いの責任感"]},
  "miki_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "守り切る覚悟"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH7=Object.freeze({
  "chisato_sky": {"scene": "assets/UNIT_ART/chisato_sky.webp?v=20261205-ssrur-batch7"},
  "chisato_star": {"scene": "assets/UNIT_ART/chisato_star.webp?v=20261205-ssrur-batch7"},
  "kanoko_sky": {"scene": "assets/UNIT_ART/kanoko_sky.webp?v=20261205-ssrur-batch7"},
  "kanoko_star": {"scene": "assets/UNIT_ART/kanoko_star.webp?v=20261205-ssrur-batch7"},
  "nao_sky": {"scene": "assets/UNIT_ART/nao_sky.webp?v=20261205-ssrur-batch7"},
  "nao_star": {"scene": "assets/UNIT_ART/nao_star.webp?v=20261205-ssrur-batch7"},
  "miki_sky": {"scene": "assets/UNIT_ART/miki_sky.webp?v=20261205-ssrur-batch7"},
  "miki_star": {"scene": "assets/UNIT_ART/miki_star.webp?v=20261205-ssrur-batch7"}
});
/* 2026-12-05: per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "chisato_sky": "assets/ART_V2/unit_icons/chisato_sky.webp?v=20261205-unit-icons7",
    "chisato_star": "assets/ART_V2/unit_icons/chisato_star.webp?v=20261205-unit-icons7",
    "kanoko_sky": "assets/ART_V2/unit_icons/kanoko_sky.webp?v=20261205-unit-icons7",
    "kanoko_star": "assets/ART_V2/unit_icons/kanoko_star.webp?v=20261205-unit-icons7",
    "nao_sky": "assets/ART_V2/unit_icons/nao_sky.webp?v=20261205-unit-icons7",
    "nao_star": "assets/ART_V2/unit_icons/nao_star.webp?v=20261205-unit-icons7",
    "miki_sky": "assets/ART_V2/unit_icons/miki_sky.webp?v=20261205-unit-icons7",
    "miki_star": "assets/ART_V2/unit_icons/miki_star.webp?v=20261205-unit-icons7"
  });
}
