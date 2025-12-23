import Images from "@/constants/Image";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
    Alert,
    Dimensions,
    Image,
    ImageBackground,
    Linking,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import {
    GestureHandlerRootView,
    PanGestureHandler,
} from "react-native-gesture-handler";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
const { height } = Dimensions.get("window");

/* drag limits */
const MAX_DOWN = 0;
const MAX_UP = height * 0.35;

/* ads */
const fashionAds = [
  "https://picsum.photos/400/180?random=1",
  "https://picsum.photos/400/180?random=2",
  "https://picsum.photos/400/180?random=3",
  "https://picsum.photos/400/180?random=4",
];

const AmbulanceDetails = () => {
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputsRef = useRef<any[]>([]);
  const driverPhoneNumber = "+919876543210";
  const [currentAdIndex, setCurrentAdIndex] = useState(0);

  /* animation */
  const translateY = useSharedValue(0);
  const lastTranslateY = useSharedValue(0);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) inputsRef.current[index + 1]?.focus();
    if (!text && index > 0) inputsRef.current[index - 1]?.focus();
  };

  const callDriver = () => {
    Linking.openURL(`tel:${driverPhoneNumber}`).catch(() =>
      Alert.alert("Error", "Failed to initiate call")
    );
  };

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const onGestureEvent = (event: any) => {
    const newTranslateY =
      lastTranslateY.value + event.nativeEvent.translationY;
    translateY.value = Math.max(MAX_DOWN, Math.min(MAX_UP, newTranslateY));
  };

  const onGestureEnd = () => {
    translateY.value = withSpring(
      translateY.value > MAX_UP / 2 ? MAX_UP : MAX_DOWN,
      { damping: 22, stiffness: 150 }
    );
    lastTranslateY.value = translateY.value;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAdIndex((prev) => (prev + 1) % fashionAds.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
     

      <GestureHandlerRootView className="flex-1">
        <View className="flex-1">
          {/* 🌍 FULL SCREEN MAP BACKGROUND */}
          <ImageBackground
            source={Images.Bgmap}
            resizeMode="cover"
            className="absolute inset-0"
          />

          {/* overlay */}
          <View className="absolute inset-0 bg-black/20" />

          <SafeAreaView className="flex-1">
            <PanGestureHandler
              onGestureEvent={onGestureEvent}
              onEnded={onGestureEnd}
            >
              <Animated.View
                style={animatedCardStyle}
                className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[24px] max-h-[90%] py-4 elevation-12"
              >
                <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
                  {/* drag bar */}
                  <View className="w-[50px] h-[4px] bg-[#cfcfcf] self-center rounded-[2px] mb-2" />

                  <Text className="text-center text-[16px] my-[10px]">
                    Just{" "}
                    <Text className="text-[#3b82f6] font-semibold">1 min</Text>{" "}
                    stay Calm
                  </Text>

                  {/* DRIVER CARD */}
                  <View className="m-4 border border-[#ddd] rounded-[12px] p-3">
                    <View className="flex-row">
                      <Image
                        source={Images.Driver}
                        className="w-[36px] h-[36px] rounded-full"
                      />

                      <View className="flex-1 ml-[10px]">
                        <View className="flex-row justify-between">
                          <Text className="font-semibold text-red-700">Mohan Raj</Text>

                          <View className="flex-row items-center">
                            <Text className="mr-1">PIN</Text>
                            {otp.map((digit, index) => (
                              <TextInput
                                key={index}
                                ref={(ref) =>
                                  (inputsRef.current[index] = ref)
                                }
                                keyboardType="number-pad"
                                maxLength={1}
                                value={digit}
                                onChangeText={(text) =>
                                  handleChange(text, index)
                                }
                                className="w-[26px] h-[26px] border border-[#ccc] rounded-[6px] text-center mx-[2px]"
                              />
                            ))}
                          </View>
                        </View>

                        <Text className="text-[12px] text-[#777]">⭐ 4.6</Text>
                      </View>
                    </View>

                    <Text className="text-[12px] text-[#555] mt-[6px]">
                      White Tour S CNG Taxi •{" "}
                      <Text className="font-bold">TN86578</Text> • Green Vehicle
                    </Text>

                    <View className="flex-row mt-[10px]">
                      <TouchableOpacity
                        onPress={callDriver}
                        className="flex-1 border p-2 rounded-[8px] mr-[6px] items-center"
                      >
                        <Text className="font-medium">Call</Text>
                      </TouchableOpacity>

                      <TouchableOpacity className="flex-1 border p-2 rounded-[8px] ml-[6px] items-center">
                        <Text className="font-medium">Chat</Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* PICKUP */}
                  <View className="mx-4 bg-[#f3f8fa] rounded-[12px] p-[10px]">
                    <View className="flex-row items-center">
                      <Image
                        source={Images.Pickup}
                        className="w-[18px] h-[18px] mr-2"
                      />
                      <Text className="font-semibold">Pickup Details</Text>
                    </View>

                    <Text className="ml-[26px] text-[12px]">
                      C block, Sree Narayana Complex, Velachery
                    </Text>

                    <TouchableOpacity
                      onPress={() => router.push("/trip-details")}
                      className="border rounded-[8px] p-2 mt-2 items-center"
                    >
                      <Text className="font-medium">Trip Details</Text>
                    </TouchableOpacity>
                  </View>

                  {/* AD */}
                  <View className="m-4 rounded-[12px] overflow-hidden">
                    <Image
                      source={{ uri: fashionAds[currentAdIndex] }}
                      resizeMode="cover"
                      className="w-full h-[180px]"
                    />
                  </View>
                </ScrollView>
              </Animated.View>
            </PanGestureHandler>

            {/* LOCATION MARKER */}
            <View className="absolute right-[20px] bottom-[580px] items-center justify-center">
              <View className="w-[44px] h-[44px] rounded-full bg-white items-center justify-center elevation-6" />
              <Image
                source={Images.Location}
                className="w-[28px] h-[28px] absolute"
              />
            </View>

            {/* SOS */}
            <TouchableOpacity className="absolute right-[20px] bottom-[630px]">
              <View className="w-[44px] h-[44px] rounded-full bg-white items-center justify-center elevation-6">
                <Image
                  source={Images.Sos}
                  className="w-[26px] h-[26px]"
                />
              </View>
            </TouchableOpacity>
          </SafeAreaView>
        </View>
      </GestureHandlerRootView>
    </>
  );
};

export default AmbulanceDetails;