#!/bin/sh
# Build the APPSC special recording PDFs.
set -e
cd "$(dirname "$0")"; P=../../../tools/pdf
for pair in "camera-lines:APPSC-Special-Camera-Lines.pdf" "voice-over-part1-AP:APPSC-Special-Part1-AP-Voice-Over.pdf" "voice-over-part2-National:APPSC-Special-Part2-National-Voice-Over.pdf"; do
  n=${pair%%:*}; out=${pair#*:}
  pandoc $n.md -f markdown-fancy_lists -t html5 -s --css style.css --metadata pagetitle="Decode UPSC APPSC special" -o $P/$n.html
  (cd $P && node render.js "$PWD/$n.html" "$OLDPWD/$out" "APPSC Group-1 Special" && rm $n.html)
done
