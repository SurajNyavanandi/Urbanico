import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Loader from '../components/Loader';

const { width, height } = Dimensions.get('window');

const RFValue = (fontSize: number) => {
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * height) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};

const MATERIALS = [
  { id: '1', name: 'Sand', emoji: '🏜️' },
  { id: '2', name: 'Bricks', emoji: '🧱' },
  { id: '3', name: 'Cement', emoji: '⚪' },
  { id: '4', name: 'Stone', emoji: '🪨' },
  { id: '5', name: 'Iron Bars', emoji: '🔧' },
  { id: '6', name: 'Centring', emoji: '📐' },
];

const SERVICES = [
  { id: '1', name: 'Mason', emoji: '👷', status: 'Available' },
  { id: '2', name: 'Fabricator', emoji: '🔨', status: 'Available' },
  { id: '3', name: 'Painter', emoji: '🎨', status: 'Coming Soon' },
];

// Enhanced utility function with verification
const safeAsyncStorageGet = async (key: string, retries = 5) => {
  for (let i = 0; i < retries; i++) {
    try {
      const value = await AsyncStorage.getItem(key);
      if (value !== null) {
        console.log(`✅ Retrieved ${key} on attempt ${i + 1}`);
        return value;
      } else {
        console.log(`⚠️ ${key} not found on attempt ${i + 1}/${retries}`);
      }
    } catch (error) {
      console.log(`⚠️ Error retrieving ${key} on attempt ${i + 1}:`, error);
    }
    
    if (i < retries - 1) {
      // Exponential backoff: 300ms, 600ms, 900ms, 1200ms, 1500ms
      await new Promise(resolve => setTimeout(resolve, 300 * (i + 1)));
    }
  }
  
  console.log(`❌ Failed to retrieve ${key} after ${retries} attempts`);
  return null;
};

