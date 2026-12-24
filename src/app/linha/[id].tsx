import { useLocalSearchParams } from 'expo-router';

import { ScreenPlaceholder } from '@/components/screen-placeholder';

export default function LinhaDetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <ScreenPlaceholder title={`Linha ${id}`} description="04 • Detalhe da Linha (Passo 1)" />
  );
}
