#!/bin/bash
# Reel "Recordatorio de tu dietista" v2: más corto (~7 s) y tonos igualados entre tomas
set -e; cd "$(dirname "$0")"; T=$(mktemp -d)
B="scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,hqdn3d=2:2:4:4"
F="unsharp=5:5:0.3:5:5:0,eq=contrast=1.04:saturation=1.05,setsar=1,fps=30"
# c clip inicio duración salida  gananciaR gananciaG gananciaB
c(){ ffmpeg -v error -y -ss $2 -t $3 -i brutos/$1.mov -an -vf "$B,colorchannelmixer=rr=$5:gg=$6:bb=$7,$F" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p $T/$4.mp4; }
c v26 0.6 1.75 a 0.89 0.89 0.80
c v24 1.2 1.75 b 1.00 1.03 1.07
c v23 2.2 1.75 c 1.20 1.19 0.82
c v11 26.0 1.75 d 1.08 1.13 1.14
printf "file '%s'\n" $T/a.mp4 $T/b.mp4 $T/c.mp4 $T/d.mp4 > $T/l.txt
ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy reel-recordatorio-sin-texto.mp4
ffmpeg -v error -y -i reel-recordatorio-sin-texto.mp4 -i texto-recordatorio.png -filter_complex "[0:v][1:v]overlay=0:0" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p -movflags +faststart reel-recordatorio-con-texto.mp4
rm -r $T
