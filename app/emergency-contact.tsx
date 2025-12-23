
import EmergencyContactScreen from '@/components/Screens/EmergencyContactScreen'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const emergencycontact = () => {
  return (
     <SafeAreaView className="bg-backgroundPrimary w-full h-full font-regular">
        <EmergencyContactScreen/>
     </SafeAreaView>
  )
}

export default emergencycontact