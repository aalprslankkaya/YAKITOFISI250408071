// Araç ekleme ve düzenleme ekranı.
import { useState } from 'react';
import { Switch, Text, View } from 'react-native';
import { Dugme } from '../components/Dugme';
import { FormKutusu } from '../components/FormKutusu';
import { SecimDugmeleri } from '../components/SecimDugmeleri';
import { YaziKutusu } from '../components/YaziKutusu';
import { ortakStil } from '../constants/ortakStil';
import { YAKIT_TURLERI } from '../constants/secenekler';
import { RENKLER } from '../constants/tema';
import { useOrtakBilgiler } from '../context/OrtakBilgiler';
import type { EkranBilgisi } from '../navigation/ekranlar';
import type { Arac } from '../types';
import { yeniNumara } from '../utils/hesap';
import { plakaDogruMu, plakayiDuzenle } from '../utils/kontrol';

const BOS_ARAC: Arac = { id: '', plaka: '', marka: '', yakitTuru: 'Motorin', ttbVar: false };

export function AracFormuEkrani({ navigation, route }: EkranBilgisi<'AracFormu'>) {
  const { araclar, ekle, guncelle } = useOrtakBilgiler();

  // Kayıtlı bir araç bulunursa o düzenlenir, bulunmazsa boş formla yeni araç eklenir
  const eskiArac = araclar.find((arac) => arac.plaka === route.params.plaka) || BOS_ARAC;
  const yeniMi = eskiArac.id === '';

  const [plaka, plakaDegistir] = useState(eskiArac.plaka);
  const [marka, markaDegistir] = useState(eskiArac.marka);
  const [yakitTuru, yakitTuruDegistir] = useState(eskiArac.yakitTuru);
  const [ttbVar, ttbVarDegistir] = useState(eskiArac.ttbVar);
  const [hata, hataDegistir] = useState('');

  async function kaydet() {
    const duzgunPlaka = plakayiDuzenle(plaka);
    const plakaKayitli = araclar.some((arac) => arac.plaka === duzgunPlaka);

    if (!plakaDogruMu(duzgunPlaka)) return hataDegistir('Plakayı şöyle yazın: 06 ABC 123');
    if (yeniMi && plakaKayitli) return hataDegistir('Bu plaka zaten kayıtlı.');
    if (marka.trim().length < 2) return hataDegistir('Marka ve model yazın.');

    const arac: Arac = {
      id: yeniMi ? yeniNumara() : eskiArac.id,
      plaka: duzgunPlaka,
      marka: marka.trim(),
      yakitTuru,
      ttbVar,
    };
    if (yeniMi) await ekle('araclar', arac);
    else await guncelle('araclar', arac);
    navigation.goBack();
  }

  return (
    <FormKutusu>
      <YaziKutusu
        etiket={yeniMi ? 'Plaka' : 'Plaka (değiştirilemez)'}
        value={plaka}
        onChangeText={plakaDegistir}
        editable={yeniMi}
        placeholder="06 ABC 123"
        autoCapitalize="characters"
      />
      <YaziKutusu
        etiket="Marka ve model"
        value={marka}
        onChangeText={markaDegistir}
        placeholder="Ford Transit"
      />

      <Text style={ortakStil.solukYazi}>Yakıt türü</Text>
      <SecimDugmeleri secenekler={YAKIT_TURLERI} secili={yakitTuru} secince={yakitTuruDegistir} />

      <View style={ortakStil.satir}>
        <Text style={ortakStil.yazi}>Taşıt Tanıma Birimi (TTB) takılı</Text>
        <Switch
          value={ttbVar}
          onValueChange={ttbVarDegistir}
          trackColor={{ true: RENKLER.ana, false: RENKLER.cizgi }}
        />
      </View>

      {hata !== '' && <Text style={ortakStil.hata}>{hata}</Text>}
      <Dugme yazi="Kaydet" basinca={kaydet} />
    </FormKutusu>
  );
}
