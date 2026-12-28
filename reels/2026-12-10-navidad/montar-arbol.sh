#!/bin/bash
# Versiones sin cara: foto del árbol con zoom lento (+ plano detalle del árbol).
cd "$(dirname "$0")"
# A) solo foto, 7 s, zoom muy lento hacia el centro
ffmpeg -v error -y -loop 1 -framerate 30 -i arbol.jpg -t 7 -vf "scale=-2:3840:flags=lanczos,crop=2160:3840,zoompan=z='1+0.0009*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=210:s=1080x1920:fps=30,eq=saturation=1.05,setsar=1" -c:v libx264 -crf 14 -preset slow -pix_fmt yuv420p reel-arbol-foto.mp4
