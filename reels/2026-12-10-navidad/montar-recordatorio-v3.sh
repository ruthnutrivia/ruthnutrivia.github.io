#!/bin/bash
# Reel "Recordatorio de tu dietista" v3: 7 s, tonos igualados y puertas aclaradas (madera clara)
# Necesita el modelo de MediaPipe en $MODELO (selfie_multiclass_256x256.tflite)
set -e; cd "$(dirname "$0")"; T=$(mktemp -d)
B="scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,hqdn3d=2:2:4:4"
F="unsharp=5:5:0.3:5:5:0,eq=contrast=1.04:saturation=1.05,setsar=1,fps=30"
# c clip inicio duración salida gR gG gB xIzq xDer
c(){ ffmpeg -v error -y -ss $2 -t $3 -i brutos/$1.mov -an -vf "$B,colorchannelmixer=rr=$5:gg=$6:bb=$7,$F" -c:v libx264 -crf 14 -preset slow -pix_fmt yuv420p $T/$4-0.mp4
     python3 aclarar-puertas.py $T/$4-0.mp4 $T/$4.mp4 $8 $9 "$MODELO" 2>/dev/null || true; test -s $T/$4.mp4; cp $T/$4.mp4.mask.png "${DEBUG:-$T}/mask-$4.png" 2>/dev/null || true; }
c v26 0.6 2.5 a 0.89 0.89 0.80 110 820
c v14 4.0 1.0 b 1.03 1.03 0.70 200 860
c v23 2.2 2.5 c 1.20 1.19 0.82 200 890
c v11 26.0 0.9 d 1.08 1.13 1.14 130 830
printf "file '%s'\n" $T/a.mp4 $T/b.mp4 $T/c.mp4 $T/d.mp4 > $T/l.txt
ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy reel-recordatorio-sin-texto.mp4
ffmpeg -v error -y -i reel-recordatorio-sin-texto.mp4 -i texto-recordatorio.png -filter_complex "[0:v][1:v]overlay=0:0" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p -movflags +faststart reel-recordatorio-con-texto.mp4
rm -r $T
