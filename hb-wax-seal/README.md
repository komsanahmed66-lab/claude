# HB wax-seal animation

A 9-second, 1080×1350 (4:5) 30 fps loop for Instagram: green wax drips onto an
ivory envelope, a green-handled stamp presses it, and lifts to reveal the
embossed **HB** monogram.

It is a 3D render made in Blender (Cycles), with no AI video. The monogram
pressed into the wax is built from `assets/hb_logo.png`.

## Palette (from the logo)
| Element | Colour |
|---|---|
| Wax, stamp handle, envelope edge paint | deep green (logo background `#04130E`, lifted so the wax reads) |
| Table / background surface | logo green `#04130E` |
| Envelope | ivory (logo ink `#F9F8F6`) |
| Stamp head | polished silver |

## Re-rendering
```bash
uv venv bl && uv pip install --python bl/bin/python bpy==5.3.1 numpy pillow scipy
bl/bin/python src/logo_prep.py assets/hb_logo.png src/logo_sdf.npy
bl/bin/python src/seal.py --out frames --samples 16 --fstop 40     # all 270 frames
bl/bin/python src/seal.py --out test --frames 42,187,241 --pct 50  # quick look
ffmpeg -framerate 30 -i frames/f_%04d.png -vf "vignette=angle=0.38,noise=c0s=3:c0f=t+u,format=yuv420p" \
       -c:v libx264 -crf 15 -movflags +faststart hb_wax_seal.mp4
```
The colours are at the top of `src/seal.py` (`GREEN_WAX`, `SILVER`, …). The
beat timings are in `stamp_pose()` and `DROPS`.
