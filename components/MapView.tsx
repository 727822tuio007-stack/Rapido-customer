import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import * as Location from "expo-location";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import MapView, { Marker, Region } from "react-native-maps";

/* ✅ Hides Expo Router header WITHOUT Stack.Screen */
export const options = {
  headerShown: false,
};

const { height } = Dimensions.get("window");

const DEFAULT_REGION: Region = {
  latitude: 20.5937,
  longitude: 78.9629,
  latitudeDelta: 0.3,
  longitudeDelta: 0.3,
};

const MapViewComponent = () => {
  const router = useRouter();
  const mapRef = useRef<MapView>(null);
  const [region, setRegion] = useState<Region>(DEFAULT_REGION);

  useEffect(() => {
    const fetchLocation = async () => {
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") return;

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const userRegion: Region = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };

      setRegion(userRegion);
      mapRef.current?.animateToRegion(userRegion, 600);
    };

    fetchLocation();
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Custom Header */}
      <View className="h-[60px] flex-row items-center px-[15px] bg-white border-b border-[#ddd]">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        <Text className="flex-1 text-center text-[18px] font-bold">
          Map
        </Text>

        <View className="w-[24px]" />
      </View>

      {/* Map */}
      <MapView
        ref={mapRef}
        className="w-full"
        style={{ height: height - 60 }}
        initialRegion={DEFAULT_REGION}
        showsUserLocation
        showsMyLocationButton
      >
        <Marker
          coordinate={{
            latitude: region.latitude,
            longitude: region.longitude,
          }}
        />
      </MapView>
    </SafeAreaView>
  );
};

export default MapViewComponent;