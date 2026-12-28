// Bir aracın bilgileri ve o aracın aldığı yakıtlar.
import { FlatList, Text, View } from 'react-native';
import { Dugme } from '../components/Dugme';
import { DurumMesaji } from '../components/DurumMesaji';
import { YakitKarti } from '../components/YakitKarti';
import { ortakStil } from '../constants/ortakStil';
import { RENKLER } from '../constants/tema';
import { useOrtakBilgiler } from '../context/OrtakBilgiler';
import type { EkranBilgisi } from '../navigation/ekranlar';
import type { Arac } from '../types';
import { litreTopla, litreYaz, paraYaz, tutarTopla } from '../utils/hesap';
import { onaySor } from '../utils/pencere';

export function AracDetayEkrani({ navigation, route }: EkranBilgisi<'AracDetay'>) {
  const { araclar, yakitlar, sil } = useOrtakBilgiler();
  const plaka = route.params.plaka;
  const arac = araclar.find((siradaki) => siradaki.plaka === plaka);
  const aracinYakitlari = yakitlar.filter((yakit) => yakit.plaka === plaka);

  if (!arac) return <DurumMesaji yazi="Araç bulunamadı." />;

  async function araciSil(silinecek: Arac) {
    const eminMi = await onaySor(`${plaka} silinsin mi? Eski yakıt kayıtları silinmez.`);
    if (!eminMi) return;
    navigation.goBack(); // Silinen aracın ekranı açık kalmasın
    await sil('araclar', silinecek.id);
  }

  return (
    <FlatList
      style={ortakStil.kayanEkran}
      contentContainerStyle={ortakStil.kayanIcerik}
      data={aracinYakitlari}
      keyExtractor={(yakit) => yakit.id}
      renderItem={({ item: yakit }) => <YakitKarti yakit={yakit} />}
      ListEmptyComponent={<DurumMesaji yazi="Bu aracın yakıt kaydı yok." />}
      ListHeaderComponent={
        <View>
          <Text style={ortakStil.baslik}>{plaka}</Text>
          <Text style={ortakStil.yazi}>
            {arac.marka} · {arac.yakitTuru} · {arac.ttbVar ? 'TTB takılı' : 'TTB yok'}
          </Text>
          <Text style={ortakStil.tutar}>
            Toplam: {paraYaz(tutarTopla(aracinYakitlari))} / {litreYaz(litreTopla(aracinYakitlari))}
          </Text>

          <Dugme
            yazi="Bu Araca Yakıt Ekle"
            renk={RENKLER.vurgu}
            basinca={() => navigation.navigate('YakitFormu', { plaka, istasyon: '' })}
          />
          <Dugme yazi="Düzenle" basinca={() => navigation.navigate('AracFormu', { plaka })} />
          <Dugme yazi="Aracı Sil" renk={RENKLER.kirmizi} basinca={() => araciSil(arac)} />

          <Text style={ortakStil.araBaslik}>Yakıt geçmişi</Text>
        </View>
      }
    />
  );
}
