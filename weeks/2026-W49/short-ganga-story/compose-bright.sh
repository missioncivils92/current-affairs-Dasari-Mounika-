# Bright-face grade for vertical reels (owner, 6 Dec: 'my face is looking dull, make it bright').
# mask.png: ffmpeg -f lavfi -i "color=black:s=1080x1500,format=gray,geq=lum='255*pow(max(0\,1-(pow((X-540)/330\,2)+pow((Y-740)/430\,2)))\,0.8)'" -frames:v 1 mask.png
set -e; cd "$(dirname "$0")"
G="scale=1080:-2,crop=1080:1500:0:180,curves=master='0/0 0.25/0.33 0.5/0.62 0.75/0.85 1/1',eq=saturation=1.12:contrast=1.02,unsharp=5:5:0.6"
L="curves=master='0/0.03 0.3/0.42 0.6/0.74 1/1',colorbalance=rm=0.02:bm=-0.015"
cam(){ echo "[$1:v]$G,setsar=1,fps=30,split[$1a][$1b];[$1b]$L[$1l];[m$1][$1l]overlay=0:0:format=auto,format=yuv420p[$1x];[$1x]setpts=PTS-STARTPTS+$2/TB[v$1]"; }
ffmpeg -v error -y -i slides.mp4 -ss 0.85 -t 11.9 -i c1.mp4 -ss 0 -t 11.2 -i c2.mp4 -ss 0.2 -t 3.4 -i c3.mp4 -i mix.wav -loop 1 -i mask.png -filter_complex \
"[5:v]format=gray,split=3[k1][k2][k3];\
[1:v]$G,setsar=1,fps=30,split[a1][b1];[b1]$L[l1];[k1]scale=1080:1500[m1];[l1][m1]alphamerge[x1];[a1][x1]overlay=shortest=1,setpts=PTS-STARTPTS[v1];\
[2:v]$G,setsar=1,fps=30,split[a2][b2];[b2]$L[l2];[k2]scale=1080:1500[m2];[l2][m2]alphamerge[x2];[a2][x2]overlay=shortest=1,setpts=PTS-STARTPTS+73.32/TB[v2];\
[3:v]$G,setsar=1,fps=30,split[a3][b3];[b3]$L[l3];[k3]scale=1080:1500[m3];[l3][m3]alphamerge[x3];[a3][x3]overlay=shortest=1,setpts=PTS-STARTPTS+84.52/TB[v3];\
[0:v][v1]overlay=0:0:enable='between(t,0,11.9)':eof_action=pass[o1];[o1][v2]overlay=0:0:enable='between(t,73.32,84.52)':eof_action=pass[o2];[o2][v3]overlay=0:0:enable='between(t,84.52,87.92)':eof_action=pass[v]" \
-map "[v]" -map 4:a -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -t 87.92 ganga-reel-bright.mp4
