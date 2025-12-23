import AppHeader from "@/components/AppHeader";
import Popup from "@/components/Popup";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { router } from "expo-router";
import { ArrowLeft, MessageCircle } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from "react-native";

/* ---------------- TEMP LOCATIONS ---------------- */
const locations = [
  {
    district: "Chennai",
    cities: [
      "Anna Nagar","T. Nagar","Adyar","Velachery","Besant Nagar","Mylapore","Porur","Vadapalani","Guindy","Chromepet",
      "Thiruvanmiyur","Royapettah","Alwarpet","Kilpauk","Kodambakkam","Nungambakkam","Purasawalkam","Ambattur","Perambur","Avadi"
    ],
  },
  {
    district: "Bangalore",
    cities: [
      "MG Road","Indiranagar","Koramangala","Whitefield","Jayanagar","Basavanagudi","Malleshwaram","Rajajinagar","Hebbal","Banashankari",
      "Kalyan Nagar","Hosur Road","Yelahanka","Electronic City","BTM Layout","Ulsoor","Shivajinagar","RT Nagar","KR Puram","Seshadripuram"
    ],
  },
  {
    district: "Delhi",
    cities: [
      "Connaught Place","Saket","Dwarka","Rohini","Janakpuri","Lajpat Nagar","Karol Bagh","Pitampura","Vasant Kunj","Shahdara",
      "Nehru Place","Mayur Vihar","Ashok Vihar","Greater Kailash","Punjabi Bagh","East Patel Nagar","West Patel Nagar","Rajouri Garden","Civil Lines","Hauz Khas"
    ],
  }
];

