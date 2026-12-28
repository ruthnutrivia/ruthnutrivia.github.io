# Une las 3 tomas del anuncio FODMAP: quita silencios, iguala imagen y audio. Sin textos.
import subprocess
# (archivo, inicio, fin, zoom_inicial, zoom_final) → orden: toma 1, toma 3 (tres frases), toma 2 al final
segs = [('1.mov', 0.55, 7.95, 1.00, 1.00),
        ('3.mov', 0.62, 7.35, 1.00, 1.00),
        ('3.mov', 7.55, 13.62, 1.18, 1.18),   # enfoque: plano más cerrado
        ('3.mov', 13.95, 21.75, 1.00, 1.10),  # acercamiento lento
        ('2.mov', 0.70, 8.70, 1.15, 1.25)]    # cierre más cerca, acercamiento lento
files = sorted(set(s[0] for s in segs)); idx = {f: i for i, f in enumerate(files)}
inputs = sum((['-i', f] for f in files), [])
fc = []
for i, (f, a, z, k0, k1) in enumerate(segs):
    k = idx[f]; d = round(z - a, 3)
    zexp = f"({k0}+({k1}-{k0})*t/{d})"
    fc.append(f"[{k}:v]trim={a}:{z},setpts=PTS-STARTPTS,fps=30,"
              f"scale=w='trunc(1080*{zexp}/2)*2':h='trunc(1920*{zexp}/2)*2':eval=frame:flags=lanczos,"
              f"crop=1080:1920:x='(iw-1080)/2':y='(ih-1920)*0.35',setsar=1[v{i}]")
    fc.append(f"[{k}:a]atrim={a}:{z},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=mono,"
              f"loudnorm=I=-16:TP=-2:LRA=11,afade=t=in:d=0.03,afade=t=out:st={d-0.04}:d=0.04[a{i}]")
fc.append("".join(f"[v{i}][a{i}]" for i in range(len(segs))) + f"concat=n={len(segs)}:v=1:a=1[vc][ac]")
fc.append("[vc]hqdn3d=1:1:2:2,unsharp=5:5:0.5:5:5:0,format=yuv420p[vout]")
fc.append("[ac]highpass=f=80,afftdn=nf=-25,loudnorm=I=-14:TP=-1.5:LRA=11[aout]")
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + inputs + ['-filter_complex', ';'.join(fc), '-map', '[vout]', '-map', '[aout]',
                '-c:v', 'libx264', '-crf', '17', '-preset', 'slow', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
                '-movflags', '+faststart', 'anuncio-fodmap-limpio.mp4'], check=True)
t = 0
for f, a, z, *_ in segs:
    print(f"{t:5.1f}-{t + z - a:5.1f}  {f} {a}-{z}"); t += z - a
