import Images from "../../constants/Image";

import React, { useState } from "react";
import { ImageBackground, ScrollView, View } from "react-native";
import Card1 from "../HomeScreenCards/Card1";
import Card2 from "../HomeScreenCards/Card2";
import SearchBar from "../SearchBar";
import Card3 from "../HomeScreenCards/Card3";
import Card4 from "../HomeScreenCards/Card4";
const HomeScreen = () => {
  const [query, setQuery] = useState("");

  return (
    <ScrollView  showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: 100, // 👈 gap above tabs
      }} >
        <View>
          {/* MAP SECTION */}
          <ImageBackground
            source={Images.Map}
            resizeMode="cover"
            className="h-[240px] w-full"
          >
            <View className="px-4 pt-10">
              <SearchBar
                value={query}
                placeholder="Enter pick-up location"
                onChange={setQuery}
                onSubmit={() => console.log(query)}
                onClear={() => setQuery("")}
                containerClassName="bg-white rounded-xl shadow-md px-4"
              />
            </View>
          </ImageBackground>
   
        <View className="p-4">
        
          {/* Card-1 */}
              <Card1/>
          {/* card-2 */}
              <Card2/>
          {/* card-3- add emergency contact */}
              <Card3/>
              {/* card-4 - Deals */}
              <Card4/>
        </View>

        </View>
    </ScrollView>    
  );
};

export default HomeScreen;
