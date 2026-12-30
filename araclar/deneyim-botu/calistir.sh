#!/bin/bash
# kullanım: calistir.sh <çıktı klasörü> <dakika> "tarz:tohum tarz:tohum ..."  (en çok 4 iş aynı anda)
OUT=$1; DK=$2; shift 2; mkdir -p "$OUT"; cd "$(dirname "$0")"
for x in $1; do t=${x%%:*}; s=${x##*:}; while [ $(jobs -r | wc -l) -ge ${PAR:-4} ]; do sleep 1; done
 (KOK=${KOK:-} timeout 900 node deneyim.js $t $s $DK > "$OUT/${t}_$s.json" 2>/dev/null) & done; wait
