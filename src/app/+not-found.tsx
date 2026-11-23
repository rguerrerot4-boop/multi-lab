// Pantalla para enlaces que no existen (en lugar de la pantalla en inglés de Expo Router)
import { router } from 'expo-router';
import { View } from 'react-native';
import { AppHeader, Button, EmptyState, Screen } from '@/components/ui';
import { useApp } from '@/store/AppStore';
import { space } from '@/theme';

export default function NoEncontrada() {
  const { role } = useApp();
  const volver = () => {
    if (router.canGoBack()) router.back();
    else router.replace(role ? `/${role}` : '/auth/login');
  };
  return (
    <Screen header={<AppHeader title="Página no encontrada" onBack={volver} />}>
      <EmptyState
        icon="compass-outline"
        title="Esta página no existe"
        body="Puede que el enlace esté incompleto o que la página ya no esté disponible."
      />
      <View style={{ gap: space.sm }}>
        <Button
          label={role ? 'Ir al inicio' : 'Ir a iniciar sesión'}
          icon={role ? 'home-outline' : 'log-in-outline'}
          onPress={() => router.replace(role ? `/${role}` : '/auth/login')}
        />
      </View>
    </Screen>
  );
}
