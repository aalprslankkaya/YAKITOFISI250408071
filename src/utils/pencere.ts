// Ekranda küçük bilgi ve soru pencereleri açar.
// Telefonun penceresi tarayıcıda açılmadığı için tarayıcıya ayrı yazıldı.
import { Alert, Platform } from 'react-native';

export function bilgiVer(mesaj: string) {
  if (Platform.OS === 'web') window.alert(mesaj);
  else Alert.alert('Bilgi', mesaj, [{ text: 'Tamam' }]);
}

// Soruyu sorar. "Evet" denirse true, "Vazgeç" denirse false verir.
export async function onaySor(soru: string) {
  if (Platform.OS === 'web') return window.confirm(soru);

  // Telefonda cevap hemen gelmez. Kişi bir düğmeye basınca cevapla(...) ile bildirilir.
  return new Promise<boolean>((cevapla) => {
    Alert.alert('Emin misiniz?', soru, [
      { text: 'Vazgeç', style: 'cancel', onPress: () => cevapla(false) },
      { text: 'Evet', onPress: () => cevapla(true) },
    ]);
  });
}
