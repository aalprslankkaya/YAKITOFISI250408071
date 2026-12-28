// Bilgi girilen ekranların çerçevesi. Klavye açılınca kutular altında kalmaz.
import { useHeaderHeight } from '@react-navigation/elements';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView } from 'react-native';
import { ortakStil } from '../constants/ortakStil';

export function FormKutusu({ children }: { children: ReactNode }) {
  const baslikYuksekligi = useHeaderHeight();

  return (
    <KeyboardAvoidingView
      style={ortakStil.kayanEkran}
      behavior="padding"
      keyboardVerticalOffset={baslikYuksekligi}
    >
      <ScrollView contentContainerStyle={ortakStil.kayanIcerik} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
