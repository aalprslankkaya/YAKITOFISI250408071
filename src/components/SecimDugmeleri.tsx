// Yan yana duran seçim düğmeleri. Ekrana sığmazsa sağa sola kaydırılır.
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { BOSLUK, RENKLER, YAZI_BOYU } from '../constants/tema';

interface Ozellikler {
  secenekler: string[];
  secili: string;
  secince: (secenek: string) => void;
}

export function SecimDugmeleri({ secenekler, secili, secince }: Ozellikler) {
  return (
    <ScrollView
      horizontal
      keyboardShouldPersistTaps="handled"
      style={stil.alan}
      contentContainerStyle={stil.sira}
    >
      {secenekler.map((secenek) => (
        <Pressable
          key={secenek}
          style={[stil.dugme, secenek === secili && stil.seciliDugme]}
          onPress={() => secince(secenek)}
          accessibilityRole="button"
        >
          <Text style={[stil.yazi, secenek === secili && stil.seciliYazi]}>{secenek}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const stil = StyleSheet.create({
  alan: { flexGrow: 0, flexShrink: 0, marginBottom: BOSLUK.orta }, // Alttaki liste uzasa da ezilmez
  sira: { gap: BOSLUK.kucuk, paddingTop: 4 },
  dugme: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: RENKLER.cizgi,
    borderRadius: 20,
    backgroundColor: RENKLER.beyaz,
  },
  seciliDugme: { backgroundColor: RENKLER.ana, borderColor: RENKLER.ana },
  yazi: { fontSize: YAZI_BOYU.kucuk, color: RENKLER.yazi },
  seciliYazi: { color: RENKLER.beyaz, fontWeight: '600' },
});
