#!/bin/bash
# Reel taza (v22, original sin WhatsApp): remover, beber, volver a la taza. Sin mirar a cámara.
cd "$(dirname "$0")"
V="crop=640:1138:40:0,scale=1080:1920:flags=lanczos,unsharp=5:5:0.4:5:5:0,eq=brightness=0.02:contrast=1.03:saturation=1.05,setsar=1,fps=30"
corte(){ ffmpeg -v error -y -ss $1 -t $2 -i brutos/v22.mov -an -vf "$V" -c:v libx264 -crf 12 -preset slow -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 $3; }
corte 0.3 2.5 t1.mp4; corte 3.0 2.6 t2.mp4; corte 6.2 2.6 t3.mp4
printf "file t1.mp4\nfile t2.mp4\nfile t3.mp4\n" > l.txt
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy -movflags +faststart reel-taza-calidad.mp4; rm -f t?.mp4 l.txt
