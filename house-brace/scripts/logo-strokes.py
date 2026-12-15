"""
Traces the pen strokes of the House Brace wordmark, so the home hero can draw
it in as if it were being written.

It thins the logo's shape down to its centre lines, splits them into strokes,
and writes each stroke's path, width and timing to src/lib/logo-strokes.json.
The hero draws those strokes in order, left to right, and masks them with the
logo itself, so only the logo's own shape ever shows.

The output is committed, so building the site needs no Python. Run this again
only if assets/logo/house-brace-logo-white.png changes:

    python3 -m venv .venv && .venv/bin/pip install scikit-image
    .venv/bin/python scripts/logo-strokes.py
"""

import json
import math
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt
from skimage.morphology import skeletonize

ROOT = Path(__file__).resolve().parent.parent
LOGO = ROOT / "assets/logo/house-brace-logo-white.png"
OUT = ROOT / "src/lib/logo-strokes.json"

SCALE = 4  # trace at 4x for smoother centre lines
START = 0.35  # seconds before the first stroke
SWEEP = 2.3  # seconds for the pen to travel from the left edge to the right
SPEED = 380  # logo units per second along a stroke
MIN_LEN = 3  # drop specks shorter than this (logo units)

alpha = Image.open(LOGO).split()[-1]
width, height = alpha.size
big = alpha.resize((width * SCALE, height * SCALE), Image.BICUBIC)
shape = np.asarray(big) > 110
skeleton = skeletonize(shape)
thickness = distance_transform_edt(shape)

# Skeleton pixels as a graph. A diagonal step is skipped where two straight
# steps already join the same pixels, so corners don't look like forks.
pixels = set(zip(*np.nonzero(skeleton)))
STEPS = [(-1, 0), (1, 0), (0, -1), (0, 1), (-1, -1), (-1, 1), (1, -1), (1, 1)]


def neighbours(p):
    y, x = p
    out = []
    for dy, dx in STEPS:
        q = (y + dy, x + dx)
        if q not in pixels:
            continue
        if dy and dx and ((y + dy, x) in pixels or (y, x + dx) in pixels):
            continue
        out.append(q)
    return out


graph = {p: neighbours(p) for p in pixels}
nodes = {p for p, n in graph.items() if len(n) != 2}

# Walk every chain of pixels between two nodes (or round a closed loop).
seen = set()
chains = []


def walk(start, nxt):
    chain = [start, nxt]
    seen.add(frozenset((start, nxt)))
    prev, cur = start, nxt
    while cur not in nodes:
        step = [q for q in graph[cur] if q != prev and frozenset((cur, q)) not in seen]
        if not step:
            break
        prev, cur = cur, step[0]
        seen.add(frozenset((prev, cur)))
        chain.append(cur)
        if cur == start:
            break
    return chain


for n in nodes:
    for m in graph[n]:
        if frozenset((n, m)) not in seen:
            chains.append(walk(n, m))
for p in pixels:  # closed loops with no node on them
    for m in graph[p]:
        if frozenset((p, m)) not in seen:
            chains.append(walk(p, m))


def simplify(points, eps):
    """Ramer-Douglas-Peucker."""
    if len(points) < 3:
        return points
    (x0, y0), (x1, y1) = points[0], points[-1]
    dx, dy = x1 - x0, y1 - y0
    norm = math.hypot(dx, dy) or 1e-9
    far, index = 0.0, 0
    for i, (x, y) in enumerate(points[1:-1], 1):
        dist = abs(dy * x - dx * y + x1 * y0 - y1 * x0) / norm if norm > 1e-6 else math.hypot(x - x0, y - y0)
        if dist > far:
            far, index = dist, i
    if far <= eps:
        return [points[0], points[-1]]
    return simplify(points[: index + 1], eps)[:-1] + simplify(points[index:], eps)


def smooth_path(points):
    """A Catmull-Rom curve through the points, as cubic Beziers."""
    f = lambda v: f"{v:.2f}".rstrip("0").rstrip(".")
    if len(points) == 2:
        (a, b), (c, d) = points
        return f"M{f(a)} {f(b)}L{f(c)} {f(d)}"
    out = [f"M{f(points[0][0])} {f(points[0][1])}"]
    pts = [points[0]] + points + [points[-1]]
    for i in range(1, len(pts) - 2):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[i + 1], pts[i + 2]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        out.append(f"C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}")
    return "".join(out)


strokes = []
for chain in chains:
    points = [((x + 0.5) / SCALE, (y + 0.5) / SCALE) for y, x in chain]
    length = sum(math.dist(a, b) for a, b in zip(points, points[1:]))
    if length < MIN_LEN:
        continue
    if points[0][0] > points[-1][0]:  # draw each stroke left to right
        points.reverse()
    radius = max(thickness[y, x] for y, x in chain) / SCALE
    points = simplify(points, 0.35)
    strokes.append(
        {
            "d": smooth_path(points),
            "length": length,
            "width": 2 * radius + 1.6,
            "left": min(p[0] for p in points),
        }
    )

left = min(s["left"] for s in strokes)
right = max(s["left"] for s in strokes)
strokes.sort(key=lambda s: s["left"])
data = {
    "width": width,
    "height": height,
    "strokes": [
        {
            "d": s["d"],
            # Dash a little longer than the stroke, so the end is never cut off.
            "l": round(s["length"] * 1.08 + 2, 1),
            "w": round(s["width"], 2),
            "delay": round(START + SWEEP * (s["left"] - left) / (right - left), 3),
            "dur": round(min(1.1, max(0.18, s["length"] / SPEED)), 3),
        }
        for s in strokes
    ],
}
data["end"] = round(max(s["delay"] + s["dur"] for s in data["strokes"]), 3)
OUT.write_text(json.dumps(data, separators=(",", ":")) + "\n")
print(f"{len(data['strokes'])} strokes, drawn by {data['end']}s -> {OUT.relative_to(ROOT)}")
