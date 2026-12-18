/* 宵星の契約者 ちびキャラ戦闘表示 v1.9 46人対応 (stage-safe merge)
 * 戦闘のロジックには触らない「見た目だけ」の部品。
 * 戦闘エンジン側は、行動のたびに attack / hurt / glow などを呼ぶだけでよい。
 * 層の構造: .yc-slot(位置) > .yc-actor(行動の動き) > img(待機の呼吸)
 * ※ 動きは img ではなく親の層にかける(img の呼吸アニメと transform がぶつかるため)
 */
(function(){
  'use strict';
  // ちびキャラ画像があるキャラ(追加したらここに足すだけ)
  var CHIBI_IDS = ['reina','akane','aoi','chinatsu','nagi','momoka','milku',
                   'hiyori','koyori','kirari','maron',  // ひより・こより・きらり・まろん
                   'suiran','cocoa','ageha','lilith',  // 翠蘭・ここあ・あげは・リリス
                   'yui','riko','koharu','luna','mio','jun',  // 結衣・莉子・小春・ルナ・ミオ・ジュン
                   'shizuku','shino','makoto','kyoko','fumika',  // しずく・シノ・真琴・響子・文香
                   'ena','mai','shio','marin','noel','yume',  // エナ・舞・汐・マリン・ノエル・ゆめ
                   'tsubaki','kaede','erika','kaname',  // 椿・楓・エリカ・カナメ
                   'aika','airi','akagi_akari','aki','ando_rio','anzai_rin','arisa','asuka','ayane','ayu','azusa','chako','chiaki','chihiro','chikage','chisato','chitose','chiyozaki_suzuha','chizuru','emiri','fujiwara_shouko','fuyutsuki_haru','ginjo_cecil','haruka','haruno_hana','hasegawa_honoka','hatsune','hayakawa_aoba','himari','himeka','himeno','hinako','honjo_iroha','hono','hoshimiya_nemu','ichijo_maki','kanna','kanoko','kanon','kaori','karen','kasumi','kawaguchi_mana','kazusa','kei','kirie','kohaku','kokoro','komachi','komiya_anna','komugi','konatsu','kondo_momiji','kotoha','kozue','kudo_karin','kumano_miku','kuromiya_sera','kurose_noa','kurumi','leona','lira','madoka','mahiru','manatsu','mao','mashiro','maya','michiru','miharu','mikan','miki','mikoto','mimi','minami','minase_ririka','minto','mira','mirei','misaki','mitsuki','miura_nanami','miyabi','miyu','mizore','mizuno_miyuki','moe','nagomi','nana','nanoka','nao','natsukawa_yu','nekomiya_rara','nene','nishizawa_shiori','nodoka','noi','nonoka','noriko','nozomi','onishi_ria','raimu','ramu','ran','rara','reika','ren','ribon','rinka','rion','risa','rise','ritsu','roze','rui','ruru','ryo','sakakibara_kaho','sakura','sakuraba_renka','sanae','satsuki','sawada_sango','segawa_rei','seira','seri','setsuna','shieru','shigure',  // 新規ちび追加分
                   'shimotsuki_kirara','shinoda_mei','shiromiya_kotori','sora','subaru','sumika','sumire','suzumiya_mia','suzune','takashiro_ruka','tamaki','tia','todo_megumi','tokiwa_aone','tomoe','towa','tsukasa','tsukimiya_ayaka','tsumugi','ueda_kana','ui','urara','wakaba','yozakura_riri','yue','yukari','yukino','yumemiya_yua','yuna','yura','yuria','yuriko','yuu',  // 新規ちび追加分（残り33人）
                   'tanabe_hinata','yano_sana','kuroda_yuki','futaba_hiiro','futaba_shiroha','hasebe_kairi','hayashi_meirei','ishikawa_an','miyoshi_amane','oikawa_shion','ogawa_haruhi','shirai_tsubasa','tomita_natsuki','yasuhara_ito','yanagida_kotone','ninomiya_sayo','suzuhara_hinano','enomoto_sara','mishima_yuuka',  // 新規21人
                   'saki','yuzu','reiko','chiyo','sena','mizuki','meru','kagari','nazuna','anzu','natsume','hotaru','minori','ichika','saeko','juri','takizawa_eri','takagi_amu',
                   'kaname_sky','kaname_star','erika_sky','erika_star','tsubaki_sky','tsubaki_star','kaede_sky','kaede_star',
                   'ruru_sky','ruru_star','kei_sky','kei_star','rara_sky','rara_star','ryo_sky','ryo_star',
                   'momoka_sky','momoka_star','milku_sky','milku_star','akane_sky','akane_star','aoi_sky','aoi_star','reina_sky','reina_star','chinatsu_sky','chinatsu_star','koharu_sky','koharu_star','lilith_sky','lilith_star','shio_sky','shio_star','koyori_sky','koyori_star','marin_sky','marin_star','riko_sky','riko_star','noel_sky','hinako_sky','hinako_star','lira_sky','lira_star','nonoka_sky','nonoka_star','kohaku_sky','kohaku_star','noel_star','mio_sky','mio_star','jun_sky','jun_star','yume_sky','yume_star','shino_sky','shino_star','hiyori_sky','hiyori_star','ageha_sky','ageha_star','kirari_sky','kirari_star','maron_sky','maron_star','yui_sky','yui_star','shizuku_sky','shizuku_star','suiran_sky','suiran_star','kyoko_sky','kyoko_star','cocoa_sky','cocoa_star','mai_sky','mai_star','luna_sky','luna_star','makoto_sky','makoto_star','fumika_sky','fumika_star','ena_sky','ena_star','nagi_sky','nagi_star','raimu_sky','raimu_star','yuria_sky','yuria_star','leona_sky','leona_star','mimi_sky','mimi_star','tia_sky','tia_star','kanon_sky','kanon_star','mikoto_sky','mikoto_star','sakura_sky','sakura_star','subaru_sky','subaru_star','mira_sky','mira_star','nozomi_sky','nozomi_star','tomoe_sky','tomoe_star','saki_sky','saki_star','yuzu_sky','yuzu_star','anzu_sky','anzu_star','reiko_sky','reiko_star','chiyo_sky','chiyo_star','nazuna_sky','nazuna_star','sena_sky','sena_star','mizuki_sky','mizuki_star','meru_sky','meru_star','kagari_sky','kagari_star','chihiro_sky','chihiro_star','karen_sky','karen_star','miyabi_sky','miyabi_star','sanae_sky','sanae_star','kurumi_sky','kurumi_star','ritsu_sky','ritsu_star','towa_sky','towa_star','yuriko_sky','yuriko_star','natsume_sky','natsume_star','hotaru_sky','hotaru_star','minori_sky','minori_star','ichika_sky','ichika_star','juri_sky','juri_star','saeko_sky','saeko_star','kaori_sky','kaori_star','rui_sky','rui_star','suzune_sky','suzune_star','chikage_sky','chikage_star','sumire_sky','sumire_star','wakaba_sky','wakaba_star','mitsuki_sky','mitsuki_star','komugi_sky','komugi_star','haruka_sky','haruka_star','kirie_sky','kirie_star','urara_sky','urara_star','mizore_sky','mizore_star','ayane_sky','ayane_star','miyu_sky','miyu_star','arisa_sky','arisa_star','kotoha_sky','kotoha_star','yukino_sky','yukino_star','nene_sky','nene_star','yukari_sky','yukari_star','chisato_sky','chisato_star','kanoko_sky','kanoko_star','nao_sky','nao_star','miki_sky','miki_star','mao_sky','mao_star','himeka_sky','himeka_star','misaki_sky','misaki_star','himari_sky','himari_star','risa_sky','risa_star','minami_sky','minami_star','noriko_sky','noriko_star','kozue_sky','kozue_star','yuu_sky','yuu_star','tsukasa_sky','tsukasa_star','azusa_sky','azusa_star','rion_sky','rion_star','komachi_sky','komachi_star','seira_sky','seira_star','aika_sky','aika_star','moe_sky','moe_star','momoka_work','milku_work','koharu_work','lilith_work','shio_work','koyori_work','marin_work','riko_work','noel_work','mio_work','jun_work','yume_work','shino_work','chako_sky','chako_star','sora_sky','sora_star','tamaki_sky','tamaki_star','yuna_sky','yuna_star','hiyori_work','ageha_work','kirari_work','maron_work','yui_work','shizuku_work','suiran_work','kyoko_work','cocoa_work','mai_work','luna_work','fumika_work','ena_work','akane_work','reina_work','aoi_work','chinatsu_work','nagi_work','saki_work','yuzu_work','anzu_work','reiko_work','chiyo_work','nazuna_work','sena_work','mizuki_work','meru_work','kagari_work','chihiro_work','karen_work','miyabi_work','sanae_work','kurumi_work','ritsu_work','towa_work','yuriko_work','natsume_work','hotaru_work','minori_work','kazusa_sky','kazusa_star','maya_sky','maya_star','nana_sky','nana_star','roze_sky','roze_star','chidori_hibari_sky','chidori_hibari_star','hamano_soyoka_sky','hamano_soyoka_star','taiga_temari_sky','taiga_temari_star','toda_izumi_sky','toda_izumi_star','yukishiro_mafuyu_sky','yukishiro_mafuyu_star','manatsu_sky','manatsu_star','ren_sky','ren_star','chitose_sky','chitose_star','mikan_sky','mikan_star','mahiru_sky','mahiru_star','airi_sky','airi_star','shieru_sky','shieru_star','tsumugi_sky','tsumugi_star','mirei_sky','mirei_star','ui_sky','ui_star','miharu_sky','miharu_star','konatsu_sky','konatsu_star','rinka_sky','rinka_star','michiru_sky','michiru_star','ran_sky','ran_star','rise_sky','rise_star','satsuki_sky','satsuki_star','chizuru_sky','chizuru_star','kokoro_sky','kokoro_star','kasumi_sky','kasumi_star','ayu_sky','ayu_star','honjo_iroha_sky','honjo_iroha_star','asuka_sky','asuka_star','kanna_sky','kanna_star','ramu_sky','ramu_star','noi_sky','noi_star','sumika_sky','sumika_star','reika_sky','reika_star','hono_sky','hono_star','nodoka_sky','nodoka_star','aki_sky','aki_star','shigure_sky','shigure_star','mashiro_sky','mashiro_star','yura_sky','yura_star','setsuna_sky','setsuna_star','emiri_sky','emiri_star','yue_sky','yue_star','madoka_sky','madoka_star','seri_sky','seri_star','hatsune_sky','hatsune_star','minto_sky','minto_star','nagomi_sky','nagomi_star','ribon_sky','ribon_star','chiaki_sky','chiaki_star','himeno_sky','himeno_star','nanoka_sky','nanoka_star','sakakibara_kaho_sky','sakakibara_kaho_star','minase_ririka_sky','minase_ririka_star','tokiwa_aone_sky','tokiwa_aone_star','chiyozaki_suzuha_sky','chiyozaki_suzuha_star','sakuraba_renka_sky','sakuraba_renka_star','ginjo_cecil_sky','ginjo_cecil_star','hasegawa_honoka_sky','hasegawa_honoka_star','nekomiya_rara_sky','nekomiya_rara_star','shiromiya_kotori_sky','shiromiya_kotori_star','hayakawa_aoba_sky','hayakawa_aoba_star','suzumiya_mia_sky','suzumiya_mia_star','yumemiya_yua_sky','yumemiya_yua_star','tsukimiya_ayaka_sky','tsukimiya_ayaka_star','kuromiya_sera_sky','kuromiya_sera_star','komiya_anna_sky','komiya_anna_star','hoshimiya_nemu_sky','hoshimiya_nemu_star','kumano_miku_sky','kumano_miku_star','ichijo_maki_sky','ichijo_maki_star','natsukawa_yu_sky','natsukawa_yu_star']; // SSR/UR衣装ちび（2026-12-01追加） // えり・あむ（2026-11-27追加） // クラブ組・追加ヒロイン
  // ユニットIDで呼ばれても、キャラIDの画像を使う
  var ALIASES = { hiyori:'hiyori', koyori:'koyori', kirari:'kirari', maron:'maron',
                  suiran:'suiran', cocoa:'cocoa', ageha:'ageha', lilith:'lilith',
                  yui:'yui', riko:'riko', koharu:'koharu', luna:'luna', mio:'mio', jun:'jun',
                  shizuku:'shizuku', shino:'shino', makoto:'makoto', kyoko:'kyoko', fumika:'fumika',
                  rico:'ena', mai:'mai', shio:'shio', marine:'marin', noel:'noel', yume:'yume',
                  tsubaki:'tsubaki', kaede:'kaede', erika:'erika', kaname:'kaname' };
  function key(id){ return ALIASES[id] || id; }
  var CHIBI_DIR = 'assets/ART_V2/chibi/';
  // 並び位置(left%, bottom%)。後列3・前列2。前列ほど手前(z-indexが上)
  var FORMATION = {
    1:[[18,20]],
    2:[[8,36],[22,10]],
    3:[[4,38],[22,40],[13,8]],
    4:[[4,40],[22,42],[9,8],[27,10]],
    5:[[2,40],[18,42],[34,40],[9,8],[26,10]]
  };
  var HIT_DELAY = 340; // 攻撃の動きで、相手に当たる瞬間(ms、等速のとき)

  function has(id){ return CHIBI_IDS.indexOf(key(id)) >= 0; }
  function src(id){ return CHIBI_DIR + key(id) + '_chibi.webp'; }
  function el(tag, cls){ var e=document.createElement(tag); if(cls) e.className=cls; return e; }
  function play(node, cls){
    node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls);
    node.addEventListener('animationend', function f(){ node.classList.remove(cls); node.removeEventListener('animationend', f); });
  }

  /* members: [{id, color, fallbackSrc, name}]  color=灯火の色、fallbackSrc=ちびが無いときの顔アイコン
   * options: {size:25(ステージ幅に対する%), speed:1, dir:画像フォルダ, onSelect:function(id){}} */
  function mount(stage, members, options){
    options = options || {};
    var speed = options.speed || 1;
    var size = options.size || 25;
    var dir = options.dir || CHIBI_DIR;
    stage.classList.add('yc-stage');
    var slots = {};
    var pos = FORMATION[Math.min(5, Math.max(1, members.length))];
    members.slice(0,5).forEach(function(m, i){
      var p = pos[i];
      var s = el('div','yc-slot');
      s.style.left = p[0]+'%'; s.style.bottom = p[1]+'%'; s.style.width = size+'%';
      s.style.zIndex = p[1] < 20 ? 20 : 10;
      s.style.setProperty('--yc-c', m.color || '#ffe9a8');
      var ring = el('div','yc-ring');
      var actor = el('div','yc-actor');
      var img = el('img');
      img.alt = ''; img.draggable = false;
      if(m.chibiSrc){ img.src = m.chibiSrc; }
      else if(has(m.id)){ img.src = dir + key(m.id) + '_chibi.webp'; }
      else { actor.classList.add('yc-fallback'); img.src = m.fallbackSrc || ''; }
      img.onerror = function(){ if(m.fallbackSrc && img.src.indexOf(m.fallbackSrc) < 0){ actor.classList.add('yc-fallback'); img.src = m.fallbackSrc; } };
      actor.appendChild(img);
      var hit = el('button','yc-hit'); hit.type='button';
      hit.setAttribute('aria-label', (m.name || m.id) + 'を選ぶ');
      hit.onclick = function(){ if(options.onSelect) options.onSelect(m.id); };
      s.appendChild(ring); s.appendChild(actor); s.appendChild(hit);
      stage.appendChild(s);
      slots[m.id] = {slot:s, actor:actor, pos:p};
    });
    stage.style.setProperty('--yc-speed', speed);

    function get(id){ return slots[id]; }
    function wait(ms){ return new Promise(function(r){ setTimeout(r, ms/speed); }); }

    var api = {
      /* 攻撃:前に跳ねる。戻り値のPromiseは「当たる瞬間」に解決する→そこでダメージ表示 */
      attack: function(id){ var o=get(id); if(!o) return Promise.resolve(); play(o.actor,'yc-attack'); return wait(HIT_DELAY); },
      /* 被ダメ:揺れて赤く光る */
      hurt: function(id){ var o=get(id); if(o) play(o.actor,'yc-hurt'); },
      /* 灯す:灯火の色で光り、光の粒が立ちのぼる */
      glow: function(id){
        var o=get(id); if(!o) return;
        play(o.actor,'yc-glow');
        for(var k=0;k<7;k++){
          var sp = el('div','yc-spark');
          sp.style.left = (25+Math.random()*45)+'%'; sp.style.bottom = (5+Math.random()*40)+'%';
          sp.style.animationDelay = (k*0.08/speed)+'s';
          o.slot.appendChild(sp);
          (function(n){ setTimeout(function(){ n.remove(); }, 1500/speed); })(sp);
        }
      },
      /* 灯火の状態のあいだ光る縁を出す(on=true/false) */
      setLit: function(id, on){ var o=get(id); if(o) o.slot.classList.toggle('yc-lit', !!on); },
      /* 手番・選択中の足元の輪 */
      setActive: function(id){ Object.keys(slots).forEach(function(k){ slots[k].slot.classList.toggle('yc-active', k===id); }); },
      /* 戦闘不能・復帰 */
      ko: function(id){ var o=get(id); if(o) o.slot.classList.add('yc-ko'); },
      revive: function(id){ var o=get(id); if(o) o.slot.classList.remove('yc-ko'); },
      /* 数字(kind: 'dmg' | 'heal') */
      popNumber: function(id, text, kind){
        var o=get(id); if(!o) return;
        var n = el('div','yc-num'+(kind==='heal'?' yc-heal':''));
        n.textContent = text;
        n.style.left = (o.pos[0] + size*0.35)+'%';
        n.style.bottom = (o.pos[1] + size*1.1)+'%';
        stage.appendChild(n);
        setTimeout(function(){ n.remove(); }, 950/speed);
      },
      setSpeed: function(x){ speed = x || 1; stage.style.setProperty('--yc-speed', speed); },
      /* 画像の枠を表示(確認用) */
      showFrames: function(on){ stage.classList.toggle('yc-frames', !!on); },
      destroy: function(){ Object.keys(slots).forEach(function(k){ slots[k].slot.remove(); }); slots = {}; }
    };
    return api;
  }

  window.YoiChibi = { ids: CHIBI_IDS, has: has, src: src, mount: mount, FORMATION: FORMATION };
})();
