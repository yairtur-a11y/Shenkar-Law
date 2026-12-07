// Crop every team photo to the same 3:4 portrait, with the head the same size and height.
const sharp = require(process.argv[2] + "/node_modules/sharp");
const root = process.argv[2];
// Optional 2nd argument: crop only that person, e.g. node crop-photos.js <repo> oren
const only = process.argv[3];
const R = 0.52, TOP = 0.08, OUT_W = 900, OUT_H = 1200;
// hairTop, chin, faceCenterX in original pixels
const people = {
  don:   { src: "don.jpg",   top: 58,  chin: 711, cx: 712 },
  // dikla: edited photo delivered at 900x1200 (dikla-edited.jpg); copied as-is, not cropped here
  yair:  { src: "yair.webp", top: 83,  chin: 851, cx: 520, out: "yair-photo.jpg" },
  shay:  { src: "shay.jpg",  top: 108, chin: 579, cx: 545 },
  sarah: { src: "sarah.jpg", top: 72,  chin: 554, cx: 725 },
  oren:  { src: "oren.webp", top: 85,  chin: 588, cx: 490, out: "oren-2026.jpg" }, // new grey-background photo (Dec 2026); old one kept as oren-old-white.jpg
  tomer: { src: "tomer.jpg", top: 52,  chin: 615, cx: 480 },
};
(async () => {
  for (const [name, p] of Object.entries(people)) {
    if (only && name !== only) continue;
    const img = sharp(`${root}/assets/team-originals/${p.src}`).rotate();
    const { width: iw, height: ih } = await img.metadata();
    let H = (p.chin - p.top) / R, W = H * 0.75;
    if (W > iw) { W = iw; H = W / 0.75; }
    if (H > ih) { H = ih; W = H * 0.75; }
    let y = Math.round(p.top - TOP * H), x = Math.round(p.cx - W / 2);
    W = Math.round(W); H = Math.round(H);
    // pad with the edge colour if the crop runs off the top or sides
    const padT = Math.max(0, -y), padL = Math.max(0, -x), padR = Math.max(0, x + W - iw), padB = Math.max(0, y + H - ih);
    let buf = await img.extend({ top: padT, left: padL, right: padR, bottom: padB, extendWith: "copy" }).toBuffer();
    await sharp(buf).extract({ left: x + padL, top: y + padT, width: W, height: H })
      .resize(OUT_W, OUT_H).jpeg({ quality: 84, mozjpeg: true })
      .toFile(`${root}/public/images/team1/${p.out || name + ".jpg"}`);
    console.log(name, { x, y, W, H, padT, padL, padR, padB, headShare: ((p.chin - p.top) / H).toFixed(2) });
  }
})();
