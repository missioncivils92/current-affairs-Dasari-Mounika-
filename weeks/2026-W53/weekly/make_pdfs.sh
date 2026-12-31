#!/bin/sh
# Build the two W53 recording PDFs from camera-lines.md and voice-over-script.md.
set -e
cd "$(dirname "$0")"; P=../../../tools/pdf
for pair in "camera-lines:Camera-Lines-New-Year-Week.pdf" "voice-over-script:Voice-Over-Script-New-Year-Week.pdf"; do
  n=${pair%%:*}; out=${pair#*:}
  pandoc $n.md -f markdown-fancy_lists -t html5 -s --css style.css --metadata pagetitle="Decode UPSC W53" -o $P/$n.html
  (cd $P && node render.js "$PWD/$n.html" "$OLDPWD/$out" "New Year Week, 2026-27" && rm $n.html)
done
