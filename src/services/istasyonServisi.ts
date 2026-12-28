// Benzin istasyonlarını internetten getirir.
// Bilgiler ücretsiz Photon servisinden (OpenStreetMap haritası) gelir.
import type { Istasyon, Konum } from '../types';

// Servisin gönderdiği cevap. Bu adları servis seçtiği için İngilizcedir.
interface Cevap {
  features: {
    properties: {
      osm_id: number;
      name?: string;
      street?: string;
      district?: string;
      city?: string;
    };
  }[];
}

async function sunucuyaSor(konum: Konum) {
  // Adresin anlamı: bu noktanın 20 km çevresindeki en fazla 50 benzin istasyonunu ver
  const adres =
    'https://photon.komoot.io/reverse?osm_tag=amenity:fuel&radius=20&limit=50' +
    `&lat=${konum.enlem}&lon=${konum.boylam}`;

  // 8 saniyede cevap gelmezse beklemekten vazgeç
  const durdurucu = new AbortController();
  setTimeout(() => durdurucu.abort(), 8000);

  const cevap = await fetch(adres, { signal: durdurucu.signal });
  if (!cevap.ok) throw new Error('Sunucu cevap vermedi');
  const veri: Cevap = await cevap.json();

  // Gelen bilgilerden sadece işimize yarayanları al
  const istasyonlar: Istasyon[] = [];
  for (const yer of veri.features) {
    const bilgi = yer.properties;
    if (!bilgi.name) continue; // Adı olmayan istasyonu atla
    const adresParcalari = [bilgi.street, bilgi.district, bilgi.city];
    istasyonlar.push({
      id: String(bilgi.osm_id),
      ad: bilgi.name,
      adres: adresParcalari.filter(Boolean).join(', '), // Boş olanlar yazılmaz
    });
  }
  return istasyonlar;
}

// Ücretsiz sunucu bazen meşgul olur. Olmazsa 2 saniye sonra bir kez daha dener.
export async function istasyonlariGetir(konum: Konum) {
  try {
    return await sunucuyaSor(konum);
  } catch {
    await new Promise((devamEt) => setTimeout(devamEt, 2000));
    return sunucuyaSor(konum);
  }
}
