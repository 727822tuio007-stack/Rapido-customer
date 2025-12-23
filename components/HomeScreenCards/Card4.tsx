import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Images from "../../constants/Image";
const Card4 = () => {
  return (
     <View className="mt-4">
       <Text className="text-lg font-semibold mb-3">
             Exclusive deals for you 
       </Text>
        <View className='bg-widgetBackground2 h-[140px] rounded-[30px] p-4 flex flex-row'>
               <View>
                  
                   <Text className='text-base text-gray-400'>Invite your friends to Raido</Text>
                   <Text className='text-sm font-bold'>Get 5% off on all rides for 7 days</Text>

                  <TouchableOpacity className="mt-3 border border-gray-300 px-4 rounded-full w-[120px] shadow-md ">
                    <Text className="text-center text-sm py-1 text-gray-700">
                        INVITE CODE
                    </Text>
                </TouchableOpacity>

                   
                   <TouchableOpacity className='mt-3 bg-brandblue px-4  rounded-full w-[120px] shadow-md'>
                       <Text className='text-center text-sm py-1 text-white'>Share invite link</Text>
                   </TouchableOpacity>
               </View>
               <View>
                   <Image
                       source={Images.Gift}
                       className="w-[150px] h-[150px] absolute "
                       resizeMode="contain"
                   />
               </View>
           </View>
    </View>
  )
}

export default Card4