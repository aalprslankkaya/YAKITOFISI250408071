// Giriş yapmamış kişinin gördüğü ilk ekran.
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { Dugme } from '../components/Dugme';
import { FormKutusu } from '../components/FormKutusu';
import { YaziKutusu } from '../components/YaziKutusu';
import { ORNEK_KULLANICI } from '../constants/ornekKayitlar';
import { ortakStil } from '../constants/ortakStil';
import { BOSLUK, RENKLER } from '../constants/tema';
import { useOrtakBilgiler } from '../context/OrtakBilgiler';
import { girisYap } from '../services/kullaniciServisi';

export function GirisEkrani() {
  const navigation = useNavigation();
  const { hesabaGir } = useOrtakBilgiler();

  // Ekranın aklında tuttuğu bilgiler: soldaki ad bilginin kendisi, sağdaki onu değiştiren iştir
  const [eposta, epostaDegistir] = useState('');
  const [sifre, sifreDegistir] = useState('');
  const [hata, hataDegistir] = useState('');

  // Hesap bulunursa Gezinti dosyası ana sayfayı kendiliğinden açar
  async function giris(yazilanEposta: string, yazilanSifre: string) {
    const kisi = await girisYap(yazilanEposta.trim().toLowerCase(), yazilanSifre);
    if (kisi === null) return hataDegistir('E-posta veya şifre yanlış.');
    await hesabaGir(kisi);
  }

  return (
    <FormKutusu>
      <Text style={ortakStil.devYazi}>UTTS Takip</Text>
      <Text style={stil.aciklama}>Araçlarınızın yakıtını ve bakiyenizi takip edin</Text>

      <YaziKutusu
        etiket="E-posta"
        value={eposta}
        onChangeText={epostaDegistir}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <YaziKutusu etiket="Şifre" value={sifre} onChangeText={sifreDegistir} secureTextEntry />
      {hata !== '' && <Text style={ortakStil.hata}>{hata}</Text>}

      <Dugme yazi="Giriş Yap" basinca={() => giris(eposta, sifre)} />
      <Dugme
        yazi="Örnek Hesapla Dene"
        renk={RENKLER.vurgu}
        basinca={() => giris(ORNEK_KULLANICI.eposta, ORNEK_KULLANICI.sifre)}
      />
      <Dugme
        sadeceYazi
        yazi="Hesabınız yok mu? Kayıt olun"
        basinca={() => navigation.navigate('KayitOl')}
      />

      <Text style={stil.not}>
        Bu uygulama bir ders projesidir, resmi UTTS ile bağlantısı yoktur. Kayıtlar sadece bu
        cihazda durur, gerçek şifrenizi kullanmayın.
      </Text>
    </FormKutusu>
  );
}

const stil = StyleSheet.create({
  aciklama: { ...ortakStil.yazi, marginTop: BOSLUK.kucuk, marginBottom: BOSLUK.buyuk },
  not: { ...ortakStil.solukYazi, textAlign: 'center', marginTop: BOSLUK.orta },
});
