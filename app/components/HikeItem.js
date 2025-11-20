import { View, Text, StyleSheet, Pressable } from "react-native";
import Colors from "../constants/Colors";
import Ionicons from "react-native-vector-icons/Ionicons";

// A component that displays a single hike's information in a card format.
// It includes buttons for viewing details, editing, and deleting the hike.

const HikeItem = ({ hike, onDelete, onEdit, onViewDetails }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{hike.name}</Text>

      {/* Hike details */}
      <View style={styles.detailRow}>
        <Ionicons name="location-outline" size={18} color={Colors.text} />
        <Text style={styles.details}>{hike.location}</Text>
      </View>

      <View style={styles.detailRow}>
        <Ionicons name="calendar-outline" size={18} color={Colors.text} />
        <Text style={styles.details}>{hike.date}</Text>
      </View>

      <View style={styles.detailRow}>
        <Ionicons name="car-outline" size={18} color={Colors.text} />
        <Text style={styles.details}>Parking: {hike.parking}</Text>
      </View>

      <View style={styles.detailRow}>
        <Ionicons name="walk-outline" size={18} color={Colors.text} />
        <Text style={styles.details}>Length: {hike.length} km</Text>
      </View>

      <View style={styles.detailRow}>
        <Ionicons name="speedometer-outline" size={18} color={Colors.text} />
        <Text style={styles.details}>Difficulty: {hike.difficulty}</Text>
      </View>

      {/* Action buttons */}
      <View style={styles.buttonRow}>
        <Pressable
          onPress={() => onViewDetails(hike)}
          style={styles.iconButton}
        >
          <Ionicons
            name="information-circle-outline"
            size={28}
            color={Colors.primary}
          />
        </Pressable>
        <Pressable onPress={() => onEdit(hike)} style={styles.iconButton}>
          <Ionicons name="create-outline" size={28} color={Colors.secondary} />
        </Pressable>
        <Pressable
          onPress={() => {
            onDelete(hike.id);
          }}
          style={styles.iconButton}
        >
          <Ionicons name="trash-outline" size={28} color={Colors.danger} />
        </Pressable>
      </View>
    </View>
  );
};

export default HikeItem;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 10,
    marginVertical: 16,
    marginHorizontal: 10,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  title: {
    fontWeight: "bold",
    fontSize: 20,
    color: Colors.primary,
    marginBottom: 10,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  details: { fontSize: 16, color: Colors.text, marginLeft: 8 },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 10,
  },
  iconButton: {
    padding: 8,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
});
