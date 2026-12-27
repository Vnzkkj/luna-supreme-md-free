'use strict';
// Entrada da FREE: na primeira conexão a pessoa escolhe QR ou código
// no terminal, sem editar CONNECT_MODE/BOT_NUMBER no config.txt.
// Escolhendo código, o número do bot é pedido na hora e o código de
// pareamento vem personalizado: LUNAMD01.
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { spawn } = require('child_process');

const root = path.join(__dirname, '..');

function readConfigTxt() {
  const out = {};
  try {
    for (const line of fs.readFileSync(path.join(root, 'config.txt'), 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
      if (m) out[m[1]] = m[2];
    }
  } catch {}
  return out;
}

// config.txt antigo tinha CONNECT_MODE/BOT_NUMBER e ele sobrescreve a
// escolha do terminal. Limpa só essas duas linhas (a escolha agora é
// na tela) e garante o código personalizado.
function normalizeConfigTxt() {
  const file = path.join(root, 'config.txt');
  try {
    let text = fs.readFileSync(file, 'utf8');
    const before = text;
    text = text.replace(/^\s*CONNECT_MODE\s*=.*$/m, 'CONNECT_MODE=');
    text = text.replace(/^\s*BOT_NUMBER\s*=.*$/m, 'BOT_NUMBER=');
    if (!/^\s*PAIRING_CODE\s*=/m.test(text)) text += '\nPAIRING_CODE=LUNAMD01\n';
    if (text !== before) fs.writeFileSync(file, text);
  } catch {}
}

function alreadyRegistered() {
  try {
    const creds = JSON.parse(fs.readFileSync(path.join(root, 'auth_info', 'creds.json'), 'utf8'));
    return !!creds.registered;
  } catch { return false; }
}

// Fila de linhas: colar "2" e o número de uma vez não perde a 2ª linha.
function makeAsk(rl) {
  const queue = [];
  const waiters = [];
  rl.on('line', (line) => {
    if (waiters.length) waiters.shift()(line);
    else queue.push(line);
  });
  return (question) => {
    process.stdout.write(question);
    if (queue.length) return Promise.resolve(queue.shift());
    return new Promise((resolve) => waiters.push(resolve));
  };
}

async function choose() {
  const cfg = readConfigTxt();
  const envMode = String(process.env.CONNECT_MODE || '').trim().toLowerCase();
  // Já conectado, ou modo forçado por variável de ambiente (hospedagem):
  // não pergunta nada.
  if (alreadyRegistered() || envMode === 'qr' || envMode === 'code') {
    return {
      mode: envMode === 'code' ? 'code' : 'qr',
      number: String(process.env.BOT_NUMBER || cfg.BOT_NUMBER || '').replace(/\D/g, ''),
    };
  }
  // Sem terminal (hospedagem sem tela): segue o config.txt, padrão QR.
  if (!process.stdin.isTTY) {
    const mode = String(cfg.CONNECT_MODE || 'qr').trim().toLowerCase() === 'code' ? 'code' : 'qr';
    const number = String(cfg.BOT_NUMBER || '').replace(/\D/g, '');
    return { mode: mode === 'code' && number ? 'code' : 'qr', number };
  }
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const ask = makeAsk(rl);
  try {
    console.log('\n🌙💎 LUNA SUPREME MD — como quer conectar?');
    console.log('  1 = QR Code (escanear com o WhatsApp)');
    console.log('  2 = Código de pareamento (LUNA-MD01)');
    let mode = '';
    while (!mode) {
      const answer = String(await ask('Escolhe 1 ou 2 (Enter = 1): ')).trim();
      if (answer === '' || answer === '1') mode = 'qr';
      else if (answer === '2') mode = 'code';
      else console.log('Digita só 1 ou 2.');
    }
    let number = '';
    if (mode === 'code') {
      while (number.length < 10 || number.length > 15) {
        const answer = await ask('📱 Número do bot com DDI+DDD (ex.: 5538999999999): ');
        number = String(answer || '').replace(/\D/g, '');
        if (number.length < 10 || number.length > 15) {
          console.log('Número inválido, tenta de novo (só números, com DDI e DDD).');
        }
      }
    }
    return { mode, number };
  } finally {
    rl.close();
  }
}

(async () => {
  normalizeConfigTxt();
  const { mode, number } = await choose();
  const env = {
    ...process.env,
    CONNECT_MODE: mode,
    PAIRING_CODE: process.env.PAIRING_CODE || 'LUNAMD01',
  };
  if (number) env.BOT_NUMBER = number;
  if (process.env.LUNA_PAIRING_DRY_RUN === '1') {
    console.log(JSON.stringify({ mode, number, pairingCode: env.PAIRING_CODE }));
    return;
  }
  const child = spawn(process.execPath, [path.join(__dirname, 'index.js')], {
    cwd: root,
    env,
    stdio: 'inherit',
  });
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => child.kill(signal));
  }
  child.on('exit', (code, signal) => {
    if (signal) process.kill(process.pid, signal);
    else process.exit(code == null ? 1 : code);
  });
})().catch((error) => {
  console.error('Erro ao iniciar:', error.message);
  process.exit(1);
});
