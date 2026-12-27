#!/data/data/com.termux/files/usr/bin/bash
cd "$(dirname "$0")"
while true; do
  node src/start-free.js
  code=$?
  if [ "$code" -eq 42 ]; then
    echo "Sessão resetada. Gerando novo código de pareamento..."
    continue
  fi
  break
done
