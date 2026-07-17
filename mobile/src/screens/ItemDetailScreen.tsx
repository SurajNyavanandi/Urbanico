import React from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
// @ts-ignore
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

export default function ItemDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const theme = useTheme();
  
  const itemId = params.itemId as string;
  const itemTitle = params.itemTitle as string;
  const imageUrl = params.imageUrl as string;
  const categoryId = params.categoryId as string;

  // ========== HANDLERS ==========

  const handleBackPress = () => {
    router.back();
  };

  // Check if imageUrl is an icon name
  const isIcon = imageUrl && imageUrl.length <= 20;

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
        <TouchableOpacity onPress={handleBackPress}>
          <Text style={[styles.backButton, { color: theme.text }]}>←</Text>
        </TouchableOpacity>

        <Text
          numberOfLines={1}
          style={[styles.headerTitle, { color: theme.text }]}
        >
          {itemTitle}
        </Text>

        <View style={{ width: 40 }} />
      </View>

      {/* ===== Content ===== */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ===== Icon/Image ===== */}
        <View style={styles.imageSection}>
          {isIcon ? (
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name={imageUrl}
                size={100}
                color="#2ecc71"
              />
            </View>
          ) : (
            <View style={styles.iconContainer}>
              <Text style={styles.placeholderText}>No image available</Text>
            </View>
          )}
        </View>

        {/* ===== Details ===== */}
        <View style={[styles.detailsSection, { backgroundColor: theme.background }]}>
          {/* Title */}
          <Text style={[styles.title, { color: theme.text }]}>
            {itemTitle}
          </Text>

          {/* Price (Placeholder - will show real data when backend is ready) */}
          <Text style={[styles.price, { color: theme.textSecondary }]}>
            Price will show here
          </Text>

          {/* Description */}
          <View style={styles.sectionContainer}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Description
            </Text>
            <Text
              style={[styles.sectionContent, { color: theme.textSecondary }]}
            >
              High-quality construction material. Perfect for your project.
            </Text>
          </View>

          {/* Stock Status */}
          <View style={styles.sectionContainer}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Stock Status
            </Text>
            <Text
              style={[styles.sectionContent, { color: theme.textSecondary }]}
            >
              In Stock
            </Text>
          </View>

          {/* Add to Cart Button */}
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: theme.text }]}
          >
            <Text style={[styles.addButtonText, { color: theme.background }]}>
              Add to Cart
            </Text>
          </TouchableOpacity>
        </View>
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
  },
  imageSection: {
    width: '100%',
    height: 300,
    overflow: 'hidden',
  },
  iconContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  placeholderText: {
    fontSize: 14,
    color: '#999',
  },
  detailsSection: {
    padding: Spacing.three,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: Spacing.two,
  },
  price: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: Spacing.four,
  },
  sectionContainer: {
    marginBottom: Spacing.four,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.one,
  },
  sectionContent: {
    fontSize: 14,
    lineHeight: 20,
  },
  addButton: {
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: Spacing.four,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
});