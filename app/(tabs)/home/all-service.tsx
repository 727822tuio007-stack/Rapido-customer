import AllServiceScreen from '@/components/Screens/AllServiceScreen'
import React from 'react'
import { ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const allservice = () => {
  return (
    <SafeAreaView className="bg-backgroundPrimary w-full h-full font-regular">
    <ScrollView
    showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: 100, // 👈 gap above tabs
      }}>
      <AllServiceScreen />
    </ScrollView>
    </SafeAreaView>
  )
}

export default allservice