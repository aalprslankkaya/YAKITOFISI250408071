// Hangi ekranların açılabileceğini belirler.
// Giriş yapan kişi sekmeleri, yapmayan kişi giriş ekranını görür.
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DurumMesaji } from '../components/DurumMesaji';
import { BASLIK_CUBUGU } from '../constants/ortakStil';
import { useOrtakBilgiler } from '../context/OrtakBilgiler';
import { AracDetayEkrani } from '../screens/AracDetayEkrani';
import { AracFormuEkrani } from '../screens/AracFormuEkrani';
import { GirisEkrani } from '../screens/GirisEkrani';
import { KayitOlEkrani } from '../screens/KayitOlEkrani';
import { YakitFormuEkrani } from '../screens/YakitFormuEkrani';
import type { Ekranlar } from './ekranlar';
import { Sekmeler } from './Sekmeler';

const Yigin = createNativeStackNavigator<Ekranlar>();

export function Gezinti() {
  const { kullanici, bekleniyor } = useOrtakBilgiler();
  const girisYapildi = kullanici.id !== '';

  if (bekleniyor) return <DurumMesaji bekleniyor yazi="Kayıtlar açılıyor..." />;

  return (
    <NavigationContainer>
      <Yigin.Navigator screenOptions={BASLIK_CUBUGU}>
        {girisYapildi ? (
          <>
            <Yigin.Screen
              name="Sekmeler"
              component={Sekmeler}
              options={{ headerShown: false, title: 'Geri' }}
            />
            <Yigin.Screen
              name="AracDetay"
              component={AracDetayEkrani}
              options={{ title: 'Araç Detayı' }}
            />
            <Yigin.Screen
              name="AracFormu"
              component={AracFormuEkrani}
              options={({ route }) => ({
                title: route.params.plaka === '' ? 'Araç Ekle' : 'Aracı Düzenle',
              })}
            />
            <Yigin.Screen
              name="YakitFormu"
              component={YakitFormuEkrani}
              options={{ title: 'Yakıt Alımı Ekle' }}
            />
          </>
        ) : (
          <>
            <Yigin.Screen name="Giris" component={GirisEkrani} options={{ title: 'Giriş Yap' }} />
            <Yigin.Screen
              name="KayitOl"
              component={KayitOlEkrani}
              options={{ title: 'Kayıt Ol' }}
            />
          </>
        )}
      </Yigin.Navigator>
    </NavigationContainer>
  );
}
