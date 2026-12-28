// Tarih ve saatle ilgili yardımcılar.
import type { Yakit, Yukleme } from '../types';

// Tek haneli sayının başına sıfır koyar: 5 → "05"
function ikiHane(sayi: number) {
  return String(sayi).padStart(2, '0');
}

// Günü yazıya çevirir: "28.12.2026" (Bilgisayar ayları 0'dan saydığı için 1 eklenir)
function tarihYaz(gun: Date) {
  return `${ikiHane(gun.getDate())}.${ikiHane(gun.getMonth() + 1)}.${gun.getFullYear()}`;
}

// Saati yazıya çevirir: "14:35"
function saatYaz(an: Date) {
  return `${ikiHane(an.getHours())}:${ikiHane(an.getMinutes())}`;
}

export function bugun() {
  return tarihYaz(new Date());
}

export function simdikiSaat() {
  return saatYaz(new Date());
}

// Birkaç gün önceki tarihi verir: 1 → dün
export function gunOnce(kacGun: number) {
  const gun = new Date();
  gun.setDate(gun.getDate() - kacGun);
  return tarihYaz(gun);
}

// Böyle bir gün var mı? Yazılan tarih takvime verilir ve geri yazdırılır. 31.02.2026 diye
// bir gün olmadığı için takvim 03.03.2026 yazar. Sonuç aynı değilse tarih yanlıştır.
export function tarihDogruMu(tarih: string) {
  const [gun, ay, yil] = tarih.split('.').map(Number);
  return yil >= 2000 && tarihYaz(new Date(yil, ay - 1, gun)) === tarih;
}

// Böyle bir saat var mı? Aynı yol izlenir: 25:00 diye bir saat olmadığı için 01:00 yazılır.
export function saatDogruMu(yazi: string) {
  const [saat, dakika] = yazi.split(':').map(Number);
  return saatYaz(new Date(2026, 0, 1, saat, dakika)) === yazi;
}

// Hangisi daha yeni diye bakabilmek için yılı başa alır: "2026-12-28 14:35"
export function zamanSirasi(tarih: string, saat: string) {
  const [gun, ay, yil] = tarih.split('.');
  return `${yil}-${ay}-${gun} ${saat}`;
}

// Listeyi en yeni kayıt başta olacak şekilde dizer
export function yenidenEskiyeDiz(kayitlar: (Yakit | Yukleme)[]) {
  kayitlar.sort((birinci, ikinci) => {
    const birinciZaman = zamanSirasi(birinci.tarih, birinci.saat);
    const ikinciZaman = zamanSirasi(ikinci.tarih, ikinci.saat);
    return ikinciZaman.localeCompare(birinciZaman);
  });
}
