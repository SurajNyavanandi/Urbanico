import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Dimensions,
  View,
  ActivityIndicator,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const RFValue = (fontSize: number) => {
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * height) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};

interface ButtonProps {
  onPress: () => void;
  title: string;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'small' | 'medium' | 'large';
  icon?: string;
  style?: any;
}

export default function Button({
  onPress,
  title,
  disabled = false,
  loading = false,
  variant = 'primary',
  size = 'medium',
  icon,
  style,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const getBackgroundColor = () => {
    if (isDisabled) return '#ecf0f1';
    switch (variant) {
      case 'primary':
        return '#2ecc71';
      case 'secondary':
        return '#3498db';
      case 'outline':
        return 'transparent';
      case 'danger':
        return '#e74c3c';
      default:
        return '#2ecc71';
    }
  };

  const getTextColor = () => {
    if (isDisabled) return '#95a5a6';
    switch (variant) {
      case 'outline':
        return '#2ecc71';
      case 'danger':
        return '#ffffff';
      default:
        return '#ffffff';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          paddingVertical: height * 0.01,
          paddingHorizontal: width * 0.04,
          fontSize: RFValue(12),
        };
      case 'large':
        return {
          paddingVertical: height * 0.022,
          paddingHorizontal: width * 0.06,
          fontSize: RFValue(16),
        };
      case 'medium':
      default:
        return {
          paddingVertical: height * 0.015,
          paddingHorizontal: width * 0.05,
          fontSize: RFValue(14),
        };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: getBackgroundColor(),
          paddingVertical: sizeStyles.paddingVertical,
          paddingHorizontal: sizeStyles.paddingHorizontal,
          borderWidth: variant === 'outline' ? 2 : 0,
          borderColor: variant === 'outline' ? '#2ecc71' : 'transparent',
        },
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      <View style={styles.buttonContent}>
        {icon && !loading && <Text style={styles.icon}>{icon}</Text>}
        {loading && <ActivityIndicator size="small" color={getTextColor()} />}
        <Text
          style={[
            styles.text,
            {
              fontSize: sizeStyles.fontSize,
              color: getTextColor(),
              marginLeft: (icon || loading) ? width * 0.02 : 0,
            },
          ]}
        >
          {loading ? 'Loading...' : title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: RFValue(12),
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: RFValue(44),
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  icon: {
    fontSize: RFValue(18),
    marginRight: width * 0.01,
  },
});