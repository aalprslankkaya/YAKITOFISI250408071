// Yeni yakıt alımı ekleme ekranı.
import { useState } from 'react';
import { Text } from 'react-native';
import { Dugme } from '../components/Dugme';
import { DurumMesaji } from '../components/DurumMesaji';
import { FormKutusu } from '../components/FormKutusu';
import { SecimDugmeleri } from '../components/SecimDugmeleri';
import { YaziKutusu } from '../components/YaziKutusu';
import { ortakStil } from '../constants/ortakStil';
import { useOrtakBilgiler } from '../context/OrtakBilgiler';
import type { EkranBilgisi } from '../navigation/ekranlar';
import type { Yakit } from '../types';
import { kurusaYuvarla, paraYaz, sayiyaCevir, yeniNumara } from '../utils/hesap';
import { bugun, saatDogruMu, simdikiSaat, tarihDogruMu, zamanSirasi } from '../utils/tarih';

export function YakitFormuEkrani({ navigation, route }: EkranBilgisi<'YakitFormu'>) {
  const { araclar, bakiye, ekle } = useOrtakBilgiler();
  const [plaka, plakaDegistir] = useState(route.params.plaka);
  const [istasyon, istasyonDegistir] = useState(route.params.istasyon);
  const [tarih, tarihDegistir] = useState(bugun());
  const [saat, saatDegistir] = useState(simdikiSaat());
  const [litreYazisi, litreYazisiDegistir] = useState('');
  const [fiyatYazisi, fiyatYazisiDegistir] = useState('');
  const [hata, hataDegistir] = useState('');

  const litre = sayiyaCevir(litreYazisi);
  const litreFiyati = sayiyaCevir(fiyatYazisi);
  const tutar = kurusaYuvarla(litre * litreFiyati);

  if (araclar.length === 0) {
    return (
      <DurumMesaji yazi="Yakıt eklemek için önce bir araç kaydedin.">
        <Dugme yazi="Araç Ekle" basinca={() => navigation.navigate('AracFormu', { plaka: '' })} />
      </DurumMesaji>
    );
  }

  async function kaydet() {
    const yazilanZaman = zamanSirasi(tarih, saat);
    const simdikiZaman = zamanSirasi(bugun(), simdikiSaat());

    // Yazılanlar sırayla kontrol edilir. Yanlış varsa uyarı çıkar ve kayıt yapılmaz.
    if (plaka === '') return hataDegistir('Bir araç seçin.');
    if (istasyon.trim().length < 2) return hataDegistir('İstasyon adını yazın.');
    if (!tarihDogruMu(tarih)) return hataDegistir('Tarihi şöyle yazın: 05.01.2026');
    if (!saatDogruMu(saat)) return hataDegistir('Saati şöyle yazın: 09:05');
    if (yazilanZaman > simdikiZaman) return hataDegistir('İleri bir tarih veya saat yazılamaz.');
    if (litre === 0) return hataDegistir('Litreyi şöyle yazın: 45,50');
    if (litreFiyati === 0) return hataDegistir('Litre fiyatını şöyle yazın: 58,75');
    if (tutar > bakiye) return hataDegistir(`Bakiye yetersiz. Kalan: ${paraYaz(bakiye)}`);

    const yeniYakit: Yakit = {
      id: yeniNumara(),
      plaka,
      istasyon: istasyon.trim(),
      tarih,
      saat,
      litre,
      litreFiyati,
      tutar,
    };
    await ekle('yakitlar', yeniYakit);
    navigation.goBack();
  }

  return (
    <FormKutusu>
      <Text style={ortakStil.solukYazi}>Araç</Text>
      <SecimDugmeleri
        secenekler={araclar.map((arac) => arac.plaka)}
        secili={plaka}
        secince={plakaDegistir}
      />
      <YaziKutusu etiket="İstasyon" value={istasyon} onChangeText={istasyonDegistir} />
      {/* trim, yanlışlıkla yazılan boşlukları siler */}
      <YaziKutusu
        etiket="Tarih"
        value={tarih}
        onChangeText={(yazi) => tarihDegistir(yazi.trim())}
      />
      <YaziKutusu etiket="Saat" value={saat} onChangeText={(yazi) => saatDegistir(yazi.trim())} />
      <YaziKutusu
        etiket="Litre"
        value={litreYazisi}
        onChangeText={litreYazisiDegistir}
        keyboardType="decimal-pad"
      />
      <YaziKutusu
        etiket="Litre fiyatı (TL)"
        value={fiyatYazisi}
        onChangeText={fiyatYazisiDegistir}
        keyboardType="decimal-pad"
      />

      <Text style={ortakStil.baslik}>Toplam: {paraYaz(tutar)}</Text>
      {hata !== '' && <Text style={ortakStil.hata}>{hata}</Text>}
      <Dugme yazi="Kaydet" basinca={kaydet} />
    </FormKutusu>
  );
}
