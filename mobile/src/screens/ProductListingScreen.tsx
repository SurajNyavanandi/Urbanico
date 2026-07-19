import React, { useMemo, useState } from 'react';
import {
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
import { HeaderComponent } from '@/components/HeaderComponent';
import { Product, Variant } from '@/components/Common/types';
import { getProductsByCategory } from '@/data/mockData';
import { RFValue } from '@/utils/RFValue';

const { width } = Dimensions.get('window');

export default function ProductListingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const theme = useTheme();

  // Extract params - categoryId is the main category (materials/services)
  // categoryName is now the item name (e.g., "Sand", "Stone", "Mason")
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

  // Get all products for this category, then filter by item name
  const allProducts = useMemo(() => {
    console.log('📦 Loading products for category:', categoryId);
    const products = getProductsByCategory(categoryId);
    
    // Filter products by the item name (categoryName)
    if (categoryName) {
      const filteredByItem = products.filter(product =>
        product.title.toLowerCase().includes(categoryName.toLowerCase())
      );
      console.log(`Filtered ${filteredByItem.length} products matching "${categoryName}"`);
      return filteredByItem;
    }
    
    return products;
  }, [categoryId, categoryName]);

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
        pathname: '/product-details',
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
      {/* ===== Header ===== */}
      <HeaderComponent
        title={categoryName}
        onBackPress={handleBackPress}
      />

      {/* ===== Search Bar ===== */}
      <View
        style={[
          styles.searchContainer,
          { backgroundColor: theme.background },
        ]}
      >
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
  searchContainer: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.two,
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