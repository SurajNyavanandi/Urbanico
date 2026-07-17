import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { Product, Variant } from '@/components/Common/types';

const { width, height } = Dimensions.get('window');

const RFValue = (fontSize: number) => {
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * height) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};

interface ProductVariantModalProps {
  visible: boolean;
  product: Product | null;
  onClose: () => void;
  onSelectVariant: (variant: Variant) => void;
}

export const ProductVariantModal = React.memo(
  ({ visible, product, onClose, onSelectVariant }: ProductVariantModalProps) => {
    const theme = useTheme();
    const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);

    if (!product) return null;

    const handleSelectVariant = (variant: Variant) => {
      setSelectedVariantId(variant.id);
      onSelectVariant(variant);
      onClose();
    };

    return (
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={onClose}
      >
        {/* Semi-transparent backdrop */}
        <View style={styles.backdrop}>
          {/* Modal Content */}
          <View
            style={[
              styles.modalContainer,
              { backgroundColor: theme.background },
            ]}
          >
            {/* Header */}
            <View
              style={[
                styles.header,
                { borderBottomColor: theme.backgroundElement },
              ]}
            >
              <Text
                numberOfLines={1}
                style={[styles.headerTitle, { color: theme.text }]}
              >
                {product.title}
              </Text>
              <TouchableOpacity
                onPress={onClose}
                style={styles.closeButton}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Text style={[styles.closeButtonText, { color: theme.text }]}>
                  ✕
                </Text>
              </TouchableOpacity>
            </View>

            {/* Optional: Product info line */}
            {product.description && (
              <View style={styles.descriptionSection}>
                <Text
                  style={[
                    styles.descriptionText,
                    { color: theme.textSecondary },
                  ]}
                >
                  {product.description}
                </Text>
              </View>
            )}

            {/* Select any one label */}
            <View style={styles.labelSection}>
              <Text style={[styles.selectLabel, { color: theme.text }]}>
                Select any one
              </Text>
            </View>

            {/* Variants List */}
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.variantsList}
            >
              {product.variants.map((variant) => (
                <TouchableOpacity
                  key={variant.id}
                  onPress={() => handleSelectVariant(variant)}
                  activeOpacity={0.7}
                  style={styles.variantItemContainer}
                >
                  <View
                    style={[
                      styles.variantItem,
                      {
                        backgroundColor:
                          selectedVariantId === variant.id
                            ? theme.backgroundSelected
                            : 'transparent',
                        borderColor:
                          selectedVariantId === variant.id
                            ? theme.text
                            : theme.backgroundElement,
                      },
                    ]}
                  >
                    {/* Left Section: Name and Price */}
                    <View style={styles.variantContent}>
                      <Text
                        style={[styles.variantName, { color: theme.text }]}
                      >
                        {variant.name}
                      </Text>
                      <Text
                        style={[
                          styles.variantPrice,
                          { color: theme.textSecondary },
                        ]}
                      >
                        ₹{variant.price}
                        {variant.unit && ` / ${variant.unit}`}
                      </Text>
                    </View>

                    {/* Right Section: Radio Button */}
                    <View
                      style={[
                        styles.radioButton,
                        {
                          borderColor: theme.text,
                          backgroundColor:
                            selectedVariantId === variant.id
                              ? theme.text
                              : 'transparent',
                        },
                      ]}
                    >
                      {selectedVariantId === variant.id && (
                        <View style={styles.radioButtonInner} />
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Footer: Add Button */}
            <View style={styles.footerSection}>
              <TouchableOpacity
                style={[styles.addButton, { backgroundColor: '#0B7FE8' }]}
                onPress={onClose}
              >
                <Text style={styles.addButtonText}>
                  Add Item | ₹
                  {selectedVariantId
                    ? product.variants.find(v => v.id === selectedVariantId)
                        ?.price
                    : product.variants[0]?.price}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }
);

ProductVariantModal.displayName = 'ProductVariantModal';

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: height * 0.85,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: RFValue(16),
    fontWeight: '700',
    flex: 1,
  },
  closeButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: RFValue(20),
    fontWeight: '700',
  },
  descriptionSection: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.one,
  },
  descriptionText: {
    fontSize: RFValue(12),
    fontWeight: '500',
    lineHeight: 16,
  },
  labelSection: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.one,
  },
  selectLabel: {
    fontSize: RFValue(14),
    fontWeight: '600',
  },
  variantsList: {
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.two,
    gap: Spacing.one,
  },
  variantItemContainer: {
    width: '100%',
  },
  variantItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.two,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  variantContent: {
    flex: 1,
    gap: Spacing.half,
  },
  variantName: {
    fontSize: RFValue(14),
    fontWeight: '600',
    lineHeight: 16,
  },
  variantPrice: {
    fontSize: RFValue(12),
    fontWeight: '500',
    lineHeight: 14,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
  footerSection: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  addButton: {
    paddingVertical: Spacing.two,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 48,
  },
  addButtonText: {
    fontSize: RFValue(15),
    fontWeight: '700',
    color: '#ffffff',
  },
});