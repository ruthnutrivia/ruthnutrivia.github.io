#!/bin/bash
# Reel taza (cámara trasera, v20): sin mirar a cámara, sin marcos de puertas.
cd "$(dirname "$0")"
# Recorta los marcos de las puertas a ambos lados y escala a 1080x1920
F="[0:v]crop=322:572:96:90,scale=1080:1920:flags=lanczos,hqdn3d=1.5:1.5:4:4,unsharp=5:5:0.8:5:5:0,eq=contrast=1.04:saturation=1.06,setsar=1,fps=30[v]"
corte(){ ffmpeg -v error -y -ss $1 -t $2 -i brutos/v20.mov -an -filter_complex "$F" -map "[v]" -c:v libx264 -crf 14 -preset slow -pix_fmt yuv420p $3; }
corte 9.0 2.2 t1.mp4; corte 37.0 2.6 t2.mp4; corte 44.0 2.4 t3.mp4
printf "file t1.mp4\nfile t2.mp4\nfile t3.mp4\n" > l.txt
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy reel-taza-final.mp4; rm -f t?.mp4 l.txt
