import { router } from 'expo-router'
import {
  Ambulance,
  ArrowLeft, Calendar,
  Clock,
  MapPinned,
  MessageCircle,
} from 'lucide-react-native'
import React from 'react'
import {  View } from 'react-native'
import AppHeader from '../AppHeader'
import { ListItem } from '../ListCard'

const TRIP_OPTIONS = [
  {
    id: "scheduled",
    title: "Scheduled Trips",
    subtitle: "Plan ahead and ride on time.",
    icon: Calendar,
  },
  {
    id: "hourly",
    title: "Hourly Trip",
    subtitle: "Flexible rides charged by the hour.",
    icon: Clock,
  },
  {
    id: "outstation",
    title: "Outstation Trip",
    subtitle: "Comfortable long-distance travel",
    icon: MapPinned,
  },
  {
    id: "ambulance",
    title: "Ambulance",
    subtitle: "Quick medical help, anytime.",
    icon: Ambulance,
  },
];
const TripTypeScreen = () => {
  return (
    <View>
            <AppHeader
              title="Choose Your Trip Type"
              subtitle="Select the ride option that suits your travel needs."
              leftIcon={<ArrowLeft size={24} color="#000" />}
              rightIcon={<MessageCircle size={24} color="#000" />}
              onLeftPress={() => {
                router.back();
              }}
            />  
           <View className="bg-white rounded-xl overflow-hidden">
      {TRIP_OPTIONS.map((item, index) => (
        <ListItem
          key={item.id}
          title={item.title}
          subtitle={item.subtitle}
          Icon={item.icon}
          showBorder={index !== TRIP_OPTIONS.length - 1}
          onPress={() => console.log(item.id)}
        />
      ))}
    </View>
    </View>
  )
}

export default TripTypeScreen




