// Ekranlarda seçilebilen hazır seçenekler.
import type { Konum } from '../types';

export const YAKIT_TURLERI = ['Motorin', 'Benzin', 'LPG'];

// Şehirlerin haritadaki yeri. İstasyonlar bu noktanın çevresinde aranır.
export const SEHIRLER: { [sehirAdi: string]: Konum } = {
  Ankara: { enlem: 39.9208, boylam: 32.8541 },
  İstanbul: { enlem: 41.0082, boylam: 28.9784 },
  İzmir: { enlem: 38.4237, boylam: 27.1428 },
  Bursa: { enlem: 40.1885, boylam: 29.061 },
  Antalya: { enlem: 36.8969, boylam: 30.7133 },
  Adana: { enlem: 37.0, boylam: 35.3213 },
  Konya: { enlem: 37.8746, boylam: 32.4932 },
  Gaziantep: { enlem: 37.0662, boylam: 37.3833 },
};

// Bakiye bu tutarın altına inince ana sayfada uyarı çıkar
export const DUSUK_BAKIYE = 1000;
