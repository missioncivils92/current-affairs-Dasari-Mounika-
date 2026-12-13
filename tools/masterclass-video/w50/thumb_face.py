"""W50 thumbnail with the owner's photo (decision 41: her face is allowed on thumbnails; owner chose the full-length
photo on 13 Dec). Usage: python3 thumb_face.py <background 1920x1080 still> <cutout.png> <out.jpg> [crop fraction, e.g. 0.68 = knees up]
The cut-out (rembg u2net_human_seg, cropped to the person) stands on the right, full length, with a white rim and a
soft glow; the photo's straight bottom edge fades into the background. Gentle grade only: no reshaping or smoothing."""
import sys
from PIL import Image, ImageFilter, ImageEnhance, ImageChops
bg = Image.open(sys.argv[1]).convert('RGBA')
cut = Image.open(sys.argv[2]).convert('RGBA')
CROP = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0           # keep the top part (0.7 = knees up)
cut = cut.crop((0, 0, cut.width, int(cut.height * CROP)))
H = 1060 if CROP >= 1 else 1080; cut = cut.resize((int(cut.width * H / cut.height), H), Image.LANCZOS)
rgb, a = cut.convert('RGB'), cut.getchannel('A')
a = a.point(lambda v: 0 if v < 90 else min(255, int((v - 90) * 255 / 120)))   # drop the matting haze around the figure
a = a.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
rgb = ImageEnhance.Brightness(rgb).enhance(1.05); rgb = ImageEnhance.Contrast(rgb).enhance(1.06); rgb = ImageEnhance.Color(rgb).enhance(1.05)
fade = Image.linear_gradient('L').transpose(Image.FLIP_TOP_BOTTOM).resize((cut.width, 110))   # bottom 110 px: opaque → clear
edge = Image.new('L', cut.size, 255); edge.paste(fade, (0, H - 110))
a_rim = ImageChops.multiply(a, edge.point(lambda v: 255 if v > 250 else 0)); a = ImageChops.multiply(a, edge)
cut = rgb.convert('RGBA'); cut.putalpha(a)
x, y = (1880 - cut.width - 120, bg.height - H + 30) if CROP >= 1 else (1920 - cut.width - 90, bg.height - H + 10)
rim = a_rim.filter(ImageFilter.MaxFilter(13)); glow = rim.filter(ImageFilter.GaussianBlur(26))
pad = 40; layer = Image.new('RGBA', bg.size, (0, 0, 0, 0))
g = Image.new('RGBA', cut.size, (255, 230, 120, 0)); g.putalpha(glow.point(lambda v: int(v * 0.9))); layer.alpha_composite(g, (x, y))
w = Image.new('RGBA', cut.size, (255, 255, 255, 0)); w.putalpha(rim); layer.alpha_composite(w, (x, y))
layer.alpha_composite(cut, (x, y)); bg.alpha_composite(layer)
bg.convert('RGB').resize((1280, 720), Image.LANCZOS).save(sys.argv[3], quality=93)
