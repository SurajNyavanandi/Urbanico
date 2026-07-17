import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  FlatList,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { ProductListingCard } from '@/components/ProductListingCard';
import { ProductVariantModal } from '@/components/ProductVariantModal';
import { Product, Variant } from '@/components/Common/types';
import { getProductsByCategory } from '@/data/mockData';

const { width } = Dimensions.get('window');

const RFValue = (fontSize: number) => {
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * Dimensions.get('window').height) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};

export default function ProductListingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const theme = useTheme();

  // Safely extract categoryId and categoryName, handling both string and array returns
  const categoryIdParam = params.categoryId;
  const categoryId = Array.isArray(categoryIdParam) 
    ? categoryIdParam[0] 
    : categoryIdParam || '';

  const categoryNameParam = params.categoryName;
  const categoryName = Array.isArray(categoryNameParam) 
    ? categoryNameParam[0] 
    : categoryNameParam || '';

  const [searchText, setSearchText] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Get products for this category
  const allProducts = useMemo(() => {
    console.log('📦 Loading products for category:', categoryId);
    return getProductsByCategory(categoryId);
  }, [categoryId]);

  // Filter products based on search text
  const filteredProducts = useMemo(() => {
    if (!searchText.trim()) {
      return allProducts;
    }
    const query = searchText.toLowerCase();
    return allProducts.filter(
      (product) =>
        product.title.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query)
    );
  }, [allProducts, searchText]);

  // ========== HANDLERS ==========

  const handleProductPress = (product: Product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  const handleVariantSelect = (variant: Variant) => {
    // Navigate to product detail with selected variant
    if (selectedProduct) {
      router.push({
        pathname: '/product-detail',
        params: {
          productId: selectedProduct.id,
          productTitle: selectedProduct.title,
          productImage: selectedProduct.imageUrl,
          categoryId: categoryId,
          variantId: variant.id,
          variantName: variant.name,
          variantPrice: variant.price.toString(),
          variantUnit: variant.unit || '',
        },
      });
    }
  };

  const handleBackPress = () => {
    router.back();
  };

  // ========== RENDER ==========

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
    >
      {/* ===== Header Section with Search ===== */}
      <View
        style={[
          styles.headerSection,
          { borderBottomColor: theme.backgroundElement },
        ]}
      >
        {/* Back Button + Title */}
        <View style={styles.titleRow}>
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
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.searchIcon}>🔍</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ===== Products List ===== */}
      {filteredProducts.length > 0 ? (
        <FlatList
          data={filteredProducts}
          renderItem={({ item }) => (
            <View style={styles.productWrapper}>
              <ProductListingCard
                product={item}
                onPress={handleProductPress}
              />
            </View>
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          scrollEnabled={true}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
            {searchText 
              ? `No products found for "${searchText}"`
              : 'No products available for this category'}
          </Text>
        </View>
      )}

      {/* ===== Product Variant Modal ===== */}
      <ProductVariantModal
        visible={modalVisible}
        product={selectedProduct}
        onClose={() => setModalVisible(false)}
        onSelectVariant={handleVariantSelect}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  headerSection: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.two,
    borderBottomWidth: 1,
    gap: Spacing.two,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButtonContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    fontSize: RFValue(24),
    fontWeight: '700',
  },
  headerTitle: {
    fontSize: RFValue(18),
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    paddingHorizontal: Spacing.three,
    height: 45,
    marginBottom: Spacing.one,
  },
  searchInput: {
    flex: 1,
    fontSize: RFValue(14),
  },
  searchIcon: {
    fontSize: RFValue(18),
  },
  listContent: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.three,
    gap: 0,
  },
  productWrapper: {
    width: '100%',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
  },
  emptyText: {
    fontSize: RFValue(14),
    fontWeight: '500',
    textAlign: 'center',
  },
});