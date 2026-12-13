"""W50 thumbnail with the owner's photo (decision 41: her face is allowed on thumbnails).
Usage: python3 thumb_face.py <background 1920x1080 still> <cutout.png (rembg, u2net_human_seg)> <out.jpg>
The cut-out sits on the right with a white rim and soft glow; a gentle grade only (no reshaping or smoothing)."""
import sys
from PIL import Image, ImageFilter, ImageEnhance, ImageChops
bg = Image.open(sys.argv[1]).convert('RGBA')
cut = Image.open(sys.argv[2]).convert('RGBA')
cut = cut.crop((0, 0, cut.width, int(cut.height * 0.86)))            # head to upper saree
H = 1150; cut = cut.resize((int(cut.width * H / cut.height), H), Image.LANCZOS)
rgb, a = cut.convert('RGB'), cut.getchannel('A')
# the photo's own left edge cuts her arm in a straight line: fade the left 180 px (below the shoulder) into the background,
# and keep the white rim off that edge
fade = Image.linear_gradient('L').rotate(90, expand=True).resize((180, cut.height))
edge = Image.new('L', cut.size, 255); top = int(cut.height * 0.42)
edge.paste(fade.crop((0, top, 180, cut.height)), (0, top))
edge = edge.filter(ImageFilter.GaussianBlur(6))
a_rim = ImageChops.multiply(a, edge.point(lambda v: 255 if v > 250 else 0))
a = ImageChops.multiply(a, edge)
rgb = ImageEnhance.Brightness(rgb).enhance(1.05); rgb = ImageEnhance.Contrast(rgb).enhance(1.06); rgb = ImageEnhance.Color(rgb).enhance(1.06)
cut = rgb.convert('RGBA'); cut.putalpha(a)
x, y = bg.width - cut.width + 60, bg.height - H + 70
rim = a_rim.filter(ImageFilter.MaxFilter(17)); glow = rim.filter(ImageFilter.GaussianBlur(28))
layer = Image.new('RGBA', bg.size, (0, 0, 0, 0))
g = Image.new('RGBA', cut.size, (255, 230, 120, 0)); g.putalpha(glow.point(lambda v: int(v * 0.9))); layer.alpha_composite(g, (x, y))
w = Image.new('RGBA', cut.size, (255, 255, 255, 0)); w.putalpha(rim); layer.alpha_composite(w, (x, y))
layer.alpha_composite(cut, (x, y))
bg.alpha_composite(layer)
bg.convert('RGB').resize((1280, 720), Image.LANCZOS).save(sys.argv[3], quality=93)
