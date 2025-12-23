import React from "react";
import { View, Pressable } from "react-native";

type Props = {
  isSelected: boolean;
  onPress: () => void;
};

export const RadioButton = ({ isSelected, onPress }: Props) => {
  return (
    <Pressable
      onPress={onPress}
      className={`h-5 w-5 rounded-full border-2 items-center justify-center ${
        isSelected ? "border-brand" : "border-gray-400"
      }`}
    >
      {isSelected && <View className="h-2.5 w-2.5 rounded-full bg-brand" />}
    </Pressable>
  );
};
