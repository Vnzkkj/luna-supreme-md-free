# LUNA SUPREME MD no Termux — passo a passo

Este ZIP já vem com as dependências do Node (`node_modules`) dentro e com seu
número de dono e chave Pix já configurados no arquivo `.env`.
Você só precisa instalar 3 programas do sistema no Termux (uma vez só).

## 1. Extraia o ZIP no celular
Baixe o ZIP e extraia. Depois, no Termux, entre na pasta extraída, por exemplo:

```
cd ~/storage/downloads/"LUNA SUPREME MD"
```

(Se ainda não deu permissão de arquivos ao Termux, rode `termux-setup-storage` uma vez.)

## 2. Instale os programas (só na primeira vez)
```
bash instalar.sh
```
Isso instala Node.js, ffmpeg, Python e o yt-dlp.

## 3. Ligue o bot
```
bash iniciar.sh
```
Vai aparecer um QR Code na tela. No WhatsApp do número do bot, vá em
**Configurações → Aparelhos conectados → Conectar um aparelho** e escaneie.

> ⚠️ Use um número secundário para o bot se puder: este tipo de bot usa uma
> biblioteca não oficial e há risco de bloqueio do número.

## 4. Teste
Num grupo onde o bot esteja, ou no seu privado com ele:
- `!menu` — lista os comandos
- `!video <link>` — baixa vídeo
- `!musica <nome ou link>` — baixa música em MP3
- `!figu` — respondendo a uma imagem/vídeo curto, cria figurinha
- `!alugar 10` — cria pedido de aluguel de 10 dias (R$ 10)
- Você (dono) aprova com `!aprovar <código>`

Preço: R$ 1 por dia (10 dias = R$ 10, 20 = R$ 20, 30 = R$ 30).
Para mudar número do dono, chave Pix ou preço, edite o arquivo `.env`.

## Manter ligado
O bot roda enquanto o Termux estiver aberto. Para ele não ser fechado pelo
Android, desative a otimização de bateria do Termux nas configurações do
celular e use o comando `termux-wake-lock` antes de iniciar.
