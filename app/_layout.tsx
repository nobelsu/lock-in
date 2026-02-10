import { Stack } from 'expo-router';
import 'react-native-reanimated';

export default function RootLayout() {
  return (
    <Stack screenOptions={{headerShown: false, gestureEnabled: false}} >
      <Stack.Screen name="index"/>
      <Stack.Screen name="register"/>
      <Stack.Screen name="verify"/>
      <Stack.Screen name="card"/>
      <Stack.Screen name="login"/>
      <Stack.Screen name="home"/>
      <Stack.Screen name="duels"/>
    </Stack>
  );
}
