#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const SRC_DIR = path.join(ROOT, 'src');
const ENTRY = path.join(SRC_DIR, 'index.html');
const DEFAULT_OUT = path.join(ROOT, 'dist', 'dersbaz.html');

const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const outIdx = args.indexOf('--out');
const OUT_FILE = outIdx !== -1 && args[outIdx + 1]
  ? path.resolve(ROOT, args[outIdx + 1])
  : DEFAULT_OUT;

function readSrcAsset(relPath) {
  const full = path.resolve(SRC_DIR, relPath);
  if (!full.startsWith(SRC_DIR + path.sep)) {
    throw new Error(`Geçersiz kaynak yolu: ${relPath}`);
  }
  if (!fs.existsSync(full)) {
    throw new Error(`Eksik kaynak dosyası: src/${relPath}`);
  }
  return { full, content: fs.readFileSync(full, 'utf8') };
}

function main() {
  if (!fs.existsSync(ENTRY)) {
    throw new Error(`Giriş dosyası bulunamadı: ${ENTRY}`);
  }

  const template = fs.readFileSync(ENTRY, 'utf8');
  let cssCount = 0;
  let jsCount = 0;

  let bundled = template.replace(
    /<link\s+rel="stylesheet"\s+href="([^"]+)"\s*>/g,
    (match, href) => {
      if (/^https?:\/\//i.test(href)) return match;
      const { content } = readSrcAsset(href);
      cssCount++;
      return `<style>\n${content}</style>`;
    }
  );

  bundled = bundled.replace(
    /<script\s+src="([^"]+)"><\/script>/g,
    (match, src) => {
      if (/^https?:\/\//i.test(src)) return match;
      const { full, content } = readSrcAsset(src);
      // Syntax-check each JS file with Node's vm.Script before bundling
      try {
        new vm.Script(content, { filename: path.relative(ROOT, full) });
      } catch (err) {
        throw new Error(`Sözdizimi hatası (${src}): ${err.message}`);
      }
      if (/<\/script>/i.test(content)) {
        throw new Error(`Güvensiz </script> etiketi bulundu: ${src}`);
      }
      jsCount++;
      return `<script>\n${content}</script>`;
    }
  );

  if (checkOnly) {
    console.log(`Doğrulama başarılı: ${cssCount} CSS ve ${jsCount} JS dosyası hatasız.`);
    return;
  }

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, bundled, 'utf8');

  const bytes = Buffer.byteLength(bundled, 'utf8');
  const kb = (bytes / 1024).toFixed(1);
  console.log(`Derlendi: ${path.relative(ROOT, OUT_FILE)} (${kb} KB · ${cssCount} CSS, ${jsCount} JS)`);
}

try {
  main();
} catch (err) {
  console.error(`Hata: ${err.message}`);
  process.exit(1);
}
