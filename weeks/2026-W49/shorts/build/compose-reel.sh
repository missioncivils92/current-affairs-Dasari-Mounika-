#!/bin/bash
# Cinematic reel compose (owner, 6 Dec 2026: "edit in this format, lively" + "keep my face bright").
# Owner, 6 Dec (2nd note): "my face is really very dull" -> stronger lift: gamma 1.35, warm balance, soft face light.
# Owner, 7 Dec: "too much bright, make it little low" -> gamma 1.2, milder curve (between the two earlier grades).
# Lays the hook and trap camera takes into the top 1080x1500 of the rendered slides with the bright-face grade
# from short-ganga-story/compose-bright.sh, and muxes the voice + music mix.
# usage: compose-reel.sh slides.mp4 mix.wav out.mp4 mask.png HOOK hss hd TRAP tss td tstart
set -e
S=$1 A=$2 O=$3 M=$4 H=$5 HS=$6 HD=$7 T=$8 TS=$9 TD=${10} T0=${11}
G="scale=1080:-2,crop=1080:1500:0:200,eq=gamma=1.2:brightness=0.02:saturation=1.15:contrast=1.04,curves=master='0/0.01 0.3/0.38 0.6/0.70 1/1',colorbalance=rs=0.03:bs=-0.02:rm=0.02:bm=-0.015,unsharp=5:5:0.5"
L="curves=master='0/0 0.5/0.53 1/1'"
TE=$(echo "$T0+$TD" | bc)
ffmpeg -v error -y -i "$S" -ss $HS -t $HD -i "$H" -ss $TS -t $TD -i "$T" -i "$A" -loop 1 -i "$M" -filter_complex \
"[4:v]format=gray,scale=1080:1500,split=2[k1][k2];\
[1:v]$G,setsar=1,fps=30,split[a1][b1];[b1]$L[l1];[l1][k1]alphamerge[x1];[a1][x1]overlay=shortest=1,setpts=PTS-STARTPTS[v1];\
[2:v]$G,setsar=1,fps=30,split[a2][b2];[b2]$L[l2];[l2][k2]alphamerge[x2];[a2][x2]overlay=shortest=1,setpts=PTS-STARTPTS+$T0/TB[v2];\
[0:v][v1]overlay=0:0:enable='between(t,0,$HD)':eof_action=pass[o1];[o1][v2]overlay=0:0:enable='between(t,$T0,$TE)':eof_action=pass,format=yuv420p[v]" \
-map "[v]" -map 3:a -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest "$O"
