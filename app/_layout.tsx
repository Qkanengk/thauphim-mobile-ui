import { Stack } from 'expo-router';
import '../global.css';
import { useFonts, Orbitron_400Regular, Orbitron_700Bold } from '@expo-google-fonts/orbitron';
import { useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Orbitron: Orbitron_400Regular,
    OrbitronBold: Orbitron_700Bold,
  });

  useEffect(() => {
    if (loaded || error) {
      setTimeout(() => {
          SplashScreen.hideAsync().catch(() => {});
      }, 100);
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ 
        headerShown: false, 
        animation: 'default',
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        contentStyle: { backgroundColor: '#1b1b1b' },
        freezeOnBlur: true,
      }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="movie/[slug]" />
        <Stack.Screen name="watch/[slug]" />
        <Stack.Screen name="search" />
        <Stack.Screen name="trending" />
        <Stack.Screen name="series" />
        <Stack.Screen name="movies" />
        <Stack.Screen name="listing/[type]" />
      </Stack>
    </QueryClientProvider>
  );
}
