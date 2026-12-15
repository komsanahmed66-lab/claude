import numpy as np, sys
from PIL import Image
from scipy import ndimage as ndi
src = sys.argv[1]; out = sys.argv[2]
im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(np.float32)
L = a.mean(2)
alpha = np.clip((L - 30) / (235 - 30), 0, 1)
ys, xs = np.where(alpha > 0.5)
m = 12
x0, x1, y0, y1 = xs.min()-m, xs.max()+m, ys.min()-m, ys.max()+m
crop = alpha[y0:y1+1, x0:x1+1]
UP = 4
h, w = crop.shape
up = np.asarray(Image.fromarray((crop*255).astype(np.uint8)).resize((w*UP, h*UP), Image.LANCZOS)).astype(np.float32)/255
inside = up > 0.45
din = ndi.distance_transform_edt(inside)
dout = ndi.distance_transform_edt(~inside)
sdf = (din - dout) / UP          # in original-logo pixels, + inside
np.save(out, sdf.astype(np.float32))
print('logo crop px', w, h, 'aspect', w/h)
# preview: thickened relief profile
thick = 1.3
hgt = np.clip((sdf + thick + 0.6) / 2.6, 0, 1); hgt = hgt*hgt*(3-2*hgt)
Image.fromarray((hgt*255).astype(np.uint8)).resize((w*2, h*2)).save(out.replace('.npy', '_preview.png'))
