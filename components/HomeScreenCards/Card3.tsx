import { router } from 'expo-router';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Images from "../../constants/Image";
const Card3 = () => {
  return (
    <View className='bg-widgetBackground2 h-[120px] mt-4 rounded-[30px] p-4 flex flex-row'>
        <View>
            <Text className='text-lg font-bold'>Emergency Contact</Text>
            <Text className='text-base text-gray-400'>Add someone you trust for quick help</Text>
            <TouchableOpacity className='mt-3 bg-brandblue px-4 py-2 rounded-full w-[150px] shadow-md' onPress={()=>{
                router.push({pathname: "/emergency-contact", params: { mode: "settings" },});
}}>
                <Text className='text-center text-base font-semibold text-white'>+ Add Contact</Text>
            </TouchableOpacity>
        </View>
        <View>
            <Image
                source={Images.Hec}
                className="w-[90px] h-[90px] absolute bottom-1  "
                resizeMode="contain"
            />
        </View>
    </View>
  )
}
export default Card3