import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

type AppHeaderProps = {
  title: string;
  subtitle?: string;

  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;

  onLeftPress?: () => void;
  onRightPress?: () => void;

  containerClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  borderClassName?: string;
};

const AppHeader = ({
  title,
  subtitle,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  containerClassName = "",
  titleClassName = "",
  subtitleClassName = "",
  borderClassName = "",
}: AppHeaderProps) => {
  return (
    <>
      {/* Header */}
      <View className={`items-center mb-2 px-4 p-2 ${containerClassName}`}>
        <View className="flex-row justify-between w-full items-center">
          
          <TouchableOpacity onPress={onLeftPress} disabled={!onLeftPress}>
            {leftIcon ?? <View className="w-6" />}
          </TouchableOpacity>

          <Text className={`text-[18px] font-semibold ${titleClassName}`}>
            {title}
          </Text>

          <TouchableOpacity onPress={onRightPress} disabled={!onRightPress}>
            {rightIcon ?? <View className="w-6" />}
          </TouchableOpacity>
        </View>

        {subtitle && (
          <Text
            className={`text-[14px] text-gray-500 mt-2 text-center ${subtitleClassName}`}
          >
            {subtitle}
          </Text>
        )}
      </View>

      {/* Bottom line */}
      <View className={`border-b-2 pb-2 border-gray-200 ${borderClassName}`} />
    </>
  );
};

export default AppHeader;
