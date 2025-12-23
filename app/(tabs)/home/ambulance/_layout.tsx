import React from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'react-native'

const _layout = () => {
  return (
    <>
     <Stack screenOptions={{ headerShown: false }}/>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
    
    </>
  )
}

export default _layout