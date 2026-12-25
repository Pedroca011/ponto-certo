import { useState } from "react";
import { Pressable } from "react-native";
import {
  Sheet,
  YStack,
  XStack,
  Input,
  Text,
  Button,
  ScrollView,
  useTheme,
} from "tamagui";
import { Feather } from "@expo/vector-icons";
import { QuickTripCard } from "./QuickTripCard";

export function BottomSheet() {
  const theme = useTheme();
  const [position, setPosition] = useState(2);

  return (
    <Sheet
      modal={false}
      open={true}
      snapPoints={[90, 65, 32]}
      snapPointsMode="percent"
      dismissOnSnapToBottom={false}
      position={position}
      onPositionChange={setPosition}
      transition="medium"
      zIndex={100_000}
    >
      <Sheet.Container>
        <Sheet.Background bg={theme.background} />
        <Sheet.Handle
          backgroundColor={theme.borderColorHover}
          h={4}
          w={36}
          mt={10}
          mb={14}
          self={"center"}
          opacity={1}
        />
        <YStack pt={24} pb={18} px={16} gap={14}>
          <XStack
            items={"center"}
            gap={10}
            px={14}
            backgroundColor={theme.color4}
            borderWidth={1}
            borderColor={theme.color11}
            rounded={12}
          >
            <Feather name="search" size={18} color={theme.color11.val} />
            <Input
              flex={1}
              placeholder="Buscar endereço, parada ou linha..."
              color={theme.color}
              py={12}
              px={0}
              borderWidth={0}
              backgroundColor="transparent"
              fontSize={14}
              onFocus={() => setPosition(0)}
            />
          </XStack>
          <XStack items={"center"} justify={"space-between"}>
            <Text
              fontSize={11}
              fontWeight={600}
              letterSpacing={0.6}
              textTransform={"uppercase"}
            >
              Iniciar com 1 toque
            </Text>
            <Pressable
              hitSlop={8}
              onPress={() => setPosition(0)}
              style={({ pressed }) => ({
                opacity: pressed ? 0.5 : 1,
                transform: [{ scale: pressed ? 0.94 : 1 }],
              })}
            >
              <Text
                fontSize={12}
                fontWeight={500}
                letterSpacing={0.1}
                color={theme.accent}
              >
                Ver todos
              </Text>
            </Pressable>
          </XStack>
          {/* Criar uma FlatList aqui no futuro */}
          <XStack flexDirection={"row"} flexWrap={"wrap"} gap={12} justify={"space-evenly"}>
            <QuickTripCard
              key={1}
              operator="ARTESP"
              title="Casa(SBC)"
              subtitle="ARTESP 288 700m"
            />
            <QuickTripCard
              key={2}
              operator="SBC"
              title="Casa(SBC)"
              subtitle="ARTESP 288 700m"
            />
            <QuickTripCard
              key={3}
              operator="METRO"
              title="Casa(SBC)"
              subtitle="ARTESP 288 700m"
            />
            <QuickTripCard
              key={4}
              operator="SPTRANS"
              title="Casa(SBC)"
              subtitle="ARTESP 288 700m"
            />
          </XStack>
        </YStack>
      </Sheet.Container>
    </Sheet>
  );
}
