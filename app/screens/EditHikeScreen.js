import Colors from "../constants/Colors";
import { useState, useRef, useEffect, useCallback } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
  Text,
  Platform,
  Animated,
} from "react-native";
import CustomDropDown from "../components/CustomDropDown";
import CustomSwitch from "../components/CustomSwitch";
import CustomDateTimePicker from "../components/CustomDateTimePicker";
import CustomButton from "../components/CustomButton";
import validateHike from "../utils/validateHike";
import Ionicons from "react-native-vector-icons/Ionicons";
import ScreenWrapper from "../components/ScreenWrapper";
import { useRoute } from "@react-navigation/native";
import { useHikeDB } from "../hooks/useHikeDB";

// This screen provides a form to edit an existing hike's details.

// Custom hook for managing the floating label animation on text inputs.
const useFloatingLabel = () => {
  const [isFocused, setIsFocused] = useState(false);
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isFocused ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused]);

  const handleFocus = useCallback(() => setIsFocused(true), []);
  const handleBlur = useCallback(() => setIsFocused(false), []);

  const borderColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.border, Colors.primary],
  });

  const labelColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.text, Colors.primary],
  });

  return { handleFocus, handleBlur, borderColor, labelColor, isFocused };
};

const EditHikeScreen = ({ navigation }) => {
  // Get the hike data passed from the previous screen.
  const route = useRoute();
  const { hikeToEdit } = route.params;

  // State for the form inputs, initialized with the existing hike data.
  const [form, setForm] = useState({
    id: hikeToEdit.id,
    name: hikeToEdit.name,
    location: hikeToEdit.location,
    date: new Date(hikeToEdit.date),
    parking: hikeToEdit.parking === "Yes",
    length: String(hikeToEdit.length),
    difficulty: hikeToEdit.difficulty,
    description: hikeToEdit.description,
    weather: hikeToEdit.weather,
    terrain: hikeToEdit.terrain,
  });

  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [difficultyItems] = useState([
    { label: "Easy", value: "Easy" },
    { label: "Moderate", value: "Moderate" },
    { label: "Hard", value: "Hard" },
    { label: "Very Hard", value: "Very Hard" },
  ]);

  // Custom hook for database operations.
  const { updateHike } = useHikeDB();

  // Floating label animations for each text input.
  const nameFloatingLabel = useFloatingLabel();
  const locationFloatingLabel = useFloatingLabel();
  const lengthFloatingLabel = useFloatingLabel();
  const descriptionFloatingLabel = useFloatingLabel();
  const weatherFloatingLabel = useFloatingLabel();
  const terrainFloatingLabel = useFloatingLabel();

  // Generic handler to update form state.
  const handleChange = (key, value) => setForm({ ...form, [key]: value });

  // Handler for the date picker.
  const handleDateChange = (event, selectedDate) => {
    setDatePickerVisibility(Platform.OS === "ios");
    if (selectedDate) {
      handleChange("date", selectedDate);
    }
  };

  // Handler for the save button. Validates the form and updates the hike in the database.
  const handleSave = async () => {
    const formattedDate = form.date.toLocaleDateString("en-CA");
    const parkingStatus = form.parking ? "Yes" : "No";

    const hikeToValidate = {
      ...form,
      date: formattedDate,
      parking: parkingStatus,
    };

    const error = validateHike(hikeToValidate);
    if (error) {
      return Alert.alert("Validation Error", error);
    }

    try {
      const hikeData = {
        name: form.name,
        location: form.location,
        date: formattedDate,
        parking: parkingStatus,
        length: form.length,
        difficulty: form.difficulty,
        description: form.description,
        weather: form.weather,
        terrain: form.terrain,
      };

      await updateHike({ ...hikeData, id: hikeToEdit.id });
      Alert.alert("Success", "Hike updated successfully!", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (err) {
      Alert.alert("Error", "Failed to update hike.");
    }
  };

  return (
    <ScreenWrapper>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Form Inputs */}
        <Animated.View
          style={[
            styles.inputContainer,
            { borderColor: nameFloatingLabel.borderColor },
          ]}
        >
          {(form.name !== "" || nameFloatingLabel.isFocused) && (
            <Animated.Text
              style={[
                styles.floatingLabel,
                { color: nameFloatingLabel.labelColor },
              ]}
            >
              Name
            </Animated.Text>
          )}
          <TextInput
            placeholder={nameFloatingLabel.isFocused ? "" : "Name"}
            value={form.name}
            onChangeText={(v) => handleChange("name", v)}
            style={styles.input}
            onFocus={nameFloatingLabel.handleFocus}
            onBlur={nameFloatingLabel.handleBlur}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.inputContainer,
            { borderColor: locationFloatingLabel.borderColor },
          ]}
        >
          {(form.location !== "" || locationFloatingLabel.isFocused) && (
            <Animated.Text
              style={[
                styles.floatingLabel,
                { color: locationFloatingLabel.labelColor },
              ]}
            >
              Location
            </Animated.Text>
          )}
          <TextInput
            placeholder={locationFloatingLabel.isFocused ? "" : "Location"}
            value={form.location}
            onChangeText={(v) => handleChange("location", v)}
            style={styles.input}
            onFocus={locationFloatingLabel.handleFocus}
            onBlur={locationFloatingLabel.handleBlur}
          />
        </Animated.View>

        <View style={styles.datePickerContainer}>
          <Text style={styles.datePickerText}>
            Date: {form.date.toLocaleDateString("en-CA")}
          </Text>
          <CustomButton onPress={() => setDatePickerVisibility(true)}>
            <Ionicons name="calendar-outline" size={24} color="white" />
          </CustomButton>
        </View>
        {isDatePickerVisible && (
          <CustomDateTimePicker
            value={form.date}
            mode="date"
            display="default"
            onChange={handleDateChange}
            isVisible={isDatePickerVisible}
            onClose={() => setDatePickerVisibility(false)}
          />
        )}

        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>Parking Available:</Text>
          <CustomSwitch
            onValueChange={(value) => handleChange("parking", value)}
            value={form.parking}
          />
        </View>

        <Animated.View
          style={[
            styles.inputContainer,
            { borderColor: lengthFloatingLabel.borderColor },
          ]}
        >
          {(form.length !== "" || lengthFloatingLabel.isFocused) && (
            <Animated.Text
              style={[
                styles.floatingLabel,
                { color: lengthFloatingLabel.labelColor },
              ]}
            >
              Length
            </Animated.Text>
          )}
          <TextInput
            placeholder={lengthFloatingLabel.isFocused ? "" : "Length"}
            value={form.length}
            onChangeText={(v) => handleChange("length", v)}
            style={styles.input}
            keyboardType="numeric"
            onFocus={lengthFloatingLabel.handleFocus}
            onBlur={lengthFloatingLabel.handleBlur}
          />
        </Animated.View>

        <View style={styles.dropdownContainer}>
          <Text style={styles.dropdownLabel}>Difficulty Level:</Text>
          <CustomDropDown
            items={difficultyItems}
            selectedValue={form.difficulty}
            onValueChange={(value) => handleChange("difficulty", value)}
            placeholder="Select Difficulty"
          />
        </View>

        <Animated.View
          style={[
            styles.inputContainer,
            { borderColor: descriptionFloatingLabel.borderColor },
          ]}
        >
          {(form.description !== "" || descriptionFloatingLabel.isFocused) && (
            <Animated.Text
              style={[
                styles.floatingLabel,
                { color: descriptionFloatingLabel.labelColor },
              ]}
            >
              Description (Optional)
            </Animated.Text>
          )}
          <TextInput
            placeholder={
              descriptionFloatingLabel.isFocused ? "" : "Description (Optional)"
            }
            value={form.description}
            onChangeText={(v) => handleChange("description", v)}
            style={styles.input}
            multiline
            onFocus={descriptionFloatingLabel.handleFocus}
            onBlur={descriptionFloatingLabel.handleBlur}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.inputContainer,
            { borderColor: weatherFloatingLabel.borderColor },
          ]}
        >
          {(form.weather !== "" || weatherFloatingLabel.isFocused) && (
            <Animated.Text
              style={[
                styles.floatingLabel,
                { color: weatherFloatingLabel.labelColor },
              ]}
            >
              Weather (Optional)
            </Animated.Text>
          )}
          <TextInput
            placeholder={
              weatherFloatingLabel.isFocused ? "" : "Weather (Optional)"
            }
            value={form.weather}
            onChangeText={(v) => handleChange("weather", v)}
            style={styles.input}
            onFocus={weatherFloatingLabel.handleFocus}
            onBlur={weatherFloatingLabel.handleBlur}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.inputContainer,
            { borderColor: terrainFloatingLabel.borderColor },
          ]}
        >
          {(form.terrain !== "" || terrainFloatingLabel.isFocused) && (
            <Animated.Text
              style={[
                styles.floatingLabel,
                { color: terrainFloatingLabel.labelColor },
              ]}
            >
              Terrain (Optional)
            </Animated.Text>
          )}
          <TextInput
            placeholder={
              terrainFloatingLabel.isFocused ? "" : "Terrain (Optional)"
            }
            value={form.terrain}
            onChangeText={(v) => handleChange("terrain", v)}
            style={styles.input}
            onFocus={terrainFloatingLabel.handleFocus}
            onBlur={terrainFloatingLabel.handleBlur}
          />
        </Animated.View>

        <CustomButton onPress={handleSave}>
          <Text style={styles.buttonText}>Save Hike</Text>
        </CustomButton>
      </ScrollView>
    </ScreenWrapper>
  );
};

