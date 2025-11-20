import { View, Text, StyleSheet, ScrollView, Image } from "react-native";
import ScreenWrapper from "../components/ScreenWrapper";
import Ionicons from "react-native-vector-icons/Ionicons";
import Colors from "../constants/Colors";

// This is the home screen of the application.
// It displays a welcome message, features, and information about the app.

const HomeScreen = () => {
  return (
    <ScreenWrapper>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section with a welcome message and banner image. */}
        <View style={styles.hero}>
          <Text style={styles.title}>Welcome to M-Hike 🏔️</Text>
          <Text style={styles.subtitle}>Your adventure starts here!</Text>
          <Image
            source={require("../../assets/hike_banner.png")}
            style={styles.heroImage}
            resizeMode="cover"
          />
        </View>

        {/* Features Section highlighting the app's capabilities. */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Features</Text>

          <View style={styles.card}>
            <Ionicons name="map-outline" size={30} color={Colors.primary} />
            <Text style={styles.cardText}>Track your hikes</Text>
          </View>

          <View style={styles.card}>
            <Ionicons
              name="bar-chart-outline"
              size={30}
              color={Colors.primary}
            />
            <Text style={styles.cardText}>Analyze your progress</Text>
          </View>

          <View style={styles.card}>
            <Ionicons name="walk-outline" size={30} color={Colors.primary} />
            <Text style={styles.cardText}>Explore new trails</Text>
          </View>
        </View>

        {/* About Section providing a brief description of the app. */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About M-Hike</Text>
          <Text style={styles.aboutText}>
            M-Hike is your personal hiking companion! Keep track of your hikes,
            explore new trails, and monitor your progress. Perfect for beginners
            and experienced hikers alike.
          </Text>
          <Image
            source={require("../../assets/trail.jpg")}
            style={styles.aboutImage}
            resizeMode="cover"
          />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: Colors.background,
  },
  hero: {
    marginBottom: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.text,
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.text,
    textAlign: "center",
    marginBottom: 15,
  },
  heroImage: {
    width: "100%",
    height: 200,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 15,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  cardText: {
    fontSize: 16,
    color: Colors.text,
    marginLeft: 12,
  },
  aboutText: {
    fontSize: 16,
    color: Colors.text,
    marginBottom: 15,
    lineHeight: 22,
  },
  aboutImage: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
});

export default HomeScreen;
