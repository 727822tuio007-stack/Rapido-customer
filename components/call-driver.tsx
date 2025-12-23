import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Linking,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Images from "@/constants/Image";
const CallDriver = () => {
//   const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputsRef = useRef<any[]>([]);
  const driverPhoneNumber = "+919876543210";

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

  return (
    <View className="flex-1">
      <ImageBackground
        source={Images.Bgmap}
        resizeMode="cover"
        className="flex-1 w-full h-full"
      >
        {/* Overlay */}
        <View className="absolute inset-0 bg-black/20 z-0" />

        <SafeAreaView className="flex-1">
          {/* Bottom Card */}
          <View className="absolute bottom-[-20px] left-0 right-0 w-full bg-white rounded-t-[24px] py-4 max-h-[90%] border border-[#ddd] shadow-black shadow-offset-[0px_-6px] shadow-opacity-25 shadow-radius-[8px] elevation-12 z-[1]">
            <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
              <View className="w-[50px] h-[4px] bg-[#cfcfcf] rounded-[2px] self-center mb-2" />

              <Text className="text-[16px] font-medium text-center my-3">
                Just{" "}
                <Text className="text-[#3b82f6] font-semibold">1 min</Text> stay
                Calm
              </Text>

              {/* Driver Card */}
              <View className="mx-4 rounded-[12px] p-3 mb-5 border border-[#ddd] bg-white">
                <View className="mb-[10px]">
                  <View className="flex-row">
                    <View className="w-[44px] items-center">
                      <Image
                        source={Images.Driver}
                        className="w-[36px] h-[36px] rounded-full"
                      />
                    </View>

                    <View className="flex-1 ml-2">
                      <View className="flex-row justify-between items-center">
                        <Text className="text-[14px] font-semibold">
                          Mohan Raj
                        </Text>

                        <View className="flex-row items-center">
                          <Text className="text-[13px] font-semibold mr-1">
                            PIN
                          </Text>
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
                              className="w-[26px] h-[26px] border border-[#ccc] rounded-[6px] mx-[2px] text-center font-semibold text-[#3b82f6]"
                            />
                          ))}
                        </View>
                      </View>

                      <Text className="text-[12px] text-[#777] mt-[2px]">
                        ⭐ 4.6
                      </Text>
                    </View>
                  </View>

                  <Text className="text-[12px] text-[#555] mt-1">
                    White Tour S CNG Taxi
                    <Text className="text-[#999] mx-[6px]"> • </Text>
                    <Text className="font-bold text-black">TN86578</Text>
                    <Text className="text-[#999] mx-[6px]"> • </Text>
                    Green Vehicle
                  </Text>
                </View>

                <View className="flex-row mt-[10px]">
                  <TouchableOpacity
                    onPress={callDriver}
                    className="flex-1 border border-[#ccc] py-[6px] rounded-[8px] mr-2 items-center"
                  >
                    <Text className="font-medium text-black">Call</Text>
                  </TouchableOpacity>

                  <TouchableOpacity className="flex-1 border border-[#ccc] py-[6px] rounded-[8px] ml-2 items-center">
                    <Text className="font-medium text-black">Chat</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Pickup + Trip */}
              <View className="mx-4 mb-3 p-2 bg-[#f3f8fa] rounded-[12px]">
                <View className="flex-row items-center">
                  <Image
                    source={Images.Pickup}
                    className="w-[18px] h-[18px] mr-2"
                  />
                  <Text className="text-[14px] font-semibold">
                    Pickup Details
                  </Text>
                </View>

                <Text className="text-[12px] text-[#555] mt-[2px] ml-[26px] mb-2">
                  C block, Sree Narayana Complex, Velachery
                </Text>

                <TouchableOpacity className="border border-[#ccc] rounded-[8px] py-2 items-center bg-white">
                  <Text className="font-medium text-black text-[14px]">
                    Trip Details
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Ad Banner */}
              <View className="mx-4 mt-5 rounded-[12px] overflow-hidden border border-[#ddd]">
                <Image
                  source={Images.Fashion}
                  className="w-full h-[180px]"
                  resizeMode="cover"
                />
              </View>
            </ScrollView>
          </View>

          {/* Location Marker */}
          <View className="absolute bottom-[580px] right-5 items-center justify-center z-10">
            <View className="absolute w-[40px] h-[40px] bg-white rounded-full opacity-90 z-[9]" />
            <Image
              source={Images.Location}
              className="w-[28px] h-[28px] z-10"
            />
          </View>

          {/* SOS Button */}
          <TouchableOpacity className="absolute bottom-[630px] right-5 z-10">
            <View className="w-[40px] h-[40px] rounded-full bg-white items-center justify-center elevation-8">
              <Image
                source={Images.Sos}
                className="w-[30px] h-[30px]"
                resizeMode="contain"
              />
            </View>
          </TouchableOpacity>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
};

export default CallDriver;