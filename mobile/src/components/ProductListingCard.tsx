import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Dimensions,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { Product } from '@/components/Common/types';
import { RFValue } from '@/utils/RFValue';

const { width } = Dimensions.get('window');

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
      return `From ₹${minPrice} - ₹${maxPrice}`;
    };

    // Check if imageUrl is an emoji or image
    const isEmoji = typeof product.imageUrl === 'string' && product.imageUrl.length <= 20;
    const isImage = typeof product.imageUrl !== 'string';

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
          {/* Product Image/Emoji Section - LEFT */}
          <View style={styles.imageSection}>
            {isEmoji ? (
              <View style={styles.emojiContainer}>
                <Text style={styles.emoji}>{product.imageUrl as string}</Text>
              </View>
            ) : isImage ? (
              <Image
                source={product.imageUrl as ImageSourcePropType}
                style={styles.productImage}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Text style={{ color: '#999' }}>Image</Text>
              </View>
            )}

            {/* Badge positioned on image */}
            {product.badge && (
              <View style={[styles.badge, { backgroundColor: '#FFC107' }]}>
                <Text style={styles.badgeText}>{product.badge}</Text>
              </View>
            )}
          </View>

          {/* Content Section - MIDDLE */}
          <View style={styles.contentSection}>
            {/* Product Title */}
            <Text
              numberOfLines={1}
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

            {/* Price Display */}
            <Text
              numberOfLines={1}
              style={[styles.priceRange, { color: theme.textSecondary }]}
            >
              {getPriceRange()}
            </Text>
          </View>

          {/* Action Button - RIGHT */}
          <View style={styles.actionSection}>
            <TouchableOpacity
              style={[styles.viewButton, { backgroundColor: '#0B7FE8' }]}
              onPress={() => onPress(product)}
              activeOpacity={0.8}
            >
              <Text style={styles.viewButtonText}>View</Text>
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
    marginBottom: 0,
    maxWidth: '100%',
  },
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    overflow: 'hidden',
    paddingHorizontal: Spacing.one,
    paddingVertical: Spacing.half,
    gap: Spacing.one,
    minHeight: 90,
    maxHeight: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  imageSection: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    flexShrink: 0,
    overflow: 'hidden',
  },
  emojiContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 35,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    paddingVertical: 2,
    paddingHorizontal: 5,
    borderRadius: 3,
    minHeight: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: RFValue(9),
    fontWeight: '700',
    color: '#000',
  },
  contentSection: {
    flex: 1,
    justifyContent: 'center',
    gap: Spacing.half,
    paddingRight: Spacing.half,
  },
  title: {
    fontSize: RFValue(13),
    fontWeight: '700',
    lineHeight: 16,
  },
  description: {
    fontSize: RFValue(11),
    fontWeight: '500',
    lineHeight: 14,
  },
  priceRange: {
    fontSize: RFValue(10),
    fontWeight: '600',
    marginTop: 2,
  },
  actionSection: {
    justifyContent: 'flex-end',
    height: '100%',
    paddingVertical: Spacing.half,
    flexShrink: 0,
  },
  viewButton: {
    paddingHorizontal: Spacing.one + 2,
    paddingVertical: Spacing.half,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 32,
    minWidth: 60,
  },
  viewButtonText: {
    fontSize: RFValue(11),
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
  },
});