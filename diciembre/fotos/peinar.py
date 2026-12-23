# Pasos IMG_7762: python3 retoque-7762.py IMG_7762-original.jpg IMG_7762.jpg y luego python3 peinar.py IMG_7762.jpg IMG_7762.jpg /tmp/mascara.png
# Quita los pelos sueltos («electrocutados») que se ven contra la pared en IMG_7762:
# fuera de la silueta limpia de la melena, los pelos se sustituyen por la pared (ajustada como degradado suave).
import cv2, numpy as np, sys
im = cv2.imread(sys.argv[1]); H, W = im.shape[:2]
g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
ycc = cv2.cvtColor(im, cv2.COLOR_BGR2YCrCb)
piel = cv2.dilate(((ycc[..., 1] > 138) & (g < 230)).astype(np.uint8), np.ones((15, 15), np.uint8))
pelo = (cv2.GaussianBlur(g, (0, 0), 3) < 95).astype(np.uint8)
pelo = cv2.morphologyEx(pelo, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31)))
pelo = cv2.dilate(pelo, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
x0, x1, y0, y1 = 560, 1100, 470, 1000          # alrededor de la coronilla y el lado izquierdo
zona = np.zeros((H, W), np.uint8); zona[y0:y1, x0:x1] = 1
cv2.ellipse(zona, (921, 1060), (250, 290), 0, 0, 360, 0, -1)   # cara: ojos y cejas intactos
zona[(pelo > 0) | (piel > 0)] = 0
# pared: degradado (plano) ajustado a los píxeles claros de la zona
yy, xx = np.mgrid[0:H, 0:W]
sel = (zona > 0) & (g > 170)
A = np.c_[xx[sel], yy[sel], np.ones(sel.sum())].astype(np.float64)
pared = np.zeros((H, W, 3), np.float32)
for c in range(3):
    co, *_ = np.linalg.lstsq(A, im[..., c][sel].astype(np.float64), rcond=None)
    pared[..., c] = co[0] * xx + co[1] * yy + co[2]
pared += np.random.default_rng(1).normal(0, 1.8, (H, W, 1)).astype(np.float32)
pg = cv2.cvtColor(pared.clip(0, 255).astype(np.uint8), cv2.COLOR_BGR2GRAY).astype(np.float32)
osc = np.clip((pg - g - 5) / 12, 0, 1)
osc = cv2.dilate(osc, np.ones((5, 5), np.uint8))
a = cv2.GaussianBlur(zona.astype(np.float32), (0, 0), 3) * cv2.GaussianBlur(osc, (0, 0), 1.5)
out = im.astype(np.float32) * (1 - a[..., None]) + pared * a[..., None]
cv2.imwrite(sys.argv[2], out.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 94])
cv2.imwrite(sys.argv[3], (a * 255).astype(np.uint8))
