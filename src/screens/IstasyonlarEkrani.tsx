// Seçilen şehirdeki benzin istasyonlarını internetten getirip listeler.
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { Dugme } from '../components/Dugme';
import { DurumMesaji } from '../components/DurumMesaji';
import { SecimDugmeleri } from '../components/SecimDugmeleri';
import { YaziKutusu } from '../components/YaziKutusu';
import { ortakStil } from '../constants/ortakStil';
import { SEHIRLER } from '../constants/secenekler';
import { istasyonlariGetir } from '../services/istasyonServisi';
import type { Istasyon } from '../types';
import { geciyorMu } from '../utils/kontrol';

export function IstasyonlarEkrani() {
  const navigation = useNavigation();
  const [sehir, sehirDegistir] = useState('Ankara');
  const [istasyonlar, istasyonlarDegistir] = useState<Istasyon[]>([]);
  const [aranan, arananDegistir] = useState('');
  const [bekleniyor, bekleniyorDegistir] = useState(true);
  const [hata, hataDegistir] = useState('');

  // Ekran açılınca ve şehir değişince istasyonlar getirilir
  useEffect(() => {
    getir();
  }, [sehir]);

  async function getir() {
    bekleniyorDegistir(true);
    hataDegistir('');
    istasyonlarDegistir([]);
    try {
      istasyonlarDegistir(await istasyonlariGetir(SEHIRLER[sehir]));
    } catch {
      hataDegistir('İstasyonlar alınamadı. Sunucu meşgul veya internet bağlantısı yok.');
    }
    bekleniyorDegistir(false);
  }

  // Bir şehir yüklenirken başka şehre basmak işe yaramaz, böylece listeler karışmaz
  function sehirSec(yeniSehir: string) {
    if (!bekleniyor) sehirDegistir(yeniSehir);
  }

  // Liste boşken ne görünecek?
  function bosListeMesaji() {
    if (bekleniyor) return <DurumMesaji bekleniyor yazi={`${sehir} yükleniyor, bekleyin...`} />;
    if (hata === '') return <DurumMesaji yazi="İstasyon bulunamadı." />;
    return (
      <DurumMesaji yazi={hata}>
        <Dugme yazi="Tekrar Dene" basinca={getir} />
      </DurumMesaji>
    );
  }

  return (
    <View style={ortakStil.ekran}>
      <SecimDugmeleri secenekler={Object.keys(SEHIRLER)} secili={sehir} secince={sehirSec} />
      <YaziKutusu etiket="İstasyon veya adres ara" value={aranan} onChangeText={arananDegistir} />
      <Text style={ortakStil.solukYazi}>
        Yakıt eklemek için istasyona dokunun. Veri: © OpenStreetMap'e katkıda bulunanlar
      </Text>
      <FlatList
        data={istasyonlar.filter((yer) => geciyorMu(`${yer.ad} ${yer.adres}`, aranan))}
        keyExtractor={(istasyon) => istasyon.id}
        renderItem={({ item: istasyon }) => (
          <Pressable
            style={ortakStil.satir}
            onPress={() => navigation.navigate('YakitFormu', { plaka: '', istasyon: istasyon.ad })}
          >
            <View style={ortakStil.doldur}>
              <Text style={ortakStil.kalinYazi}>{istasyon.ad}</Text>
              <Text style={ortakStil.solukYazi}>{istasyon.adres || 'Adres bilgisi yok'}</Text>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={bosListeMesaji()}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}
