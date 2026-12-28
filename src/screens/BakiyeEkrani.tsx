// Kalan bakiye, para yükleme ve eski yüklemeler.
import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Dugme } from '../components/Dugme';
import { DurumMesaji } from '../components/DurumMesaji';
import { YaziKutusu } from '../components/YaziKutusu';
import { ortakStil } from '../constants/ortakStil';
import { BOSLUK, RENKLER } from '../constants/tema';
import { useOrtakBilgiler } from '../context/OrtakBilgiler';
import type { Yukleme } from '../types';
import { paraYaz, sayiyaCevir, yeniNumara } from '../utils/hesap';
import { bilgiVer, onaySor } from '../utils/pencere';
import { bugun, simdikiSaat } from '../utils/tarih';

export function BakiyeEkrani() {
  const { bakiye, yuklemeler, ekle, sil } = useOrtakBilgiler();
  const [tutarYazisi, tutarYazisiDegistir] = useState('');
  const [hata, hataDegistir] = useState('');

  async function paraYukle() {
    const tutar = sayiyaCevir(tutarYazisi);
    if (tutar === 0) return hataDegistir('Tutarı şöyle yazın: 5000 veya 5000,50');

    await ekle('yuklemeler', { id: yeniNumara(), tutar, tarih: bugun(), saat: simdikiSaat() });
    tutarYazisiDegistir('');
    hataDegistir('');
  }

  async function yuklemeyiSil(yukleme: Yukleme) {
    // Harcanmış para silinirse bakiye eksiye düşer, buna izin verilmez
    if (yukleme.tutar > bakiye) return bilgiVer('Bu paranın bir kısmı harcanmış, silinemez.');

    const eminMi = await onaySor(`${paraYaz(yukleme.tutar)} tutarındaki yükleme silinsin mi?`);
    if (eminMi) await sil('yuklemeler', yukleme.id);
  }

  return (
    <View style={ortakStil.ekran}>
      <Text style={ortakStil.solukYazi}>Kalan bakiye</Text>
      <Text style={stil.bakiye}>{paraYaz(bakiye)}</Text>

      <YaziKutusu
        etiket="Yüklenecek tutar (TL)"
        value={tutarYazisi}
        onChangeText={tutarYazisiDegistir}
        keyboardType="decimal-pad"
      />
      {hata !== '' && <Text style={ortakStil.hata}>{hata}</Text>}
      <Dugme yazi="Bakiye Yükle" basinca={paraYukle} />

      <Text style={ortakStil.araBaslik}>Yüklemeler</Text>
      <FlatList
        data={yuklemeler}
        keyExtractor={(yukleme) => yukleme.id}
        renderItem={({ item: yukleme }) => (
          <View style={ortakStil.satir}>
            <View>
              <Text style={ortakStil.kalinYazi}>+{paraYaz(yukleme.tutar)}</Text>
              <Text style={ortakStil.solukYazi}>
                {yukleme.tarih} · {yukleme.saat}
              </Text>
            </View>
            <Dugme
              sadeceYazi
              yazi="Sil"
              renk={RENKLER.kirmizi}
              basinca={() => yuklemeyiSil(yukleme)}
            />
          </View>
        )}
        ListEmptyComponent={<DurumMesaji yazi="Henüz para yüklemediniz." />}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const stil = StyleSheet.create({
  bakiye: { ...ortakStil.devYazi, marginBottom: BOSLUK.orta },
});
