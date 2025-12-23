import Images from '@/constants/Image';
import { router } from 'expo-router';
import { ArrowLeft, MessageCircle } from 'lucide-react-native';
import React from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import AppHeader from '../AppHeader';


export const RIDE_OPTIONS = [
  {
    id: "auto",
    title: "Auto",
    image: Images.Auto,
    cardClassName: "bg-widgetBackground",
    imageClassName: "w-16 h-16",
  },
  {
    id: "bike",
    title: "Pink Auto",
    image: Images.PinkAuto,
    cardClassName: "bg-widgetBackground",
    imageClassName: "w-16 h-16",
  },
  {
    id: "hatchback",
    title: "Hatchback",
    image: Images.Hatchback,
    cardClassName: "bg-widgetBackground",
    imageClassName: "w-14 h-14",
  },
  {
    id: "sedan",
    title: "Sedan",
    image: Images.Sedan,
    cardClassName: "bg-widgetBackground",
    imageClassName: "w-14 h-14",
  },
  {
    id: "suv",
    title: "SUV",
    image: Images.SUV,
    cardClassName: "bg-widgetBackground",
    imageClassName: "w-14 h-14",
  },
] as const;

export const TRIP_OPTIONS = [
  {
    id: "outstation",
    title: "Outstation Trip",
    image: Images.Outstation,
    cardClassName: "bg-widgetBackground2",
    imageClassName: "w-20 h-16",
  },
  {
    id: "hourly",
    title: "Hourly Trip",
    image: Images.HourlyTrip,
    cardClassName: "bg-green-50",
    imageClassName: "w-[100px] h-[100px]",
  },
  {
    id: "scheduled",
    title: "Scheduled Trip",
    image: Images.ScheduledTrip,
    cardClassName: "bg-widgetBackground",
    imageClassName: "w-20 h-16",
  },
] as const;

export const EMERGENCY_SAFETY_OPTIONS = [
  {
    id: "ambulance",
    title: "Ambulance",
    image: Images.Ambulance,
    cardClassName: "bg-red-50",
    imageClassName: "w-20 h-16",
  },
  {
    id: "women_safety",
    title: "Women Safety Mode",
    image: Images.SafetyMode,
    cardClassName: "bg-red-50",
    imageClassName: "w-16 h-16",
  },
  {
    id: "elderly_safety",
    title: "Elderly Safety Mode",
    image: Images.SafetyMode,
    cardClassName: "bg-red-50",
    imageClassName: "w-16 h-16",
  },
] as const;


const AllServiceScreen = () => {
  return (
    <View>
      <AppHeader
              title="All Services"
              subtitle="Choose the service you need."
              leftIcon={<ArrowLeft size={24} color="#000" />}
              rightIcon={<MessageCircle size={24} color="#000" />}
              onLeftPress={() => {
                router.back();
              }}
            />  

            {/* rides */}
          <ImageCardGrid
          title="Rides"
          data={RIDE_OPTIONS}
          onPress={(item) => console.log(item.id)}
        />
        {/* Trip options */}
        <ImageCardGrid
          title="Trip Options"
          data={TRIP_OPTIONS}
          onPress={(item) => console.log(item.id)}
        />
        {/* Emergency & Safety */}
        <ImageCardGrid
          title="Emergency & Safety"
          data={EMERGENCY_SAFETY_OPTIONS}
          onPress={(item) => console.log(item.id)}
        />

    </View>
  )
}

export default AllServiceScreen;
type GridItem = {
  id: string;
  title: string;
  image: any;
  cardClassName?: string;
  imageClassName?: string;
};

type Props = {
  title: string;
  data: GridItem[];
  numColumns?: number;
  onPress?: (item: GridItem) => void;
};

const ImageCardGrid = ({
  title,
  data,
  numColumns = 3,
  onPress,
}: Props) => {
  return (
    <View className="px-6 mt-4">
      {/* Section Title */}
      <Text className="text-xl font-semibold mb-3">{title}</Text>

      <FlatList
        data={data}
        numColumns={numColumns}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ gap: 12 }}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => onPress?.(item)}
            activeOpacity={0.85}
            className={`flex-1 rounded-xl py-3 items-center ${
              item.cardClassName ?? "bg-gray-100"
            }`}
          >
            <Image
              source={item.image}
              resizeMode="contain"
              className={`mb-2 ${
                item.imageClassName ?? "w-14 h-14"
              }`}
            />
            <Text className="text-[12px] font-medium text-gray-800 text-center">
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

