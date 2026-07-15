import React from 'react';
import {
  View,
  ActivityIndicator,
  Text,
  StyleSheet,
  Dimensions,
  Modal,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const RFValue = (fontSize: number) => {
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * height) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};

interface LoaderProps {
  visible?: boolean;
  message?: string;
  size?: 'small' | 'large';
  type?: 'overlay' | 'inline';
  color?: string;
}

export default function Loader({
  visible = true,
  message = 'Loading...',
  size = 'large',
  type = 'inline',
  color = '#2ecc71',
}: LoaderProps) {
  if (type === 'overlay') {
    return (
      <Modal
        transparent
        animationType="fade"
        visible={visible}
      >
        <View style={styles.overlayContainer}>
          <View style={styles.loaderBox}>
            <ActivityIndicator size={size} color={color} />
            {message && <Text style={styles.loaderMessage}>{message}</Text>}
          </View>
        </View>
      </Modal>
    );
  }

  return (
    <View style={styles.inlineContainer}>
      <ActivityIndicator size={size} color={color} />
      {message && <Text style={styles.loaderMessage}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  overlayContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderBox: {
    backgroundColor: '#ffffff',
    borderRadius: RFValue(12),
    padding: width * 0.08,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: width * 0.5,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  inlineContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: height * 0.05,
  },
  loaderMessage: {
    marginTop: height * 0.02,
    fontSize: RFValue(14),
    color: '#7f8c8d',
    fontWeight: '500',
  },
});