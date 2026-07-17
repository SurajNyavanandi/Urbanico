import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Dimensions,
} from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { Product } from '@/components/Common/types';

const { width } = Dimensions.get('window');

const RFValue = (fontSize: number) => {
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * (Dimensions.get('window').height)) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};

interface ProductListingCardProps {
  product: Product;
  onPress: (product: Product) => void;
  containerStyle?: ViewStyle;
}

export const ProductListingCard = React.memo(
  ({ product, onPress, containerStyle }: ProductListingCardProps) => {
    const theme = useTheme();

    // Get the price range from variants
    const getPriceRange = () => {
      if (product.variants.length === 0) return 'N/A';
      const prices = product.variants.map(v => v.price).sort((a, b) => a - b);
      const minPrice = prices[0];
      const maxPrice = prices[prices.length - 1];
      
      if (minPrice === maxPrice) {
        return `₹${minPrice}`;
      }
      return `₹${minPrice} - ₹${maxPrice}`;
    };

    // Check if imageUrl is an emoji
    const isEmoji = product.imageUrl && product.imageUrl.length <= 20;

    return (
      <TouchableOpacity
        onPress={() => onPress(product)}
        activeOpacity={0.7}
        style={[styles.container, containerStyle]}
      >
        <View
          style={[
            styles.cardContainer,
            { backgroundColor: theme.backgroundElement },
          ]}
        >
          {/* Product Image/Emoji Section */}
          <View style={styles.imageSection}>
            {isEmoji ? (
              <Text style={styles.emoji}>{product.imageUrl}</Text>
            ) : (
              <View style={styles.imagePlaceholder}>
                <Text style={{ color: '#999' }}>Image</Text>
              </View>
            )}

            {/* Badge */}
            {product.badge && (
              <View style={[styles.badge, { backgroundColor: '#FFC107' }]}>
                <Text style={styles.badgeText}>{product.badge}</Text>
              </View>
            )}
          </View>

          {/* Content Section */}
          <View style={styles.contentSection}>
            {/* Product Title */}
            <Text
              numberOfLines={2}
              style={[styles.title, { color: theme.text }]}
            >
              {product.title}
            </Text>

            {/* Product Description */}
            {product.description && (
              <Text
                numberOfLines={1}
                style={[styles.description, { color: theme.textSecondary }]}
              >
                {product.description}
              </Text>
            )}

            {/* Price Range */}
            <Text
              style={[styles.priceRange, { color: theme.textSecondary }]}
            >
              Starting from {getPriceRange()}
            </Text>
          </View>

          {/* Action Button */}
          <View style={styles.actionSection}>
            <TouchableOpacity
              style={[styles.addButton, { backgroundColor: '#FFC107' }]}
              onPress={() => onPress(product)}
              activeOpacity={0.8}
            >
              <Text style={styles.addButtonText}>Add to Cart</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  }
);

ProductListingCard.displayName = 'ProductListingCard';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: Spacing.two,
  },
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    overflow: 'hidden',
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.two,
    gap: Spacing.two,
    minHeight: 120,
  },
  imageSection: {
    width: 100,
    height: 100,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    flexShrink: 0,
  },
  emoji: {
    fontSize: 48,
  },
  imagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    minHeight: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#000',
  },
  contentSection: {
    flex: 1,
    justifyContent: 'center',
    gap: Spacing.half,
  },
  title: {
    fontSize: RFValue(14),
    fontWeight: '700',
    lineHeight: 18,
  },
  description: {
    fontSize: RFValue(12),
    fontWeight: '500',
    lineHeight: 16,
  },
  priceRange: {
    fontSize: RFValue(12),
    fontWeight: '600',
    marginTop: Spacing.half,
  },
  actionSection: {
    justifyContent: 'flex-end',
    height: '100%',
  },
  addButton: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 36,
  },
  addButtonText: {
    fontSize: RFValue(11),
    fontWeight: '700',
    color: '#000',
    textAlign: 'center',
  },
});