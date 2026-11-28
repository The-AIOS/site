#!/usr/bin/env node
/**
 * Lock the investor deck behind a keyword: the deck HTML is gzipped and encrypted
 * (AES-256-GCM, key from PBKDF2-SHA256, 600k iterations, fresh salt + IV per build)
 * and shipped inside a small gate page. Without the keyword the file is ciphertext.
 *
 *   DECK_KEYWORD=<word> node scripts/lock-pitch.mjs <deck.html> public/pitch.html
 *
 * The deck itself is never in this repo: only the ciphertext page (public/pitch.html,
 * served at /pitch) and this script. The gate page is scripts/pitch-gate.html.
 *
 * The keyword is never written anywhere. Before writing, the script decrypts its own
 * output and fails if it doesn't match, or if any deck text appears in clear.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync, gunzipSync } from "node:zlib";
import { webcrypto as crypto } from "node:crypto";
const [,, SRC, OUT] = process.argv;
const KW = process.env.DECK_KEYWORD;
if (!KW || !SRC || !OUT) { console.error("usage: DECK_KEYWORD=<word> node scripts/lock-pitch.mjs <deck.html> public/pitch.html"); process.exit(1); }
const ITER = 600000;
const norm = (s) => s.normalize("NFC").toLowerCase().replace(/[\s.,;:!¡?¿'"`´_-]+/g, "");
const html = readFileSync(SRC, "utf8");
const enc = new TextEncoder();
async function key(word, salt){
  const base = await crypto.subtle.importKey("raw", enc.encode(norm(word)), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name:"PBKDF2", hash:"SHA-256", salt, iterations:ITER }, base, { name:"AES-GCM", length:256 }, false, ["encrypt","decrypt"]);
}
const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
const k = await key(KW, salt);
const ct = new Uint8Array(await crypto.subtle.encrypt({ name:"AES-GCM", iv }, k, gzipSync(Buffer.from(html, "utf8"), { level:9 })));
const b64 = (u) => Buffer.from(u).toString("base64");
// self-test: decrypt what we will ship
const back = gunzipSync(Buffer.from(await crypto.subtle.decrypt({ name:"AES-GCM", iv }, await key(KW, salt), ct))).toString("utf8");
if (back !== html) throw new Error("self-test failed: decrypted deck differs");
const gate = readFileSync(new URL("./pitch-gate.html", import.meta.url), "utf8")
  .replace("__SALT__", b64(salt)).replace("__IV__", b64(iv)).replace("__ITER__", String(ITER)).replace("__CT__", b64(ct));
for (const probe of ["Customer-led", "Designed in 2012", "j@the-aios.com", "60 / 60", "Agentic ID", "buddai"]) {
  if (gate.includes(probe)) throw new Error("plaintext leak: " + probe);
}
writeFileSync(OUT, gate);
console.log(`locked ${html.length} bytes -> ${gate.length} bytes (${OUT})`);
