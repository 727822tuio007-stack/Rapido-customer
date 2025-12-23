import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { ArrowLeft, MessageCircle, X } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View
} from "react-native";
import AppHeader from "../AppHeader";
import ContactCard from "../ContactList";
import Dropdown from "../DropDown";


type ContactForm = {
  id: string;
  name: string;
  phone: string;
  relationship: string | null;
  touched?: boolean; // Track if user interacted with this contact block
};

const generateId = () => Math.random().toString(36).substring(2, 10);

const EMERGENCY_CONTACTS_KEY = "emergency_contacts_local";

export default function EmergencyContactScreen() {
      const { mode } = useLocalSearchParams<{ mode?: string }>();

      const isOnboarding = mode === "onboarding";

      const [contacts, setContacts] = useState<ContactForm[]>([
        { id: generateId(), name: "", phone: "", relationship: null, touched: false },
      ]);
      const [Savedcontacts, setSavedContacts] = useState<ContactForm[]>( []);
      const [isSaving, setIsSaving] = useState(false);



      const [addContactClicked, setAddContactClicked] = useState(false);

  //load contacts from local storage on mount
  useEffect(() => {
  loadLocalContacts();
}, [isSaving]);

const loadLocalContacts = async () => {
  try {
    const stored = await AsyncStorage.getItem(EMERGENCY_CONTACTS_KEY);
    if (stored) {
      setSavedContacts(JSON.parse(stored));
      console.log("Loaded contacts from local storage:", JSON.parse(stored));
    }
  } catch (error) {
    console.log("Failed to load contacts", error);
  }
};


  const saveContactsLocally = async (data: ContactForm[]) => {
  try {
    await AsyncStorage.setItem(
      EMERGENCY_CONTACTS_KEY,
      JSON.stringify(data)
    );
  } catch (error) {
    console.log("Failed to save contacts", error);
  }
};

const deleteContact = async (id: string) => {
              const updated = Savedcontacts.filter(c => c.id !== id);
              setSavedContacts(updated);
              await saveContactsLocally(updated);
            }


  const isValidPhone = (phone: string) => /^[6-9]\d{9}$/.test(phone.trim());

  const updateContact = (id: string, field: keyof ContactForm, value: any) => {
    setContacts(prev =>
      prev.map(c =>
        c.id === id ? { ...c, [field]: value, touched: true } : c
      )
    );
  };

  const addAnotherContact = () => {
    setAddContactClicked(true);
    if(addContactClicked)
    // if (contacts.length >= 5) {
    //   Alert.alert("Limit Reached", "You can add up to 5 emergency contacts.");
    //   return;
    // }
    setContacts(prev => [
      ...prev,
      { id: generateId(), name: "", phone: "", relationship: null, touched: false },
    ]);
  };

  const removeContact = (id: string) => {
    if (contacts.length === 1) return;
    setContacts(prev => prev.filter(c => c.id !== id));
  };

  const isContinueEnabled = contacts.some(
    c => c.name.trim().length > 0 && isValidPhone(c.phone) && c.relationship !== null
  );

const showToast = (message: string) => {
  if (Platform.OS === "android") {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  } else {
    Alert.alert("Success", message);
  }
};


const continueHandler = async () => {
  try {
    setIsSaving(true);

    const merged = [...Savedcontacts, ...contacts];
    await saveContactsLocally(merged);

    showToast("Emergency contacts saved");
    router.push("/(tabs)/home");
  } catch (err) {
    Alert.alert("Error", "Failed to save contacts");
  } finally {
    setIsSaving(false);
  }
};


  
  const saveHandler = async () => {
  try {
    setIsSaving(true);

    const merged = [...Savedcontacts, ...contacts];
    await saveContactsLocally(merged);

    showToast("Emergency contacts saved successfully");
    // router.back();
  } catch (err) {
    Alert.alert("Error", "Failed to save contacts");
  } finally {
    setIsSaving(false);
  }
};

  return (
    <View className="flex-1 bg-white">
      {/* Header Snipped for Brevity */}
      {/* <View className="items-center mb-2 px-4 pt-6">
        <View className="flex-row justify-between w-full">
          <TouchableOpacity onPress={() => router.back()}><ArrowLeft size={24} color="#000" /></TouchableOpacity>
          <Text className="text-[18px] font-semibold">Add Emergency Contacts</Text>
          <MessageCircle size={24} color="#000" />
        </View>
      </View> */}
      <AppHeader
        title="Add Emergency Contacts"
        subtitle="Choose someone you trust for help and safety."
        leftIcon={<ArrowLeft size={24} color="#000" />}
        rightIcon={<MessageCircle size={24} color="#000" />}
        onLeftPress={() => {
          router.back();
        }}
      />

      <ScrollView className="flex-1 px-4 pt-6">
        {Savedcontacts.length > 0 && (
          <ContactCard
            contacts={Savedcontacts}
            onDelete={deleteContact}
          />
        )} 
        
               {(Savedcontacts.length<=0 || addContactClicked) &&contacts.map((contact, index) => {
          // Dynamic Error Logic
          const showPhoneError = contact.touched && contact.phone.length > 0 && !isValidPhone(contact.phone);
          const showNameError = contact.touched && contact.name.length > 0 && contact.name.trim().length < 2;

          return (
            <View key={contact.id} className="mb-6 border border-gray-200 rounded-xl p-4 bg-gray-50 relative">
              {contacts.length > 1 && (
                <Pressable onPress={() => removeContact(contact.id)} className="absolute right-3 top-3 p-2">
                  <X size={18} color="#666" />
                </Pressable>
              )}

              <Text className="font-semibold mb-4 text-gray-400">CONTACT DETAILS</Text>

              {/* Name Input */}
              <View className="mb-3">
                <Text className="mb-2 text-gray-700 font-medium">Contact Name</Text>
                <TextInput
                  autoComplete="off"
                  importantForAutofill="no"
                  value={contact.name}
                  onChangeText={t => updateContact(contact.id, "name", t)}
                  placeholder="Enter full name"
                  className={`border rounded-lg px-4 py-3 bg-white ${showNameError ? 'border-red-500' : 'border-gray-300'}`}
                />
                {showNameError && <Text className="text-red-500 text-xs mt-1 ml-1">Please enter a valid name</Text>}
              </View>

              {/* Phone Input */}
              <View className="mb-3">
                <Text className="mb-2 text-gray-700 font-medium">Mobile Number</Text>
                <TextInput
                  autoComplete="off"
                  importantForAutofill="no"
                  value={contact.phone}
                  onChangeText={t => updateContact(contact.id, "phone", t.replace(/[^0-9]/g, ""))}
                  keyboardType="phone-pad"
                  maxLength={10}
                  placeholder="Enter mobile number"
                  className={`border rounded-lg px-4 py-3 bg-white ${showPhoneError ? 'border-red-500' : 'border-gray-300'}`}
                />
                {showPhoneError && (
                  <Text className="text-red-500 text-xs mt-1 ml-1">
                    Enter a valid 10-digit number starting with 6-9
                  </Text>
                )}
              </View>

              {/* Relationship */}
              <View>
                <Text className="mb-2 text-gray-700 font-medium">Relationship</Text>
                <Dropdown
                  value={contact.relationship}
                  onChange={val => updateContact(contact.id, "relationship", val)}
                  options={["Parent", "Sibling", "Friend", "Partner", "Other"]}
                  placeholder="Select relationship"
                />
              </View>
            </View>
          );
        })}
        

        <TouchableOpacity 
        onPress={addAnotherContact} className="mb-10 mt-2">
          <Text className="text-blue-500 font-bold text-center">+ Add Another Contact</Text>
        </TouchableOpacity>
      </ScrollView>
    {/* TODO to analyse for api exploitation */}

      {/* Footer */}
    { isOnboarding&& <View className="p-4 border-t border-gray-100">
        <TouchableOpacity
          disabled={!isContinueEnabled||isSaving}
          onPress={() => continueHandler()}
          className={`py-4 rounded-xl mb-3 ${isContinueEnabled ? "bg-yellow-400" : "bg-gray-200"}`}
        >
          {isSaving ? (
          <ActivityIndicator color="#000" />
        ) : (
          <Text className="font-bold text-center text-black">Continue</Text>
        )}
        </TouchableOpacity>
        <Pressable onPress={() => router.push("/(tabs)/home")} className="py-4 rounded-xl">
          <Text className="text-center text-gray-300">Skip for now</Text>
        </Pressable>
      </View>
      }

      { !isOnboarding&& <View className="p-4 border-t border-gray-100">
        <TouchableOpacity
          disabled={!isContinueEnabled||isSaving}//same validation logic as continue button
          onPress={() => saveHandler()}
          className={`py-4 rounded-xl mb-3 ${isContinueEnabled ? "bg-yellow-400" : "bg-gray-200"}`}
        >
           {isSaving ? (
            <ActivityIndicator color="#000" />
          ) : (
            <Text className="font-bold text-center text-black">Save</Text>
          )}
        </TouchableOpacity>
      </View>
      }
    </View>
  );
}