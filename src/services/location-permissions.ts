import * as Location from "expo-location";
import { Linking } from "react-native";

export type LocationPermissionResult = {
  status: Location.PermissionStatus;
  granted: boolean;
  canAskAgain: boolean;
};

export type LocationPermissionState = {
  foreground: LocationPermissionResult;
  background: LocationPermissionResult;
};

function toPermissionResult(
  permission: Location.LocationPermissionResponse,
): LocationPermissionResult {
  return {
    status: permission.status,
    granted: permission.granted,
    canAskAgain: permission.canAskAgain,
  };
}

export async function getLocationPermissions(): Promise<LocationPermissionState> {
  const [foreground, background] = await Promise.all([
    Location.getForegroundPermissionsAsync(),
    Location.getBackgroundPermissionsAsync(),
  ]);

  return {
    foreground: toPermissionResult(foreground),
    background: toPermissionResult(background),
  };
}

export async function requestForegroundLocationPermission(): Promise<LocationPermissionResult> {
  const permission = await Location.requestForegroundPermissionsAsync();
  return toPermissionResult(permission);
}

export async function requestBackgroundLocationPermission(): Promise<LocationPermissionResult> {
  const foreground = await Location.getForegroundPermissionsAsync();

  if (!foreground.granted) {
    const requestedForeground =
      await Location.requestForegroundPermissionsAsync();
    if (!requestedForeground.granted) {
      return toPermissionResult(requestedForeground);
    }
  }

  const background = await Location.requestBackgroundPermissionsAsync();
  return toPermissionResult(background);
}

export async function openLocationSettings(): Promise<void> {
  await Linking.openSettings();
}
