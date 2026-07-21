import React, { useMemo } from 'react';
import {
  ScrollView,
  View,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { GridViewComponent, CardItem } from '@/components';
import { HeaderComponent } from '@/components/HeaderComponent';
import { mockCategories } from '@/data/mockData';

export default function CategoryGridScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const theme = useTheme();
  
  const categoryId = params.categoryId as string;
  const categoryName = params.categoryName as string;

  // Get items for this category from mock data
  const categoryItems = useMemo(() => {
    const category = mockCategories.find((cat) => cat.id === categoryId);
    return category?.items || [];
  }, [categoryId]);

  // ========== HANDLERS ==========

  const handleCardPress = (item: CardItem) => {
    // ✅ NOTE: itemId is being passed correctly here
    // Navigate to ProductListingScreen with item name for filtering
    router.push({
      pathname: '/product-listing',
      params: {
        categoryId,
        categoryName: item.title,
        itemId: item.id,  // ✅ This passes the specific item ID (e.g., 'materials-sand')
      },
    });
  };

  const handleBackPress = () => {
    router.back();
  };

  // ========== RENDER ==========

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
    >
      {/* ===== Header ===== */}
      <HeaderComponent
        title={categoryName}
        onBackPress={handleBackPress}
      />

      {/* ===== Grid Content ===== */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <GridViewComponent
          title=""
          items={categoryItems}
          variant="grid"
          onItemPress={handleCardPress}
          showViewAll={false}
          containerStyle={styles.gridContainer}
        />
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
    paddingTop: Spacing.three,
    paddingBottom: Spacing.three,
  },
  gridContainer: {
    marginBottom: 0,
  },
});