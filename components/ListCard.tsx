import { ChevronRight } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

type Props = {
  title: string;
  subtitle?: string;
  Icon: React.ElementType;
  onPress?: () => void;
  showBorder?: boolean;
};

export const ListItem = ({
  title,
  subtitle,
  Icon,
  onPress,
  showBorder = true,
}: Props) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`flex-row items-center justify-between px-7 py-3 bg-white ${
        showBorder ? "border-b border-gray-200" : ""
      }`}
    >
      <View className="flex-row items-center gap-3 flex-1">
        <Icon size={22} color="#2563eb" />

        <View className="flex-1">
          <Text className="text-[15px] font-semibold">{title}</Text>
          {subtitle && (
            <Text className="text-[13px] text-gray-500 mt-1">
              {subtitle}
            </Text>
          )}
        </View>
      </View>

      <ChevronRight size={18} color="#9ca3af" />
    </TouchableOpacity>
  );
};

