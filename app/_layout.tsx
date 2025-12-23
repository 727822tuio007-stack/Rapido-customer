// import {
//   Poppins_400Regular,
//   Poppins_600SemiBold,
//   useFonts,
// } from "@expo-google-fonts/poppins";
import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import "./global.css";
// let fontInitialized = false;

export default function RootLayout() {
  // const [fontsLoaded] = useFonts({
  //   Poppins_400Regular,
  //   Poppins_600SemiBold,
  // });

  // if (!fontsLoaded) return null;

  // if (!fontInitialized) {
  //   // Ensure defaultProps object exists and set a default font style safely
  //   (Text as any).defaultProps = (Text as any).defaultProps ?? {};
  //   (Text as any).defaultProps.style = {
  //     fontFamily: "Poppins_400Regular",
  //   };
  //   fontInitialized = true;
  // }

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}/>
      {/* <StatusBar barStyle="light-content" backgroundColor="#000000" /> */}
       <StatusBar barStyle="dark-content" backgroundColor="transparent" />
    </>
  );
}
