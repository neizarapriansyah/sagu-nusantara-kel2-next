// fungsi kecil yang dipakai di mana-mana (dari SaguUtil di data.js)

// 1 jadi "01"
export const pad = (n: number): string => String(n).padStart(2, "0");

// data lama dari website HTML memakai path relatif ("assets/..."), jadi dibuat absolut
// supaya tetap bisa dimuat dari halaman mana pun. URL penuh dibiarkan.
export function assetSrc(src: string | undefined | null): string {
  if (!src) return "";
  if (/^(https?:|data:|blob:|\/)/.test(src)) return src;
  return `/${src}`;
}

export function acak<T>(list: T[]): T[] {
  const hasil = [...list];
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [hasil[i], hasil[j]] = [hasil[j], hasil[i]];
  }
  return hasil;
}

// id unik untuk data baru, contoh "fd" jadi "fdlx3k9a2b1c"
export function uid(prefix = "id"): string {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

// skor quiz 0-100 = persentase soal yang dijawab benar di percobaan pertama.
export const hitungSkor = (benar: number, total: number) => (total > 0 ? Math.round((benar / total) * 100) : 0);
