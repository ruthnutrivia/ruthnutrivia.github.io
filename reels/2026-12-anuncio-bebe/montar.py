# Anuncio «¿Y para cuándo esperas el bebé?» con b-roll a pantalla completa y la voz de Ruth en off.
import json, subprocess
OFF = 0.30
SOFA = '../2026-11-25-sibo-vuelve/original-sofa-2.mov'
CAMINA = '../2026-11-25-sibo-vuelve/clip-camina.mp4'
FOTO = '../../diciembre/fotos/IMG_6186.jpg'
FULL = "scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920"
# (tipo, inicio_en_c, fin_en_c, params). La voz siempre es la de c.mp4 de 0.30 a 26.75.
plan_v = [
  ('cara', 0.30, 3.39, 1.00),                     # gancho
  ('cara', 3.39, 7.70, 1.12),                     # «si te lo han preguntado…»
  ('anim', 7.70, 10.15, 'reloj'),                 # «hinchazón que va a más con las horas» → reloj
  ('cara', 10.15, 12.60, 1.00),                   # «no es normal, ni es culpa tuya»
  ('cara', 12.60, 15.05, 1.12),                   # «y comer cada vez menos no la arregla»
  ('anim', 15.05, 18.40, 'cansada'),              # «más cansada y con más hambre» → batería
  ('anim', 18.40, 21.85, 'libreta'),              # «entender qué le pasa a tu digestión» → libreta
  ('anim', 21.85, 23.60, 'consulta'),               # «y eso se puede trabajar» → gráfica que sube
  ('cara', 23.60, 26.75, 1.08),                   # «sígueme…»
]
inputs = ['-i', 'c.mp4']; idx = {'c.mp4': 0}
def inp(path, extra=None):
    key = path + (str(extra) if extra else '')
    if key not in idx:
        idx[key] = len(idx); inputs.extend((extra or []) + ['-i', path])
    return idx[key]
fc = []
for i, (t, a, z, p) in enumerate(plan_v):
    d = round(z - a, 3)
    if t == 'cara':
        w = int(1080 * p) // 2 * 2; h = int(1920 * p) // 2 * 2
        fc.append(f"[0:v]trim={a}:{z},setpts=PTS-STARTPTS,scale={w}:{h}:flags=lanczos,crop=1080:1920:(iw-1080)/2:(ih-1920)*0.35,fps=30,setsar=1[v{i}]")
    elif t == 'anim':
        k = inp(f'anim/{p}/f%04d.png', ['-framerate', '30'])
        fc.append(f"[{k}:v]trim=0:{d},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=1,trim=0:{d},fps=30,format=yuv420p,setsar=1[v{i}]")
    elif t == 'broll':
        src, s0 = p; k = inp(src)
        # ralentizado suave (0.8x) para que el plano respire
        fit = FULL if src == SOFA else "scale=1350:-2:flags=lanczos,crop=1080:1920:(iw-1080)/2:0"
        fc.append(f"[{k}:v]trim={s0}:{s0 + d*0.8 + 0.1},setpts=(PTS-STARTPTS)*1.25,{fit},fps=30,trim=0:{d},setpts=PTS-STARTPTS,setsar=1[v{i}]")
    else:
        k = inp(p, ['-loop', '1', '-t', '8'])
        n = int(d * 30)
        fc.append(f"[{k}:v]scale=1200:2134:force_original_aspect_ratio=increase:flags=lanczos,crop=1200:2134,zoompan=z='1+0.0012*on':x='iw/2-(iw/zoom/2)':y='ih*0.25-(ih/zoom*0.25)':d={n}:s=1080x1920:fps=30,trim=0:{d},setpts=PTS-STARTPTS,setsar=1[v{i}]")
fc.append("".join(f"[v{i}]" for i in range(len(plan_v))) + f"concat=n={len(plan_v)}:v=1:a=0[vc]")
fc.append("[vc]hqdn3d=1.2:1.2:3:3,unsharp=5:5:0.6:5:5:0,eq=saturation=1.05:contrast=1.03[vb]")
fc.append(f"[0:a]atrim={OFF}:26.75,asetpts=PTS-STARTPTS,highpass=f=80,afftdn=nf=-25,loudnorm=I=-14:TP=-1.5:LRA=11[aout]")
prev = 'vb'
for j, s in enumerate(json.load(open('ov/plan.json'))):
    k = inp('ov/' + s['f'], ['-loop', '1', '-t', '30'])
    fc.append(f"[{k}:v]format=rgba,fade=t=in:st={s['a']}:d=0.12:alpha=1[o{j}]")
    fc.append(f"[{prev}][o{j}]overlay=enable='between(t,{s['a']},{s['z']})'[x{j}]"); prev = f"x{j}"
fc.append(f"[{prev}]format=yuv420p[vout]")
dur = round(26.75 - OFF, 2)
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + inputs + ['-filter_complex', ';'.join(fc), '-map', '[vout]', '-map', '[aout]',
                '-t', str(dur), '-c:v', 'libx264', '-crf', '16', '-preset', 'slow', '-profile:v', 'high', '-c:a', 'aac', '-b:a', '192k',
                '-movflags', '+faststart', 'anuncio-bebe.mp4'], check=True)
print('ok', dur)
