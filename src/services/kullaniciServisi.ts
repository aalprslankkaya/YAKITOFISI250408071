// Kayıt olma, giriş ve çıkış işleri.
// Not: Şifreler burada açık durur. Gerçek bir uygulamada şifre böyle saklanmaz.
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Kullanici } from '../types';
import { yeniNumara } from '../utils/hesap';
import { kayitEkle, kayitlariOku } from './veritabani';

// Yeni hesap açar. Bu e-posta daha önce kullanıldıysa açmaz ve null verir.
export async function kayitOl(adSoyad: string, eposta: string, sifre: string) {
  const kullanicilar = (await kayitlariOku('kullanicilar')) as Kullanici[];
  if (kullanicilar.some((kisi) => kisi.eposta === eposta)) return null;

  const yeniKisi: Kullanici = { id: yeniNumara(), adSoyad, eposta, sifre };
  await kayitEkle('kullanicilar', yeniKisi);
  await AsyncStorage.setItem('acikHesap', yeniKisi.id);
  return yeniKisi;
}

// E-posta ve şifre doğruysa kişiyi verir, yanlışsa null verir.
export async function girisYap(eposta: string, sifre: string) {
  const kullanicilar = (await kayitlariOku('kullanicilar')) as Kullanici[];
  const bulunan = kullanicilar.find((kisi) => kisi.eposta === eposta && kisi.sifre === sifre);
  if (!bulunan) return null;

  await AsyncStorage.setItem('acikHesap', bulunan.id);
  return bulunan;
}

export async function cikisYap() {
  await AsyncStorage.removeItem('acikHesap');
}

// Çıkış yapmadan kapatan kişiyi bulur, böylece açılışta tekrar şifre sorulmaz.
export async function acikHesabiBul() {
  const id = await AsyncStorage.getItem('acikHesap');
  const kullanicilar = (await kayitlariOku('kullanicilar')) as Kullanici[];
  return kullanicilar.find((kisi) => kisi.id === id);
}
