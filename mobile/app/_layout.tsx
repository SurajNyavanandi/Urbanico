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
        {/* Auth Screens */}
        <Stack.Screen name="index" />
        <Stack.Screen name="phone-auth" />
        <Stack.Screen name="otp" />
        
        {/* Home and Navigation */}
        <Stack.Screen name="home" />
        
        {/* Product Flow - NEW ROUTES */}
        <Stack.Screen name="product-listing" />
        <Stack.Screen name="product-detail" />
        
        {/* Legacy Routes (kept for backward compatibility) */}
        <Stack.Screen name="category-grid" />
        <Stack.Screen name="item-detail" />
      </Stack>
    </AuthProvider>
  );
}