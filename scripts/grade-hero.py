import numpy as np, sys
from PIL import Image, ImageFilter
im = Image.open("src.jpg").convert("RGB").crop((0,0,3840,1860))
a = np.asarray(im).astype(np.float32)/255
L = (0.2126*a[...,0]+0.7152*a[...,1]+0.0722*a[...,2])
# local contrast normalise luminance to full range
lo, hi = np.percentile(L, 1), np.percentile(L, 99.5)
Ln = np.clip((L-lo)/(hi-lo), 0, 1)
# gradient map: deep slate -> dusty blue -> warm rose -> peach cream
stops = np.array([0.0, 0.35, 0.62, 0.82, 1.0])
cols = np.array([[22,30,44],[70,96,122],[150,140,150],[226,170,140],[250,226,200]])/255
g = np.stack([np.interp(Ln, stops, cols[:,c]) for c in range(3)], -1)
# sky (bluish, mid L) keeps a cooler teal: weight by original blueness
blue = np.clip((a[...,2]-a[...,0])*4, 0, 1)[...,None]
sky = np.array([96,128,150])/255 * (0.6+0.6*Ln[...,None])
g = g*(1-0.55*blue*(Ln[...,None]<0.7)) + sky*0.55*blue*(Ln[...,None]<0.7)
out = 0.8*g + 0.2*a
# soft glow on highlights for a painterly bloom
o = Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8))
glow = np.asarray(o.filter(ImageFilter.GaussianBlur(18))).astype(np.float32)/255
out = 1-(1-out)*(1-glow*0.18*Ln[...,None])
o = Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8)).resize((2880,1395), Image.LANCZOS)
o.save(sys.argv[1], quality=86, optimize=True, progressive=True)
o.resize((960,465)).save("prev.jpg", quality=80)
