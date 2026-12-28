// Uygulamanın ana düğmesi. Basılınca verilen işi yapar.
import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { BOSLUK, KOSE, RENKLER, YAZI_BOYU } from '../constants/tema';
import { bilgiVer } from '../utils/pencere';

interface Ozellikler {
  yazi: string;
  basinca: () => void | Promise<void>;
  renk?: string; // Yazılmazsa ana renk kullanılır
  sadeceYazi?: boolean; // Arkası boyanmayan sade düğme
}

export function Dugme({ yazi, basinca, renk = RENKLER.ana, sadeceYazi = false }: Ozellikler) {
  const [calisiyor, calisiyorDegistir] = useState(false);

  async function basildi() {
    calisiyorDegistir(true); // İş bitene kadar ikinci kez basılamaz
    try {
      await basinca();
    } catch {
      bilgiVer('Bir sorun oldu, tekrar deneyin.');
    }
    calisiyorDegistir(false);
  }

  return (
    <Pressable
      style={[
        stil.dugme,
        sadeceYazi ? stil.sadeDugme : { backgroundColor: renk },
        calisiyor && stil.bekliyor,
      ]}
      onPress={basildi}
      disabled={calisiyor}
      accessibilityRole="button"
    >
      <Text style={[stil.yazi, { color: sadeceYazi ? renk : RENKLER.beyaz }]}>{yazi}</Text>
    </Pressable>
  );
}

const stil = StyleSheet.create({
  dugme: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: KOSE,
    paddingHorizontal: BOSLUK.orta,
    marginTop: BOSLUK.kucuk,
  },
  sadeDugme: { marginTop: 0 },
  bekliyor: { opacity: 0.5 },
  yazi: { fontSize: YAZI_BOYU.normal, fontWeight: '600' },
});
