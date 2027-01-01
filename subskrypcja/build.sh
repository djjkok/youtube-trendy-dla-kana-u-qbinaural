#!/bin/bash
# YouTube (Subscribe) i TikTok (Follow) w jednym przebiegu
set -e; cd "$(dirname "$0")"; mkdir -p ../out; python3 make_scene.py; python3 audio.py
pids=(); a=(0 285 570 830 1080); for k in 0 1 2 3; do node render.js seg ${a[$k]} ${a[$((k+1))]} $k & pids+=($!); done; for p in "${pids[@]}"; do wait $p; done
for x in Y F; do [ $x = Y ] && n=youtube || n=tiktok; for k in 0 1 2 3; do echo "file s$k$x.mp4"; done > list.txt; ffmpeg -y -v error -f concat -i list.txt -i audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest ../out/subskrypcja_$n.mp4; done; rm -f s[0-3][YF].mp4 list.txt
