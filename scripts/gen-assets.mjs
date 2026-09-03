// Generates placeholder brand/image assets under public/static/img so the
// page's existing image paths resolve locally. These are stand-ins for the
// real assets already hosted on the production site — swap them out before launch.
import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "static", "img");

function write(rel, content) {
  const p = join(ROOT, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content);
  console.log("wrote", rel);
}

/* ------------------------------------------------ SVG wordmark placeholders */
function badgeSvg({ bg, fg = "#FFFFFF", label, size = 150, border = true }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="24" fill="${bg}"/>
  ${border ? `<rect x="1" y="1" width="${size - 2}" height="${size - 2}" rx="23" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>` : ""}
  <text x="50%" y="53%" text-anchor="middle" dominant-baseline="central" font-family="Arial, Helvetica, sans-serif" font-size="${size * 0.16}" font-weight="700" fill="${fg}" letter-spacing="1">${label}</text>
</svg>`;
}

/* Monochrome "trusted-by" wordmarks — each with a distinct geometric mark so the
   strip reads as real logos, not a row of identical grey labels. Neutral grey
   palette keeps the single green accent exclusive to brand/positive states. */
const GRAY = "#4A5568";
const GRAY2 = "#5A6472";
const FONT = "Arial, Helvetica, sans-serif";

function partnerLogo(icon, label, size = 15) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="44" viewBox="0 0 132 44">
  ${icon}
  <text x="32" y="27" font-family="${FONT}" font-size="${size}" font-weight="700" fill="${GRAY}" letter-spacing="0.3">${label}</text>
</svg>`;
}

function partnerWordmark(label, size, italic = false, tracking = 1) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="44" viewBox="0 0 132 44">
  <text x="50%" y="53%" text-anchor="middle" dominant-baseline="central" font-family="${FONT}" font-size="${size}" font-weight="800" ${italic ? 'font-style="italic"' : ""} fill="${GRAY}" letter-spacing="${tracking}">${label}</text>
</svg>`;
}

/* Realistic payment-method logos (marks + wordmarks) drawn as transparent SVG
   so they sit directly on the dark surface. Apple/Google marks are simplified
   but recognisable at badge size. */
function paySvg(inner, size = 150) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${inner}</svg>`;
}

write(
  "payments/visa.svg",
  paySvg(`<text x="50%" y="52%" text-anchor="middle" dominant-baseline="central" font-family="${FONT}" font-size="50" font-weight="800" font-style="italic" fill="#1A1F71" letter-spacing="2">VISA</text>`),
);

write(
  "payments/mastercard.svg",
  paySvg(`<circle cx="56" cy="58" r="32" fill="#EB001B"/><circle cx="90" cy="58" r="32" fill="#F79E1B" fill-opacity="0.9"/><text x="50%" y="128" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" fill="#1F2937">mastercard</text>`),
);

write(
  "payments/paypal.svg",
  paySvg(`<text x="50%" y="52%" text-anchor="middle" dominant-baseline="central" font-family="${FONT}" font-size="40" font-weight="800" font-style="italic"><tspan fill="#003087">Pay</tspan><tspan fill="#009CDE">Pal</tspan></text>`),
);

write(
  "payments/applepay.svg",
  paySvg(`<defs><mask id="bite"><rect width="150" height="150" fill="#FFFFFF"/><circle cx="97" cy="70" r="17" fill="#000000"/></mask></defs><circle cx="72" cy="82" r="30" fill="#000000" mask="url(#bite)"/><circle cx="96" cy="82" r="30" fill="#000000" mask="url(#bite)"/><path d="M76 54 C79 45 88 44 89 50 C90 54 84 57 79 55 Z" fill="#000000"/><text x="50%" y="138" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="700" fill="#000000">Pay</text>`),
);

write(
  "payments/googlepay.svg",
  paySvg(`<g fill="none" stroke-width="12" stroke-linecap="round"><path d="M48 75 A27 27 0 0 1 75 48" stroke="#4285F4"/><path d="M75 48 A27 27 0 0 1 102 75" stroke="#EA4335"/><path d="M102 75 A27 27 0 0 1 75 102" stroke="#FBBC05"/><path d="M75 102 A27 27 0 0 1 48 75" stroke="#34A853"/></g><path d="M48 75 H102" stroke="#4285F4" stroke-width="12"/><text x="50%" y="138" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="700" fill="#1F2937">Pay</text>`),
);

write(
  "payments/banktransfer.svg",
  paySvg(`<path d="M32 66 L75 40 L118 66" fill="none" stroke="#1F2937" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="46" y="66" width="58" height="38" fill="none" stroke="#1F2937" stroke-width="7"/><line x1="63" y1="66" x2="63" y2="104" stroke="#1F2937" stroke-width="6"/><line x1="75" y1="66" x2="75" y2="104" stroke="#1F2937" stroke-width="6"/><line x1="87" y1="66" x2="87" y2="104" stroke="#1F2937" stroke-width="6"/><text x="50%" y="138" text-anchor="middle" font-family="${FONT}" font-size="16" font-weight="700" fill="#1F2937">Bank transfer</text>`),
);

write(
  "payments/ssl-secured.svg",
  paySvg(`<rect x="10" y="16" width="28" height="22" rx="5" fill="#013F9F"/><path d="M15 16 v-5 a9 9 0 0 1 18 0 v5" fill="none" stroke="#013F9F" stroke-width="4"/><circle cx="24" cy="27" r="3" fill="#FFFFFF"/><rect x="22.5" y="29" width="3" height="5" fill="#FFFFFF"/>`, 48),
);

