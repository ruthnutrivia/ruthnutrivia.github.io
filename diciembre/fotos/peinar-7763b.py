# Pasos IMG_7763b: python3 retoque-7763b.py IMG_7763b-original.jpg tmp.jpg y luego python3 peinar-7763b.py tmp.jpg IMG_7763b.jpg /tmp/mascara.png
# Pasos IMG_7763b: python3 retoque-7762.py IMG_7763b-original.jpg IMG_7763b.jpg y luego python3 peinar.py IMG_7763b.jpg IMG_7763b.jpg /tmp/mascara.png
# Quita los pelos sueltos («electrocutados») que se ven contra la pared en IMG_7763b:
# fuera de la silueta limpia de la melena, los pelos se sustituyen por la pared (ajustada como degradado suave).
import cv2, numpy as np, sys
im = cv2.imread(sys.argv[1]); H, W = im.shape[:2]
g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
ycc = cv2.cvtColor(im, cv2.COLOR_BGR2YCrCb)
piel = cv2.dilate(((ycc[..., 1] > 138) & (g < 230)).astype(np.uint8), np.ones((15, 15), np.uint8))
pelo = (cv2.GaussianBlur(g, (0, 0), 3) < 95).astype(np.uint8)
pelo = cv2.morphologyEx(pelo, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31)))
pelo = cv2.dilate(pelo, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
x0, x1, y0, y1 = 600, 1500, 440, 1440
zona = np.zeros((H, W), np.uint8); zona[y0:y1, x0:x1] = 1
cv2.ellipse(zona, (795, 1032), (290, 350), -10, 0, 360, 0, -1)   # cara: ojos y cejas intactos
zona[(pelo > 0) | (piel > 0)] = 0
# pared local: cierre morfológico (borra trazos finos oscuros y respeta las sombras de la pared)
k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (23, 23))
pared = cv2.GaussianBlur(cv2.morphologyEx(im, cv2.MORPH_CLOSE, k), (0, 0), 3).astype(np.float32)
# el cierre aclara: corregir con la diferencia local medida solo en pared limpia (sin pelos)
d = pared - im.astype(np.float32)
limpio = ((d.mean(2) < 10) & (zona > 0)).astype(np.float32)
w = cv2.GaussianBlur(limpio, (0, 0), 25) + 1e-3
pared -= np.dstack([cv2.GaussianBlur(d[..., c] * limpio, (0, 0), 25) / w for c in range(3)])
pared += np.random.default_rng(1).normal(0, 2.5, (H, W, 1)).astype(np.float32)
pg = cv2.cvtColor(pared.clip(0, 255).astype(np.uint8), cv2.COLOR_BGR2GRAY).astype(np.float32)
osc = np.clip((pg - g - 9) / 10, 0, 1)
osc = cv2.dilate(osc, np.ones((5, 5), np.uint8))
a = cv2.GaussianBlur(zona.astype(np.float32), (0, 0), 3) * cv2.GaussianBlur(osc, (0, 0), 1.5)
out = im.astype(np.float32) * (1 - a[..., None]) + pared * a[..., None]
cv2.imwrite(sys.argv[2], out.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 94])
cv2.imwrite(sys.argv[3], (a * 255).astype(np.uint8))
