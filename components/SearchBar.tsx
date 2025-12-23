import { Mic, Search, X } from "lucide-react-native";
import React from "react";
import { Pressable, TextInput, View } from "react-native";

type SearchBarProps = {
  value: string;
  placeholder?: string;
  onChange: (text: string) => void;
  onSubmit?: () => void;
  onClear?: () => void;
  containerClassName?: string;
  inputClassName?: string;
};

const SearchBar = ({
  value,
  placeholder = "Search...",
  onChange,
  onSubmit,
  onClear,
  containerClassName = "",
  inputClassName = "",
}: SearchBarProps) => {
  return (
    <View
      className={`flex-row items-center ${containerClassName}`}
    >
      {/* 🔍 Search Icon */}
      <Search size={20} color="#6B7280" />

      {/* Input */}
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        returnKeyType="search"
        onSubmitEditing={onSubmit}
        className={`flex-1 text-base text-black ${inputClassName}`}
      />

     <View >
         <Mic size={20} color="#6B7280"  />
     </View>

      {/* ❌ Clear */}
      {value.length > 0 && (
        <Pressable
          onPress={() => {
            onChange("");
            onClear?.();
          }}
        >
          <X size={18} color="#6B7280" />
        </Pressable>
      )}
    </View>
  );
};

export default SearchBar;
