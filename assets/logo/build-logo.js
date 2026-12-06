// Rebuild the Shenkar & Co. logo as crisp vector paths and render the link-preview image.
const fs = require("fs");
const path = require("path");
const opentype = require("opentype.js");
const sharp = require(process.argv[2] + "/node_modules/sharp");
const outDir = process.argv[3];
const fontName = process.argv[4] || "cormorant";

const F = (p) => { const b = fs.readFileSync(path.join(__dirname, "node_modules/@fontsource", p)); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const fonts = {
  cormorant: { main: F("cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff"), sub: F("cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff") },
  cinzel: { main: F("cinzel/files/cinzel-latin-400-normal.woff"), sub: F("cinzel/files/cinzel-latin-400-normal.woff") },
}[fontName];
const amp = F("cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff");

const NAVY = "#172540", GOLD = "#BB8A2A";

// Lay out a string with letter-spacing; returns {d, width}
function run(font, text, size, tracking, x0 = 0, y = 0) {
  let x = x0, d = "";
  for (const ch of text) {
    if (ch === " ") { x += size * 0.32 + tracking; continue; }
    const g = font.charToGlyph(ch);
    d += g.getPath(x, y, size).toPathData(2);
    x += (g.advanceWidth / font.unitsPerEm) * size + tracking;
  }
  return { d, width: x - x0 - tracking };
}

function logoSvg(W, H, opts) {
  const { mainSize, subSize, mainTrack, subTrack, gap, frameW, frameH, cy } = opts;
  const a = run(fonts.main, "SHENKAR", mainSize, mainTrack);
  const am = run(amp, "&", mainSize * 1.1, 0);
  const c = run(fonts.main, "CO.", mainSize, mainTrack);
  const space = mainSize * 0.3;
  const total = a.width + space + am.width + space + c.width;
  const x0 = (W - total) / 2;
  const base = cy + mainSize * 0.1;
  const A = run(fonts.main, "SHENKAR", mainSize, mainTrack, x0, base);
  const M = run(amp, "&", mainSize * 1.1, 0, x0 + a.width + space, base);
  const C = run(fonts.main, "CO.", mainSize, mainTrack, x0 + a.width + space + am.width + space, base);
  const s = run(fonts.sub, "LAW OFFICES", subSize, subTrack);
  const S = run(fonts.sub, "LAW OFFICES", subSize, subTrack, (W - s.width) / 2, base + gap);
  const fx = (W - frameW) / 2, fy = cy - frameH / 2 + subSize * 0.6;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="100%" height="100%" fill="#FFFFFF"/>
  <rect x="${fx}" y="${fy}" width="${frameW}" height="${frameH}" fill="none" stroke="${GOLD}" stroke-width="3"/>
  <rect x="${fx + 10}" y="${fy + 10}" width="${frameW - 20}" height="${frameH - 20}" fill="none" stroke="${GOLD}" stroke-width="1"/>
  <path d="${A.d}" fill="${NAVY}"/><path d="${M.d}" fill="${GOLD}"/><path d="${C.d}" fill="${NAVY}"/>
  <path d="${S.d}" fill="${NAVY}"/>
</svg>`;
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  // Link preview: 1200x630, logo and frame fill most of the image
  const og = logoSvg(1200, 1200, { mainSize: 110, subSize: 42, mainTrack: 19, subTrack: 19, gap: 86, frameW: 1120, frameH: 440, cy: 575 });
  fs.writeFileSync(path.join(outDir, `og-${fontName}.svg`), og);
  await sharp(Buffer.from(og)).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(path.join(outDir, `og-${fontName}.png`));
  // Stand-alone logo, transparent-free white, for future use
  const logo = logoSvg(2000, 900, { mainSize: 183, subSize: 70, mainTrack: 32, subTrack: 32, gap: 143, frameW: 1760, frameH: 600, cy: 420 });
  fs.writeFileSync(path.join(outDir, `logo-${fontName}.svg`), logo);
  console.log("done", fontName);
})();
