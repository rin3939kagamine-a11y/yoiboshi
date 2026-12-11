/* 宵星の契約者 RE:START Ver.1.09.1.57 — 人物の立ち絵はRの絵にそろえる。
 *
 * 2026-12-11に278人全員を照合したところ、大半はRと同じ絵だった一方、
 * 初期メンバー周辺ではSRの仕事衣装が人物立ち絵として残り、カナメ・エリカ・
 * 椿・楓などではRともSRとも別の絵が登録されていた。
 *
 * 各人物のRユニットが実際に表示する絵を unitArt() で引き、人物立ち絵の
 * 登録先 ART_V2.full_body をそこへそろえる。R・SR・SSR・URのカード絵そのもの、
 * 物語用の上半身・表情、セーブ、確率、戦闘計算は変更しない。
 *
 * ジュリはR専用絵の登録がなく、R表示が同じ元絵の上半身切り抜きへ
 * フォールバックしていたため、Ver.1.09.1.59でR側へ全身絵を登録した。
 * 下の上半身判定は、今後同じ登録漏れが出ても全身を落とさないための保険。
 */
(function standingArtIsR() {
  'use strict';
  if (typeof ART_V2 === 'undefined' || !ART_V2.full_body ||
      typeof PEOPLE === 'undefined' || typeof UNITS === 'undefined' ||
      typeof unitArt !== 'function') return;

  var changed = [];
  var keptFullBody = [];

  Object.keys(PEOPLE).forEach(function (personId) {
    var r = UNITS.find(function (u) {
      return u.person === personId && u.rarity === 'R' && !u.id.endsWith('_trial');
    });
    if (!r) return;

    var art = unitArt(r, 'portrait');
    if (!art) return;

    // R専用絵がなく上半身へ落ちている人物は、同じ元絵の全身を残す。
    if (art.indexOf('/ART_V2/upper_body/') !== -1) {
      keptFullBody.push(personId);
      return;
    }

    if (ART_V2.full_body[personId] !== art) {
      ART_V2.full_body[personId] = art;
      changed.push(personId);
    }
  });

  window.YoiStandingR = Object.freeze({
    version: '1.09.1.59',
    changed: Object.freeze(changed.slice()),
    keptFullBody: Object.freeze(keptFullBody.slice())
  });
})();
