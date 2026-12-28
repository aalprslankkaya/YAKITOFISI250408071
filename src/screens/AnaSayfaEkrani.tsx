// Ana sayfa: kalan bakiye, bu ayın özeti ve son yakıt alımları.
import { useNavigation } from '@react-navigation/native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Dugme } from '../components/Dugme';
import { YakitKarti } from '../components/YakitKarti';
import { ortakStil } from '../constants/ortakStil';
import { DUSUK_BAKIYE } from '../constants/secenekler';
import { BOSLUK, KOSE, RENKLER, YAZI_BOYU } from '../constants/tema';
import { useOrtakBilgiler } from '../context/OrtakBilgiler';
import { litreTopla, litreYaz, paraYaz, tutarTopla } from '../utils/hesap';
import { onaySor } from '../utils/pencere';
import { bugun } from '../utils/tarih';

export function AnaSayfaEkrani() {
  const navigation = useNavigation();
  const { kullanici, araclar, yakitlar, bakiye, hesaptanCik } = useOrtakBilgiler();

  // Tarihin gün kısmı atılınca ay ve yıl kalır: "12.2026"
  const buAy = bugun().slice(3);
  const buAykiYakitlar = yakitlar.filter((yakit) => yakit.tarih.slice(3) === buAy);

  async function cikis() {
    if (await onaySor('Çıkış yapmak istiyor musunuz?')) await hesaptanCik();
  }

  return (
    <ScrollView style={ortakStil.kayanEkran} contentContainerStyle={ortakStil.kayanIcerik}>
      <Text style={ortakStil.baslik}>Merhaba {kullanici.adSoyad}</Text>

      <View style={stil.bakiyeKutusu}>
        <Text style={stil.beyazYazi}>Kalan bakiye</Text>
        <Text style={stil.bakiye}>{paraYaz(bakiye)}</Text>
        {bakiye < DUSUK_BAKIYE && (
          <Text style={stil.beyazYazi}>Bakiyeniz azaldı, yükleme yapmayı unutmayın.</Text>
        )}
      </View>

      <OzetSatiri ad="Kayıtlı araç" deger={String(araclar.length)} />
      <OzetSatiri ad="Bu ay alınan yakıt" deger={litreYaz(litreTopla(buAykiYakitlar))} />
      <OzetSatiri ad="Bu ay harcanan" deger={paraYaz(tutarTopla(buAykiYakitlar))} />

      <Dugme
        yazi="Yakıt Alımı Ekle"
        renk={RENKLER.vurgu}
        basinca={() => navigation.navigate('YakitFormu', { plaka: '', istasyon: '' })}
      />

      <Text style={ortakStil.araBaslik}>Son yakıt alımları</Text>
      {yakitlar.length === 0 && <Text style={ortakStil.yazi}>Henüz yakıt kaydı yok.</Text>}
      {yakitlar.slice(0, 3).map((yakit) => (
        <YakitKarti key={yakit.id} yakit={yakit} />
      ))}

      <Dugme sadeceYazi yazi="Çıkış Yap" renk={RENKLER.kirmizi} basinca={cikis} />
    </ScrollView>
  );
}

// Solunda adı, sağında değeri yazan satır
function OzetSatiri({ ad, deger }: { ad: string; deger: string }) {
  return (
    <View style={ortakStil.satir}>
      <Text style={ortakStil.yazi}>{ad}</Text>
      <Text style={ortakStil.kalinYazi}>{deger}</Text>
    </View>
  );
}

const stil = StyleSheet.create({
  bakiyeKutusu: {
    backgroundColor: RENKLER.ana,
    borderRadius: KOSE,
    padding: BOSLUK.buyuk,
    marginVertical: BOSLUK.orta,
    gap: 4,
  },
  beyazYazi: { fontSize: YAZI_BOYU.normal, color: RENKLER.beyaz },
  bakiye: { fontSize: YAZI_BOYU.dev, color: RENKLER.beyaz, fontWeight: '700' },
});
