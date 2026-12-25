import { createAnimations } from '@tamagui/animations-reanimated';
import { defaultConfig } from '@tamagui/config/v6';
import { createTamagui, createTokens } from 'tamagui';

const animations = createAnimations({
  quick: { type: 'spring', damping: 20, mass: 1.2, stiffness: 250 },
  medium: { type: 'spring', damping: 16, mass: 1, stiffness: 180 },
  bouncy: { type: 'spring', damping: 10, mass: 0.9, stiffness: 150 },
});

const customTokens = createTokens({
  ...defaultConfig.tokens,
  color: {
    ...defaultConfig.tokens.color,
    // Primitivos do Figma PontoCerto
    slate50: '#F8FAFC',
    slate100: '#F1F5F9',
    slate200: '#E2E8F0',
    slate300: '#CBD5E1',
    slate400: '#94A3B8',
    slate500: '#64748B',
    slate600: '#475569',
    slate700: '#334155',
    slate800: '#1E293B',
    slate850: '#151F32',
    slate900: '#0F172A',
    slate950: '#080D1A',
    alarmOled: '#050811',

    blue400: '#60A5FA',
    blue500: '#3B82F6',
    blue600: '#2563EB',

    // Operadoras (SP + ABC)
    artesp: '#0EA5E9',
    sptrans: '#E11D48',
    sbc: '#F59E0B',
    metro: '#8B5CF6',
  },
});

export const tamaguiConfig = createTamagui({
  ...defaultConfig,
  animations,
  tokens: customTokens,
  themes: {
    ...defaultConfig.themes,
    dark: {
      ...defaultConfig.themes.dark,
      background: '#080D1A',       // color/bg/canvas
      backgroundHover: '#151F32',
      backgroundPress: '#1E293B',
      color: '#F8FAFC',            // color/text/primary
      color2: '#0F172A',           // color/bg/surface
      color3: '#151F32',           // color/bg/elevated
      color4: '#1E293B',           // color/bg/muted
      color11: '#94A3B8',          // color/text/secondary
      color12: '#F8FAFC',
      borderColor: '#1E293B',      // color/border/subtle
      borderColorHover: '#334155', // color/border/strong
      accent: '#3B82F6',           // Azul Urbano
      artespBg: 'rgba(14, 165, 233, 0.18)',
      artespText: '#7DD3FC',
      sptransBg: 'rgba(225, 29, 72, 0.18)',
      sptransText: '#FDA4AF',
      sbcBg: 'rgba(245, 158, 11, 0.18)',
      sbcText: '#FCD34D',
      metroBg: 'rgba(139, 92, 246, 0.18)',
      metroText: '#C4B5FD',
    },
    light: {
      ...defaultConfig.themes.light,
      background: '#F8FAFC',       // color/bg/canvas
      backgroundHover: '#F1F5F9',
      backgroundPress: '#E2E8F0',
      color: '#0F172A',            // color/text/primary
      color2: '#FFFFFF',           // color/bg/surface
      color3: '#FFFFFF',           // color/bg/elevated
      color4: '#F1F5F9',           // color/bg/muted
      color11: '#475569',          // color/text/secondary
      color12: '#0F172A',
      borderColor: '#E2E8F0',      // color/border/subtle
      borderColorHover: '#CBD5E1', // color/border/strong
      accent: '#2563EB',           // Azul Urbano Diurno
      artespBg: '#E0F2FE',
      artespText: '#1D4ED8',
      sptransBg: '#FFE4E6',
      sptransText: '#BE123C',
      sbcBg: '#FEF3C7',
      sbcText: '#B45309',
      metroBg: '#EDE9FE',
      metroText: '#6D28D9',
    },
  },
});

export type AppTamaguiConfig = typeof tamaguiConfig;

declare module 'tamagui' {
  interface TamaguiCustomConfig extends AppTamaguiConfig {}
}

export default tamaguiConfig;