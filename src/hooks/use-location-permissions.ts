import { useCallback, useEffect, useState } from "react";
import { AppState } from "react-native";

import {
  getLocationPermissions,
  openLocationSettings,
  requestBackgroundLocationPermission,
  requestForegroundLocationPermission,
  type LocationPermissionState,
} from "@/services/location-permissions";

export function useLocationPermission() {
  const [permissions, setPermissions] =
    useState<LocationPermissionState | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    const nextPermissions = await getLocationPermissions();
    setPermissions(nextPermissions);
    setIsLoading(false);
    return nextPermissions;
  }, []);

  useEffect(() => {
    refresh();

    const subscription = AppState.addEventListener("change", (nextState) => {
      if (nextState === "active") {
        refresh();
      }
    });
    return () => subscription.remove();
  }, [refresh]);

  const requestForeground = useCallback(async () => {
    setIsLoading(true);
    const result = await requestForegroundLocationPermission();
    await refresh();
    return result;
  }, [refresh]);

  const requestBackground = useCallback(async () => {
    setIsLoading(true);
    const result = await requestBackgroundLocationPermission();
    await refresh();
    return result;
  }, [refresh]);

  return {
    permissions,
    isLoading,
    hasForeground: permissions?.foreground.granted ?? false,
    hasBackground: permissions?.background.granted ?? false,
    refresh,
    requestForeground,
    requestBackground,
    openSettings: openLocationSettings,
  };
}
