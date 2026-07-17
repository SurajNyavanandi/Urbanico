import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';

import { HomeScreen } from '@/screens/HomeScreen';
import { CategoryGridScreen } from '@/screens/CategoryGridScreen';
import { ItemDetailScreen } from '@/screens/ItemDetailScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// ===== Materials Stack Navigator =====
const MaterialsStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="CategoryGrid" component={CategoryGridScreen} />
      <Stack.Screen name="ItemDetail" component={ItemDetailScreen} />
    </Stack.Navigator>
  );
};

// ===== Placeholder screens for other tabs =====
const BasketScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Basket (Coming Soon)</Text>
  </View>
);

const FavoritesScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Favorites (Coming Soon)</Text>
  </View>
);

const AccountScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Account (Coming Soon)</Text>
  </View>
);

// ===== Main Root Navigator with Bottom Tabs =====
export const RootNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#000',
        }}
      >
        <Tab.Screen
          name="Home"
          component={MaterialsStackNavigator}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: ({ color }: any) => (
              <Text style={{ color, fontSize: 20 }}>🏠</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Basket"
          component={BasketScreen}
          options={{
            tabBarLabel: 'Basket',
            tabBarIcon: ({ color }: any) => (
              <Text style={{ color, fontSize: 20 }}>🛒</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Favorites"
          component={FavoritesScreen}
          options={{
            tabBarLabel: 'Favorites',
            tabBarIcon: ({ color }: any) => (
              <Text style={{ color, fontSize: 20 }}>❤️</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Account"
          component={AccountScreen}
          options={{
            tabBarLabel: 'Account',
            tabBarIcon: ({ color }: any) => (
              <Text style={{ color, fontSize: 20 }}>👤</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};