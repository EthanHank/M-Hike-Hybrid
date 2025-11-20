import { View, Text, StyleSheet } from "react-native";
import { useRoute } from "@react-navigation/native";
import Colors from "../constants/Colors";
import Ionicons from "react-native-vector-icons/Ionicons";

// This screen displays the detailed information of a selected hike.

const HikeDetailsScreen = () => {
  // Get the route and extract the hike details passed as params.
  const route = useRoute();
  const { hikeDetails } = route.params;

  // Show an error message if no hike details are found.
  if (!hikeDetails) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Hike details not found.</Text>
      </View>
    );
  }

  // Render the hike details in a card format.
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{hikeDetails.name}</Text>

        <View style={styles.detailRow}>
          <Ionicons name="location-outline" size={20} color={Colors.text} />
          <Text style={styles.details}>{hikeDetails.location}</Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="calendar-outline" size={20} color={Colors.text} />
          <Text style={styles.details}>{hikeDetails.date}</Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="car-outline" size={20} color={Colors.text} />
          <Text style={styles.details}>Parking: {hikeDetails.parking}</Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="walk-outline" size={20} color={Colors.text} />
          <Text style={styles.details}>Length: {hikeDetails.length} km</Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="speedometer-outline" size={20} color={Colors.text} />
          <Text style={styles.details}>
            Difficulty: {hikeDetails.difficulty}
          </Text>
        </View>

        {hikeDetails.description && (
          <View style={styles.detailRow}>
            <Ionicons
              name="document-text-outline"
              size={20}
              color={Colors.text}
            />
            <Text style={styles.details}>
              Description: {hikeDetails.description}
            </Text>
          </View>
        )}
        {hikeDetails.weather && (
          <View style={styles.detailRow}>
            <Ionicons name="cloud-outline" size={20} color={Colors.text} />
            <Text style={styles.details}>Weather: {hikeDetails.weather}</Text>
          </View>
        )}
        {hikeDetails.terrain && (
          <View style={styles.detailRow}>
            <Ionicons name="terrain-outline" size={20} color={Colors.text} />
            <Text style={styles.details}>Terrain: {hikeDetails.terrain}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.background,
  },
  card: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 10,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  title: {
    fontWeight: "bold",
    fontSize: 22,
    color: Colors.primary,
    marginBottom: 15,
    textAlign: "center",
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  details: {
    fontSize: 16,
    color: Colors.text,
    marginLeft: 10,
  },
  errorText: {
    fontSize: 18,
    color: Colors.danger,
    textAlign: "center",
    marginTop: 50,
  },
});

export default HikeDetailsScreen;
