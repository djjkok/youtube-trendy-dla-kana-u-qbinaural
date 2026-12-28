#!/bin/bash
# npm i @fontsource/archivo playwright && pip install numpy && ./build.sh
set -e; cd "$(dirname "$0")"; mkdir -p ../out; python3 audio.py; K=4
pids=(); for k in $(seq 0 $((K-1))); do node render.js seg $k $K & pids+=($!); done; for p in "${pids[@]}"; do wait $p; done
for k in $(seq 0 $((K-1))); do echo "file seg$k.mp4"; done > list.txt
ffmpeg -y -v error -f concat -i list.txt -i ../out/audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest ../out/qbinaural_short.mp4
rm -f seg*.mp4 list.txt
