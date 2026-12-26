import { AlertDialog, Button, useTheme, XStack, YStack } from "tamagui";

interface AlertComponentProps {
  title: string;
  description: string;
  openAlert: boolean;
  onOpenAlertChange: (open: boolean) => void;
  buttonOnPress: () => void;
}

export function AlertComponent({
  title,
  description,
  openAlert,
  onOpenAlertChange,
  buttonOnPress,
}: AlertComponentProps) {
  const theme = useTheme();
  return (
    <AlertDialog open={openAlert} onOpenChange={onOpenAlertChange}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay key="overlay" opacity={0.5} bg="black" />
        <AlertDialog.Content
          bordered
          elevate
          key="content"
          mx={20}
          p={20}
          rounded={16}
          bg={theme.background}
        >
          <YStack gap={12}>
            <AlertDialog.Title fontSize={18} fontWeight="600">
              {title}
            </AlertDialog.Title>
            <AlertDialog.Description color={theme.color11}>
              {description}
            </AlertDialog.Description>
            <XStack gap={12} justify="flex-end" mt={4}>
              <AlertDialog.Cancel asChild>
                <Button variant="outlined">Cancelar</Button>
              </AlertDialog.Cancel>
              <AlertDialog.Action asChild>
                <Button bg={theme.accent} color="white" onPress={buttonOnPress}>
                  Abrir configurações
                </Button>
              </AlertDialog.Action>
            </XStack>
          </YStack>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog>
  );
}
