#!/usr/bin/env python3
"""宵星: ちび・立ち絵PNGをWebP q90化する一回限りの変換。

- assets/ART_V2/chibi/*.png          -> 同名 .webp（q90）、PNG削除
- assets/ART_V2/full_body/*.png      -> 同名 .webp（q90）、PNG削除
  ただし白フチ修正済みWebPがある8人は、古いPNGで上書きせず PNG削除のみ。
  （tomita_natsuki 等。js/heroines_v1100_wire.js の fringefix 一覧と同一）
- rui/kaori/suzune は表示中がPNGのため、変換結果で未使用WebPを置き換える。
元のPNGはGit履歴に残る。
"""
import os, sys
from PIL import Image

ROOT = sys.argv[1] if len(sys.argv) > 1 else '.'
FRINGEFIX = {'tomita_natsuki','yukishiro_mafuyu','kudo_karin','kondo_momiji',
             'tsurumi_asahi','fushimi_chigusa','otowa_yuko','takamine_sayaka'}
stats = []
for rel in ('assets/ART_V2/chibi', 'assets/ART_V2/full_body'):
    d = os.path.join(ROOT, rel)
    conv = drop = 0; before = after = 0
    for f in sorted(os.listdir(d)):
        if not f.endswith('.png'):
            continue
        p = os.path.join(d, f); before += os.path.getsize(p)
        stem = f[:-4]
        if rel.endswith('full_body') and stem in FRINGEFIX:
            assert os.path.exists(os.path.join(d, stem + '.webp')), stem
            os.remove(p); drop += 1; continue
        im = Image.open(p)
        out = os.path.join(d, stem + '.webp')
        im.save(out, 'WEBP', quality=90, method=4)
        after += os.path.getsize(out)
        os.remove(p); conv += 1
    stats.append((rel, conv, drop, before, after))
    print(f"{rel}: converted={conv} png_dropped_fringefix={drop} "
          f"png={before/1e6:.1f}MB webp={after/1e6:.1f}MB")
print('TOTAL converted=%d dropped=%d' % (sum(s[1] for s in stats), sum(s[2] for s in stats)))
