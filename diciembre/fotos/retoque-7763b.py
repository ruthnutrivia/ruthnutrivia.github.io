# Retoque suave de piel y ojeras para IMG_7763b (coordenadas de su cara). Uso: python3 retoque.py IMG_7763b-original.jpg IMG_7763b.jpg
import cv2, numpy as np, sys
im = cv2.imread(sys.argv[1]).astype(np.float32)
H, W = im.shape[:2]
def ell(c, ax, ang, blur):
    m = np.zeros((H, W), np.float32); cv2.ellipse(m, c, ax, ang, 0, 360, 1, -1)
    return cv2.GaussianBlur(m, (0, 0), blur)
# piel: tono de piel dentro de la zona de la cara
ycc = cv2.cvtColor(im.astype(np.uint8), cv2.COLOR_BGR2YCrCb)
skin = cv2.inRange(ycc, (60, 135, 85), (255, 180, 135)).astype(np.float32) / 255
cara = ell((795, 1032), (280, 340), -10, 30)
skin = cv2.GaussianBlur(skin, (0, 0), 6) * cara
# fuera ojos, cejas y labios
for c, ax, ang in [((650, 964), (75, 40), -10), ((890, 922), (85, 44), -10),
                   ((645, 867), (100, 30), -15), ((885, 822), (110, 32), -15), ((820, 1237), (135, 72), -10)]:
    skin *= 1 - ell(c, ax, ang, 10)
# 1) suavizado de piel (separación de frecuencias): baja la textura un 55 %
low = cv2.bilateralFilter(im, 0, 18, 6)
low = cv2.GaussianBlur(low, (0, 0), 2.5)
high = im - cv2.GaussianBlur(im, (0, 0), 2.5)
suave = low + high * 0.8
out = im * (1 - 0.7 * skin[..., None]) + suave * 0.7 * skin[..., None]
# 2) ojeras: aclarar y quitar el tono oscuro/violáceo bajo los ojos
lab = cv2.cvtColor(np.clip(out, 0, 255).astype(np.uint8), cv2.COLOR_BGR2LAB).astype(np.float32)
ojeras = ell((645, 1024), (82, 34), -10, 14) + ell((905, 984), (92, 36), -10, 14)
ojeras = np.clip(ojeras, 0, 1)
ref = cv2.GaussianBlur(lab, (0, 0), 40)
mej = np.concatenate([lab[1075:1130, 605:665].reshape(-1, 3), lab[1025:1080, 935:995].reshape(-1, 3)]).mean(0)  # mejillas
lab[..., 0] += ojeras * np.clip(mej[0] - 4 - lab[..., 0], 0, 40) * 0.7
lab[..., 1] += ojeras * (mej[1] - lab[..., 1]) * 0.6
lab[..., 2] += ojeras * (mej[2] - lab[..., 2]) * 0.6
# 3) luz general suave en la cara
lab[..., 0] += cara * 4
out = cv2.cvtColor(np.clip(lab, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR)
cv2.imwrite(sys.argv[2], out, [cv2.IMWRITE_JPEG_QUALITY, 94])
