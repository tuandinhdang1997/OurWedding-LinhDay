// Danh sách ảnh gốc của thiệp nhà gái. File gốc chỉ được ĐỌC, không bao giờ bị sửa.
//  • chinh: ../tai-nguyen/Ảnh Chính thức/file (dùng nguyên ảnh)
//  • album: ../tai-nguyen/Ảnh Chính thức/IN CD KHANH LINH. Trang album ghép nhiều ảnh kèm chữ nhỏ,
//           nên cắt riêng từng ảnh theo album-crops.json: box = [trái, trên, rộng, cao] tính bằng px.
//  • khung: ảnh cắt gần hơn cho rõ mặt, chỉ dùng trong khung nhỏ, không hiện trong album:
//           hai ảnh Rose ở phong bì đầu trang và ảnh chú rể ở phần Our story (cắt từ A02).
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

const OFFICIAL = ['tai-nguyen', 'Ảnh Chính thức'];
const PRINTS = { 'BAN-1': 'anh ban (1).jpg', 'BAN-2': 'anh ban (2).jpg', 'PHONG-1': 'anh phong (1).jpg', 'PHONG-2': 'anh phong (2).jpg' };
const ROSE = { HAN00871: [1135, 1390, 2860, 3657], HAN00707: [1000, 1660, 3013, 3853] };

export async function photoSources() {
  const single = await dir(...OFFICIAL, 'file');
  const book = await dir(...OFFICIAL, 'IN CD KHANH LINH');
  const rose = await dir('Rose KLinh');
  const crops = JSON.parse(await fs.readFile(path.join(APP, 'scripts', 'album-crops.json'), 'utf8'));
  const files = (await fs.readdir(single)).filter((f) => /\.jpe?g$/i.test(f)).sort();
  return [
    ...files.map((f) => ({ key: f.replace(/\.[^.]+$/, '').toUpperCase(), chapter: 'chinh', src: path.join(single, f) })),
    ...Object.entries(PRINTS).map(([key, f]) => ({ key, chapter: 'album', src: path.join(book, f) })),
    ...crops.map((c) => ({ key: c.key, chapter: 'album', src: path.join(book, c.file), box: c.box })),
    ...Object.entries(ROSE).map(([key, box]) => ({ key, chapter: 'khung', src: path.join(rose, `${key}.jpg`), box })),
    { key: 'CHU-RE', chapter: 'khung', src: path.join(book, '001-002.jpg'), box: [2717, 250, 721, 855] },
  ];
}

/** Mở ảnh gốc đã xoay đúng chiều và cắt theo box (nếu có), màu sRGB. */
export const open = (sharp, p) => {
  const im = sharp(p.src, { limitInputPixels: false }).rotate();
  return (p.box ? im.extract({ left: p.box[0], top: p.box[1], width: p.box[2], height: p.box[3] }) : im).toColourspace('srgb');
};
