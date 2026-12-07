#!/usr/bin/env bash
# Master the rendered video's audio for TikTok/Reels: gentle glue compression,
# then two-pass loudness normalisation to -14 LUFS / -1 dBTP. Video is copied untouched.
# usage: scripts/master.sh out/v2-raw.mp4 out/SoleHouse.mp4
set -euo pipefail
in=$1
out=$2
pre="acompressor=threshold=-18dB:ratio=2:attack=10:release=150:makeup=1,alimiter=limit=0.95:level=false"
stats=$(ffmpeg -hide_banner -nostats -i "$in" -af "$pre,loudnorm=I=-14:TP=-1:LRA=9:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
get() { echo "$stats" | grep "\"$1\"" | sed -E 's/.*: "([^"]+)".*/\1/'; }
ffmpeg -hide_banner -loglevel error -y -i "$in" -c:v copy \
	-af "$pre,loudnorm=I=-14:TP=-1:LRA=9:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true,aresample=48000" \
	-c:a aac -b:a 320k -movflags +faststart "$out"
ffmpeg -hide_banner -nostats -i "$out" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
