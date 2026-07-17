import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { CardComponent } from '@/components/Card/CardComponent';
import { CardItem } from '@/components/Common/types';

interface Props {
  title: string;
  items: CardItem[];
  onItemPress: (item: CardItem) => void;
  onViewAll?: () => void;
  variant?: 'grid' | 'horizontal';
  showViewAll?: boolean;
  containerStyle?: ViewStyle;
}

export const GridViewComponent = React.memo(
  ({
    title,
    items,
    onItemPress,
    onViewAll,
    variant = 'grid',
    showViewAll = true,
    containerStyle,
  }: Props) => {
    const theme = useTheme();
    const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(0);
    const screenWidth = Dimensions.get('window').width;
    const scrollViewRef = useRef<FlatList>(null);

    const handleCardPress = useCallback(
      (item: CardItem) => {
        setSelectedItemId(item.id);
        onItemPress(item);
      },
      [onItemPress]
    );

    // Calculate card width to show exactly 3 cards with proper spacing
    const cardWidth = screenWidth / 3 - (Spacing.one * 2) / 3;

    // Handle scroll to update pagination
    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const scrollPosition = event.nativeEvent.contentOffset.x;
      const page = Math.round(scrollPosition / screenWidth);
      setCurrentPage(Math.min(page, Math.ceil(items.length / 3) - 1));
    };

    // ========== HORIZONTAL VARIANT (Home Screen) ==========
    if (variant === 'horizontal') {
      return (
        <View style={[styles.container, containerStyle]}>
          {/* Header: Title + View All Arrow */}
          <View style={styles.headerContainer}>
            <Text style={[styles.title, { color: theme.text }]}>
              {title}
            </Text>
            {showViewAll && (
              <TouchableOpacity onPress={onViewAll} activeOpacity={0.7}>
                <Text style={[styles.viewAllArrow, { color: theme.text }]}>
                  →
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Horizontal Scroll - 3 Items Visible */}
          {items.length > 0 ? (
            <FlatList
              ref={scrollViewRef}
              data={items}
              renderItem={({ item }) => (
                <View style={{ width: cardWidth, marginHorizontal: Spacing.one }}>
                  <CardComponent
                    item={item}
                    onPress={handleCardPress}
                    isSelected={selectedItemId === item.id}
                  />
                </View>
              )}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              scrollEventThrottle={16}
              contentContainerStyle={styles.horizontalContent}
              onScroll={handleScroll}
              snapToInterval={screenWidth}
              decelerationRate="fast"
              pagingEnabled={false}
            />
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                No items available
              </Text>
            </View>
          )}

          {/* Pagination Dots */}
          {items.length > 0 && (
            <View style={styles.dotsContainer}>
              {Array.from({ length: Math.ceil(items.length / 3) }).map(
                (_, index) => (
                  <View
                    key={index}
                    style={[
                      styles.dot,
                      {
                        backgroundColor:
                          index === currentPage ? '#2ecc71' : '#E0E0E0',
                      },
                    ]}
                  />
                )
              )}
            </View>
          )}
        </View>
      );
    }

    // ========== GRID VARIANT (Full View) ==========
    return (
      <View style={[styles.container, containerStyle]}>
        {/* Header */}
        {title && (
          <View style={styles.headerContainer}>
            <Text style={[styles.titleLarge, { color: theme.text }]}>
              {title}
            </Text>
          </View>
        )}

        {/* Grid Layout - 3 columns */}
        {items.length > 0 ? (
          <FlatList
            data={items}
            renderItem={({ item }) => (
              <View style={{ width: '33.333%', padding: Spacing.one }}>
                <CardComponent
                  item={item}
                  onPress={handleCardPress}
                  isSelected={selectedItemId === item.id}
                />
              </View>
            )}
            keyExtractor={(item) => item.id}
            numColumns={3}
            scrollEnabled={false}
            contentContainerStyle={styles.gridContent}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No items available
            </Text>
          </View>
        )}
      </View>
    );
  }
);

GridViewComponent.displayName = 'GridViewComponent';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 0,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    marginBottom: Spacing.three,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  titleLarge: {
    fontSize: 22,
    fontWeight: '700',
  },
  viewAllArrow: {
    fontSize: 24,
    fontWeight: '700',
  },
  horizontalContent: {
    paddingHorizontal: Spacing.one,
  },
  gridContent: {
    paddingHorizontal: 0,
    paddingBottom: Spacing.three,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.one,
    marginTop: Spacing.two,
    marginBottom: Spacing.one,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  emptyContainer: {
    paddingVertical: Spacing.four,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    fontWeight: '500',
  },
});