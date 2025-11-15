/**
 * Font Family Constants
 * 
 * Using DMSans font family
 * Font files should be in assets/fonts/
 * Run: npx react-native-asset after adding fonts
 */

export const Fonts = {
  // DMSans font family - all available weights
  regular: 'DMSans-Regular',
  medium: 'DMSans-Medium',
  light: 'DMSans-Light',
  thin: 'DMSans-Thin',
  semiBold: 'DMSans-SemiBold',
  bold: 'DMSans-Bold',
  
  // Fallback to Bold for extra weights (not available in DMSans)
  extraBold: 'DMSans-Bold',
  black: 'DMSans-Bold',
  
  // Italic variants
  italic: 'DMSans-Italic',
  boldItalic: 'DMSans-Bold',
};

// Font weight mappings for easier use
export const FontWeights = {
  light: '300',
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
  extraBold: '800',
  black: '900',
};

