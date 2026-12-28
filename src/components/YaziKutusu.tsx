// Üstünde adı yazan yazı kutusu.
import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';
import { ortakStil } from '../constants/ortakStil';
import { BOSLUK, KOSE, RENKLER, YAZI_BOYU } from '../constants/tema';

interface Ozellikler extends TextInputProps {
  etiket: string;
}

export function YaziKutusu({ etiket, ...digerOzellikler }: Ozellikler) {
  return (
    <View style={stil.alan}>
      <Text style={ortakStil.solukYazi}>{etiket}</Text>
      <TextInput
        style={stil.kutu}
        placeholderTextColor={RENKLER.solukYazi}
        accessibilityLabel={etiket}
        {...digerOzellikler}
      />
    </View>
  );
}

const stil = StyleSheet.create({
  alan: { marginBottom: BOSLUK.orta },
  kutu: {
    minHeight: 48,
    marginTop: 4,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: RENKLER.cizgi,
    borderRadius: KOSE,
    backgroundColor: RENKLER.beyaz,
    fontSize: YAZI_BOYU.normal,
    color: RENKLER.yazi,
  },
});
