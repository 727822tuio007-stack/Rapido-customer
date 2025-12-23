import {  ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import AmbulanceDetailsScreen from '@/components/Screens/Ambulance/AmbulanceDetailsScreen'
// import AmbulanceDetailsScreen from '@/components/Screens/AmbulanceDetailsScreen'

export default function AmbulanceDetails(){
  return (
   <SafeAreaView className="bg-backgroundPrimary w-full h-full font-regular">
       <ScrollView
          showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 10, // 👈 gap above tabs
            }}>
                 <AmbulanceDetailsScreen/>
            </ScrollView>
    </SafeAreaView>
  )
}

