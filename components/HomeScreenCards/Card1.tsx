import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Images from "../../constants/Image";
import { router } from 'expo-router';


const Card1 = () => {
  return (
    <View >
        <Text className="text-lg font-semibold mb-3">
          What You’re Looking For
        </Text>

        <View className="flex-row justify-between">
          {/* LEFT CARD */}
          <View className=" flex flex-col gap-3 w-[48%]">
              {/* ambulance */}
            <TouchableOpacity
            onPress={()=>{router.push('/(tabs)/home/ambulance')}}
             className="h-[100px] bg-widgetBackground rounded-xl p-2 flex">
              <Text className="text-xs text-gray-400">Coming Soon</Text>
              <Text className="text-base text-clip font-bold mt-1">
                Ambulance
              </Text>

              <Image
                source={Images.Ambulance}
                className="absolute bottom-1 right-2 w-[80px] h-[60px]"
                resizeMode="contain"
              />
            </TouchableOpacity>
              {/* safetymode */}
             <TouchableOpacity
            onPress={()=>{router.push('/(tabs)/home/safety-mode')}}
             className="h-[100px] bg-widgetBackground rounded-xl p-4 relative">
              <Text className="text-xs text-gray-400">Ride with confidence</Text>
              <Text className="text-base text-clip font-bold mt-1">
                Safety{"\n"}Mode
              </Text>

              <Image
                source={Images.SafetyMode}
                className="absolute bottom-1 right-2 w-[80px] h-[60px]"
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          {/* RIGHT CARD */}
          <View className="w-[48%] flex flex-col gap-3">
            {/* trip type */}
            <TouchableOpacity
            onPress={()=>{router.push('/(tabs)/home/trip-type')}} 
            className="h-[70px] bg-widgetBackground rounded-xl p-2 flex">
              <Text className="text-xs  text-gray-400">Ways to travel</Text>
              <Text className="text-base text-clip font-bold mt-1">
                Trip Type
              </Text>

              <Image
                source={Images.TripType}
                className="absolute  right-2 w-[80px] h-[70px] opacity-70"
                resizeMode="contain"
              />
            </TouchableOpacity>
            {/* ride now */}
            <TouchableOpacity
            onPress={()=>{router.push('/(tabs)/home/ride-now')}}
            className="h-[60px] bg-widgetBackground rounded-xl p-2 flex ">
              <Text className="text-xs mt-1 text-gray-400">Ride in a tap</Text>
              <Text className="text-base text-clip font-bold mt-1">
                Ride Now
              </Text>

              <Image
                source={Images.RideNow}
                className="absolute right-2 
                w-[90px] h-[90px] opacity-70"
                resizeMode="contain"
              />
            </TouchableOpacity>
            {/* all services */}
             <TouchableOpacity
            onPress={()=>{router.push('/(tabs)/home/all-service')}} className="h-[60px] bg-widgetBackground rounded-xl p-2 flex  justify-center overflow-auto">
             
               <Text className="text-xs text-gray-400">Everything you need</Text>
              <Text className="text-base text-clip font-bold mt-1">
                All Services
              </Text>
             

              <Image
                source={Images.AllService}
                className="absolute  right-2 w-[50px] h-[50px] opacity-70"
                resizeMode="contain"
              />
            </TouchableOpacity>

          </View>
        </View>
      </View>
  )
}

export default Card1