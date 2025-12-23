import ProfileScreen from "@/components/Screens/ProfileScreen";
import { useDoubleBackExit } from "@/hooks/useDoubleBackExit";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
   useDoubleBackExit();
  return (
     <SafeAreaView className="bg-backgroundPrimary w-full h-full font-regular">
        <ProfileScreen/>
     </SafeAreaView>
  );
}
