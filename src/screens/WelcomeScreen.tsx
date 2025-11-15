import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { Colors, Spacing, BorderRadius, Shadows, Typography, Animation, Fonts, AppConfig, AppStrings, UI } from '../constants';

type WelcomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Welcome'
>;

interface WelcomeScreenProps {
  navigation: WelcomeScreenNavigationProp;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const insets = useSafeAreaInsets();

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: Animation.duration.slowest,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: Animation.duration.slower,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleGetStarted = () => {
    navigation.replace('SongList');
  };

  return (
    <LinearGradient
      colors={[Colors.gradientStart, Colors.gradientMiddle, Colors.gradientEnd]}
      style={styles.container}>
      <View style={styles.content}>
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}>
          <Text style={styles.logo}>🎵</Text>
          <Text style={styles.appName}>{AppConfig.name}</Text>
          <Text style={styles.tagline}>{AppStrings.welcome.tagline}</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.descriptionContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}>
          <Text style={styles.description}>
            {AppStrings.welcome.description}
          </Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.buttonContainer,
            {
              opacity: fadeAnim,
            },
          ]}>
          <TouchableOpacity
            onPress={handleGetStarted}
            activeOpacity={0.8}
            style={styles.button}>
            <LinearGradient
              colors={[Colors.background, Colors.backgroundLight]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}>
              <Text style={styles.buttonText}>{AppStrings.welcome.getStarted}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </View>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, Spacing.xl * 2) }]}>
        <Text style={styles.footerText}>{AppStrings.welcome.footer}</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.xxxl,
    paddingTop: Platform.OS === 'ios' ? Spacing.xl : 0,
    paddingBottom: Platform.OS === 'ios' ? Spacing.xl : 0,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: Spacing.huge,
    alignSelf: 'center',
  },
  logo: {
    fontSize: Typography.sizes.huge,
    marginBottom: Spacing.lg,
  },
  appName: {
    fontSize: Typography.sizes.huge,
    fontFamily: Fonts.bold,
    fontWeight: '800',
    color: Colors.textWhite,
    marginBottom: Spacing.md,
    letterSpacing: Typography.letterSpacing.tight,
  },
  tagline: {
    fontSize: Typography.sizes.lg,
    fontFamily: Fonts.medium,
    fontWeight: '500',
    color: Colors.textWhite,
    opacity: 0.9,
    letterSpacing: Typography.letterSpacing.wider,
  },
  descriptionContainer: {
    marginBottom: Spacing.massive,
    paddingHorizontal: Spacing.xxl,
    alignSelf: 'center',
    width: '100%',
  },
  description: {
    fontSize: Typography.sizes.md,
    fontFamily: Fonts.regular,
    fontWeight: '400',
    color: Colors.textWhite,
    textAlign: 'center',
    lineHeight: Typography.lineHeight.normal,
    opacity: 0.85,
  },
  buttonContainer: {
    width: '100%',
    marginTop: Spacing.lg,
    alignSelf: 'stretch',
  },
  button: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    ...Shadows.button,
    width: '100%',
  },
  buttonGradient: {  
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: UI.button.minWidth,
    height: 50,
    borderRadius: BorderRadius.xl,
    alignSelf: 'center',
    width: '100%',
  },
  buttonText: {
    fontSize: Typography.sizes.lg,
    fontFamily: Fonts.bold,
    fontWeight: '700',
    color: Colors.primary,
    letterSpacing: Typography.letterSpacing.wider,
  },
  footer: {
    alignItems: 'center',
    paddingTop: Spacing.lg,
  },
  footerText: {
    fontSize: Typography.sizes.sm,
    fontFamily: Fonts.regular,
    fontWeight: '400',
    color: Colors.textWhite,
    opacity: 0.7,
  },
});

export default WelcomeScreen;

