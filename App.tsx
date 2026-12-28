// Uygulama buradan başlar.
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { OrtakBilgilerSaglayici } from './src/context/OrtakBilgiler';
import { Gezinti } from './src/navigation/Gezinti';

export default function App() {
  return (
    <SafeAreaProvider>
      <OrtakBilgilerSaglayici>
        <Gezinti />
      </OrtakBilgilerSaglayici>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
