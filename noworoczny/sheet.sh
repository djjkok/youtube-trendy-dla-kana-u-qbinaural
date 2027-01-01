#!/bin/bash
# podglad klatek: ./sheet.sh katalog t1,t2,...
D=$1; node render.js $2 $D; I=""; F=""; i=0; for s in ${2//,/ }; do I="$I -i $D/s$s.jpg"; F="$F[$i]scale=480:-1[a$i];"; i=$((i+1)); done
h=$((i/2)); A=""; B=""; for((k=0;k<h;k++)); do A="$A[a$k]"; B="$B[a$((k+h))]"; done
ffmpeg -y -v error $I -filter_complex "$F${A}hstack=$h[x];${B}hstack=$h[y];[x][y]vstack" $D/sheet.jpg
