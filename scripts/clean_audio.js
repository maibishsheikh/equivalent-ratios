#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT      = path.join(__dirname, '..');
const AUDIO_DIR = path.join(ROOT, 'public', 'assets', 'audio');
const AUDIO_MAP = path.join(ROOT, 'src', 'utils', 'audioMap.js');

if (!fs.existsSync(AUDIO_DIR)) {
  console.log('No audio directory to clean.');
  process.exit(0);
}

let activeFiles = new Set();
if (fs.existsSync(AUDIO_MAP)) {
  const content = fs.readFileSync(AUDIO_MAP, 'utf-8');
  const matches = content.matchAll(/\/assets\/audio\/([a-zA-Z0-9_\-\.]+)/g);
  for (const m of matches) {
    activeFiles.add(m[1]);
  }
}

const files = fs.readdirSync(AUDIO_DIR);
let deletedCount = 0;
for (const file of files) {
  if (file.endsWith('.mp3') && !activeFiles.has(file)) {
    fs.unlinkSync(path.join(AUDIO_DIR, file));
    console.log(`🗑️ Deleted orphaned audio: ${file}`);
    deletedCount++;
  }
}

console.log(`✨ Audio cleanup complete! Removed ${deletedCount} unused files.`);
