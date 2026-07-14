import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="phone-auth" />
      <Stack.Screen name="otp" />
      <Stack.Screen name="home" />
    </Stack>
  );
}