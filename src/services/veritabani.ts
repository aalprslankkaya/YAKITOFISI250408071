// YALANDAN VERİ TABANI
// İnternette bir veri tabanımız yok, kayıtlar bu cihazın hafızasında durur.
// Bir veri tabanı dört iş yapar: okur, ekler, günceller ve siler.
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  ORNEK_ARACLAR,
  ORNEK_KULLANICI,
  ORNEK_YAKITLAR,
  ORNEK_YUKLEMELER,
} from '../constants/ornekKayitlar';
import type { Kayit } from '../types';

// Hafıza sadece yazı saklayabilir, bu yüzden liste yazıya çevrilip kaydedilir.
// Hafıza hemen cevap vermez: await, "iş bitene kadar bekle" demektir.
async function listeyiYaz(listeAdi: string, kayitlar: Kayit[]) {
  await AsyncStorage.setItem(listeAdi, JSON.stringify(kayitlar));
}

// OKU: Listedeki kayıtları verir. Liste henüz yoksa boş liste verir.
export async function kayitlariOku(listeAdi: string): Promise<Kayit[]> {
  const yazi = await AsyncStorage.getItem(listeAdi);
  if (yazi === null) return [];
  return JSON.parse(yazi);
}

// EKLE: Yeni kaydı listenin başına koyar.
export async function kayitEkle(listeAdi: string, yeniKayit: Kayit) {
  const kayitlar = await kayitlariOku(listeAdi);
  await listeyiYaz(listeAdi, [yeniKayit, ...kayitlar]);
}

// GÜNCELLE: Aynı numaralı kaydın yerine yenisini koyar, diğerlerine dokunmaz.
export async function kayitGuncelle(listeAdi: string, yeniKayit: Kayit) {
  const kayitlar = await kayitlariOku(listeAdi);
  const yeniListe = kayitlar.map((kayit) => (kayit.id === yeniKayit.id ? yeniKayit : kayit));
  await listeyiYaz(listeAdi, yeniListe);
}

// SİL: Verilen numara dışındaki kayıtları tutar.
export async function kayitSil(listeAdi: string, id: string) {
  const kayitlar = await kayitlariOku(listeAdi);
  const kalanlar = kayitlar.filter((kayit) => kayit.id !== id);
  await listeyiYaz(listeAdi, kalanlar);
}

// Uygulama ilk kez açılıyorsa örnek kayıtları ekler.
export async function ornekKayitlariEkle() {
  const kullanicilar = await kayitlariOku('kullanicilar');
  if (kullanicilar.length > 0) return; // Daha önce eklenmiş

  await listeyiYaz('ornek/araclar', ORNEK_ARACLAR);
  await listeyiYaz('ornek/yakitlar', ORNEK_YAKITLAR);
  await listeyiYaz('ornek/yuklemeler', ORNEK_YUKLEMELER);
  await listeyiYaz('kullanicilar', [ORNEK_KULLANICI]);
}
