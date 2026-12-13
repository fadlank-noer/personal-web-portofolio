// check-media.mjs — machine-checkable subset of .brain-node/rules/data-constraints.md
// Exit 0 = all good. Exit 1 = violations listed below. Wired into verify/verify.sh.
import { readdirSync, statSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const assets = join(root, 'public', 'assets', 'projects');
const dataDir = join(root, 'src', 'data');

const IMAGE_LIMIT = 500 * 1024;      // ≤ 500 KB per image
const VIDEO_LIMIT = 5 * 1024 * 1024; // ≤ 5 MB per video
const RATIO_TARGET = 16 / 10;
const RATIO_TOL = 0.03;              // ±3%
const ICON_MIN = 512;
const IMAGE_EXT = new Set(['.webp']); // WebP REQUIRED (rule: data-constraints.md)
const LEGACY_IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg']);
const VIDEO_EXT = new Set(['.mp4', '.webm', '.mov']);

const violations = [];
let placeholders = 0;
const notes = [];

function pngDims(buf) {
  if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') return null;
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}

function jpgDims(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let o = 2;
  while (o + 9 < buf.length) {
    if (buf[o] !== 0xff) { o++; continue; }
    const marker = buf[o + 1];
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { h: buf.readUInt16BE(o + 5), w: buf.readUInt16BE(o + 7) };
    }
    o += 2 + buf.readUInt16BE(o + 2);
  }
  return null;
}

function webpDims(buf) {
  if (buf.length < 30 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') { // lossy
    return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === 'VP8L') { // lossless
    if (buf[20] !== 0x2f) return null;
    const bits = buf.readUInt32LE(21);
    return { w: (bits & 0x3fff) + 1, h: ((bits >>> 14) & 0x3fff) + 1 };
  }
  if (chunk === 'VP8X') { // extended
    return { w: buf.readUIntLE(24, 3) + 1, h: buf.readUIntLE(27, 3) + 1 };
  }
  return null;
}

function imageDims(ext, buf) {
  if (ext === '.webp') return webpDims(buf);
  if (ext === '.png') return pngDims(buf);
  if (ext === '.jpg' || ext === '.jpeg') return jpgDims(buf);
  return null;
}

// --- icons ---
const iconsDir = join(assets, 'icons');
for (const f of readdirSync(iconsDir)) {
  const p = join(iconsDir, f);
  if (!statSync(p).isFile()) continue;
  const ext = extname(f).toLowerCase();
  if (ext === '.svg') { placeholders++; continue; } // dev placeholder
  if (ext !== '.webp') { violations.push(`icons/${f}: only WebP (or SVG dev placeholder) allowed — got "${ext}"`); continue; }
  const buf = readFileSync(p);
  const d = webpDims(buf);
  if (!d) { violations.push(`icons/${f}: unreadable PNG dimensions`); continue; }
  if (d.w !== d.h) violations.push(`icons/${f}: not square (${d.w}x${d.h})`);
  if (d.w < ICON_MIN || d.h < ICON_MIN) violations.push(`icons/${f}: below ${ICON_MIN}px minimum (${d.w}x${d.h})`);
}

// --- screenshots ---
const shotsDir = join(assets, 'screenshots');
for (const id of readdirSync(shotsDir)) {
  const dir = join(shotsDir, id);
  if (!statSync(dir).isDirectory()) { violations.push(`screenshots/${id}: unexpected file at folder level`); continue; }
  const files = readdirSync(dir).sort();
  if (files.length === 0) violations.push(`screenshots/${id}: empty folder`);
  for (const f of files) {
    const p = join(dir, f);
    if (!statSync(p).isFile()) continue;
    const ext = extname(f).toLowerCase();
    const size = statSync(p).size;
    if (basename(f).toLowerCase().startsWith('placeholder.')) { placeholders++; continue; }
    if (IMAGE_EXT.has(ext)) {
      const buf = readFileSync(p);
      const d = webpDims(buf);
      if (!d) { violations.push(`screenshots/${id}/${f}: unreadable image dimensions`); continue; }
      const ratio = d.w / d.h;
      if (Math.abs(ratio - RATIO_TARGET) / RATIO_TARGET > RATIO_TOL) {
        violations.push(`screenshots/${id}/${f}: ratio ${ratio.toFixed(3)} not 16:10 ±3% (${d.w}x${d.h})`);
      }
      if (size > IMAGE_LIMIT) violations.push(`screenshots/${id}/${f}: ${(size / 1024).toFixed(0)} KB > 500 KB`);
    } else if (VIDEO_EXT.has(ext)) {
      if (size > VIDEO_LIMIT) violations.push(`screenshots/${id}/${f}: ${(size / (1024 * 1024)).toFixed(1)} MB > 5 MB`);
    } else if (LEGACY_IMAGE_EXT.has(ext)) {
      violations.push(`screenshots/${id}/${f}: convert to .webp (PNG/JPG no longer allowed)`);
    } else {
      violations.push(`screenshots/${id}/${f}: unsupported extension "${ext}" (webp/mp4/webm/mov)`);
    }
  }
}

// --- cross-check JSON references exist ---
function refExists(ref) {
  if (!ref.startsWith('/assets/projects/')) return false;
  return existsSync(join(assets, ref.slice('/assets/projects/'.length)));
}

for (const f of readdirSync(dataDir, { recursive: false })) {
  if (!f.endsWith('.json')) continue;
  const data = JSON.parse(readFileSync(join(dataDir, f), 'utf8'));
  const items = Array.isArray(data) ? data : [data];
  items.forEach((item, i) => {
    const label = Array.isArray(data) ? `${f}[${i}]` : f;
    if (item.appIcon && !refExists(item.appIcon)) violations.push(`${label}: appIcon missing on disk: ${item.appIcon}`);
    for (const s of item.screenshots ?? []) {
      if (!refExists(s)) violations.push(`${label}: screenshot missing on disk: ${s}`);
    }
  });
}

// --- report ---
if (placeholders) notes.push(`${placeholders} dev placeholder file(s) skipped (SVG icons / placeholder.*)`);
if (violations.length) {
  console.error('[check-media] VIOLATIONS:');
  for (const v of violations) console.error('  - ' + v);
  process.exit(1);
}
console.log(`[check-media] OK — all project media valid.`);
for (const n of notes) console.log(`[check-media] note: ${n}`);
