import { NativeTabs } from 'expo-router/native-tabs';
import { useTheme } from 'tamagui';

export default function TabsLayout() {
  const theme = useTheme();

  return (
    <NativeTabs
      backgroundColor={theme.color2.val}
      indicatorColor={theme.backgroundPress.val}
      tintColor={theme.accent.val}
      labelStyle={{ selected: { color: theme.accent.val } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Mapa</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="map" md="map" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="linhas">
        <NativeTabs.Trigger.Label>Linhas</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="bus" md="directions_bus" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="rotinas">
        <NativeTabs.Trigger.Label>Rotinas</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="clock" md="schedule" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="ajustes">
        <NativeTabs.Trigger.Label>Ajustes</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="gearshape" md="settings" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
