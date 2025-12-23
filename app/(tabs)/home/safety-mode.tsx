import SafeModeScreen from '@/components/Screens/SafeModeScreen'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const safetymode = () => {
  return (
     <SafeAreaView className="bg-backgroundPrimary w-full h-full font-regular">
          <SafeModeScreen />
    </SafeAreaView>
  )
}

export default safetymode