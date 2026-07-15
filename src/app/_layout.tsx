import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title:'ホーム' } }  />
        <Stack.Screen name='make_junre' options={{title: 'ジャンル作成'}}/>
        <Stack.Screen name='all_junre_test' options={{title: '全ジャンルテスト'}}/>
        <Stack.Screen name='select_junre' options={{title: 'ジャンル選択'}}/>

      </Stack>
    </ThemeProvider>
  );
}
