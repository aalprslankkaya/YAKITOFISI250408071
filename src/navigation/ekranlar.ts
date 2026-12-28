// Uygulamadaki ekranların adları ve açılırken istedikleri bilgiler.
// Örneğin Araç Detayı açılırken hangi aracın gösterileceği söylenir.
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type Ekranlar = {
  Giris: undefined; // undefined: bilgi istemez
  KayitOl: undefined;
  Sekmeler: undefined;
  AracDetay: { plaka: string };
  AracFormu: { plaka: string }; // Yeni araç eklenecekse boş gönderilir
  YakitFormu: { plaka: string; istasyon: string }; // Belli değilse boş gönderilir
};

// Ekrana iki şey verilir: navigation başka ekrana geçirir, route gönderilen bilgiyi taşır
export type EkranBilgisi<EkranAdi extends keyof Ekranlar> = NativeStackScreenProps<
  Ekranlar,
  EkranAdi
>;

// Kod yazarken ekran adı yanlış yazılırsa uyarı verilmesini sağlar
declare global {
  namespace ReactNavigation {
    interface RootParamList extends Ekranlar {}
  }
}
