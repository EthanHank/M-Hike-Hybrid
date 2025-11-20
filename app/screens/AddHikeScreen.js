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
import { useHikeDB } from "../hooks/useHikeDB";
import CustomDateTimePicker from "../components/CustomDateTimePicker";
import CustomButton from "../components/CustomButton";
import validateHike from "../utils/validateHike";
import Ionicons from "react-native-vector-icons/Ionicons";
import ScreenWrapper from "../components/ScreenWrapper";
import CustomDropDown from "../components/CustomDropDown";
import CustomSwitch from "../components/CustomSwitch";

// This screen provides a form for adding a new hike.
// It includes a confirmation step before saving the data.

// Custom hook for managing the floating label animation on text inputs.
const useFloatingLabel = () => {
  const [isFocused, setIsFocused] = useState(false);
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isFocused ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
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

const AddHikeScreen = ({ navigation }) => {
  // State for the form inputs.
  const [form, setForm] = useState({
    name: "",
    location: "",
    date: new Date(),
    parking: false,
    length: "",
    difficulty: "Easy",
    description: "",
    weather: "",
    terrain: "",
  });
  const [isConfirming, setIsConfirming] = useState(false);

  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [difficultyItems] = useState([
    { label: "Easy", value: "Easy" },
    { label: "Moderate", value: "Moderate" },
    { label: "Hard", value: "Hard" },
    { label: "Very Hard", value: "Very Hard" },
  ]);

  // Custom hook for database operations.
  const { addHike } = useHikeDB();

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

  // Validates the form and proceeds to the confirmation view.
  const handleNext = () => {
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

    setIsConfirming(true);
  };

  // Returns to the form for editing.
  const handleEdit = () => setIsConfirming(false);

  // Saves the hike data to the database.
  const handleConfirm = async () => {
    const formattedDate = form.date.toLocaleDateString("en-CA");
    const parkingStatus = form.parking ? "Yes" : "No";
    const hikeData = {
      ...form,
      date: formattedDate,
      parking: parkingStatus,
    };

    try {
      await addHike(hikeData);
      Alert.alert("Success", "Hike saved successfully!", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (err) {
      Alert.alert("Error", "Failed to save hike.");
    }
  };

  // Renders the confirmation view with the entered hike details.
  const renderConfirmationView = () => (
    <View style={styles.confirmationContainer}>
      <Text style={styles.confirmationTitle}>Confirm Hike Details</Text>
      <View style={styles.confirmationCard}>
        <Text style={styles.confirmationCardTitle}>{form.name}</Text>
        <View style={styles.confirmationDetailRow}>
          <Ionicons name="location-outline" size={20} color={Colors.text} />
          <Text style={styles.confirmationDetails}>{form.location}</Text>
        </View>
        <View style={styles.confirmationDetailRow}>
          <Ionicons name="calendar-outline" size={20} color={Colors.text} />
          <Text style={styles.confirmationDetails}>
            {form.date.toLocaleDateString("en-CA")}
          </Text>
        </View>
        <View style={styles.confirmationDetailRow}>
          <Ionicons name="car-outline" size={20} color={Colors.text} />
          <Text style={styles.confirmationDetails}>
            Parking: {form.parking ? "Yes" : "No"}
          </Text>
        </View>
        <View style={styles.confirmationDetailRow}>
          <Ionicons name="walk-outline" size={20} color={Colors.text} />
          <Text style={styles.confirmationDetails}>
            Length: {form.length} km
          </Text>
        </View>
        <View style={styles.confirmationDetailRow}>
          <Ionicons name="speedometer-outline" size={20} color={Colors.text} />
          <Text style={styles.confirmationDetails}>
            Difficulty: {form.difficulty}
          </Text>
        </View>
        {form.description && (
          <View style={styles.confirmationDetailRow}>
            <Ionicons
              name="document-text-outline"
              size={20}
              color={Colors.text}
            />
            <Text style={styles.confirmationDetails}>
              Description: {form.description}
            </Text>
          </View>
        )}
        {form.weather && (
          <View style={styles.confirmationDetailRow}>
            <Ionicons name="cloud-outline" size={20} color={Colors.text} />
            <Text style={styles.confirmationDetails}>
              Weather: {form.weather}
            </Text>
          </View>
        )}
        {form.terrain && (
          <View style={styles.confirmationDetailRow}>
            <Ionicons name="terrain-outline" size={20} color={Colors.text} />
            <Text style={styles.confirmationDetails}>
              Terrain: {form.terrain}
            </Text>
          </View>
        )}
      </View>
      <View style={styles.buttonContainer}>
        <CustomButton onPress={handleEdit} style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit</Text>
        </CustomButton>
        <CustomButton onPress={handleConfirm} style={styles.confirmButton}>
          <Text style={styles.confirmButtonText}>Confirm</Text>
        </CustomButton>
      </View>
    </View>
  );

  // Show confirmation view if isConfirming is true.
  if (isConfirming) {
    return <ScreenWrapper>{renderConfirmationView()}</ScreenWrapper>;
  }

  // Otherwise, show the form.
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
            value={form.parking}
            onValueChange={(value) => handleChange("parking", value)}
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

        <CustomButton onPress={handleNext}>
          <Text style={styles.buttonText}>Save Hike</Text>
        </CustomButton>
      </ScrollView>
    </ScreenWrapper>
  );
};

export default AddHikeScreen;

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
  // Confirmation View Styles
  confirmationContainer: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  confirmationTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.primary,
    textAlign: "center",
    marginBottom: 20,
  },
  confirmationCard: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 10,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    marginBottom: 20,
  },
  confirmationCardTitle: {
    fontWeight: "bold",
    fontSize: 20,
    color: Colors.primary,
    marginBottom: 15,
    textAlign: "center",
  },
  confirmationDetailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  confirmationDetails: {
    fontSize: 16,
    color: Colors.text,
    marginLeft: 10,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  editButton: {
    backgroundColor: Colors.light,
    borderColor: Colors.primary,
    borderWidth: 1,
  },
  editButtonText: {
    color: Colors.white,
    fontWeight: "bold",
    fontSize: 16,
  },
  confirmButton: {
    backgroundColor: Colors.primary,
  },
  confirmButtonText: {
    color: Colors.white,
    fontWeight: "bold",
    fontSize: 16,
  },
});
