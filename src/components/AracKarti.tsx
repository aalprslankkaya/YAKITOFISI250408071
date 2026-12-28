// Araç listesindeki bir kart: plaka, marka ve TTB durumu.
import { Pressable, Text, View } from 'react-native';
import { ortakStil } from '../constants/ortakStil';
import { RENKLER, YAZI_BOYU } from '../constants/tema';
import type { Arac } from '../types';

export function AracKarti({ arac, basinca }: { arac: Arac; basinca: () => void }) {
  const ttbYazisi = arac.ttbVar ? 'TTB takılı' : 'TTB yok';
  const ttbRengi = arac.ttbVar ? RENKLER.yesil : RENKLER.kirmizi;

  return (
    <Pressable style={ortakStil.kart} onPress={basinca} accessibilityRole="button">
      <View style={ortakStil.doldur}>
        <Text style={ortakStil.kalinYazi}>{arac.plaka}</Text>
        <Text style={ortakStil.solukYazi}>
          {arac.marka} · {arac.yakitTuru}
        </Text>
      </View>
      <Text style={{ color: ttbRengi, fontSize: YAZI_BOYU.kucuk }}>{ttbYazisi}</Text>
    </Pressable>
  );
}
