#!/bin/bash
# Reel aperitivos: clip de la chimenea en la tele (v01), a cámara lenta, con texto
set -e; cd "$(dirname "$0")"; B=../2026-12-10-navidad/brutos
ffmpeg -v error -y -ss 1.1 -t 3.0 -i $B/v01.mov -an -vf "setpts=2.2*PTS,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:vsbmc=1,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,hqdn3d=2:2:4:4,unsharp=5:5:0.4:5:5:0,eq=contrast=1.03:saturation=1.08,setsar=1" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p reel-aperitivos-sin-texto.mp4
ffmpeg -v error -y -i reel-aperitivos-sin-texto.mp4 -i texto-aperitivos.png -filter_complex "[0:v][1:v]overlay=0:0" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p -movflags +faststart reel-aperitivos-con-texto.mp4
