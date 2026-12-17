#!/bin/bash
# Tüm testler: node birim testleri + tarama + bekçi. Hata varsa çıkış kodu 1.
cd /home/claude; F=0
python3 src/derle.py || exit 1
for t in zs158 sofra158 tf156 z156 d155 v146 final64 k145 gelir158 yer85_run inziva157; do
  [ -f test/$t.js ] || continue
  full=$(node test/$t.js 2>&1); rc=$?; o=$(echo "$full" | grep -v "^    at\|rk147" | tail -1)
  if [ $rc -ne 0 ] || echo "$full" | grep -v rk147 | grep -qE "TypeError|ReferenceError|SyntaxError|^Node.js v"; then echo "✗ $t: ÇÖKTÜ (rc=$rc) $(echo "$full" | grep -m1 -E 'Error')"; F=1; continue; fi
  if echo "$o" | grep -qiE "bad [1-9]|BAD [1-9]|HATA [1-9]|Error|hata:|FAIL"; then echo "✗ $t: $o"; F=1; else echo "✓ $t: $o"; fi
done
o=$(python3 test/sweep158.py 2>&1 | tail -2 | tr '\n' ' '); echo "$o" | grep -q "hata 0 noop [0-9]* bad 0.*hata 0" && echo "✓ sweep: $o" || { echo "✗ sweep: $o"; F=1; }
python3 test/bekci.py || F=1
exit $F
