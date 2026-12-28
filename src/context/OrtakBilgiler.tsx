// Bütün ekranların ortak kullandığı bilgiler burada durur.
// Örneğin yeni yakıt eklenince bakiye her ekranda kendiliğinden değişir.
import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { acikHesabiBul, cikisYap } from '../services/kullaniciServisi';
import {
  kayitEkle,
  kayitGuncelle,
  kayitlariOku,
  kayitSil,
  ornekKayitlariEkle,
} from '../services/veritabani';
import type { Arac, Kayit, Kullanici, Yakit, Yukleme } from '../types';
import { kurusaYuvarla, tutarTopla } from '../utils/hesap';
import { bilgiVer } from '../utils/pencere';
import { yenidenEskiyeDiz } from '../utils/tarih';

type ListeAdi = 'araclar' | 'yakitlar' | 'yuklemeler';

// Ekranların kullanabileceği bilgiler ve işler
interface OrtakBilgiler {
  bekleniyor: boolean; // Kayıtlar okunurken true olur
  kullanici: Kullanici;
  araclar: Arac[];
  yakitlar: Yakit[];
  yuklemeler: Yukleme[]; // Hesaba yüklenen paralar
  bakiye: number;
  hesabaGir: (kisi: Kullanici) => Promise<void>;
  hesaptanCik: () => Promise<void>;
  ekle: (listeAdi: ListeAdi, kayit: Kayit) => Promise<void>;
  guncelle: (listeAdi: ListeAdi, kayit: Kayit) => Promise<void>;
  sil: (listeAdi: ListeAdi, id: string) => Promise<void>;
}

// Kimse giriş yapmadıysa bu boş kullanıcı kullanılır
const KIMSE: Kullanici = { id: '', adSoyad: '', eposta: '', sifre: '' };

// Bütün ekranların baktığı pano. Uygulama kapanınca silinir,
// kalıcı kayıtlar veritabani.ts dosyasındadır.
const Pano = createContext<OrtakBilgiler | null>(null);

// App.tsx içinde bütün ekranları sarar, böylece her ekran panoyu okuyabilir
export function OrtakBilgilerSaglayici({ children }: { children: ReactNode }) {
  // useState bir bilgiyi akılda tutar: soldaki ad bilginin kendisi, sağdaki onu değiştiren iştir.
  // Bilgi değişince ekran kendini yeniler.
  const [bekleniyor, bekleniyorDegistir] = useState(true);
  const [kullanici, kullaniciDegistir] = useState(KIMSE);
  const [araclar, araclarDegistir] = useState<Arac[]>([]);
  const [yakitlar, yakitlarDegistir] = useState<Yakit[]>([]);
  const [yuklemeler, yuklemelerDegistir] = useState<Yukleme[]>([]);

  // Kalan para = yüklenen para - yakıta harcanan para
  const bakiye = kurusaYuvarla(tutarTopla(yuklemeler) - tutarTopla(yakitlar));

  // Uygulama açılırken bir kez çalışır
  useEffect(() => {
    async function basla() {
      try {
        await ornekKayitlariEkle();
        const kisi = await acikHesabiBul();
        if (kisi) await hesabaGir(kisi);
      } catch {
        bilgiVer('Kayıtlar okunamadı. Uygulamayı kapatıp yeniden açın.');
      }
      bekleniyorDegistir(false);
    }
    basla();
  }, []);

  // Herkesin listesi ayrıdır. "ornek/araclar": numarası "ornek" olan kişinin araçları
  async function listeleriOku(kullaniciId: string) {
    const okunanAraclar = (await kayitlariOku(`${kullaniciId}/araclar`)) as Arac[];
    const okunanYakitlar = (await kayitlariOku(`${kullaniciId}/yakitlar`)) as Yakit[];
    const okunanYuklemeler = (await kayitlariOku(`${kullaniciId}/yuklemeler`)) as Yukleme[];
    yenidenEskiyeDiz(okunanYakitlar);
    yenidenEskiyeDiz(okunanYuklemeler);

    araclarDegistir(okunanAraclar);
    yakitlarDegistir(okunanYakitlar);
    yuklemelerDegistir(okunanYuklemeler);
  }

  async function hesabaGir(kisi: Kullanici) {
    await listeleriOku(kisi.id);
    kullaniciDegistir(kisi);
  }

  async function hesaptanCik() {
    await cikisYap();
    kullaniciDegistir(KIMSE);
  }

  // Aşağıdaki üç iş önce veri tabanını değiştirir, sonra listeleri yeniden okur
  async function ekle(listeAdi: ListeAdi, kayit: Kayit) {
    await kayitEkle(`${kullanici.id}/${listeAdi}`, kayit);
    await listeleriOku(kullanici.id);
  }

  async function guncelle(listeAdi: ListeAdi, kayit: Kayit) {
    await kayitGuncelle(`${kullanici.id}/${listeAdi}`, kayit);
    await listeleriOku(kullanici.id);
  }

  async function sil(listeAdi: ListeAdi, id: string) {
    await kayitSil(`${kullanici.id}/${listeAdi}`, id);
    await listeleriOku(kullanici.id);
  }

  const bilgiler = {
    bekleniyor,
    kullanici,
    araclar,
    yakitlar,
    yuklemeler,
    bakiye,
    hesabaGir,
    hesaptanCik,
    ekle,
    guncelle,
    sil,
  };
  return <Pano.Provider value={bilgiler}>{children}</Pano.Provider>;
}

// Ekranlar ortak bilgileri bununla alır
export function useOrtakBilgiler() {
  const bilgiler = useContext(Pano);
  if (bilgiler === null) throw new Error('OrtakBilgilerSaglayici App.tsx içinde olmalı');
  return bilgiler;
}
