
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, ScaledSize } from 'react-native';

export default function ResponsiveScreen() {
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => subscription?.remove();
  }, []);

  const isDesktop = dimensions.width >= 768;
  const scale = (size: number) => (isDesktop ? size : (dimensions.width / 375) * size);

  return (
    <View style={[styles.container, isDesktop ? styles.containerDesktop : styles.containerMobile]}>
      
      {/* Brand Info Section */}
      <View style={[styles.infoSection, isDesktop ? styles.infoSectionDesktop : styles.infoSectionMobile]}>
        <View style={styles.contentWrapper}>
          <Text style={[styles.title, { fontSize: scale(42) }]}>Urbanico</Text>
          <Text style={[styles.subtitle, { fontSize: scale(16) }]}>simplifying construction.</Text>
          <Text style={[styles.subtitle, { fontSize: scale(16) }]}>Empowering professionals.</Text>
          <View style={[styles.underline, { marginTop: scale(20) }]} />
        </View>
        
        {/* Render Location inside info section on desktop view */}
        {isDesktop && <Text style={[styles.location, styles.locationDesktop]}>Hyderabad  |  India</Text>}
      </View>

      {/* Green Graphic Section */}
      <View style={[styles.graphicSection, isDesktop ? styles.graphicSectionDesktop : styles.graphicSectionMobile]}>
        {/* Decorative Background Circles */}
        <View style={[styles.circle, isDesktop ? styles.circleTopRightDesktop : styles.circleTopRightMobile]} />
        <View style={[styles.circle, isDesktop ? styles.circleBottomLeftDesktop : styles.circleBottomCenterMobile]} />

        {/* Floating Logo Card */}
        <View style={[styles.logoCard, { width: isDesktop ? 320 : dimensions.width * 0.75 }]}>
          <View style={styles.logoContainer}>
            <View style={styles.iconBox}>
              <View style={styles.iconLineContainer}>
                <View style={styles.iconLeftLine} />
                <View style={styles.iconCenterBuilding} />
                <View style={styles.iconRightLine} />
              </View>
            </View>
            <Text style={styles.logoText}>urbanico</Text>
          </View>
        </View>

        {/* Render Location at the bottom inside green area on mobile view */}
        {!isDesktop && <Text style={[styles.location, styles.locationMobile]}>Hyderabad  |  India</Text>}
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  containerDesktop: {
    flexDirection: 'row',
  },
  containerMobile: {
    flexDirection: 'column',
  },
  
  // Info Panel
  infoSection: {
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  infoSectionDesktop: {
    flex: 1.2,
    paddingHorizontal: 80,
  },
  infoSectionMobile: {
    flex: 1.2,
    paddingHorizontal: 32,
    paddingTop: 40,
  },
  contentWrapper: {
    alignItems: 'flex-start',
  },
  title: {
    fontWeight: '700',
    color: '#000000',
    marginBottom: 16,
  },
  subtitle: {
    color: '#333333',
    lineHeight: 24,
  },
  underline: {
    width: 50,
    height: 3,
    backgroundColor: '#22c55e',
  },

  // Graphic Panel
  graphicSection: {
    backgroundColor: '#22c55e',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  graphicSectionDesktop: {
    flex: 1,
  },
  graphicSectionMobile: {
    flex: 1,
  },

  // Responsive Decorative Circles
  circle: {
    position: 'absolute',
    backgroundColor: '#16a34a',
    borderRadius: 999,
  },
  circleTopRightDesktop: {
    width: 300,
    height: 300,
    top: -100,
    right: -100,
    opacity: 0.4,
  },
  circleTopRightMobile: {
    width: 160,
    height: 160,
    top: -40,
    right: -40,
    opacity: 0.7,
  },
  circleBottomLeftDesktop: {
    width: 400,
    height: 400,
    bottom: -150,
    left: -100,
    opacity: 0.4,
  },
  circleBottomCenterMobile: {
    width: 280,
    height: 280,
    bottom: -120,
    alignSelf: 'center',
    opacity: 0.6,
  },

  // Logo Component
  logoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 28,
    maxWidth: 320,
    elevation: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    zIndex: 10,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBox: {
    width: 36,
    height: 36,
    backgroundColor: '#22c55e',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  iconLineContainer: {
    width: '60%',
    height: '60%',
    borderWidth: 2,
    borderColor: '#ffffff',
    borderRadius: 2,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  iconLeftLine: {
    position: 'absolute',
    left: 2,
    bottom: 0,
    width: 2,
    height: '50%',
    backgroundColor: '#ffffff',
  },
  iconCenterBuilding: {
    width: 4,
    height: '80%',
    backgroundColor: '#ffffff',
  },
  iconRightLine: {
    position: 'absolute',
    right: 2,
    bottom: 0,
    width: 2,
    height: '40%',
    backgroundColor: '#ffffff',
  },
  logoText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1a1a',
    letterSpacing: -0.5,
  },

  // Location Rules
  location: {
    fontSize: 11,
    letterSpacing: 1.5,
    zIndex: 10,
  },
  locationDesktop: {
    position: 'absolute',
    bottom: 40,
    left: 80,
    color: '#95a5a6',
  },
  locationMobile: {
    position: 'absolute',
    bottom: 32,
    color: '#ffffff',
    opacity: 0.8,
  },
});