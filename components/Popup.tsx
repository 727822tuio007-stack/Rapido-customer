import Checkbox from "expo-checkbox";
import React, { useState } from "react";
import {
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface PopupProps {
  visible: boolean;
  onClose: () => void;
}

const Popup: React.FC<PopupProps> = ({ visible, onClose }) => {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const handleProceed = () => {
    if (isConfirmed) {
      onClose();
    }
  };

  return (
    <Modal visible={visible}
    transparent
    animationType="fade"
    statusBarTranslucent
    presentationStyle="overFullScreen">
      {/* Backdrop */}
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.5)",
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 16,
        }}
      >
        {/* Popup Container */}
        <View
          style={{
            width: Math.min(width * 0.9, 420), // max width 420
            maxHeight: height * 0.85, // max height 85% of screen
            backgroundColor: "white",
            borderRadius: 16,
            padding: 16,
          }}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 16 }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "bold",
                textAlign: "center",
                marginBottom: 12,
              }}
            >
              This Feature is for Real Medical Emergencies
            </Text>

            <Text style={{ fontSize: 14, fontWeight: "600", marginBottom: 8 }}>
              Important Notice
            </Text>

            <View style={{ marginVertical: 8 }}>
              <View style={{ flexDirection: "row", marginBottom: 4 }}>
                <Text style={{ fontSize: 14, marginRight: 6 }}>•</Text>
                <Text style={{ fontSize: 14, flex: 1 }}>
                  False or unnecessary booking delays help{"\n"}people in danger
                </Text>
              </View>

              <Text style={{ fontSize: 14, marginVertical: 2 }}>• Account Suspension</Text>
              <Text style={{ fontSize: 14, marginVertical: 2 }}>• Penalty Charges</Text>
              <Text style={{ fontSize: 14, marginVertical: 2 }}>
                • Legal action under applicable law
              </Text>
            </View>

            <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 12 }}>
              <Checkbox
                value={isConfirmed}
                onValueChange={setIsConfirmed}
                color={isConfirmed ? "#FACC15" : undefined}
              />
              <Text style={{ flex: 1, marginLeft: 8, fontSize: 14 }}>
                I understand and confirm this is a genuine emergency
              </Text>
            </View>

            <TouchableOpacity
              disabled={!isConfirmed}
              onPress={handleProceed}
              style={{
                paddingVertical: 14,
                borderRadius: 12,
                alignItems: "center",
                backgroundColor: isConfirmed ? "#FACC15" : "#FEF3C7",
                marginTop: 8,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "600", color: "black" }}>
                Proceed to request Ambulance
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onClose}
              style={{
                paddingVertical: 12,
                alignItems: "center",
                marginTop: 8,
              }}
            >
              <Text style={{ fontSize: 16, color: "#555" }}>Cancel</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default Popup;