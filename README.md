<div align="center">

<img src="docs/banner.jpg" alt="LUNA SUPREME MD" width="720">

# 🌙💎 LUNA SUPREME MD 💜

### Versão FREE — grátis pra sempre

**O bot de WhatsApp Black Violet: downloads, figurinhas, jogos, proteções e utilidades — no grupo e no PV.**

<br>

<a href="https://github.com/Vnzkkj/luna-supreme-md-free/releases/download/v1.0.0/LUNAMD.FREE.zip">
  <img src="https://img.shields.io/badge/%E2%AC%87%EF%B8%8F_BAIXAR-LUNAMD_FREE-7b2ff7?style=for-the-badge" alt="Baixar LUNAMD FREE" height="52">
</a>

**`LUNAMD.FREE.zip`** · v1.0.0 · 19,7 MB · já vem com as dependências

> 👆 **É só clicar no botão roxo acima.** Não precisa abrir o botão verde **Code** — o download certo é esse ZIP.

[![Site oficial](https://img.shields.io/badge/%F0%9F%8C%90_Site_oficial-lunasupreme.pages.dev-7b2ff7?style=for-the-badge)](https://lunasupreme.pages.dev)
[![Canal](https://img.shields.io/badge/%F0%9F%93%A3_Canal_oficial-WhatsApp-25D366?style=for-the-badge)](https://whatsapp.com/channel/0029VbENQVWKgsO2YXzfgv2g)
[![Grupo](https://img.shields.io/badge/%F0%9F%91%91_Grupo_oficial-LUNA_SUPREME_HOST-25D366?style=for-the-badge)](https://chat.whatsapp.com/HkFINJpyAfe3UKJp0zEclp)

</div>

---

## 🚀 Instalar no celular (Termux)

1. **Baixa** o `LUNAMD.FREE.zip` no botão roxo lá em cima.
2. **Extrai** o ZIP na pasta **Download** do celular — vai aparecer a pasta `luna-free-deps`.
3. **Abre o Termux** e cola estes comandos, um de cada vez:

```bash
termux-setup-storage
pkg update && pkg install -y nodejs git ffmpeg
cd ~ && rm -rf ~/luna && cp -r ~/storage/downloads/luna-free-deps ~/luna && cd ~/luna && npm start
```

> ✅ **Não precisa rodar `npm install`** — as dependências já vêm dentro do ZIP.

Na primeira ligação o terminal pergunta: **1 = QR Code** ou **2 = código de pareamento**. Escolhendo **2**, ele pede o número do bot na hora e o código vem personalizado: **LUNA-MD01**. Não precisa editar nada no `config.txt` pra isso.

Pra ligar de novo depois, é só:

```bash
cd ~/luna && npm start
```

📖 Travou em algum passo? Veja o [passo a passo completo no Termux](INSTALAR-TERMUX.md).

<details>
<summary><b>💻 Instalar no PC / hospedagem (Discloud, VPS…)</b></summary>

```bash
git clone https://github.com/Vnzkkj/luna-supreme-md-free.git
cd luna-supreme-md-free
npm install
npm start
```

</details>

<details>
<summary><b>⚙️ Configuração (<code>config.txt</code>)</b></summary>

```ini
OWNER_NUMBER=COLOQUE_SEU_NUMERO_COM_DDI_E_DDD
BOT_NAME=LUNA SUPREME MD
OWNER_NAME=COLOQUE_SEU_NOME
PAIRING_CODE=LUNAMD01
```

Chaves de IA (`GEMINI_API_KEY`, `GROQ_API_KEY`) são opcionais — a Luna já conversa sem elas.

</details>

---

## ✨ O que a versão FREE faz

| | Recurso |
|---|---|
| ⬇️ **Downloads** | `!play` música com botões Áudio/Vídeo/Letra, `!video`, `!spotify`, TikTok/Instagram |
| 🖼️ **Mídias** | `!figu` figurinha (com som!), `!attp`, `!brat`, `!toimg`, efeitos de áudio |
| 🎮 **Jogos** | `!dino`, `!sonic`, `!flappy`, `!snake`, `!2048`, `!pacman` e jogo da velha — dentro do WhatsApp |
| 🛡️ **Grupo** | anti-link inteligente, anti-bot, anti-flood, anti-pornô, captcha, boas-vindas, `!soadm` |
| 🧰 **Utilidades** | `!clima`, `!cotacao`, `!wiki`, `!noticias`, `!filme`, `!stalk`, Free Fire público (`!ffstalk`) |
| 🤖 **IA conversa** | chama pelo nome — `luna menu`, `luna play nome da música aqui` |

> 🎁 **Grupo liberado sem aluguel** na versão FREE. É só adicionar e usar.

## 🔒 Só na versão COMPLETA

Pix automático (aluguel e VIP) · painel web do dono e do cliente · VIP (Shazam, criar imagem, HD, remover fundo) · menu +18 completo · gerador de ZIP de venda e backup automático.

👉 **Quero a completa:** [lunasupreme.pages.dev](https://lunasupreme.pages.dev)

---

## ⚠️ Avisos

- Bot não oficial: usa um **número separado**, nunca teu número principal. Spam pode restringir o número.
- Não compartilha tua pasta `auth_info/` — é a sessão do teu WhatsApp.
- O código da FREE é distribuído **ofuscado**; os limites dela não são removíveis editando config.

## 📜 Termos

Uso pessoal permitido. **Proibido vender, revender ou redistribuir** esta versão como se fosse tua, e proibido remover os créditos. A versão completa é vendida só pelo criador.

<div align="center">

### 👑 Criado por Vn • @viniciusxzl

🌙💎 **LUNA SUPREME MD** 💜 — BLACK VIOLET · INTENSE LIQUID GLASS

</div>
