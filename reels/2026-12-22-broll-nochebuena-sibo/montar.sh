#!/bin/bash
# B-roll Nochebuena con SIBO: IMG_7728 de 8 a 18 s, recortado para verla a ella y el paisaje (sin cama). Sin audio.
set -e; cd "$(dirname "$0")"
ffmpeg -v error -y -ss 8 -t 10 -i brutos/IMG_7728.mp4 -loop 1 -t 10 -i texto.png -filter_complex \
 "[0:v]crop=383:680:90:180,scale=1080:1920:flags=lanczos,hqdn3d=2:2:3:3,unsharp=5:5:0.7:5:5:0,eq=brightness=0.01:contrast=1.05:saturation=1.08,fps=30,setsar=1[v];[v][1:v]overlay=0:0:shortest=1,format=yuv420p[o]" \
 -map "[o]" -an -c:v libx264 -crf 16 -preset slow -movflags +faststart broll-nochebuena-sibo.mp4
