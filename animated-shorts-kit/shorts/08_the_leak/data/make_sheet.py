#!/usr/bin/env python3
"""Contact sheet for the 08_the_leak stills: 18 frames -> 1 labelled grid jpg."""
import sys
from PIL import Image, ImageDraw

SRC = '/tmp/stills08'
FRAMES = [35, 165, 300, 390, 456, 510, 570, 600, 660, 738, 780, 849, 900, 954, 1050, 1215, 1260, 1320]
LABELS = {35: 'hook', 165: 'hero', 300: 'boss', 390: 'shelf-a', 456: 'shelf-b', 510: 'con', 570: 'fire-a',
          600: 'fire-b', 660: 'phones', 738: 'who', 780: 'caves-a', 849: 'caves-b', 900: 'opens-a',
          954: 'opens-b', 1050: 'yousee', 1215: 'confess-a', 1260: 'confess-b', 1320: 'sting'}
COLS, W, H = 6, 270, 480
rows = (len(FRAMES) + COLS - 1) // COLS
S = Image.new('RGB', (COLS * W, rows * (H + 24)), '#101010')
d = ImageDraw.Draw(S)
for i, f in enumerate(FRAMES):
    im = Image.open(f'{SRC}/f{f:04d}.png').resize((W, H))
    x, y = (i % COLS) * W, (i // COLS) * (H + 24)
    S.paste(im, (x, y + 24))
    d.text((x + 6, y + 5), f'f{f} {LABELS[f]}', fill='#ffd24a')
S.save('/home/z/my-project/kit07/animated-shorts-kit/shorts/08_the_leak/data/v1_sheet.jpg', quality=88)
print('sheet saved')
