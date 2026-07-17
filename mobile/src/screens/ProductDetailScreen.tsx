import React, { useState, useMemo } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { getProductById } from '@/data/mockData';

const { width } = Dimensions.get('window');

const RFValue = (fontSize: number) => {
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * Dimensions.get('window').height) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};

export default function ProductDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const theme = useTheme();

  // Safely extract params, handling both string and array returns
  const productIdParam = params.productId;
  const productId = Array.isArray(productIdParam) ? productIdParam[0] : productIdParam || '';

  const variantIdParam = params.variantId;
  const variantId = Array.isArray(variantIdParam) ? variantIdParam[0] : variantIdParam || '';

  const variantNameParam = params.variantName;
  const variantName = Array.isArray(variantNameParam) ? variantNameParam[0] : variantNameParam || '';

  const variantPriceParam = params.variantPrice;
  const variantPrice = parseInt(
    Array.isArray(variantPriceParam) ? variantPriceParam[0] : variantPriceParam || '0'
  ) || 0;

  const variantUnitParam = params.variantUnit;
  const variantUnit = Array.isArray(variantUnitParam) ? variantUnitParam[0] : variantUnitParam || '';

  const categoryIdParam = params.categoryId;
  const categoryId = Array.isArray(categoryIdParam) ? categoryIdParam[0] : categoryIdParam || '';

  const [quantity, setQuantity] = useState(1);

  // Get product data
  const product = useMemo(() => {
    console.log('📦 Loading product:', productId);
    return getProductById(productId);
  }, [productId]);

  // Get selected variant details
  const selectedVariant = useMemo(() => {
    if (!product) return null;
    return product.variants.find((v) => v.id === variantId) || product.variants[0];
  }, [product, variantId]);

  // ========== HANDLERS ==========

  const handleBackPress = () => {
    router.back();
  };

  const handleIncreaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    // TODO: Add to cart logic
    alert(`Added ${quantity}x ${variantName} to cart`);
  };

  if (!product || !selectedVariant) {
    return (
      <SafeAreaView
        style={[styles.safeArea, { backgroundColor: theme.background }]}
      >
        <View style={styles.errorContainer}>
          <Text style={{ color: theme.text }}>Product not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Check if imageUrl is an emoji
  const isEmoji = product.imageUrl && product.imageUrl.length <= 20;

  // Calculate total price
  const totalPrice = selectedVariant.price * quantity;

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
          numberOfLines={1}
          style={[styles.headerTitle, { color: theme.text }]}
        >
          {product.title}
        </Text>

        <View style={{ width: 40 }} />
      </View>

      {/* ===== Content ===== */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ===== Product Image/Icon Section ===== */}
        <View style={styles.imageSection}>
          {isEmoji ? (
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: theme.backgroundElement },
              ]}
            >
              <Text style={styles.emoji}>{product.imageUrl}</Text>
            </View>
          ) : (
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: theme.backgroundElement },
              ]}
            >
              <Text style={styles.placeholderText}>No image available</Text>
            </View>
          )}
        </View>

        {/* ===== Details Section ===== */}
        <View style={[styles.detailsSection, { backgroundColor: theme.background }]}>
          {/* Product Title */}
          <Text style={[styles.title, { color: theme.text }]}>
            {product.title}
          </Text>

          {/* Variant Name */}
          <Text style={[styles.variantTitle, { color: theme.textSecondary }]}>
            {variantName}
            {variantUnit && ` (${variantUnit})`}
          </Text>

          {/* Price */}
          <View style={styles.priceSection}>
            <Text style={[styles.price, { color: theme.text }]}>
              ₹{selectedVariant.price.toLocaleString('en-IN')}
            </Text>
            <Text style={[styles.priceLabel, { color: theme.textSecondary }]}>
              per {variantUnit || 'unit'}
            </Text>
          </View>

          {/* Description */}
          {product.description && (
            <View style={styles.sectionContainer}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Description
              </Text>
              <Text
                style={[styles.sectionContent, { color: theme.textSecondary }]}
              >
                {product.description}
              </Text>
            </View>
          )}

          {/* Stock Status */}
          <View style={styles.sectionContainer}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Stock Status
            </Text>
            <Text
              style={[styles.sectionContent, { color: theme.textSecondary }]}
            >
              {product.badge || 'In Stock'}
            </Text>
          </View>

          {/* Additional Info */}
          <View style={styles.sectionContainer}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Variant Options
            </Text>
            <TouchableOpacity
              onPress={handleBackPress}
              activeOpacity={0.7}
            >
              <Text style={[styles.changeVariantLink, { color: '#0B7FE8' }]}>
                Change variant or quantity →
              </Text>
            </TouchableOpacity>
          </View>

          {/* Quantity Selector */}
          <View style={styles.quantitySection}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Quantity
            </Text>
            <View
              style={[
                styles.quantityControl,
                { backgroundColor: theme.backgroundElement },
              ]}
            >
              <TouchableOpacity
                onPress={handleDecreaseQuantity}
                style={styles.quantityButton}
                disabled={quantity === 1}
              >
                <Text
                  style={[
                    styles.quantityButtonText,
                    { color: quantity === 1 ? theme.textSecondary : theme.text },
                  ]}
                >
                  −
                </Text>
              </TouchableOpacity>

              <Text style={[styles.quantityValue, { color: theme.text }]}>
                {quantity}
              </Text>

              <TouchableOpacity
                onPress={handleIncreaseQuantity}
                style={styles.quantityButton}
              >
                <Text style={[styles.quantityButtonText, { color: theme.text }]}>
                  +
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: Spacing.four }} />
      </ScrollView>

      {/* ===== Sticky Bottom Button ===== */}
      <View
        style={[
          styles.bottomButtonContainer,
          { backgroundColor: theme.background, borderTopColor: theme.backgroundElement },
        ]}
      >
        <TouchableOpacity
          style={[styles.addToCartButton, { backgroundColor: '#0B7FE8' }]}
          onPress={handleAddToCart}
        >
          <Text style={styles.addToCartButtonText}>
            Add Item | ₹{totalPrice.toLocaleString('en-IN')}
          </Text>
        </TouchableOpacity>
      </View>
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
    fontSize: RFValue(24),
    fontWeight: '700',
  },
  headerTitle: {
    fontSize: RFValue(16),
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
  },
  scrollContent: {
    flexGrow: 1,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageSection: {
    width: '100%',
    height: 280,
    overflow: 'hidden',
  },
  iconContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: RFValue(80),
  },
  placeholderText: {
    fontSize: RFValue(14),
    color: '#999',
  },
  detailsSection: {
    padding: Spacing.three,
  },
  title: {
    fontSize: RFValue(24),
    fontWeight: '700',
    marginBottom: Spacing.one,
  },
  variantTitle: {
    fontSize: RFValue(14),
    fontWeight: '500',
    marginBottom: Spacing.three,
  },
  priceSection: {
    marginBottom: Spacing.four,
    paddingBottom: Spacing.three,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  price: {
    fontSize: RFValue(28),
    fontWeight: '700',
    marginBottom: Spacing.half,
  },
  priceLabel: {
    fontSize: RFValue(12),
    fontWeight: '500',
  },
  sectionContainer: {
    marginBottom: Spacing.three,
  },
  sectionTitle: {
    fontSize: RFValue(14),
    fontWeight: '700',
    marginBottom: Spacing.one,
  },
  sectionContent: {
    fontSize: RFValue(13),
    lineHeight: 18,
  },
  changeVariantLink: {
    fontSize: RFValue(13),
    fontWeight: '600',
  },
  quantitySection: {
    marginTop: Spacing.two,
    marginBottom: Spacing.three,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingHorizontal: Spacing.three,
    height: 44,
    gap: Spacing.two,
  },
  quantityButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontSize: RFValue(20),
    fontWeight: '600',
  },
  quantityValue: {
    fontSize: RFValue(16),
    fontWeight: '600',
    minWidth: 30,
    textAlign: 'center',
  },
  bottomButtonContainer: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderTopWidth: 1,
  },
  addToCartButton: {
    paddingVertical: Spacing.two,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 48,
  },
  addToCartButtonText: {
    fontSize: RFValue(16),
    fontWeight: '700',
    color: '#ffffff',
  },
});