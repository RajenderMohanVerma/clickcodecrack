#!/usr/bin/env node
/* Generate ClickCodeCrack PWA PNG icons with Node built-ins only.
   Run at Vercel build time so binary icons need not live in git. */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT = path.join(__dirname, '..', 'public', 'icons');
fs.mkdirSync(OUT, { recursive: true });

const crcTable = [];
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function encodePng(size, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6; // 8-bit RGBA
  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
const lerp = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v[i]) * t));
function segDist(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}
function draw(size, maskable) {
  const rgba = Buffer.alloc(size * size * 4);
  const navy = [10, 46, 79], emerald = [6, 95, 70], green = [16, 185, 129];
  const pad = maskable ? 0.18 : 0.08;
  const lo = pad, hi = 1 - pad, w = hi - lo;
  const X = u => lo + w * u, Y = v => lo + w * v;
  const lw = w * 0.045;
  const segs = [
    // left chevron <  (white)
    [X(0.34), Y(0.30), X(0.14), Y(0.50), [255, 255, 255]],
    [X(0.14), Y(0.50), X(0.34), Y(0.70), [255, 255, 255]],
    // right chevron > (white)
    [X(0.66), Y(0.30), X(0.86), Y(0.50), [255, 255, 255]],
    [X(0.86), Y(0.50), X(0.66), Y(0.70), [255, 255, 255]],
    // slash / (amber)
    [X(0.56), Y(0.24), X(0.44), Y(0.76), [245, 176, 65]],
  ];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size, t = (u + v) / 2;
      let col = t < 0.62 ? lerp(navy, emerald, (t / 0.62) * 0.9) : lerp(emerald, green, (t - 0.62) / 0.38);
      for (const [x1, y1, x2, y2, c] of segs) {
        if (segDist(u, v, x1, y1, x2, y2) < lw) col = c;
      }
      const i = (y * size + x) * 4;
      rgba[i] = col[0]; rgba[i + 1] = col[1]; rgba[i + 2] = col[2]; rgba[i + 3] = 255;
    }
  }
  return encodePng(size, rgba);
}
const files = [
  ['icon-192.png', draw(192, false)],
  ['icon-512.png', draw(512, false)],
  ['maskable-512.png', draw(512, true)],
  ['apple-touch-icon.png', draw(180, false)],
];
for (const [name, buf] of files) {
  fs.writeFileSync(path.join(OUT, name), buf);
  console.log(name, buf.length, 'bytes');
}
