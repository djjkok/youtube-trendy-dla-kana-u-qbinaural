#!/bin/bash
# Dwie wersje: YouTube (Subscribe) i TikTok (Follow). Rozni sie tylko koncowka od klatki 948 (plan.json: cta)
set -e; cd "$(dirname "$0")"; mkdir -p ../out; python3 make_scene.py; python3 audio.py
w(){ while [ $# -gt 0 ]; do node render.js seg $1 $2 $3; shift 3; done; }
pids=(); w 0 290 s0.mp4 & pids+=($!); w 290 580 s1.mp4 & pids+=($!); w 580 860 s2.mp4 & pids+=($!)
(w 860 948 s3.mp4; w 948 9999 s4.mp4; CTA=Follow w 948 9999 s4F.mp4) & pids+=($!)
for p in "${pids[@]}"; do wait $p; done
mk(){ printf "file s0.mp4\nfile s1.mp4\nfile s2.mp4\nfile s3.mp4\nfile $1\n" > list.txt; ffmpeg -y -v error -f concat -i list.txt -i audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest $2; }
mk s4.mp4 ../out/noworoczny_youtube.mp4; mk s4F.mp4 ../out/noworoczny_tiktok.mp4; rm -f s[0-4]*.mp4 list.txt
