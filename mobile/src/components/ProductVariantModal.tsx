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
import { RFValue } from '@/utils/RFValue';

const { width, height } = Dimensions.get('window');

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

    // For single variant products, auto-select the first variant
    const defaultVariantId = selectedVariantId || product.variants[0]?.id;

    const handleSelectVariant = (variant: Variant) => {
      setSelectedVariantId(variant.id);
      onSelectVariant(variant);
      onClose();
    };

    // Get the selected variant for display in the button
    const selectedVariant = product.variants.find(v => v.id === defaultVariantId) || product.variants[0];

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
              <View style={styles.headerTitleContainer}>
                <Text
                  numberOfLines={2}
                  style={[styles.headerTitle, { color: theme.text }]}
                >
                  {product.title}
                </Text>
              </View>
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

            {/* Select variant label */}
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
                          defaultVariantId === variant.id
                            ? '#E3F2FD'
                            : 'transparent',
                        borderColor:
                          defaultVariantId === variant.id
                            ? '#0B7FE8'
                            : '#E0E0E0',
                      },
                    ]}
                  >
                    {/* Left Section: Name and Price on same row */}
                    <View style={styles.variantContent}>
                      <View style={styles.variantInfoRow}>
                        <Text
                          style={[
                            styles.variantName,
                            { color: theme.text },
                            defaultVariantId === variant.id && styles.variantNameSelected,
                          ]}
                        >
                          {variant.name}
                        </Text>
                        <Text
                          style={[
                            styles.variantPriceInline,
                            { color: theme.text },
                          ]}
                        >
                          ₹{variant.price.toLocaleString('en-IN')}
                        </Text>
                      </View>
                    </View>

                    {/* Right Section: Radio Button */}
                    <View
                      style={[
                        styles.radioButton,
                        {
                          borderColor:
                            defaultVariantId === variant.id
                              ? '#0B7FE8'
                              : '#BDBDBD',
                          backgroundColor:
                            defaultVariantId === variant.id
                              ? '#0B7FE8'
                              : 'transparent',
                        },
                      ]}
                    >
                      {defaultVariantId === variant.id && (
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
                onPress={() => handleSelectVariant(selectedVariant)}
              >
                <Text style={styles.addButtonText}>
                  Add Item | ₹{selectedVariant.price.toLocaleString('en-IN')}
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
  headerTitleContainer: {
    flex: 1,
    marginRight: Spacing.two,
  },
  headerTitle: {
    fontSize: RFValue(18),
    fontWeight: '700',
  },
  closeButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: RFValue(24),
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
    paddingVertical: Spacing.two,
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
  },
  variantContent: {
    flex: 1,
  },
  variantInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  variantName: {
    fontSize: RFValue(14),
    fontWeight: '600',
    flex: 1,
  },
  variantNameSelected: {
    fontWeight: '700',
  },
  variantPriceInline: {
    fontSize: RFValue(14),
    fontWeight: '700',
    marginLeft: 'auto',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Spacing.one,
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