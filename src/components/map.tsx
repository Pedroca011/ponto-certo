import {
  Camera,
  type CameraRef,
  Map,
  NativeUserLocation,
  type TrackUserLocation,
} from "@maplibre/maplibre-react-native";
import * as Location from "expo-location";
import { useCallback, useEffect, useRef, useState } from "react";
import { useColorScheme } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { View } from "tamagui";
import { LocateButton } from "./LocateButton";
import { useLocationPermission } from "@/hooks/use-location-permissions";
import { AlertComponent } from "./alert";

const MAP_STYLES = {
  light: "https://tiles.openfreemap.org/styles/liberty",
  dark: "https://tiles.openfreemap.org/styles/dark",
};

export function MapComponent() {
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const mapStyle = colorScheme === "dark" ? MAP_STYLES.dark : MAP_STYLES.light;

  const { hasForeground, permissions, requestForeground, openSettings } =
    useLocationPermission();

  const cameraRef = useRef<CameraRef>(null);
  const hasCenteredOnUserRef = useRef(false);

  const [trackMode, setTrackMode] = useState<TrackUserLocation | undefined>(
    undefined,
  );
  const [permissionDialogOpen, setPermissionDialogOpen] = useState(false);

  const moveToUserLocation = useCallback(async () => {
    try {
      let location = await Location.getLastKnownPositionAsync();

      if (!location) {
        location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
      }

      cameraRef.current?.flyTo({
        center: [location.coords.longitude, location.coords.latitude],
        zoom: 15,
        duration: 800,
      });
    } catch (error) {
      console.warn("Não foi possível obter a localização do usuário:", error);
    }
  }, []);

  useEffect(() => {
    if (!hasForeground || hasCenteredOnUserRef.current) return;

    hasCenteredOnUserRef.current = true;
    moveToUserLocation();
  }, [hasForeground, moveToUserLocation]);

  const handleLocatePress = useCallback(async () => {
    if (!hasForeground) {
      if (permissions?.foreground.canAskAgain === false) {
        setPermissionDialogOpen(true);
        return;
      }

      const result = await requestForeground();
      if (!result.granted) return;
    }

    await moveToUserLocation();
    setTrackMode((prev) => (prev === "default" ? "heading" : "default"));
  }, [
    hasForeground,
    moveToUserLocation,
    permissions?.foreground.canAskAgain,
    requestForeground,
  ]);

  return (
    <View flex={1}>
      <Map
        style={{ flex: 1 }}
        mapStyle={mapStyle}
        contentInset={{
          top: insets.top,
          bottom: insets.bottom,
          left: 0,
          right: 0,
        }}
        logo={false}
        scaleBar={false}
        compass={true}
        compassHiddenFacingNorth={true}
        compassPosition={{ top: insets.top + 12, right: 16 }}
        androidView="surface"
        attribution={true}
        attributionPosition={{ bottom: insets.bottom + 12, right: 12 }}
        touchPitch={false}
      >
        <Camera
          ref={cameraRef}
          trackUserLocation={hasForeground ? trackMode : undefined}
          onTrackUserLocationChange={(event) => {
            setTrackMode(event.nativeEvent.trackUserLocation ?? undefined);
          }}
          initialViewState={{
            center: [-46.6333, -23.5505], // [longitude, latitude]
            zoom: 18,
          }}
        />
        {hasForeground && <NativeUserLocation />}
      </Map>
      <LocateButton onPress={handleLocatePress} />

      <AlertComponent
        title="Permissão de localização"
        description="Ative a permissão de localização nas configurações para centralizar o mapa na sua posição."
        openAlert={permissionDialogOpen}
        onOpenAlertChange={setPermissionDialogOpen}
        buttonOnPress={openSettings}
      />
    </View>
  );
}
