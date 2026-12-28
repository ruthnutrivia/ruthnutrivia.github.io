#!/bin/bash
# Reel "Recordatorio de tu dietista" - árbol a oscuras (v23-v26)
set -e; cd "$(dirname "$0")"; T=$(mktemp -d)
V="scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,hqdn3d=2:2:4:4,unsharp=5:5:0.3:5:5:0,eq=brightness=0.03:contrast=1.04:saturation=1.08,setsar=1,fps=30"
c(){ ffmpeg -v error -y -ss $2 -t $3 -i brutos/$1.mov -an -vf "$V" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p $T/$4.mp4; }
c v26 0.5 1.8 a; c v24 1.0 1.8 b; c v23 2.0 1.8 c; c v25 1.0 1.8 d
printf "file '%s'\n" $T/a.mp4 $T/b.mp4 $T/c.mp4 $T/d.mp4 > $T/l.txt
ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy reel-recordatorio-sin-texto.mp4
ffmpeg -v error -y -i reel-recordatorio-sin-texto.mp4 -i texto-recordatorio.png -filter_complex "[0:v][1:v]overlay=0:0" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p -movflags +faststart reel-recordatorio-con-texto.mp4
rm -r $T
