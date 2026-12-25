#!/usr/bin/env python3
"""Makes thumbnails and reads each picture's backdrop colour (needs Pillow).

Run after `npm run images`, then `npm run build:pages`. Chapter pages use the backdrop
colour as their own background, so the picture melts into the page.
"""
import json, os, re
from PIL import Image

D = os.path.join(os.path.dirname(__file__), '..', 'images', 'biases')
os.makedirs(os.path.join(D, 'thumbs'), exist_ok=True)
grounds = {}
for f in os.listdir(D):
    m = re.fullmatch(r'bias-(\d+)\.(webp|png|jpg)', f)
    if not m: continue
    im = Image.open(os.path.join(D, f)).convert('RGB')
    w, h = im.size
    # median of a strip down the left edge: that is the side that meets the text
    px = sorted(im.crop((0, 0, w // 30, h)).resize((1, 64), Image.BOX).getdata(), key=sum)
    grounds[int(m[1])] = '#%02x%02x%02x' % px[len(px) // 2]
    im.resize((400, round(400 * h / w)), Image.LANCZOS).save(os.path.join(D, 'thumbs', m[1] + '.webp'), quality=80, method=6)
json.dump({str(k): grounds[k] for k in sorted(grounds)}, open(os.path.join(D, 'grounds.json'), 'w'), indent=1)
print(len(grounds), 'processed')
