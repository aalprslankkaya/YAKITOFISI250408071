// Yeni hesap açma ekranı.
import { useState } from 'react';
import { Text } from 'react-native';
import { Dugme } from '../components/Dugme';
import { FormKutusu } from '../components/FormKutusu';
import { YaziKutusu } from '../components/YaziKutusu';
import { ortakStil } from '../constants/ortakStil';
import { useOrtakBilgiler } from '../context/OrtakBilgiler';
import { kayitOl } from '../services/kullaniciServisi';
import { epostaDogruMu } from '../utils/kontrol';

export function KayitOlEkrani() {
  const { hesabaGir } = useOrtakBilgiler();
  const [adSoyad, adSoyadDegistir] = useState('');
  const [eposta, epostaDegistir] = useState('');
  const [sifre, sifreDegistir] = useState('');
  const [sifreTekrar, sifreTekrarDegistir] = useState('');
  const [hata, hataDegistir] = useState('');

  async function hesapAc() {
    const duzgunEposta = eposta.trim().toLowerCase();

    // Yazılanlar sırayla kontrol edilir. Yanlış varsa uyarı çıkar ve hesap açılmaz.
    if (adSoyad.trim().length < 3) return hataDegistir('Ad soyad en az 3 harf olmalı.');
    if (!epostaDogruMu(duzgunEposta)) return hataDegistir('Geçerli bir e-posta yazın.');
    if (sifre.length < 6) return hataDegistir('Şifre en az 6 karakter olmalı.');
    if (sifre !== sifreTekrar) return hataDegistir('Şifreler aynı değil.');

    const kisi = await kayitOl(adSoyad.trim(), duzgunEposta, sifre);
    if (kisi === null) return hataDegistir('Bu e-posta ile zaten bir hesap var.');
    await hesabaGir(kisi);
  }

  return (
    <FormKutusu>
      <YaziKutusu etiket="Ad Soyad" value={adSoyad} onChangeText={adSoyadDegistir} />
      <YaziKutusu
        etiket="E-posta"
        value={eposta}
        onChangeText={epostaDegistir}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <YaziKutusu etiket="Şifre" value={sifre} onChangeText={sifreDegistir} secureTextEntry />
      <YaziKutusu
        etiket="Şifre (tekrar)"
        value={sifreTekrar}
        onChangeText={sifreTekrarDegistir}
        secureTextEntry
      />
      {hata !== '' && <Text style={ortakStil.hata}>{hata}</Text>}
      <Dugme yazi="Kayıt Ol" basinca={hesapAc} />
    </FormKutusu>
  );
}
