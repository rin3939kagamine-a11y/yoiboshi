// 宵星の契約者 RE:START — プレゼント（交流で渡す）v1
// 専用アイテム64種を育成コインで買い、交流画面で相手に渡すと好感度が上がる。
// 各人に「好きなもの」が1つあり、渡すと上がり幅が2倍。発見した好きなものは S.giftFav に記録される。
(function(){
'use strict';
var CATS = ['花と植物','食べ物・お菓子','飲み物','本・文具','小物・アクセサリー','星灯グッズ','場所のお土産','特別品'];
var DEFS = [
  {id:'gift_flower_single',name:'一輪の花',cat:0,aff:2,price:100},
  {id:'gift_bouquet_s',name:'小さな花束',cat:0,aff:4,price:300},
  {id:'gift_bouquet_season',name:'季節の花束',cat:0,aff:7,price:600},
  {id:'gift_herb_pot',name:'ハーブの鉢植え',cat:0,aff:9,price:900},
  {id:'gift_wreath',name:'ドライフラワーのリース',cat:0,aff:12,price:1400},
  {id:'gift_rose_bouquet',name:'バラの花束',cat:0,aff:18,price:2500},
  {id:'gift_star_bouquet',name:'星型の花のブーケ',cat:0,aff:25,price:4000},
  {id:'gift_moonflower',name:'月夜草の鉢植え',cat:0,aff:35,price:7000},
  {id:'gift_cookie',name:'手作りクッキー',cat:1,aff:3,price:200},
  {id:'gift_baked',name:'カフェの焼き菓子',cat:1,aff:8,price:800},
  {id:'gift_choco_box',name:'チョコレートの箱',cat:1,aff:10,price:1100},
  {id:'gift_macaron',name:'マカロンの詰め合わせ',cat:1,aff:13,price:1600},
  {id:'gift_tart',name:'フルーツタルト',cat:1,aff:16,price:2200},
  {id:'gift_choco_premium',name:'高級チョコの盛り合わせ',cat:1,aff:22,price:3400},
  {id:'gift_star_cake',name:'星型のケーキ',cat:1,aff:28,price:4800},
  {id:'gift_parfait_ticket',name:'特注パフェの券',cat:1,aff:38,price:7500},
  {id:'gift_herb_tea',name:'ハーブティー',cat:2,aff:3,price:250},
  {id:'gift_coffee_beans',name:'コーヒー豆',cat:2,aff:6,price:550},
  {id:'gift_tea_can',name:'紅茶の缶',cat:2,aff:9,price:950},
  {id:'gift_fruit_wine_s',name:'果実酒の小瓶',cat:2,aff:12,price:1500},
  {id:'gift_coffee_blend',name:'星灯ブレンドのコーヒー',cat:2,aff:17,price:2400},
  {id:'gift_moon_juice',name:'月の雫のジュース',cat:2,aff:24,price:3800},
  {id:'gift_tea_box',name:'高級茶葉の木箱',cat:2,aff:32,price:6000},
  {id:'gift_wine',name:'宵星セラーのワイン',cat:2,aff:45,price:10000},
  {id:'gift_bookmark',name:'古書のしおり',cat:3,aff:3,price:250},
  {id:'gift_fountain_pen',name:'万年筆',cat:3,aff:7,price:700},
  {id:'gift_notebook',name:'革の手帳',cat:3,aff:11,price:1300},
  {id:'gift_poetry',name:'詩集',cat:3,aff:14,price:1900},
  {id:'gift_atlas',name:'星図のアトラス',cat:3,aff:20,price:3000},
  {id:'gift_old_map',name:'古地図の複製',cat:3,aff:26,price:4400},
  {id:'gift_planisphere',name:'真鍮の星座早見盤',cat:3,aff:36,price:7200},
  {id:'gift_first_edition',name:'初版本の物語',cat:3,aff:48,price:11000},
  {id:'gift_handkerchief',name:'ハンカチ',cat:4,aff:3,price:200},
  {id:'gift_hair_ornament',name:'髪飾り',cat:4,aff:6,price:500},
  {id:'gift_shell_craft',name:'貝殻細工',cat:4,aff:10,price:1200},
  {id:'gift_glass_pendant',name:'ガラスのペンダント',cat:4,aff:15,price:2100},
  {id:'gift_silver_charm',name:'銀細工のチャーム',cat:4,aff:30,price:5000},
  {id:'gift_pearl_brooch',name:'真珠のブローチ',cat:4,aff:34,price:6500},
  {id:'gift_stardust_bracelet',name:'星屑のブレスレット',cat:4,aff:42,price:9000},
  {id:'gift_moonstone_ring',name:'月石の指輪',cat:4,aff:55,price:15000},
  {id:'gift_match',name:'星灯のマッチ',cat:5,aff:2,price:120},
  {id:'gift_oil',name:'星灯のオイル',cat:5,aff:13,price:1700},
  {id:'gift_candle',name:'星灯キャンドル',cat:5,aff:15,price:2000},
  {id:'gift_wind_chime',name:'星灯の風鈴',cat:5,aff:16,price:2300},
  {id:'gift_lamp_s',name:'小さな星灯ランプ',cat:5,aff:19,price:2800},
  {id:'gift_lantern',name:'星灯のランタン',cat:5,aff:27,price:4600},
  {id:'gift_dome',name:'星灯のドーム',cat:5,aff:40,price:8500},
  {id:'gift_big_lantern',name:'星灯の大灯籠',cat:5,aff:60,price:20000},
  {id:'gift_postcard',name:'灯台のポストカード',cat:6,aff:2,price:100},
  {id:'gift_towel',name:'商店街のタオル',cat:6,aff:4,price:350},
  {id:'gift_coaster',name:'喫茶街のコースター',cat:6,aff:5,price:450},
  {id:'gift_keyholder',name:'月兎島のキーホルダー',cat:6,aff:6,price:600},
  {id:'gift_badge',name:'旧校舎の記念バッジ',cat:6,aff:8,price:850},
  {id:'gift_ekiben_ticket',name:'駅弁の券',cat:6,aff:11,price:1350},
  {id:'gift_shell_lamp',name:'臨海の貝殻ランプ',cat:6,aff:18,price:2600},
  {id:'gift_bunny_plush',name:'うさぎのぬいぐるみ',cat:6,aff:20,price:3000},
  {id:'gift_muffler',name:'手編みのマフラー',cat:7,aff:22,price:3200},
  {id:'gift_perfume',name:'オーダーメイドの香水',cat:7,aff:29,price:5200},
  {id:'gift_star_chart',name:'星読みの星図',cat:7,aff:33,price:6200},
  {id:'gift_kaleidoscope',name:'宵星の万華鏡',cat:7,aff:44,price:9800},
  {id:'gift_music_box',name:'宵星のオルゴール',cat:7,aff:50,price:12000},
  {id:'gift_moon_rock',name:'月の石の標本',cat:7,aff:52,price:14000},
  {id:'gift_telescope',name:'天体望遠鏡',cat:7,aff:58,price:18000},
  {id:'gift_crown',name:'星灯の宝冠',cat:7,aff:70,price:30000}
];
var BY_ID = {};
DEFS.forEach(function(d){ BY_ID[d.id] = d; });
var FAV = {
  koharu:'gift_handkerchief',
  lilith:'gift_tea_can',
  shio:'gift_towel',
  kaname:'gift_crown',
  koyori:'gift_macaron',
  marin:'gift_shell_craft',
  erika:'gift_wine',
  tsubaki:'gift_old_map',
  kaede:'gift_first_edition',
  riko:'gift_hair_ornament',
  noel:'gift_postcard',
  mio:'gift_choco_box',
  jun:'gift_ekiben_ticket',
  yume:'gift_moonflower',
  shino:'gift_coffee_beans',
  hiyori:'gift_star_cake',
  ageha:'gift_glass_pendant',
  kirari:'gift_bouquet_season',
  maron:'gift_herb_pot',
  yui:'gift_bookmark',
  shizuku:'gift_lantern',
  suiran:'gift_tea_box',
  kyoko:'gift_notebook',
  cocoa:'gift_bunny_plush',
  mai:'gift_stardust_bracelet',
  luna:'gift_moonstone_ring',
  makoto:'gift_fountain_pen',
  fumika:'gift_atlas',
  ena:'gift_parfait_ticket',
  akane:'gift_oil',
  reina:'gift_herb_tea',
  aoi:'gift_bouquet_s',
  chinatsu:'gift_flower_single',
  nagi:'gift_match',
  momoka:'gift_baked',
  milku:'gift_coffee_blend',
  saki:'gift_tart',
  yuzu:'gift_cookie',
  anzu:'gift_hair_ornament',
  reiko:'gift_fruit_wine_s',
  chiyo:'gift_choco_premium',
  nazuna:'gift_herb_tea',
  sena:'gift_perfume',
  mizuki:'gift_towel',
  meru:'gift_tart',
  kagari:'gift_big_lantern',
  chihiro:'gift_wreath',
  karen:'gift_shell_lamp',
  miyabi:'gift_pearl_brooch',
  sanae:'gift_cookie',
  kurumi:'gift_bunny_plush',
  ritsu:'gift_music_box',
  towa:'gift_notebook',
  yuriko:'gift_pearl_brooch',
  natsume:'gift_shell_craft',
  hotaru:'gift_telescope',
  minori:'gift_postcard',
  ichika:'gift_tart',
  juri:'gift_moonstone_ring',
  saeko:'gift_moon_rock',
  kaori:'gift_music_box',
  rui:'gift_fountain_pen',
  suzune:'gift_wind_chime',
  chikage:'gift_cookie',
  sumire:'gift_handkerchief',
  wakaba:'gift_coffee_beans',
  mitsuki:'gift_bouquet_season',
  komugi:'gift_kaleidoscope',
  haruka:'gift_rose_bouquet',
  kirie:'gift_planisphere',
  urara:'gift_fruit_wine_s',
  mizore:'gift_parfait_ticket',
  ayane:'gift_hair_ornament',
  miyu:'gift_perfume',
  arisa:'gift_star_bouquet',
  kotoha:'gift_pearl_brooch',
  yukino:'gift_old_map',
  nene:'gift_bunny_plush',
  yukari:'gift_moon_rock',
  ruru:'gift_macaron',
  kei:'gift_perfume',
  rara:'gift_cookie',
  ryo:'gift_moon_juice',
  hinako:'gift_baked',
  lira:'gift_wine',
  nonoka:'gift_baked',
  kohaku:'gift_coffee_blend',
  raimu:'gift_music_box',
  yuria:'gift_lantern',
  leona:'gift_star_bouquet',
  mimi:'gift_bunny_plush',
  tia:'gift_moon_juice',
  kanon:'gift_bunny_plush',
  mikoto:'gift_moon_juice',
  sakura:'gift_herb_tea',
  subaru:'gift_herb_pot',
  mira:'gift_tea_can',
  nozomi:'gift_perfume',
  tomoe:'gift_herb_pot',
  chisato:'gift_fountain_pen',
  kanoko:'gift_flower_single',
  nao:'gift_music_box',
  miki:'gift_hair_ornament',
  mao:'gift_fruit_wine_s',
  himeka:'gift_star_bouquet',
  misaki:'gift_coffee_blend',
  himari:'gift_notebook',
  risa:'gift_fountain_pen',
  minami:'gift_towel',
  noriko:'gift_tea_box',
  kozue:'gift_parfait_ticket',
  yuu:'gift_music_box',
  tsukasa:'gift_moon_juice',
  azusa:'gift_bouquet_s',
  rion:'gift_candle',
  komachi:'gift_handkerchief',
  seira:'gift_dome',
  aika:'gift_postcard',
  moe:'gift_pearl_brooch',
  chako:'gift_muffler',
  sora:'gift_moon_juice',
  tamaki:'gift_coffee_beans',
  yuna:'gift_rose_bouquet',
  kazusa:'gift_postcard',
  maya:'gift_towel',
  nana:'gift_fountain_pen',
  roze:'gift_wine',
  manatsu:'gift_shell_craft',
  ren:'gift_music_box',
  chitose:'gift_silver_charm',
  mikan:'gift_star_cake',
  mahiru:'gift_bouquet_s',
  airi:'gift_parfait_ticket',
  shieru:'gift_candle',
  tsumugi:'gift_star_chart',
  mirei:'gift_ekiben_ticket',
  ui:'gift_tea_box',
  miharu:'gift_fountain_pen',
  konatsu:'gift_bunny_plush',
  rinka:'gift_music_box',
  michiru:'gift_postcard',
  ran:'gift_perfume',
  rise:'gift_bunny_plush',
  satsuki:'gift_shell_craft',
  chizuru:'gift_notebook',
  kokoro:'gift_poetry',
  kasumi:'gift_wind_chime',
  ayu:'gift_shell_craft',
  honjo_iroha:'gift_first_edition',
  asuka:'gift_lantern',
  kanna:'gift_wine',
  ramu:'gift_glass_pendant',
  noi:'gift_music_box',
  sumika:'gift_hair_ornament',
  reika:'gift_old_map',
  hono:'gift_lamp_s',
  nodoka:'gift_muffler',
  aki:'gift_towel',
  shigure:'gift_dome',
  mashiro:'gift_parfait_ticket',
  yura:'gift_tea_box',
  setsuna:'gift_moonstone_ring',
  emiri:'gift_music_box',
  yue:'gift_old_map',
  madoka:'gift_keyholder',
  seri:'gift_music_box',
  hatsune:'gift_herb_pot',
  minto:'gift_herb_tea',
  nagomi:'gift_perfume',
  ribon:'gift_parfait_ticket',
  chiaki:'gift_fountain_pen',
  himeno:'gift_rose_bouquet',
  nanoka:'gift_herb_pot',
  sakakibara_kaho:'gift_kaleidoscope',
  minase_ririka:'gift_hair_ornament',
  tokiwa_aone:'gift_dome',
  chiyozaki_suzuha:'gift_hair_ornament',
  sakuraba_renka:'gift_keyholder',
  ginjo_cecil:'gift_pearl_brooch',
  hasegawa_honoka:'gift_postcard',
  ueda_kana:'gift_badge',
  nekomiya_rara:'gift_star_bouquet',
  shiromiya_kotori:'gift_bunny_plush',
  hayakawa_aoba:'gift_hair_ornament',
  suzumiya_mia:'gift_macaron',
  yumemiya_yua:'gift_star_bouquet',
  tsukimiya_ayaka:'gift_glass_pendant',
  nishizawa_shiori:'gift_coaster',
  fujiwara_shouko:'gift_wine',
  miura_nanami:'gift_hair_ornament',
  anzai_rin:'gift_tea_can',
  sawada_sango:'gift_shell_craft',
  takashiro_ruka:'gift_music_box',
  kudo_karin:'gift_tea_box',
  kondo_momiji:'gift_tea_can',
  segawa_rei:'gift_music_box',
  mizuno_miyuki:'gift_star_cake',
  todo_megumi:'gift_herb_tea',
  onishi_ria:'gift_hair_ornament',
  ando_rio:'gift_bouquet_s',
  kawaguchi_mana:'gift_bookmark',
  shinoda_mei:'gift_tea_can',
  yozakura_riri:'gift_glass_pendant',
  kurose_noa:'gift_hair_ornament',
  fuyutsuki_haru:'gift_coffee_beans',
  akagi_akari:'gift_towel',
  shimotsuki_kirara:'gift_perfume',
  yuasa_mayu:'gift_herb_tea',
  tsurumi_asahi:'gift_shell_craft',
  aikawa_moko:'gift_bunny_plush',
  yuki_chieri:'gift_star_cake',
  kisaragi_yuno:'gift_moon_juice',
  taiga_temari:'gift_ekiben_ticket',
  kajiwara_shiho:'gift_star_chart',
  nogi_sarasa:'gift_herb_pot',
  hamano_soyoka:'gift_shell_lamp',
  toda_izumi:'gift_postcard',
  iwakiri_tsubasa:'gift_towel',
  fushimi_chigusa:'gift_old_map',
  otowa_yuko:'gift_music_box',
  shimizu_satomi:'gift_fountain_pen',
  chidori_hibari:'gift_wind_chime',
  hozuki_kuroe:'gift_candle',
  oribe_niko:'gift_muffler',
  yukishiro_mafuyu:'gift_dome',
  tanabe_hinata:'gift_moon_juice',
  yano_sana:'gift_towel',
  kuroda_yuki:'gift_tea_can',
  futaba_hiiro:'gift_tea_can',
  futaba_shiroha:'gift_macaron',
  hasebe_kairi:'gift_ekiben_ticket',
  hayashi_meirei:'gift_tea_box',
  ishikawa_an:'gift_towel',
  miyoshi_amane:'gift_star_bouquet',
  oikawa_shion:'gift_keyholder',
  ogawa_haruhi:'gift_bunny_plush',
  shirai_tsubasa:'gift_star_bouquet',
  tomita_natsuki:'gift_herb_pot',
  yasuhara_ito:'gift_muffler',
  yanagida_kotone:'gift_star_bouquet',
  ninomiya_sayo:'gift_music_box',
  suzuhara_hinano:'gift_herb_tea',
  enomoto_sara:'gift_glass_pendant',
  mishima_yuuka:'gift_kaleidoscope',
  takamine_sayaka:'gift_coffee_blend',
  shiratori_kanade:'gift_herb_pot',
  yaku_homura:'gift_tea_can',
  saeki_tomoka:'gift_hair_ornament',
  kawai_nagisa:'gift_towel',
  shirahama_ranran:'gift_bunny_plush',
  urushibara_sae:'gift_lantern',
  karasuma_yoru:'gift_fruit_wine_s',
  sakuraba_rikako:'gift_muffler',
  momozawa_ayame:'gift_star_cake',
  miyake_marika:'gift_hair_ornament',
  murasame_tsuyu:'gift_hair_ornament',
  kumagai_fuuka:'gift_bunny_plush',
  shirogane_yotsuha:'gift_tea_can',
  momomiya_yumeka:'gift_macaron',
  nagumo_kokona:'gift_star_cake',
  utsunomiya_jessica:'gift_tart',
  shiomi_umi:'gift_shell_craft',
  fujimiya_suzuka:'gift_tea_can',
  sanjo_ryoko:'gift_fountain_pen',
  utsugi_nayu:'gift_bookmark',
  aizawa_tomomi:'gift_muffler',
  himekawa_maria:'gift_wreath',
  ou_meirin:'gift_tea_can',
  wakabayashi_asumi:'gift_coffee_blend',
  takizawa_eri:'gift_perfume',
  takagi_amu:'gift_fruit_wine_s',
  kuromiya_sera:'gift_glass_pendant',
  haruno_hana:'gift_herb_pot',
  komiya_anna:'gift_baked',
  hoshimiya_nemu:'gift_moon_juice',
  kumano_miku:'gift_hair_ornament',
  ichijo_maki:'gift_perfume',
  natsukawa_yu:'gift_handkerchief'
};
var FAV_LINES = [
  'わあ……この花、私いちばん好きなんです。ありがとうございます！',
  'これ、私の好物です！　……よく分かりましたね。',
  'ふふ、私の好きな味を覚えていてくれたんですね。',
  'この本、ずっと気になっていたんです。うれしい……！',
  '私の好み、ぴったりです。……大切にします。',
  'この灯り……私、こういうのがいちばん好きなんです。',
  'わあ、私の好きな場所のものだ。ありがとうございます！',
  'こんな特別なものを、私に……？　本当にうれしいです。'
];
var NORMAL_LINES = [
  'ありがとうございます。うれしいです。',
  'わあ、ありがとうございます！',
  '気持ちがうれしいです。大切にします。',
  'ありがとうございます。……ふふ。'
];
function items(){ if (typeof S === 'undefined') return {}; if (!S.items || typeof S.items !== 'object') S.items = {}; return S.items; }
function count(id){ var n = items()[id]; return (typeof n === 'number' && n > 0) ? Math.floor(n) : 0; }
function favFound(){ if (typeof S === 'undefined') return {}; if (!S.giftFav || typeof S.giftFav !== 'object') S.giftFav = {}; return S.giftFav; }
if (typeof YoiItems !== 'undefined' && YoiItems && YoiItems.defs) {
  DEFS.forEach(function(d){ YoiItems.defs[d.id] = { id: d.id, name: d.name, kind: 'gift', aff: d.aff, price: d.price, icon: 'assets/items/gifts/' + d.id + '.webp' }; });
}
window.YoiGifts = { defs: DEFS, fav: FAV, version: 1 };

function ensureStyle(){
  if (document.getElementById('yb-gift-style')) return;
  var st = document.createElement('style');
  st.id = 'yb-gift-style';
  st.textContent = '#yb-gift-overlay{position:fixed;inset:0;background:rgba(20,30,50,.45);z-index:1500;display:flex;align-items:flex-end;justify-content:center}'
    + '#yb-gift-overlay .yb-gift-panel{background:#f7faff;color:#243853;width:min(640px,100%);max-height:90vh;overflow:auto;border-radius:18px 18px 0 0;padding:0 14px 16px;box-shadow:0 -8px 40px rgba(30,50,90,.25)}'
    + '#yb-gift-overlay .yb-gift-head{position:sticky;top:0;background:#f7faff;padding:14px 2px 8px;z-index:2}'
    + '#yb-gift-overlay h3{margin:0 0 3px;font-size:17px}'
    + '#yb-gift-overlay .yb-gift-sub{font-size:12.5px;color:#5b6b87}'
    + '#yb-gift-overlay .yb-gift-chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}'
    + '#yb-gift-overlay .yb-gift-chips button{border:1px solid #cfddf2;background:#fff;color:#456485;border-radius:999px;padding:5px 11px;font-size:12px;cursor:pointer}'
    + '#yb-gift-overlay .yb-gift-result{background:#fdf3e3;border:1px solid #f0dcae;border-radius:12px;padding:10px 12px;font-size:13.5px;margin:10px 0 2px;line-height:1.55}'
    + '#yb-gift-overlay .yb-gift-cat{font-size:13px;font-weight:700;color:#fff;background:#7d94b8;border-radius:8px;padding:6px 10px;margin:16px 0 9px}'
    + '#yb-gift-overlay .yb-gift-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}'
    + '#yb-gift-overlay .yb-gift-card{background:#fff;border:1.5px solid #e2eaf6;border-radius:14px;padding:10px 10px 9px;text-align:center}'
    + '#yb-gift-overlay .yb-gift-card.fav{border-color:#f2b544;background:#fffaf0}'
    + '#yb-gift-overlay .yb-gift-card img{width:74px;height:74px;object-fit:contain}'
    + '#yb-gift-overlay .yb-gift-card .nm{font-size:13.5px;font-weight:700;margin-top:2px;line-height:1.3}'
    + '#yb-gift-overlay .yb-gift-card .favtag{color:#d18f06;font-size:11px;font-weight:700}'
    + '#yb-gift-overlay .yb-gift-card .meta{font-size:11.5px;color:#73809a;margin:3px 0 8px}'
    + '#yb-gift-overlay .yb-gift-card .btns{display:flex;gap:6px}'
    + '#yb-gift-overlay .yb-gift-card button{flex:1;border:1px solid #cfddf2;background:#edf3fb;color:#456485;border-radius:10px;padding:8px 0;font-size:13px;cursor:pointer}'
    + '#yb-gift-overlay .yb-gift-card button.give{background:#4ca8e9;color:#fff;border-color:#4ca8e9;font-weight:700}'
    + '#yb-gift-overlay .yb-gift-card button:disabled{opacity:.45;cursor:default}'
    + '#yb-gift-overlay .yb-gift-close{width:100%;margin-top:16px;padding:12px;border:1px solid #cfddf2;background:#fff;color:#456485;border-radius:12px;font-size:14px;cursor:pointer}';
  document.head.appendChild(st);
}
var panelPerson = null;
var lastResult = '';
function openGiftPanel(pid){
  if (!pid || typeof PEOPLE === 'undefined' || !PEOPLE[pid]) return;
  panelPerson = pid;
  ensureStyle();
  closeGiftPanel();
  var ov = document.createElement('div');
  ov.id = 'yb-gift-overlay';
  ov.innerHTML = '<div class="yb-gift-panel">' + panelHtml(pid) + '</div>';
  ov.addEventListener('click', function(e){ if (e.target === ov) closeGiftPanel(); });
  document.body.appendChild(ov);
}
function closeGiftPanel(){
  var ov = document.getElementById('yb-gift-overlay');
  if (ov) ov.remove();
}
function panelHtml(pid){
  var p = PEOPLE[pid];
  var aff = (typeof heroAff === 'function') ? heroAff(pid) : 0;
  var found = favFound()[pid];
  var chips = '';
  CATS.forEach(function(catName, ci){ chips += '<button onclick="YoiGiftsJump(' + ci + ')">' + catName + '</button>'; });
  var h = '<div class="yb-gift-head"><h3>' + p.name + ' へのプレゼント</h3>'
    + '<div class="yb-gift-sub">好感度 ' + aff + ' / 100 · 所持コイン ◈ ' + (S.gold || 0).toLocaleString() + (found && BY_ID[found] ? ' · 好きなもの：' + BY_ID[found].name + ' ♥' : '') + '</div>'
    + '<div class="yb-gift-chips">' + chips + '</div></div>';
  if (lastResult) h += '<div class="yb-gift-result">' + lastResult + '</div>';
  CATS.forEach(function(catName, ci){
    h += '<div class="yb-gift-cat" id="yb-gift-cat-' + ci + '">' + catName + '</div><div class="yb-gift-grid">';
    DEFS.forEach(function(d){
      if (d.cat !== ci) return;
      var n = count(d.id);
      var isFav = found === d.id;
      h += '<div class="yb-gift-card' + (isFav ? ' fav' : '') + '"><img src="assets/items/gifts/' + d.id + '.webp" alt="">'
        + '<div class="nm">' + d.name + '</div>'
        + (isFav ? '<div class="favtag">♥ 好きなもの（2倍）</div>' : '')
        + '<div class="meta">好感度 +' + d.aff + ' · ◈ ' + d.price.toLocaleString() + ' · 所持 ' + n + '</div>'
        + '<div class="btns"><button onclick="YoiGiftsBuy(\'' + d.id + '\')">買う</button>'
        + '<button class="give" ' + (n > 0 ? '' : 'disabled') + ' onclick="YoiGiftsGive(\'' + d.id + '\')">渡す</button></div></div>';
    });
    h += '</div>';
  });
  h += '<button class="yb-gift-close" onclick="YoiGiftsClose()">閉じる</button>';
  return h;
}
window.YoiGiftsJump = function(ci){
  var el = document.getElementById('yb-gift-cat-' + ci);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
function refreshPanel(){
  var ov = document.getElementById('yb-gift-overlay');
  if (ov && panelPerson) ov.querySelector('.yb-gift-panel').innerHTML = panelHtml(panelPerson);
}
window.YoiGiftsClose = function(){ lastResult = ''; closeGiftPanel(); };
window.YoiGiftsBuy = function(id){
  var d = BY_ID[id];
  if (!d || !panelPerson) return;
  if ((S.gold || 0) < d.price) { lastResult = 'コインが足りません。'; refreshPanel(); return; }
  S.gold -= d.price;
  items()[id] = count(id) + 1;
  if (typeof persist === 'function') persist();
  lastResult = d.name + ' を買いました。';
  refreshPanel();
};
window.YoiGiftsGive = function(id){
  var d = BY_ID[id];
  if (!d || !panelPerson) return;
  if (count(id) <= 0) return;
  items()[id] = count(id) - 1;
  var pid = panelPerson;
  var isFav = FAV[pid] === id;
  var gain = d.aff * (isFav ? 2 : 1);
  var before = (typeof heroAff === 'function') ? heroAff(pid) : 0;
  if (typeof setHeroAff === 'function') setHeroAff(pid, before + gain);
  var after = (typeof heroAff === 'function') ? heroAff(pid) : before + gain;
  var discovered = false;
  if (isFav && !favFound()[pid]) { favFound()[pid] = id; discovered = true; }
  if (typeof persist === 'function') persist();
  try { if (typeof AudioDirector !== 'undefined' && AudioDirector.sfx) AudioDirector.sfx('affection'); } catch (e) {}
  var line = isFav ? FAV_LINES[d.cat] : NORMAL_LINES[(after + count(id)) % NORMAL_LINES.length];
  lastResult = '「' + line + '」<br>好感度 +' + (after - before) + '（現在 ' + after + '）' + (discovered ? '<br>♥ ' + PEOPLE[pid].name + ' の好きなものが分かりました' : '');
  refreshPanel();
  if (typeof render === 'function') render();
  refreshPanel();
};
function injectButton(){
  try {
    if (typeof view === 'undefined' || view !== 'talk') return;
    if (document.getElementById('yb-gift-open')) return;
    var main = document.querySelector('.v676-talk-main');
    if (!main) return;
    var pid = (typeof S !== 'undefined' && S.love && S.love.activeHero) || (typeof window !== 'undefined' && window.__talkPanelFor);
    if (!pid) return;
    var row = document.createElement('div');
    row.style.cssText = 'margin:10px 0 2px';
    row.innerHTML = '<button class="btn outline" id="yb-gift-open" style="width:100%">プレゼントを渡す</button>';
    row.querySelector('button').addEventListener('click', function(){ lastResult = ''; openGiftPanel(pid); });
    main.appendChild(row);
  } catch (e) {}
}
function boot(){
  injectButton();
  try {
    var mo = new MutationObserver(function(){ injectButton(); });
    mo.observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  } catch (e) {}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
})();
