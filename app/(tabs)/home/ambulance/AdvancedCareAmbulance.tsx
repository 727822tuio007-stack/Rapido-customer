import {  ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import AdvancedCareAmbulanceScreen from '@/components/Screens/Ambulance/AdvancedCareAmbulanceScreen'


const ConnectingAmbulance = () => {
  return (
    <SafeAreaView className="bg-backgroundPrimary w-full h-full font-regular">
       <ScrollView
          showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 100, // 👈 gap above tabs
            }}>

                 <AdvancedCareAmbulanceScreen/>
            </ScrollView>
    </SafeAreaView>
  )
}

export default ConnectingAmbulance