import React, { useMemo } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { GridViewComponent, CardItem } from '@/components';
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
    router.push({
      pathname: '/item-detail',
      params: {
        itemId: item.id,
        itemTitle: item.title,
        imageUrl: item.imageUrl,
        categoryId,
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
      {/* ===== Header with Back Button ===== */}
      <View
        style={[
          styles.header,
          { borderBottomColor: theme.backgroundElement },
        ]}
      >
        <TouchableOpacity 
          onPress={handleBackPress} 
          style={styles.backButtonContainer}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={[styles.backButton, { color: theme.text }]}>←</Text>
        </TouchableOpacity>

        <Text 
          style={[styles.headerTitle, { color: theme.text }]}
          numberOfLines={1}
        >
          {categoryName}
        </Text>

        <View style={{ width: 40 }} />
      </View>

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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderBottomWidth: 1,
  },
  backButtonContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    fontSize: 24,
    fontWeight: '700',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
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