// Real brand lockups (icon/wordmark) in their brand colours. Wordmarks use
// white so they stay legible on the dark surface; the two generic entries
// (banking network, compliance) keep the neutral grey placeholder treatment.
const partners = [
  // Coinbase — blue coin + white "C"
  `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="44" viewBox="0 0 132 44">
  <circle cx="15" cy="22" r="11" fill="#0052FF"/>
  <circle cx="15" cy="22" r="6.5" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-dasharray="30 11"/>
  <text x="34" y="27" font-family="${FONT}" font-size="16" font-weight="700" fill="#1F2937">Coinbase</text>
</svg>`,
  // TradingView — blue circle + white rising chart
  `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="44" viewBox="0 0 132 44">
  <circle cx="15" cy="22" r="11" fill="#2962FF"/>
  <polyline points="8,27 12,19 15,22 22,14" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="22" cy="14" r="2" fill="#FFFFFF"/>
  <text x="34" y="27" font-family="${FONT}" font-size="15" font-weight="700" fill="#1F2937">TradingView</text>
</svg>`,
  // MetaTrader — blue square + white "M"
  `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="44" viewBox="0 0 132 44">
  <rect x="4" y="11" width="22" height="22" rx="4" fill="#0090F2"/>
  <path d="M9 25 L12 17 L15 22 L18 17 L21 25" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="34" y="27" font-family="${FONT}" font-size="14.5" font-weight="700" fill="#1F2937">MetaTrader</text>
</svg>`,
  // Visa — italic wordmark
  `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="44" viewBox="0 0 132 44">
  <text x="66" y="29" text-anchor="middle" font-family="${FONT}" font-size="28" font-weight="800" font-style="italic" fill="#1A1F71" letter-spacing="1.5">VISA</text>
</svg>`,
  // Mastercard — overlapping red/orange circles
  `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="44" viewBox="0 0 132 44">
  <circle cx="15" cy="22" r="11" fill="#EB001B"/>
  <circle cx="26" cy="22" r="11" fill="#F79E1B" fill-opacity="0.9"/>
  <text x="42" y="26" font-family="${FONT}" font-size="15" font-weight="700" fill="#1F2937">mastercard</text>
</svg>`,
  // PayPal — two-tone italic wordmark
  `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="44" viewBox="0 0 132 44">
  <text x="66" y="28" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="800" font-style="italic"><tspan fill="#003087">Pay</tspan><tspan fill="#009CDE">Pal</tspan></text>
</svg>`,
  // Banking network — bank columns (generic, no brand)
  `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="44" viewBox="0 0 132 44">
  <path d="M4 21 L12 13 L20 21" fill="none" stroke="${GRAY}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="21" width="12" height="9" fill="none" stroke="${GRAY}" stroke-width="2"/><line x1="9.5" y1="21" x2="9.5" y2="30" stroke="${GRAY}" stroke-width="1.8"/><line x1="14.5" y1="21" x2="14.5" y2="30" stroke="${GRAY}" stroke-width="1.8"/>
  <text x="32" y="27" font-family="${FONT}" font-size="12" font-weight="700" fill="${GRAY}">Banking Network</text>
</svg>`,
  // Compliance — shield + check (generic, no brand)
  `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="44" viewBox="0 0 132 44">
  <path d="M15 8 L24 11 V17.5 C24 23 19.5 26.5 15 28.5 C10.5 26.5 6 23 6 17.5 V11 Z" fill="none" stroke="${GRAY}" stroke-width="2.4" stroke-linejoin="round"/><path d="M10.5 17 L13.8 20.2 L20 13" fill="none" stroke="${GRAY}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="32" y="27" font-family="${FONT}" font-size="14" font-weight="700" fill="${GRAY}">Compliance</text>
</svg>`,
];
partners.forEach((svg, i) => {
  write(`partners/partner-${i + 1}.svg`, svg);
});

// Logo (favicon + OG fallback)
write(
  "logo.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#013F9F"/>
  <path d="M18 40l7.5-8 6 5.5L42 25" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M42 21v5h-5" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>`,
);

/* ------------------------------------------- PNG placeholder (494 x 968) */
function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = crc32.table = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c;
    }
  }
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

function encodePng(width, height, rgba) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  // 10, 11, 12 = compression, filter, interlace = 0
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter: none
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    chunk("IHDR", ihdr),
    chunk("IDAT", idat),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const W = 494;
const H = 968;
const px = Buffer.alloc(W * H * 4);

function set(x, y, r, g, b) {
  if (x < 0 || x >= W || y < 0 || y >= H) return;
  const i = (y * W + x) * 4;
  px[i] = r;
  px[i + 1] = g;
  px[i + 2] = b;
  px[i + 3] = 255;
}

// background + screen + a mock chart
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const inScreen = x >= 34 && x < W - 34 && y >= 90 && y < H - 34;
    set(x, y, inScreen ? 20 : 10, inScreen ? 21 : 11, inScreen ? 25 : 14);
  }
}

// green candlesticks
const candle = (cx, top, h, up) => {
  for (let x = cx - 5; x <= cx + 5; x++) {
    for (let y = top; y < top + h; y++) set(x, y, up ? 0 : 242, up ? 224 : 85, up ? 140 : 90);
    for (let y = top - 8; y < top; y++) set(cx, y, up ? 0 : 242, up ? 224 : 85, up ? 140 : 90);
    for (let y = top + h; y < top + h + 8; y++) set(cx, y, up ? 0 : 242, up ? 224 : 85, up ? 140 : 90);
  }
};
const cs = [260, 236, 250, 214, 228, 190, 205, 170, 184, 150, 162, 132, 145, 118, 126, 104];
for (let i = 0; i < cs.length; i++) {
  const up = i % 2 === 0;
  candle(40 + i * 27, cs[i], up ? 22 : 26, up);
}

write("platform/cevsterflax-trading-platform-mobile.png", encodePng(W, H, px));
console.log("done");
