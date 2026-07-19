import { Stack } from 'expo-router';
import { AuthProvider } from '@/context/AuthContext';
export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* Home and Navigation - Entry point is now home */}
        <Stack.Screen name="index" />
        
        {/* Category Flow */}
        <Stack.Screen name="category-grid" />
        
        {/* Product Flow */}
        <Stack.Screen name="product-listing" />
        <Stack.Screen name="product-details" />
      </Stack>
    </AuthProvider>
  );
}