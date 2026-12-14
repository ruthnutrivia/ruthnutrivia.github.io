#!/bin/bash
# Reel lanzadera: IMG_7537 de 14 a 22 s (8 s), sin audio, 1080x1920
set -e; cd "$(dirname "$0")"
V="scale=1080:1920:flags=lanczos,hqdn3d=1.5:1.5:3:3,unsharp=5:5:0.4:5:5:0,eq=brightness=0.01:contrast=1.04:saturation=1.06,colorbalance=rm=0.02:bm=-0.02,setsar=1,fps=30"
ffmpeg -v error -y -ss 14 -t 8 -i brutos/IMG_7537.mp4 -an -vf "$V,fade=in:st=0:d=0.3" \
  -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -movflags +faststart reel-lanzadera-sin-texto.mp4
for x in "-a" "-b" "-anuncio"; do
ffmpeg -v error -y -i reel-lanzadera-sin-texto.mp4 -loop 1 -i texto-lanzadera$x.png \
  -filter_complex "[1]format=rgba,fade=in:st=0.3:d=0.5:alpha=1[t];[0][t]overlay=shortest=1" \
  -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -movflags +faststart reel-lanzadera-con-texto$x.mp4
done
