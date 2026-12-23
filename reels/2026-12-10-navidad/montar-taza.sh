#!/bin/bash
# Reel taza: dos versiones (jersey / pijama), 1080x1920, sin audio, sin letras.
cd "$(dirname "$0")"
V="scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,hqdn3d=1.5:1.5:4:4,unsharp=5:5:0.7:5:5:0,eq=contrast=1.04:saturation=1.06,setsar=1,fps=30"
corte(){ ffmpeg -v error -y -ss $2 -t $3 -i brutos/$1.mov -an -vf "$V" -c:v libx264 -crf 14 -preset slow -pix_fmt yuv420p $4; }
mk(){ out=$1; shift; i=0; : > lista.txt; while [ $# -gt 0 ]; do i=$((i+1)); corte $1 $2 $3 tmp$i.mp4; echo "file tmp$i.mp4" >> lista.txt; shift 3; done
 ffmpeg -v error -y -f concat -safe 0 -i lista.txt -c copy $out; rm -f tmp*.mp4 lista.txt; }
mk reel-taza-jersey.mp4  v03 48.4 2.2   v03 42.8 2.6  v03 98.4 2.6
mk reel-taza-pijama.mp4  v13 44.0 2.2   v13 13.0 2.6  v13 60.0 2.6
mk reel-taza-jersey-plano-abierto.mp4  v20 9.0 2.2   v20 37.0 2.6  v20 58.6 2.4
