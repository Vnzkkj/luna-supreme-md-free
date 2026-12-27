<div align="center">

# 🌙💎 LUNA SUPREME MD FREE

### Instalar no Termux, sem erro

<a href="https://github.com/Vnzkkj/luna-supreme-md-free/releases/download/v1.0.0/LUNAMD.FREE.zip">
  <img src="https://img.shields.io/badge/%E2%AC%87%EF%B8%8F_BAIXAR-LUNAMD_FREE-7b2ff7?style=for-the-badge" alt="Baixar LUNAMD FREE" height="52">
</a>

**`LUNAMD.FREE.zip`** · v1.0.0 · já vem com as dependências

</div>

> 👆 **O download é só esse botão roxo.** Não precisa abrir o botão verde **Code**.
>
> ⚠️ Usa um **número separado** pro bot, nunca teu número principal. Bot não oficial pode restringir o número se mandar spam.

Segue **na ordem** — não pula nenhum passo.

---

## 1. Baixa e extrai

1. Clica no **botão roxo** lá em cima e baixa o `LUNAMD.FREE.zip`.
2. Extrai o ZIP na pasta **Download** do celular. Vai aparecer a pasta `luna-free-deps`.
3. **Não roda nada dentro dessa pasta ainda.**

## 2. (Opcional) Configura o `config.txt`

Pra conectar, não precisa editar nada: escolhendo o **código de pareamento**, o bot pede o número na hora. Mas se quiser deixar teu nome e número prontos, abre o `config.txt` dentro da pasta extraída e preenche:

```ini
OWNER_NUMBER=5511999999999
BOT_NAME=LUNA SUPREME MD
OWNER_NAME=Teu nome
PAIRING_CODE=LUNAMD01
```

- `OWNER_NUMBER`: teu número com DDI + DDD, **só números** (ex.: `5511999999999`).
- Chaves de IA (`GEMINI_API_KEY`, `GROQ_API_KEY`) são opcionais — a Luna já conversa sem elas.

Pode configurar **antes ou depois** de copiar — só não edita a cópia errada.

## 3. Prepara o Termux

Abre o Termux e cola estes comandos, um de cada vez:

```bash
termux-setup-storage
pkg update && pkg install -y nodejs git ffmpeg
```

- `termux-setup-storage`: na janela que abrir, toca em **Permitir**.
- Se o `pkg update` perguntar algo, aperta **Enter** (ou digita `y` e Enter).

## 4. Copia pra dentro do Termux e liga (comando único)

Cola este comando inteiro e aperta Enter:

```bash
cd ~ && rm -rf ~/luna && cp -r ~/storage/downloads/luna-free-deps ~/luna && cd ~/luna && npm start
```

O que ele faz, em ordem: entra na pasta do Termux → apaga uma cópia antiga de `~/luna` se existir → copia a pasta do Download pra `~/luna` → entra nela → liga o bot.

> ✅ **Não precisa rodar `npm install`** — as dependências já vêm dentro do ZIP.
>
> 💡 Por que copiar? O Android bloqueia atalhos (`symlink`) na pasta Download e dá o erro `EACCES: permission denied, symlink`. Dentro do Termux (`~/luna`) isso não acontece.

- Se der erro dizendo que a pasta não existe, o nome extraído está diferente. Roda `ls ~/storage/downloads` pra ver o nome certo e troca `luna-free-deps` no comando pelo nome que aparecer.
- ⚠️ Se tu **já tinha o bot conectado** em `~/luna`, esse comando apaga a sessão (`auth_info`) e vai pedir QR de novo. Pra só atualizar sem perder a conexão, não roda esse comando — fala com o suporte antes.

## 5. Conecta o WhatsApp

O terminal pergunta como conectar: digita **1** pra QR Code ou **2** pra código de pareamento e aperta Enter.

- **1 (QR):** aparece um QR Code na tela. No WhatsApp do **número do bot**: **Configurações → Aparelhos conectados → Conectar um aparelho** e escaneia.
- **2 (código):** ele pede o número do bot (DDI + DDD, só números) e mostra o código **LUNA-MD01**. No WhatsApp do número do bot: **Configurações → Aparelhos conectados → Conectar um aparelho → Conectar com número de telefone** e digita o código.

Conectou? Testa mandando `!menu` no privado do bot ou num grupo com ele.

## 6. Pra ligar de novo depois

Não precisa instalar nada outra vez. É só:

```bash
cd ~/luna && npm start
```

Pra o Android não fechar o Termux sozinho: desativa a otimização de bateria do Termux nas configurações do celular e roda `termux-wake-lock` antes de ligar o bot.

---

## ❌ Erros comuns e a solução

| Erro na tela | Causa | Solução |
|---|---|---|
| `Cannot find module 'express'` (`MODULE_NOT_FOUND`) | Baixou o ZIP errado ou ligou fora da pasta `~/luna` | Baixa o `LUNAMD.FREE.zip` no botão roxo e roda o comando do **passo 4** inteiro |
| `EACCES: permission denied, symlink` | Tentou rodar dentro da pasta **Download** | Não roda lá. Roda o comando do **passo 4**, que copia pra `~/luna` e liga de lá |
| Pasta não encontrada ao copiar | Nome da pasta extraída diferente, ou ZIP não extraído | Extrai o ZIP no Download e confere o nome com `ls ~/storage/downloads` |

<div align="center">

🌙💎 **LUNA SUPREME MD** 💜 — BLACK VIOLET · INTENSE LIQUID GLASS

</div>
