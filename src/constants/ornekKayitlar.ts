// Uygulama ilk açıldığında boş görünmesin diye hazırlanan örnek kayıtlar.
import type { Arac, Kullanici, Yakit, Yukleme } from '../types';
import { gunOnce } from '../utils/tarih';

export const ORNEK_KULLANICI: Kullanici = {
  id: 'ornek',
  adSoyad: 'Örnek Kullanıcı',
  eposta: 'ornek@example.com',
  sifre: '123456',
};

export const ORNEK_ARACLAR: Arac[] = [
  { id: 'arac1', plaka: '06 ABC 123', marka: 'Ford Transit', yakitTuru: 'Motorin', ttbVar: true },
  { id: 'arac2', plaka: '34 DEF 456', marka: 'Fiat Doblo', yakitTuru: 'Motorin', ttbVar: true },
  { id: 'arac3', plaka: '35 GH 789', marka: 'Renault Clio', yakitTuru: 'Benzin', ttbVar: false },
];

export const ORNEK_YAKITLAR: Yakit[] = [
  {
    id: 'yakit1',
    plaka: '06 ABC 123',
    istasyon: 'Shell Çankaya',
    tarih: gunOnce(1), // dün
    saat: '14:35',
    litre: 55,
    litreFiyati: 59.25,
    tutar: 3258.75,
  },
  {
    id: 'yakit2',
    plaka: '34 DEF 456',
    istasyon: 'Opet Kadıköy',
    tarih: gunOnce(1),
    saat: '08:45',
    litre: 41.2,
    litreFiyati: 59.1,
    tutar: 2434.92,
  },
  {
    id: 'yakit3',
    plaka: '35 GH 789',
    istasyon: 'Petrol Ofisi Bornova',
    tarih: gunOnce(2),
    saat: '18:20',
    litre: 32.4,
    litreFiyati: 57.9,
    tutar: 1875.96,
  },
];

export const ORNEK_YUKLEMELER: Yukleme[] = [
  { id: 'yukleme1', tutar: 15000, tarih: gunOnce(3), saat: '10:00' },
];
