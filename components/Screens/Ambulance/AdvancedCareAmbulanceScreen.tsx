import AppHeader from "@/components/AppHeader";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { router } from "expo-router";
import { ArrowLeft, MessageCircle } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
    FlatList,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import MapView, { Marker } from "react-native-maps";

/* SAME LOCATION DATA AS AmbulanceRequest */
const locations = [
  {
    district: "Chennai",
    cities: [
      "Anna Nagar","T. Nagar","Adyar","Velachery","Besant Nagar","Mylapore",
      "Porur","Vadapalani","Guindy","Chromepet","Thiruvanmiyur","Royapettah"
    ],
  },
  {
    district: "Bangalore",
    cities: [
      "Indiranagar","Whitefield","Koramangala","Jayanagar","BTM Layout",
      "Malleshwaram","Rajajinagar","Hebbal","Electronic City"
    ],
  },
  {
    district: "Delhi",
    cities: [
      "Connaught Place","Saket","Dwarka","Rohini","Janakpuri",
      "Karol Bagh","Lajpat Nagar","Vasant Kunj"
    ],
  },
];

const AdvancedCareAmbulanceScreen = () => {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [pickupSuggestions, setPickupSuggestions] = useState<string[]>([]);
  const [dropSuggestions, setDropSuggestions] = useState<string[]>([]);
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDropSuggestions, setShowDropSuggestions] = useState(false);

  const [ambulanceLocation, setAmbulanceLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [showMap, setShowMap] = useState(false);

  // Patient Details
  const patientName = "A. Nithya";
  const patientAge = "50";
  const patientCondition = "Heart Problem";

  useEffect(() => {
    const getLocation = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") return;

      const loc = await Location.getCurrentPositionAsync({});
      setAmbulanceLocation({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });
    };
    getLocation();
  }, []);

  const filterSuggestions = (text: string, setSuggestions: any, setShow: any) => {
    if (!text) {
      setShow(false);
      return;
    }
    const filtered: string[] = [];
    locations.forEach((loc) =>
      loc.cities.forEach((city) => {
        if (city.toLowerCase().includes(text.toLowerCase()))
          filtered.push(`${city}, ${loc.district}`);
      })
    );
    setSuggestions(filtered);
    setShow(true);
  };

  const handlePickupChange = (text: string) => {
    setPickup(text);
    filterSuggestions(text, setPickupSuggestions, setShowPickupSuggestions);
  };

  const handleDropChange = (text: string) => {
    setDrop(text);
    filterSuggestions(text, setDropSuggestions, setShowDropSuggestions);
  };

  const handleSwap = () => {
    setPickup((prev) => {
      setDrop(prev);
      return drop;
    });
    setShowPickupSuggestions(false);
    setShowDropSuggestions(false);
  };

  const isFormValid = pickup.trim() !== "" && drop.trim() !== "";

  return (
   
      <View className="flex-1 bg-white">
        <AppHeader
              title="Advanced Care Ambulance"
              subtitle="Critical-care support for serious emergencies."
              leftIcon={<ArrowLeft size={24} color="#000" />}
              rightIcon={<MessageCircle size={24} color="#000" />}
              onLeftPress={() => {
                router.back();
              }}

            /> 

        <View className=" px-4">
         

          {/* LOCATION CARD */}
          <View className="mt-5 rounded-2xl bg-[#dae7f0ff] p-3">
            {/* PICKUP */}
            <View className="flex-row items-center rounded-lg border border-[#ddd] bg-white p-3">
              <Ionicons name="location-sharp" size={18} color="green" />
              <TextInput
                placeholder="Pickup Location"
                value={pickup}
                onChangeText={handlePickupChange}
                className="ml-2 flex-1 text-[14px]"
              />
            </View>

            {showPickupSuggestions && (
              <View className="mt-1 rounded-lg bg-white border border-[#ddd]">
                <FlatList
                  data={pickupSuggestions}
                  keyExtractor={(item) => item}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      onPress={() => {
                        setPickup(item);
                        setShowPickupSuggestions(false);
                      }}
                      className="px-3 py-2"
                    >
                      <Text className="text-[14px]">{item}</Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
            )}

            {/* DROP */}
            <View className="mt-2.5 flex-row items-center rounded-lg border border-[#ddd] bg-white p-3">
              <Ionicons name="location-sharp" size={18} color="red" />
              <TextInput
                placeholder="Drop Location"
                value={drop}
                onChangeText={handleDropChange}
                className="ml-2 flex-1 text-[14px]"
              />
              <TouchableOpacity onPress={handleSwap}>
                <MaterialIcons name="swap-vert" size={22} color="#555" />
              </TouchableOpacity>
            </View>

            {showDropSuggestions && (
              <View className="mt-1 rounded-lg bg-white border border-[#ddd]">
                <FlatList
                  data={dropSuggestions}
                  keyExtractor={(item) => item}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      onPress={() => {
                        setDrop(item);
                        setShowDropSuggestions(false);
                      }}
                      className="px-3 py-2"
                    >
                      <Text className="text-[14px]">{item}</Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
            )}
          </View>

          {/* LOCATE ON MAP */}
          <TouchableOpacity
            className="mt-5 flex-row items-center px-0"
            onPress={() => setShowMap(true)}
          >
            <Ionicons name="locate-outline" size={18} color="#111" />
            <Text className="ml-2 text-[14px] text-[#111]">Locate on Map</Text>
          </TouchableOpacity>

          {showMap && ambulanceLocation && (
            <View className="mt-3 rounded-xl overflow-hidden" style={{ height: 250 }}>
              <MapView
                style={{ flex: 1 }}
                initialRegion={{
                  latitude: ambulanceLocation.latitude,
                  longitude: ambulanceLocation.longitude,
                  latitudeDelta: 0.05,
                  longitudeDelta: 0.05,
                }}
                showsUserLocation={true}
                showsMyLocationButton={true}
              >
                <Marker
                  coordinate={ambulanceLocation}
                  title="Ambulance"
                  description="Current location of the ambulance"
                  pinColor="red"
                />
              </MapView>
            </View>
          )}

          {/* FULL-WIDTH DIVIDER */}
          <View className="mt-5 h-[1px] bg-gray-300 w-full" />

          {/* PATIENT DETAILS */}
          <View className="mt-5">
            <Text className="text-[15px] font-semibold text-[#111]">Patient Details</Text>
            <View className="mt-3 rounded-xl bg-gray-200 p-3">
              <View className="w-full border border-gray-300 rounded-lg p-2 bg-gray-200">
                <Text className="text-[14px]">{patientName}</Text>
              </View>
              <View className="flex-row justify-between mt-3 space-x-3">
                <View className="border border-gray-300 rounded-lg p-2 bg-gray-200" style={{ width: 160 }}>
                  <Text className="text-[14px]">{patientCondition}</Text>
                </View>
                <View className="border border-gray-300 rounded-lg p-2 bg-gray-200" style={{ width: 160 }}>
                  <Text className="text-[14px]">{patientAge}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* BOOK NOW */}
        <View className="mt-6 py-6">
          <TouchableOpacity
            disabled={!isFormValid}
            onPress={() => isFormValid && router.push("/(tabs)/home/ambulance/ConnectingAmbulance")}
            className={`h-[52px] rounded-full items-center justify-center bg-[#facc15] ${!isFormValid ? "opacity-50" : ""}`}
          >
            <Text className="text-[16px] font-semibold text-black">Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>
  
  );
};

export default AdvancedCareAmbulanceScreen;