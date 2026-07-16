import React, { useEffect, useState, useContext, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  TextInput,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AuthContext } from '../context/AuthContext';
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

const BANNERS = [
  { id: '1', emoji: '🚀', title: 'Deliver', subtitle: 'Fast & Safe', color: '#1a5c3a' },
  { id: '2', emoji: '🎯', title: 'Track', subtitle: 'Real-time updates', color: '#2c5f4f' },
  { id: '3', emoji: '⚡', title: 'Premium', subtitle: 'Quality materials', color: '#1a5c3a' },
];

const SERVICES = [
  { id: '1', name: 'Mason', emoji: '👷' },
  { id: '2', name: 'Fabricator', emoji: '🔨' },
  { id: '3', name: 'Painter', emoji: '🎨' },
];

const MATERIAL_CARD_WIDTH = (width - width * 0.1 - 8) / 3; // 3 cards + small gap

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [materialIndex, setMaterialIndex] = useState(0);
  const [bannerIndex, setBannerIndex] = useState(0);
  
  const router = useRouter();
  const materialScrollRef = useRef<FlatList>(null);
  const bannerScrollRef = useRef<FlatList>(null);

  const authContext = useContext(AuthContext);
  if (!authContext) throw new Error('AuthContext not provided');
  const { user, token, loading, logout } = authContext;

  useEffect(() => {
    if (!loading && !token) {
      console.log('❌ No token found - redirecting to login');
      router.replace('/');
    }
  }, [token, loading]);

  const handleLogout = async () => {
    try {
      await logout();
      console.log('✅ Logged out successfully');
      router.replace('/');
    } catch (error) {
      console.error('❌ Logout error:', error);
      alert('Error logging out');
    }
  };

  const handleMaterialScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffsetX / (MATERIAL_CARD_WIDTH + 4));
    setMaterialIndex(currentIndex);
  };

  const handleBannerScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const bannerWidth = width - width * 0.1;
    const currentIndex = Math.round(contentOffsetX / bannerWidth);
    setBannerIndex(currentIndex);
  };

  const renderMaterialCard = ({ item }: { item: typeof MATERIALS[0] }) => (
    <TouchableOpacity style={styles.materialCard}>
      <View style={styles.materialImageContainer}>
        <Text style={styles.materialEmoji}>{item.emoji}</Text>
      </View>
      <Text style={styles.materialName}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderBannerCard = ({ item }: { item: typeof BANNERS[0] }) => (
    <TouchableOpacity style={[styles.bannerCard, { backgroundColor: item.color }]}>
      <View style={styles.bannerContent}>
        <Text style={styles.bannerEmoji}>{item.emoji}</Text>
        <View style={styles.bannerText}>
          <Text style={styles.bannerTitle}>{item.title}</Text>
          <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
        </View>
      </View>
    </TouchableOpacity>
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

  if (!token) {
    return null;
  }

  return (
    <View style={styles.mainContainer}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.locationButton}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.locationText}>Home</Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="search"
            placeholderTextColor="#95a5a6"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.searchButton}>
            <Text style={styles.searchIcon}>🔍</Text>
          </TouchableOpacity>
        </View>

        {/* Materials Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Materials</Text>
          <TouchableOpacity>
            <Text style={styles.sectionArrow}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Materials Carousel - 3 cards visible */}
        <View style={styles.carouselContainer}>
          <FlatList
            ref={materialScrollRef}
            data={MATERIALS}
            renderItem={renderMaterialCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
            onScroll={handleMaterialScroll}
            contentContainerStyle={styles.materialsList}
          />
        </View>

        {/* Carousel Dots */}
        <View style={styles.dotsContainer}>
          {MATERIALS.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === materialIndex && styles.activeDot,
              ]}
            />
          ))}
        </View>

        {/* Banner Section */}
        <View style={styles.bannerSectionContainer}>
          <FlatList
            ref={bannerScrollRef}
            data={BANNERS}
            renderItem={renderBannerCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={width - width * 0.1}
            decelerationRate="fast"
            scrollEventThrottle={16}
            onScroll={handleBannerScroll}
            contentContainerStyle={styles.bannersList}
          />
        </View>

        {/* Banner Dots */}
        <View style={styles.bannerDotsContainer}>
          {BANNERS.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === bannerIndex && styles.activeDot,
              ]}
            />
          ))}
        </View>

        {/* Services Section */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Services</Text>
            <Text style={styles.comingSoon}>(Coming Soon)</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.sectionArrow}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Services Grid */}
        <View style={styles.servicesGrid}>
          {SERVICES.map((service) => (
            <TouchableOpacity key={service.id} style={styles.serviceCard}>
              <View style={styles.serviceIconContainer}>
                <Text style={styles.serviceEmoji}>{service.emoji}</Text>
              </View>
              <Text style={styles.serviceName}>{service.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={[styles.navLabel, styles.navLabelActive]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🛒</Text>
          <Text style={styles.navLabel}>Basket</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>❤️</Text>
          <Text style={styles.navLabel}>Favorites</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={handleLogout}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollView: {
    flex: 1,
    paddingBottom: height * 0.1,
  },
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Header
  header: {
    paddingHorizontal: width * 0.05,
    paddingTop: height * 0.02,
    paddingBottom: height * 0.02,
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: width * 0.02,
  },
  locationIcon: {
    fontSize: RFValue(18),
  },
  locationText: {
    fontSize: RFValue(16),
    fontWeight: '600',
    color: '#000000',
  },
  dropdownArrow: {
    fontSize: RFValue(10),
    color: '#000000',
  },

  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: width * 0.05,
    marginVertical: height * 0.02,
    backgroundColor: '#e8f0f7',
    borderRadius: RFValue(25),
    paddingHorizontal: width * 0.04,
  },
  searchInput: {
    flex: 1,
    paddingVertical: height * 0.015,
    fontSize: RFValue(14),
    color: '#000000',
  },
  searchButton: {
    padding: width * 0.02,
  },
  searchIcon: {
    fontSize: RFValue(18),
  },

  // Section Header
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: width * 0.05,
    marginTop: height * 0.03,
    marginBottom: height * 0.015,
  },
  sectionTitle: {
    fontSize: RFValue(18),
    fontWeight: '700',
    color: '#000000',
  },
  comingSoon: {
    fontSize: RFValue(11),
    color: '#7f8c8d',
    fontWeight: '500',
    marginTop: 2,
  },
  sectionArrow: {
    fontSize: RFValue(18),
    color: '#000000',
    fontWeight: '700',
  },

  // Materials Carousel
  carouselContainer: {
    height: MATERIAL_CARD_WIDTH + height * 0.03,
    marginBottom: height * 0.01,
  },
  materialsList: {
    paddingHorizontal: width * 0.05,
    gap: 4,
  },
  materialCard: {
    width: MATERIAL_CARD_WIDTH,
    paddingVertical: height * 0.015,
    paddingHorizontal: width * 0.02,
    backgroundColor: '#f9f9f9',
    borderRadius: RFValue(12),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e8e8e8',
  },
  materialImageContainer: {
    width: MATERIAL_CARD_WIDTH * 0.6,
    height: MATERIAL_CARD_WIDTH * 0.6,
    backgroundColor: '#ffffff',
    borderRadius: RFValue(8),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: height * 0.008,
  },
  materialEmoji: {
    fontSize: RFValue(28),
  },
  materialName: {
    fontSize: RFValue(12),
    fontWeight: '600',
    color: '#000000',
  },

  // Dots
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: width * 0.015,
    marginBottom: height * 0.02,
  },
  bannerDotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: width * 0.015,
    marginBottom: height * 0.02,
  },
  dot: {
    width: RFValue(6),
    height: RFValue(6),
    borderRadius: RFValue(3),
    backgroundColor: '#d0d0d0',
  },
  activeDot: {
    backgroundColor: '#000000',
    width: RFValue(8),
    height: RFValue(8),
    borderRadius: RFValue(4),
  },

  // Banner
  bannerSectionContainer: {
    height: width * 0.4,
    marginBottom: height * 0.015,
  },
  bannersList: {
    paddingHorizontal: width * 0.05,
    gap: width * 0.03,
  },
  bannerCard: {
    width: width - width * 0.1,
    backgroundColor: '#1a5c3a',
    borderRadius: RFValue(12),
    padding: width * 0.04,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  bannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: width * 0.03,
  },
  bannerEmoji: {
    fontSize: RFValue(40),
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: RFValue(16),
    fontWeight: '700',
    color: '#ffd700',
  },
  bannerSubtitle: {
    fontSize: RFValue(11),
    color: '#ffffff',
    marginTop: 3,
  },

  // Services
  servicesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: width * 0.03,
    marginBottom: height * 0.02,
  },
  serviceCard: {
    width: (width - width * 0.08) / 3,
    paddingVertical: height * 0.015,
    paddingHorizontal: width * 0.015,
    backgroundColor: '#f9f9f9',
    borderRadius: RFValue(10),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ecf0f1',
  },
  serviceIconContainer: {
    width: RFValue(50),
    height: RFValue(50),
    backgroundColor: '#ffffff',
    borderRadius: RFValue(10),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: height * 0.008,
    borderWidth: 1,
    borderColor: '#ecf0f1',
  },
  serviceEmoji: {
    fontSize: RFValue(24),
  },
  serviceName: {
    fontSize: RFValue(11),
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
  },

  // Bottom Navigation
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: height * 0.08,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    height: '100%',
  },
  navIcon: {
    fontSize: RFValue(18),
    marginBottom: height * 0.005,
  },
  navLabel: {
    fontSize: RFValue(9),
    color: '#95a5a6',
    fontWeight: '500',
  },
  navLabelActive: {
    color: '#2ecc71',
    fontWeight: '700',
  },

  // Spacing
  bottomSpacing: {
    height: height * 0.08,
  },
});