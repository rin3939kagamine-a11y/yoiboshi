/* SSR/UR costumes batch 17 (ran, rise, satsuki, chizuru, kokoro, kasumi, ayu, honjo_iroha, asuka, kanna).
   Registered 2026-12-16. Titles by Claude proposals (PROPOSALS.md groups 2-3), verbatim.
   Roles follow each person's REGISTERED role (heroines_v0690.js R units and
   heroines_sr_batch9/10_units.js SR units agree for all ten). PROPOSALS.md lists
   different roles for 7 of the 10 (ran attacker, rise healer, satsuki tank,
   chizuru attacker, kasumi healer, ayu support, asuka attacker); the registered
   data wins, per the batch 13/14/15/16 precedent.
   Skill/design patterns follow the established role x rarity pattern verified
   across batches 13-16 (attacker SSR combo+single / UR finisher+aoe, passive attack;
   support SSR attack_up+ct / UR shield_all+attack_up, passives team_start_atk / start_shield;
   healer SSR heal_one+attack_up / UR heal_all+shield_all, passive heal;
   tank SSR defense_up+shield_one / UR shield_all+heal_all, passives guard / start_shield).
   Colors: SSR uses each person's registered lamp color; UR uses the deepened shade
   of the same hue (same mapping as batches 15/16 for these four base colors).
   All 20 new unit IDs were mechanically checked against every unit ID in the
   current main tree (exact quoted-string search over all 208 js files of the
   PR #313-era main snapshot plus the batch 16 registration files): no collisions.
   Note: a raw substring search also matches "suiran_sky"/"suiran_star" (a
   different person, suiran) — those are not collisions with "ran_sky"/"ran_star".
   Preserve original R units and all existing rates, save format and combat formulas. */