export default function HomeScreen() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('materials');
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      console.log('🔍 Starting authentication check...');
      
      // CRITICAL: Wait for AsyncStorage to fully initialize
      // This prevents the race condition where we check before data is written
      await new Promise(resolve => setTimeout(resolve, 500));

      console.log('📦 Retrieving token from AsyncStorage...');
      const token = await safeAsyncStorageGet('token', 5);
      
      if (!token) {
        console.log('❌ No token found - redirecting to login');
        await new Promise(resolve => setTimeout(resolve, 300));
        router.replace('/');
        return;
      }

      console.log('✅ Token found - retrieving user data...');
      const userData = await safeAsyncStorageGet('user', 5);
      
      if (userData) {
        try {
          const parsedUser = JSON.parse(userData);
          setUser(parsedUser);
          console.log('✅ User authenticated:', parsedUser.email);
        } catch (parseError) {
          console.error('⚠️ Error parsing user data:', parseError);
          // Set a default user if parsing fails
          setUser({ email: 'User' });
        }
      } else {
        console.log('⚠️ User data not found, using default');
        setUser({ email: 'User' });
      }
    } catch (error) {
      console.error('❌ Auth check error:', error);
      await new Promise(resolve => setTimeout(resolve, 300));
      router.replace('/');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      setLoading(true);
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      console.log('✅ Logged out successfully');
      await new Promise(resolve => setTimeout(resolve, 300));
      router.replace('/');
    } catch (error) {
      console.error('❌ Logout error:', error);
      alert('Error logging out');
      setLoading(false);
    }
  };

  const filteredMaterials = MATERIALS.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredServices = SERVICES.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Loader
          visible={true}
          message="Loading your dashboard..."
          size="large"
          type="inline"
          color="#2ecc71"
        />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoHeaderContainer}>
          <View style={styles.logoHeaderBox}>
            <Text style={styles.logoHeaderIcon}>🏗️</Text>
          </View>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerGreeting}>urbanico</Text>
            {user && (
              <Text style={styles.headerEmail} numberOfLines={1}>
                {user.email || 'Welcome'}
              </Text>
            )}
          </View>
        </View>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search materials, services..."
          placeholderTextColor="#bdc3c7"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery !== '' && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === 'materials' && styles.tabButtonActive,
          ]}
          onPress={() => setActiveTab('materials')}
        >
          <Text style={styles.tabIcon}>📦</Text>
          <Text style={styles.tabLabel}>Materials</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === 'services' && styles.tabButtonActive,
          ]}
          onPress={() => setActiveTab('services')}
        >
          <Text style={styles.tabIcon}>👷</Text>
          <Text style={styles.tabLabel}>Services</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === 'basket' && styles.tabButtonActive,
          ]}
          onPress={() => setActiveTab('basket')}
        >
          <Text style={styles.tabIcon}>🛒</Text>
          <Text style={styles.tabLabel}>Basket</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {activeTab === 'materials' && (
        <View style={styles.contentSection}>
          <Text style={styles.sectionTitle}>Materials</Text>
          <View style={styles.itemsGrid}>
            {filteredMaterials.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.itemCard}
              >
                <View style={styles.itemIconContainer}>
                  <Text style={styles.itemEmoji}>{item.emoji}</Text>
                </View>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>₹XXX/unit</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {activeTab === 'services' && (
        <View style={styles.contentSection}>
          <Text style={styles.sectionTitle}>Services</Text>
          <View style={styles.servicesList}>
            {filteredServices.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.serviceCard}
              >
                <View style={styles.serviceIconContainer}>
                  <Text style={styles.serviceEmoji}>{item.emoji}</Text>
                </View>
                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceName}>{item.name}</Text>
                  <Text style={styles.serviceStatus}>
                    {item.status === 'Available' ? (
                      <Text style={styles.statusAvailable}>● {item.status}</Text>
                    ) : (
                      <Text style={styles.statusComing}>{item.status}</Text>
                    )}
                  </Text>
                </View>
                <Text style={styles.serviceArrow}>→</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {activeTab === 'basket' && (
        <View style={styles.contentSection}>
          <View style={styles.emptyBasketContainer}>
            <Text style={styles.emptyBasketEmoji}>🛒</Text>
            <Text style={styles.emptyBasketText}>Your basket is empty</Text>
            <Text style={styles.emptyBasketSubtext}>
              Add materials and services to get started
            </Text>
            <TouchableOpacity
              style={styles.continueShopping}
              onPress={() => setActiveTab('materials')}
            >
              <Text style={styles.continueShoppingText}>Browse Materials</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Coming Soon Banner */}
      <View style={styles.bannerContainer}>
        <View style={styles.banner}>
          <Text style={styles.bannerEmoji}>🎯</Text>
          <View style={styles.bannerTextContainer}>
            <Text style={styles.bannerTitle}>Track & Manage</Text>
            <Text style={styles.bannerSubtext}>
              Real-time updates on your orders
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
    paddingTop: height * 0.04,
    paddingBottom: height * 0.02,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  logoHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logoHeaderBox: {
    width: RFValue(44),
    height: RFValue(44),
    backgroundColor: '#2ecc71',
    borderRadius: RFValue(10),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: width * 0.03,
  },
  logoHeaderIcon: {
    fontSize: RFValue(24),
  },
  headerTextContainer: {
    flex: 1,
  },
  headerGreeting: {
    fontSize: RFValue(16),
    fontWeight: '700',
    color: '#000000',
  },
  headerEmail: {
    fontSize: RFValue(11),
    color: '#7f8c8d',
    marginTop: 2,
  },
  logoutButton: {
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.01,
    backgroundColor: '#f5f6fa',
    borderRadius: RFValue(8),
    marginLeft: width * 0.03,
  },
  logoutText: {
    fontSize: RFValue(12),
    color: '#2ecc71',
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: width * 0.05,
    marginVertical: height * 0.02,
    paddingHorizontal: width * 0.04,
    backgroundColor: '#f5f6fa',
    borderRadius: RFValue(12),
    borderWidth: 1,
    borderColor: '#ecf0f1',
  },
  searchIcon: {
    fontSize: RFValue(18),
    marginRight: width * 0.02,
  },
  searchInput: {
    flex: 1,
    paddingVertical: height * 0.015,
    fontSize: RFValue(14),
    color: '#000000',
    fontWeight: '500',
  },
  clearIcon: {
    fontSize: RFValue(16),
    color: '#95a5a6',
    marginLeft: width * 0.02,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: width * 0.05,
    marginBottom: height * 0.02,
    gap: width * 0.02,
  },
  tabButton: {
    flex: 1,
    paddingVertical: height * 0.012,
    paddingHorizontal: width * 0.02,
    backgroundColor: '#f5f6fa',
    borderRadius: RFValue(10),
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: width * 0.01,
  },
  tabButtonActive: {
    backgroundColor: '#2ecc71',
  },
  tabIcon: {
    fontSize: RFValue(14),
  },
  tabLabel: {
    fontSize: RFValue(12),
    fontWeight: '600',
    color: '#000000',
  },
  contentSection: {
    paddingHorizontal: width * 0.05,
    paddingBottom: height * 0.02,
  },
  sectionTitle: {
    fontSize: RFValue(18),
    fontWeight: '700',
    color: '#000000',
    marginBottom: height * 0.02,
  },
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  itemCard: {
    width: (width - width * 0.1) / 2,
    paddingVertical: height * 0.02,
    paddingHorizontal: width * 0.03,
    backgroundColor: '#f5f6fa',
    borderRadius: RFValue(12),
    alignItems: 'center',
    marginBottom: height * 0.02,
    borderWidth: 1,
    borderColor: '#ecf0f1',
  },
  itemIconContainer: {
    width: RFValue(56),
    height: RFValue(56),
    backgroundColor: '#ffffff',
    borderRadius: RFValue(12),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: height * 0.01,
  },
  itemEmoji: {
    fontSize: RFValue(28),
  },
  itemName: {
    fontSize: RFValue(13),
    fontWeight: '600',
    color: '#000000',
    marginBottom: 2,
  },
  itemPrice: {
    fontSize: RFValue(11),
    color: '#2ecc71',
    fontWeight: '600',
  },
  servicesList: {
    gap: height * 0.015,
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: height * 0.018,
    paddingHorizontal: width * 0.04,
    backgroundColor: '#f5f6fa',
    borderRadius: RFValue(12),
    borderWidth: 1,
    borderColor: '#ecf0f1',
  },
  serviceIconContainer: {
    width: RFValue(48),
    height: RFValue(48),
    backgroundColor: '#ffffff',
    borderRadius: RFValue(10),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: width * 0.04,
  },
  serviceEmoji: {
    fontSize: RFValue(24),
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: RFValue(14),
    fontWeight: '700',
    color: '#000000',
  },
  serviceStatus: {
    fontSize: RFValue(11),
    color: '#7f8c8d',
    marginTop: 2,
  },
  statusAvailable: {
    color: '#2ecc71',
    fontWeight: '600',
  },
  statusComing: {
    color: '#95a5a6',
    fontWeight: '500',
  },
  serviceArrow: {
    fontSize: RFValue(16),
    color: '#2ecc71',
    fontWeight: '700',
  },
  emptyBasketContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: height * 0.08,
  },
  emptyBasketEmoji: {
    fontSize: RFValue(64),
    marginBottom: height * 0.02,
  },
  emptyBasketText: {
    fontSize: RFValue(18),
    fontWeight: '700',
    color: '#000000',
    marginBottom: height * 0.01,
  },
  emptyBasketSubtext: {
    fontSize: RFValue(13),
    color: '#7f8c8d',
    marginBottom: height * 0.04,
    textAlign: 'center',
  },
  continueShopping: {
    paddingHorizontal: width * 0.06,
    paddingVertical: height * 0.015,
    backgroundColor: '#2ecc71',
    borderRadius: RFValue(10),
  },
  continueShoppingText: {
    fontSize: RFValue(14),
    fontWeight: '700',
    color: '#ffffff',
  },
  bannerContainer: {
    paddingHorizontal: width * 0.05,
    marginVertical: height * 0.03,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.025,
    backgroundColor: '#f0fdf4',
    borderRadius: RFValue(12),
    borderWidth: 1,
    borderColor: '#2ecc71',
  },
  bannerEmoji: {
    fontSize: RFValue(28),
    marginRight: width * 0.03,
  },
  bannerTextContainer: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: RFValue(14),
    fontWeight: '700',
    color: '#000000',
  },
  bannerSubtext: {
    fontSize: RFValue(11),
    color: '#7f8c8d',
    marginTop: 2,
  },
  bottomSpacer: {
    height: height * 0.05,
  },
});