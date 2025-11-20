import { View, FlatList, StyleSheet, Text, Alert } from "react-native";
import { useHikeDB } from "../hooks/useHikeDB";
import HikeItem from "../components/HikeItem";
import { Pressable } from "react-native";
import Colors from "../constants/Colors";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import Ionicons from "react-native-vector-icons/Ionicons";
import ScreenWrapper from "../components/ScreenWrapper";
import AddHikeButton from "../components/AddHikeButton";

// This screen displays a list of all saved hikes.
// It allows users to view, edit, and delete hikes.

export default function HikeListScreen({ navigation }) {
  // Custom hook for database operations.
  const { hikes, loadHikes, deleteHike, deleteAllHikes } = useHikeDB();

  // Reload hikes whenever the screen comes into focus.
  useFocusEffect(
    useCallback(() => {
      loadHikes();
    }, [loadHikes])
  );

  // Handler to delete a single hike with a confirmation dialog.
  const handleDelete = async (id) => {
    Alert.alert(
      "Delete Hike",
      "Are you sure you want to delete this hike?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          onPress: async () => {
            await deleteHike(id);
            Alert.alert("Success", "Hike deleted successfully!");
            loadHikes();
          },
          style: "destructive",
        },
      ],
      { cancelable: true }
    );
  };

  // Navigates to the EditHike screen with the selected hike's data.
  const handleEdit = (hike) => {
    navigation.navigate("EditHike", { hikeToEdit: hike });
  };

  // Navigates to the HikeDetails screen.
  const handleViewDetails = (hike) => {
    navigation.navigate("HikeDetails", { hikeDetails: hike });
  };

  return (
    <ScreenWrapper>
      {/* "Delete All" button, visible only if there are hikes. */}
      {hikes.length > 0 && (
        <View style={styles.buttonContainer}>
          <Pressable
            onPress={() =>
              Alert.alert(
                "Delete All Hikes",
                "Are you sure you want to delete all hikes? This action cannot be undone.",
                [
                  {
                    text: "Cancel",
                    style: "cancel",
                  },
                  {
                    text: "Delete",
                    onPress: async () => {
                      await deleteAllHikes();
                      loadHikes();
                    },
                    style: "destructive",
                  },
                ],
                { cancelable: true }
              )
            }
            style={styles.deleteAllHikes}
          >
            <Ionicons name="trash-outline" size={30} color="white" />
            <Text style={{ color: Colors.white, fontSize: 18 }}>
              Delete All
            </Text>
          </Pressable>
        </View>
      )}
      {/* List of hikes. */}
      <FlatList
        data={hikes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <HikeItem
            hike={item}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onViewDetails={handleViewDetails}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No hikes available. Add one to get started!
          </Text>
        }
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      />
      {/* Floating action button to add a new hike. */}
      <AddHikeButton onPress={() => navigation.navigate("Add Hike")} />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 20,
    marginBottom: 10,
  },
  deleteAllHikes: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: Colors.danger,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  emptyText: {
    textAlign: "center",
    height: "100%",
    marginTop: 50,
    color: Colors.text,
    fontSize: 16,
  },
});
