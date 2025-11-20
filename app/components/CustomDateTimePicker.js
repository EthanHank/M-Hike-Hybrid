import React from "react";
import { Platform, Modal, View, Button, StyleSheet } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import Colors from "../constants/Colors";

// A cross-platform date/time picker component.
// It uses the native picker on Android and a modal with a spinner on iOS.

const CustomDateTimePicker = ({
  value,
  onChange,
  mode = "date",
  display = "default",
  isVisible,
  onClose,
}) => {
  // Handler for when the date is changed.
  const handleChange = (event, selectedDate) => {
    onClose();
    if (selectedDate) {
      onChange(event, selectedDate);
    }
  };

  // On Android, the picker is shown directly.
  if (Platform.OS === "android") {
    if (!isVisible) return null;
    return (
      <DateTimePicker
        value={value}
        mode={mode}
        display={display}
        onChange={handleChange}
      />
    );
  }

  // On iOS, the picker is shown in a modal.
  return (
    <Modal
      transparent={true}
      animationType="slide"
      visible={isVisible}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.pickerContainer}>
          <DateTimePicker
            value={value}
            mode={mode}
            display="spinner"
            onChange={onChange}
          />
          <Button title="Done" onPress={onClose} color={Colors.primary} />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  pickerContainer: {
    backgroundColor: Colors.white,
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
});

export default CustomDateTimePicker;
