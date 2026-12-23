#!/bin/bash
# Reel "Recordatorio de tu dietista" v4: vídeo nuevo de Ruth (v27, árbol de cerca, sin puertas)
set -e; cd "$(dirname "$0")"
V="deflicker=size=20:mode=am,scale=1080:1920:flags=lanczos,hqdn3d=1.5:1.5:3:3,unsharp=5:5:0.35:5:5:0,eq=brightness=0.03:gamma=1.12:contrast=1.03:saturation=1.08,colorbalance=rm=0.03:bm=-0.03,setsar=1,fps=30"
ffmpeg -v error -y -i brutos/v27.mov -an -vf "$V" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p reel-recordatorio-sin-texto.mp4
ffmpeg -v error -y -i reel-recordatorio-sin-texto.mp4 -i texto-recordatorio.png -filter_complex "[0:v][1:v]overlay=0:0" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p -movflags +faststart reel-recordatorio-con-texto.mp4
