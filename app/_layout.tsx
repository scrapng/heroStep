import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export const unstable_settings = {
  initialRouteName: 'discover',
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider value={DarkTheme}>
        <Stack
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: '#0F0F0F' },
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="challenge-details"
            options={{
              presentation: 'card',
              animationEnabled: true,
            }}
          />
          <Stack.Screen
            name="join-challenge"
            options={{
              presentation: 'card',
              animationEnabled: true,
            }}
          />
        </Stack>
        <StatusBar barStyle="light-content" backgroundColor="#0F0F0F" />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
