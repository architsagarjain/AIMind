# Grades a Poly Haven "pure sky" tonemapped JPG into the walk's evening sky.
# Usage: python3 scripts/sky/grade.py evening_road_01_puresky.jpg public/walk/sky-evening.jpg 3072
# Source: https://polyhaven.com/a/evening_road_01_puresky (CC0)
import sys
from PIL import Image
import numpy as np
Image.MAX_IMAGE_PIXELS = None
src, out, W = sys.argv[1], sys.argv[2], int(sys.argv[3])
CROP = 0.56  # keep zenith to a little below the horizon
im = Image.open(src).convert('RGB').resize((W, W // 2), Image.LANCZOS)
a = np.asarray(im).astype(np.float64) / 255.0
H = a.shape[0]
a = a[: int(H * CROP)]
lum = a @ np.array([0.2126, 0.7152, 0.0722])
# stretch contrast so clouds read, then lift
lo, hi = np.percentile(lum, 2), np.percentile(lum, 99.7)
t = np.clip((lum - lo) / (hi - lo), 0, 1)
t = t ** 0.85
def hexc(h): return np.array([int(h[i:i+2], 16) for i in (1, 3, 5)]) / 255.0
stops_top = [(0.0, hexc('#6F6E8C')), (0.45, hexc('#B99BA6')), (0.75, hexc('#F0C3A2')), (1.0, hexc('#FFF0DC'))]
stops_hor = [(0.0, hexc('#9A7A78')), (0.45, hexc('#E8996A')), (0.75, hexc('#FDBF86')), (1.0, hexc('#FFF4DF'))]
def gmap(t, stops):
    outc = np.zeros(t.shape + (3,))
    for (p0, c0), (p1, c1) in zip(stops, stops[1:]):
        m = (t >= p0) & (t <= p1)
        f = ((t - p0) / (p1 - p0))[..., None]
        outc[m] = (c0 + (c1 - c0) * f)[m]
    return outc
rows = np.linspace(0, CROP, a.shape[0])[:, None]   # 0 zenith .. 0.5 horizon
hz = np.clip((rows - 0.12) / 0.38, 0, 1) ** 1.4       # 0 high up -> 1 at horizon
hz = hz[..., None]
g = gmap(t, stops_top) * (1 - hz) + gmap(t, stops_hor) * hz
# keep a touch of the photo's own colour variation
g = g * 0.85 + a * 0.15
# lift overall brightness a little
g = 1 - (1 - g) * (0.88 - 0.17 * hz)
Image.fromarray((np.clip(g, 0, 1) * 255).astype(np.uint8)).save(out, quality=84, optimize=True, progressive=True)
hr = int(a.shape[0] * 0.5 / CROP)
print('saved', out, g.shape, 'horizon colour', (g[hr-12:hr-2].mean((0, 1)) * 255).round())
