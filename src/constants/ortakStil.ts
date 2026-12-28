// Birçok ekranda aynı olan görünümler. Burada bir kez yazılır, her yerde kullanılır.
import { StyleSheet } from 'react-native';
import { BOSLUK, KOSE, RENKLER, YAZI_BOYU } from './tema';

// Ekranların üstündeki başlık çubuğu
export const BASLIK_CUBUGU = {
  headerStyle: { backgroundColor: RENKLER.ana },
  headerTintColor: RENKLER.beyaz,
};

export const ortakStil = StyleSheet.create({
  // Yerleşim
  ekran: { flex: 1, backgroundColor: RENKLER.arkaPlan, padding: BOSLUK.orta },
  kayanEkran: { flex: 1, backgroundColor: RENKLER.arkaPlan },
  kayanIcerik: { flexGrow: 1, padding: BOSLUK.orta },
  doldur: { flex: 1 },
  kart: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: RENKLER.beyaz,
    borderWidth: 1,
    borderColor: RENKLER.cizgi,
    borderRadius: KOSE,
    padding: BOSLUK.orta,
    marginBottom: BOSLUK.kucuk,
  },
  satir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: RENKLER.cizgi,
  },

  // Yazılar
  yazi: { fontSize: YAZI_BOYU.normal, color: RENKLER.yazi },
  solukYazi: { fontSize: YAZI_BOYU.kucuk, color: RENKLER.solukYazi },
  kalinYazi: { fontSize: YAZI_BOYU.orta, color: RENKLER.yazi, fontWeight: '700' },
  tutar: { fontSize: YAZI_BOYU.orta, color: RENKLER.ana, fontWeight: '700' },
  baslik: { fontSize: YAZI_BOYU.buyuk, color: RENKLER.yazi, fontWeight: '700' },
  devYazi: { fontSize: YAZI_BOYU.dev, color: RENKLER.ana, fontWeight: '700' },
  hata: { fontSize: YAZI_BOYU.normal, color: RENKLER.kirmizi },
  araBaslik: {
    fontSize: YAZI_BOYU.orta,
    color: RENKLER.yazi,
    fontWeight: '700',
    marginTop: BOSLUK.buyuk,
    marginBottom: BOSLUK.kucuk,
  },
});
