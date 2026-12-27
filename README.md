<div align="center">

<img src="docs/banner.jpg" alt="LUNA SUPREME MD" width="720">

# 🌙💎 LUNA SUPREME MD 💜

### Versão FREE — grátis pra sempre

**O bot de WhatsApp Black Violet: downloads, figurinhas, jogos, proteções e utilidades — direto no grupo e no PV.**

[![Site oficial](https://img.shields.io/badge/🌐_Site_oficial-lunasupreme.pages.dev-7b2ff7?style=for-the-badge)](https://lunasupreme.pages.dev)
[![Canal](https://img.shields.io/badge/📣_Canal_oficial-WhatsApp-25D366?style=for-the-badge)](https://whatsapp.com/channel/0029VbENQVVKgsO2YXzfgv2g)
[![Grupo](https://img.shields.io/badge/👑_Grupo_oficial-LUNA_SUPREME_HOST-25D366?style=for-the-badge)](https://chat.whatsapp.com/HkFINJpyAfe3UKJp0zEclp)

![Node](https://img.shields.io/badge/Node.js-%E2%89%A518-339933?logo=node.js&logoColor=white)
![WhatsApp](https://img.shields.io/badge/WhatsApp-Baileys-25D366?logo=whatsapp&logoColor=white)
![Grátis](https://img.shields.io/badge/Pre%C3%A7o-GR%C3%81TIS-7b2ff7)

</div>

## ⬇️ Download principal — com dependências

> **Baixe pela [Release v1.0.0](/Vnzkkj/luna-supreme-md-free/releases/tag/v1.0.0): [`luna-supreme-md-free-com-dependencias.zip`](/Vnzkkj/luna-supreme-md-free/releases/download/v1.0.0/luna-supreme-md-free-com-dependencias.zip)** — já vem com as dependências incluídas. **Não precisa rodar `npm install`.** Não use o **Code → Download ZIP** como download principal: ele vem sem as dependências.

---

## ✨ O que a versão FREE faz

| | Recurso |
|---|---|
| ⬇️ **Downloads** | `!play` música com botões Áudio/Vídeo/Letra, `!video`, `!spotify`, TikTok/Instagram |
| 🖼️ **Mídias** | `!figu` figurinha (com som!), `!attp`, `!brat`, `!toimg`, efeitos de áudio |
| 🎮 **Jogos** | `!dino`, `!sonic`, `!flappy`, `!snake`, `!2048`, `!pacman` e jogo da velha — dentro do WhatsApp |
| 🛡️ **Grupo** | anti-link inteligente, anti-bot, anti-flood, anti-pornô, captcha, boas-vindas, `!soadm` |
| 🧰 **Utilidades** | `!clima`, `!cotacao`, `!wiki`, `!noticias`, `!filme`, `!stalk`, Free Fire público (`!ffskin`) |
| 🤖 **IA conversa** | chama pelo nome — `luna menu`, `luna play nome da música aqui` |

> 🎁 **Grupo liberado sem aluguel** na versão FREE. É só adicionar e usar.

## 🔒 O que só a versão COMPLETA tem

- 💸 **Pix automático** — aluguel de grupo e VIP PV ativando sozinho (Mercado Pago)
- 🌐 **Painel web** do dono e do cliente (ligar/desligar, grupos, VIPs, pedidos)
- 👑 **VIP** — Shazam, criar imagem, HD, remover fundo, editar foto, Pin
- 🔞 Menu +18 completo
- 📦 Gerador de ZIP de venda e backup automático

👉 **Quero a completa:** [lunasupreme.pages.dev](https://lunasupreme.pages.dev)

---

## 🚀 Como instalar

### No celular (Termux)

📖 **Passo a passo completo, sem erro: [INSTALAR-TERMUX.md](INSTALAR-TERMUX.md)**

Resumo: baixa o ZIP **com dependências** pela [**Release v1.0.0**](/Vnzkkj/luna-supreme-md-free/releases/tag/v1.0.0) (`luna-supreme-md-free-com-dependencias.zip`), extrai na pasta **Download** — a pasta extraída é a `luna-free-deps`
e edita o `config.txt` (teu número com DDI+DDD, só números, e teu nome) —
pode configurar **antes ou depois** de copiar, só não edita a cópia errada.

⚠️ **Não precisa rodar `npm install`** — as dependências já vêm no ZIP da Release. Primeiro copia a pasta `luna-free-deps` pra dentro do Termux (o Android bloqueia symlink na pasta Download, erro `EACCES: permission denied, symlink`), depois é só ligar:

```bash
termux-setup-storage
pkg update && pkg install -y nodejs git ffmpeg
cd ~ && rm -rf ~/luna && cp -r ~/storage/downloads/luna-free-deps ~/luna && cd ~/luna && npm start
```

Na primeira ligação o terminal pergunta: **1 = QR Code** ou
**2 = código de pareamento**. Não precisa editar nada no `config.txt`
pra isso — escolhendo **2**, ele pede o número do bot na hora e o
código vem personalizado: **LUNA-MD01**. Pra ligar de novo depois, é
só `cd ~/luna && npm start` (já conectado, não pergunta de novo).

### No PC / hospedagem (Discloud, VPS…)
```bash
git clone https://github.com/Vnzkkj/luna-supreme-md-free.git
cd luna-supreme-md-free
npm install
npm start
```

### ⚙️ `config.txt`
```ini
OWNER_NUMBER=COLOQUE_SEU_NUMERO_COM_DDI_E_DDD
BOT_NAME=LUNA SUPREME MD
OWNER_NAME=COLOQUE_SEU_NOME
PAIRING_CODE=LUNAMD01
```
Chaves de IA (`GEMINI_API_KEY`, `GROQ_API_KEY`) são opcionais — a Luna já conversa sem elas.

---

## ⚠️ Avisos honestos

- Bot não oficial: usa um **número separado**, nunca teu número principal. Spam pode restringir o número.
- Não compartilha tua pasta `auth_info/` — é a sessão do teu WhatsApp.
- Código da FREE é distribuído **ofuscado**; os limites dela não são removíveis editando config.

## 📜 Termos

Uso pessoal permitido. **Proibido vender, revender ou redistribuir** esta versão como se fosse tua, e proibido remover os créditos. A versão completa é vendida só pelo criador.

<div align="center">

### 👑 Criado por Vn • @viniciuskzl
🌙💎 **LUNA SUPREME MD** 💜 — BLACK VIOLET · INTENSE LIQUID GLASS

</div>
