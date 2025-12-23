import { router } from "expo-router";
import { ArrowLeft, MessageCircle, TriangleAlert } from "lucide-react-native";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  View
} from "react-native";
import AppHeader from "../AppHeader";
import Dropdown from "../DropDown";
import { RadioButton } from "../RadioButtons";

export default function ProfileScreen() {
  const [fullName, setFullName] = useState("");
  const [gender, setGender] = useState<string | null>(null);
  const [isDisabled, setIsDisabled] = useState<string | null>(null);
  const [referralCode, setReferralCode] = useState("");
  const [errors, setErrors] = useState<any>({});
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate individual fields
  const validateFields = () => {
    const newErrors: any = {};
    if (!fullName.trim()) newErrors.fullName = "Full Name is required";
    if (!gender) newErrors.gender = "Please select your gender";
    if (!isDisabled) newErrors.disability = "Please select your disability status";
    if (referralCode.trim() && !isVerified) {
      newErrors.referralCode = "Please verify the referral code";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Simulate Referral Code verification
  const handleVerifyReferral = () => {
    if (!referralCode.trim()) {
      setErrors((prev: any) => ({ ...prev, referralCode: "Referral Code is required" }));
      return;
    }

    setIsVerifying(true);
    setErrors((prev: any) => ({ ...prev, referralCode: null }));

    setTimeout(() => {
      if (referralCode === "1234") {
        setIsVerified(true);
        setErrors((prev: any) => ({ ...prev, referralCode: null }));
      } else {
        setIsVerified(false);
        setErrors((prev: any) => ({ ...prev, referralCode: "Invalid Code" }));
      }
      setIsVerifying(false);
    }, 1500);
  };

  // Handle Continue
  const handleContinue = () => {
    if (!validateFields()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // alert("Profile submitted successfully!");
    }, 1500);

    // router.push("/emergency-contact");
    router.push({
        pathname: "/emergency-contact",
        params: { mode: "onboarding" },
      });
    
  };

  // Determine if Continue button should be enabled
  const isContinueEnabled =
    fullName.trim().length > 0 &&
    gender !== null &&
    (isDisabled === "yes" || isDisabled === "no") &&
    (!referralCode.trim() || isVerified) &&
    !isSubmitting;

  return (<>
        {/* Header */}
      {/* <View className="items-center mb-2 px-4 pt-6">
        <View className="flex-row justify-between w-full">
          <TouchableOpacity onPress={()=>{router.push("/")}}>
                         <ArrowLeft size={24} color="#000" />
          </TouchableOpacity>
        <Text className="text-[18px] font-semibold">Complete Your Profile</Text>
          <MessageCircle size={24} color="#000" />  
        </View>
        <Text className="text-[14px] text-gray-500 mt-2 text-center">
          Help us personalise your Raido experience.
        </Text>
      </View>
     {/* line for bottom */}
      {/* <View className="border-b-2 pb-2 border-gray-200"/>  */}
      <AppHeader
        title="Complete Your Profile"
        subtitle="Help us personalise your Raido experience."
        leftIcon={<ArrowLeft size={24} color="#000" />}
        rightIcon={<MessageCircle size={24} color="#000" />}
        onLeftPress={() => {
          router.push("/");
        }}
      />  
      

      {/* main content */}
    <View className="flex-1 px-4 pt-6">
      

      <View className="font-medium">
        {/* Full Name */}
        <View className="mb-4">
          <Text className="mb-2">Full Name</Text>
          <TextInput
            placeholder="Enter your full name"
            value={fullName}
            onChangeText={setFullName}
            className="border border-gray-300 rounded-lg px-4 py-3"
          />
          {errors.fullName && <Text className="text-red-500 mt-1">{errors.fullName}</Text>}
        </View>

        {/* Gender */}
        <View className="mb-4">
          <Dropdown 
          label="Gender"
          value={gender}
          onChange={setGender}
          options={["Male", "Female", "Others"]}
          placeholder="Select gender" />
          {errors.gender && <Text className="text-red-500 mt-1">{errors.gender}</Text>}
        </View>

        {/* Referral Code */}
        <View className="mb-4">
          <View className="flex-row gap-3 items-center">
              <Text className="mb-2">Referral Code</Text>
              {errors.referralCode &&<View className="flex flex-row gap-1 items-center mb-2">
               <Text className="text-red-500 ">{errors.referralCode}</Text>
               <TriangleAlert color={"red"} size={'15px'}/>
              </View>
              }
              {isVerified && <Text className="text-green-500 mb-2 font-medium">Verified</Text>}
          </View>
          <View className="border border-gray-300 rounded-lg flex-row items-center px-3">
            <TextInput
              placeholder="Enter Referral code"
              value={referralCode}
              onChangeText={(text) => {
                setReferralCode(text);
                setIsVerified(false); // Reset verification if changed
                setErrors((prev: any) => ({ ...prev, referralCode: null }));
              }}
              className="flex-1 py-3"
            />
            <Pressable
              onPress={handleVerifyReferral}
              disabled={!referralCode.trim() || isVerifying}
              className={`px-4 py-1.5 rounded-full ${
                referralCode.trim() && !isVerifying ? "bg-blue-500" : "bg-gray-300"
              }`}
            >
              {isVerifying ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white">Verify</Text>
              )}
            </Pressable>
          </View>
          
        </View>

        {/* Disability */}
        <View className="mb-6">
          <Text className="mb-3 font-poppins text-gray-700">
            Are you a person with Disability?
          </Text>

          {(["no", "yes"] as const).map((option) => (
            <Pressable
              key={option}
              onPress={() => setIsDisabled(option)}
              className="border border-gray-300 rounded-lg p-3 flex-row items-center mb-3"
            >
              <RadioButton
                isSelected={isDisabled === option}
                onPress={() => setIsDisabled(option)}
              />
              <Text className="ml-3 font-poppins capitalize">{option}</Text>
            </Pressable>
          ))}
          {errors.disability && <Text className="text-red-500 mt-1">{errors.disability}</Text>}
        </View>
      </View>

      {/* Continue Button */}
      <View className="mt-auto mb-6">
        <Pressable
          onPress={handleContinue}
          disabled={!isContinueEnabled}
          className={`py-4 rounded-xl ${
            isContinueEnabled ? "bg-brand" : "bg-gray-300"
          }`}
        >
          {isSubmitting ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-center font-semi text-white">Continue</Text>
          )}
        </Pressable>
      </View>
    </View>
    </>
  );
};

// export default ProfileScreen;
