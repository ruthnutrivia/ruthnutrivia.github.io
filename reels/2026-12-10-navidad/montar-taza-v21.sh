#!/bin/bash
# Reel taza (v21, plano lateral cálido): remover, beber, volver a mirar la taza. Sin mirar a cámara.
cd "$(dirname "$0")"
V="hqdn3d=3:3:6:6,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,curves=all=0/0 0.25/0.33 0.5/0.6 1/1,eq=contrast=1.04:saturation=1.08,unsharp=7:7:0.8:5:5:0,setsar=1,fps=30"
corte(){ ffmpeg -v error -y -ss $1 -t $2 -i brutos/v21.mov -an -vf "$V" -c:v libx264 -crf 12 -preset slow -pix_fmt yuv420p $3; }
corte 9.0 2.4 t1.mp4; corte 12.0 2.6 t2.mp4; corte 15.0 2.6 t3.mp4
printf "file t1.mp4\nfile t2.mp4\nfile t3.mp4\n" > l.txt
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy reel-taza-lateral.mp4; rm -f t?.mp4 l.txt
