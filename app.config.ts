import type { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: config.name ?? 'Ponto Certo',
  slug: config.slug ?? 'Ponto Certo',
  plugins: [
    ...(config.plugins ?? []),
    '@maplibre/maplibre-react-native',
  ],
});