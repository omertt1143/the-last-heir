#!/bin/bash
# 100 formasyon × 100 yıl, 2 paralel. Çıktı: /tmp/sim161/<F>.json
mkdir -p /tmp/sim161; cd /home/claude
cp tg.html /tmp/sim161/tg.html; seq ${1:-0} ${2:-99} | xargs -P 2 -I{} sh -c 'TG=/tmp/sim161/tg.html SURE=330000 node test/sim161.js {} 100 > /tmp/sim161/{}.json 2>/tmp/sim161/{}.err'
echo BITTI > /tmp/sim161/BITTI
