#!/bin/bash
# Dwie wersje: YouTube (Subscribe) i TikTok (Follow); rozni sie tylko ostatni segment
set -e; cd "$(dirname "$0")"; mkdir -p ../out; python3 audio.py; pids=()
for k in 0 1 2 3; do node render.js seg $k 4 & pids+=($!); done; for p in "${pids[@]}"; do wait $p; done
CTA=Follow node render.js seg 3 4
mk(){ printf "file seg0.mp4\nfile seg1.mp4\nfile seg2.mp4\nfile $1\n" > list.txt; ffmpeg -y -v error -f concat -i list.txt -i audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest $2; }
mk seg3.mp4 ../out/odcinek2_youtube.mp4; mk seg3Follow.mp4 ../out/odcinek2_tiktok.mp4; rm -f seg*.mp4 list.txt
