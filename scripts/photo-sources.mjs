// Danh sách ảnh gốc của thiệp nhà gái. File gốc chỉ được ĐỌC, không bao giờ bị sửa.
//  • rose:  ../Rose KLinh, toàn bộ
//  • cung-dien: ảnh chụp ở cung điện (HIE…). Lấy từ ../tai-nguyen/Ảnh Chính thức/file; chỉ ảnh nào không có
//           ở đó mới lấy từ ../ĐĂNG TUẤN KHÁNH LINH 36 ẢNH AMORY. Thêm file vào thư mục chính thức là tự được ưu tiên.
//  • khung: ảnh cho các khung riêng trên trang, không hiện trong album. box = [trái, trên, rộng, cao]
//           tính bằng % ảnh gốc, dùng để cắt gần lại cho rõ mặt trong khung nhỏ.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = path.resolve(APP, '..');

// Tên thư mục có dấu tiếng Việt: so khớp theo dạng chuẩn hoá NFC để không lệch NFC/NFD.
async function dir(...names) {
  let at = ROOT;
  for (const name of names) {
    const hit = (await fs.readdir(at)).find((e) => e.normalize('NFC') === name.normalize('NFC'));
    if (!hit) throw new Error(`Không tìm thấy thư mục ảnh gốc: ${path.join(at, name)}`);
    at = path.join(at, hit);
  }
  return at;
}

export async function photoSources() {
  const rose = await dir('Rose KLinh');
  const amory = await dir('ĐĂNG TUẤN KHÁNH LINH 36 ẢNH AMORY');
  const drive = await dir('tai-nguyen', 'Anh Drive');
  const official = await dir('tai-nguyen', 'Ảnh Chính thức', 'file');
  const all = async (chapter, d) =>
    (await fs.readdir(d))
      .filter((f) => /\.jpe?g$/i.test(f))
      .sort()
      .map((f) => ({ key: f.replace(/\.[^.]+$/, '').toUpperCase(), chapter, src: path.join(d, f) }));
  const palace = new Map((await all('cung-dien', amory)).map((p) => [p.key, p]));
  for (const p of await all('cung-dien', official)) palace.set(p.key, p);
  return [
    ...(await all('rose', rose)),
    ...[...palace.values()].sort((a, b) => a.key.localeCompare(b.key)),
    ...[
      { key: 'PHONG-BI-1', src: path.join(rose, 'HAN00256.jpg'), box: [24, 20, 60, 50.6] },
      { key: 'PHONG-BI-2', src: path.join(rose, 'HAN00283.jpg'), box: [21, 23, 58, 49] },
      { key: 'GHE-DAI', src: path.join(drive, 'IMG_2719.JPG') },
      { key: 'CO-DAU', src: path.join(drive, 'IMG_2717.JPG'), box: [35, 34.5, 52, 40.8] },
      { key: 'CHU-RE-3997', src: path.join(official, 'HIE03997.jpg'), box: [24, 28.5, 50, 39.6] },
    ].map((p) => ({ ...p, chapter: 'khung' })),
  ];
}

/** Mở ảnh gốc đã xoay đúng chiều và cắt theo box (nếu có), màu sRGB. */
export async function open(sharp, p) {
  const im = sharp(p.src, { limitInputPixels: false });
  if (!p.box) return im.rotate().toColourspace('srgb');
  const m = await im.metadata();
  const [w, h] = (m.orientation ?? 1) >= 5 ? [m.height, m.width] : [m.width, m.height];
  const [x, y, bw, bh] = p.box;
  const px = (v, n) => Math.round((v * n) / 100);
  return im.rotate().extract({ left: px(x, w), top: px(y, h), width: px(bw, w), height: px(bh, h) }).toColourspace('srgb');
}
