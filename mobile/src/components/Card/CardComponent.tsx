import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { CardItem } from '@/components/Common/types';

interface Props {
  item: CardItem;
  onPress: (item: CardItem) => void;
  isSelected?: boolean;
  containerStyle?: ViewStyle;
}

export const CardComponent = React.memo(
  ({ item, onPress, isSelected = false, containerStyle }: Props) => {
    const theme = useTheme();

    const borderColor = isSelected ? '#2ecc71' : '#E0E0E0';
    const borderWidth = isSelected ? 3 : 1;

    // Check if imageUrl is emoji (string with small length) or image (number/object)
    const isEmoji = typeof item.imageUrl === 'string' && item.imageUrl.length <= 20;
    const isImage = typeof item.imageUrl !== 'string';

    return (
      <TouchableOpacity
        onPress={() => onPress(item)}
        activeOpacity={0.7}
        style={[styles.container, containerStyle]}
      >
        <View
          style={[
            styles.cardWrapper,
            {
              borderColor,
              borderWidth,
              backgroundColor: theme.backgroundElement,
            },
          ]}
        >
          {/* Icon/Emoji/Image Container */}
          <View style={styles.iconContainer}>
            {isEmoji ? (
              <Text style={styles.emoji}>{item.imageUrl as string}</Text>
            ) : isImage ? (
              <Image
                source={item.imageUrl as ImageSourcePropType}
                style={styles.productImage}
                resizeMode="cover"
              />
            ) : null}
          </View>

          {/* Badge - positioned absolutely */}
          {item.badge && (
            <View style={[styles.badge, { backgroundColor: '#FFC107' }]}>
              <Text style={styles.badgeText}>{item.badge}</Text>
            </View>
          )}

          {/* Title Section */}
          <View style={styles.textContainer}>
            <Text
              numberOfLines={2}
              style={[styles.title, { color: theme.text }]}
            >
              {item.title}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }
);

CardComponent.displayName = 'CardComponent';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cardWrapper: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    minHeight: 160,
    backgroundColor: '#f5f5f5',
  },
  iconContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  emoji: {
    fontSize: 60,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: Spacing.one,
    right: Spacing.one,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    minHeight: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#000',
  },
  textContainer: {
    paddingHorizontal: Spacing.one,
    paddingVertical: Spacing.two,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 50,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 16,
  },
});