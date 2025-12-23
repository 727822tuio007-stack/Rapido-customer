import AmbulanceRequest from '@/components/Screens/Ambulance/AmbulanceRequestScreen';
import { useDoubleBackExit } from '@/hooks/useDoubleBackExit';
import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function index()
{
  useDoubleBackExit();
  return (
    <SafeAreaView className="bg-backgroundPrimary w-full h-full font-regular">
       <ScrollView
          showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 10, // 👈 gap above tabs
            }}>

                 <AmbulanceRequest/>
            </ScrollView>
    </SafeAreaView>
  )
}
