# Tarjeta con la captura del perfil (recortada: foto, nombre, cifras y bio; sin el panel de estadísticas)
from PIL import Image, ImageDraw, ImageFilter
im = Image.open('brutos/perfil.png').convert('RGB').crop((0, 345, 1179, 1098))
W = 880; im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
r = 36; m = Image.new('L', im.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, *im.size), r, fill=255)
can = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0))
x, y = (1080 - W) // 2, 1180
sh = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((x, y + 14, x + W, y + im.height + 14), r, fill=(0, 0, 0, 90))
can = Image.alpha_composite(can, sh.filter(ImageFilter.GaussianBlur(22)))
can.paste(im, (x, y), m); can.save('tarjeta-perfil.png')
print(im.size)
