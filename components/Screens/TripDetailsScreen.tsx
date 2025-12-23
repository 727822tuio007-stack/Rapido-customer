import { Stack } from "expo-router";
import React, { useState } from "react";
import {
    Dimensions,
    Image,
    ImageBackground,
    Text,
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
import Images from "@/constants/Image";
const { height, width } = Dimensions.get("window");

/* Drag limits */
const CARD_HEIGHT = height * 0.75; // 3/4 of screen
const INITIAL_OFFSET = 280; // initial bottom offset
const MAX_DOWN = INITIAL_OFFSET; // card fully down
const MAX_UP = -CARD_HEIGHT + 50 + INITIAL_OFFSET; // card dragged up, leave 50px visible from top

const driver = {
  name: "Mohan Raj",
  avatar: Images.Driver,
  vehicle: "White Tour S CNG Taxi",
  reg: "TN86578",
  color: "Green Vehicle",
};

const TripDetailsScreen = () => {
//   const router = useRouter();

  const [pickup] = useState(
    "C Block, Sree Narayana Complex, 254/3, SPIC N..."
  );
  const [drop] = useState("Vadapalani, Chennai, Tamil Nadu, India");
  const [fare] = useState("$203");

  const translateY = useSharedValue(MAX_DOWN);
  const lastTranslateY = useSharedValue(MAX_DOWN);

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const onGestureEvent = (event: any) => {
    const newTranslateY =
      lastTranslateY.value + event.nativeEvent.translationY;
    translateY.value = Math.max(MAX_UP, Math.min(MAX_DOWN, newTranslateY));
  };

  const onGestureEnd = () => {
    translateY.value = withSpring(
      translateY.value < (MAX_DOWN + MAX_UP) / 2 ? MAX_UP : MAX_DOWN,
      { damping: 22, stiffness: 150 }
    );
    lastTranslateY.value = translateY.value;
  };

  return (
    <>

      <GestureHandlerRootView className="flex-1">
        <View className="flex-1">
          {/* Full-screen background */}
          <ImageBackground
            source={Images.Bgmap}
            resizeMode="cover"
            className="absolute inset-0"
          />

          {/* Overlay */}
          <View className="absolute inset-0 bg-black/20" />

          {/* Location marker */}
          <View className="absolute right-5 bottom-[150px]">
            <Image
              source={Images.Location}
              className="w-[28px] h-[28px]"
            />
          </View>

          {/* SOS button */}
          <TouchableOpacity className="absolute right-5 bottom-[200px] w-[44px] h-[44px] rounded-full bg-white items-center justify-center elevation-4">
            <Image
              source={Images.Sos}
              className="w-[24px] h-[24px]"
            />
          </TouchableOpacity>

          {/* Draggable Bottom Card */}
          <PanGestureHandler
            onGestureEvent={onGestureEvent}
            onEnded={onGestureEnd}
          >
            <Animated.View
              style={[
                animatedCardStyle,
                {
                  height: CARD_HEIGHT,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: -4 },
                  shadowOpacity: 0.25,
                  shadowRadius: 5,
                  elevation: 10, // Android shadow
                },
              ]}
              className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[20px] p-4"
            >
              {/* Drag bar */}
              <View className="w-[40px] h-[4px] rounded-[2px] bg-[#ccc] self-center mb-3" />

              {/* Card Header */}
              <Text className="text-center text-[18px] font-semibold mb-4">
                Trip Details
              </Text>

              {/* Driver */}
              <View className="flex-row mb-4">
                <Image
                  source={driver.avatar}
                  className="w-[48px] h-[48px] rounded-full"
                />
                <View className="ml-[10px] justify-center">
                  <View className="mt-2">
                    <View className="flex-row items-center mb-1">
                      <View
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: "#000",
                          marginRight: 6,
                        }}
                      />
                      <Text className="text-[12px] text-[#777]">{driver.vehicle}</Text>
                    </View>
                    <View className="flex-row items-center mb-1">
                      <View
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: "#000",
                          marginRight: 6,
                        }}
                      />
                      <Text className="text-[12px] text-[#777]">{driver.reg}</Text>
                    </View>
                    <View className="flex-row items-center">
                      <View
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: "#000",
                          marginRight: 6,
                        }}
                      />
                      <Text className="text-[12px] text-[#777]">{driver.color}</Text>
                    </View>
                  </View>
                </View>
              </View>

              {/* Route */}
              <View className="flex-row mb-4">
                {/* Dots and connecting line */}
                <View className="w-[20px] items-center">
                  {/* Green dot for pickup */}
                  <View className="w-[10px] h-[10px] rounded-full bg-green-600" />
                  {/* Vertical dotted line */}
                  <View className="flex-1 border-l border-dotted border-[#aaa] my-1" />
                  {/* Red dot for drop */}
                  <View className="w-[10px] h-[10px] rounded-full bg-red-600" />
                </View>

                {/* Location details */}
                <View className="ml-[10px] flex-1 justify-start">
                  {/* Pickup */}
                  <View>
                    <Text className="font-semibold">C Block</Text>
                    <Text className="text-[12px] text-[#777]">{pickup}</Text>
                  </View>

                  {/* Drop */}
                  <View className="mt-4">
                    <Text className="font-semibold">Vadapalani</Text>
                    <Text className="text-[12px] text-[#777]">{drop}</Text>
                  </View>
                </View>
              </View>

              {/* Full-width Divider */}
              <View
                style={{
                  height: 1,
                  backgroundColor: "#ddd",
                  width: width,
                  alignSelf: "center",
                  marginVertical: 12,
                }}
              />

              {/* Fare */}
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-[14px] font-semibold">Total Fare</Text>
                <View className="flex-row items-center">
                  <Text className="text-[16px] font-bold text-[#2563eb]">{fare}</Text>
                  <Image
                    source={Images.DropDown}
                    className="w-[16px] h-[16px] ml-1"
                  />
                </View>
              </View>

              {/* Buttons */}
              <View className="flex-row">
                <TouchableOpacity className="flex-1 border border-[#ccc] rounded-[8px] p-3 items-center mr-[10px]">
                  <Text className="font-semibold">Cancel Ride</Text>
                </TouchableOpacity>

                <TouchableOpacity className="flex-1 bg-[#facc15] rounded-[8px] p-3 items-center">
                  <Text className="font-semibold">Pay to driver</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          </PanGestureHandler>
        </View>
      </GestureHandlerRootView>
    </>
  );
};

export default TripDetailsScreen;