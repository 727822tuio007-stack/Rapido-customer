import Images from '@/constants/Image';
import React, { useEffect, useState } from 'react'
import { ActivityIndicator, Pressable, ScrollView, Text, View,Image } from 'react-native'
/* ---------- CATEGORIES ---------- */

const categories = [
  "Restaurant",
  "Hotels",
  "Temples",
  "Hospitals",
  "Park",
] as const;

/* ---------- MOCK IMAGES ---------- */
const placeholder = Images.Map;

/* ---------- MOCK DATA ---------- */
const mockData: Record<string, any[]> = {
  Restaurant: [
    { id: "1", name: "Pind", location: "Velachery, Chennai", image: placeholder },
    { id: "2", name: "Madharas", location: "Adyar, Chennai", image: placeholder },
    { id: "3", name: "Pink Potato", location: "OMR, Chennai", image: placeholder },
    { id: "4", name: "Barbeque Nation", location: "T Nagar", image: placeholder },
    { id: "5", name: "Absolute BBQ", location: "Anna Nagar", image: placeholder },
  ],
  Hotels: [
    { id: "1", name: "ITC Grand", location: "Guindy", image: placeholder },
    { id: "2", name: "Taj Club", location: "Nungambakkam", image: placeholder },
    { id: "3", name: "Leela Palace", location: "MRC Nagar", image: placeholder },
    { id: "4", name: "Park Hyatt", location: "Velachery", image: placeholder },
    { id: "5", name: "Hilton", location: "Egmore", image: placeholder },
  ],
  Temples: [
    { id: "1", name: "Kapaleeshwarar", location: "Mylapore", image: placeholder },
    { id: "2", name: "Parthasarathy", location: "Triplicane", image: placeholder },
    { id: "3", name: "Ashtalakshmi", location: "Besant Nagar", image: placeholder },
    { id: "4", name: "Marundeeswarar", location: "Thiruvanmiyur", image: placeholder },
    { id: "5", name: "Ekambareswarar", location: "Kanchipuram", image: placeholder },
  ],
  Hospitals: [
    { id: "1", name: "Apollo", location: "Greams Road", image: placeholder },
    { id: "2", name: "Fortis", location: "Vadapalani", image: placeholder },
    { id: "3", name: "MIOT", location: "Manapakkam", image: placeholder },
    { id: "4", name: "Global", location: "Perumbakkam", image: placeholder },
    { id: "5", name: "SIMS", location: "Vadapalani", image: placeholder },
  ],
  Park: [
    { id: "1", name: "Semmozhi Poonga", location: "Cathedral Road", image: placeholder },
    { id: "2", name: "Guindy Park", location: "Guindy", image: placeholder },
    { id: "3", name: "Elliots Beach", location: "Besant Nagar", image: placeholder },
    { id: "4", name: "Nehru Park", location: "Kilpauk", image: placeholder },
    { id: "5", name: "Children's Park", location: "Guindy", image: placeholder },
  ],
};

const Card2 = () => {
  const [selected, setSelected] = useState<typeof categories[number]>("Restaurant");
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // simulate fetch
  const fetchData = (category: typeof categories[number]) => {
    setLoading(true);
    setSelected(category);

    setTimeout(() => {
      setData(mockData[category]);
      setLoading(false);
    }, 600);
  };

  useEffect(() => {
    fetchData("Restaurant");
  }, []);

  return (
    <View className="mt-4">
      <Text className="text-lg font-semibold mb-3">
        Top Spots Near You
      </Text>

      {/* CATEGORY TABS */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((item) => (
          <Pressable
            key={item}
            onPress={() => fetchData(item)}
            className={`px-4 py-2 mr-2 rounded-full ${
              selected === item ? "bg-black" : "bg-gray-100"
            }`}
          >
            <Text
              className={`text-sm ${
                selected === item ? "text-white" : "text-gray-700"
              }`}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* CONTENT */}
      {loading ? (
        <ActivityIndicator className="mt-6" color={'#F3CA17'}/>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mt-4"
        >
          {data.map((item) => (
            <View
              key={item.id}
              className="w-[120px] mr-3 bg-white rounded-xl shadow-sm overflow-hidden"
            >
              <Image
                source={item.image}
                className="w-full h-[90px]"
                resizeMode="cover"
              />
              <View className="p-2">
                <Text className="font-semibold text-sm">
                  {item.name}
                </Text>
                <Text className="text-xs text-gray-500">
                  {item.location}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

export default Card2;