import { Theme } from 'tamagui';

import { ScreenPlaceholder } from '@/components/screen-placeholder';

/** 09 • Disparo Lock-Screen — sempre escuro (OLED), independente do tema. */
export default function AlarmeScreen() {
  return (
    <Theme name="dark">
      <ScreenPlaceholder title="Alarme" description="09 • Disparo Lock-Screen (alarm-ringing)" />
    </Theme>
  );
}
