import {  ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import ConnectingAmbulanceScreen from '@/components/Screens/Ambulance/ConnectingAmbulanceScreen'

const ConnectingAmbulance = () => {
  return (
    <SafeAreaView className="bg-backgroundPrimary w-full h-full font-regular">
       <ScrollView
          showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 10, // 👈 gap above tabs
            }}>

                 <ConnectingAmbulanceScreen/>
            </ScrollView>
    </SafeAreaView>
  )
}

export default ConnectingAmbulance