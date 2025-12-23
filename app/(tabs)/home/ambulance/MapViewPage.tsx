import MapViewComponent from '@/components/MapView'
import React from 'react'
import { ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const MapViewPage = () => {
  return (
     <SafeAreaView className="bg-backgroundPrimary w-full h-full font-regular">
           <ScrollView
              showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                  paddingBottom: 10, // 👈 gap above tabs
                }}>
    
                     <MapViewComponent/>
                </ScrollView>
        </SafeAreaView>
  )
}

export default MapViewPage