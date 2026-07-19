import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { RFValue } from '@/utils/RFValue';

interface HeaderComponentProps {
  title: string;
  onBackPress: () => void;
  rightElement?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export const HeaderComponent = React.memo(
  ({ title, onBackPress, rightElement, containerStyle }: HeaderComponentProps) => {
    const theme = useTheme();

    return (
      <View
        style={[
          styles.header,
          { borderBottomColor: theme.backgroundElement },
          containerStyle,
        ]}
      >
        <TouchableOpacity
          onPress={onBackPress}
          style={styles.backButtonContainer}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={[styles.backButton, { color: theme.text }]}>←</Text>
        </TouchableOpacity>

        <Text
          numberOfLines={1}
          style={[styles.headerTitle, { color: theme.text }]}
        >
          {title}
        </Text>

        {rightElement || <View style={{ width: 40 }} />}
      </View>
    );
  }
);

HeaderComponent.displayName = 'HeaderComponent';

const styles = StyleSheet.create({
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
    fontSize: RFValue(18),
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
  },
});