#!/data/data/com.termux/files/usr/bin/bash
set -e
echo "Atualizando pacotes do Termux..."
pkg update -y
echo "Instalando Node.js, ffmpeg e Python..."
pkg install -y nodejs ffmpeg python
echo "Instalando yt-dlp (downloads de vídeo/música)..."
pip install -U yt-dlp
echo ""
echo "✅ Instalação concluída!"
echo "Agora rode: bash iniciar.sh"
echo "E escaneie o QR Code com o WhatsApp do número do bot."
