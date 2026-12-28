// Bütün yakıt alımları. Araca göre seçilebilir, istasyona göre aranabilir.
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { Dugme } from '../components/Dugme';
import { DurumMesaji } from '../components/DurumMesaji';
import { SecimDugmeleri } from '../components/SecimDugmeleri';
import { YakitKarti } from '../components/YakitKarti';
import { YaziKutusu } from '../components/YaziKutusu';
import { ortakStil } from '../constants/ortakStil';
import { useOrtakBilgiler } from '../context/OrtakBilgiler';
import { geciyorMu } from '../utils/kontrol';

const HEPSI = 'Tüm araçlar';

export function YakitlarEkrani() {
  const navigation = useNavigation();
  const { araclar, yakitlar } = useOrtakBilgiler();
  const [aranan, arananDegistir] = useState('');
  const [basilan, basilanDegistir] = useState(HEPSI);

  const plakalar = araclar.map((arac) => arac.plaka);
  // Seçilen araç sonradan silindiyse bütün araçlar gösterilir
  const secili = plakalar.includes(basilan) ? basilan : HEPSI;

  const bulunanlar = yakitlar.filter((yakit) => {
    const aracUygun = secili === HEPSI || yakit.plaka === secili;
    const istasyonUygun = geciyorMu(yakit.istasyon, aranan);
    return aracUygun && istasyonUygun;
  });

  return (
    <View style={ortakStil.ekran}>
      <YaziKutusu etiket="İstasyon ara" value={aranan} onChangeText={arananDegistir} />
      <SecimDugmeleri secenekler={[HEPSI, ...plakalar]} secili={secili} secince={basilanDegistir} />
      <FlatList
        data={bulunanlar}
        keyExtractor={(yakit) => yakit.id}
        renderItem={({ item: yakit }) => <YakitKarti yakit={yakit} />}
        ListEmptyComponent={<DurumMesaji yazi="Yakıt kaydı bulunamadı." />}
        keyboardShouldPersistTaps="handled"
      />
      <Dugme
        yazi="Yakıt Alımı Ekle"
        basinca={() => navigation.navigate('YakitFormu', { plaka: '', istasyon: '' })}
      />
    </View>
  );
}
