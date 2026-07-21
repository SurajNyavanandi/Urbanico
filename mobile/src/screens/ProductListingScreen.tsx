import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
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
import { getProductsByCategory, getProductsByItem } from '@/data/mockData';
import { Product, Variant } from '@/components/Common/types';
import { RFValue } from '@/utils/RFValue';

const { width } = Dimensions.get('window');

export default function ProductListingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const theme = useTheme();

  const categoryId = (params.categoryId as string) || '';
  const categoryName = (params.categoryName as string) || 'Products';
  const itemId = (params.itemId as string) || '';
  const [searchText, setSearchText] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [variantModalVisible, setVariantModalVisible] = useState(false);

  // Get products based on itemId or categoryId
  const allProducts = useMemo(() => {
    console.log('📦 Loading products...');
    console.log('   itemId:', itemId);
    console.log('   categoryId:', categoryId);
    
    let products: Product[];
    
    if (itemId) {
      console.log('📦 Using itemId filter');
      products = getProductsByItem(itemId);
    } else {
      console.log('📦 Using categoryId filter');
      products = getProductsByCategory(categoryId);
    }
    
    console.log('📦 Found products:', products.length);
    return products;
  }, [itemId, categoryId]);

  // Filter products based on search text
  const filteredProducts = useMemo(() => {
    if (!searchText.trim()) return allProducts;
    
    const search = searchText.toLowerCase().trim();
    return allProducts.filter(product =>
      product.title.toLowerCase().includes(search) ||
      product.description?.toLowerCase().includes(search)
    );
  }, [allProducts, searchText]);

  // ========== HANDLERS ==========

  const handleBackPress = () => {
    router.back();
  };

  const handleProductPress = (product: Product) => {
    console.log('🎯 Product pressed:', product.title);
    setSelectedProduct(product);
    setVariantModalVisible(true);
  };

  const handleVariantSelect = (variant: Variant) => {
    if (!selectedProduct) return;

    console.log('✅ Variant selected:', variant.name);

    // Navigate to product detail screen with variant info
    router.push({
      pathname: '/product-details',
      params: {
        productId: selectedProduct.id,
        variantId: variant.id,
        variantName: variant.name,
        variantPrice: variant.price.toString(),
        variantUnit: variant.unit || '',
        categoryId,
      },
    });
  };

  const handleCloseModal = () => {
    setVariantModalVisible(false);
    setSelectedProduct(null);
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
          { backgroundColor: theme.backgroundElement },
        ]}
      >
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Search products..."
          placeholderTextColor={theme.textSecondary}
          value={searchText}
          onChangeText={setSearchText}
        />
        <Text style={styles.searchIcon}>🔍</Text>
      </View>

      {/* ===== Products List ===== */}
      {filteredProducts.length > 0 ? (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductListingCard
              product={item}
              onPress={handleProductPress}
              containerStyle={styles.productCardWrapper}
            />
          )}
          scrollEnabled={true}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          scrollEventThrottle={16}
          style={styles.flatList}
          nestedScrollEnabled={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
            No products found
          </Text>
        </View>
      )}

      {/* ===== Variant Modal ===== */}
      <ProductVariantModal
        visible={variantModalVisible}
        product={selectedProduct}
        onClose={handleCloseModal}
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
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.three,
    marginVertical: Spacing.two,
    borderRadius: 25,
    paddingHorizontal: Spacing.three,
    height: 45,
  },
  searchInput: {
    flex: 1,
    fontSize: RFValue(14),
    fontWeight: '500',
  },
  searchIcon: {
    fontSize: 18,
    marginLeft: Spacing.one,
  },
  flatList: {
    flex: 1,
    width: '100%',
  },
  listContent: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.half,
    paddingBottom: Spacing.four,
    gap: Spacing.two,
    flexGrow: 1,
  },
  productCardWrapper: {
    width: '100%',
    maxWidth: '100%',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: RFValue(14),
    fontWeight: '500',
  },
});