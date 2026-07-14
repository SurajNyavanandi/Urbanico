import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const RFValue = (fontSize: number) => {
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * height) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      {/* Left Side */}
      <View style={styles.leftSection}>
        <View style={styles.leftContent}>
          <Text style={styles.title}>Urbanico</Text>
          <View style={styles.underline} />
          <Text style={styles.subtitle}>Simplifying construction.</Text>
          <Text style={styles.subtitle}>Empowering professionals.</Text>
        </View>
        <Text style={styles.location}>Hyderabad | India</Text>
      </View>

      {/* Right Side */}
      <LinearGradient colors={['#2ecc71', '#27ae60']} style={styles.rightSection}>
        <View style={[styles.decorativeCircle, { width: height * 0.6, height: height * 0.6 }]} />
        <View style={styles.logoCard}>
          <View style={styles.logoContainer}>
            <View style={styles.icon}>
              <Text style={styles.iconText}>🏢</Text>
            </View>
            <Text style={styles.logoText}>urbanico</Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#ffffff',
  },
  leftSection: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: '5%',
    paddingVertical: '8%',
    justifyContent: 'space-between',
  },
  leftContent: {
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: RFValue(48),
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: height * 0.03,
  },
  underline: {
    width: width * 0.08,
    height: 4,
    backgroundColor: '#2ecc71',
    marginBottom: height * 0.03,
  },
  subtitle: {
    fontSize: RFValue(14),
    color: '#7f8c8d',
    marginBottom: height * 0.01,
    lineHeight: RFValue(20),
  },
  location: {
    fontSize: RFValue(11),
    color: '#95a5a6',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  rightSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  decorativeCircle: {
    position: 'absolute',
    bottom: -height * 0.15,
    left: -width * 0.15,
    borderRadius: height * 0.3,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  logoCard: {
    backgroundColor: '#ffffff',
    borderRadius: width * 0.05,
    padding: width * 0.08,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: height * 0.005 },
    shadowOpacity: 0.2,
    shadowRadius: width * 0.02,
    zIndex: 10,
    maxWidth: width * 0.7,
  },
  logoContainer: {
    alignItems: 'center',
  },
  icon: {
    width: width * 0.15,
    height: width * 0.15,
    backgroundColor: '#2ecc71',
    borderRadius: width * 0.03,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: height * 0.02,
  },
  iconText: {
    fontSize: RFValue(40),
  },
  logoText: {
    fontSize: RFValue(18),
    fontWeight: '600',
    color: '#000000',
    letterSpacing: 1,
  },
});