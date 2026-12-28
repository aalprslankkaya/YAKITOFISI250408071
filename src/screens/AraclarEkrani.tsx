// Kayıtlı araçların listesi. Plaka veya markaya göre aranabilir.
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { AracKarti } from '../components/AracKarti';
import { Dugme } from '../components/Dugme';
import { DurumMesaji } from '../components/DurumMesaji';
import { YaziKutusu } from '../components/YaziKutusu';
import { ortakStil } from '../constants/ortakStil';
import { useOrtakBilgiler } from '../context/OrtakBilgiler';
import { geciyorMu } from '../utils/kontrol';

export function AraclarEkrani() {
  const navigation = useNavigation();
  const { araclar } = useOrtakBilgiler();
  const [aranan, arananDegistir] = useState('');

  const bulunanlar = araclar.filter((arac) => geciyorMu(`${arac.plaka} ${arac.marka}`, aranan));

  return (
    <View style={ortakStil.ekran}>
      <YaziKutusu etiket="Plaka veya marka ara" value={aranan} onChangeText={arananDegistir} />
      <FlatList
        data={bulunanlar}
        keyExtractor={(arac) => arac.id}
        renderItem={({ item: arac }) => (
          <AracKarti
            arac={arac}
            basinca={() => navigation.navigate('AracDetay', { plaka: arac.plaka })}
          />
        )}
        ListEmptyComponent={<DurumMesaji yazi="Araç bulunamadı." />}
        keyboardShouldPersistTaps="handled"
      />
      <Dugme yazi="Araç Ekle" basinca={() => navigation.navigate('AracFormu', { plaka: '' })} />
    </View>
  );
}
