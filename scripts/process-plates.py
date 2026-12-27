#!/usr/bin/env python3
"""Makes thumbnails and reads each picture's backdrop colour (needs Pillow).

Run after `npm run images`, then `npm run build:pages`. Chapter pages use the backdrop
colour as their own background, so the picture melts into the page.
"""
import json, os, re
from PIL import Image

D = os.path.join(os.path.dirname(__file__), '..', 'images', 'biases')
os.makedirs(os.path.join(D, 'thumbs'), exist_ok=True)
DOMAINS = [(0xff, 0xbb, 0x28), (0xff, 0x83, 0x62), (0x8f, 0xd0, 0xf5), (0x86, 0xcf, 0x97)]
grounds = {}
for f in os.listdir(D):
    m = re.fullmatch(r'bias-(\d+)\.(webp|png|jpg)', f)
    if not m: continue
    im = Image.open(os.path.join(D, f)).convert('RGB')
    w, h = im.size
    # The backdrop is one of the four domain colours. Take the median of its pixels along
    # the left edge, the side that meets the text; ignore any object that reaches the edge.
    def backdrop(img):
        groups = {}
        for px in img.getdata():
            d, home = min((sum((x - y) ** 2 for x, y in zip(px, c)), c) for c in DOMAINS)
            if d < 70 ** 2: groups.setdefault(home, []).append(px)
        return max(groups.values(), key=len, default=[])
    whole = backdrop(im.resize((60, 75), Image.BOX))
    home = min(DOMAINS, key=lambda c: sum((x - y) ** 2 for x, y in zip(whole[len(whole) // 2], c)))
    edge = [px for px in im.crop((0, 0, w // 30, h)).resize((2, 80), Image.BOX).getdata() if sum((x - y) ** 2 for x, y in zip(px, home)) < 70 ** 2]
    px = sorted(edge if len(edge) > 24 else whole, key=sum)
    grounds[int(m[1])] = '#%02x%02x%02x' % px[len(px) // 2]
    im.resize((400, round(400 * h / w)), Image.LANCZOS).save(os.path.join(D, 'thumbs', m[1] + '.webp'), quality=80, method=6)
json.dump({str(k): grounds[k] for k in sorted(grounds)}, open(os.path.join(D, 'grounds.json'), 'w'), indent=1)
print(len(grounds), 'processed')
