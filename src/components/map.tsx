import {
  Camera,
  Map,
  NativeUserLocation,
} from "@maplibre/maplibre-react-native";
import { useColorScheme } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LocateButton } from "./LocateButton";

const MAP_STYLES = {
  light: "https://tiles.openfreemap.org/styles/liberty",
  dark: "https://tiles.openfreemap.org/styles/dark",
};

export function MapComponent() {
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const mapStyle = colorScheme === "dark" ? MAP_STYLES.dark : MAP_STYLES.light;

  return (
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
        initialViewState={{
          center: [-46.6333, -23.5505], // [longitude, latitude]
          zoom: 13,
        }}
      />
      <NativeUserLocation />
      <LocateButton />
    </Map>
  );
}
