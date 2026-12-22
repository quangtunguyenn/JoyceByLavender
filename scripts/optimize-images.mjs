// Tối ưu ảnh nguồn (assets-src/photos) -> public/images + sinh manifest có blur placeholder.
// Chạy: npm run images
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "assets-src/photos";
const OUT = "public/images";
const files = fs.readdirSync(SRC).filter((f) => /\.jpe?g$/i.test(f)).sort();

// idx (theo thứ tự tên file) -> khoá ngữ nghĩa
const PICK = {
  // hero & ảnh cưới studio
  51: "studio-veil", 43: "studio-embrace", 39: "studio-white", 42: "studio-dance",
  53: "studio-kiss-hand", 62: "studio-sofa", 44: "studio-window", 56: "studio-ring", 19: "studio-sofa-wide",
  // váy cưới
  7: "gown-lace-ball", 46: "gown-veil-ball", 17: "gown-skirt", 11: "gown-corset", 16: "gown-pair",
  0: "gown-warm", 32: "gown-bow", 50: "gown-neckline", 25: "gown-beaded", 48: "gown-bodice",
  63: "gown-sequin", 60: "gown-window", 57: "gown-rack", 5: "gown-fitting", 4: "gown-tulle", 6: "lace-texture",
  // concept áo dài đỏ
  21: "red-pair-screen", 41: "red-qipao", 45: "red-embrace", 22: "red-portrait", 26: "red-groom",
  34: "red-motion", 20: "red-couple", 14: "red-suit",
  // phóng sự
  38: "report-ballroom", 36: "report-veil-petals", 23: "report-confetti", 37: "report-vuquy",
  47: "report-cheer", 29: "report-car", 1: "report-ring", 35: "report-hall",
  // hậu trường / makeup / tiệm
  58: "makeup-bride", 24: "bts-camera", 31: "bts-floor", 27: "bts-hotel", 3: "bts-lace-hands",
  30: "store-staff", 49: "store-steam", 9: "store-fitting", 8: "bts-outdoor", 12: "store-front",
  15: "decor-pink", 18: "decor-table", 2: "decor-entrance",
};

fs.mkdirSync(OUT, { recursive: true });
const manifest = {};
for (const [idx, key] of Object.entries(PICK)) {
  const file = files[Number(idx)];
  const input = path.join(SRC, file);
  const out = path.join(OUT, `${key}.jpg`);
  const img = sharp(input).rotate();
  const buf = await img.clone().resize({ width: 1500, height: 1500, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 76, mozjpeg: true, chromaSubsampling: "4:2:0" }).toBuffer({ resolveWithObject: true });
  fs.writeFileSync(out, buf.data);
  const blur = await sharp(buf.data).resize(16).jpeg({ quality: 50 }).toBuffer();
  manifest[key] = { src: `/images/${key}.jpg`, width: buf.info.width, height: buf.info.height, blur: `data:image/jpeg;base64,${blur.toString("base64")}` };
}


// 4 khung ảnh tách từ ảnh cover (assets-src/cover.png) cho hero
const COVER = [
  ["hero-makeup", 532, 1069],
  ["hero-reportage", 1092, 1629],
  ["hero-prewedding", 1652, 2189],
  ["hero-gown", 2212, 2749],
];
for (const [key, x0, x1] of COVER) {
  // Ảnh cover chỉ có ~537px chiều ngang/khung nên phóng 2x (lanczos) + khử nhiễu khối JPEG (median) + làm nét nhẹ
  // để hiển thị trên màn hình retina không bị vỡ / mờ.
  const data = await sharp("assets-src/cover.png")
    .extract({ left: x0, top: 62, width: x1 - x0, height: 674 })
    .median(3)
    .resize({ width: (x1 - x0) * 2, kernel: "lanczos3" })
    .sharpen({ sigma: 1.1, m1: 0.6, m2: 2.2 })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  const info = await sharp(data).metadata();
  fs.writeFileSync(path.join(OUT, key + ".jpg"), data);
  const blur = await sharp(data).resize(16).jpeg({ quality: 50 }).toBuffer();
  manifest[key] = { src: "/images/" + key + ".jpg", width: info.width, height: info.height, blur: "data:image/jpeg;base64," + blur.toString("base64") };
}
// Ảnh chia sẻ (Open Graph) 1200x630 từ cover
await sharp("assets-src/cover.png").resize(1200, 630, { fit: "contain", background: "#efeae3" }).jpeg({ quality: 85 }).toFile("public/og.jpg");

fs.writeFileSync(
  "src/content/image-manifest.ts",
  `// AUTO-GENERATED bởi scripts/optimize-images.mjs — không sửa tay.\nexport type ImageAsset = { src: string; width: number; height: number; blur: string };\n\nexport const IMG = ${JSON.stringify(manifest, null, 2)} as const satisfies Record<string, ImageAsset>;\n\nexport type ImageKey = keyof typeof IMG;\n`
);

// Logo + favicon
const logo = sharp("assets-src/logo-transparent.png").trim();
await logo.clone().resize({ width: 900 }).png({ compressionLevel: 9, palette: true, quality: 92, effort: 10 }).toFile("public/brand/logo.png");
const meta = await sharp("public/brand/logo.png").metadata();
console.log("logo", meta.width, meta.height, "images", Object.keys(manifest).length);