export default EditHikeScreen;

const styles = StyleSheet.create({
  container: { paddingVertical: 20 },
  input: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: Colors.white,
    color: Colors.text,
    borderRadius: 8,
  },
  inputContainer: {
    marginBottom: 15,
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  floatingLabel: {
    position: "absolute",
    left: 10,
    top: -10,
    fontSize: 12,
    color: Colors.text,
    paddingHorizontal: 5,
    zIndex: 1,
    backgroundColor: Colors.background,
  },
  datePickerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    backgroundColor: Colors.white,
  },
  datePickerText: { fontSize: 16, color: Colors.text },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    backgroundColor: Colors.white,
  },
  switchLabel: { fontSize: 16, color: Colors.text },
  dropdownContainer: { marginBottom: 15, zIndex: 1000 },
  dropdownLabel: {
    fontSize: 16,
    color: Colors.text,
    marginBottom: 5,
    paddingLeft: 12,
  },
  dropdown: {
    backgroundColor: Colors.white,
    borderColor: Colors.border,
    borderRadius: 8,
  },
  dropdownContainerStyle: { borderColor: Colors.border, borderRadius: 8 },
  dropdownText: { color: Colors.text },
  buttonText: { color: Colors.white, fontWeight: "bold", fontSize: 16 },
});
