// Bir yakıt alımı: hangi araç, hangi istasyondan, ne zaman, ne kadar aldı?
import { Text, View } from 'react-native';
import { ortakStil } from '../constants/ortakStil';
import { RENKLER } from '../constants/tema';
import { useOrtakBilgiler } from '../context/OrtakBilgiler';
import type { Yakit } from '../types';
import { litreYaz, paraYaz } from '../utils/hesap';
import { onaySor } from '../utils/pencere';
import { Dugme } from './Dugme';

export function YakitKarti({ yakit }: { yakit: Yakit }) {
  const { sil } = useOrtakBilgiler();

  async function kaydiSil() {
    const eminMi = await onaySor('Yakıt kaydı silinsin mi? Tutar bakiyenize geri eklenir.');
    if (eminMi) await sil('yakitlar', yakit.id);
  }

  return (
    <View style={ortakStil.kart}>
      <View style={ortakStil.doldur}>
        <Text style={ortakStil.kalinYazi}>{yakit.plaka}</Text>
        <Text style={ortakStil.yazi}>{yakit.istasyon}</Text>
        <Text style={ortakStil.solukYazi}>
          {yakit.tarih} · {yakit.saat}
        </Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={ortakStil.tutar}>{paraYaz(yakit.tutar)}</Text>
        <Text style={ortakStil.solukYazi}>{litreYaz(yakit.litre)}</Text>
      </View>
      <Dugme sadeceYazi yazi="Sil" renk={RENKLER.kirmizi} basinca={kaydiSil} />
    </View>
  );
}
