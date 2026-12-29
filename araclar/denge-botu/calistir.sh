#!/bin/bash
# kullanım: ./calistir.sh <betik> <çıktı.jsonl> "<arg satırları, her satır bir iş>"   (4 iş aynı anda)
B="$1";OUT="$2";shift 2
echo "$1" | xargs -P 4 -L 1 sh -c "node $(dirname $0)/$B \$0 \"\$@\" 2>/dev/null" > "$OUT"
