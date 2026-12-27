# 🌙💎 LUNA SUPREME MD FREE — instalar no Termux sem erro

Segue **na ordem**. O erro mais comum é tentar instalar dentro da pasta
**Download**: o Android não deixa o `npm` criar os atalhos (`symlink`) ali e
dá `EACCES: permission denied`. Por isso a pasta é **copiada pra dentro do
Termux** (`~/luna`) antes de instalar. Não pula essa parte.

> ⚠️ Usa um **número separado** pro bot, nunca teu número principal.
> Bot não oficial pode restringir o número se mandar spam.

---

## 1. Baixa e extrai (vai pra Download mesmo, é normal)

1. Baixa o ZIP do GitHub: botão verde **Code → Download ZIP**.
2. Extrai o ZIP na pasta **Download**. Vai aparecer a pasta
   `luna-supreme-md-free-main`.
3. **Não roda nada dentro dessa pasta ainda.**

## 2. Configura o `config.txt` — pode ser antes OU depois de copiar

Abre o `config.txt` que está dentro da pasta extraída (no gerenciador de
arquivos mesmo) e preenche:

```ini
OWNER_NUMBER=5511999999999
BOT_NAME=LUNA SUPREME MD
OWNER_NAME=Teu nome
OWNER_INSTAGRAM=@teuinstagram
OWNER_TIKTOK=@teutiktok
PAIRING_CODE=LUNAMD01
GEMINI_API_KEY=
GROQ_API_KEY=
```

- `OWNER_NUMBER`: **teu número de dono**, com DDI + DDD, só números,
  sem `+`, sem espaço e sem traço. Exemplo: `5511999999999`.
- Não precisa escolher conexão aqui: ao ligar pela primeira vez, o
  terminal pergunta **1 = QR Code** ou **2 = código de pareamento**.
  Escolhendo 2, ele pede o número do bot na hora (DDI + DDD, só
  números) e o código vem personalizado: **LUNA-MD01**.
- `GEMINI_API_KEY` e `GROQ_API_KEY` são **opcionais** — pode deixar vazio.

**Importante:** se configurar **antes** de copiar, copia a pasta **depois**
de salvar (passo 4 copia tudo junto, incluindo o `config.txt` já editado).
Se já copiou, edita o `config.txt` de dentro de `~/luna` — editar o da
pasta Download depois da cópia **não** muda o bot que está rodando.

## 3. Prepara o Termux (só na primeira vez)

Abre o Termux, cola este comando e aperta Enter. Quando pedir permissão
de arquivos, aceita (**Permitir**):

```bash
termux-setup-storage
```

Depois instala os programas (demora um pouco na primeira vez):

```bash
pkg update && pkg install -y nodejs git ffmpeg
```

## 4. Copia pra dentro do Termux e instala (comando único)

Cola este comando inteiro e aperta Enter:

```bash
cd ~ && rm -rf ~/luna && cp -r ~/storage/downloads/luna-supreme-md-free-main ~/luna && cd ~/luna && npm install
```

O que ele faz, em ordem: entra na pasta do Termux → apaga uma cópia antiga
de `~/luna` se existir → copia a pasta do Download pra `~/luna` → entra
nela → instala as dependências (`npm install`).

- Se der erro dizendo que a pasta não existe, o nome extraído está
  diferente. Roda `ls ~/storage/downloads` pra ver o nome certo e troca
  `luna-supreme-md-free-main` no comando pelo nome que aparecer.
- ⚠️ Se tu **já tinha o bot conectado** em `~/luna`, esse comando apaga a
  sessão (`auth_info`) e vai pedir QR de novo. Pra só atualizar sem perder
  a conexão, não roda esse comando — fala com o suporte antes.

## 5. Confere a configuração (se ainda não configurou)

Se pulou o passo 2, edita agora o arquivo `~/luna/config.txt` com teu
número e nome, do mesmo jeito explicado no passo 2, e salva.

## 6. Liga o bot

```bash
cd ~/luna && npm start
```

O terminal pergunta como conectar: digita **1** pra QR Code ou **2**
pra código de pareamento e aperta Enter.

- **1 (QR):** aparece um QR Code na tela. No WhatsApp do **número do
  bot**: **Configurações → Aparelhos conectados → Conectar um
  aparelho** e escaneia.
- **2 (código):** ele pede o número do bot (DDI + DDD, só números) e
  mostra o código **LUNA-MD01**. No WhatsApp do número do bot:
  **Configurações → Aparelhos conectados → Conectar um aparelho →
  Conectar com número de telefone** e digita o código.

Conectou? Testa mandando `!menu` no privado do bot ou num grupo com ele.

## 7. Pra ligar de novo depois

Não precisa instalar nada outra vez. É só:

```bash
cd ~/luna && npm start
```

Pra o Android não fechar o Termux sozinho: desativa a otimização de
bateria do Termux nas configurações do celular e roda `termux-wake-lock`
antes de ligar o bot.

---

## ❌ Erros comuns e a solução

| Erro na tela | Causa | Solução |
|---|---|---|
| `Cannot find module 'express'` (`MODULE_NOT_FOUND`) | Ligou sem instalar, ou instalou em outra pasta | Roda o comando do **passo 4** inteiro, depois `npm start` |
| `EACCES: permission denied, symlink ...` | Rodou `npm install` dentro da pasta **Download** | Não instala no Download. Roda o comando do **passo 4**, que copia pra `~/luna` e instala lá |
| Pasta não encontrada ao copiar | Nome da pasta extraída diferente, ou ZIP não extraído | Extrai o ZIP no Download e confere o nome com `ls ~/storage/downloads` |
| Bot não reconhece o dono | `OWNER_NUMBER` errado ou com `+`/espaço | Corrige no `~/luna/config.txt`: só números, DDI + DDD, e religa |
| QR Code não aparece | Escolheu 2 (código), ou bot já conectado | Liga de novo e escolhe **1**; já conectado não pede QR de novo |
| Bot cai quando fecha o Termux | Android matando o app | `termux-wake-lock` + tirar otimização de bateria do Termux |

> 🔒 Nunca compartilha a pasta `auth_info/` — ela é a sessão do teu
> WhatsApp. Quem tiver ela, entra na tua conta.

### 👑 Criado por Vn • @viniciuskzl
🌙💎 **LUNA SUPREME MD** 💜 — versão completa com Pix automático e painel:
[lunasupreme.pages.dev](https://lunasupreme.pages.dev)
