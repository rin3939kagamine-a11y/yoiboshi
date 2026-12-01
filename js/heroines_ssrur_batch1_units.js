/* 2026-12-01: SSR/UR costumes batch 1 (initial four: kaname, erika, tsubaki, kaede). Preserve original R/SR units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH1_UNIT_IDS=Object.freeze(["kaname_sky","kaname_star","erika_sky","erika_star","tsubaki_sky","tsubaki_star","kaede_sky","kaede_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH1=Object.freeze([
  {"id": "kaname_sky", "person": "kaname", "title": "青空と素顔", "rarity": "SSR", "role": "support", "color": "#c39bf5", "s": ["素顔の笑顔", "青空の約束"]},
  {"id": "kaname_star", "person": "kaname", "title": "星灯に顔を上げて", "rarity": "UR", "role": "support", "color": "#ffd18c", "s": ["星灯の加護", "マスクを外す時"]},
  {"id": "erika_sky", "person": "erika", "title": "昼下がりの素顔", "rarity": "SSR", "role": "support", "color": "#8fd0e8", "s": ["昼下がりのもてなし", "素顔の微笑み"]},
  {"id": "erika_star", "person": "erika", "title": "星のグラス", "rarity": "UR", "role": "support", "color": "#f7c57b", "s": ["星の乾杯", "夜の号令"]},
  {"id": "tsubaki_sky", "person": "tsubaki", "title": "青空の調査手帳", "rarity": "SSR", "role": "attacker", "color": "#7dc8a9", "s": ["発見の一撃", "調査の追撃"]},
  {"id": "tsubaki_star", "person": "tsubaki", "title": "星伝承の守り手", "rarity": "UR", "role": "attacker", "color": "#ffcf99", "s": ["伝承の秘儀", "星守りの一撃"]},
  {"id": "kaede_sky", "person": "kaede", "title": "青空の読書会", "rarity": "SSR", "role": "healer", "color": "#f0b7d4", "s": ["木漏れ日の手当て", "読書会の癒やし"]},
  {"id": "kaede_star", "person": "kaede", "title": "星を縫う夜", "rarity": "UR", "role": "healer", "color": "#f9d976", "s": ["星縫いの癒やし", "夜の加護"]},
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH1=Object.freeze({
  "kaname_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "昼の星灯"]},
  "kaname_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "契約者の灯"]},
  "erika_sky": {"skills": ["attack_up", "heal_one"], "passive": ["team_start_atk", "テラスの光"]},
  "erika_star": {"skills": ["shield_all", "ct"], "passive": ["start_shield", "グラスの輝き"]},
  "tsubaki_sky": {"skills": ["single", "combo"], "passive": ["attack", "野外調査の勘"]},
  "tsubaki_star": {"skills": ["finisher", "single"], "passive": ["attack", "守り手の祈り"]},
  "kaede_sky": {"skills": ["heal_one", "heal_all"], "passive": ["heal", "昼下がりの栞"]},
  "kaede_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "刺繍の星屑"]},
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH1=Object.freeze({
  "kaname_sky": {"scene": "assets/UNIT_ART/kaname_sky.webp?v=20261201-ssrur-batch1"},
  "kaname_star": {"scene": "assets/UNIT_ART/kaname_star.webp?v=20261201-ssrur-batch1"},
  "erika_sky": {"scene": "assets/UNIT_ART/erika_sky.webp?v=20261201-ssrur-batch1"},
  "erika_star": {"scene": "assets/UNIT_ART/erika_star.webp?v=20261201-ssrur-batch1"},
  "tsubaki_sky": {"scene": "assets/UNIT_ART/tsubaki_sky.webp?v=20261201-ssrur-batch1"},
  "tsubaki_star": {"scene": "assets/UNIT_ART/tsubaki_star.webp?v=20261201-ssrur-batch1"},
  "kaede_sky": {"scene": "assets/UNIT_ART/kaede_sky.webp?v=20261201-ssrur-batch1"},
  "kaede_star": {"scene": "assets/UNIT_ART/kaede_star.webp?v=20261201-ssrur-batch1"},
});

/* 2026-12-01: per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "kaname_sky": "assets/ART_V2/unit_icons/kaname_sky.webp?v=20261201-unit-icons",
    "kaname_star": "assets/ART_V2/unit_icons/kaname_star.webp?v=20261201-unit-icons",
    "erika_sky": "assets/ART_V2/unit_icons/erika_sky.webp?v=20261201-unit-icons",
    "erika_star": "assets/ART_V2/unit_icons/erika_star.webp?v=20261201-unit-icons",
    "tsubaki_sky": "assets/ART_V2/unit_icons/tsubaki_sky.webp?v=20261201-unit-icons",
    "tsubaki_star": "assets/ART_V2/unit_icons/tsubaki_star.webp?v=20261201-unit-icons",
    "kaede_sky": "assets/ART_V2/unit_icons/kaede_sky.webp?v=20261201-unit-icons",
    "kaede_star": "assets/ART_V2/unit_icons/kaede_star.webp?v=20261201-unit-icons"
  });
}
