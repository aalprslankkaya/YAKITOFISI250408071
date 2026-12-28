// Ekranın altındaki beş sekme.
import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BASLIK_CUBUGU } from '../constants/ortakStil';
import { RENKLER } from '../constants/tema';
import { AnaSayfaEkrani } from '../screens/AnaSayfaEkrani';
import { AraclarEkrani } from '../screens/AraclarEkrani';
import { BakiyeEkrani } from '../screens/BakiyeEkrani';
import { IstasyonlarEkrani } from '../screens/IstasyonlarEkrani';
import { YakitlarEkrani } from '../screens/YakitlarEkrani';

const Sekme = createBottomTabNavigator();

// Her sekmenin adı, başlığı, küçük resmi ve açacağı ekran
const SEKMELER = [
  { ad: 'AnaSayfa', baslik: 'Ana Sayfa', resim: 'home-outline', ekran: AnaSayfaEkrani },
  { ad: 'Araclar', baslik: 'Araçlar', resim: 'car-outline', ekran: AraclarEkrani },
  { ad: 'Yakitlar', baslik: 'Yakıt', resim: 'receipt-outline', ekran: YakitlarEkrani },
  { ad: 'Istasyonlar', baslik: 'İstasyonlar', resim: 'location-outline', ekran: IstasyonlarEkrani },
  { ad: 'Bakiye', baslik: 'Bakiye', resim: 'wallet-outline', ekran: BakiyeEkrani },
] as const;

export function Sekmeler() {
  return (
    <Sekme.Navigator
      screenOptions={{
        ...BASLIK_CUBUGU,
        tabBarActiveTintColor: RENKLER.ana,
        tabBarInactiveTintColor: RENKLER.solukYazi,
        tabBarLabelStyle: { flexShrink: 0 }, // Tarayıcıda yazının altı kesilmesin
      }}
    >
      {SEKMELER.map((sekme) => (
        <Sekme.Screen
          key={sekme.ad}
          name={sekme.ad}
          component={sekme.ekran}
          options={{
            title: sekme.baslik,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name={sekme.resim} color={color} size={size} />
            ),
          }}
        />
      ))}
    </Sekme.Navigator>
  );
}
