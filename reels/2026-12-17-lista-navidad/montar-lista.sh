#!/bin/bash
# Reel "Lista Navidad": IMG_7651 (escritura 0-40 s a x7) + IMG_7658 (subida al árbol con estrella recta, 0.3-16.1 s a x1.5, zoom 1.1 anclado arriba para quitar marco y cables). Sin audio (música en Instagram).
set -e; cd "$(dirname "$0")"
G="scale=1080:1920:flags=lanczos,hqdn3d=1.5:1.5:3:3,unsharp=5:5:0.45:5:5:0,eq=brightness=0.03:gamma=1.08:contrast=1.04:saturation=1.08,colorbalance=rs=-0.01:bs=0.02:rm=-0.01:bm=0.01,setsar=1"
Z="crop=iw/1.1:ih/1.1:(iw-iw/1.1)/2:0"
ffmpeg -v error -y -i brutos/IMG_7651.mp4 -i brutos/IMG_7658.mp4 -filter_complex \
 "[0:v]trim=0:40,setpts=(PTS-STARTPTS)/7,fps=30,$G[a];[1:v]trim=0.3:16.1,setpts=(PTS-STARTPTS)/1.5,fps=30,$Z,$G,tpad=stop_mode=clone:stop_duration=1[b];[a][b]concat=n=2:v=1[v]" \
 -map "[v]" -an -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -movflags +faststart reel-lista-sin-texto.mp4
ffmpeg -v error -y -i reel-lista-sin-texto.mp4 -loop 1 -i texto-lista.png -filter_complex "[0][1]overlay=shortest=1" \
 -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -movflags +faststart reel-lista-con-texto.mp4
