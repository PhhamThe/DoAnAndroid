export const colors = {
  // Primary palette - Blue (Xanh dương)
  primary: {
    50: '#EFF6FF',
    100: '#DBEAFE',
    200: '#BFDBFE',
    300: '#93C5FD',
    400: '#60A5FA',
    500: '#3B82F6',
    600: '#2563EB',
    700: '#1D4ED8',
    800: '#1E40AF',
    900: '#1E3A8A',
  },

  // Secondary palette - Teal (Xanh luc)
  secondary: {
    50: '#F0FDFA',
    100: '#CCFBF1',
    200: '#99F6E4',
    300: '#5EEAD4',
    400: '#2DD4BF',
    500: '#14B8A6',
    600: '#0D9488',
    700: '#0F766E',
    800: '#115E59',
    900: '#134E4A',
  },

  // Neutral palette
  neutral: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },

  // Semantic colors
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Base
  white: '#FFFFFF',
  black: '#000000',

  // Background
  background: {
    primary: '#F8FBFF',
    secondary: '#F0F7FF',
    tertiary: '#E0EFFF',
  },

  // Text
  text: {
    primary: '#0F172A',
    secondary: '#475569',
    tertiary: '#94A3B8',
    inverse: '#FFFFFF',
  },

  // Gradients (for LinearGradient usage)
  gradients: {
    primary: ['#3B82F6', '#2563EB', '#1D4ED8'] as const,
    secondary: ['#14B8A6', '#0D9488'] as const,
    hero: ['#1D4ED8', '#3B82F6', '#60A5FA'] as const,
    accent: ['#60A5FA', '#3B82F6', '#2563EB'] as const,
    light: ['#DBEAFE', '#EFF6FF'] as const,
  },
} as const;

export type Colors = typeof colors;
