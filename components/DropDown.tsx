import { ChevronDown } from "lucide-react-native";
import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";

type DropdownProps = {
  label?: string;
  value: string | null;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
};

const Dropdown: React.FC<DropdownProps> = ({
  label,
  value,
  onChange,
  options,
  placeholder = "Select option",
}) => {
  const [open, setOpen] = useState(false);

  return (
    <View className="mb-4">
      {label && (
        <Text className="mb-2 font-medium text-gray-700">
          {label}
        </Text>
      )}

      {/* Input */}
      <Pressable
        onPress={() => setOpen(!open)}
        className="border border-gray-300 rounded-lg px-4 py-3 flex-row justify-between items-center"
      >
        <Text className={value ? "text-black" : "text-gray-400"}>
          {value ?? placeholder}
        </Text>
        <ChevronDown size={20} />
      </Pressable>

      {/* Options */}
      {open && (
        <View className="border border-gray-300 rounded-lg mt-1 overflow-hidden">
          {options.map((option) => (
            <Pressable
              key={option}
              onPress={() => {
                onChange(option);
                setOpen(false);
              }}
              className={`px-4 py-3 ${
                value === option ? "bg-blue-50" : "bg-white"
              }`}
            >
              <Text
                className={
                  value === option
                    ? ""
                    : "text-black"
                }
              >
                {option}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
};

export default Dropdown;