const AmbulanceRequest = () => {
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropLocation, setDropLocation] = useState("");
  const [pickupSuggestions, setPickupSuggestions] = useState<string[]>([]);
  const [dropSuggestions, setDropSuggestions] = useState<string[]>([]);
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDropSuggestions, setShowDropSuggestions] = useState(false);
  const [ambulanceLocation, setAmbulanceLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [eta, setEta] = useState(0);
  const [popupVisible, setPopupVisible] = useState(false);

  useEffect(() => setPopupVisible(true), []);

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

  /* ---------- FILTER SUGGESTIONS ---------- */
  const filterSuggestions = (text: string, setSuggestions: any, setShow: any) => {
    if (!text) return setShow(false);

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
    setPickupLocation(text);
    filterSuggestions(text, setPickupSuggestions, setShowPickupSuggestions);
  };

  const handleDropChange = (text: string) => {
    setDropLocation(text);
    filterSuggestions(text, setDropSuggestions, setShowDropSuggestions);
  };

  /* ---------- 🔁 SWAP PU / DL ---------- */
  const handleSwapLocations = () => {
    if (!pickupLocation && !dropLocation) return;

    setPickupLocation(dropLocation);
    setDropLocation(pickupLocation);

    setShowPickupSuggestions(false);
    setShowDropSuggestions(false);
  };

  /* ---------- ETA ---------- */
  const getDistance = (loc1: any, loc2: any) => {
    const toRad = (v: number) => (v * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(loc2.latitude - loc1.latitude);
    const dLon = toRad(loc2.longitude - loc1.longitude);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(loc1.latitude)) *
      Math.cos(toRad(loc2.latitude)) *
      Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  useEffect(() => {
    if (!ambulanceLocation || !pickupLocation) return;
    const pickupCoordinates = { latitude: 13.0827, longitude: 80.2707 };
    const distance = getDistance(ambulanceLocation, pickupCoordinates);
    setEta(Math.max(1, Math.round((distance / 40) * 60)));
  }, [ambulanceLocation, pickupLocation]);

  const isFormValid = pickupLocation.trim() !== "" && dropLocation.trim() !== "";

  return (<>
        <Popup visible={popupVisible} onClose={() => setPopupVisible(false)} />
    <TouchableWithoutFeedback
      onPress={() => {
        Keyboard.dismiss();
        setShowPickupSuggestions(false);
        setShowDropSuggestions(false);
      }}
    >
      <View className="flex-1 bg-white">
          <AppHeader
              title="Request an Ambulance"
              subtitle="Quick medical help, anytime."
              leftIcon={<ArrowLeft size={24} color="#000" />}
              rightIcon={<MessageCircle size={24} color="#000" />}
              onLeftPress={() => {
                router.back();
              }}

            /> 

            <View>
              <View className="mt-10 mb-8 items-center">
            <Text className="text-[16px] font-bold">
              Need Medical Help Now?
            </Text>
          </View>

          {/* LOCATION CARD */}
          <View className="mx-4 rounded-2xl bg-[#dae7f0ff] p-3">
            {/* Pickup */}
            <View className="flex-row items-center rounded-lg border border-[#ddd] bg-white p-3">
              <Ionicons name="location-sharp" size={18} color="green" />
              <TextInput
                placeholder="Pickup Location"
                value={pickupLocation}
                onChangeText={handlePickupChange}
                className="ml-2 flex-1 text-[14px]"
              />
            </View>

            {showPickupSuggestions && (
              <FlatList
                className="mt-1 max-h-[200px] rounded-lg border border-[#ddd] bg-[#f0f0f0]"
                data={pickupSuggestions}
                scrollEnabled={false}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() => {
                      setPickupLocation(item);
                      setShowPickupSuggestions(false);
                    }}
                    className="border-b border-[#ddd] px-3 py-2"
                  >
                    <Text>{item}</Text>
                  </TouchableOpacity>
                )}
              />
            )}

            {/* Drop */}
            <View className="mt-2.5 flex-row items-center rounded-lg border border-[#ddd] bg-white p-3">
              <Ionicons name="location-sharp" size={18} color="red" />
              <TextInput
                placeholder="Drop Location"
                value={dropLocation}
                onChangeText={handleDropChange}
                className="ml-2 flex-1 text-[14px]"
              />

              {/* 🔁 WORKING SWAP */}
              <TouchableOpacity onPress={handleSwapLocations}>
                <MaterialIcons name="swap-vert" size={22} color="#555" />
              </TouchableOpacity>
            </View>

            {showDropSuggestions && (
              <FlatList
                className="mt-1 max-h-[200px] rounded-lg border border-[#ddd] bg-[#f0f0f0]"
                scrollEnabled={false}
                data={dropSuggestions}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() => {
                      setDropLocation(item);
                      setShowDropSuggestions(false);
                    }}
                    className="border-b border-[#ddd] px-3 py-2"
                  >
                    <Text>{item}</Text>
                  </TouchableOpacity>
                )}
              />
            )}
          </View>

          {/* LOCATE ON MAP */}
          <TouchableOpacity
    
            onPress={() => router.push("/(tabs)/home/ambulance/MapViewPage")}
            className="mt-3 flex-row items-center mx-4"
          >
            <Ionicons name="location-outline" size={20} color="#555" />
            <Text className="ml-1.5 text-[#555]">Locate on Map</Text>
          </TouchableOpacity>

          <View className="my-2 h-[1px] w-full bg-gray-300" />

          <Text className="mt-2.5 text-center font-semibold text-red-500">
            Ambulance will be there in : {eta} min
          </Text>
            </View>


        {/* BOTTOM */}
        <View className="px-4 pb-3">
          <TouchableOpacity
            disabled={!isFormValid}
         
            onPress={() => router.push("/home/ambulance/ConnectingAmbulance")}
            className={`mt-3 items-center rounded-xl bg-[#FACC15] py-3.5 ${
              !isFormValid ? "opacity-50" : ""
            }`}
          >
            <Text className="text-[16px] font-semibold text-black">
              Book Now
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="mt-2.5 flex-row items-center justify-center"
            onPress={() => router.push("/(tabs)/home/ambulance/AdvancedCareAmbulance")}
          >
            <Text className="mr-1 text-[14px] font-medium text-[#2563eb]">
              Advanced Options
            </Text>
            <Ionicons name="chevron-forward" size={16} color="#2563eb" />
          </TouchableOpacity>
        </View>

      </View>

    </TouchableWithoutFeedback>
  </>

  );
};

export default AmbulanceRequest;