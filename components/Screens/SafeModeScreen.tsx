import { router } from 'expo-router';
import {
    AlertTriangle,
    ArrowLeft,
    MapPin,
    MessageCircle,
    ShieldCheck,
    UserCheck,
    UserPlus,
} from "lucide-react-native";
import React from 'react';
import { View } from 'react-native';
import AppHeader from '../AppHeader';
import { ListItem } from '../ListCard';
const SAFETY_OPTIONS = [
  {
    id: "women_safety",
    title: "Women Safety Mode",
    subtitle: "Extra protection.",
    icon: ShieldCheck,
  },
  {
    id: "elderly_safety",
    title: "Elderly Safety Mode",
    subtitle: "Care for seniors.",
    icon: UserCheck,
  },
  {
    id: "emergency_contact",
    title: "Emergency Contact",
    subtitle: "Your trusted person.",
    icon: UserPlus,
  },
  {
    id: "live_location",
    title: "Live Location",
    subtitle: "Share your live location.",
    icon: MapPin,
  },
  {
    id: "sos",
    title: "SOS",
    subtitle: "Emergency help.",
    icon: AlertTriangle,
  },
] as const;
const SafeModeScreen = () => {
  return (
    <View>
            <AppHeader
              title="Safety Zone"
              subtitle="Set safe boundaries for your trips."
              leftIcon={<ArrowLeft size={24} color="#000" />}
              rightIcon={<MessageCircle size={24} color="#000" />}
              onLeftPress={() => {
                router.back();
              }}
            />  
           <View className="bg-white rounded-xl overflow-hidden">
      {SAFETY_OPTIONS.map((item, index) => (
        <ListItem
          key={item.id}
          title={item.title}
          subtitle={item.subtitle}
          Icon={item.icon}
          showBorder={index !== SAFETY_OPTIONS.length - 1}
          onPress={() => console.log(item.id)}
        />
      ))}
    </View>
    </View>
  )
}

export default SafeModeScreen