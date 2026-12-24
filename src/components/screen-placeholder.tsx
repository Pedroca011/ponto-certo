import type { ReactNode } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, YStack } from 'tamagui';

type ScreenPlaceholderProps = {
  title: string;
  description?: string;
  children?: ReactNode;
};

/**
 * Placeholder temporário para as telas ainda não implementadas.
 * Remova conforme cada tela do Figma for construída.
 */
export function ScreenPlaceholder({ title, description, children }: ScreenPlaceholderProps) {
  return (
    <YStack flex={1} backgroundColor="background">
      <SafeAreaView style={{ flex: 1 }}>
        <YStack flex={1} p={24} gap={8} justify="center" items="center">
          <Text color="color" fontSize={20} fontWeight="600" text="center">
            {title}
          </Text>
          {description ? (
            <Text color="color11" fontSize={14} text="center">
              {description}
            </Text>
          ) : null}
          {children}
        </YStack>
      </SafeAreaView>
    </YStack>
  );
}
