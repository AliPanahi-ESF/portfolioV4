// npm run lock
// Locks the ASML pictures. The originals stay in private/asml (never uploaded); the site only gets encrypted copies
// and a tiny blurred preview. New password: change private/asml-password.txt and run this again.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { webcrypto as crypto, randomInt } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const FROM = 'private/asml', TO = 'assets/locked', PASS = 'private/asml-password.txt', ROUNDS = 600000;
const TYPES = { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg' };

if (!fs.existsSync(PASS)) {      // the first time: four random words
  const words = fs.readFileSync('/usr/share/dict/words', 'utf8').split('\n').filter(w => /^[a-z]{4,7}$/.test(w));
  fs.writeFileSync(PASS, Array.from({ length: 4 }, () => words[randomInt(words.length)]).join('-') + '\n', { mode: 0o600 });
}
const password = fs.readFileSync(PASS, 'utf8').trim();
if (password.length < 12) throw new Error('This password is too short. The locked files are public, so use at least 12 characters, for example four words.');

const salt = crypto.getRandomValues(new Uint8Array(16));
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ROUNDS }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const lock = async data => { const iv = crypto.getRandomValues(new Uint8Array(12)); return Buffer.concat([iv, Buffer.from(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, data))]); };

fs.mkdirSync(TO, { recursive: true });
const files = fs.readdirSync(FROM).filter(f => TYPES[path.extname(f)]), types = {};
for (const f of files) {
  const name = path.parse(f).name, small = path.join(os.tmpdir(), `lock-${process.pid}.jpg`);
  types[name] = TYPES[path.extname(f)];
  fs.writeFileSync(`${TO}/${name}.bin`, await lock(fs.readFileSync(path.join(FROM, f))));
  execFileSync('sips', ['-s', 'format', 'jpeg', '-Z', '24', path.join(FROM, f), '--out', small], { stdio: 'ignore' });      // 24 pixels wide: only colour is left
  fs.copyFileSync(small, `${TO}/${name}.jpg`); fs.unlinkSync(small);
}
fs.writeFileSync(`${TO}/lock.json`, JSON.stringify({ salt: Buffer.from(salt).toString('base64'), rounds: ROUNDS, check: (await lock(new TextEncoder().encode('open'))).toString('base64'), types }) + '\n');
console.log(`Locked ${files.length} pictures. The password is in ${PASS}`);
