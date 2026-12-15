/* 2026-12-15: SR alternate costumes batch 15 — the batch-14 five (hibari, soyoka, temari, izumi, mafuyu)
   who had SSR/UR but no SR. Additions only; keep existing R units, rates, save data and calculations unchanged.
   Colors use each person's registered color (same as their R unit), per the registration instruction;
   recent SR batches 12-14 used a role palette instead — see ../SR_STRUCTURE.md. */
const SR_BATCH15_UNIT_IDS=Object.freeze(["hibari_cabin","soyoka_cove","temari_night","izumi_stamp","mafuyu_harbor"]);
const SR_BATCH15_EXISTING_R_IDS=Object.freeze(["chidori_hibari_work","hamano_soyoka_work","taiga_temari_work","toda_izumi_work","yukishiro_mafuyu_work"]);
const NEW_UNIT_ROSTER_SR_BATCH15=Object.freeze([
  {
    "id": "hibari_cabin",
    "person": "chidori_hibari",
    "title": "雨の日の観察小屋",
    "rarity": "SR",
    "role": "tank",
    "color": "#8a7a62",
    "s": [
      "雨宿りの防護",
      "静かな見張り"
    ]
  },
  {
    "id": "soyoka_cove",
    "person": "hamano_soyoka",
    "title": "秘密の入り江まで",
    "rarity": "SR",
    "role": "support",
    "color": "#79c3c8",
    "s": [
      "入り江への合図",
      "潮風のエール"
    ]
  },
  {
    "id": "temari_night",
    "person": "taiga_temari",
    "title": "夜市の味見めぐり",
    "rarity": "SR",
    "role": "attacker",
    "color": "#e2a34c",
    "s": [
      "味見ラッシュ",
      "決め手のひと口"
    ]
  },
  {
    "id": "izumi_stamp",
    "person": "toda_izumi",
    "title": "記念切手の一ページ",
    "rarity": "SR",
    "role": "healer",
    "color": "#8f8aa6",
    "s": [
      "灯台切手の癒し",
      "みんなへのお便り"
    ]
  },
  {
    "id": "mafuyu_harbor",
    "person": "yukishiro_mafuyu",
    "title": "夜景ロケハンの休日",
    "rarity": "SR",
    "role": "attacker",
    "color": "#b9b9c8",
    "s": [
      "夜景の一枚",
      "白黒の連写"
    ]
  }
]);
const NEW_UNIT_DESIGN_SR_BATCH15=Object.freeze({
  "hibari_cabin": {
    "skills": [
      "shield_one",
      "damage_reduce"
    ],
    "passive": [
      "shield_low",
      "小屋のぬくもり"
    ]
  },
  "soyoka_cove": {
    "skills": [
      "attack_up",
      "ct"
    ],
    "passive": [
      "team_start_atk",
      "入り江の潮風"
    ]
  },
  "temari_night": {
    "skills": [
      "combo",
      "finisher"
    ],
    "passive": [
      "attack",
      "食べ歩きの研究心"
    ]
  },
  "izumi_stamp": {
    "skills": [
      "heal_one",
      "heal_all"
    ],
    "passive": [
      "heal",
      "切手帳のぬくもり"
    ]
  },
  "mafuyu_harbor": {
    "skills": [
      "single",
      "combo"
    ],
    "passive": [
      "combo_focus",
      "モノクロの眼"
    ]
  }
});
const NEW_UNIT_ARTWORK_SR_BATCH15=Object.freeze({
  "hibari_cabin": {
    "portrait": "assets/UNIT_ART/hibari_cabin.webp?v=20261215-sr-batch15"
  },
  "soyoka_cove": {
    "portrait": "assets/UNIT_ART/soyoka_cove.webp?v=20261215-sr-batch15"
  },
  "temari_night": {
    "portrait": "assets/UNIT_ART/temari_night.webp?v=20261215-sr-batch15"
  },
  "izumi_stamp": {
    "portrait": "assets/UNIT_ART/izumi_stamp.webp?v=20261215-sr-batch15"
  },
  "mafuyu_harbor": {
    "portrait": "assets/UNIT_ART/mafuyu_harbor.webp?v=20261215-sr-batch15"
  }
});
