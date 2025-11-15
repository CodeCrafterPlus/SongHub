/**
 * Theme Constants
 * Centralized color palette, spacing, and design tokens
 */

export const Colors = {
  // Primary colors
  primary: '#667eea',
  primaryDark: '#764ba2',
  primaryLight: '#f093fb',
  
  // Gradient colors
  gradientStart: '#667eea',
  gradientMiddle: '#764ba2',
  gradientEnd: '#f093fb',
  gradientLight: ['#f5f7fa', '#c3cfe2'],
  
  // Text colors
  textPrimary: '#1a1a1a',
  textSecondary: '#666666',
  textTertiary: '#8e8e93',
  textWhite: '#FFFFFF',
  
  // Background colors
  background: '#FFFFFF',
  backgroundLight: '#F5F5F5',
  backgroundGradient: ['#f5f7fa', '#c3cfe2'],
  
  // Accent colors
  accent: '#667eea',
  accentPurple: '#764ba2',
  
  // Status colors
  success: '#4CAF50',
  error: '#FF0000',
  warning: '#FF9800',
  info: '#2196F3',
  
  // UI colors
  border: '#E0E0E0',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.5)',
  
  // Button colors
  buttonPrimary: '#667eea',
  buttonSecondary: '#764ba2',
  buttonDisabled: '#999999',
  buttonText: '#FFFFFF',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
  massive: 64,
};

export const BorderRadius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  round: 999,
};

export const Shadows = {
  small: {
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  medium: {
    shadowColor: Colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  large: {
    shadowColor: Colors.primary,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  button: {
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
};

export const Typography = {
  // Font sizes
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    huge: 48,
  },
  
  // Letter spacing
  letterSpacing: {
    tight: -1,
    normal: 0,
    wide: 0.3,
    wider: 0.5,
  },
  
  // Line heights
  lineHeight: {
    tight: 20,
    normal: 24,
    relaxed: 28,
  },
};

export const Animation = {
  duration: {
    fast: 200,
    normal: 300,
    slow: 500,
    slower: 800,
    slowest: 1000,
  },
  easing: {
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
};