const SSRUR_BATCH17_UNIT_IDS=Object.freeze(["ran_sky", "ran_star", "rise_sky", "rise_star", "satsuki_sky", "satsuki_star", "chizuru_sky", "chizuru_star", "kokoro_sky", "kokoro_star", "kasumi_sky", "kasumi_star", "ayu_sky", "ayu_star", "honjo_iroha_sky", "honjo_iroha_star", "asuka_sky", "asuka_star", "kanna_sky", "kanna_star"]);
const NEW_UNIT_ROSTER_SSRUR_BATCH17=Object.freeze([
  {"id": "ran_sky", "person": "ran", "title": "調香師の朝ごはん", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["朝の香りの手当て", "朝食の鼓舞"]},
  {"id": "ran_star", "person": "ran", "title": "雨上がりの星香", "rarity": "UR", "role": "healer", "color": "#7d5540", "s": ["星香の全回復", "雨上がりの守護"]},
  {"id": "rise_sky", "person": "rise", "title": "メイド服、脱いだら", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["脱ぎたての守り", "メイドの盾"]},
  {"id": "rise_star", "person": "rise", "title": "星の茶会へようこそ", "rarity": "UR", "role": "tank", "color": "#4f7057", "s": ["星の茶会の全面守護", "ティータイムの回復"]},
  {"id": "satsuki_sky", "person": "satsuki", "title": "朝市のあとで", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["朝市の連打", "競りの一撃"]},
  {"id": "satsuki_star", "person": "satsuki", "title": "暁の星網", "rarity": "UR", "role": "attacker", "color": "#6e4a72", "s": ["星網の終撃", "暁の全力"]},
  {"id": "chizuru_sky", "person": "chizuru", "title": "墨を置いた日曜日", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["静かな合図", "日曜の応援"]},
  {"id": "chizuru_star", "person": "chizuru", "title": "天の一画", "rarity": "UR", "role": "support", "color": "#3d5a78", "s": ["天の守護", "一画の士気"]},
  {"id": "kokoro_sky", "person": "kokoro", "title": "返却期限は今日まで", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["返却台の手当て", "司書の鼓舞"]},
  {"id": "kokoro_star", "person": "kokoro", "title": "星屑のしおり", "rarity": "UR", "role": "healer", "color": "#7d5540", "s": ["星屑の全回復", "しおりの守護"]},
  {"id": "kasumi_sky", "person": "kasumi", "title": "工房の縁側", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["縁側の守り", "土の盾"]},
  {"id": "kasumi_star", "person": "kasumi", "title": "星釉の窯明かり", "rarity": "UR", "role": "tank", "color": "#4f7057", "s": ["窯明かりの全面守護", "星釉の回復"]},
  {"id": "ayu_sky", "person": "ayu", "title": "息継ぎの練習", "rarity": "SSR", "role": "attacker", "color": "#a87ca8", "s": ["息継ぎの連打", "潜水の一撃"]},
  {"id": "ayu_star", "person": "ayu", "title": "青の吐息", "rarity": "UR", "role": "attacker", "color": "#6e4a72", "s": ["青の終撃", "吐息の全力"]},
  {"id": "honjo_iroha_sky", "person": "honjo_iroha", "title": "閉店後の読書", "rarity": "SSR", "role": "support", "color": "#668eaf", "s": ["閉店後の合図", "読書の応援"]},
  {"id": "honjo_iroha_star", "person": "honjo_iroha", "title": "書き込みの灯", "rarity": "UR", "role": "support", "color": "#3d5a78", "s": ["書き込みの守護", "灯の士気"]},
  {"id": "asuka_sky", "person": "asuka", "title": "準備は万端", "rarity": "SSR", "role": "healer", "color": "#ba8b77", "s": ["万端の手当て", "装備点検の鼓舞"]},
  {"id": "asuka_star", "person": "asuka", "title": "星の射線", "rarity": "UR", "role": "healer", "color": "#7d5540", "s": ["射線の全回復", "星の守護"]},
  {"id": "kanna_sky", "person": "kanna", "title": "お休みの日の一杯", "rarity": "SSR", "role": "tank", "color": "#82a68b", "s": ["休日の守り", "一杯の盾"]},
  {"id": "kanna_star", "person": "kanna", "title": "セラーの星灯り", "rarity": "UR", "role": "tank", "color": "#4f7057", "s": ["星灯りの全面守護", "セラーの回復"]}
]);
const NEW_UNIT_DESIGN_SSRUR_BATCH17=Object.freeze({
  "ran_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "調香師の鼻"]},
  "ran_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "星香の加護"]},
  "rise_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "メイドの身だしなみ"]},
  "rise_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "銀のティースプーンの灯"]},
  "satsuki_sky": {"skills": ["combo", "single"], "passive": ["attack", "魚を見る目"]},
  "satsuki_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "朝焼けの残光"]},
  "chizuru_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "墨の香り"]},
  "chizuru_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "和紙の加護"]},
  "kokoro_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "栞の約束"]},
  "kokoro_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "司書の加護"]},
  "kasumi_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "陶芸家の手際"]},
  "kasumi_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "窯の灯"]},
  "ayu_sky": {"skills": ["combo", "single"], "passive": ["attack", "インストラクターの呼吸"]},
  "ayu_star": {"skills": ["finisher", "aoe"], "passive": ["attack", "水中の青い光"]},
  "honjo_iroha_sky": {"skills": ["attack_up", "ct"], "passive": ["team_start_atk", "古本の香り"]},
  "honjo_iroha_star": {"skills": ["shield_all", "attack_up"], "passive": ["start_shield", "前の持ち主の加護"]},
  "asuka_sky": {"skills": ["heal_one", "attack_up"], "passive": ["heal", "安全確認"]},
  "asuka_star": {"skills": ["heal_all", "shield_all"], "passive": ["heal", "ゴーグルの加護"]},
  "kanna_sky": {"skills": ["defense_up", "shield_one"], "passive": ["guard", "ソムリエの目利き"]},
  "kanna_star": {"skills": ["shield_all", "heal_all"], "passive": ["start_shield", "夕暮れのセラーの灯"]}
});
const NEW_UNIT_ARTWORK_SSRUR_BATCH17=Object.freeze({
  "ran_sky": {"scene": "assets/UNIT_ART/ran_sky.webp?v=20261215-ssrur-batch17"},
  "ran_star": {"scene": "assets/UNIT_ART/ran_star.webp?v=20261215-ssrur-batch17"},
  "rise_sky": {"scene": "assets/UNIT_ART/rise_sky.webp?v=20261215-ssrur-batch17"},
  "rise_star": {"scene": "assets/UNIT_ART/rise_star.webp?v=20261215-ssrur-batch17"},
  "satsuki_sky": {"scene": "assets/UNIT_ART/satsuki_sky.webp?v=20261215-ssrur-batch17"},
  "satsuki_star": {"scene": "assets/UNIT_ART/satsuki_star.webp?v=20261215-ssrur-batch17"},
  "chizuru_sky": {"scene": "assets/UNIT_ART/chizuru_sky.webp?v=20261215-ssrur-batch17"},
  "chizuru_star": {"scene": "assets/UNIT_ART/chizuru_star.webp?v=20261215-ssrur-batch17"},
  "kokoro_sky": {"scene": "assets/UNIT_ART/kokoro_sky.webp?v=20261215-ssrur-batch17"},
  "kokoro_star": {"scene": "assets/UNIT_ART/kokoro_star.webp?v=20261215-ssrur-batch17"},
  "kasumi_sky": {"scene": "assets/UNIT_ART/kasumi_sky.webp?v=20261215-ssrur-batch17"},
  "kasumi_star": {"scene": "assets/UNIT_ART/kasumi_star.webp?v=20261215-ssrur-batch17"},
  "ayu_sky": {"scene": "assets/UNIT_ART/ayu_sky.webp?v=20261215-ssrur-batch17"},
  "ayu_star": {"scene": "assets/UNIT_ART/ayu_star.webp?v=20261215-ssrur-batch17"},
  "honjo_iroha_sky": {"scene": "assets/UNIT_ART/honjo_iroha_sky.webp?v=20261215-ssrur-batch17"},
  "honjo_iroha_star": {"scene": "assets/UNIT_ART/honjo_iroha_star.webp?v=20261215-ssrur-batch17"},
  "asuka_sky": {"scene": "assets/UNIT_ART/asuka_sky.webp?v=20261215-ssrur-batch17"},
  "asuka_star": {"scene": "assets/UNIT_ART/asuka_star.webp?v=20261215-ssrur-batch17"},
  "kanna_sky": {"scene": "assets/UNIT_ART/kanna_sky.webp?v=20261215-ssrur-batch17"},
  "kanna_star": {"scene": "assets/UNIT_ART/kanna_star.webp?v=20261215-ssrur-batch17"}
});
/* per-costume face icons for these units (unitIcon falls back to the person's icon when absent). */
if (typeof ART_V2 !== "undefined") {
  ART_V2.unit_icons = Object.assign(ART_V2.unit_icons || {}, {
    "ran_sky": "assets/ART_V2/unit_icons/ran_sky.webp?v=20261215-unit-icons17",
    "ran_star": "assets/ART_V2/unit_icons/ran_star.webp?v=20261215-unit-icons17",
    "rise_sky": "assets/ART_V2/unit_icons/rise_sky.webp?v=20261215-unit-icons17",
    "rise_star": "assets/ART_V2/unit_icons/rise_star.webp?v=20261215-unit-icons17",
    "satsuki_sky": "assets/ART_V2/unit_icons/satsuki_sky.webp?v=20261215-unit-icons17",
    "satsuki_star": "assets/ART_V2/unit_icons/satsuki_star.webp?v=20261215-unit-icons17",
    "chizuru_sky": "assets/ART_V2/unit_icons/chizuru_sky.webp?v=20261215-unit-icons17",
    "chizuru_star": "assets/ART_V2/unit_icons/chizuru_star.webp?v=20261215-unit-icons17",
    "kokoro_sky": "assets/ART_V2/unit_icons/kokoro_sky.webp?v=20261215-unit-icons17",
    "kokoro_star": "assets/ART_V2/unit_icons/kokoro_star.webp?v=20261215-unit-icons17",
    "kasumi_sky": "assets/ART_V2/unit_icons/kasumi_sky.webp?v=20261215-unit-icons17",
    "kasumi_star": "assets/ART_V2/unit_icons/kasumi_star.webp?v=20261215-unit-icons17",
    "ayu_sky": "assets/ART_V2/unit_icons/ayu_sky.webp?v=20261215-unit-icons17",
    "ayu_star": "assets/ART_V2/unit_icons/ayu_star.webp?v=20261215-unit-icons17",
    "honjo_iroha_sky": "assets/ART_V2/unit_icons/honjo_iroha_sky.webp?v=20261215-unit-icons17",
    "honjo_iroha_star": "assets/ART_V2/unit_icons/honjo_iroha_star.webp?v=20261215-unit-icons17",
    "asuka_sky": "assets/ART_V2/unit_icons/asuka_sky.webp?v=20261215-unit-icons17",
    "asuka_star": "assets/ART_V2/unit_icons/asuka_star.webp?v=20261215-unit-icons17",
    "kanna_sky": "assets/ART_V2/unit_icons/kanna_sky.webp?v=20261215-unit-icons17",
    "kanna_star": "assets/ART_V2/unit_icons/kanna_star.webp?v=20261215-unit-icons17"
  });
}
