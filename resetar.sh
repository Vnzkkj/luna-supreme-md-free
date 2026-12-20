#!/data/data/com.termux/files/usr/bin/bash
cd "$(dirname "$0")"
pkill -f "node src/index.js" 2>/dev/null
sleep 1
rm -rf auth_info
echo "Sessão apagada. Iniciando para gerar novo código de pareamento..."
bash iniciar.sh
