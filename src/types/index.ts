// Uygulamadaki bilgilerin neye benzediği burada yazar.
// Örneğin her aracın bir plakası, markası ve yakıt türü vardır.

export interface Kullanici {
  id: string; // Her kaydın kendine ait bir numarası olur
  adSoyad: string;
  eposta: string;
  sifre: string;
}

export interface Arac {
  id: string;
  plaka: string;
  marka: string;
  yakitTuru: string;
  ttbVar: boolean; // Araçta Taşıt Tanıma Birimi takılı mı?
}

export interface Yakit {
  id: string;
  plaka: string; // Yakıtı alan aracın plakası
  istasyon: string;
  tarih: string; // 28.12.2026
  saat: string; // 14:35
  litre: number;
  litreFiyati: number;
  tutar: number;
}

// Hesaba yüklenen para
export interface Yukleme {
  id: string;
  tutar: number;
  tarih: string;
  saat: string;
}

export type Kayit = Kullanici | Arac | Yakit | Yukleme;

export interface Istasyon {
  id: string;
  ad: string;
  adres: string;
}

// Bir yerin haritadaki konumu
export interface Konum {
  enlem: number;
  boylam: number;
}
