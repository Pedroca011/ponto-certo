import { Button, useTheme } from "tamagui";
import { FontAwesome6 } from "@expo/vector-icons";

interface LocateButtonProps {
  onPress: () => void;
}

export function LocateButton({ onPress }: LocateButtonProps) {
  const theme = useTheme();
  return (
    <Button
      onPress={onPress}
      rounded={"full"}
      p={10}
      w={42}
      h={42}
      position={"absolute"}
      r={20}
      b={300}
      z={999}
      borderWidth={1}
      borderColor={theme.borderColor}
    >
      <FontAwesome6 name="location-crosshairs" size={18} color="black" />
    </Button>
  );
}
