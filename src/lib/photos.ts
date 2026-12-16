import data from '../data/photos.json';

export type Chapter = 'rose' | 'cung-dien' | 'khung';
export type Photo = {
  id: string;
  original: string;
  chapter: Chapter;
  width: number;
  height: number;
  lqip: string;
  alt: string;
};

export const photos = data as Photo[];
const byKey = new Map(photos.map((p) => [p.original, p]));

export function photo(key: string): Photo {
  const p = byKey.get(key.toUpperCase());
  if (!p) throw new Error(`Không tìm thấy ảnh "${key}" trong src/data/photos.json`);
  return p;
}

/** Ảnh hiện trong album: toàn bộ ảnh Rose và ảnh cung điện. Ảnh 'khung' chỉ dùng trong các khung riêng trên trang. */
export const albumPhotos = photos.filter((p) => p.chapter !== 'khung');

const WIDTHS = [480, 960, 1600];
const BASE = import.meta.env.BASE_URL;
export const src = (p: Photo, w: number, fmt: 'avif' | 'webp') => `${BASE}images/${p.chapter}/${p.id}-${w}.${fmt}`;
export const srcSet = (p: Photo, fmt: 'avif' | 'webp') => WIDTHS.map((w) => `${src(p, w, fmt)} ${w}w`).join(', ');
