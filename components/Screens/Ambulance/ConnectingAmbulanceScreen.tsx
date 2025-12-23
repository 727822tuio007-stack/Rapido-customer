import Images from "@/constants/Image";
import { router } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
    Animated,
    Dimensions,
    Image,
    ImageBackground,
    Text,
    View
} from "react-native";
/* ✅ Hides Expo Router header WITHOUT Stack */
export const options = {
  headerShown: false,
};

const { width, height } = Dimensions.get("window");

const ConnectingAmbulanceScreen = () => {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false,
    }).start(() => {
    
      router.push("/(tabs)/home/ambulance/AmbulanceDetails");
    });
  }, []);

  const progressBarWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <>
      {/* ✅ Fully hide status bar for immersive map */}
     

      {/* ✅ Full-screen background map */}
      <ImageBackground
        source={Images.Bgmap}
        style={{ width, height }}
        resizeMode="cover"
      >
        {/* Bottom Card */}
        <View
          className="
            absolute bottom-5 w-full bg-white
            rounded-t-[24px]
            px-10 py-10
            items-center
            min-h-[200px]
          "
          style={{
            shadowOffset: { width: 0, height: -6 },
            shadowOpacity: 0.3,
            shadowRadius: 10,
            elevation: 15,
          }}
        >
          {/* Card Header */}
          <Text className="text-[16px] font-semibold mb-3">
            Connecting with nearby ambulance
          </Text>

          {/* Progress Bar */}
          <View className="w-[75%] h-[6px] bg-[#e5e7eb] rounded-[6px] overflow-hidden mb-4">
            <Animated.View
              className="h-full bg-[#3b82f6]"
              style={{ width: progressBarWidth }}
            />
          </View>

          {/* Illustration */}
          <Image
            source={Images.Search}
            className="w-[220px] h-[120px]"
            resizeMode="contain"
          />
        </View>
      </ImageBackground>
    </>
  );
};

export default ConnectingAmbulanceScreen;