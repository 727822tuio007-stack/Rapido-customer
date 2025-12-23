import HomeScreen from '@/components/Screens/HomeScreen';
import { useDoubleBackExit } from '@/hooks/useDoubleBackExit';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function index()
{
  useDoubleBackExit();
  return (
    <SafeAreaView className="bg-backgroundPrimary w-full h-full font-regular">
      <HomeScreen/>  
    </SafeAreaView>
  )
}
