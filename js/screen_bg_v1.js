'use strict';
/* ガチャ・編成・交流の背景を、ストーリーと同じ背景絵にするためのモジュール。
   景色は商店街の夕方（ゲームの夕景）。白いパネルが読めるよう、薄い白を重ねる。 */
(() => {
  const VIEWS = { gacha: 1, roster: 1, talk: 1 };
  const BG = 'assets/ART_V2/backgrounds/bg_shotengai_dusk.webp';
  function ensureLayer() {
    if (!document.getElementById('screen-bg-style')) {
      const st = document.createElement('style');
      st.id = 'screen-bg-style';
      st.textContent =
        '#screen-bg-layer{position:fixed;inset:0;z-index:0;background-size:cover;background-position:center 28%;display:none}'
        + '#screen-bg-layer::after{content:"";position:absolute;inset:0;background:rgba(244,248,255,.5)}'
        + '#app{position:relative;z-index:1}';
      document.head.appendChild(st);
    }
    let el = document.getElementById('screen-bg-layer');
    if (!el) {
      el = document.createElement('div');
      el.id = 'screen-bg-layer';
      document.body.insertBefore(el, document.body.firstChild);
    }
    return el;
  }
  const _render = render;
  render = function () {
    const r = _render.apply(this, arguments);
    try {
      const el = ensureLayer();
      if (typeof view !== 'undefined' && VIEWS[view]) {
        el.style.backgroundImage = 'url("' + BG + '")';
        el.style.display = 'block';
      } else {
        el.style.display = 'none';
      }
    } catch (_) {}
    return r;
  };
})();
