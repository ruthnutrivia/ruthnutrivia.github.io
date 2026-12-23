# Guion 1 SIBO (anuncio Sígueme). Quita la marca de CapCut (recorte superior), corta pausas en los cambios de plano,
# transición "zoom + destello" en cada cambio; arriba el mensaje (0-5,9 s) y luego el título fijo.
import subprocess
SRC = 'brutos/guion1.mov'
segs = [(0.0, 12.0), (12.95, 17.85), (18.35, 34.3), (35.45, 39.05)]
base = "crop=664:1180:28:100,scale=1080:1920:flags=lanczos"
fc = []
for i, (a, z) in enumerate(segs):
    d = round(z - a, 3)
    v = f"[0:v]trim={a}:{z},setpts=PTS-STARTPTS,fps=30,{base}"
    if i > 0:  # zoom de entrada que se asienta en 0,35 s + destello suave
        zexp = "(1+0.12*pow(max(0,1-t/0.35),2))"
        v += (f",scale=w='trunc(1080*{zexp}/2)*2':h='trunc(1920*{zexp}/2)*2':eval=frame:flags=lanczos,"
              f"crop=1080:1920:(iw-1080)/2:(ih-1920)/2,fade=t=in:st=0:d=0.14:color=white")
    fc.append(v + f",setsar=1[v{i}]")
    fc.append(f"[0:a]atrim={a}:{z},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={d-0.04}:d=0.04[a{i}]")
fc.append("".join(f"[v{i}][a{i}]" for i in range(len(segs))) + f"concat=n={len(segs)}:v=1:a=1[vc][ac]")
fc.append("[vc]hqdn3d=1:1:2:2,unsharp=5:5:0.5:5:5:0,eq=brightness=0.02:gamma=1.04:saturation=1.05[vg]")
fc.append("[vg][1:v]overlay=0:0:shortest=1:enable='gte(t,5.9)'[v1];[v1][2:v]overlay=0:0:shortest=1:enable='lt(t,5.9)'[v2];"
          "[3:v]format=rgba,fade=t=in:st=12.1:d=0.25:alpha=1,fade=t=out:st=15.0:d=0.25:alpha=1[card];"
          "[v2][card]overlay=0:0:shortest=1,format=yuv420p[vout]")
fc.append("[ac]highpass=f=80,afftdn=nf=-25,loudnorm=I=-14:TP=-1.5:LRA=11[aout]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-loop', '1', '-t', '40', '-i', 'titulo.png', '-loop', '1', '-t', '40', '-i', 'mensaje.png', '-loop', '1', '-t', '40', '-i', 'tarjeta-perfil.png',
                '-filter_complex', ';'.join(fc), '-map', '[vout]', '-map', '[aout]', '-shortest',
                '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
                '-movflags', '+faststart', 'anuncio-sibo-cada-semana.mp4'], check=True)
