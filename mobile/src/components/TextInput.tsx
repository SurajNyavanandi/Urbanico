import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Dimensions,
  Text,
  TouchableOpacity,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const RFValue = (fontSize: number) => {
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * height) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};

interface CustomTextInputProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  label?: string;
  error?: string;
  icon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  secureTextEntry?: boolean;
  editable?: boolean;
  maxLength?: number;
  multiline?: boolean;
  variant?: 'default' | 'underline' | 'rounded';
  style?: any;
}

export default function CustomTextInput({
  placeholder,
  value,
  onChangeText,
  label,
  error,
  icon,
  rightIcon,
  onRightIconPress,
  keyboardType = 'default',
  secureTextEntry = false,
  editable = true,
  maxLength,
  multiline = false,
  variant = 'default',
  style,
}: CustomTextInputProps) {
  const [focused, setFocused] = useState(false);

  const getContainerStyle = () => {
    if (variant === 'underline') {
      return [
        styles.underlineContainer,
        focused && styles.underlineContainerFocused,
        error && styles.containerError,
      ];
    }
    if (variant === 'rounded') {
      return [
        styles.roundedContainer,
        focused && styles.roundedContainerFocused,
        error && styles.containerError,
      ];
    }
    return [
      styles.defaultContainer,
      focused && styles.defaultContainerFocused,
      error && styles.containerError,
    ];
  };

  return (
    <View style={style}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={getContainerStyle()}>
        {icon && <Text style={styles.leftIcon}>{icon}</Text>}
        <TextInput
          style={[
            styles.input,
            {
              paddingLeft: icon ? width * 0.02 : width * 0.04,
              paddingRight: rightIcon ? width * 0.02 : width * 0.04,
            },
          ]}
          placeholder={placeholder}
          placeholderTextColor="#bdc3c7"
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          editable={editable}
          maxLength={maxLength}
          multiline={multiline}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoCapitalize="none"
        />
        {rightIcon && (
          <TouchableOpacity
            onPress={onRightIconPress}
            style={styles.rightIconContainer}
          >
            <Text style={styles.rightIcon}>{rightIcon}</Text>
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: RFValue(13),
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: height * 0.008,
    marginLeft: width * 0.01,
  },
  defaultContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f6fa',
    borderRadius: RFValue(12),
    borderWidth: 1,
    borderColor: '#ecf0f1',
    paddingHorizontal: width * 0.04,
    minHeight: RFValue(48),
  },
  defaultContainerFocused: {
    borderColor: '#2ecc71',
    backgroundColor: '#f0fdf4',
  },
  underlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#ecf0f1',
    paddingHorizontal: width * 0.02,
    minHeight: RFValue(48),
  },
  underlineContainerFocused: {
    borderBottomColor: '#2ecc71',
  },
  roundedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: RFValue(50),
    borderWidth: 2,
    borderColor: '#ecf0f1',
    paddingHorizontal: width * 0.05,
    minHeight: RFValue(48),
  },
  roundedContainerFocused: {
    borderColor: '#2ecc71',
  },
  containerError: {
    borderColor: '#e74c3c',
  },
  input: {
    flex: 1,
    fontSize: RFValue(14),
    color: '#000000',
    fontWeight: '500',
    paddingVertical: height * 0.015,
  },
  leftIcon: {
    fontSize: RFValue(18),
    marginRight: width * 0.02,
    color: '#7f8c8d',
  },
  rightIconContainer: {
    padding: width * 0.02,
  },
  rightIcon: {
    fontSize: RFValue(18),
    color: '#7f8c8d',
  },
  errorText: {
    fontSize: RFValue(11),
    color: '#e74c3c',
    marginTop: height * 0.008,
    marginLeft: width * 0.01,
    fontWeight: '500',
  },
});