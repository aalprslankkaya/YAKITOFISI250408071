// Liste boşken, bilgi beklenirken veya hata olunca ekranın ortasında görünür.
import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { ortakStil } from '../constants/ortakStil';
import { BOSLUK, RENKLER } from '../constants/tema';

interface Ozellikler {
  yazi: string;
  bekleniyor?: boolean; // Dönen bekleme işareti görünsün mü?
  children?: ReactNode; // Yazının altına düğme koymak için
}

export function DurumMesaji({ yazi, bekleniyor = false, children }: Ozellikler) {
  return (
    <View style={stil.alan}>
      {bekleniyor && <ActivityIndicator size="large" color={RENKLER.ana} />}
      <Text style={stil.yazi}>{yazi}</Text>
      {children}
    </View>
  );
}

const stil = StyleSheet.create({
  alan: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: BOSLUK.buyuk,
    gap: BOSLUK.kucuk,
  },
  yazi: { ...ortakStil.yazi, textAlign: 'center' },
});
