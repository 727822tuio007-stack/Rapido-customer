import TripTypeScreen from '@/components/Screens/TripTypeScreen'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const triptype = () => {
  return (
     <SafeAreaView className="bg-backgroundPrimary w-full h-full font-regular">
          <TripTypeScreen />
    </SafeAreaView>
  )
}

export default triptype