#!/bin/sh
# Build the Top 100 recording PDFs (camera lines + 5 voice-over parts).
set -e
cd "$(dirname "$0")"; P=../../../tools/pdf
for pair in "camera-lines:Top100-Camera-Lines.pdf" "voice-over-part1:Top100-Part1-Voice-Over.pdf" "voice-over-part2:Top100-Part2-Voice-Over.pdf" "voice-over-part3:Top100-Part3-Voice-Over.pdf" "voice-over-part4:Top100-Part4-Voice-Over.pdf" "voice-over-part5:Top100-Part5-Voice-Over.pdf"; do
  n=${pair%%:*}; out=${pair#*:}
  pandoc $n.md -f markdown-fancy_lists -t html5 -s --css style.css --metadata pagetitle="Decode UPSC Top 100" -o $P/$n.html
  (cd $P && node render.js "$PWD/$n.html" "$OLDPWD/$out" "Top 100 Current Affairs 2026" && rm $n.html)
done
