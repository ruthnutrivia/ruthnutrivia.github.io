# Aclara las puertas/marcos de madera oscura de un clip sin tocar a la persona.
# Uso: python3 aclarar-puertas.py entrada.mp4 salida.mp4 xIzq xDer modelo.tflite
#  - xIzq/xDer: las puertas están a la izquierda de xIzq y a la derecha de xDer (px en 1080x1920)
#  - modelo: selfie_multiclass_256x256.tflite de MediaPipe (segmentación de persona)
import sys, subprocess, numpy as np, cv2, mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
W,H=1080,1920
src,dst,xl,xr,model=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
seg=vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(
    base_options=BaseOptions(model_asset_path=model),output_confidence_masks=True))
def leer(path):
    r=subprocess.Popen(['ffmpeg','-v','error','-i',path,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    fr=[]
    while True:
        b=r.stdout.read(W*H*3)
        if len(b)<W*H*3: break
        fr.append(np.frombuffer(b,np.uint8).reshape(H,W,3))
    r.wait(); return fr
def aclara(f): return np.clip((f.astype(np.float32)/255)**0.5*255*1.2,0,255)
fr=leer(src)
# máscara de persona por fotograma
pers=[]
for f in fr:
    b=aclara(f).astype(np.uint8)
    bg=seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB,data=np.ascontiguousarray(b))).confidence_masks[0].numpy_view().copy()
    p=(1-bg.squeeze()).astype(np.float32)
    p=cv2.dilate((p>0.5).astype(np.uint8),np.ones((5,5),np.uint8)).astype(np.float32)
    pers.append(cv2.GaussianBlur(p,(0,0),2.5))
# máscara estática de puerta: zonas laterales oscuras en la mediana del clip
med=np.median(np.stack([aclara(f) for f in fr[::4]]),0)
lum=med.mean(2)
tira=np.zeros((H,W),np.uint8); tira[:,:xl]=1; tira[:,xr:]=1
puerta=((lum<105)&(tira>0)).astype(np.uint8)
puerta=cv2.morphologyEx(puerta,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8))
puerta=cv2.morphologyEx(puerta,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))
puerta=cv2.GaussianBlur(puerta.astype(np.float32),(0,0),2.5)
# luz ambiente: brillo de la pared cercana (convolución normalizada fuera de la puerta)
pared=((1-puerta)>0.9)&(lum>105)
amb=cv2.GaussianBlur(med.mean(2)*pared,(0,0),90)/(cv2.GaussianBlur(pared.astype(np.float32),(0,0),90)+1e-3)
# vuelve a espacio lineal del vídeo (deshace aclara)
amb_lin=((np.clip(amb/1.2,0,255)/255)**2)*255
# veta de madera suave (ruido estirado en vertical, fijo)
rng=np.random.default_rng(7)
veta=cv2.resize(rng.normal(0,1,(H//40,W//2)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
veta=cv2.GaussianBlur(veta,(0,0),1.2)
madera=np.array([1.00,0.76,0.50],np.float32)   # tono roble claro
base=np.clip(amb_lin*1.0,10,210)[...,None]*madera[None,None,:]*(1+0.06*veta[...,None])
w=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-',
    '-c:v','libx264','-crf','16','-preset','slow','-pix_fmt','yuv420p',dst],stdin=subprocess.PIPE)
for f,p in zip(fr,pers):
    m=(puerta*(1-p))[...,None]
    g=rng.normal(0,1.6,(H,W,1)).astype(np.float32)   # grano para que no quede plano
    out=f.astype(np.float32)*(1-m)+(base+g)*m
    w.stdin.write(np.clip(out,0,255).astype(np.uint8).tobytes())
w.stdin.close(); w.wait()
cv2.imwrite(dst+'.mask.png',(puerta*255).astype(np.uint8))
