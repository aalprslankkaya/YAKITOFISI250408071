// Sayı ve para ile ilgili yardımcılar.
import type { Yakit } from '../types';
import { sadeceRakamMi } from './kontrol';

// Kutuya yazılan yazıyı sayıya çevirir: "45,50" → 45.5
// Yazı uygun değilse 0 verir.
export function sayiyaCevir(yazi: string) {
  // Yazı virgülden ikiye bölünür: "45" ve "50". Virgülden sonrası yoksa 0 sayılır.
  const parcalar = yazi.trim().replace(',', '.').split('.');
  const tamKisim = parcalar[0];
  const virgulSonrasi = parcalar[1] || '0';

  if (parcalar.length > 2 || virgulSonrasi.length > 2) return 0;
  if (!sadeceRakamMi(tamKisim) || !sadeceRakamMi(virgulSonrasi)) return 0;
  return Number(`${tamKisim}.${virgulSonrasi}`);
}

// Virgülden sonra iki hane bırakır: 10.456 → 10.46
export function kurusaYuvarla(sayi: number) {
  // Bilgisayar bazen 5 yerine 4.9999999 bulur, bu yüzden çok küçük bir pay eklenir
  return Math.round(sayi * 100 + 0.000001) / 100;
}

// Listedeki bütün tutarları toplar
export function tutarTopla(kayitlar: { tutar: number }[]) {
  let toplam = 0;
  for (const kayit of kayitlar) toplam = toplam + kayit.tutar;
  return kurusaYuvarla(toplam);
}

// Listedeki bütün litreleri toplar
export function litreTopla(yakitlar: Yakit[]) {
  let toplam = 0;
  for (const yakit of yakitlar) toplam = toplam + yakit.litre;
  return kurusaYuvarla(toplam);
}

// 12500.5 → "12.500,50"
function sayiYaz(sayi: number) {
  return sayi.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function paraYaz(tutar: number) {
  return `${sayiYaz(tutar)} TL`;
}

export function litreYaz(litre: number) {
  return `${sayiYaz(litre)} L`;
}

// Yeni kayda verilecek numara. O anki zamandan üretildiği için hep farklı olur.
export function yeniNumara() {
  return String(Date.now());
}
