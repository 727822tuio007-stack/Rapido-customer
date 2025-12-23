import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StatusBar, View } from "react-native";

const TabLayout = () => {
  return (
    <>
      <Tabs
  screenOptions={({ route }) => ({
    headerShown: false,
    tabBarShowLabel: true,

    tabBarActiveTintColor: "#000",
    tabBarInactiveTintColor: "#9CA3AF",

    tabBarLabelStyle: {
      fontSize: 11,
      marginBottom: 4,
    },

    tabBarStyle: {
      position: "absolute",
      height: 64,
      marginBottom: 48,
      backgroundColor: "#fff",
      borderTopWidth: 0,
      elevation: 10,
      shadowOpacity: 0.1,
    },

    tabBarIcon: ({ focused, color }) => {
      let iconName: any = "home-outline";

      if (route.name === "home") {
        iconName = focused ? "home" : "home-outline";
      } else if (route.name === "profile") {
        iconName = focused ? "person" : "person-outline";
      }

      return (
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 12,
            backgroundColor: focused ? "#F3CA17" : "transparent",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons name={iconName} size={22} color={focused ? "#000" : "#9CA3AF"}/>
        </View>
      );
    },
  })}
>

        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
          }}
        />
         
      </Tabs>

      <StatusBar barStyle="dark-content" backgroundColor="transparent" />
      {/* <StatusBar barStyle="light-content" backgroundColor="#000000" /> */}
    </>
  );
};

export default TabLayout;
