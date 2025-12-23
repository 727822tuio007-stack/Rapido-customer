import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const profile = () => {
  return (
     <SafeAreaView className="bg-backgroundPrimary w-full h-full font-regular">
            <View>
            <Text>profile</Text>
            </View>
     </SafeAreaView>
  )
}

export default profile