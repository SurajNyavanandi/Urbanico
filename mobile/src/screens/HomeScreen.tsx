import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { GridViewComponent, CardItem } from '@/components';
import { mockCategories } from '@/data/mockData';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const theme = useTheme();
  const [searchText, setSearchText] = useState('');

  // ========== HANDLERS ==========

  const handleCategoryPress = (categoryId: string, categoryName: string) => {
    // Navigate to CategoryGridScreen to show all items in this category
    router.push({
      pathname: '/category-grid',
      params: {
        categoryId,
        categoryName,
      },
    });
  };

  const handleViewAll = (categoryId: string, categoryName: string) => {
    // Navigate to CategoryGridScreen to show all items in this category
    router.push({
      pathname: '/category-grid',
      params: {
        categoryId,
        categoryName,
      },
    });
  };

  // ========== BANNER COMPONENT ==========
  const BannerSection = () => (
    <View style={[styles.bannerContainer, { backgroundColor: theme.backgroundElement }]}>
      <View style={styles.bannerInner}>
        <Text style={[styles.bannerText, { color: theme.text }]}>
          📢 Featured Offers
        </Text>
      </View>
    </View>
  );

  // ========== RENDER ==========

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ===== Header Section ===== */}
        <View style={styles.headerSection}>
          {/* Location Dropdown */}
          <TouchableOpacity style={styles.locationButton}>
            <Text style={[styles.locationText, { color: theme.text }]}>
              📍 Home
            </Text>
          </TouchableOpacity>

          {/* Search Bar */}
          <View
            style={[
              styles.searchBar,
              { backgroundColor: theme.backgroundElement },
            ]}
          >
            <TextInput
              placeholder="search"
              placeholderTextColor={theme.textSecondary}
              value={searchText}
              onChangeText={setSearchText}
              style={[styles.searchInput, { color: theme.text }]}
            />
            <TouchableOpacity>
              <Text style={styles.searchIcon}>🔍</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ===== Materials Section ===== */}
        <GridViewComponent
          title={mockCategories[0].name}
          items={mockCategories[0].items}
          variant="horizontal"
          showViewAll={true}
          onItemPress={(item: CardItem) => 
            handleCategoryPress(mockCategories[0].id, mockCategories[0].name)
          }
          onViewAll={() => 
            handleViewAll(mockCategories[0].id, mockCategories[0].name)
          }
          containerStyle={styles.categoryContainer}
        />

        {/* ===== Banner/Ad Section ===== */}
        <BannerSection />

        {/* ===== Services Section ===== */}
        <GridViewComponent
          title={mockCategories[1].name}
          items={mockCategories[1].items}
          variant="horizontal"
          showViewAll={true}
          onItemPress={(item: CardItem) => 
            handleCategoryPress(mockCategories[1].id, mockCategories[1].name)
          }
          onViewAll={() => 
            handleViewAll(mockCategories[1].id, mockCategories[1].name)
          }
          containerStyle={styles.categoryContainer}
        />

        {/* Spacing at bottom */}
        <View style={{ height: Spacing.four }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerSection: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.two,
    gap: Spacing.two,
  },
  locationButton: {
    alignSelf: 'flex-start',
  },
  locationText: {
    fontSize: 16,
    fontWeight: '500',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    paddingHorizontal: Spacing.three,
    height: 45,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  searchIcon: {
    fontSize: 18,
  },
  categoryContainer: {
    marginBottom: Spacing.three,
  },
  bannerContainer: {
    marginHorizontal: Spacing.three,
    marginVertical: Spacing.three,
    borderRadius: 12,
    minHeight: 140,
    overflow: 'hidden',
  },
  bannerInner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
  },
  bannerText: {
    fontSize: 18,
    fontWeight: '600',
  },
});