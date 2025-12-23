import { Search, Trash2 } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import SearchBar from "./SearchBar";
import { useState } from "react";

export type Contact = {
  id: string;
  name: string;
  phone: string;
  relationship?: string | null;
};

type ContactCardProps = {
  contacts: Contact[];          // ✅ plural
  onDelete: (id: string) => void;
};

const ContactCard = ({ contacts, onDelete }: ContactCardProps) => {
      const [query, setQuery] = useState("");
  return (<View className="mb-3">
          <View className="px-4 pt-1">
              <SearchBar
                value={query}
                placeholder="Search"
                onChange={setQuery}
                onSubmit={() => console.log(query)}
                onClear={() => setQuery("")}
                containerClassName="bg-white rounded-xl shadow-md px-4"
              />
            </View>
            <View>
            {contacts.filter(c => c.name.toLowerCase().includes(query.toLowerCase())).map((c) => (
                <View
                key={c.id}
                className="flex-row items-center justify-between py-4 border-b border-gray-200"
                >
                {/* Left */}
                <View className="flex-row items-center gap-3">
                    <View className="w-10 h-10 rounded-full bg-gray-200" />

                    <View>
                    <Text className="font-semibold text-base text-black">
                        {c.name}
                    </Text>
                    <Text className="text-sm text-gray-500">
                        +91 {c.phone}
                    </Text>
                    </View>
                </View>

                {/* Delete */}
                <Pressable onPress={() => onDelete(c.id)}>
                    <Trash2 size={20} color="#EF4444" />
                </Pressable>
                </View>
            ))}
            </View>
    </View>
  );
};

export default ContactCard;
